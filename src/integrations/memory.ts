import { openMemoryReaderV1 } from "../memory/host-storage.ts";
import { isRecord } from "../runtime/pi-rpc.ts";
import {
  isMemoryErrorCode,
  isMemoryListResponse,
  type MemoryListRequest,
  type MemoryListResponse,
  isMemoryReadResponse,
  isMemorySearchResponse,
  type MemoryErrorCode,
  type MemoryReadRequest,
  type MemoryReadResponse,
  type MemorySearchRequest,
  type MemorySearchResponse,
} from "../shared/memory.ts";
import type { DistillConfiguration } from "./distill.ts";

interface MemoryStorageReader {
  list(request: MemoryListRequest): unknown;
  search(request: MemorySearchRequest): unknown;
  read(request: MemoryReadRequest): unknown;
  close(): void;
}

export class MemoryReaderError extends Error {
  readonly code: MemoryErrorCode;

  constructor(code: MemoryErrorCode) {
    super(memoryErrorMessage(code));
    this.name = "MemoryReaderError";
    this.code = code;
  }
}

function memoryErrorMessage(code: MemoryErrorCode): string {
  switch (code) {
    case "invalid_input":
      return "Memory request is invalid.";
    case "memory_not_found":
      return "This memory is unavailable.";
    case "memory_changed":
      return "This memory changed. Search again before reading it.";
    case "invalid_cursor":
      return "Memory cursor is invalid.";
    case "memory_unavailable":
      return "The configured Distill memory reader is unavailable.";
  }
}

function asMemoryReaderError(error: unknown): MemoryReaderError {
  if (error instanceof MemoryReaderError) return error;
  if (isRecord(error) && isMemoryErrorCode(error.code)) return new MemoryReaderError(error.code);
  return new MemoryReaderError("memory_unavailable");
}

export class MemoryReader {
  readonly #reader: MemoryStorageReader;

  constructor(reader: MemoryStorageReader) {
    this.#reader = reader;
  }

  async list(request: MemoryListRequest): Promise<MemoryListResponse> {
    try {
      const response: unknown = await this.#reader.list(request);
      if (!isMemoryListResponse(response) || response.items.length > (request.limit ?? 20))
        throw new MemoryReaderError("memory_unavailable");
      return response;
    } catch (error) {
      throw asMemoryReaderError(error);
    }
  }

  async search(request: MemorySearchRequest): Promise<MemorySearchResponse> {
    try {
      const response: unknown = await this.#reader.search(request);
      const maximumItems = request.limit ?? 20;
      if (!isMemorySearchResponse(response) || response.items.length > maximumItems)
        throw new MemoryReaderError("memory_unavailable");
      return response;
    } catch (error) {
      throw asMemoryReaderError(error);
    }
  }

  async read(request: MemoryReadRequest): Promise<MemoryReadResponse> {
    try {
      const response: unknown = await this.#reader.read(request);
      if (!isMemoryReadResponse(response)) throw new MemoryReaderError("memory_unavailable");
      if (response.id !== request.id) throw new MemoryReaderError("memory_unavailable");
      if (response.revision !== request.expectedRevision)
        throw new MemoryReaderError("memory_changed");
      return response;
    } catch (error) {
      throw asMemoryReaderError(error);
    }
  }

  close(): void {
    try {
      this.#reader.close();
    } catch (error) {
      throw asMemoryReaderError(error);
    }
  }
}

export function openMemoryReader(configuration: DistillConfiguration): MemoryReader {
  return new MemoryReader(openMemoryReaderV1(configuration.database));
}

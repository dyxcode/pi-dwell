import { memoryColumns, schemaColumns, textColumn } from "./columns.ts";
import type { StorageConnection } from "./connection.ts";
import { SOURCE_COVERAGE_SCHEMAS } from "./coverage.ts";
import { parseMemory } from "./memory-validation.ts";
import type { SchemaColumn } from "./records.ts";
import type { RetentionTasks } from "./retention.ts";
import { DISTILL_SCHEDULE_SCHEMAS } from "./schedule.ts";
import {
  cleanTasksSchema,
  consolidationJobsSchema,
  consolidationProgressSchema,
  currentSchema,
  deletionsSchema,
  distillLeaseSchema,
  distillTriggersSchema,
  latestSchemaVersion,
  memoryEvidenceSchema,
  memoryOriginsSchema,
  sessionObservationsSchema,
  sessionUsagesSchema,
  sourceAccessSchema,
  storeSchemasV16,
  triggerJobsSchema,
} from "./schema-definitions.ts";
import { SOURCE_INDEX_SCHEMAS } from "./source-index.ts";
import { initializeSourceRegistry, SOURCE_REGISTRY_SCHEMAS } from "./source-registry.ts";
import { SOURCE_VIEW_SCHEMAS } from "./source-view.ts";

const tables = new Map<string, { readonly sql: string; readonly columns: readonly SchemaColumn[] }>(
  [
    [
      "memories",
      {
        sql: currentSchema,
        columns: [
          { name: "id", type: "TEXT", notNull: 1, primaryKey: 1 },
          { name: "content", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "created_at", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "revision", type: "INTEGER", notNull: 1, primaryKey: 0 },
          { name: "updated_at", type: "TEXT", notNull: 1, primaryKey: 0 },
        ],
      },
    ],
    [
      "consolidation_jobs",
      {
        sql: consolidationJobsSchema,
        columns: [
          { name: "id", type: "TEXT", notNull: 1, primaryKey: 1 },
          { name: "job_json", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "status", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "lease_owner", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "lease_until", type: "INTEGER", notNull: 0, primaryKey: 0 },
          { name: "retry_category", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "retry_at", type: "INTEGER", notNull: 0, primaryKey: 0 },
        ],
      },
    ],
    [
      "consolidation_progress",
      {
        sql: consolidationProgressSchema,
        columns: [
          { name: "source_key", type: "TEXT", notNull: 1, primaryKey: 1 },
          { name: "processed_at", type: "INTEGER", notNull: 1, primaryKey: 0 },
        ],
      },
    ],
    [
      "memory_origins",
      {
        sql: memoryOriginsSchema,
        columns: [
          { name: "memory_id", type: "TEXT", notNull: 1, primaryKey: 1 },
          { name: "evidence_id", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "revision", type: "INTEGER", notNull: 1, primaryKey: 0 },
        ],
      },
    ],
    [
      "session_observations",
      {
        sql: sessionObservationsSchema,
        columns: [
          { name: "session_id", type: "TEXT", notNull: 1, primaryKey: 1 },
          { name: "session_file", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "cwd", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "leaf_id", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "owner_pid", type: "INTEGER", notNull: 1, primaryKey: 0 },
          { name: "captured", type: "INTEGER", notNull: 1, primaryKey: 0 },
        ],
      },
    ],
    [
      "memory_evidence",
      {
        sql: memoryEvidenceSchema,
        columns: [
          { name: "evidence_id", type: "TEXT", notNull: 1, primaryKey: 1 },
          { name: "session_id", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "session_file", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "source_generation", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "cwd", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "leaf_id", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "source_keys", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "lineage_session_ids", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "source_time", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "branch_anchor", type: "TEXT", notNull: 0, primaryKey: 0 },
        ],
      },
    ],
    [
      "session_usages",
      {
        sql: sessionUsagesSchema,
        columns: [
          { name: "owner_id", type: "TEXT", notNull: 1, primaryKey: 1 },
          { name: "process_token", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "session_id", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "session_file", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "cwd", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "leaf_id", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "owner_pid", type: "INTEGER", notNull: 1, primaryKey: 0 },
          { name: "state", type: "TEXT", notNull: 1, primaryKey: 0 },
        ],
      },
    ],
    [
      "distill_triggers",
      {
        sql: distillTriggersSchema,
        columns: [
          { name: "id", type: "TEXT", notNull: 1, primaryKey: 1 },
          { name: "trigger_json", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "status", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "compaction_record_id", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "retry_category", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "retry_at", type: "INTEGER", notNull: 0, primaryKey: 0 },
        ],
      },
    ],
    [
      "distill_trigger_jobs",
      {
        sql: triggerJobsSchema,
        columns: [
          { name: "id", type: "TEXT", notNull: 1, primaryKey: 1 },
          { name: "trigger_id", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "job_id", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "ordinal", type: "INTEGER", notNull: 1, primaryKey: 0 },
        ],
      },
    ],
    [
      "distill_lease",
      {
        sql: distillLeaseSchema,
        columns: [
          { name: "singleton", type: "INTEGER", notNull: 1, primaryKey: 1 },
          { name: "claim_token", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "worker_id", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "task_kind", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "task_id", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "lease_until", type: "INTEGER", notNull: 0, primaryKey: 0 },
        ],
      },
    ],
    [
      "clean_tasks",
      {
        sql: cleanTasksSchema,
        columns: [
          { name: "id", type: "TEXT", notNull: 1, primaryKey: 1 },
          { name: "task_json", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "status", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "wait_reason", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "retry_category", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "retry_at", type: "INTEGER", notNull: 0, primaryKey: 0 },
          { name: "lease_owner", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "lease_until", type: "INTEGER", notNull: 0, primaryKey: 0 },
        ],
      },
    ],
    [
      "source_access",
      {
        sql: sourceAccessSchema,
        columns: [
          { name: "token", type: "TEXT", notNull: 1, primaryKey: 1 },
          { name: "session_file", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "mode", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "owner_pid", type: "INTEGER", notNull: 1, primaryKey: 0 },
        ],
      },
    ],
    [
      "session_deletions",
      {
        sql: deletionsSchema,
        columns: [
          { name: "session_file", type: "TEXT", notNull: 1, primaryKey: 1 },
          { name: "session_id", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "intent_id", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "file_version", type: "TEXT", notNull: 1, primaryKey: 0 },
          { name: "source_generation", type: "TEXT", notNull: 0, primaryKey: 0 },
          { name: "state", type: "TEXT", notNull: 1, primaryKey: 0 },
        ],
      },
    ],
  ],
);

const otherSchemas = [
  ...storeSchemasV16,
  ...SOURCE_INDEX_SCHEMAS,
  ...SOURCE_VIEW_SCHEMAS,
  ...SOURCE_COVERAGE_SCHEMAS,
  ...DISTILL_SCHEDULE_SCHEMAS,
];
const extraSchemas = new Map(
  [...SOURCE_REGISTRY_SCHEMAS, ...otherSchemas].map(({ name, sql }) => [name, sql]),
);

type Dependencies = Pick<RetentionTasks, "validateSourceAccess">;

export class SchemaManager {
  private readonly connection: StorageConnection;
  private readonly retention: Dependencies;
  constructor(connection: StorageConnection, retention: Dependencies) {
    this.connection = connection;
    this.retention = retention;
  }

  initializeSchema(): void {
    const { database } = this.connection;
    const version = database.prepare("PRAGMA user_version").get()?.["user_version"];
    const unsupportedVersion = () =>
      new Error(
        `Unsupported memory database schema version: ${String(version)}. Expected ${latestSchemaVersion}.`,
      );
    if (
      typeof version !== "number" ||
      !Number.isSafeInteger(version) ||
      version < 0 ||
      version > latestSchemaVersion
    ) {
      throw unsupportedVersion();
    }
    const objects = database
      .prepare(`SELECT ${schemaColumns} FROM sqlite_schema WHERE name NOT GLOB 'sqlite_*'`)
      .all();
    if (version === latestSchemaVersion) {
      this.validateSchema(objects.map((row) => this.connection.decodeRow(row)));
      this.validateMemoryRows();
      this.retention.validateSourceAccess();
    } else {
      if (objects.length !== 0) throw unsupportedVersion();
      this.createBaseline();
    }
  }

  private createBaseline(): void {
    const { database } = this.connection;
    initializeSourceRegistry(database);
    database.exec([...tables.values(), ...otherSchemas].map(({ sql }) => sql).join(";\n"));
    // Phase 5 is the completed source-backfill cursor; there are no old rows to scan.
    database.exec(`
      INSERT INTO distill_lease (singleton) VALUES (1);
      INSERT INTO source_backfill VALUES (1, 5, 0);
      INSERT INTO metadata_gc_state VALUES (1, 0, 0);
      INSERT INTO source_derived_gc VALUES (1, 0, 0, 0);
      INSERT INTO distill_schedule_state VALUES (1, 0, 0, 0);
      PRAGMA user_version = ${latestSchemaVersion};
    `);
  }

  private validateSchema(objects: readonly Record<string, unknown>[]): void {
    if (objects.length !== tables.size + extraSchemas.size)
      throw new Error("Unsupported memory database schema.");
    for (const object of objects) {
      const name = object["name"];
      const expected = typeof name === "string" ? extraSchemas.get(name) : undefined;
      if (expected !== undefined) {
        if (
          typeof object["sql"] !== "string" ||
          object["sql"].replace(/\s+/g, "").toUpperCase() !==
            expected.replace(/\s+/g, "").toUpperCase()
        )
          throw new Error("Unsupported registry schema.");
        continue;
      }
      if (typeof name !== "string" || object["type"] !== "table") {
        throw new Error("Unsupported memory database schema.");
      }
      const schema = tables.get(name);
      if (schema === undefined) throw new Error("Unsupported memory database schema.");
      this.validateTable(name, object["sql"], schema.sql, schema.columns);
    }
  }

  private validateTable(
    name: string,
    sql: unknown,
    expectedSql: string,
    expectedColumns: readonly SchemaColumn[],
  ): void {
    if (
      typeof sql !== "string" ||
      sql.replace(/\s+/g, "").toUpperCase() !== expectedSql.replace(/\s+/g, "").toUpperCase()
    )
      throw new Error("Unsupported memory database schema.");
    const table = this.connection.database
      .prepare("SELECT strict, wr FROM pragma_table_list WHERE schema = 'main' AND name = ?")
      .get(name);
    const columns = this.connection.database
      .prepare(
        `SELECT ${textColumn("name")}, ${textColumn("type")}, "notnull", pk, hidden FROM pragma_table_xinfo(?)`,
      )
      .all(name)
      .map((row) => this.connection.decodeRow(row));
    if (
      table?.["strict"] !== 1 ||
      table["wr"] !== 0 ||
      columns.length !== expectedColumns.length ||
      columns.some((column, index) => {
        const expected = expectedColumns[index];
        return (
          expected === undefined ||
          column["name"] !== expected.name ||
          column["type"] !== expected.type ||
          column["notnull"] !== expected.notNull ||
          column["pk"] !== expected.primaryKey ||
          column["hidden"] !== 0
        );
      })
    )
      throw new Error("Unsupported memory database schema.");
  }

  private validateMemoryRows(): void {
    for (const row of this.connection.database
      .prepare(`SELECT ${memoryColumns} FROM memories`)
      .iterate())
      parseMemory(this.connection.decodeRow(row));
  }
}

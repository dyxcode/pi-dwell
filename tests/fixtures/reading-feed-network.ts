import dns from "node:dns/promises";
import http, { type IncomingMessage, type RequestOptions } from "node:http";
import https from "node:https";

/** Redirect the synthetic public feed transport to the test's real loopback server. */
export function installFeedNetwork(origin: string, owner: "host" | "rpc"): () => void {
  const endpoint = new URL(origin);
  if (endpoint.protocol !== "http:" || endpoint.hostname !== "127.0.0.1")
    throw new Error("The fixture requires a loopback server.");
  const previousLookup = dns.lookup;
  const previousRequest = https.request;
  Object.defineProperty(dns, "lookup", {
    value: async (hostname: string) => {
      if (hostname !== "feeds.example.test") throw new Error("Unexpected fixture DNS lookup.");
      return [{ address: "93.184.216.34", family: 4 }];
    },
  });
  Object.defineProperty(https, "request", {
    value: (url: URL, options: RequestOptions, listener: (message: IncomingMessage) => void) => {
      if (url.origin !== "https://feeds.example.test") throw new Error("Unexpected fixture URL.");
      const local = new URL(endpoint);
      local.pathname = url.pathname;
      local.search = url.search;
      return http.request(
        local,
        {
          method: options.method,
          agent: false,
          signal: options.signal,
          headers: { ...options.headers, "x-fixture-owner": owner },
        },
        listener,
      );
    },
  });
  return () => {
    Object.defineProperty(dns, "lookup", { value: previousLookup });
    Object.defineProperty(https, "request", { value: previousRequest });
  };
}

export default function fixtureFeedNetwork(): void {
  const origin = process.env.DWELL_TEST_FEED_ORIGIN;
  if (!origin) throw new Error("Missing fixture feed origin.");
  installFeedNetwork(origin, "rpc");
}

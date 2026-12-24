import assert from "node:assert/strict";
import { test } from "node:test";
import { providerConfigYaml } from "../lib/provider-config.ts";

test("nests provider settings under the plugin name", () => {
  assert.equal(
    providerConfigYaml("ftp", {
      provider: "ftp",
      host: "ftp.example.com",
      password: "${FTP_PASSWORD}",
    }),
    'providers:\n  ftp:\n    host: ftp.example.com\n    password: "${FTP_PASSWORD}"',
  );
});

test("does not repeat a plugin name that the metadata already includes", () => {
  assert.equal(
    providerConfigYaml("vitodeploy", { vitodeploy: { url: "https://vito.example.com" } }),
    "providers:\n  vitodeploy:\n    url: https://vito.example.com",
  );
});

test("keeps nested settings, lists and value types", () => {
  assert.equal(
    providerConfigYaml("easypanel", {
      port: 2083,
      enabled: true,
      version: "8.3",
      flag: "true",
      source: { type: "image", image: "ghcr.io/acme/backend:latest" },
      paths: ["a b", "c"],
    }),
    [
      "providers:",
      "  easypanel:",
      "    port: 2083",
      "    enabled: true",
      '    version: "8.3"',
      '    flag: "true"',
      "    source:",
      "      type: image",
      "      image: ghcr.io/acme/backend:latest",
      '    paths: ["a b","c"]',
    ].join("\n"),
  );
});

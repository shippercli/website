type Settings = Record<string, unknown>;

function isSettings(value: unknown): value is Settings {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// JSON scalars and lists are valid YAML. Leave only unambiguous strings bare.
function scalar(value: unknown): string {
  const bare = typeof value === "string"
    && /^[a-z][\w./-]*(:[\w./-]+)*$/i.test(value)
    && !/^(true|false|null|yes|no|on|off|y|n)$/i.test(value);
  return bare ? value : JSON.stringify(value);
}

function lines(settings: Settings, indent: string): string[] {
  return Object.entries(settings).flatMap(([key, value]) =>
    isSettings(value) && Object.keys(value).length > 0
      ? [`${indent}${key}:`, ...lines(value, `${indent}  `)]
      : [`${indent}${key}: ${scalar(value)}`]);
}

// Provider metadata either lists the settings beside a `provider` name or nests
// them under the plugin name. Show both as the block that shipper.yml needs.
export function providerConfigYaml(slug: string, config: Settings): string {
  const nested = config[slug];
  const settings = isSettings(nested)
    ? nested
    : Object.fromEntries(Object.entries(config).filter(([key]) => key !== "provider"));
  return lines({ providers: { [slug]: settings } }, "").join("\n");
}

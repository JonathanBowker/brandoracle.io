export function hasEnv(...values: Array<string | undefined>) {
  return values.every((value) => typeof value === "string" && value.length > 0);
}

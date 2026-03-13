import type { DemoCase, UserDto } from "./types";

export async function fakeFetchUser(input: string, mode: DemoCase): Promise<string> {
  await delay(300);

  if (mode === "network-error") {
    throw new Error("Network request failed");
  }

  if (mode === "parse-error") {
    return `{"id": 1, "fullName": `;
  }

  return JSON.stringify({
    id: 1,
    name: `User ${input.trim()}`,
  } satisfies UserDto);
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

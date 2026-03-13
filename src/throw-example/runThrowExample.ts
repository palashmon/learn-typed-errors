import { fakeFetchUser } from "../shared/fakeApi";
import type { DemoCase, User, UserDto } from "../shared/types";

export async function runThrowExample(input: string, mode: DemoCase): Promise<string> {
  try {
    const user = await getUserOrThrow(input, mode);
    return `SUCCESS: ${user.displayName}`;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return `ERROR: ${error.message}`;
    }

    return "ERROR: Unknown error";
  }
}

async function getUserOrThrow(input: string, mode: DemoCase): Promise<User> {
  if (!input.trim()) {
    throw new Error("Input is required");
  }

  const raw = await fakeFetchUser(input, mode);
  const dto = JSON.parse(raw) as UserDto;

  if (typeof dto.id !== "number" || typeof dto.name !== "string") {
    throw new Error("Response shape is invalid");
  }

  return {
    id: dto.id,
    displayName: dto.name.toUpperCase(),
  };
}

import { err, fromPromise, ok, type Result, type ResultAsync } from "neverthrow";
import { invalidInput, networkError, parseError, type AppError } from "../shared/errors";
import { fakeFetchUser } from "../shared/fakeApi";
import type { DemoCase, User, UserDto } from "../shared/types";

export async function runNeverthrowExample(input: string, mode: DemoCase): Promise<string> {
  const inputResult = validateInput(input);

  if (inputResult.isErr()) {
    return `ERROR: ${inputResult.error.type} - ${inputResult.error.message}`;
  }

  return getUser(inputResult.value, mode).match(
    (user) => `SUCCESS: ${user.displayName}`,
    (error) => `ERROR: ${error.type} - ${error.message}`
  );
}

function getUser(input: string, mode: DemoCase): ResultAsync<User, AppError> {
  return fetchUserJson(input, mode).andThen(parseUser);
}

function validateInput(input: string): Result<string, AppError> {
  const clean = input.trim();
  return clean ? ok(clean) : err(invalidInput("Input is required"));
}

function fetchUserJson(input: string, mode: DemoCase): ResultAsync<string, AppError> {
  return fromPromise(fakeFetchUser(input, mode), () => networkError("Could not reach server"));
}

function parseUser(raw: string): Result<User, AppError> {
  try {
    const dto = JSON.parse(raw) as UserDto;

    if (typeof dto.id !== "number" || typeof dto.name !== "string") {
      return err(parseError("Response shape is invalid"));
    }

    return ok({
      id: dto.id,
      displayName: dto.name.toUpperCase(),
    });
  } catch {
    return err(parseError("JSON parse failed"));
  }
}

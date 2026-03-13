import { invalidInput, networkError, parseError, type AppError } from "../shared/errors";
import { fakeFetchUser } from "../shared/fakeApi";
import type { DemoCase, User, UserDto } from "../shared/types";
import { err, ok, type Result } from "./result";

/**
 * Run the TS Union Example
 *
 * Simple example of how to use the `Result` type to handle errors.
 */

export async function runTsUnionExample(input: string, mode: DemoCase): Promise<string> {
  const result = await getUser(input, mode);

  if (!result.ok) {
    return `ERROR: ${result.error.type} - ${result.error.message}`;
  }

  return `SUCCESS: ${result.value.displayName}`;
}

async function getUser(input: string, mode: DemoCase): Promise<Result<User, AppError>> {
  const inputResult = validateInput(input);
  if (!inputResult.ok) {
    return inputResult;
  }

  const apiResult = await fetchUserJson(inputResult.value, mode);
  if (!apiResult.ok) {
    return apiResult;
  }

  return parseUser(apiResult.value);
}

function validateInput(input: string): Result<string, AppError> {
  const clean = input.trim();

  if (!clean) {
    return err(invalidInput("Input is required"));
  }

  return ok(clean);
}

async function fetchUserJson(input: string, mode: DemoCase): Promise<Result<string, AppError>> {
  try {
    const raw = await fakeFetchUser(input, mode);
    return ok(raw);
  } catch {
    return err(networkError("Could not reach server"));
  }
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

import { assertNever } from "../shared/assertNever";
import type { AppError } from "../shared/errors";

export function formatInitialError(error: AppError): string {
  switch (error.type) {
    case "InvalidInput":
      return `Fix input: ${error.message}`;

    case "NetworkError":
      return `Retry later: ${error.message}`;

    case "ParseError":
      return `Bad response: ${error.message}`;

    default:
      return assertNever(error);
  }
}

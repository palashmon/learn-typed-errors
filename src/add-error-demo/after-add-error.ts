import { assertNever } from "../shared/assertNever";
import type { ExtendedAppError } from "../shared/errors";

/**
 * Learning step:
 * 1. change main.ts to import and call this function instead of formatInitialError
 * 2. run: npm run typecheck
 * 3. see the compile error because UnauthorizedError is not handled
 * 4. add the missing case below
 */
export function formatExtendedError(error: ExtendedAppError): string {
  switch (error.type) {
    case "InvalidInput":
      return `Fix input: ${error.message}`;

    case "NetworkError":
      return `Retry later: ${error.message}`;

    case "ParseError":
      return `Bad response: ${error.message}`;

    // Intentionally missing:
    // case "UnauthorizedError":
    //   return `Login required: ${error.message}`;

    default:
      return assertNever(error);
  }
}

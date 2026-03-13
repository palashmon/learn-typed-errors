export type InvalidInputError = {
  type: "InvalidInput";
  message: string;
};

export type NetworkError = {
  type: "NetworkError";
  message: string;
};

export type ParseError = {
  type: "ParseError";
  message: string;
};

export type UnauthorizedError = {
  type: "UnauthorizedError";
  message: string;
};

export type AppError = InvalidInputError | NetworkError | ParseError;

export type ExtendedAppError = AppError | UnauthorizedError;

export function invalidInput(message: string): InvalidInputError {
  return { type: "InvalidInput", message };
}

export function networkError(message: string): NetworkError {
  return { type: "NetworkError", message };
}

export function parseError(message: string): ParseError {
  return { type: "ParseError", message };
}

export function unauthorizedError(message: string): UnauthorizedError {
  return { type: "UnauthorizedError", message };
}

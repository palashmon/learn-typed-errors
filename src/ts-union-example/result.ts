/**
 * Represents the result of an operation that can either succeed or fail.
 *
 * Use this instead of throwing exceptions for expected outcomes.
 * A successful result contains a `value`.
 * A failed result contains an `error`.
 *
 * @template T Success value type
 * @template E Error value type
 *
 * @example
 * const result: Result<number, string> = ok(42);
 *
 * if (result.ok) {
 *   console.log(result.value);
 * } else {
 *   console.log(result.error);
 * }
 */
export type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

/**
 * Creates a successful result.
 *
 * Use this when an operation completes successfully
 * and you want to return a typed success value.
 *
 * @template T Success value type
 * @param {T} value The success value to wrap
 * @returns {Result<T, never>} A success result containing the given value
 *
 * @example
 * return ok(user);
 */
export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

/**
 * Creates a failed result.
 *
 * Use this when an operation fails
 * and you want to return a typed error instead of throwing.
 *
 * @template E Error value type
 * @param {E} error The error value to wrap
 * @returns {Result<never, E>} A failure result containing the given error
 *
 * @example
 * return err("User not found");
 */
export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

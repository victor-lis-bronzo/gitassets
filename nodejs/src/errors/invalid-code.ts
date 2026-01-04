export class InvalidCodeError extends Error {
  constructor() {
    super("Invalid or expired code.");
  }
}

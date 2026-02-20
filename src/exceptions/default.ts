export interface ExceptionData {
  message: string;
  data?: unknown;
}

export class DefaultException extends Error implements ExceptionData {
  constructor(
    public message: string,
    public data?: unknown,
  ) {
    super(message);
    this.data = data;
  }
}

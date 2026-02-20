import { DefaultException, type ExceptionData } from './default';

export class ConflictException extends DefaultException {
  constructor(input: ExceptionData) {
    super(input.message, input.data);
    this.name = 'ConflictException';
  }
}

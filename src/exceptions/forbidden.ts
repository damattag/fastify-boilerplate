import { DefaultException, type ExceptionData } from './default';

export class ForbiddenException extends DefaultException {
  constructor(input: ExceptionData) {
    super(input.message, input.data);
    this.name = 'ForbiddenException';
  }
}

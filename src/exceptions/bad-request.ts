import { DefaultException, type ExceptionData } from './default';

export class BadRequestException extends DefaultException {
  constructor(input: ExceptionData) {
    super(input.message, input.data);
    this.name = 'BadRequestException';
  }
}

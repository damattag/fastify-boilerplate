import { DefaultException, type ExceptionData } from './default';

export class UnauthorizedException extends DefaultException {
  constructor(input: ExceptionData) {
    super(input.message, input.data);
    this.name = 'UnauthorizedException';
  }
}

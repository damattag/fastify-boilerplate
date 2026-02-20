import { DefaultException, type ExceptionData } from './default';

export class UnavaibleServiceException extends DefaultException {
  constructor(input: ExceptionData) {
    super(input.message, input.data);
    this.name = 'UnavaibleServiceException';
  }
}

import { isError } from './typeGuards.js';

/** Compatibility error returned when numberToWords cannot parse a safe integer. */
export class KitTypeError extends TypeError {
  subject: string;

  constructor(subject: string, message?: string, cause?: Error | unknown) {
    const trueProto = new.target.prototype;

    super(message);

    this.subject = subject;
    if (isError(cause)) {
      this.cause = cause;
    } else {
      this.cause = new Error(cause as string);
    }
    this.name = trueProto.constructor.name;

    Object.setPrototypeOf(this, trueProto);
    Error.captureStackTrace(this, this.constructor);
  }
}

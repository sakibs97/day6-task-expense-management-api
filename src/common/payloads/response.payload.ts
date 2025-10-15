export class ResponsePayload<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  meta?: any;

  constructor(success: boolean, message?: string, data?: T, meta?: any) {
    this.success = success;
    this.message = message;
    this.data = data;
    this.meta = meta;
  }
}

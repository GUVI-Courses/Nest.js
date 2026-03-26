import { ExceptionFilter, Catch, HttpException } from '@nestjs/common';

@Catch(HttpException)
export class HttpErrorFilter implements ExceptionFilter {
  catch(exception: HttpException, host: any) {
    const res = host.switchToHttp().getResponse();
    res.status(exception.getStatus()).json({ error: exception.message });
  }
}

import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import type { Request } from 'express';
import { map, Observable } from 'rxjs';

interface ApiResponse<T> {
  status: 'success';
  method: string;
  data: T;
}

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, ApiResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiResponse<T>> {
    const { method } = context.switchToHttp().getRequest<Request>();
    return next
      .handle()
      .pipe(map((data) => ({ status: 'success' as const, method, data })));
  }
}

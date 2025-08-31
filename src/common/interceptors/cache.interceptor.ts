import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import * as redis from 'redis';
import { promisify } from 'util';

@Injectable()
export class CacheInterceptor implements NestInterceptor {
  private client;
  private getAsync;

  constructor() {
    this.client = redis.createClient();
    this.getAsync = promisify(this.client.get).bind(this.client);
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();
    const key = request.url;

    return this.getAsync(key).then((cachedResponse: string) => {
      if (cachedResponse) {
        response.send(JSON.parse(cachedResponse));
      } else {
        return next.handle().pipe(
          tap((responseBody) => {
            this.client.setEx(key, 3600, JSON.stringify(responseBody)); // Cache for 1 hour
          }),
        );
      }
    });
  }
}
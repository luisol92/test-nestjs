import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { LoggingService } from '../../logging/logging.service';

interface CustomResponse extends Response {
  body?: any;
}

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  constructor(private readonly loggingService: LoggingService) {}

  use(req: Request, res: CustomResponse, next: NextFunction) {
    const { method, originalUrl } = req;
    const start = Date.now();

    const originalSend = res.send;
    res.send = function (body) {
      return originalSend.call(this, body);
    };

    res.on('finish', () => {
      const duration = Date.now() - start;
      const logMessage = `${method} ${originalUrl} ${res.statusCode} - ${duration}ms`;
      this.loggingService.logHttp({
        request: {
          method: method,
          url: originalUrl,
          headers: req.headers,
          body: req.body,
          query: req.query,
          params: req.params,
        },
        response: {
          statusCode: res.statusCode,
          body: res.body,
        },
        duration: `${duration}ms`,
        timestamp: new Date().toISOString(),
      });
    });

    next();
  }
}
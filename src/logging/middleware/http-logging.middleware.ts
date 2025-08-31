import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { LoggingService } from '../logging.service';

// Interfaz personalizada para extender Response
interface CustomResponse extends Response {
  body?: any;
}

@Injectable()
export class HttpLoggingMiddleware implements NestMiddleware {
  constructor(private readonly loggingService: LoggingService) {}

  use(request: Request, response: CustomResponse, next: NextFunction) {
    const startTime = Date.now();

    // Captura el cuerpo de la respuesta
    const originalSend = response.send;
    response.send = function (body) {
      this.body = body; // Usando this en lugar de response
      return originalSend.call(this, body);
    };

    // Después de que la respuesta sea enviada
    response.on('finish', () => {
      const endTime = Date.now();
      const duration = endTime - startTime;

      this.loggingService.logHttp({
        request: {
          method: request.method,
          url: request.url,
          headers: request.headers,
          body: request.body,
          query: request.query,
          params: request.params,
        },
        response: {
          statusCode: response.statusCode,
          body: response.body,
        },
        duration: `${duration}ms`,
        timestamp: new Date().toISOString(),
      });
    });

    next();
  }
}
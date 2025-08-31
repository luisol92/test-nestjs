import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as winston from 'winston';
import 'winston-mongodb';

interface HttpLog {
    request: {
      method: string;
      url: string;
      headers: any;
      body: any;
      query: any;
      params: any;
    };
    response: {
      statusCode: number;
      body: any;
    };
    duration: string;
    timestamp: string;
}

@Injectable()
export class LoggingService {
  private logger: winston.Logger;

  constructor(private configService: ConfigService) {
    const mongoUri = this.configService.get<string>('MONGODB_URI');
    
    if (!mongoUri) {
      throw new Error('MONGODB_URI no está definida en las variables de entorno');
    }

    this.logger = winston.createLogger({
      level: this.configService.get('LOGGING_LEVEL') || 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
      ),
      transports: [
        // Logging a archivos
        new winston.transports.File({
          filename: 'logs/error.log',
          level: 'error',
        }),
        new winston.transports.File({
          filename: 'logs/combined.log',
        }),
        // Logging a MongoDB
        new winston.transports.MongoDB({
          level: 'info',
          db: mongoUri,
          collection: 'logs',
          options: { 
            useUnifiedTopology: true,
            useNewUrlParser: true 
          },
        }),
        // Logging a consola en desarrollo
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.simple()
          ),
        }),
      ],
    });
  }

  logHttp(logData: HttpLog) {
    this.logger.info('HTTP Request/Response', {
      ...logData,
      context: 'HTTP',
    });
  }
}
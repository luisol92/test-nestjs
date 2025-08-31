// filepath: /Users/usuario/nestjs-task-app/src/logging/transports/file-transport.ts
import * as winston from 'winston';

export const FileTransportOptions = {
  filename: 'logs/app.log',
  level: 'info',
};

export class FileTransport extends winston.transports.File {
  constructor() {
    super(FileTransportOptions); // Usa las opciones definidas
  }
}
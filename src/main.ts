import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  try {
    const app = await NestFactory.create(AppModule, {
      logger: ['error', 'warn', 'debug', 'log', 'verbose'],
    });
    
    // Configurar ValidationPipe globalmente
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      transform: true,
    }));
    
    logger.debug('Application is starting...');
    await app.listen(3000);
    logger.log('Application started on port 3000');
  } catch (error: any) {
    logger.error('Error starting application:', error.stack);
    process.exit(1);
  }
}

bootstrap();
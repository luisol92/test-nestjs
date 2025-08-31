import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { TaskEntity } from '../tasks/entities/task.entity';

dotenv.config();

const dataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'task_management',
  entities: [TaskEntity],
  synchronize: process.env.DB_SYNCHRONIZE === 'true',
  logging: process.env.DB_LOGGING === 'true',
});

export const databaseProviders = [
  {
    provide: 'DATABASE_CONNECTION',
    useFactory: async () => {
      try {
        await dataSource.initialize();
        console.log('Base de datos conectada exitosamente');
        return dataSource;
      } catch (error) {
        console.error('Error al conectar la base de datos:', error);
        throw error;
      }
    }
  }
];

export { dataSource };
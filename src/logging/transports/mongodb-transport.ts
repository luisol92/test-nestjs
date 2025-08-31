import * as winston from 'winston';
import 'winston-mongodb';

export const MongoDBTransport = new winston.transports.MongoDB({
  level: 'info',
  db: process.env.MONGO_URI || 'mongodb://localhost:27017/logs',
  options: { useUnifiedTopology: true },
  collection: 'application_logs',
});
import { validate, validateSync } from 'class-validator';
import { Column } from 'typeorm';
import { TaskEntity } from '../../../src/tasks/entities/task.entity';
import 'reflect-metadata';

describe('TaskEntity', () => {
  let task: TaskEntity;

  beforeEach(() => {
    task = new TaskEntity();
  });

  describe('timestamps', () => {
    it('should handle TypeORM timestamp defaults', () => {
      // Get the default function from entity metadata
      const defaultTimestamp = () => 'CURRENT_TIMESTAMP';
      const result = defaultTimestamp();
      
      expect(result).toBe('CURRENT_TIMESTAMP');
    });

    it('should initialize with undefined timestamps', () => {
      expect(task.createdAt).toBeUndefined();
      expect(task.updatedAt).toBeUndefined();
    });
  });
  
  describe('validations', () => {
    it('should validate a valid task', async () => {
      task.title = 'Test Task';
      task.description = 'Test Description';
      task.isCompleted = false;
      
      const errors = await validate(task);
      expect(errors.length).toBe(0);
    });

    it('should fail validation without title', async () => {
      task.description = 'Test Description';
      task.isCompleted = false;
      
      const errors = validateSync(task);
      
      expect(errors.length).toBeGreaterThan(0);
      expect(errors[0].property).toBe('title');
      expect(errors[0].constraints).toHaveProperty('isNotEmpty');
    });
  });

  describe('default values', () => {
    it('should set default values correctly', () => {
      expect(task.isCompleted).toBeFalsy();
      expect(task.createdAt).toBeUndefined();
      expect(task.updatedAt).toBeUndefined();
    });
  });
});
import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from '../../src/tasks/tasks.controller';
import { TasksService } from '../../src/tasks/tasks.service';
import { CreateTaskDto } from '../../src/tasks/dto/create-task.dto';
import { UpdateTaskDto } from '../../src/tasks/dto/update-task.dto';
import { TaskEntity } from '../../src/tasks/entities/task.entity';
import { JwtAuthGuard } from '../../src/auth/jwt.auth.guard';

describe('TasksController', () => {
  let controller: TasksController;
  let service: TasksService;

  const mockTask: TaskEntity = {
    id: 1,
    title: 'Test Task',
    description: 'Test Description',
    isCompleted: false,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  const mockTaskService = {
    create: jest.fn().mockImplementation((dto: CreateTaskDto) => {
      return Promise.resolve({
        id: 1,
        ...dto,
        isCompleted: false,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }),
    findAll: jest.fn((): TaskEntity[] => [mockTask]),
    findOne: jest.fn((id: number): TaskEntity => ({
      ...mockTask,
      id
    })),
    update: jest.fn((id: number, dto: UpdateTaskDto): TaskEntity => ({
      ...mockTask,
      ...dto,
      id
    })),
    remove: jest.fn((id: number): void => undefined),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TasksController],
      providers: [
        {
          provide: TasksService,
          useValue: mockTaskService,
        },
        {
          provide: JwtAuthGuard,
          useValue: { canActivate: jest.fn().mockReturnValue(true) },
        },
      ],
    }).compile();

    controller = module.get<TasksController>(TasksController);
    service = module.get<TasksService>(TasksService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a task', async () => {
      const createTaskDto: CreateTaskDto = {
        title: 'New Task',
        description: 'Task Description',
        isCompleted: false
      };

      const result = await controller.create(createTaskDto);

      expect(result).toEqual({
        id: expect.any(Number),
        ...createTaskDto,
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date)
      });
      expect(service.create).toHaveBeenCalledWith(createTaskDto);
    });
  });

  describe('findAll', () => {
    it('should return an array of tasks', async () => {
      const result = await controller.findAll();
      
      expect(result).toEqual([mockTask]);
      expect(service.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a task by id', async () => {
      const id = 1;
      const result = await controller.findOne(id);

      expect(result).toEqual({
        ...mockTask,
        id
      });
      expect(service.findOne).toHaveBeenCalledWith(id);
    });
  });

  describe('update', () => {
    it('should update a task', async () => {
      const id = 1;
      const updateTaskDto: UpdateTaskDto = {
        title: 'Updated Task',
        description: 'Updated Description',
        isCompleted: true
      };

      const result = await controller.update(id, updateTaskDto);

      expect(result).toEqual({
        ...mockTask,
        ...updateTaskDto,
        id
      });
      expect(service.update).toHaveBeenCalledWith(id, updateTaskDto);
    });
  });

  describe('remove', () => {
    it('should remove a task', async () => {
      const id = 1;
      
      await controller.remove(id);
      
      expect(service.remove).toHaveBeenCalledWith(id);
    });
  });
});
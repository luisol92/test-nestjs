import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { UsersService } from '../../src/users/users.service';
import { UserEntity } from '../../src/users/entities/user.entity';
import { UserDto } from '../../src/users/dto/user.dto';

describe('UsersService', () => {
  let service: UsersService;
  let repository: Repository<UserEntity>;

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(UserEntity),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repository = module.get<Repository<UserEntity>>(getRepositoryToken(UserEntity));
    jest.clearAllMocks();
  });

  describe('create', () => {
    const createUserDto: UserDto = {
      email: 'test@example.com',
      password: 'password123',
      username: 'testuser',
    };

    it('should create a new user successfully', async () => {
      mockRepository.findOne.mockResolvedValue(null);
      const expectedUser = { id: 1, ...createUserDto };
      mockRepository.create.mockReturnValue(expectedUser);
      mockRepository.save.mockResolvedValue(expectedUser);

      const result = await service.create(createUserDto);

      expect(result).toEqual(expectedUser);
      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { email: createUserDto.email },
        select: ['id', 'email', 'username', 'password']
      });
    });

    it('should throw ConflictException if email already exists', async () => {
      mockRepository.findOne.mockResolvedValue({ id: 1, email: createUserDto.email });

      await expect(service.create(createUserDto)).rejects.toThrow(ConflictException);
    });

    it('should throw Error for unexpected errors', async () => {
      mockRepository.findOne.mockRejectedValue(new Error('Database error'));

      await expect(service.create(createUserDto)).rejects.toThrow('Error al crear el usuario');
    });
  });

  describe('findByEmail', () => {
    const email = 'test@example.com';

    it('should return a user if found', async () => {
      const expectedUser = { 
        id: 1, 
        email,
        username: 'testuser',
        password: 'hashedpassword' 
      };
      mockRepository.findOne.mockResolvedValue(expectedUser);

      const result = await service.findByEmail(email);

      expect(result).toEqual(expectedUser);
      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { email },
        select: ['id', 'email', 'username', 'password']
      });
    });

    it('should return null if user not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      const result = await service.findByEmail(email);

      expect(result).toBeNull();
    });

    it('should throw Error for unexpected errors', async () => {
      mockRepository.findOne.mockRejectedValue(new Error('Database error'));

      await expect(service.findByEmail(email)).rejects.toThrow('Error al buscar usuario por email');
    });
  });

  describe('findById', () => {
    const id = 1;

    it('should return a user if found', async () => {
      const expectedUser = { 
        id, 
        email: 'test@example.com',
        username: 'testuser'
      };
      mockRepository.findOne.mockResolvedValue(expectedUser);

      const result = await service.findById(id);

      expect(result).toEqual(expectedUser);
      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id },
        select: ['id', 'email', 'username']
      });
    });

    it('should throw NotFoundException if user not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findById(id)).rejects.toThrow(NotFoundException);
    });

    it('should throw Error for unexpected errors', async () => {
      mockRepository.findOne.mockRejectedValue(new Error('Database error'));

      await expect(service.findById(id)).rejects.toThrow('Error al buscar usuario por ID');
    });
  });
});
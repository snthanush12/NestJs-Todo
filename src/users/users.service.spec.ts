import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UsersService } from './users.service';

type MockRepository<T extends object = object> = Partial<
  Record<keyof Repository<T>, jest.Mock>
>;

const createRepositoryMock = <T extends object>(): MockRepository<T> => ({
  create: jest.fn(),
  findOne: jest.fn(),
  remove: jest.fn(),
  save: jest.fn(),
});

describe('UsersService', () => {
  let service: UsersService;
  let userRepository: MockRepository<User>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: createRepositoryMock<User>(),
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    userRepository = module.get<MockRepository<User>>(getRepositoryToken(User));
  });

  it('returns a user without the password', async () => {
    userRepository.findOne?.mockResolvedValue({
      id: 1,
      name: 'Ada',
      email: 'ada@example.com',
      password: 'secret',
      todos: [],
    });

    await expect(service.findById(1)).resolves.toEqual({
      id: 1,
      name: 'Ada',
      email: 'ada@example.com',
      todos: [],
    });
  });

  it('throws when a user cannot be found', async () => {
    userRepository.findOne?.mockResolvedValue(null);

    await expect(service.findById(1)).rejects.toBeInstanceOf(NotFoundException);
  });

  it('rejects duplicate emails during create', async () => {
    userRepository.findOne?.mockResolvedValue({ id: 1 });

    await expect(
      service.create({
        name: 'Ada',
        email: 'ada@example.com',
        password: 'secret123',
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});

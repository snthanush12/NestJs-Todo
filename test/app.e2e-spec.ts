import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from '../src/auth/auth.controller';
import { AuthService } from '../src/auth/auth.service';

describe('AuthController (e2e)', () => {
  let controller: AuthController;
  const authService = {
    register: jest.fn().mockResolvedValue({
      message: 'User registered successfully',
    }),
    login: jest.fn().mockResolvedValue({
      access_token: 'token',
    }),
  };

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: authService,
        },
      ],
    }).compile();

    controller = moduleFixture.get<AuthController>(AuthController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('/auth/register (POST)', () => {
    return expect(
      controller.register({
        name: 'Ada',
        email: 'ada@example.com',
        password: 'secret123',
      }),
    ).resolves.toEqual({
      message: 'User registered successfully',
    });
  });

  it('/auth/login (POST)', () => {
    return expect(
      controller.login({
        email: 'ada@example.com',
        password: 'secret123',
      }),
    ).resolves.toEqual({
      access_token: 'token',
    });
  });
});

import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './entities/todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { TodoQueryDto } from './dto/todo-query.dto';

type NormalizedTodoQuery = Omit<TodoQueryDto, 'page' | 'limit'> & {
  page: number;
  limit: number;
};

@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(Todo)
    private todoRepository: Repository<Todo>,
  ) {}

  // CREATE TODO
  async create(createTodoDto: CreateTodoDto, userId: number) {
    const todo = this.todoRepository.create({
      ...createTodoDto,
      user: {
        id: userId,
      },
    });
    return this.todoRepository.save(todo);
  }

  // GET ALL TODOs
  async findAll(userId: number, queryParams: NormalizedTodoQuery) {
    const {
      status,
      search,
      sortBy = 'createdAt',
      order = 'DESC',
      page = 1,
      limit = 5,
    } = queryParams;
    const allowedSortFields = ['id', 'title', 'completed', 'createdAt'];

    if (!allowedSortFields.includes(sortBy)) {
      throw new BadRequestException('Invalid sort field');
    }

    const sortOrder = order === 'ASC' ? 'ASC' : 'DESC';
    const query = this.todoRepository.createQueryBuilder('todo');

    query.where('todo.userId = :userId', {
      userId,
    });

    // Filtering
    if (status === 'completed') {
      query.andWhere('todo.completed = true');
    }

    if (status == 'pending') {
      query.andWhere('todo.completed = false');
    }

    if (search) {
      query.andWhere('LOWER(todo.title) LIKE LOWER(:search)', {
        search: `%${search}%`,
      });
    }

    // Pagination
    query.skip((page - 1) * limit).take(limit);

    // Ordering
    query.orderBy(`todo.${sortBy}`, sortOrder);

    const [todos, total] = await query.getManyAndCount();
    return {
      data: todos,
      total,
      page: Number(page),
      limit: Number(limit),
    };
  }

  // GET SINGLE TODO
  async findOne(id: number, userId: number) {
    const todo = await this.todoRepository.findOne({
      where: { id, user: { id: userId } },
    });

    if (!todo) {
      throw new NotFoundException('Todo not found');
    }

    return todo;
  }

  // UPDATE TODO
  async update(id: number, userId: number, updateTodoDto: UpdateTodoDto) {
    const todo = await this.findOne(id, userId);
    Object.assign(todo, updateTodoDto);
    return this.todoRepository.save(todo);
  }

  // DELETE TODO
  async remove(id: number, userId: number) {
    const todo = await this.findOne(id, userId);
    await this.todoRepository.remove(todo);
    return {
      message: 'Todo deleted successfully',
    };
  }
}

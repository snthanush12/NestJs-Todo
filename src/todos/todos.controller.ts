import { TodoService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import type { AuthenticatedUser } from 'src/auth/types/authenticated-user.type';
import { currentUser } from 'src/common/decorators/current-user.decorator';
import { TodoQueryDto } from './dto/todo-query.dto';

@UseGuards(JwtAuthGuard)
@Controller('todos')
export class TodosController {
  constructor(private readonly todoService: TodoService) {}

  // CREATE TODO
  @Post()
  create(
    @Body() createTodoDto: CreateTodoDto,
    @currentUser() user: AuthenticatedUser,
  ) {
    return this.todoService.create(createTodoDto, user.id);
  }

  // GET ALL TODOS
  @Get()
  findAll(
    @currentUser() user: AuthenticatedUser,
    @Query() query: TodoQueryDto,
  ) {
    return this.todoService.findAll(user.id, {
      ...query,
      page: Number(query.page) || 1,
      limit: Number(query.limit) || 5,
    });
  }

  // GET SINGLE TODO
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @currentUser() user: AuthenticatedUser,
  ) {
    return this.todoService.findOne(id, user.id);
  }

  // UPDATE TODO
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @currentUser() user: AuthenticatedUser,
    @Body() updateTodoDto: UpdateTodoDto,
  ) {
    return this.todoService.update(id, user.id, updateTodoDto);
  }

  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @currentUser() user: AuthenticatedUser,
  ) {
    return this.todoService.remove(id, user.id);
  }
}

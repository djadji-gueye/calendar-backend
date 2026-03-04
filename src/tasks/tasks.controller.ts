import { Controller, Get, Post, Put, Delete, Param, Body, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll(@Query('date') date?: string) {
    return this.tasksService.findAll(date);
  }

  @Post()
  create(@Body() body: { title: string; date: string; order?: number; color?: string }) {
    return this.tasksService.create(body);
  }

  @Put('reorder')
  reorder(@Body() body: { tasks: { id: string; order: number; date: string }[] }) {
    return this.tasksService.reorder(body.tasks);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.tasksService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tasksService.remove(id);
  }
}

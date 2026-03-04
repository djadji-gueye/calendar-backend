import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from './task.schema';

@Injectable()
export class TasksService {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) {}

  async findAll(date?: string): Promise<Task[]> {
    const filter = date ? { date } : {};
    return this.taskModel.find(filter).sort({ order: 1 }).exec();
  }

  async create(body: { title: string; date: string; order?: number; color?: string }): Promise<Task> {
    const count = await this.taskModel.countDocuments({ date: body.date });
    const task = new this.taskModel({ ...body, order: body.order ?? count });
    return task.save();
  }

  async update(id: string, body: Partial<{ title: string; date: string; order: number; color: string }>): Promise<Task> {
    const task = await this.taskModel.findByIdAndUpdate(id, body, { new: true });
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async reorder(tasks: { id: string; order: number; date: string }[]): Promise<void> {
    await Promise.all(
      tasks.map(({ id, order, date }) =>
        this.taskModel.findByIdAndUpdate(id, { order, date })
      )
    );
  }

  async remove(id: string): Promise<void> {
    await this.taskModel.findByIdAndDelete(id);
  }
}

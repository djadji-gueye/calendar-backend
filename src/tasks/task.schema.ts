import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TaskDocument = Task & Document;

@Schema({ timestamps: true })
export class Task {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  date: string; // format: YYYY-MM-DD

  @Prop({ default: 0 })
  order: number;

  @Prop({ default: '#4A90E2' })
  color: string;
}

export const TaskSchema = SchemaFactory.createForClass(Task);

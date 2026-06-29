import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

// this type represents a flashcard document from MongoDB
// HydratedDocument adds MongoDB fields like _id, save(), etc.
export type FlashcardDocument = HydratedDocument<Flashcard>;

@Schema()
export class Flashcard {
  @Prop({ required: true })
  question!: string;

  @Prop({ required: true })
  answer!: string;

  @Prop({ required: true })
  category!: string;

  @Prop({ default: false })
  needsPractice!: boolean;
}

// this converts the class into a Mongoose schema object
export const FlashcardSchema = SchemaFactory.createForClass(Flashcard);
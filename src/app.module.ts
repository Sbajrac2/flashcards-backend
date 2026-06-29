import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { FlashcardsModule } from './flashcards/flashcards.module';

@Module({
  imports: [
    // loads .env file and makes it available everywhere
    ConfigModule.forRoot({ isGlobal: true }),

    // connects to MongoDB using the URI from .env
    MongooseModule.forRoot(process.env.MONGODB_URI as string),

    FlashcardsModule,
  ],
})
export class AppModule {}
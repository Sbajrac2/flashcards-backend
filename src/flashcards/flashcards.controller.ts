import { Controller, Get, Post, Delete, Patch, Body, Param } from '@nestjs/common';
import { FlashcardsService } from './flashcards.service';
import { CreateFlashcardDto } from './dto/create-flashcard.dto';

@Controller('flashcards')
export class FlashcardsController {
  constructor(private readonly flashcardsService: FlashcardsService) {}

  @Get()
  async findAll() {
    return this.flashcardsService.getAll();
  }

  @Post()
  async create(@Body() body: CreateFlashcardDto) {
    return this.flashcardsService.create(body);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.flashcardsService.delete(id);
  }

  @Patch(':id/practice')
  async togglePractice(@Param('id') id: string) {
    return this.flashcardsService.toggleNeedsPractice(id);
  }

  // must stay above :id routes or NestJS treats "random" as an id
  @Get('random')
  async getRandom() {
    return this.flashcardsService.getRandom();
  }
}
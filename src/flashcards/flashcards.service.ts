// import { Injectable, NotFoundException } from '@nestjs/common';
// import { Flashcard } from './flashcards.interface';
// import { CreateFlashcardDto } from './dto/create-flashcard.dto';

// @Injectable()
// export class FlashcardsService {
//     //db for now
//     private flashcards: Flashcard[] = [
//         {
//             id: '1',
//             question: 'What is TypeScript?',
//             answer: 'TypeScript is a typed superset of JavaScript that compiles to plain JavaScript.',
//             category: 'TypeScript',
//             needsPractice: false,
//         },
//     ];
//     //get all flashcards - Get /flashcards
//     getAll(): Flashcard[] {
//         return this.flashcards;
//     }

//     //add new flashcard and return it - POST /flashcards
//     create(data: CreateFlashcardDto): Flashcard {
//         const newCard: Flashcard = {
//             id: crypto.randomUUID(),
//             question: data.question,
//             answer: data.answer,
//             category: data.category,
//             needsPractice: false,
//         };
//         this.flashcards.push(newCard);
//         return newCard;
//     }    
    
//     //find card by id and delete from array
//     delete(id: string): void {
//         this.flashcards = this.flashcards.filter(card => card.id !== id);
//     }

//     //switch needsPractice as T/F
//     toggleNeedsPractice(id: string): Flashcard {
//         const card = this.flashcards.find(card => card.id === id);

//         //if card not found, throw error
//         if (!card) throw new NotFoundException(`Flashcard with id ${id} not found`);
        
//         card.needsPractice = !card.needsPractice;
//         return card;
//     }

//     //pick random card from array
//     getRandom(): Flashcard {
//         const randomIndex = Math.floor(Math.random() * this.flashcards.length);
//         return this.flashcards[randomIndex];
//     }
// }


import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Flashcard, FlashcardDocument } from './flashcard.schema';
import { CreateFlashcardDto } from './dto/create-flashcard.dto';

@Injectable()
export class FlashcardsService {
  constructor(
    // injects the Mongoose model so we can query MongoDB
    @InjectModel(Flashcard.name)
    private flashcardModel: Model<FlashcardDocument>
  ) {}

  // fetches all flashcards from MongoDB
  async getAll(): Promise<FlashcardDocument[]> {
    return this.flashcardModel.find().exec();
  }

  // creates a new flashcard document and saves it
  async create(data: CreateFlashcardDto): Promise<FlashcardDocument> {
    const newCard = new this.flashcardModel({
      question: data.question,
      answer: data.answer,
      category: data.category,
      needsPractice: false,
    });
    return newCard.save();
  }

  // finds and removes a card by its MongoDB _id
  async delete(id: string): Promise<void> {
    await this.flashcardModel.findByIdAndDelete(id).exec();
  }

  // flips needsPractice and returns the updated card
  async toggleNeedsPractice(id: string): Promise<FlashcardDocument> {
    
    const card = await this.flashcardModel.findById(id).exec();

    //if card not found, throw error
    if (!card) throw new NotFoundException(`Flashcard with id ${id} not found`);
    
    card.needsPractice = !card.needsPractice;
    return card.save();
  }

  // picks a random card using MongoDB aggregation
  async getRandom(): Promise<FlashcardDocument> {
    const results = await this.flashcardModel.aggregate([
      { $sample: { size: 1 } }
    ]);
    return results[0];
  }
}
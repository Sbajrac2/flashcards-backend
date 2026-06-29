//DTO  - data transfer object
//defines what frontend must send to backend when creating a flashcard
// this is what i excpect to receive from the outside

export class CreateFlashcardDto {
    question!: string;
    answer!: string;
    category!: string;
}
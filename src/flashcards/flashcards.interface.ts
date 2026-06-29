//telling typescript what a flashcard look like
//service and controller use this shape

export interface Flashcard {
    //unique id
    id: string;

    //interview question
    question: string;

    //answer
    answer: string;

    //eg: "JavaScript", "TypeScript", "NestJS"
    category: string;

    //true if i flag this as needing more practice
    needsPractice: boolean;
}


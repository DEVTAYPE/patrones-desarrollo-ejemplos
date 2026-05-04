type TDifficulty = "easy" | "medium" | "hard";
type TCategory = "programming" | "network";

class Question {
  constructor(
    public readonly id: string,
    public readonly text: string,
    public readonly difficulty: TDifficulty,
    public readonly category: TCategory,
  ) {}
}

class Exam {
  constructor(
    public readonly questions: Question[],
    public readonly totalQuestions: number,
    public readonly difficulty?: TDifficulty,
    public readonly categories?: TCategory[],
  ) {}
}

// Clase builder

class ExamBuilder {
  private questionsPool: Question[] = [];

  private numQuestions!: number;
  private difficulty?: TDifficulty;
  private categories?: TCategory[];
  private randomize: boolean = true;

  constructor(allQuestions: Question[]) {
    this.questionsPool = allQuestions;
  }

  // metodos para generar examenes
  setNumberOfQuestions(n: number): this {
    this.numQuestions = n;
    return this;
  }

  setDifficulty(difficulty: TDifficulty): this {
    this.difficulty = difficulty;
    return this;
  }

  setCategories(categories: TCategory[]): this {
    this.categories = categories;
    return this;
  }

  enableRandomize(flag: boolean): this {
    this.randomize = flag;
    return this;
  }

  private shuffle(array: Question[]): Question[] {
    return array.sort(() => Math.random() - 0.5);
  }

  // metodo builder
  build(): Exam {
    if (!this.numQuestions) {
      throw new Error("Debes definir el número de preguntas");
    }

    let filtered = [...this.questionsPool];

    // Filtrar por dificultad
    if (this.difficulty) {
      filtered = filtered.filter((q) => q.difficulty === this.difficulty);
    }

    // Filtrar por categorías
    if (this.categories && this.categories.length > 0) {
      filtered = filtered.filter((q) => this.categories!.includes(q.category));
    }

    if (filtered.length < this.numQuestions) {
      throw new Error("No hay suficientes preguntas disponibles");
    }

    // Randomizar
    if (this.randomize) {
      filtered = this.shuffle(filtered);
    }

    const selected = filtered.slice(0, this.numQuestions);

    return new Exam(
      selected,
      this.numQuestions,
      this.difficulty,
      this.categories,
    );
  }
}

// generar examenes
const allQuestions = [
  new Question("1", "¿Qué es JS?", "easy", "programming"),
  new Question("2", "¿Qué es closure?", "medium", "programming"),
  new Question("3", "¿Qué es TCP?", "easy", "network"),
];

const examEasy = new ExamBuilder(allQuestions)
  .setNumberOfQuestions(2)
  .setDifficulty("easy")
  .setCategories(["programming", "network"])
  .build();

const generalExams = new ExamBuilder(allQuestions)
  .setNumberOfQuestions(3)
  .enableRandomize(true)
  .build();

console.log(examEasy);
console.log("==============================");
console.log(generalExams);

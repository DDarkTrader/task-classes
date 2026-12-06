export class Counter {
    // Поле счетчика
    public counter: number;

    // Конструктор с параметром по умолчанию
    constructor(start: number = 0) {
        this.counter = start;
    }

    // Метод увеличения
    increment(): number {
        this.counter += 1;
        return this.counter;
    }

    // Метод уменьшения
    decrement(): number {
        this.counter -= 1;
        return this.counter;
    }
}

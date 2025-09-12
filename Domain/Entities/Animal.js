export class Animal 
{
	#age; #sound; #food;
	
	constructor(name, age, sound, food) { this.name = name; this.#age = age; this.#sound = sound; this.#food = food; }

	get age() { return this.#age; }
	set age(value) { this.#age = value; }

	get sound() { return this.#sound; }
	set sound(value) { this.#sound = value; }

	get food() { return this.#food; }
	set food(value) { this.#food = value; }

	get type() { return this.constructor.name; }

	setName(newName) { this.name = newName; return this; }
	setAge(newAge) { this.age = newAge; return this; }
	setSound(newSound) { this.sound = newSound; return this; }
	setFood(newFood) { this.food = newFood; return this; }

	makeSound() { return `${this.name} makes a sound: ${this.sound}`; }
	feed(food = this.food) { return `${this.name} eats ${food}.`; }
	
	toJson() { return { Name: this.name, Age: this.age, Species: this.type, Sound: this.sound, Food: this.food }; }
	static fromJson(obj) { return new Animal(obj.Name ?? "Unknown", obj.Age ?? 0, obj.Sound ?? "", obj.Food ?? ""); }
}

export class Dog extends Animal
{
	constructor(name, age = 0, sound = "woof", food = "meat") { super(name, age, sound, food); }

	makeSound() { return `${this.name} barks: ${this.sound}`; }
	feed(food = this.food) { return `${this.name} the dog eats ${food}.`; }
}

export class Cat extends Animal
{
	constructor(name, age = 0, sound = "meow", food = "fish") { super(name, age, sound, food); }

	makeSound() { return `${this.name} meows: ${this.sound}`; }
	feed(food = this.food) { return `${this.name} the cat eats ${food}.`; }
}

export class Parrot extends Animal
{
	constructor(name, age = 0, sound = "hello", food = "seeds") { super(name, age, sound, food); }

	makeSound() { return `${this.name} says "${this.sound}"`; }
	feed(food = this.food) { return `${this.name} the parrot eats ${food}.`; }
}
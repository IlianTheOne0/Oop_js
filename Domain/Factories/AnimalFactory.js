import { Dog, Cat, Parrot, Animal } from "../Entities/Animal.js";

export class AnimalFactory
{
  	create(type, name, age, sound, food)
	{
    	switch ((type || "").toLowerCase())
		{
      		case "dog": { return new Dog(name, age ?? 0, sound ?? "woof", food ?? "meat"); }
      		case "cat": { return new Cat(name, age ?? 0, sound ?? "meow", food ?? "fish"); }
      		case "parrot": { return new Parrot(name, age ?? 0, sound ?? "hello", food ?? "seeds"); }
      		default: { return new Animal(name, age ?? 0, sound ?? "", food ?? ""); }
    	}
  	}

  	createFromData(obj) { return this.create(obj.Species, obj.Name, obj.Age, obj.Sound, obj.Food); }
}
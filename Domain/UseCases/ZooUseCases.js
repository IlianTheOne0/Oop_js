import { Animal } from "../Entities/Animal.js";

export function addAnimal(zoo, animal)
{
  	if (!(animal instanceof Animal)) { throw new TypeError("addAnimal expects an Animal instance"); }

  	zoo.addAnimal(animal);
  	
	return zoo;
}
export function removeLastAnimal(zoo)
{
	const list = zoo.animals;
	if (!list.length) { return null; }
	const last = list[list.length - 1];
	
	zoo.removeAnimal(last);
	return last;
}

export function makeAllSounds(zoo) { return zoo.animals.map(item => item.makeSound()); }
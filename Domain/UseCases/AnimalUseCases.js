import { Dog, Cat, Parrot } from "../Entities/Animal.js";

export function setName(animal, newName) { animal.setName(newName); return animal; }
export function setAge(animal, newAge) { animal.setAge(newAge); return animal; }
export function setSound(animal, newSound) { animal.setSound(newSound); return animal; }
export function setFood(animal, newFood) { animal.setFood(newFood); return animal; }

export function makeSounds(animals) { return animals.map(item => item.makeSound()); }
export function feedAnimals(animals)
{
  	return animals.map
	(
		item =>
		{
			switch (true)
			{
				case (item instanceof Dog): { return item.feed(item.food); }
				case (item instanceof Cat): { return item.feed(item.food); }
				case (item instanceof Parrot): { return item.feed(item.food); }
				default: { return item.feed(); }
			}
		}
	);
}
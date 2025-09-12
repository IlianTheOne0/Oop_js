import { Animal } from "./Animal.js";
import { Zoo } from "./Zoo.js";

export class ZooKeeper
{
	#species = [];
	
	constructor(name = "Unknown", species = []) { this.name = name; this.#species = species; }

	get species() { return [...this.#species]; }

	addSpecies(species)
	{
		if (!this.#species.includes(species)) { this.#species.push(species); }
		return this;
	}
	removeSpecies(species)
	{
		this.#species = this.#species.filter(item => item !== species);
		return this;
	}

	listSpecies() { return this.#species.join(", "); }


	feedAll(animals, foodStrategy)
	{
		const strategy = typeof foodStrategy === "function" ? foodStrategy : (item => item.food);
		return animals.map(item => item.feed(strategy(item)));
	}


	transferAnimal(animal, fromZoo, toZoo)
	{
		if (!(animal instanceof Animal)) { throw new TypeError("animal must be an Animal instance"); }
		if (!(fromZoo instanceof Zoo) || !(toZoo instanceof Zoo)) { throw new TypeError("fromZoo and toZoo must be Zoo instances"); }

		const type = animal.constructor?.name ?? (animal.type || "");
		if (this.#species.length && !this.#species.includes(type)) { throw new Error(`${this.name} is not authorized to transfer ${type} (${animal.name})`); }


		if (typeof fromZoo.removeAnimal === "function") { fromZoo.removeAnimal(animal); }
		else if (typeof fromZoo._removeAnimalInstance === "function") { fromZoo._removeAnimalInstance(animal); }
		else { throw new Error("fromZoo does not provide a remove API. Add Zoo.removeAnimal or Zoo._removeAnimalInstance"); }


		if (typeof toZoo.addAnimal === "function") { toZoo.addAnimal(animal); }
		else if (typeof toZoo._addAnimalInstance === "function") { toZoo._addAnimalInstance(animal); }
		else
		{
			if (typeof fromZoo._addAnimalInstance === "function") { fromZoo._addAnimalInstance(animal); }
			throw new Error("toZoo does not provide an add API. Add Zoo.addAnimal or Zoo._addAnimalInstance");
		}

		return { keeper: this.name, animal: animal.name, from: fromZoo.name, to: toZoo.name };
	}
}
import { Animal } from "./Animal.js";

export class Zoo
{
	#animals = [];
	
  	constructor(name = "Zoo") { this.name = name; }

  	get animals() { return this.#animals; }

	addAnimal(animal)
	{
		if (!(animal instanceof Animal)) { throw new TypeError("addAnimal expects an Animal instance"); }
		this.#animals.push(animal);
		return this;
	}
	removeAnimal(animal)
	{
  		const id = this.#animals.findIndex(item => item.name === animal.name && item.constructor.name === animal.constructor.name);
  		if (id >= 0) this.#animals.splice(id, 1);
  		return this;
	}

	makeAllSounds() { return this.#animals.map(item => item.makeSound()); }

  	toJson()
	{
  		return JSON.stringify
		(
			{
				Name: this.name,
				Animals: this.#animals.map(item => item.toJson())
  			},
			null,
			2
		);
  	}
  	static fromJsonString(jsonString, factory)
  	{
	    const parsed = JSON.parse(jsonString);
    	const newZoo = new Zoo(parsed.Name);

    	if (Array.isArray(parsed.Animals))
		{
      		parsed.Animals.forEach
			(
				item =>
				{
					const inst = factory.createFromData(item);
					if (inst) { newZoo.addAnimal(inst); }
				}
			);
		}
		
    	return newZoo;
  	}
}
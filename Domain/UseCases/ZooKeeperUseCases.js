export function addSpecies(keeper, species)
{
  	if (!keeper) { throw new TypeError("keeper is required"); }
  	if (typeof keeper.addSpecies === "function") { return keeper.addSpecies(species); }
  
  	const list = Array.isArray(keeper.species) ? [...keeper.species] : [];

  	if (!list.includes(species)) { list.push(species); }
  	if (typeof keeper.species !== "undefined") { keeper.species = list; }
  	
	return keeper;
}
export function removeSpecies(keeper, species)
{
  	if (!keeper) { throw new TypeError("keeper is required"); }
  	if (typeof keeper.removeSpecies === "function") { return keeper.removeSpecies(species); }

	const list = Array.isArray(keeper.species) ? keeper.species.filter(item => item !== species) : [];

	if (typeof keeper.species !== "undefined") { keeper.species = list; }
  	
	return keeper;
}
export function listSpecies(keeper)
{
  	if (!keeper) { throw new TypeError("keeper is required"); }

  	if (typeof keeper.listSpecies === "function") { return keeper.listSpecies(); }
  	
	return Array.isArray(keeper.species) ? keeper.species.join(", ") : "";
}

export function feedAllAnimals(keeper, animals, foodStrategy = null)
{
  	if (!keeper) { throw new TypeError("keeper is required"); }
  	if (!Array.isArray(animals)) { throw new TypeError("animals must be an array"); }

  	const responsible = Array.isArray(keeper.species) ? keeper.species : [];

  	return animals.map
	(
		item =>
		{
    		const type = item.constructor?.name ?? (item.type || "");
    		if (responsible.length && !responsible.includes(type)) { return `${keeper.name} is not responsible for ${item.name} (${type})`; }

    		const food = typeof foodStrategy === "function" ? foodStrategy(item) : (item.food ?? "food");

    		if (typeof item.feed === "function") { return item.feed(food); }
    		return `${item.name} eats ${food}.`;
  		}
	);
}

export function transferAnimal(keeper, animal, fromZoo, toZoo)
{
  	if (!keeper || !animal || !fromZoo || !toZoo) { throw new TypeError("keeper, animal, fromZoo and toZoo are required"); }

  	const type = animal.constructor?.name ?? (animal.type || "");
  	const responsible = Array.isArray(keeper.species) ? keeper.species : [];

  	if (responsible.length && !responsible.includes(type)) { throw new Error(`${keeper.name} is not authorized to transfer ${type} (${animal.name})`); }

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

  	return { keeper: keeper.name, animal: animal.name, from: fromZoo.name, to: toZoo.name };
}
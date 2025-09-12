import { addAnimal, makeAllSounds } from "../../Domain/UseCases/ZooUseCases.js";
import { feedAnimals } from "../../Domain/UseCases/AnimalUseCases.js";
import { ZooKeeper } from "../../Domain/Entities/ZooKeeper.js";
import { Zoo } from "../../Domain/Entities/Zoo.js";

export function Start(deps)
{
  	const 
	{
		animalFactory,
    	zooRepo
  	} = deps;

  	const zoo = new Zoo("ITStep Zoo");

	const rex = animalFactory.create("dog", "Rex", 2, "woof", "meat");
	const mittens = animalFactory.create("cat", "Mittens", 3, "meow", "fish");
	const polly = animalFactory.create("parrot", "Polly", 1, "hello", "seeds");

  	addAnimal(zoo, rex);
  	addAnimal(zoo, mittens);
  	addAnimal(zoo, polly);

  	const keeper = new ZooKeeper("John Doe");
  	keeper.addSpecies("Dog").addSpecies("Cat").addSpecies("Parrot");

  	console.log("Zoo name:", zoo.name);
  	console.log("Keeper:", keeper.name);
  	console.log("Keeper species:", keeper.listSpecies());

  	console.log("\n--- Animals created ---");
  	zoo.animals.forEach(item => console.log(`${item.constructor.name}: ${item.name}`));

  	console.log("\n--- Sounds ---");
  	makeAllSounds(zoo).forEach(item => console.log(item));

  	console.log("\n--- Feeding ---");
  	feedAnimals(zoo.animals).forEach(item => console.log(item));

  	zooRepo.save(zoo);
  	const loadedZoo = zooRepo.load(zoo.name, animalFactory);

  	console.log("\n--- Zoo JSON ---");
  	console.log(zoo.toJson());

  	console.log("\n--- Loaded Zoo ---");
  	console.log("Loaded zoo name:", loadedZoo?.name ?? "null");
  	console.log("Loaded animals:", loadedZoo?.animals.map(item => `${item.constructor.name} ${item.name}`).join(", "));
}
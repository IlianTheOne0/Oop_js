import { AnimalFactory } from "./Domain/Factories/AnimalFactory.js";
import { ZooRepository } from "./Infrastructure/Repositories/ZooRepository.js";
import { Start } from "./Presentation/Console/Console.js";

const animalFactory = new AnimalFactory();
const zooRepo = new ZooRepository();

Start
(
	{
		animalFactory,
		zooRepo
	}
);
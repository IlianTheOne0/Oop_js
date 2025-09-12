import { IZooRepository } from "../../Domain/Repositories/IZooRepository.js";
import { Zoo } from "../../Domain/Entities/Zoo.js";

export class ZooRepository extends IZooRepository
{
  	constructor() { super(); this.store = new Map(); }

  	save(zoo)
  	{
		if (!(zoo instanceof Zoo)) { throw new TypeError("save expects a Zoo"); }
    	this.store.set(zoo.name, zoo.toJson());
    	return true;
	}

  	load(zooName, factory)
	{
	    const json = this.store.get(zooName);
	    if (!json) { return null; }
    	return Zoo.fromJsonString(json, factory);
  	}
}
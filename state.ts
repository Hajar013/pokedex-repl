import { createInterface, type Interface } from "readline";
import { PokeAPI, type Pokemon } from "./pokeapi.js";
import { commandHelp, commandExit, commandMap, commandMapBack } from "./commands.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
export type CLICommand = {
  name: string;
  description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
pokedex: Record<string, Pokemon>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const pokeapi = new PokeAPI();

  const state: State = {
    rl,
    commands: {} as Record<string, CLICommand>,
    pokeapi,
    nextLocationsURL: null,
    prevLocationsURL: null,
pokedex: {},  
};

  state.commands = {
    help: { name: "help", description: "Displays a help message", callback: commandHelp },
    exit: { name: "exit", description: "Exit the Pokedex", callback: commandExit },
    map: { name: "map", description: "Displays the next 20 locations", callback: commandMap },
    mapb: { name: "mapb", description: "Displays the previous 20 locations", callback: commandMapBack },
explore: {
  name: "explore",
  description: "Explore a location area",
  callback: commandExplore,
},
catch: {
  name: "catch",
  description: "Catch a Pokémon",
  callback: commandCatch,
},
    inspect: { name: "inspect", description: "Inspect a Pokémon you caught", callback: commandInspect }, 
  pokedex: { name: "pokedex", description: "Show all caught Pokémon", callback: commandPokedex },
};

  return state;
}



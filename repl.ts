import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input.toLowerCase().trim().split(/\s+/);
}
export async function startREPL(state: State) {
  const { rl, commands } = state;
  rl.prompt();

  rl.on("line", async (input: string) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const command = commands[words[0]];
    if (!command) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }

    try {
      await command.callback(state, ...words.slice(1));
    } catch (err) {
      console.error("Error:", err);
    }

    rl.prompt();
  });
}


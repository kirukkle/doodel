// Each puzzle's art lives in puzzles/<id>/0.webp ... 5.webp
//   0 = the toddler scribble you start with
//   1-4 = revealed after each wrong guess
//   5 = the full illustration (shown on a win, or after the 5th wrong guess)
// `aliases` are extra accepted answers. Plurals ("cats") are accepted automatically.
window.SKETCHLE_PUZZLES = [
  { id: "001", answer: "green lantern", aliases: ["greenlantern"] },
  { id: "002", answer: "ninja", aliases: ["ninja"] },
  { id: "003", answer: "trumpet", aliases: ["trumpets"] },
  { id: "004", answer: "barn", aliases: ["barnyard"] },
  { id: "005", answer: "fire hydrant", aliases: ["firehydrant"] },
  { id: "006", answer: "wizard", aliases: ["wizard"] },
  { id: "007", answer: "shovel", aliases: ["shovel"] },
  { id: "008", answer: "fish", aliases: ["fish"] },
  { id: "009", answer: "morty", aliases: ["Morty"] },
  { id: "010", answer: "cigarette", aliases: ["CIGARETTE"] },
  { id: "011", answer: "bomb", aliases: ["bomb"] },
  { id: "012", answer: "butterfly", aliases: ["butterfly"] },
  { id: "013", answer: "skull", aliases: ["SKULL"] },
  { id: "014", answer: "yacht", aliases: ["Yacht"] },
  { id: "015", answer: "eiffel tower", aliases: ["Eiffel Tower"] },
  { id: "016", answer: "acorn", aliases: ["Acorn"] },
  { id: "017", answer: "hug", aliases: ["Hug"] },
  { id: "018", answer: "chainsaw", aliases: ["Chainsaw"] },
  { id: "019", answer: "panda", aliases: ["panda"] },
  { id: "020", answer: "pirate", aliases: ["pirate"] },
  { id: "021", answer: "lighter", aliases: ["lighter"] },
  { id: "022", answer: "dove", aliases: ["Dove"] },
  { id: "023", answer: "firecracker", aliases: ["Firecracker"] },
  { id: "024", answer: "xylophone", aliases: ["Xylophone"] },
  { id: "025", answer: "noose", aliases: ["Noose"] },
];

// Day #1 of the game. Puzzle index = (days since this date) % number of puzzles.
window.SKETCHLE_LAUNCH_DATE = "2026-12-10";

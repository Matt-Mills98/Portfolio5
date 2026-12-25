// Everything shown on /tidebound/. Pictures live in public/tidebound/.
// They are copies: changes to the game or its atlas don't appear here until
// the pictures and text are replaced by hand.
export const updated = "December 2026";

export const ships = [
  { img: "cutter", name: "Cutter", crew: "1-2", masts: 1, length: 13 },
  { img: "sloop", name: "Sloop", crew: "3", masts: 1, length: 17.5 },
  { img: "brigantine", name: "Brigantine", crew: "4-5", masts: 2, length: 25.5 },
  { img: "frigate", name: "Frigate", crew: "6-8", masts: 3, length: 36 },
];

export const creatures = [
  { img: "brood-matriarch", name: "Brood matriarch", text: "A boss that nests in a volcano's caldera." },
  { img: "loch-beast", name: "Loch beast", text: "Usually seen only as humps and a wake." },
  { img: "ash-hound", name: "Ash hound", text: "Embers burn in the cracks of its crust." },
  { img: "crocodile", name: "Crocodile", text: "Lies like a log at the waterline, then lunges." },
  { img: "giant-crab", name: "Giant crab", text: "Blocks with its big claw and ambushes from the sand." },
  { img: "orca", name: "Orca", text: "Hunts in pods and rams small boats." },
];

export const gear = [
  { img: "cutlass", name: "Fairwind cutlass", text: "Polished brass with a leaping dolphin." },
  { img: "flintlock", name: "Emberglass flintlock", text: "Hammered iron, basalt and volcanic glass." },
  { img: "spyglass", name: "Monsoon spyglass", text: "Bamboo, bronze and woven cane." },
  { img: "cannon", name: "Saltbone cannon", text: "Driftwood and rawhide, marked with ocher." },
];

export const engineering = [
  {
    title: "An ocean that runs on the GPU",
    text: "Compute shaders sum thousands of waves with an inverse FFT every frame, starting from a measured wind-sea spectrum. Breaking crests leave foam that fades over several seconds.",
    stack: ["HLSL", "C++"],
  },
  {
    title: "Ships that ride the swell",
    text: "The swell uses the same wave formulas twice: on the GPU to draw the water, and on the CPU to float the hull. What pushes the ship matches what the player sees.",
    stack: ["C++", "Unreal physics"],
  },
  {
    title: "Islands generated from code",
    text: "Python recipes shape each island's terrain and place its docks, lakes, arches and props, then check the result. Changing a rule rebuilds the island.",
    stack: ["Python", "NumPy"],
  },
  {
    title: "Models built by scripts",
    text: "Ships, creatures and weapons come from Python scripts, many of them driving Blender, so a design change means rerunning a script instead of remodeling by hand.",
    stack: ["Python", "Blender"],
  },
];

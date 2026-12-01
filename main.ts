// Pitch the 1 kg High-Protein Pizza — entry program (Angle: the family pizza).
// Writes exactly one pitch to /output/entry.txt.
// Deterministic, Node stdlib only, no network, no randomness.
// Verified: the pitch is 488 characters / 489 bytes UTF-8, no trailing
// newline, inside the bounty gate of 1–600 characters; two runs byte-identical.
// Engine 18 revision (critic's specified text): names the kilo in the opening
// and the oven + temperature ("Twelve minutes in the oven at 220°C.").
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Put down a kilo of pizza and watch four people go quiet. The base is a quarter-kilo of self-raising flour and the same of Greek yoghurt, pressed flat; over it, 100 grams of passata, a 150-gram blanket of low-fat mozzarella, a 200-gram heap of pulled rotisserie chicken and a 50-gram scatter of peppers and onion. The whole tray lands at about 145 g of protein, 18 g a slice. Twelve minutes in the oven at 220°C. The whole house smells like a pizzeria. The last slice has four names on it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");

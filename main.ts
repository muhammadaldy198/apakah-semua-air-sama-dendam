import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
const line = "Tidak: air wudhu subuh membangunkan iman; air hujan yang masuk sepatu membangunkan dendam.";
// Satu baris, dua air, dua akibat.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);

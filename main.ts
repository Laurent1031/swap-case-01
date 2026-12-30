// Swap the case of every ASCII letter, byte by byte.
import { readFileSync, writeFileSync, globSync } from "node:fs";

const [inputPath] = globSync("/input/*");
const buffer = readFileSync(inputPath);
for (let index = 0; index < buffer.length; index++) {
  const byte = buffer[index];
  if ((byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122)) {
    buffer[index] = byte ^ 32;
  }
}
writeFileSync("/output" + inputPath.slice(6, -2) + "out", buffer);

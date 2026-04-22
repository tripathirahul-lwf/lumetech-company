import { rmSync } from "node:fs";
import { resolve } from "node:path";

const target = resolve(process.cwd(), ".next");

if (!target.startsWith(process.cwd())) {
  throw new Error(`Refusing to clean unexpected path: ${target}`);
}

rmSync(target, { recursive: true, force: true });
console.log("Cleaned .next build cache");

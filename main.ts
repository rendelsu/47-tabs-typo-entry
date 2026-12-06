import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

process.umask(0o022);

const line =
  "Tab one fixed 'teh'; tabs 2 through 47 are due diligence, because at 0.99 confidence I still had to rule out that 'teh' was a surname, a brand, or a cry for help.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
writeFileSync(outFile, line, "utf8");
chmodSync(outFile, 0o644);

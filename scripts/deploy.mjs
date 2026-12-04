// Deploy manual dari komputer: build → salin ke ../main → rsync ke server.
// Pakai: npm run deploy
// Server diambil dari alias SSH "cpanel-kitab" di ~/.ssh/config (bisa diganti lewat DEPLOY_TARGET).
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

const target = process.env.DEPLOY_TARGET ?? "cpanel-kitab:public_html/main/";
const main = resolve(import.meta.dirname, "../../main") + "/";
const run = (cmd, args) => execFileSync(cmd, args, { stdio: "inherit" });

run("npm", ["run", "release"]);
console.log(`\n→ Mengunggah ${main} ke ${target}`);
run("rsync", ["-az", "--delete", "--exclude=.git", "--exclude=.claude", "--exclude=.DS_Store", "-e", "ssh", main, target]);
console.log("✓ Selesai. Cek https://ichwanul.com");

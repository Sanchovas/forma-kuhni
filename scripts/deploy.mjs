// Собирает сайт и публикует содержимое dist/ в ветку gh-pages,
// откуда GitHub Pages отдаёт его на https://sanchovas.github.io/forma-kuhni/
import { execSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: "inherit" });

const remote = execSync("git remote get-url origin", { cwd: root })
  .toString()
  .trim();
const branch = "gh-pages";

run("npm run build", root);

const stage = mkdtempSync(join(tmpdir(), "forma-kuhni-deploy-"));
try {
  cpSync(join(root, "dist"), stage, { recursive: true });
  writeFileSync(join(stage, ".nojekyll"), "");

  run("git init -b " + branch, stage);
  run("git add -A", stage);
  run(
    'git -c user.name="FORMA Deploy" -c user.email="deploy@users.noreply.github.com" commit -m "Deploy FORMA // КУХНИ"',
    stage,
  );
  run(`git push -f ${remote} ${branch}`, stage);

  console.log("\nОпубликовано: https://sanchovas.github.io/forma-kuhni/");
} finally {
  rmSync(stage, { recursive: true, force: true });
}

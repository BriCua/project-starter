#!/usr/bin/env node

import { execSync } from "child_process";
import inquirer from "inquirer";
import fs from "fs";
import path from "path";

// Run shell commands with logs
function run(cmd) {
  execSync(cmd, { stdio: "inherit" });
}

async function main() {
  // Project name
  const { name } = await inquirer.prompt({
    name: "name",
    type: "input",
    message: "Work project name:",
  });

  const projectPath = path.resolve(process.cwd(), name);
  fs.mkdirSync(projectPath, { recursive: true });
  process.chdir(projectPath);

  // Framework choice (radio style)
  const { framework } = await inquirer.prompt({
    name: "framework",
    type: "list",
    message: "Choose a stack/framework:",
    choices: ["Vite + React + Tailwind", "Vanilla HTML/CSS/JS"],
    default: "Vite + React + Tailwind",
  });

  if (framework === "Vite + React + Tailwind") {
    run("npm create vite@latest .");
    run("npm install");
    run("npm install @tailwindcss/vite");

    // Adjust config file
    let configFile = "";
    if (fs.existsSync("vite.config.js")) configFile = "vite.config.js";
    if (fs.existsSync("vite.config.ts")) configFile = "vite.config.ts";

    if (configFile) {
      let content = fs.readFileSync(configFile, "utf-8");
      if (!content.includes("tailwindcss")) {
        content = content.replace(
          /(@vitejs\/plugin-react.*\n)/,
          `$1import tailwindcss from '@tailwindcss/vite'\n`
        );
        content = content.replace(
          /plugins:\s*\[\s*react\(\)\s*\]/,
          "plugins: [react(), tailwindcss()]"
        );
        fs.writeFileSync(configFile, content);
      }
    }

    // Reset CSS & App.jsx
    fs.writeFileSync("src/App.css", "@import 'tailwindcss';\n");
    fs.writeFileSync(
      "src/App.jsx",
      `import './App.css'

function App() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Hello World</h1>
    </div>
  )
}

export default App
`
    );
  } else {
    // Vanilla setup
    fs.writeFileSync(
      "index.html",
      `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${name}</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h1>Hello from ${name}</h1>
  <script src="script.js"></script>
</body>
</html>`
    );

    fs.writeFileSync("styles.css", `/* Styles for ${name} */`);
    fs.writeFileSync("script.js", `// JS for ${name}`);
  }

  // GitHub integration
  const { github } = await inquirer.prompt({
    name: "github",
    type: "confirm",
    message: "Connect this project to GitHub?",
    default: true,
  });

  if (github) {
    const { visibility } = await inquirer.prompt({
      name: "visibility",
      type: "list",
      message: "Repo visibility:",
      choices: ["public", "private"],
      default: "public",
    });

    run("git init");
    fs.writeFileSync("README.md", `# ${name}\n`);
    run("git add .");
    run('git commit -m "first commit"');
    run("git branch -M main");
    run(`gh repo create ${name} --${visibility} --source=. --remote=origin --push`);
  }

  console.log(`\n✅ Project ${name} created successfully in ${projectPath}`);
}

main();

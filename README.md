# 🚀 Anyweb Project Starter

[![npm version](https://img.shields.io/npm/v/anyweb-project-starter.svg)](https://www.npmjs.com/package/anyweb-project-starter)
[![npm downloads](https://img.shields.io/npm/dt/anyweb-project-starter.svg)](https://www.npmjs.com/package/anyweb-project-starter)

A CLI tool to quickly scaffold new projects with modern stacks.
Supports **Vite + React + Tailwind** or plain **Vanilla HTML/CSS/JS**.
Optionally, it can also create and connect a GitHub repo for you automatically.

---

## 📦 Installation

Install globally with npm:

```sh
npm install -g anyweb-project-starter
```

---

## ⚡ Usage

Run the CLI anywhere on your system:

```sh
project-init
```

You’ll be guided through a simple wizard with these steps:

1. **Project Name** → The name of your new project folder.
2. **Framework Selection** → Choose from:

   * React + Vite + Tailwind
   * Vanilla HTML/CSS/JS
     *(More stacks will be added in the future!)*
3. **GitHub Repo Setup** → Choose:

   * Skip GitHub setup
   * Create a new public repo
   * Create a new private repo

The tool then scaffolds your project, initializes git, pushes to GitHub (if selected), and opens the project in VS Code.

---

## 🛠 Options

```sh
project-init --help
```

Shows usage information.

```sh
project-init --version
```

Shows the installed version of **anyweb-project-starter**.

---

## 🧰 Example

```sh
project-init
```

✅ Creates a new folder
✅ Sets up Vite + React + Tailwind (if selected)
✅ Adds `.gitignore` and `README.md`
✅ Creates + pushes to GitHub repo (if selected)
✅ Opens the project in VS Code

---

## 📝 Notes

### GitHub Remote (SSH vs HTTPS)

* This tool does not force SSH or HTTPS for Git remotes.

* The choice depends on how you authenticated with the GitHub CLI (`gh auth login`).

  * If you selected **SSH**, repos will use `git@github.com:user/repo.git`.
  * If you selected **HTTPS**, repos will use `https://github.com/user/repo.git`.

* You can change this later with:

  ```sh
  git remote set-url origin <new-url>
  ```

* Make sure you have **Node.js** and **npm** installed.

* For GitHub integration, you’ll need:

  * [GitHub CLI (`gh`)](https://cli.github.com/) installed
  * An authenticated GitHub account (`gh auth login`)

* Tested on Windows (PowerShell, Git Bash) and Linux.

---

## 🔮 Roadmap

* [ ] Add more starter templates (Vue, Svelte, Next.js, etc.)
* [ ] Add CI/CD boilerplate options
* [ ] Add linting/formatting setup options (ESLint, Prettier)
* [ ] Improve GitHub repo customization (description, topics, license)
* [ ] Support for monorepos (pnpm workspaces, turborepo)

---

## 📖 License

MIT © 2025 Bri

This tool scaffolds projects using:

* [Vite (MIT License)](https://github.com/vitejs/vite)
* [TailwindCSS (MIT License)](https://github.com/tailwindlabs/tailwindcss)
* [Inquirer (MIT License)](https://github.com/SBoudrias/Inquirer.js)

All third-party dependencies remain under their respective licenses.

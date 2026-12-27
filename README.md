<picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/cover-dark.svg"><img src=".github/assets/cover-light.svg" width="100%" alt="RadixView. See radix sort happen, one number at a time."></picture>

<p align="center">
  <a href="https://radix-view.vercel.app"><img src="https://img.shields.io/badge/Live_demo-c4122f?style=for-the-badge&logo=vercel&logoColor=white" alt="Live demo"></a>
  <a href="https://github.com/valdemarvictorleitecarvalho/RadixView/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/valdemarvictorleitecarvalho/RadixView/ci.yml?branch=main&style=for-the-badge&label=CI" alt="CI"></a>
  <a href="https://sonarcloud.io/summary/new_code?id=valdemarvictorleitecarvalho_RadixView2"><img src="https://img.shields.io/sonar/coverage/valdemarvictorleitecarvalho_RadixView2?server=https%3A%2F%2Fsonarcloud.io&style=for-the-badge" alt="Coverage of the logic code"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License_MIT-334252?style=for-the-badge" alt="License MIT"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-334252?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"> <img src="https://img.shields.io/badge/React-334252?style=for-the-badge&logo=react&logoColor=white" alt="React"> <img src="https://img.shields.io/badge/React_Router-334252?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router"> <img src="https://img.shields.io/badge/Vite-334252?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"> <img src="https://img.shields.io/badge/Vitest-334252?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest"> <img src="https://img.shields.io/badge/Playwright-334252?style=for-the-badge" alt="Playwright">
</p>

RadixView is a visual lesson about radix sort, which orders numbers without ever comparing two of them. You type a list and watch each number fly to the bucket of its digit and back, with a sentence saying why and the line of code that is running, in Java, JavaScript or Python. It is available in English, Portuguese and Spanish.

## Screens

<table><tr><td width="50%" align="center" valign="top"><img src=".github/assets/screens/sort.jpg" alt="A number on its way to a bucket"><br><sub>A number on its way to a bucket</sub></td><td width="50%" align="center" valign="top"><img src=".github/assets/screens/sort-dark.jpg" alt="The same, in the dark theme"><br><sub>The same, in the dark theme</sub></td></tr><tr><td width="50%" align="center" valign="top"><img src=".github/assets/screens/counting.jpg" alt="The same pass with counting sort"><br><sub>The same pass with counting sort</sub></td><td width="50%" align="center" valign="top"><img src=".github/assets/screens/challenge.jpg" alt="Challenge: you say where the number goes"><br><sub>Challenge: you say where the number goes</sub></td></tr><tr><td width="50%" align="center" valign="top"><img src=".github/assets/screens/code.jpg" alt="The code, line by line"><br><sub>The code line by line, beside the lesson</sub></td><td width="50%" align="center" valign="top"><img src=".github/assets/screens/languages.jpg" alt="English, Portuguese and Spanish"><br><sub>English, Portuguese and Spanish</sub></td></tr></table>

On a phone everything is a single column.

<table><tr><td width="25%" align="center" valign="top"><img src=".github/assets/screens/m-home.jpg" alt="First screen on a phone"><br><sub>First screen</sub></td><td width="25%" align="center" valign="top"><img src=".github/assets/screens/m-stage.jpg" alt="The buckets on a phone"><br><sub>The buckets</sub></td><td width="25%" align="center" valign="top"><img src=".github/assets/screens/m-counting.jpg" alt="Counting sort on a phone"><br><sub>Counting sort</sub></td><td width="25%" align="center" valign="top"><img src=".github/assets/screens/m-code.jpg" alt="The code on a phone"><br><sub>The code</sub></td></tr></table>

## How it works

<picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/architecture-dark.svg"><img src=".github/assets/architecture-light.svg" width="100%" alt="How RadixView works"></picture>

1. The algorithm is pure code: it receives the list and returns every step of the sort, before anything moves.
2. The player only holds which step is on screen, so playing, going back and jumping to a pass are the same thing.
3. The stage, the sentence, the variables and the code all read that one step, which keeps them in agreement.
4. The build prerenders one static page for each language, so the text can be read without JavaScript.

## Decisions and trade-offs

| Decision                                                                                | Why                                                                   | What it costs                                                |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------ |
| All the steps computed up front                                                         | Going back is as simple as going forward                              | The whole sort stays in memory, which is fine for 12 numbers |
| CSS transitions, without an animation library                                           | Less JavaScript                                                       | The curved flight takes two nested boxes, one for each axis  |
| The player and the visualizer know nothing about radix sort                             | Another algorithm is one new object                                   | One layer more than a single algorithm needs                 |
| Room for the whole list is reserved, and a new list resizes the stage with an animation | Nothing jumps from one step to the next                               | Some steps leave empty room                                  |
| Prerender with React Router                                                             | Search engines and link previews read the HTML before any script runs | Anything that uses the window has to wait for the browser    |

Keep in mind the limits. It sorts from 2 to 12 whole numbers, from 0 to 999999, since more than that would not fit on a phone.

The rest of the reasoning is in the [specification](docs/specs/redesign.md) and in the [plan](docs/plans/redesign.md), both in Portuguese.

## Run it locally

You need Node 24 and pnpm 10.

```bash
git clone https://github.com/valdemarvictorleitecarvalho/RadixView.git
cd RadixView
pnpm install
pnpm dev                      # while writing code
pnpm build && pnpm preview    # the finished site, at http://127.0.0.1:4173
```

| Command              | What it does                                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm check`         | Lint, unit tests, types and build                                                                                              |
| `pnpm test:e2e`      | Browser tests with an accessibility check, on a desktop and a phone. Needs a build and `pnpm exec playwright install chromium` |
| `pnpm verify`        | Both of the above                                                                                                              |
| `pnpm test:coverage` | Coverage of the logic code                                                                                                     |

Husky lints the changed files and checks the commit message before each commit, and runs `pnpm check` before each push. The CI runs the checks, the browser tests and the SonarCloud analysis.

## Maintaining the site

<details>
<summary><b>Add an algorithm</b></summary>

The visualizer receives an object of the type `Algorithm` (`src/features/visualizer/model/algorithm.ts`): the function that turns a list into steps, the sentence of each step, the stage that draws it, the code in the three languages and the questions of the challenge. Radix sort is in `src/algorithms/radix-sort`, and it is the example to follow.

</details>

<details>
<summary><b>Add a language</b></summary>

1. Describe it in `src/config/locales.ts`, and give it a flag in `src/features/i18n/components/language-menu.tsx`.
2. Write its texts in `src/config/text` and in `src/algorithms/radix-sort/text`. TypeScript lists what is missing.
3. Add it to `enabledLocales`. Taking it out removes its pages and its menu item.

</details>

<details>
<summary><b>Structure</b></summary>

```
src/app          pages, header and footer
src/config       languages, texts of the site and addresses
src/features     player, visualizer, code debugger, theme and languages. They only talk through index.ts
src/algorithms   radix sort: its steps, its code listings, its stage and its lesson
src/shared       design tokens and small pieces that any feature can use
scripts          the server that previews the site as the host serves it
```

</details>

## How AI was used

This project has both sides. I wrote the first version by hand, in plain HTML and JavaScript with webpack, while I was learning web development. For the rebuild, I set the goal, chose the direction from prototypes and reviewed each round, and agents wrote the code within those limits (including this README and its images). It started from a specification and went through tests in two screen sizes, and I only accept what passes the tests and my review.

## Credits

[Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex) and [Google Sans Code](https://fonts.google.com/specimen/Google+Sans+Code) (OFL), [country-flag-icons](https://gitlab.com/catamphetamine/country-flag-icons) (MIT).

---

<p align="center"><sub>Built by <a href="https://valdemarcarvalho.vercel.app">Valdemar Carvalho</a></sub></p>

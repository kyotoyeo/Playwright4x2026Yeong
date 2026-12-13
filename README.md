# Playwright4X2026B2 Practice

Learning materials for JavaScript basics, software test planning, and browser automation with Playwright.

## Repository contents

- [`00_PE/Selenium/`](00_PE/Selenium/) — RICE-POT prompt engineering references and QA test-planning documents, including login test plans.
- [`setup/`](setup/) — notes for installing Node.js and Playwright and getting started.
- [`01_CHapter_JS_Basic/`](01_CHapter_JS_Basic/) — introductory JavaScript examples.
- [`02_Chapter_JS_Keywords_Identifier/`](02_Chapter_JS_Keywords_Identifier/) — examples covering JavaScript keywords, identifiers, and comments.
- [`03_Chapter_JS_literals/`](03_Chapter_JS_literals/) — examples covering JavaScript literals, numbers, `null`, `undefined`, and `typeof`.
- [`04_Chapter_JJS_Operator/`](04_Chapter_JJS_Operator/) — examples for JavaScript operators and user input.
- [`tests/`](tests/) — Playwright browser tests.
- [`playwright.config.ts`](playwright.config.ts) — Playwright configuration. The active project uses Chromium.

## Requirements

- [Node.js](https://nodejs.org/) and npm
- Chromium browser for Playwright

## Install and run Playwright

From the repository root, install the project dependencies and Playwright's Chromium browser:

```sh
npm install
npx playwright install chromium
```

On Windows PowerShell, if script execution blocks either command, use `npm.cmd` and `npx.cmd` instead.

Run the browser tests:

```sh
npx playwright test
```

The tests visit `playwright.dev` and `sdet.live`, so an internet connection is required. To run tests with a visible browser window:

```sh
npx playwright test --headed
```

After a test run, open the HTML report with:

```sh
npx playwright show-report
```

## Run the JavaScript examples

Run an individual example from the repository root with Node.js. For example:

```sh
node --version
node 01_CHapter_JS_Basic/01_Hello_world.js
node 01_CHapter_JS_Basic/02_Match.js
node 03_Chapter_JS_literals/11_Numberal.js
node 03_Chapter_JS_literals/12_Null_Undefined.js
node 03_Chapter_JS_literals/16_Numbers_PART2.js
node 03_Chapter_JS_literals/17_Special.js
node 04_Chapter_JJS_Operator/21_Arithematic_Op.js
node 04_Chapter_JJS_Operator/22_Comparsion_Op.js
node 04_Chapter_JJS_Operator/23_Logical_Op.js
```

These are standalone learning scripts. Most use Node.js built-ins and do not require additional packages.

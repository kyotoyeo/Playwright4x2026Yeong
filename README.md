# Playwright4x2026Yeong

Learning materials for JavaScript basics and software test planning.

## Repository contents

- [`00_PE/Selenium/`](00_PE/Selenium/) — RICE-POT prompt engineering references, QA templates, and proposed login test plans.
- [`setup/`](setup/) — setup notes for Node.js, npm, JavaScript examples, and Playwright.
- [`01_CHapter_JS_Basic/`](01_CHapter_JS_Basic/) — introductory JavaScript examples.
- [`02_Chapter_JS_Keywords_Identifier/`](02_Chapter_JS_Keywords_Identifier/) — examples covering keywords, identifiers, declarations, and comments.
- [`03_Chapter_JS_literals/`](03_Chapter_JS_literals/) — examples covering literals, numbers, `null`, `undefined`, and `typeof`.
- [`04_Chapter_JJS_Operator/`](04_Chapter_JJS_Operator/) — examples and practice questions covering JavaScript operators.

## Requirements

- [Node.js](https://nodejs.org/) and npm

## Run the JavaScript examples

From the repository root, check that Node.js is available and run an individual example:

```sh
node --version
node 01_CHapter_JS_Basic/01_Hello_world.js
node 01_CHapter_JS_Basic/02_Match.js
node 03_Chapter_JS_literals/12_Null_Undefined.js
node 03_Chapter_JS_literals/16_Numbers_PART2.js
node 04_Chapter_JJS_Operator/21_Arithematic_Op.js
node 04_Chapter_JJS_Operator/22_Comparsion_Op.js
```

These are standalone learning scripts and can be run one at a time. Most use Node.js built-ins and do not require additional packages.

## Set up Playwright

Follow the [Playwright installation guide](<setup/Playwright install.md>) to create a TypeScript test project, install a browser, and run tests.

## Test-planning materials

The QA documents in `00_PE/Selenium/` describe proposed test coverage and planning methods. They are planning references, not automated tests. The committed repository does not include a configured Playwright or Selenium test suite.

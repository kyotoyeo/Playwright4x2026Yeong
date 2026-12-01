# Playwright4X2026B2 Practice

Learning materials for JavaScript basics and software test planning. The repository currently contains small Node.js examples and QA planning documents; it does not yet include a configured Playwright or Selenium automation project.

## Repository contents

- [`01_CHapter_JS_Basic/`](01_CHapter_JS_Basic/) — introductory JavaScript examples, including a greeting and basic arithmetic operations.
- [`Test Plan md`](Test%20Plan%20md) — proposed Playwright login test plan. Requirements and execution prerequisites still need confirmation.
- [`Selenium/`](Selenium/) — RICE-POT prompt engineering references, a generic QA template, and a problem statement.
- [`Tsetplan.md/`](Tsetplan.md/) — Salesforce sandbox login test plan and supporting QA planning documents.

## Run the JavaScript examples

Install [Node.js](https://nodejs.org/) if it is not already available, then run either example from the repository root:

```sh
node 01_CHapter_JS_Basic/01_Hello_world.js
node 01_CHapter_JS_Basic/02_Match.js
```

The examples use only `console.log`; no additional packages are required. `02_Match.js` prints the results of addition, multiplication, and subtraction.

## Test automation status

The test plans describe proposed coverage and prerequisites. They are planning documents, not evidence that tests have been executed. A `package.json`, Playwright/Selenium dependencies, and automated test suites have not been added yet.

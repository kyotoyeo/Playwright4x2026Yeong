# Playwright4X2026B2 Practice

Learning materials for JavaScript basics and software test planning. The repository currently contains small Node.js examples and QA planning documents; it does not yet include a configured Playwright or Selenium automation project.

## Repository contents

- [`00_PE/Selenium/`](00_PE/Selenium/) — RICE-POT prompt engineering references and QA templates.
- [`00_PE/Selenium/00_PromptEngineer/`](00_PE/Selenium/00_PromptEngineer/) — proposed [Playwright login test plan](00_PE/Selenium/00_PromptEngineer/Test%20Plan%20md) and [Salesforce sandbox login test plan](00_PE/Selenium/00_PromptEngineer/Salesforce_Login_Test_Plan.md), with supporting planning documents.
- [`setup/`](setup/) — draft notes for installing Node.js, checking versions, and running a first JavaScript example.
- [`01_CHapter_JS_Basic/`](01_CHapter_JS_Basic/) — introductory JavaScript examples, including a greeting and basic arithmetic operations.
- [`02_Chapter_JS_Keywords_Identifier/`](02_Chapter_JS_Keywords_Identifier/) — examples covering JavaScript keywords, identifiers, and comments.
- [`03_Chapter_JS_literals/`](03_Chapter_JS_literals/) — examples covering string, boolean, and numeric literals; number bases and separators; `BigInt`; `NaN` and infinity; `null` and `undefined`; and `typeof`.
- [`04_Chapter_JJS_Operator/`](04_Chapter_JJS_Operator/) — examples for assignment, arithmetic, comparison, logical, and string operations, alongside TODO placeholders for additional lessons and practice questions.

## Run the JavaScript examples

Install [Node.js](https://nodejs.org/) if it is not already available, verify the installation, then run an individual example from the repository root:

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

These are standalone learning scripts and can be run one at a time. The examples use Node.js built-ins such as `console.log`; no additional packages are required.

## Test automation status

The test plans describe proposed coverage and prerequisites. They are planning documents, not evidence that tests have been executed. This repository does not currently have a `package.json`, Playwright/Selenium dependencies, or configured automated test suites.

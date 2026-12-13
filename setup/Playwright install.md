# Install Playwright

From the repository root, initialize a Playwright project:

```powershell
npm.cmd init playwright@latest
```

Choose TypeScript and `tests` as the test directory when prompted.

Install Chromium and run the tests:

```powershell
npx.cmd playwright install chromium
npx.cmd playwright test
npx.cmd playwright show-report
```

To run tests with a visible browser or generate a test from browser actions:

```powershell
npx.cmd playwright test --headed
npx.cmd playwright codegen https://app.thetestingacademy.com/playwright/ttacart/
```

Repository: https://github.com/kyotoyeo/Playwright4x2026Yeong.git

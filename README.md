# AI Copilot Playwright

A Playwright automation framework scaffold organized for web, API, and database tests.

## Getting started

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set `BASE_URL` and, when needed, `API_BASE_URL`.
3. Install the browsers with `npx playwright install`.
4. Run tests with `npm test`.
5. Open the HTML report with `npm run report`.

The HTML report is generated under `reports/html`. Local environment files and generated test artifacts are ignored by Git.

## Project layout

- `api/endpoints/` and `api/schemas/`: reusable API endpoint definitions and response schemas.
- `custom-report/`: custom Playwright reporter implementations.
- `fixtures/`: shared Playwright test fixtures.
- `pages/`: page objects for web tests.
- `prompts/`: reusable automation prompts.
- `tests/web/`, `tests/api/`, and `tests/db/`: tests grouped by test layer.
- `testdata/`: reusable test input data.
- `utils/`: shared test helpers.
- `reports/`: generated reports; do not commit generated output.

The existing `tests/example.spec.ts` remains in place and continues to run with the rest of the test suite.


**1. Pre-req**
1. VS code           // winget install -e --id Micrsosoft.VisualStudioCode
2. GitHub Copilot extension    // search in the add-ons in VSC
3. github account sign in          // create one
4. Playwright & Node.js         npm install playwright@latest  && winget install OpenJs.NodeJs
5. [Optional] Playwright VSCode extension
6. MCP Playwright: Search mcp playwright in the add-ons and install it
7. Other dependencies
    - npm install dotenv
    - npm install @faker-js/faker
    - npm install luxon
    - npm install ajv csv-parse xlsx
    - npm install @axe-core/playwright
    - npm install allure-playwright
    - npm install -D @types/node
    - npx playwright install
    - npm install mysql2

        Quick Reference — What Each Package Is For
            dotenv — loads settings from your .env file into your code.
            @faker-js/faker — generates realistic fake test data such as names, emails, and addresses.
            luxon — handles dates and times.
            ajv, csv-parse, xlsx — validate JSON data and read CSV/Excel test-data files.
            @axe-core/playwright — adds accessibility checks to your tests.
            allure-playwright — produces the Allure report used later in this guide.
            @types/node — gives TypeScript awareness of Node.js built-in features.
            playwright install — downloads the actual browsers Playwright will control.
            mysql2 — lets your tests connect to a MySQL database.

**2. Process**
1. Start MCP server
    -  Open Command Pallet: cntrl+shift+P and search for """"list servers""""
    - Start/Sop/Restart MCP server: Search mcp.json and click on respective button"" 
2. log in to the github co-pilot account by clicking on the github copilot icon on bottom right of the pane.
3. Configure your github account for pull and push 
    - git init; 
    - git config --global user.name, user.emil 
    - git remote add origin GithubURL
    - git remote -v to check remote folder name
4. Install playwright: npm init playwright@latest and follow on screen command

**3. Automation Framework Prompt**
Prompt: 
1. Create an automation framework similar to the strcuture shown below
2. Preserve existing project files uncless they must be created or modified
3. Do not delete or overwrite existing implementation files unnecessarily.

AI_Copilot_Playwright/
├── .env
├── .gitignore
├── api/
│   ├── endpoints/
│   └── schemas/
├── custom-report/
├── fixtures/
├── pages/
├── prompts/
├── tests/
│   ├── web/
│   ├── api/
│   └── db/
├── testdata/
├── utils/
├── reports/

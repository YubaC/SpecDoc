# SpecDoc

A small project in active development. The following quick usage and pre-submit checklist are intentionally brief — they explain how to run the project and what to do before committing.

---

## Usage (quick)

- Install dependencies:

    ```bash
    npm install
    ```

- Run all tests (cleans reports, runs unit + feature tests in parallel):

    ```bash
    npm test
    ```

- Clean generated reports:

    ```bash
    npm run test:clean
    ```

Notes:

- JUnit outputs are in `reports/` with type prefixes (`junit.unit.xml`, `junit.features.xml`).
- Feature files live under `features/` and step implementations under `features/step_definitions/`.

---

## Pre-submit checklist (minimal)

1. Run formatter and linter:

    ```bash
    npm run format
    npm run lint
    ```

1. Run tests and ensure green:

    ```bash
    npm test
    ```

1. Update README/CHANGELOG only if the change affects usage or public API.
1. Commit with a meaningful message and push the branch.

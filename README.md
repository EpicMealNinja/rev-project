# Planetarium setup

## Run in VS Code

1. Install JDK 21 and the VS Code Extension Pack for Java.
2. Open this project folder in VS Code and wait for Maven project import to finish.
3. Open Run and Debug, select **Run Planetarium (localhost:8080)**, and press F5.
4. Open [http://localhost:8080](http://localhost:8080).

The launch configuration uses `planetarium.db` in the project root. The database is ignored by Git. If it is missing on a fresh checkout, initialize it using `src/main/resources/setup-reset.sql` and the image parameters, or supply an existing database at that path. The setup script drops existing tables, so only run it against a database you intend to reset.

The launch configuration uses `--environment test` to enable `POST /reset` for the Playwright exercises. It uses the same `planetarium.db` file. Each registration test resets and reseeds this database, deleting any changes since the last reset. Keep Playwright at one worker while using the shared database.

Run the browser suite with `npx playwright test` while the app is running. The database checks require Node 22.13 or newer for `node:sqlite`. If the app uses a separate test database, set `PLANETARIUM_TEST_DB` to its path before running the suite. All test suites reset the configured database.

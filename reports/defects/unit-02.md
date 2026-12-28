# UNIT-02 — Create a moon with planet identifier `43890213` using the mocked DAO

- Issue: [DEF-UNIT-02](issues.md#def-unit-02)
- Status: Open, needs verification
- Severity: Medium
- Test level: Unit

## Reproduction

Create a moon with planet identifier `43890213` using the mocked DAO.

## Expected

Service throws `MoonFail` with `Invalid planet identifier` before DAO create.

## Observed

`createMoon` was invoked on the DAO, violating the never-call assertion. Validate parent existence or adjust mock setup.

## Evidence

`MoonCreationServiceTest.createMoon_invalidOwnerId`

See `target/surefire-reports` and `reports/cucumber-report.xml` for the saved run. Related cases are grouped. Root cause and current fix status are unverified.

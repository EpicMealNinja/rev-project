# UNIT-03 — Run duplicate-user cases in `createUserAlreadyExists`

- Issue: [DEF-UNIT-03](issues.md#def-unit-03)
- Status: Passing in latest run, pending fix confirmation
- Severity: Medium
- Test level: Unit

## Reproduction

Run duplicate-user cases in `createUserAlreadyExists`.

## Expected

`User already exists`

## Observed

`Invalid username` in four cases. Check fixture validity and validation order.

## Evidence

`UserServiceTests.createUserAlreadyExists[1–4]`

See `target/surefire-reports` and `reports/cucumber-report.xml` for the saved run. Related cases are grouped. Root cause and current fix status are unverified.

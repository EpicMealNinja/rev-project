# UNIT-04 — Run invalid-password case #2

- Issue: [DEF-UNIT-04](issues.md#def-unit-04)
- Status: Open, needs verification
- Severity: Medium
- Test level: Unit

## Reproduction

Run invalid-password case #2.

## Expected

`Invalid password`

## Observed

`Failed to create user, please try again`. Check validation and DAO mock behavior.

## Evidence

`UserServiceTests.createUserInvalidPassword[2]`

See `target/surefire-reports` and `reports/cucumber-report.xml` for the saved run. Related cases are grouped. Root cause and current fix status are unverified.

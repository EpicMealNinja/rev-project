# SYS-01 — Log in with a seeded username and incorrect or empty password

- Issue: [DEF-SYS-01](issues.md#def-sys-01)
- Status: Open, needs verification
- Severity: Medium
- Test level: System

## Reproduction

Log in with a seeded username and incorrect or empty password.

## Expected

`Incorrect password` alert

## Observed

`Invalid credentials` in three examples; login is rejected. Confirm intended message.

## Evidence

`04_login.feature`, `Users cannot log in without *their* password`

See `target/surefire-reports` and `reports/cucumber-report.xml` for the saved run. Related cases are grouped. Root cause and current fix status are unverified.

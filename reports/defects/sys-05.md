# SYS-05 — Register using an existing username and a different password

- Issue: [DEF-SYS-05](issues.md#def-sys-05)
- Status: Open, needs verification
- Severity: Medium
- Test level: System

## Reproduction

Register using an existing username and a different password.

## Expected

Rejection alert; login with supplied credentials fails.

## Observed

No alert detected in four examples. Subsequent login check was not reached.

## Evidence

`07_registration.feature`, `User tries to register a preexisting user`

See `target/surefire-reports` and `reports/cucumber-report.xml` for the saved run. Related cases are grouped. Root cause and current fix status are unverified.

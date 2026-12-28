# SYS-02 — Log in with an unregistered username

- Issue: [DEF-SYS-02](issues.md#def-sys-02)
- Status: Open, needs verification
- Severity: Medium
- Test level: System

## Reproduction

Log in with an unregistered username.

## Expected

`Unknown user` alert

## Observed

`Invalid credentials` in two examples. Confirm whether the generic message is intentional.

## Evidence

`04_login.feature`, `Unregistered users cannot log in`

See `target/surefire-reports` and `reports/cucumber-report.xml` for the saved run. Related cases are grouped. Root cause and current fix status are unverified.

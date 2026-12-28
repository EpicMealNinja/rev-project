# SYS-03 — Attempt to delete another user's moon from the dashboard

- Issue: [DEF-SYS-03](issues.md#def-sys-03)
- Status: Open, needs verification
- Severity: High
- Test level: System

## Reproduction

Attempt to delete another user's moon from the dashboard.

## Expected

Deletion denied with an alert; moon remains.

## Observed

Selenium timed out waiting for an alert. Whether deletion occurred is unverified.

## Evidence

`03_delete.feature`, `Users cannot delete another user's moons`

See `target/surefire-reports` and `reports/cucumber-report.xml` for the saved run. Related cases are grouped. Root cause and current fix status are unverified.

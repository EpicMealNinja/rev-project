# INT-04 — Use a different user's session to DELETE a moon

- Issue: [DEF-INT-04](issues.md#def-int-04)
- Status: Open, needs verification
- Severity: High
- Test level: Integration

## Reproduction

Use a different user's session to DELETE a moon.

## Expected

HTTP 400 per test; object remains.

## Observed

HTTP 204. Verify persisted state and ownership checks.

## Evidence

`MoonTests.deleteMoonNotOwnedByUser`

See `target/surefire-reports` and `reports/cucumber-report.xml` for the saved run. Related cases are grouped. Root cause and current fix status are unverified.

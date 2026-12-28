# INT-01 — Log in as Batman and GET Superman's planets using Superman's user ID

- Issue: [DEF-INT-01](issues.md#def-int-01)
- Status: Open, needs verification
- Severity: High
- Test level: Integration

## Reproduction

Log in as Batman and GET Superman's planets using Superman's user ID.

## Expected

No other user's planet data returned.

## Observed

Response contains `Mars`. Potential cross-user disclosure.

## Evidence

`GetPlanetsByOwnerTests.getPlanetsNotOwnedByUser`

See `target/surefire-reports` and `reports/cucumber-report.xml` for the saved run. Related cases are grouped. Root cause and current fix status are unverified.

# INT-02 — Use one user's session to GET another user's moons

- Issue: [DEF-INT-02](issues.md#def-int-02)
- Status: Open, needs verification
- Severity: High
- Test level: Integration

## Reproduction

Use one user's session to GET another user's moons.

## Expected

HTTP 401 per test.

## Observed

HTTP 200. Verify response data and authorization.

## Evidence

`MoonTests.getMoonsByUserOtherUser`

See `target/surefire-reports` and `reports/cucumber-report.xml` for the saved run. Related cases are grouped. Root cause and current fix status are unverified.

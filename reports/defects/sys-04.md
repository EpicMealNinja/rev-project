# SYS-04 — Add a planet or moon using `valid_icon

- Issue: [DEF-SYS-04](issues.md#def-sys-04)
- Status: Open, needs verification
- Severity: Medium
- Test level: System

## Reproduction

Add a planet or moon using `valid_icon.png`.

## Expected

Object appears on dashboard with image.

## Observed

Dashboard wait timed out for the second image example for each object. Verify creation and UI rendering.

## Evidence

`06_PlanetMoonImageTest.feature`, image outlines example #1.2

See `target/surefire-reports` and `reports/cucumber-report.xml` for the saved run. Related cases are grouped. Root cause and current fix status are unverified.

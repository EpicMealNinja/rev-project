# UNIT-01 — Create a planet or moon through the DAO with `document

- Issue: [DEF-UNIT-01](issues.md#def-unit-01)
- Status: Open, needs verification
- Severity: Medium
- Test level: Unit

## Reproduction

Create a planet or moon through the DAO with `document.txt` bytes.

## Expected

Tests expect `SQLException` for unsupported image data.

## Observed

No exception in either test. Confirm which layer owns validation.

## Evidence

`PlanetRepositoryTest.CreatePlanetImageTest[3]`, `MoonCreationRepositoryTest.createMoonImageTest[3]`

See `target/surefire-reports` and `reports/cucumber-report.xml` for the saved run. Related cases are grouped. Root cause and current fix status are unverified.

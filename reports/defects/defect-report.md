# Planetarium defect report

## Scope and results

Based on the saved Maven Surefire XML in `target/surefire-reports`, the generated `target/reports/surefire.html`, `reports/cucumber-report.xml`, and the corresponding tests in `src/test`. Results are from the stored run, dated 2026-12-28. No tests were rerun for this report.

| Test level | Tests | Passed | Failures | Errors | Skipped |
| --- | ---: | ---: | ---: | ---: | ---: |
| System | 98 | 86 | 9 | 3 | 0 |
| Integration | 70 | 66 | 4 | 0 | 0 |
| Unit | 213 | 209 | 4 | 0 | 0 |
| Total | 381 | 361 | 17 | 3 | 0 |

Counts use the Surefire suite totals, excluding zero-test runners. The Cucumber XML records the same 12 unsuccessful system scenarios as failures. Failures below are grouped by symptom. IDs are report-local. Severity is a proposed triage rating. Active findings remain open for verification. Compared with the previous run, four duplicate-user unit failures now pass.

## System tests

| ID | Severity | Finding and reproduction | Expected | Observed | Evidence |
| --- | --- | --- | --- | --- | --- |
| SYS-01 | Medium | Log in with a seeded username and incorrect or empty password. | `Incorrect password` alert | `Invalid credentials` in three examples; login is rejected. Confirm intended message. | `04_login.feature`, `Users cannot log in without *their* password` |
| SYS-02 | Medium | Log in with an unregistered username. | `Unknown user` alert | `Invalid credentials` in two examples. Confirm whether the generic message is intentional. | `04_login.feature`, `Unregistered users cannot log in` |
| SYS-03 | High | Attempt to delete another user's moon from the dashboard. | Deletion denied with an alert; moon remains. | Selenium timed out waiting for an alert. Whether deletion occurred is unverified. | `03_delete.feature`, `Users cannot delete another user's moons` |
| SYS-04 | Medium | Add a planet or moon using `valid_icon.png`. | Object appears on dashboard with image. | Dashboard wait timed out for the second image example for each object. Verify creation and UI rendering. | `06_PlanetMoonImageTest.feature`, image outlines example #1.2 |
| SYS-05 | Medium | Register using an existing username and a different password. | Rejection alert; login with supplied credentials fails. | No alert detected in four examples. Subsequent login check was not reached. | `07_registration.feature`, `User tries to register a preexisting user` |

## Integration tests

| ID | Severity | Finding and reproduction | Expected | Observed | Evidence |
| --- | --- | --- | --- | --- | --- |
| INT-01 | High | Log in as Batman and GET Superman's planets using Superman's user ID. | No other user's planet data returned. | Response contains `Mars`. Potential cross-user disclosure. | `GetPlanetsByOwnerTests.getPlanetsNotOwnedByUser` |
| INT-02 | High | Use one user's session to GET another user's moons. | HTTP 401 per test. | HTTP 200. Verify response data and authorization. | `MoonTests.getMoonsByUserOtherUser` |
| INT-03 | High | Use a different user's session to DELETE a planet. | HTTP 400 per test; object remains. | HTTP 204. Verify persisted state and ownership checks. | `DeletePlanetTests.deletePlanetNotOwnedByUser` |
| INT-04 | High | Use a different user's session to DELETE a moon. | HTTP 400 per test; object remains. | HTTP 204. Verify persisted state and ownership checks. | `MoonTests.deleteMoonNotOwnedByUser` |

Prioritize ownership checks on all read and delete routes. The HTTP results indicate potential authorization defects. Verify database state before concluding that deletion occurred. Align denial status codes with the agreed API contract.

## Unit tests

| ID | Severity | Finding and reproduction | Expected | Observed | Evidence |
| --- | --- | --- | --- | --- | --- |
| UNIT-01 | Medium | Create a planet or moon through the DAO with `document.txt` bytes. | Tests expect `SQLException` for unsupported image data. | No exception in either test. Confirm which layer owns validation. | `PlanetRepositoryTest.CreatePlanetImageTest[3]`, `MoonCreationRepositoryTest.createMoonImageTest[3]` |
| UNIT-02 | Medium | Create a moon with planet identifier `43890213` using the mocked DAO. | Service throws `MoonFail` with `Invalid planet identifier` before DAO create. | `createMoon` was invoked on the DAO, violating the never-call assertion. Validate parent existence or adjust mock setup. | `MoonCreationServiceTest.createMoon_invalidOwnerId` |
| UNIT-04 | Medium | Run invalid-password case #2. | `Invalid password` | `Failed to create user, please try again`. Check validation and DAO mock behavior. | `UserServiceTests.createUserInvalidPassword[2]` |

Repository tests in the unit folder exercise SQLite and are grouped here according to project layout. Image validation may belong to the service layer, and service failures may reflect test setup or changed requirements. Confirm contracts before treating these as product defects.

### Previous finding

UNIT-03 (duplicate-user validation) had four failures in the previous run. No failures for this test appear in the new Surefire results. The finding passed in this run, pending confirmation of the fix.

## Follow-up

1. Investigate INT-01 through INT-04 first, including ownership and persistence checks.
2. Reproduce UI timeouts and inspect browser state and screenshots in `reports/screenshots`.
3. Resolve message and validation contract differences against the requirements in `documentation/Project 2`.
4. Rerun affected tests after fixes and record the new results. The saved run alone does not establish root cause or current fix status.

## Individual reports and issues

Each report links to its corresponding entry in the [local issue register](../../reports/defects/issues.md). GitHub issues have not been created or verified.

- System — [SYS-01](../../reports/defects/sys-01.md), [SYS-02](../../reports/defects/sys-02.md), [SYS-03](../../reports/defects/sys-03.md), [SYS-04](../../reports/defects/sys-04.md), [SYS-05](../../reports/defects/sys-05.md)
- Integration — [INT-01](../../reports/defects/int-01.md), [INT-02](../../reports/defects/int-02.md), [INT-03](../../reports/defects/int-03.md), [INT-04](../../reports/defects/int-04.md)
- Unit — [UNIT-01](../../reports/defects/unit-01.md), [UNIT-02](../../reports/defects/unit-02.md), [UNIT-04](../../reports/defects/unit-04.md). Previous finding [UNIT-03](../../reports/defects/unit-03.md) passed in this run.

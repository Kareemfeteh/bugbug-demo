# BugBug Test Recipes

Record each test with **New test → Record** in BugBug. Every input and button has a `data-testid` attribute. If BugBug picks a weaker selector, edit the step and use `[data-testid="..."]` instead.

## Component C1: "Open registration form"

1. Go to the project URL. (Every test starts here.)
2. Assert *Element is visible* on `[data-testid="submit"]`.

Select these two steps and turn them into a component. T1 to T3 all start with C1.

## T1: Happy path (smoke)

| # | Step | Target | Value |
| --- | --- | --- | --- |
| 1 | Component C1 | | |
| 2 | Type | `[data-testid="full-name"]` | Mona Ahmed |
| 3 | Type | `[data-testid="email"]` | mona@test.com |
| 4 | Type | `[data-testid="age"]` | 25 |
| 5 | Type | `[data-testid="password"]` | Testing123 |
| 6 | Type | `[data-testid="gpa"]` | 3.0 |
| 7 | Click | `[data-testid="submit"]` | |
| 8 | Assert *Element has text* | `[data-testid="outcome"]` | Registered - fee: 3000 EGP |

## T2: Register student (data-driven)

Record T2 like T1, then edit each typed value and each expected value to use a variable:

| # | Step | Target | Value |
| --- | --- | --- | --- |
| 1 | Component C1 | | |
| 2 | Type | `[data-testid="full-name"]` | `{{fullName}}` |
| 3 | Type | `[data-testid="email"]` | `{{email}}` |
| 4 | Type | `[data-testid="age"]` | `{{age}}` |
| 5 | Type | `[data-testid="password"]` | `{{password}}` |
| 6 | Select option | `[data-testid="student-type"]` | `{{studentType}}` |
| 7 | Type | `[data-testid="gpa"]` | `{{gpa}}` |
| 8 | Select option | `[data-testid="early-bird"]` | `{{earlyBird}}` |
| 9 | Click | `[data-testid="submit"]` | |
| 10 | Assert *Element has text* | `[data-testid="outcome"]` | `{{expectedOutcome}}` |

To run T2 with one data set, choose a profile (for example `AGE_60`) next to the **Run** button and click **Run**. Repeat for each profile in [test-design.md](test-design.md#bugbug-variables-and-profiles).

> BugBug has no built-in data tables, so each profile acts as one data row.

## T3: Password rules (EP + BVA)

T3 fills the other fields once, then checks four passwords one after another in a single run. It was built with **+ > New step / New assertion** and custom XPath selectors.

| # | Step | Target | Value |
| --- | --- | --- | --- |
| 1 | Go to URL | | https://kareemfeteh.github.io/bugbug-demo/ |
| 2-5 | Type text | full-name, email, age, gpa | Mona Ahmed, mona@test.com, 25, 3.0 |
| 6 | Type text | `//*[@data-testid="password"]` | Test123 (7 chars, too short) |
| 7 | Click | `//*[@data-testid="submit"]` | |
| 8 | Assert *Element has text* | `//*[@data-testid="error-password"]` | Password needs 8-16 chars, 1 uppercase, 1 digit |
| 9 | Clear input | `//*[@data-testid="password"]` | |
| 10-13 | Same 4 steps | | testing123 (no uppercase) |
| 14-17 | Same 4 steps | | TestingTesting123 (17 chars, too long) |
| 18 | Type text | password | Testing1 (8 chars, valid) |
| 19 | Click | submit | |
| 20 | Assert *Element has text* | `//*[@data-testid="outcome"]` | Registered - fee: 3000 EGP |

## Suite

Create the suite **Regression** with T1, T2 and T3. Running it uses the Base profile, so this is a quick smoke run. The boundary and decision-table cases are covered by running T2 once with each profile.

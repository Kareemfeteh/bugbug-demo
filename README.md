# BugBug Demo: UniReg Course Registration

This repository holds our group's demo of **BugBug**, a codeless end-to-end testing tool for web apps (<https://bugbug.io>).

- **System under test (SUT):** *UniReg*, a one-page course registration form. It has real validation rules and a fee discount decision table.
- **Seeded defects:** the SUT contains two bugs on purpose, so the BugBug tests show real failures.
- **Time to reproduce:** about 15 minutes on BugBug's Free plan.

```
.
├── index.html                 SUT page (all inputs have data-testid attributes for stable selectors)
├── app.js                     Validation rules and fee decision table (contains the 2 seeded defects)
├── styles.css
├── docs/
│   ├── test-design.md         EP, BVA and decision-table design, plus the BugBug profile table
│   ├── bugbug-tests.md        Step-by-step recipe for each BugBug test
│   ├── demo-script.md         Live demo running order and speaker split
│   └── bug-reports.md         Defect reports written from the failing runs
└── bugbug-export/             Put your BugBug test export here (see step 6)
```

## Requirements

- Google Chrome
- A free BugBug account. Sign up at <https://app.bugbug.io/sign-up> (no credit card needed).
- A GitHub account to host the SUT for free on GitHub Pages. BugBug needs a public URL to open the app.

## Reproduce the demo in about 15 minutes

1. **Host the SUT (3 min).** Fork or push this repository to GitHub. Open **Settings → Pages**, set the source to **Deploy from a branch**, and pick branch `main` with folder `/ (root)`. After about a minute the app is live at `https://<your-user>.github.io/<repo>/`.
2. **Install BugBug (3 min).** Sign up, then install **BugBug Automation Testing** from the Chrome Web Store. In `chrome://extensions`, open the extension's **Details** and turn on **Allow in Incognito**.
3. **Create the project (1 min).** Create a new project in BugBug and set its URL to your GitHub Pages address.
4. **Create the variables and profiles (3 min).** In the project's **Variables** tab, add the variables and the profiles listed in [docs/test-design.md](docs/test-design.md#bugbug-variables-and-profiles).
5. **Record the tests (5 min).** Follow [docs/bugbug-tests.md](docs/bugbug-tests.md) to record T1 to T3 and add them to the suite `Regression`.
6. **Run the tests.** Run the suite. Then run T2 once with each profile by choosing the profile next to **Run**. You should see exactly two failures: `AGE_60` and `DT_R2`. Optionally, export your tests and save them in `bugbug-export/`.

## Expected results

| Test | Profile | Expected outcome text | Result on the seeded build |
| --- | --- | --- | --- |
| T1 Happy path | Base | `Registered - fee: 3000 EGP` | Pass |
| T2 Register (data-driven) | AGE_17 | `Rejected - fix the highlighted fields` | Pass |
| T2 | AGE_18 | `Registered - fee: 3000 EGP` | Pass |
| T2 | AGE_60 | `Registered - fee: 3000 EGP` | **Fail (Defect #1)** |
| T2 | AGE_61 | `Rejected - fix the highlighted fields` | Pass |
| T2 | DT_R1 | `Registered - fee: 0 EGP` | Pass |
| T2 | DT_R2 | `Registered - fee: 1200 EGP` | **Fail (Defect #2)** |
| T2 | DT_R3 | `Registered - fee: 1500 EGP` | Pass |
| T2 | DT_R4 | `Registered - fee: 2700 EGP` | Pass |
| T2 | GPA_349 | `Registered - fee: 1500 EGP` | Pass |
| T2 | GPA_350 | `Registered - fee: 0 EGP` | Pass |
| T3 Password rules | (none) | Error shown for each invalid password | Pass |

## Seeded defects

| # | Rule broken | Where | Fix |
| --- | --- | --- | --- |
| 1 | Age 60 must be accepted (the range 18-60 is inclusive) | `app.js`, age check: `!(age < 60)` | `age > 60` |
| 2 | A scholarship student with GPA < 3.5 who registers early should get a 60% discount | `app.js`, `discount()`: `if (scholar) return 50;` | `if (scholar) return early ? 60 : 50;` |

To fix them, make the two changes in `app.js`, commit and push, wait about a minute for GitHub Pages to redeploy, then rerun the suite. Every test should now pass.

## Running the SUT locally (optional)

The SUT is static, so you can open `index.html` directly in a browser to explore it. BugBug itself needs the public GitHub Pages URL.

## Credits and AI disclosure

- BugBug documentation: <https://docs.bugbug.io>, used for setup, assertions, variables and profiles, and statuses.
- AI use: an AI assistant (Claude) helped generate the SUT code (`index.html`, `app.js`, `styles.css`) and the first drafts of the docs in `docs/`. We reviewed every line and can explain it. We recorded all BugBug tests ourselves in BugBug.

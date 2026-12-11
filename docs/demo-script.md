# Live Demo Script (about 12 minutes)

This script covers every demo requirement in the project brief:

| Requirement from the brief | Where in this script |
| --- | --- |
| Live use of the tool on our SUT | Whole demo (UniReg on GitHub Pages) |
| Setup | Part 1 |
| Writing tests | Part 2 |
| Running them | Part 3 |
| Reading results | Part 4 |
| Showing a failure and explaining the defect | Part 4 |
| Showing how results are acted on | Part 5 |
| SUT with real logic worth testing | Part 0 (validation rules + fee decision table) |

## Before class (15 minutes before)

1. Open these tabs in Chrome:
   - UniReg: https://kareemfeteh.github.io/bugbug-demo/
   - BugBug project UniReg (Tests page)
   - GitHub issues: https://github.com/Kareemfeteh/bugbug-demo/issues
   - GitHub pull request "Fix BUG-001 and BUG-002"
   - The slides
2. In BugBug, set the profile next to **Run** to **Base**.
3. Do **not** merge the pull request before the demo. The seeded bugs must still be live.
4. Keep the backup video on the desktop.
5. During every run, do not touch or close the window BugBug opens.

## Part 0: Show the SUT (1 min, Member A)

- Open UniReg. Fill it once by hand: Mona Ahmed, mona@test.com, 25, Testing123, Regular, 3.0, No, then click Register. The page shows `Registered - fee: 3000 EGP`.
- Say: "The app has real rules: age 18-60, password 8-16 chars with an uppercase letter and a digit, GPA 0-4, and a 5-rule discount decision table."

## Part 1: Setup (1.5 min, Member B)

- Show the BugBug extension icon in Chrome and `chrome://extensions`, with **Allow in Incognito** turned on.
- Show the project **UniReg** and its URL.
- Open **Variables**, then the **Custom variables** tab: 8 variables (`age`, `gpa`, `expectedOutcome`...).
- Open the **Profiles** tab: each profile is one test case from our design (AGE_17, AGE_18, AGE_60, AGE_61, DT_R1-R4, GPA_349, GPA_350).

## Part 2: Writing tests (2 min, Member B)

- Open **T2 Register student**. Point at the steps that type `{{fullName}}`, `{{age}}`..., the two Select option steps, the Click on Register, and the final **Assert element text is `{{expectedOutcome}}`**.
- Write one step live. Under the last step click **+**, choose **New assertion**, then **Element is visible**, and use the selector `//*[@data-testid="outcome"]`. Save, then delete it again.
- Open **T3 Password rules**: it checks 3 invalid passwords (too short, no uppercase, too long) and 1 valid one.

## Part 3: Running (2 min, Member C)

- Open **Suites**, then **Regression**, then **Run** with the Base profile. T1, T2 and T3 pass (3/3).
- Back in T2, choose profile **AGE_18**, then **Run**. It passes.
- Choose profile **AGE_60**, then **Run**. It fails after the 30-second assertion timeout.

## Part 4: Reading results and explaining the failure (2.5 min, Member C)

- In the failed run, point at:
  - the red step 15 (the assertion)
  - **Expected:** `Registered - fee: 3000 EGP`
  - **Observed:** `Rejected - fix the highlighted fields`
  - the screenshot, which shows "Age must be between 18 and 60" under the value 60
- Explain: "60 is inside the valid range 18-60, so it must be accepted. Boundary value analysis found an off-by-one error. A middle value like 40 would never find it."
- Run profile **DT_R2**: Expected 1200, Observed 1500. Explain: "Decision table rule R2 (scholarship, GPA < 3.5, early bird) should get 60% off. The early-bird condition is ignored."
- Open **Runs history**: green runs, two red ones, and the profile of each run.

## Part 5: Acting on the results (2.5 min, Member D)

1. **Report.** Open GitHub issues #1 (BUG-001) and #2 (BUG-002). They hold the steps, expected and actual results, root cause and severity, all taken from the BugBug run.
2. **Fix.** Open the pull request "Fix BUG-001 and BUG-002". Show the two-line diff, then click **Merge pull request**. GitHub closes both issues automatically.
3. **Redeploy.** Wait about 1 minute for GitHub Pages. Meanwhile, show the Actions tab, or talk through the evaluation slide.
4. **Retest.** Run T2 again with **AGE_60** and then **DT_R2**. Both now pass.
5. **Regression.** Run the **Regression** suite again: 3/3 pass, so the fix broke nothing.
6. **Runs history** now shows red, then green for both profiles. This is the evidence that the defect is fixed.

## Part 6: Hand back to slides (Member A)

Go back to the evaluation slides: strengths, limitations and alternatives.

## Resetting after a rehearsal

After a rehearsal you merged, put the bugs back so the next run fails again:

- Revert the merge commit on GitHub, then wait 1 minute.
- Reopen issues #1 and #2.
- Ask Claude to recreate the fix branch and pull request.

## Backup video

Record Parts 0-5 once after a clean rehearsal, using OBS or the Windows Game Bar (Win+Alt+R). Use it only if the network fails.

## Known flaky behaviour (good to mention if it happens)

The suite once failed T3 because the page loaded slowly ("Element not found" after the 30-second timeout). It passed on the next run. If this happens live, rerun the suite and explain that this is a flaky test caused by the environment, not a product defect.

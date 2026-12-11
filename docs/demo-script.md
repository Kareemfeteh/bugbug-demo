# Live Demo Script (about 12 minutes)

Before class, open these tabs: BugBug project, the UniReg URL, `app.js` on GitHub and the slides. Run the suite once beforehand to warm up. Keep the backup video on the desktop.

| Time | Speaker | What to do and say |
| --- | --- | --- |
| 0:00 | Member A | Show the UniReg app. Explain its rules (age, password, fee table) and point out that they're worth testing. |
| 1:30 | Member B | **Setup:** show the BugBug extension, the project URL and the Variables tab with profiles. Explain that profiles are BugBug's way of running data-driven tests. |
| 3:00 | Member B | **Write a test live:** record a short new test (fill the form, submit), add an *Element has text* assertion on the outcome and save it. |
| 5:00 | Member C | **Run:** run the suite `Regression`, which shows all green on Base. Then run T2 with `AGE_18` (pass) and `AGE_60` (**fail**). |
| 6:30 | Member C | **Read the result:** open the failed run, show the red step 10, the expected and actual text and the screenshot. Link the failure back to BVA. |
| 8:00 | Member D | Run T2 with `DT_R2` (**fail**: 1500 instead of 1200) and connect it to the decision table slide. |
| 9:00 | Member D | **Act on it:** show `bug-reports.md`, then fix both lines in `app.js` on GitHub and commit. Explain that the redeploy takes about 1 minute. |
| 10:30 | Member A | Rerun `AGE_60` and `DT_R2`, which now pass. Open **Runs history** to show red, then green. |
| 11:30 | All | Hand back to the slides for the evaluation. |

## Backup video

Record the whole script once with OBS or the Windows Game Bar (Win + Alt + R) after a clean rehearsal. Before recording, revert the fix commit so that the failures appear again.

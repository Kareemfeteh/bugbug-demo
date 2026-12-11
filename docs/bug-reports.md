# Defect Reports (from the BugBug runs)

## BUG-001: Age 60 is rejected although the valid range is 18-60

| Field | Value |
| --- | --- |
| Found by | BugBug test T2, profile `AGE_60` (BVA, upper boundary) |
| Severity / Priority | Major / High. Eligible 60-year-old students can't register |
| Steps | 1. Open UniReg. 2. Fill in valid data with Age = 60. 3. Click Register. |
| Expected | `Registered - fee: 3000 EGP` |
| Actual | `Rejected - fix the highlighted fields`, with "Age must be between 18 and 60" under Age |
| Evidence | BugBug run screenshot of the failed step 10 (attach here) |
| Root cause | `app.js` uses an exclusive upper bound: `!(age < 60)` |
| Fix | `age > 60`. Retest by rerunning T2 with `AGE_60` and `AGE_61` |

## BUG-002: Early-bird discount missing for scholarship students with GPA < 3.5

| Field | Value |
| --- | --- |
| Found by | BugBug test T2, profile `DT_R2` (decision table rule R2) |
| Severity / Priority | Major / Medium. The student is overcharged by 300 EGP |
| Steps | 1. Open UniReg. 2. Fill in valid data with Student type = Scholarship, GPA = 3.0, Early bird = Yes. 3. Click Register. |
| Expected | `Registered - fee: 1200 EGP` (60% discount) |
| Actual | `Registered - fee: 1500 EGP` (50% discount) |
| Evidence | BugBug run screenshot of the failed step 10 (attach here) |
| Root cause | `discount()` returns 50 for every scholarship student with GPA < 3.5 and ignores early bird |
| Fix | `if (scholar) return early ? 60 : 50;`. Retest with `DT_R2` and `DT_R3` |

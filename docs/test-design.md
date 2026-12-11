# Test Design: UniReg

This document derives our test cases from the course techniques: equivalence partitioning (EP), boundary value analysis (BVA) and a decision table. Every case then becomes a BugBug **profile**, so a single recorded test (T2) runs with many data sets.

## 1. Requirements under test

| ID | Rule |
| --- | --- |
| R-AGE | Age is a whole number from 18 to 60 inclusive |
| R-PW | Password is 8-16 characters with at least 1 uppercase letter and 1 digit |
| R-GPA | GPA is from 0.00 to 4.00 |
| R-FEE | Fee = 3000 EGP minus a discount from the decision table below |

## 2. Equivalence partitioning

| Field | Valid partition | Invalid partitions | Representative values |
| --- | --- | --- | --- |
| Age | 18-60 | < 18, > 60, non-numeric | 25 (valid), 10, 75, "abc" |
| Password | 8-16 chars with an uppercase letter and a digit | too short, too long, no uppercase, no digit | `Testing123` (valid), `Test1`, `TestingTesting123`, `testing123`, `Testingabc` |
| Student type | Regular, Scholarship | (a select box allows nothing else) | both |

## 3. Boundary value analysis (2-value BVA)

| Field | Boundary | Values tested | Expected |
| --- | --- | --- | --- |
| Age | lower bound 18 | 17 / 18 | Rejected / Registered |
| Age | upper bound 60 | 60 / 61 | Registered / Rejected |
| GPA (discount rule) | 3.5 | 3.49 / 3.50 | 50% / 100% discount |
| Password length | 8 and 16 | 7 (`Test123`) / 8 (`Testing1`), 16 (`TestingTesting12`) / 17 (`TestingTesting123`) | error / ok / ok / error |

## 4. Decision table: fee discount

| Rule | Scholarship? | GPA >= 3.5? | Early bird? | Discount | Fee (EGP) |
| --- | --- | --- | --- | --- | --- |
| R1 | Y | Y | - | 100% | 0 |
| R2 | Y | N | Y | 60% | 1200 |
| R3 | Y | N | N | 50% | 1500 |
| R4 | N | - | Y | 10% | 2700 |
| R5 | N | - | N | 0% | 3000 |

There are 3 conditions, so the full table has 2^3 = 8 columns. They collapse to 5 rules because GPA doesn't matter for regular students, and early bird doesn't matter when the discount is already 100%.

## BugBug variables and profiles

Create these **variables** in the project's **Variables** tab. Their values in the **Base** (default) profile describe a valid regular student:

| Variable | Base value |
| --- | --- |
| `fullName` | Mona Ahmed |
| `email` | mona@test.com |
| `age` | 25 |
| `password` | Testing123 |
| `studentType` | Regular |
| `gpa` | 3.0 |
| `earlyBird` | No |
| `expectedOutcome` | Registered - fee: 3000 EGP |

Then create one **profile** per test case. In each profile, fill in only the values that differ from Base and leave the other fields empty, which keeps the Base value.

| Profile | Technique | Overrides | `expectedOutcome` |
| --- | --- | --- | --- |
| AGE_17 | BVA, below lower bound | age = 17 | Rejected - fix the highlighted fields |
| AGE_18 | BVA, lower bound | age = 18 | Registered - fee: 3000 EGP |
| AGE_60 | BVA, upper bound | age = 60 | Registered - fee: 3000 EGP |
| AGE_61 | BVA, above upper bound | age = 61 | Rejected - fix the highlighted fields |
| DT_R1 | Decision table R1 | studentType = Scholarship, gpa = 3.8 | Registered - fee: 0 EGP |
| DT_R2 | Decision table R2 | studentType = Scholarship, gpa = 3.0, earlyBird = Yes | Registered - fee: 1200 EGP |
| DT_R3 | Decision table R3 | studentType = Scholarship, gpa = 3.0 | Registered - fee: 1500 EGP |
| DT_R4 | Decision table R4 | earlyBird = Yes | Registered - fee: 2700 EGP |
| GPA_349 | BVA on GPA | studentType = Scholarship, gpa = 3.49 | Registered - fee: 1500 EGP |
| GPA_350 | BVA on GPA | studentType = Scholarship, gpa = 3.50 | Registered - fee: 0 EGP |

Base doubles as the EP "valid" case and decision-table rule R5.

// UniReg - course registration logic (System Under Test for the BugBug demo)
// NOTE: this file contains TWO seeded defects on purpose (see README "Seeded defects").

const COURSE_FEE = 3000; // EGP, "Software Testing" course

// ---------- Validation rules ----------
function validate(data) {
  const errors = {};

  // Full name: 3-40 characters, letters and spaces only
  const name = (data.fullName || "").trim();
  if (name.length < 3 || name.length > 40 || !/^[A-Za-z ]+$/.test(name)) {
    errors.fullName = "Name must be 3-40 letters";
  }

  // Email: simple format check
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email || "")) {
    errors.email = "Enter a valid email address";
  }

  // Age: whole number from 18 to 60 inclusive
  const age = Number(data.age);
  // DEFECT #1 (boundary): the upper bound should be inclusive (age <= 60)
  if (!Number.isInteger(age) || age < 18 || !(age < 60)) {
    errors.age = "Age must be between 18 and 60";
  }

  // Password: 8-16 characters, at least one uppercase letter and one digit
  const pw = data.password || "";
  if (pw.length < 8 || pw.length > 16 || !/[A-Z]/.test(pw) || !/[0-9]/.test(pw)) {
    errors.password = "Password needs 8-16 chars, 1 uppercase, 1 digit";
  }

  // GPA: number from 0.00 to 4.00
  const gpa = Number(data.gpa);
  if (data.gpa === "" || Number.isNaN(gpa) || gpa < 0 || gpa > 4) {
    errors.gpa = "GPA must be between 0.00 and 4.00";
  }

  return errors;
}

// ---------- Fee decision table ----------
// | Scholarship | GPA >= 3.5 | Early bird | Discount |
// | Y           | Y          | -          | 100%     |
// | Y           | N          | Y          | 60%      |
// | Y           | N          | N          | 50%      |
// | N           | -          | Y          | 10%      |
// | N           | -          | N          | 0%       |
function discount(studentType, gpa, earlyBird) {
  const scholar = studentType === "Scholarship";
  const early = earlyBird === "Yes";
  if (scholar && Number(gpa) >= 3.5) return 100;
  // DEFECT #2 (decision table): the early-bird extra 10% is forgotten
  // for scholarship students with GPA < 3.5 (should return early ? 60 : 50)
  if (scholar) return 50;
  return early ? 10 : 0;
}

function finalFee(data) {
  return Math.round(COURSE_FEE * (100 - discount(data.studentType, data.gpa, data.earlyBird)) / 100);
}

// ---------- UI wiring (browser only) ----------
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("reg-form");
    const outcome = document.getElementById("outcome");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const errors = validate(data);

      document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
      document.querySelectorAll("input, select").forEach((el) => el.classList.remove("invalid"));

      if (Object.keys(errors).length > 0) {
        for (const [field, msg] of Object.entries(errors)) {
          document.getElementById("error-" + field).textContent = msg;
          document.getElementById(field).classList.add("invalid");
        }
        outcome.textContent = "Rejected - fix the highlighted fields";
        outcome.className = "outcome rejected";
        return;
      }
      outcome.textContent = "Registered - fee: " + finalFee(data) + " EGP";
      outcome.className = "outcome registered";
    });

    form.addEventListener("reset", () => {
      outcome.textContent = "";
      outcome.className = "outcome";
      document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
      document.querySelectorAll("input, select").forEach((el) => el.classList.remove("invalid"));
    });
  });
}

if (typeof module !== "undefined") module.exports = { validate, discount, finalFee };

document.getElementById('calcBtn').addEventListener('click', calculateAge);

function calculateAge() {
  let day = document.getElementById('day').value;
  let month = document.getElementById('month').value;
  let year = document.getElementById('year').value;

  // Input validation
  if (!day || !month || !year) {
    document.getElementById('result').innerHTML = "⚠️ Please fill all fields.";
    return;
  }

  let today = new Date();
  let birthDate = new Date(year, month - 1, day); // month -1 because JS months are 0-based

  if (birthDate > today) {
    document.getElementById('result').innerHTML = "⚠️ Date of Birth cannot be in the future.";
    return;
  }

  let ageYears = today.getFullYear() - birthDate.getFullYear();
  let ageMonths = today.getMonth() - birthDate.getMonth();
  let ageDays = today.getDate() - birthDate.getDate();

  // Adjust months/days if negative
  if (ageDays < 0) {
    ageMonths--;
    let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    ageDays += prevMonth;
  }
  if (ageMonths < 0) {
    ageYears--;
    ageMonths += 12;
  }

  document.getElementById('result').innerHTML = 
    `🎉 You are <b>${ageYears}</b> years, <b>${ageMonths}</b> months, and <b>${ageDays}</b> days old.`;
}

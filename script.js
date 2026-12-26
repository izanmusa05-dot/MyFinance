const fields = {
  income: document.getElementById("income"),
  expenses: document.getElementById("expenses"),
  savings: document.getElementById("savings")
};
const money = value => new Intl.NumberFormat("en-MY", {
  style: "currency", currency: "MYR"
}).format(value);

document.getElementById("year").textContent = new Date().getFullYear();

function readAmount(input) {
  if (input.value.trim() === "") return 0;
  const value = Number(input.value);
  return Number.isFinite(value) && value >= 0 ? value : NaN;
}

function calculate() {
  const income = readAmount(fields.income);
  const expenses = readAmount(fields.expenses);
  const savings = readAmount(fields.savings);

  if ([income, expenses, savings].some(value => !Number.isFinite(value))) {
    document.getElementById("balance-caption").textContent =
      "Please enter valid amounts (zero or more).";
    return;
  }

  const remaining = income - expenses - savings;
  document.getElementById("balance").textContent = money(remaining);
  document.getElementById("income-result").textContent = money(income);
  document.getElementById("expenses-result").textContent = money(expenses);
  document.getElementById("savings-result").textContent = money(savings);

  const balance = document.getElementById("balance");
  balance.style.color = remaining < 0 ? "#ffd1d5" : "#ffffff";

  let caption;
  let insight;
  if (remaining < 0) {
    caption = "Berjimatlah Wahai manusia jangan membazir BUROK PADAHNYA.";
    insight = `You are over your available income by ${money(Math.abs(remaining))}. Consider reviewing expenses or your savings target.`;
  } else if (income === 0 && expenses === 0 && savings === 0) {
    caption = "Masukkan jumlah yang maok dikira please jangan buang masa.";
    insight = "Add your monthly income, expenses and planned savings to see a summary.";
  } else {
    caption = "Contoh yang baik boleh diikut, jangan ikut nafsu syaitan.";
    insight = `You have ${money(remaining)} remaining. ${income > 0 ? `You are allocating ${((expenses + savings) / income * 100).toFixed(1)}% of your income.` : ""}`;
  }
  document.getElementById("balance-caption").textContent = caption;
  document.getElementById("insight").textContent = insight;
}

document.getElementById("calculate").addEventListener("click", calculate);
document.getElementById("reset").addEventListener("click", () => {
  Object.values(fields).forEach(input => input.value = "");
  document.getElementById("balance").textContent = money(0);
  document.getElementById("income-result").textContent = money(0);
  document.getElementById("expenses-result").textContent = money(0);
  document.getElementById("savings-result").textContent = money(0);
  document.getElementById("balance").style.color = "#fff";
  document.getElementById("balance-caption").textContent = "Enter your figures and calculate.";
  document.getElementById("insight").textContent = "Your calculation summary will appear here.";
});
Object.values(fields).forEach(input => input.addEventListener("keydown", event => {
  if (event.key === "Enter") calculate();
}));

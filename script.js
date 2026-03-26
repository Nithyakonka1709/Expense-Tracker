const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const clearBtn = document.getElementById("clear-btn");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Add transaction
form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (text.value.trim() === "" || amount.value.trim() === "") return;

  const transaction = {
    id: Date.now(),
    text: text.value,
    amount: Number(amount.value)
  };

  transactions.push(transaction);
  updateLocalStorage();
  init();

  text.value = "";
  amount.value = "";
});

// Clear all transactions
clearBtn.addEventListener("click", clearAllTransactions);

function clearAllTransactions() {
  if (confirm("Are you sure you want to delete all transactions?")) {
    transactions = [];
    updateLocalStorage();
    init();
  }
}

// Display transaction
function addTransactionDOM(transaction) {
  const li = document.createElement("li");

  li.classList.add(transaction.amount > 0 ? "plus" : "minus");

  li.innerHTML = `
    ${transaction.text}
    <span>₹${Math.abs(transaction.amount)}</span>
    <button class="delete-btn" onclick="removeTransaction(${transaction.id})">
      <img src="assets/icons/delete.png">
    </button>
  `;

  list.appendChild(li);
}

// Update values
function updateValues() {
  const amounts = transactions.map(t => t.amount);

  const total = amounts.reduce((a, b) => a + b, 0);
  const inc = amounts.filter(a => a > 0).reduce((a, b) => a + b, 0);
  const exp = amounts.filter(a => a < 0).reduce((a, b) => a + b, 0);

  balance.innerText = `₹${total.toFixed(2)}`;
  income.innerText = `₹${inc.toFixed(2)}`;
  expense.innerText = `₹${Math.abs(exp).toFixed(2)}`;
}

// Remove single transaction
function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateLocalStorage();
  init();
}

// Local storage
function updateLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Init
function init() {
  list.innerHTML = "";
  transactions.forEach(addTransactionDOM);
  updateValues();
}

init();
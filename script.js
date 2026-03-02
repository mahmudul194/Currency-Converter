document.addEventListener("DOMContentLoaded", () => {
  const fromCurrency = document.getElementById("from");
  const toCurrency = document.getElementById("to");
  const amountInput = document.getElementById("quantity");
  const convertBtn = document.querySelector(".convert-btn button");
  const resultDisplay = document.getElementById("conversionResult");
  const swapIcon = document.querySelector(".middleman img");

  async function convertCurrency() {
    const from = fromCurrency.value;
    const to = toCurrency.value;
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount <= 0) {
      resultDisplay.textContent = "Please enter a valid amount.";
      resultDisplay.className = "error-message";
      return;
    }

    resultDisplay.textContent = "Converting...";
    resultDisplay.className = "loading";

    try {
      const response = await fetch(`https://open.er-api.com/v6/latest/${from}`);
      if (!response.ok) throw new Error("Failed to fetch exchange rates");

      const data = await response.json();
      if (!data.rates || !data.rates[to]) {
        throw new Error("Invalid currency selected");
      }

      const rate = data.rates[to];
      const converted = (amount * rate).toFixed(2);

      // ✅ Only show conversion result (no date/time)
      resultDisplay.textContent = `${amount} ${from} = ${converted} ${to}`;
      resultDisplay.className = "";
    } catch (error) {
      console.error(error);
      resultDisplay.textContent = "Error fetching data. Please try again.";
      resultDisplay.className = "error-message";
    }
  }

  convertBtn.addEventListener("click", convertCurrency);

  swapIcon.addEventListener("click", () => {
    swapIcon.classList.add("rotating");
    setTimeout(() => swapIcon.classList.remove("rotating"), 300);

    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
  });
});

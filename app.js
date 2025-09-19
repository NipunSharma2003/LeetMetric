document.addEventListener("DOMContentLoaded", () => {
  const fromCurrency = document.getElementById("from-currency");
  const toCurrency = document.getElementById("to-currency");
  const convertBtn = document.getElementById("convert-btn");
  const resultInput = document.getElementById("result");
  const rateText = document.getElementById("rate-text");
  const swapBtn = document.getElementById("swap-btn");
  const fromFlag = document.getElementById("from-flag");
  const toFlag = document.getElementById("to-flag");

  const API_URL = "https://open.er-api.com/v6/latest/";

  // Currency with Country & Flag
  const currencies = {
    "USD": { country: "United States", flag: "https://flagsapi.com/US/flat/64.png" },
    "INR": { country: "India", flag: "https://flagsapi.com/IN/flat/64.png" },
    "EUR": { country: "European Union", flag: "https://flagsapi.com/EU/flat/64.png" },
    "GBP": { country: "United Kingdom", flag: "https://flagsapi.com/GB/flat/64.png" },
    "JPY": { country: "Japan", flag: "https://flagsapi.com/JP/flat/64.png" },
    "AUD": { country: "Australia", flag: "https://flagsapi.com/AU/flat/64.png" },
    "CAD": { country: "Canada", flag: "https://flagsapi.com/CA/flat/64.png" },
    "CNY": { country: "China", flag: "https://flagsapi.com/CN/flat/64.png" }
  };

  // Populate dropdown
  for (let code in currencies) {
    let option1 = document.createElement("option");
    option1.value = code;
    option1.text = `${code} - ${currencies[code].country}`;
    fromCurrency.appendChild(option1);

    let option2 = document.createElement("option");
    option2.value = code;
    option2.text = `${code} - ${currencies[code].country}`;
    toCurrency.appendChild(option2);
  }

  fromCurrency.value = "USD";
  toCurrency.value = "INR";

  // Update flag function
  function updateFlags() {
    fromFlag.src = currencies[fromCurrency.value].flag;
    toFlag.src = currencies[toCurrency.value].flag;
  }

  async function convertCurrency() {
    let amount = document.getElementById("amount").value;
    if (amount === "" || amount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    let from = fromCurrency.value;
    let to = toCurrency.value;

    try {
      let response = await fetch(`${API_URL}${from}`);
      let data = await response.json();

      if (!data.rates || !data.rates[to]) {
        throw new Error("Currency not found in API response");
      }

      let rate = data.rates[to];
      let result = (amount * rate).toFixed(2);

      resultInput.value = result;
      rateText.innerText = `1 ${from} = ${rate.toFixed(2)} ${to}`;
      updateFlags();
    } catch (error) {
      alert("Error fetching data. Please try again later.");
      console.error(error);
    }
  }

  convertBtn.addEventListener("click", convertCurrency);

  // Enter key support
  document.getElementById("amount").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      convertCurrency();
    }
  });

  // Swap button functionality
  swapBtn.addEventListener("click", () => {
    let temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    updateFlags();
    convertCurrency();
  });

  // Change flags when dropdown changes
  fromCurrency.addEventListener("change", updateFlags);
  toCurrency.addEventListener("change", updateFlags);

  // Default conversion on page load
  updateFlags();
  convertCurrency();
});


// ========== UNIT CONVERSION DATA ==========
const unitDefinitions = {
  length: {
    meter: 1,
    kilometer: 1000,
    centimeter: 0.01,
    mile: 1609.344,
    yard: 0.9144,
    foot: 0.3048,
    inch: 0.0254
  },
  weight: {
    kilogram: 1,
    gram: 0.001,
    pound: 0.45359237,
    ounce: 0.028349523125
  },
  temperature: {
    celsius: "C",
    fahrenheit: "F",
    kelvin: "K"
  },
  time: {
    second: 1,
    minute: 60,
    hour: 3600,
    day: 86400
  },
  data: {
    megabyte: 1,
    gigabyte: 1024,
    terabyte: 1048576
  }
};

const unitLabels = {
  length: { meter: "m", kilometer: "km", centimeter: "cm", mile: "mi", yard: "yd", foot: "ft", inch: "in" },
  weight: { kilogram: "kg", gram: "g", pound: "lb", ounce: "oz" },
  temperature: { celsius: "°C", fahrenheit: "°F", kelvin: "K" },
  time: { second: "s", minute: "min", hour: "h", day: "d" },
  data: { megabyte: "MB", gigabyte: "GB", terabyte: "TB" }
};

// Populate unit dropdowns based on category
function populateUnits(category) {
  const fromSelect = document.getElementById('fromUnit');
  const toSelect = document.getElementById('toUnit');
  const units = Object.keys(unitDefinitions[category]);
  fromSelect.innerHTML = '';
  toSelect.innerHTML = '';
  units.forEach(unit => {
    const option1 = document.createElement('option');
    option1.value = unit;
    option1.textContent = unit.charAt(0).toUpperCase() + unit.slice(1);
    fromSelect.appendChild(option1);
    const option2 = document.createElement('option');
    option2.value = unit;
    option2.textContent = unit.charAt(0).toUpperCase() + unit.slice(1);
    toSelect.appendChild(option2);
  });
  // Set default selections
  if (category === 'length') {
    fromSelect.value = 'meter';
    toSelect.value = 'kilometer';
  } else if (category === 'weight') {
    fromSelect.value = 'kilogram';
    toSelect.value = 'gram';
  } else if (category === 'temperature') {
    fromSelect.value = 'celsius';
    toSelect.value = 'fahrenheit';
  } else if (category === 'time') {
    fromSelect.value = 'second';
    toSelect.value = 'minute';
  } else if (category === 'data') {
    fromSelect.value = 'megabyte';
    toSelect.value = 'gigabyte';
  }
}

// Perform conversion
function convert() {
  const category = document.getElementById('categorySelect').value;
  const fromUnit = document.getElementById('fromUnit').value;
  const toUnit = document.getElementById('toUnit').value;
  let value = parseFloat(document.getElementById('inputValue').value);
  const errorMsgDiv = document.getElementById('errorMsg');
  const resultSpan = document.getElementById('resultValue');
  const resultUnitSpan = document.getElementById('resultUnit');

  errorMsgDiv.textContent = '';
  if (isNaN(value)) {
    resultSpan.textContent = '0';
    resultUnitSpan.textContent = '';
    return;
  }

  let result;
  try {
    if (category === 'temperature') {
      result = convertTemperature(value, fromUnit, toUnit);
    } else {
      const baseUnit = unitDefinitions[category][fromUnit];
      const targetUnit = unitDefinitions[category][toUnit];
      const valueInBase = value * baseUnit;
      result = valueInBase / targetUnit;
    }
    // Format result to avoid excessive decimals
    result = parseFloat(result.toFixed(6));
    resultSpan.textContent = result;
    resultUnitSpan.textContent = unitLabels[category][toUnit] || '';
  } catch (e) {
    errorMsgDiv.textContent = 'Conversion error. Please check inputs.';
    resultSpan.textContent = '0';
    resultUnitSpan.textContent = '';
  }
}

function convertTemperature(value, from, to) {
  let celsius;
  // Convert from source to celsius
  if (from === 'celsius') celsius = value;
  else if (from === 'fahrenheit') celsius = (value - 32) * 5/9;
  else if (from === 'kelvin') celsius = value - 273.15;
  else throw new Error('Unknown temperature unit');

  // Convert from celsius to target
  if (to === 'celsius') return celsius;
  else if (to === 'fahrenheit') return (celsius * 9/5) + 32;
  else if (to === 'kelvin') return celsius + 273.15;
  else throw new Error('Unknown target unit');
}

function resetConverter() {
  document.getElementById('inputValue').value = '';
  document.getElementById('resultValue').textContent = '0';
  document.getElementById('errorMsg').textContent = '';
  document.getElementById('resultUnit').textContent = '';
  const category = document.getElementById('categorySelect').value;
  populateUnits(category);
  convert(); // refresh display
}

// ========== CONTACT FORM VALIDATION ==========
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let isValid = true;
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const successDiv = document.getElementById('formSuccess');

    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    successDiv.style.display = 'none';

    if (!name.value.trim()) {
      nameError.textContent = 'Name is required.';
      isValid = false;
    }
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    if (!email.value.trim()) {
      emailError.textContent = 'Email is required.';
      isValid = false;
    } else if (!emailRegex.test(email.value.trim())) {
      emailError.textContent = 'Enter a valid email address.';
      isValid = false;
    }
    if (!message.value.trim()) {
      messageError.textContent = 'Message cannot be empty.';
      isValid = false;
    }

    if (isValid) {
      // Simulate successful submission (demo)
      successDiv.style.display = 'block';
      form.reset();
      setTimeout(() => successDiv.style.display = 'none', 5000);
    }
  });
}

// ========== EVENT LISTENERS ==========
document.addEventListener('DOMContentLoaded', () => {
  const categorySelect = document.getElementById('categorySelect');
  const fromUnit = document.getElementById('fromUnit');
  const toUnit = document.getElementById('toUnit');
  const inputValue = document.getElementById('inputValue');
  const resetBtn = document.getElementById('resetBtn');

  if (categorySelect) {
    populateUnits(categorySelect.value);
    categorySelect.addEventListener('change', () => {
      populateUnits(categorySelect.value);
      convert();
    });
    fromUnit?.addEventListener('change', convert);
    toUnit?.addEventListener('change', convert);
    inputValue?.addEventListener('input', convert);
    resetBtn?.addEventListener('click', resetConverter);
  }

  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  initContactForm();
});
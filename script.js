const plants = [
  {
    name: "Snake Plant",
    category: "Indoor",
    price: 450,
    light: "Low light",
  },
  {
    name: "Peace Lily",
    category: "Indoor",
    price: 650,
    light: "Medium light",
  },
  {
    name: "Balcony Hibiscus",
    category: "Balcony",
    price: 800,
    light: "Full sunlight",
  },
  {
    name: "Jade Plant",
    category: "Succulent",
    price: 350,
    light: "Bright light",
  },
  {
    name: "Aloe Vera",
    category: "Succulent",
    price: 400,
    light: "Full sunlight",
  },
  {
    name: "Areca Palm",
    category: "Indoor",
    price: 900,
    light: "Indirect sunlight",
  },
];

const container = document.getElementById("plant-container");
const searchInput = document.getElementById("search-input");
const categoryButtons = document.querySelectorAll(".category-btn");
const noResults = document.getElementById("no-results");

let activeCategory = "All";

// Create and display plant cards
function displayPlants(filteredPlants) {
  container.innerHTML = "";

  filteredPlants.forEach(function (plant) {
    const card = document.createElement("article");
    card.className = "plant-card";

    const name = document.createElement("h3");
    name.textContent = plant.name;

    const category = document.createElement("p");
    category.textContent = "Category: " + plant.category;

    const price = document.createElement("p");
    price.className = "plant-price";
    price.textContent = "Price: ₹" + plant.price;

    const light = document.createElement("p");
    light.textContent = "Light: " + plant.light;

    card.appendChild(name);
    card.appendChild(category);
    card.appendChild(price);
    card.appendChild(light);

    container.appendChild(card);
  });

  noResults.hidden = filteredPlants.length > 0;
}

// Filter plants by search and category
function filterPlants() {
  const searchText = searchInput.value.toLowerCase();

  const filteredPlants = plants.filter(function (plant) {
    const matchesName = plant.name.toLowerCase().includes(searchText);
    const matchesCategory =
      activeCategory === "All" || plant.category === activeCategory;

    return matchesName && matchesCategory;
  });

  displayPlants(filteredPlants);
}

// Search plants whenever the user types
searchInput.addEventListener("input", filterPlants);

// Filter plants when a category button is clicked
categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    activeCategory = button.dataset.category;

    categoryButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    filterPlants();
  });
});

// Display all plants on page load
filterPlants();

// ====================================
// ENQUIRY FORM VALIDATION
// ====================================

const enquiryForm = document.getElementById("enquiry-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const cityAreaInput = document.getElementById("city-area");
const visitDateInput = document.getElementById("visit-date");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const phoneError = document.getElementById("phone-error");
const cityAreaError = document.getElementById("city-area-error");
const visitDateError = document.getElementById("visit-date-error");

const successMessage = document.getElementById("form-success");

// Validate full name
function validateName() {
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Please enter your full name.";
    return false;
  }

  nameError.textContent = "";
  return true;
}

// Validate email address
function validateEmail() {
  const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    emailError.textContent = "Please enter your email address.";
    return false;
  }

  if (!emailPattern.test(email)) {
    emailError.textContent = "Please enter a valid email address.";
    return false;
  }

  emailError.textContent = "";
  return true;
}

// Validate Indian mobile number
function validatePhone() {
  const phone = phoneInput.value.trim();
  const phonePattern = /^[6-9]\d{9}$/;

  if (phone === "") {
    phoneError.textContent = "Please enter your mobile number.";
    return false;
  }

  if (!phonePattern.test(phone)) {
    phoneError.textContent =
      "Enter a valid 10-digit Indian mobile number starting with 6 to 9.";
    return false;
  }

  phoneError.textContent = "";
  return true;
}

// Validate city area
function validateCityArea() {
  if (cityAreaInput.value.trim() === "") {
    cityAreaError.textContent = "Please enter your city area.";
    return false;
  }

  cityAreaError.textContent = "";
  return true;
}

// Validate preferred visit date
function validateVisitDate() {
  if (visitDateInput.value === "") {
    visitDateError.textContent = "Please select your preferred visit date.";
    return false;
  }

  visitDateError.textContent = "";
  return true;
}

// Validate fields when the user corrects their input
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
phoneInput.addEventListener("input", validatePhone);
cityAreaInput.addEventListener("input", validateCityArea);
visitDateInput.addEventListener("change", validateVisitDate);

// Handle form submission
enquiryForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isCityAreaValid = validateCityArea();
  const isVisitDateValid = validateVisitDate();

  const isFormValid =
    isNameValid &&
    isEmailValid &&
    isPhoneValid &&
    isCityAreaValid &&
    isVisitDateValid;

  if (isFormValid) {
    successMessage.textContent = "Enquiry submitted successfully!";

    enquiryForm.reset();
  } else {
    successMessage.textContent = "";
  }
});

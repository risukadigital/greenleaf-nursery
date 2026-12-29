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

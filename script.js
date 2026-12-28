// Plant data array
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

// Function to create plant cards dynamically
function displayPlants() {
  const container = document.getElementById("plant-container");

  plants.forEach(function (plant) {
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
}

// Display plants when the page loads
displayPlants();

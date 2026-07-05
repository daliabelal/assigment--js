// list of recipes
var recipes = [
  {
    name: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    image: "../images/photo-1546793665-c74683f339c1.jpg", 
    rating: "4.4 (198 reviews)",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    prepTime: "15 min",
    cookTime: "0 min",
    servings: "2 people",
    ingredients: ["4 large onions, thinly sliced", "4 tablespoons butter", "1 liter beef broth", "1/2 cup white wine"],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using."
    ],
    nutrition: { calories: "320 kcal", protein: "12g", carbs: "18g", fat: "22g", fiber: "3g", sodium: "680mg" },
    tips: ["Use cold, crisp lettuce for best texture", "Make homemade croutons for better flavor", "Add grilled chicken for a complete meal", "Don't dress salad until ready to serve"]
  },
  {
    name: "French Onion Soup",
    description: "Rich beef broth with caramelized onions and melted cheese",
    image: "..//images/photo-1467003909585-2f8a72700288.jpg",  
    rating: "4.7 (267 reviews)",
    difficulty: "Medium",
    cuisine: "French",
    prepTime: "20 min",
    cookTime: "45 min",
    servings: "4 people",
    ingredients: ["4 large onions", "Butter", "Beef broth", "Gruyère cheese", "Baguette"],
    instructions: ["Caramelize onions slowly", "Add beef broth and simmer", "Top with bread and cheese", "Broil until melted"],
    nutrition: { calories: "410 kcal", protein: "18g", carbs: "32g", fat: "19g", fiber: "4g", sodium: "950mg" },
    tips: ["Patience is key for onion caramelization", "Use a high-quality cheese"]
  },
  {
    name: "Creamy Mushroom Pasta",
    description: "Tender pasta in a rich, velvety parmesan and wild mushroom sauce",
    image: "..//images/photo-1546069901-ba9599a7e63c.jpg",
    rating: "4.6 (154 reviews)",
    difficulty: "Easy",
    cuisine: "Italian",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    ingredients: ["Fettuccine pasta", "Mushrooms", "Heavy cream", "Parmesan cheese", "Garlic"],
    instructions: ["Boil pasta", "Sauté mushrooms and garlic", "Add cream and cheese to create sauce", "Mix pasta into the sauce"],
    nutrition: { calories: "650 kcal", protein: "15g", carbs: "75g", fat: "28g", fiber: "5g", sodium: "540mg" },
    tips: ["Save some pasta water to thin out the sauce if needed", "Fresh mushrooms give better results"]
  },
  {
    name: "Tomato Basil Soup",
    description: "Creamy roasted tomatoes blended with fresh basil and garlic",
    image: "../images/photo-1546793665-c74683f339c1.jpg",
    rating: "4.5 (210 reviews)",
    difficulty: "Easy",
    cuisine: "American",
    prepTime: "15 min",
    cookTime: "30 min",
    servings: "3 people",
    ingredients: ["Ripe tomatoes", "Fresh basil", "Garlic", "Vegetable broth", "Cream"],
    instructions: ["Roast tomatoes and garlic", "Blend with vegetable broth and basil", "Simmer and stir in cream"],
    nutrition: { calories: "240 kcal", protein: "4g", carbs: "22g", fat: "14g", fiber: "3g", sodium: "480mg" },
    tips: ["Serve with grilled cheese sandwiches", "Roasting the tomatoes enhances sweetness"]
  },
  {
    name: "Classic Beef Burger",
    description: "Juicy beef patty with cheddar cheese, lettuce, and special sauce",
    image: "..//images/photo-1565557623262-b51c2513a641.jpg",
    rating: "4.9 (340 reviews)",
    difficulty: "Medium",
    cuisine: "American",
    prepTime: "20 min",
    cookTime: "12 min",
    servings: "4 people",
    ingredients: ["Ground beef", "Burger buns", "Cheddar cheese", "Lettuce & Tomato"],
    instructions: ["Shape patties and grill", "Toast the buns", "Assemble burger with toppings and sauce"],
    nutrition: { calories: "580 kcal", protein: "34g", carbs: "40g", fat: "30g", fiber: "2g", sodium: "820mg" },
    tips: ["Don't press the patties while cooking", "Let the meat rest 2 minutes after grilling"]
  }
];

var currentIndex = 0;
var activeTab = "ingredients";

var dishImg = document.getElementById("dish-img");
var dishRating = document.getElementById("dish-rating");
var dishName = document.getElementById("dish-name");
var dishDesc = document.getElementById("dish-desc");
var prepTime = document.getElementById("prep-time");
var cookTime = document.getElementById("cook-time");
var servings = document.getElementById("servings");
var tagDifficulty = document.getElementById("tag-difficulty");
var tagCuisine = document.getElementById("tag-cuisine");

var dynamicTabContent = document.getElementById("dynamic-tab-content");
var tryAnotherBtn = document.getElementById("try-another-btn");
var tabLinks = document.querySelectorAll(".tab-link");

function renderTabContent() {
  var recipe = recipes[currentIndex];
  dynamicTabContent.innerHTML = ""; 

  if (activeTab === "ingredients") {
    recipe.ingredients.forEach(function(item, index) {
      dynamicTabContent.innerHTML += `
        <div class="list-item-container">
          <span class="step-number" style="background-color: #ffa500;">${index + 1}</span>
          <span class="list-text">${item}</span>
        </div>`;
    });
  } 
  else if (activeTab === "instructions") {
    recipe.instructions.forEach(function(item, index) {
      dynamicTabContent.innerHTML += `
        <div class="list-item-container">
          <span class="step-number">${index + 1}</span>
          <span class="list-text">${item}</span>
        </div>`;
    });
  } 
  else if (activeTab === "nutrition") {
    var nut = recipe.nutrition;
    dynamicTabContent.innerHTML = `
      <div class="nutrition-grid">
        <div class="nutri-card"><div class="nutri-info">🔥 Calories</div><div class="nutri-value">${nut.calories}</div></div>
        <div class="nutri-card"><div class="nutri-info">💪 Protein</div><div class="nutri-value">${nut.protein}</div></div>
        <div class="nutri-card"><div class="nutri-info">🍞 Carbs</div><div class="nutri-value">${nut.carbs}</div></div>
        <div class="nutri-card"><div class="nutri-info">💧 Fat</div><div class="nutri-value">${nut.fat}</div></div>
        <div class="nutri-card"><div class="nutri-info">🌱 Fiber</div><div class="nutri-value">${nut.fiber}</div></div>
        <div class="nutri-card"><div class="nutri-info">🧂 Sodium</div><div class="nutri-value">${nut.sodium}</div></div>
      </div>`;
  } 
  else if (activeTab === "tips") {
    recipe.tips.forEach(function(item) {
      dynamicTabContent.innerHTML += `
        <div class="tip-box">
          <span>🔸</span>
          <span class="list-text">${item}</span>
        </div>`;
    });
  }
}
// *******************************************update***********************
function updateRecipeCard() {
  var currentRecipe = recipes[currentIndex];
// ************************علشان الصور مش راضيه تظهر وفي جزء مساعده من ال ai علشان دا اول بروجيكت كامل ب js***********************
  dishImg.src = currentRecipe.image; 
  dishImg.alt = currentRecipe.name;
  // ***************************************************************************
  dishName.textContent = currentRecipe.name;
  dishDesc.textContent = currentRecipe.description;
  dishRating.textContent = currentRecipe.rating;
  
  prepTime.textContent = currentRecipe.prepTime;
  cookTime.textContent = currentRecipe.cookTime;
  servings.textContent = currentRecipe.servings;
  
  tagDifficulty.textContent = currentRecipe.difficulty;
  tagCuisine.textContent = currentRecipe.cuisine;

  renderTabContent();
}

tryAnotherBtn.onclick = function() {
  currentIndex = (currentIndex + 1) % recipes.length;
  updateRecipeCard(); 

tabLinks.forEach(function(button) {
  button.onclick = function() {
    tabLinks.forEach(function(btn) { 
      btn.classList.remove("active"); 
    });
    button.classList.add("active");

    activeTab = button.getAttribute("data-tab");
    renderTabContent();
  };
});
}

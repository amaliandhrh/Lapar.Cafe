/* =========================================
   #LAPAR CAFE - CALORIE CHECKER
   Estimated calories per serving
========================================= */


/* =========================================
   MENU DATA
========================================= */

const menuGroups = [

    /* =====================================
       LOCAL FAVOURITES
    ===================================== */

    {
        category: "local",
        subcategory: "Featured Local",
        items: [
            ["Nasi putih tomyam Ayam", 650],
            ["Nasi putih chicken buttermilk", 720],
            ["Nasi putih phat phet Ayam", 680],
            ["Nasi putih sup Ayam", 580]
        ]
    },

    {
        category: "local",
        subcategory: "Nasi Putih",
        items: [
            ["Nasi putih salted egg", 680],
            ["Nasi putih masak lemak Ayam", 650],
            ["Nasi putih masak lemak Daging", 780],
            ["Nasi putih sup daging", 620],
            ["Nasi putih tomyam Daging", 700],
            ["Nasi putih tomyam Campur", 750]
        ]
    },

    {
        category: "local",
        subcategory: "Mi & Kuehtiaw",
        items: [
            ["Mi goreng ayam", 650],
            ["Mi goreng Daging", 720],
            ["Mi goreng Seafood", 680],
            ["Kuehtiaw goreng ayam", 630],
            ["Kuehtiaw goreng daging", 700],
            ["Kuehtiaw goreng Seafood", 670]
        ]
    },


    /* =====================================
       WESTERN
    ===================================== */

    {
        category: "western",
        subcategory: "Featured Western",
        items: [
            ["Pasta tomyam", 650],
            ["Crispy chicken chop (Tight)", 850],
            ["Chicken grill", 650],
            ["Meatball & Fries", 600]
        ]
    },

    {
        category: "western",
        subcategory: "Western",
        items: [
            ["Chicken chop Breadcrumb (Breast)", 750],
            ["Chicken chop Breadcrumb (Tight)", 850],
            ["Crispy chicken chop (Breast)", 780],
            ["Fish & chip", 800],
            ["Lamb grill", 750],
            ["Chicken wrap", 550],
            ["Fun Fries", 450],
            ["Chicken Korea", 750],
            ["Nachos", 500],
            ["Mushroom soup & garlic bread", 350],
            ["Fried chicken cheese burger", 750],
            ["Chicken popcorn", 550],
            ["Mantou chicken buttermilk", 700],
            ["Chicken salad", 350]
        ]
    },

    {
        category: "western",
        subcategory: "Pasta",
        items: [
            ["Pasta bolognese", 650],
            ["Pasta aglio e olio", 550],
            ["Pasta buttermilk", 700]
        ]
    },

    {
        category: "western",
        subcategory: "Samyang Ramen",
        items: [
            ["Samyang Ramen chicken chop", 950],
            ["Samyang Ramen chicken grill", 850],
            ["Samyang Ramen meatball", 750],
            ["Samyang Ramen Lamb grill", 1000]
        ]
    },


    /* =====================================
       BEVERAGES
    ===================================== */

    {
        category: "beverages",
        subcategory: "Featured Beverages",
        items: [
            ["Bluemix sparkling", 120],
            ["Hazelnut", 220],
            ["Latte", 160],
            ["Strawberry Milk", 250]
        ]
    },

    {
        category: "beverages",
        subcategory: "All Time Fav",
        items: [
            ["Mineral water", 0],
            ["Teh O ais", 80],
            ["Teh ais", 150],
            ["Green tea", 100],
            ["Sirap", 100],
            ["Oren sunquick", 120],
            ["Ice lemon tea", 100],
            ["Keladi ais", 180],
            ["Jagung ais", 200]
        ]
    },

    {
        category: "beverages",
        subcategory: "Milky",
        items: [
            ["Caramel", 250],
            ["Butterscotch", 260],
            ["Coconut", 220],
            ["Matcha", 280],
            ["Chocolate", 300],
            ["Honey vanilla", 280],
            ["Banana chocolate", 350],
            ["Strawberry chocolate", 330],
            ["Vanilla chocolate", 320]
        ]
    },

    {
        category: "beverages",
        subcategory: "Coffee",
        items: [
            ["Americano", 15],
            ["Butterscotch latte", 220],
            ["Vanilla latte", 210],
            ["Caramel latte", 230],
            ["Hazelnut latte", 220],
            ["Matcha latte", 250],
            ["Strawberry latte", 260],
            ["Banana latte", 280],
            ["Coconut latte", 250]
        ]
    },

    {
        category: "beverages",
        subcategory: "Sparkling",
        items: [
            ["Sweet white lemon", 120],
            ["Thai sweet pink", 150],
            ["Honey lemon", 130],
            ["Pineapple", 130],
            ["Peach", 120],
            ["Mango", 150],
            ["Honeydew", 140],
            ["Rebina sparkling", 150],
            ["Solero sparkling", 180]
        ]
    },

    {
        category: "beverages",
        subcategory: "Frappe",
        items: [
            ["Solero lime milk", 280],
            ["Vanilla milk", 300],
            ["Mango milk", 320],
            ["Double chocolate", 420],
            ["Matcha mango", 380],
            ["Yougurt Strawberry", 350],
            ["Yougurt banana", 370],
            ["Yougurt mango", 360],
            ["Yougurt pineapple", 350]
        ]
    }

];


/* CONVERT MENU DATA INTO ONE ARRAY */

let calorieMenu = [];
let itemCounter = 1;

menuGroups.forEach(group => {

    group.items.forEach(item => {

        calorieMenu.push({
            id: itemCounter++,
            name: item[0],
            category: group.category,
            subcategory: group.subcategory,
            calories: item[1],
            description: `${group.subcategory} • Estimated per serving`
        });

    });

});


/* =========================================
   STATE
========================================= */

let selectedItems = [];
let activeCategory = "all";


/* =========================================
   ELEMENTS
========================================= */

const menuGrid = document.getElementById("calorie-menu-grid");
const searchInput = document.getElementById("calorie-search");
const filterButtons = document.querySelectorAll(".calorie-filter");
const emptyMessage = document.getElementById("calorie-empty");

const selectedList = document.getElementById("calorie-selected-list");

const totalCaloriesDisplay = document.getElementById("total-calories");
const totalItemsDisplay = document.getElementById("total-items");
const differentItemsDisplay = document.getElementById("different-items");

const resetButton = document.getElementById("calorie-reset");
const resetBottomButton = document.getElementById("calorie-reset-bottom");


/* =========================================
   CATEGORY LABELS
========================================= */

const categoryNames = {
    local: "LOCAL FAVOURITES",
    western: "WESTERN",
    beverages: "BEVERAGES"
};


/* =========================================
   DISPLAY MENU
========================================= */

function displayMenu() {

    menuGrid.innerHTML = "";

    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredMenu = calorieMenu.filter(item => {

        const matchesCategory =
            activeCategory === "all" ||
            item.category === activeCategory;

        const matchesSearch =
            item.name.toLowerCase().includes(searchTerm) ||
            item.subcategory.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;

    });


    filteredMenu.forEach(item => {

        const card = document.createElement("article");
        card.className = "calorie-menu-card";

        const top = document.createElement("div");
        top.className = "calorie-menu-top";

        const category = document.createElement("span");
        category.className = "calorie-category-label";
        category.textContent = categoryNames[item.category];

        top.appendChild(category);


        const subcategory = document.createElement("small");
        subcategory.className = "calorie-subcategory-label";
        subcategory.textContent = item.subcategory;


        const name = document.createElement("h3");
        name.textContent = item.name;


        const description = document.createElement("p");
        description.textContent = item.description;


        const bottom = document.createElement("div");
        bottom.className = "calorie-menu-bottom";


        const calorieValue = document.createElement("div");
        calorieValue.className = "calorie-value";

        const calorieNumber = document.createElement("strong");
        calorieNumber.textContent = item.calories;

        const calorieUnit = document.createElement("span");
        calorieUnit.textContent = " kcal / serving";

        calorieValue.appendChild(calorieNumber);
        calorieValue.appendChild(calorieUnit);


        const addButton = document.createElement("button");
        addButton.className = "calorie-add-btn";
        addButton.textContent = "+ ADD";

        addButton.addEventListener("click", () => {

            addItem(item.id);

            addButton.textContent = "✓ ADDED";
            addButton.classList.add("added");

            setTimeout(() => {
                addButton.textContent = "+ ADD";
                addButton.classList.remove("added");
            }, 700);

        });


        bottom.appendChild(calorieValue);
        bottom.appendChild(addButton);

        card.appendChild(top);
        card.appendChild(subcategory);
        card.appendChild(name);
        card.appendChild(description);
        card.appendChild(bottom);

        menuGrid.appendChild(card);

    });


    emptyMessage.hidden = filteredMenu.length !== 0;

}


/* =========================================
   ADD ITEM
========================================= */

function addItem(itemId) {

    const item = calorieMenu.find(
        menuItem => menuItem.id === itemId
    );

    if (!item) return;

    const existingItem = selectedItems.find(
        selected => selected.id === itemId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        selectedItems.push({
            ...item,
            quantity: 1
        });

    }

    updateSummary();

}


/* =========================================
   CHANGE QUANTITY
========================================= */

function changeQuantity(itemId, amount) {

    const item = selectedItems.find(
        selected => selected.id === itemId
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        selectedItems = selectedItems.filter(
            selected => selected.id !== itemId
        );

    }

    updateSummary();

}


/* =========================================
   REMOVE ITEM
========================================= */

function removeItem(itemId) {

    selectedItems = selectedItems.filter(
        item => item.id !== itemId
    );

    updateSummary();

}


/* =========================================
   UPDATE SUMMARY
========================================= */

function updateSummary() {

    selectedList.innerHTML = "";

    const totalCalories = selectedItems.reduce(
        (total, item) => total + (item.calories * item.quantity),
        0
    );

    const totalItems = selectedItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const differentItems = selectedItems.length;


    /* EMPTY STATE */

    if (selectedItems.length === 0) {

        const emptyState = document.createElement("div");
        emptyState.className = "calorie-empty-selection";

        const icon = document.createElement("div");
        icon.className = "empty-selection-icon";
        icon.textContent = "♡";

        const heading = document.createElement("h3");
        heading.textContent = "Your meal is waiting!";

        const message = document.createElement("p");
        message.textContent = "Add food or drinks above to start calculating.";

        emptyState.appendChild(icon);
        emptyState.appendChild(heading);
        emptyState.appendChild(message);

        selectedList.appendChild(emptyState);

    }


    /* SELECTED ITEMS */

    selectedItems.forEach(item => {

        const selectedCard = document.createElement("div");
        selectedCard.className = "calorie-selected-item";


        const info = document.createElement("div");
        info.className = "selected-item-info";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const description = document.createElement("p");
        description.textContent = `${item.calories} kcal per serving`;

        const calories = document.createElement("span");
        calories.className = "selected-item-calories";
        calories.textContent =
            `${item.calories * item.quantity} kcal total`;

        info.appendChild(name);
        info.appendChild(description);
        info.appendChild(calories);


        /* QUANTITY CONTROLS */

        const controls = document.createElement("div");
        controls.className = "selected-item-controls";


        const minusButton = document.createElement("button");
        minusButton.className = "quantity-btn";
        minusButton.textContent = "−";
        minusButton.setAttribute("aria-label", `Decrease ${item.name}`);

        minusButton.addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });


        const quantity = document.createElement("span");
        quantity.className = "quantity-number";
        quantity.textContent = item.quantity;


        const plusButton = document.createElement("button");
        plusButton.className = "quantity-btn";
        plusButton.textContent = "+";
        plusButton.setAttribute("aria-label", `Increase ${item.name}`);

        plusButton.addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });


        const removeButton = document.createElement("button");
        removeButton.className = "remove-calorie-item";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", () => {
            removeItem(item.id);
        });


        controls.appendChild(minusButton);
        controls.appendChild(quantity);
        controls.appendChild(plusButton);
        controls.appendChild(removeButton);

        selectedCard.appendChild(info);
        selectedCard.appendChild(controls);

        selectedList.appendChild(selectedCard);

    });


    /* UPDATE TOTALS */

    totalCaloriesDisplay.textContent =
        totalCalories.toLocaleString("en-MY");

    totalItemsDisplay.textContent = totalItems;

    differentItemsDisplay.textContent = differentItems;

}


/* =========================================
   CATEGORY FILTER
========================================= */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(filter => {
            filter.classList.remove("active");
        });

        button.classList.add("active");

        activeCategory = button.dataset.category;

        displayMenu();

    });

});


/* =========================================
   SEARCH
========================================= */

searchInput.addEventListener("input", displayMenu);


/* =========================================
   RESET CALCULATOR
========================================= */

function resetCalculator() {

    selectedItems = [];

    updateSummary();

}

resetButton.addEventListener("click", resetCalculator);

resetBottomButton.addEventListener("click", resetCalculator);


/* =========================================
   INITIAL DISPLAY
========================================= */

displayMenu();

updateSummary();
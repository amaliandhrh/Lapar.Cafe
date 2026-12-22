document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       #LAPAR CAFE - PERFECT PAIRING
       5 FOOD + 5 DRINK
       10% COMBO DISCOUNT
    ========================================= */


    /* =========================================
       IMAGE COLLECTION
    ========================================= */

    const foodImages = {
        pasta: "images/pt.jpg",

        chickenchop: "images/cico.jpg",

        chickengrill: "images/cigr.jpg",

        meatballfries: "images/ff.jpg",

        burger: "images/bg.jpg"
    };

    const drinkImages = {
        coffee: "images/lt.jpg",

        sparkling: "images/bs.jpg",

        chocolate: "images/hn.jpg",

        frappestrawberry: "images/sm.jpg",

        frappemango: "images/fm.jpg"
    };


    /* =========================================
       FOOD SELECTION - ONLY 5 ITEMS
    ========================================= */

    const foodItems = [

        {
            id: "crispy-chicken-chop-tight",
            name: "Crispy Chicken Chop",
            price: 14.90,
            description: "A crispy golden chicken chop served with delicious sides.",
            image: foodImages.chickenchop
        },

        {
            id: "chicken-grill",
            name: "Chicken Grill",
            price: 14.90,
            description: "A satisfying grilled chicken meal for your cravings.",
            image: foodImages.chickengrill
        },

        {
            id: "pasta-tomyam",
            name: "Pasta Tomyam",
            price: 14.90,
            description: "A flavourful pasta with a delicious tomyam twist.",
            image: foodImages.pasta
        },

        {
            id: "meatball-fries",
            name: "Meatball & Fries",
            price: 12.90,
            description: "Juicy meatballs paired with crispy golden fries.",
            image: foodImages.meatballfries
        },

        {
            id: "fried-chicken-cheese-burger",
            name: "Fried Chicken Cheese Burger",
            price: 14.90,
            description: "A crispy chicken burger topped with rich melted cheese.",
            image: foodImages.burger
        }

    ];


    /* =========================================
       DRINK SELECTION - ONLY 5 ITEMS
    ========================================= */

    const drinkItems = [

        {
            id: "bluemix-sparkling",
            name: "Bluemix Sparkling",
            price: 7.90,
            description: "A refreshing sparkling drink for a bubbly treat.",
            image: drinkImages.sparkling
        },

        {
            id: "hazelnut-drink",
            name: "Hazelnut",
            price: 8.90,
            description: "A smooth and nutty drink with hazelnut flavour.",
            image: drinkImages.chocolate
        },

        {
            id: "latte",
            name: "Latte",
            price: 10.00,
            description: "A comforting coffee drink with creamy milk.",
            image: drinkImages.coffee
        },

        {
            id: "strawberry-milk",
            name: "Strawberry Milk",
            price: 13.90,
            description: "A sweet and creamy strawberry-flavoured drink.",
            image: drinkImages.frappestrawberry
        },

        {
            id: "mango-sparkling",
            name: "Mango Sparkling",
            price: 7.90,
            description: "A fruity mango sparkling drink with a refreshing taste.",
            image: drinkImages.frappemango
        }

    ];


    /* =========================================
       SETTINGS
    ========================================= */

    const COMBO_DISCOUNT = 0.10;


    /* =========================================
       ELEMENTS
    ========================================= */

    let foodIndex = 0;
    let drinkIndex = 0;

    let selectedFood = null;
    let selectedDrink = null;

    let addedToCart = false;

    const foodDisplay = document.getElementById("food-display");
    const drinkDisplay = document.getElementById("drink-display");

    const foodImage = document.getElementById("food-image");
    const foodName = document.getElementById("food-name");
    const foodDescription = document.getElementById("food-description");
    const foodPrice = document.getElementById("food-price");

    const drinkImage = document.getElementById("drink-image");
    const drinkName = document.getElementById("drink-name");
    const drinkDescription = document.getElementById("drink-description");
    const drinkPrice = document.getElementById("drink-price");

    const selectFoodBtn = document.getElementById("select-food");
    const selectDrinkBtn = document.getElementById("select-drink");

    const foodStatus = document.getElementById("food-status");
    const drinkStatus = document.getElementById("drink-status");

    const addPairingBtn = document.getElementById("add-pairing-cart");
    const pairingMessage = document.getElementById("pairing-message");


    /* =========================================
       PRICE HELPERS
    ========================================= */

    function formatPrice(price) {
        return "RM" + price.toFixed(2);
    }


    function calculateCombo() {

        if (!selectedFood || !selectedDrink) {
            return {
                original: 0,
                discount: 0,
                finalPrice: 0
            };
        }

        const original =
            selectedFood.price + selectedDrink.price;

        const discount =
            Math.round(original * COMBO_DISCOUNT * 100) / 100;

        const finalPrice =
            Math.round((original - discount) * 100) / 100;

        return {
            original: original,
            discount: discount,
            finalPrice: finalPrice
        };

    }


    /* =========================================
       CART HELPER
    ========================================= */

    function getCart() {

        try {

            const savedCart = JSON.parse(
                localStorage.getItem("laparCart")
            );

            return Array.isArray(savedCart) ? savedCart : [];

        } catch (error) {

            return [];

        }

    }


    /* =========================================
       UPDATE PREVIEW
    ========================================= */

    function updatePreview() {

        const previewFoodImage =
            document.getElementById("preview-food-image");

        const previewFoodEmpty =
            document.getElementById("preview-food-empty");

        const previewFoodName =
            document.getElementById("preview-food-name");

        const previewFoodPrice =
            document.getElementById("preview-food-price");


        const previewDrinkImage =
            document.getElementById("preview-drink-image");

        const previewDrinkEmpty =
            document.getElementById("preview-drink-empty");

        const previewDrinkName =
            document.getElementById("preview-drink-name");

        const previewDrinkPrice =
            document.getElementById("preview-drink-price");


        /* FOOD PREVIEW */

        if (selectedFood) {

            previewFoodImage.src = selectedFood.image;
            previewFoodImage.classList.add("visible");

            previewFoodEmpty.classList.add("hidden");

            previewFoodName.textContent = selectedFood.name;

            previewFoodPrice.textContent =
                formatPrice(selectedFood.price);

        } else {

            previewFoodImage.classList.remove("visible");
            previewFoodImage.removeAttribute("src");

            previewFoodEmpty.classList.remove("hidden");

            previewFoodName.textContent = "Choose your food";
            previewFoodPrice.textContent = "—";

        }


        /* DRINK PREVIEW */

        if (selectedDrink) {

            previewDrinkImage.src = selectedDrink.image;
            previewDrinkImage.classList.add("visible");

            previewDrinkEmpty.classList.add("hidden");

            previewDrinkName.textContent = selectedDrink.name;

            previewDrinkPrice.textContent =
                formatPrice(selectedDrink.price);

        } else {

            previewDrinkImage.classList.remove("visible");
            previewDrinkImage.removeAttribute("src");

            previewDrinkEmpty.classList.remove("hidden");

            previewDrinkName.textContent = "Choose your drink";
            previewDrinkPrice.textContent = "—";

        }


        /* COMBO PRICE */

        const combo = calculateCombo();

        const originalTotal =
            document.getElementById("original-total");

        const discountTotal =
            document.getElementById("discount-total");

        const pairingTotal =
            document.getElementById("pairing-total");

        const savingsMessage =
            document.getElementById("savings-message");


        originalTotal.textContent =
            formatPrice(combo.original);

        discountTotal.textContent =
            "−" + formatPrice(combo.discount);

        pairingTotal.textContent =
            formatPrice(combo.finalPrice);


        /* PRICE ANIMATION */

        pairingTotal.classList.remove("price-updated");

        void pairingTotal.offsetWidth;

        if (selectedFood && selectedDrink) {
            pairingTotal.classList.add("price-updated");
        }


        /* SAVINGS MESSAGE */

        if (selectedFood && selectedDrink) {

            savingsMessage.textContent =
                "✦ Congratulations! You save " +
                formatPrice(combo.discount) +
                " with your Perfect Pairing combo!";

            savingsMessage.classList.add("has-savings");

        } else {

            savingsMessage.textContent =
                "Choose your food and drink to unlock your 10% savings!";

            savingsMessage.classList.remove("has-savings");

        }


        /* ADD TO CART BUTTON */

        if (selectedFood && selectedDrink) {

            addPairingBtn.disabled = false;

            if (!addedToCart) {

                addPairingBtn.innerHTML =
                    'Add Combo to Cart <span>↗</span>';

            }

        } else {

            addPairingBtn.disabled = true;

            addPairingBtn.innerHTML =
                'Select Food & Drink First <span>↗</span>';

        }

    }


    /* =========================================
       FOOD CAROUSEL
    ========================================= */

    function showFood(index) {

        foodIndex =
            (index + foodItems.length) % foodItems.length;

        const food = foodItems[foodIndex];

        foodDisplay.classList.add("changing");

        setTimeout(function () {

            foodImage.src = food.image;
            foodImage.alt = food.name;

            foodName.textContent = food.name;

            foodDescription.textContent =
                food.description;

            foodPrice.textContent =
                formatPrice(food.price);

            foodDisplay.classList.remove("changing");

        }, 150);


        document.getElementById("food-counter").textContent =
            String(foodIndex + 1).padStart(2, "0") +
            " / " +
            String(foodItems.length).padStart(2, "0");


        updateDots("food-dots", foodItems, foodIndex, showFood);

        updateFoodButton();

    }


    function updateFoodButton() {

        const currentFood = foodItems[foodIndex];

        if (selectedFood && selectedFood.id === currentFood.id) {

            selectFoodBtn.textContent = "✓ Food Selected";
            selectFoodBtn.classList.add("selected");

        } else {

            selectFoodBtn.textContent = "Select This Food";
            selectFoodBtn.classList.remove("selected");

        }

    }


    document.getElementById("food-prev").addEventListener(
        "click",
        function () {
            showFood(foodIndex - 1);
        }
    );


    document.getElementById("food-next").addEventListener(
        "click",
        function () {
            showFood(foodIndex + 1);
        }
    );


    selectFoodBtn.addEventListener("click", function () {

        selectedFood = foodItems[foodIndex];

        foodStatus.textContent =
            "✓ Selected: " + selectedFood.name;

        addedToCart = false;

        pairingMessage.textContent = "";

        updateFoodButton();
        updateDrinkButton();
        updatePreview();

    });


    /* =========================================
       DRINK CAROUSEL
    ========================================= */

    function showDrink(index) {

        drinkIndex =
            (index + drinkItems.length) % drinkItems.length;

        const drink = drinkItems[drinkIndex];

        drinkDisplay.classList.add("changing");

        setTimeout(function () {

            drinkImage.src = drink.image;
            drinkImage.alt = drink.name;

            drinkName.textContent = drink.name;

            drinkDescription.textContent =
                drink.description;

            drinkPrice.textContent =
                formatPrice(drink.price);

            drinkDisplay.classList.remove("changing");

        }, 150);


        document.getElementById("drink-counter").textContent =
            String(drinkIndex + 1).padStart(2, "0") +
            " / " +
            String(drinkItems.length).padStart(2, "0");


        updateDots("drink-dots", drinkItems, drinkIndex, showDrink);

        updateDrinkButton();

    }


    function updateDrinkButton() {

        const currentDrink = drinkItems[drinkIndex];

        if (selectedDrink && selectedDrink.id === currentDrink.id) {

            selectDrinkBtn.textContent = "✓ Drink Selected";
            selectDrinkBtn.classList.add("selected");

        } else {

            selectDrinkBtn.textContent = "Select This Drink";
            selectDrinkBtn.classList.remove("selected");

        }

    }


    document.getElementById("drink-prev").addEventListener(
        "click",
        function () {
            showDrink(drinkIndex - 1);
        }
    );


    document.getElementById("drink-next").addEventListener(
        "click",
        function () {
            showDrink(drinkIndex + 1);
        }
    );


    selectDrinkBtn.addEventListener("click", function () {

        selectedDrink = drinkItems[drinkIndex];

        drinkStatus.textContent =
            "✓ Selected: " + selectedDrink.name;

        addedToCart = false;

        pairingMessage.textContent = "";

        updateDrinkButton();
        updateFoodButton();
        updatePreview();

    });


    /* =========================================
       CAROUSEL DOTS
    ========================================= */

    function updateDots(containerId, items, activeIndex, callback) {

        const container =
            document.getElementById(containerId);

        container.innerHTML = "";

        items.forEach(function (item, index) {

            const dot = document.createElement("button");

            dot.type = "button";

            dot.className =
                index === activeIndex
                    ? "carousel-dot active"
                    : "carousel-dot";

            dot.setAttribute(
                "aria-label",
                "Show " + item.name
            );

            dot.addEventListener("click", function () {
                callback(index);
            });

            container.appendChild(dot);

        });

    }


    /* =========================================
       SURPRISE ME
    ========================================= */

    document.getElementById("surprise-pairing")
        .addEventListener("click", function () {

            foodIndex = Math.floor(
                Math.random() * foodItems.length
            );

            drinkIndex = Math.floor(
                Math.random() * drinkItems.length
            );

            selectedFood = foodItems[foodIndex];
            selectedDrink = drinkItems[drinkIndex];

            foodStatus.textContent =
                "✦ Surprise choice: " + selectedFood.name;

            drinkStatus.textContent =
                "✦ Surprise choice: " + selectedDrink.name;

            addedToCart = false;

            pairingMessage.textContent = "";

            showFood(foodIndex);
            showDrink(drinkIndex);

            updatePreview();

        });


    /* =========================================
       RESET
    ========================================= */

    document.getElementById("reset-pairing")
        .addEventListener("click", function () {

            selectedFood = null;
            selectedDrink = null;

            foodIndex = 0;
            drinkIndex = 0;

            addedToCart = false;

            foodStatus.textContent =
                "No food selected yet.";

            drinkStatus.textContent =
                "No drink selected yet.";

            pairingMessage.textContent = "";

            showFood(0);
            showDrink(0);

            updatePreview();

        });


    /* =========================================
       ADD COMBO TO CART
    ========================================= */

    addPairingBtn.addEventListener("click", function () {

        if (addedToCart) {

            window.location.href = "cart.html";

            return;

        }


        if (!selectedFood || !selectedDrink) {
            return;
        }


        const cart = getCart();

        const combo = calculateCombo();

        const uniqueTime = Date.now();


        /* ONE COMBO ITEM IN CART */

        const comboItem = {

            id: "perfect-pairing-" + uniqueTime,

            name:
                "Perfect Pairing: " +
                selectedFood.name +
                " + " +
                selectedDrink.name,

            price: combo.finalPrice,

            originalPrice: combo.original,

            discount: combo.discount,

            quantity: 1,

            comboType: "Perfect Pairing",

            customDetails:
                "Food: " + selectedFood.name +
                " | Drink: " + selectedDrink.name +
                " | Original Price: " + formatPrice(combo.original) +
                " | 10% Combo Discount: -" + formatPrice(combo.discount)

        };


        cart.push(comboItem);


        try {

            localStorage.setItem(
                "laparCart",
                JSON.stringify(cart)
            );

            addedToCart = true;

            pairingMessage.textContent =
                "✓ Your Perfect Pairing combo has been added! " +
                "You saved " + formatPrice(combo.discount) + ".";

            addPairingBtn.innerHTML =
                'View Your Cart <span>↗</span>';

        } catch (error) {

            pairingMessage.textContent =
                "Unable to save your combo. Please check your browser storage.";

        }

    });


    /* =========================================
       INITIAL DISPLAY
    ========================================= */

    showFood(0);
    showDrink(0);

    updatePreview();

});
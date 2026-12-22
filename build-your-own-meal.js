
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // CART SETTINGS
    // =====================================

    const CART_KEY = "laparCart";


    // =====================================
    // MEAL DATA
    // =====================================

    const mealData = {

        local: {

            title: "Local Custom Meal",
            baseHeading: "Choose Your Rice",
            baseLabel: "Rice",
            sauceHeading: "Choose Your Masakan",
            sauceLabel: "Masakan",

            base: [
                { name: "White Rice", description: "Classic and comforting", price: 3.00 },
                { name: "Nasi Minyak", description: "Fragrant and flavourful", price: 4.00 }
            ],

            protein: [
                { name: "Chicken", description: "Tender and delicious", price: 4.00 },
                { name: "Beef", description: "Rich and savoury", price: 6.00 },
                { name: "Prawns", description: "Fresh seafood choice", price: 6.00 },
                { name: "Squid", description: "Tender seafood choice", price: 6.00 }
            ],

            sauce: [
                { name: "Masak Merah", description: "Rich tomato-based flavour", price: 2.00 },
                { name: "Masak Balado", description: "Spicy and flavourful", price: 2.00 },
                { name: "Masak Kicap", description: "Sweet and savoury", price: 2.00 },
                { name: "Tomyam", description: "Sour and spicy", price: 2.00 }
            ],

            side: [
                { name: "Air Asam", description: "Tangy and refreshing", price: 1.50 },
                { name: "Sambal Belacan", description: "Spicy local favourite", price: 1.50 },
                { name: "Budu", description: "Traditional local condiment", price: 1.50 },
                { name: "None", description: "No additional side", price: 0 }
            ]

        },


        western: {

            title: "Western Custom Meal",
            baseHeading: "Choose Your Pasta",
            baseLabel: "Pasta",
            sauceHeading: "Choose Your Sauce",
            sauceLabel: "Sauce",

            base: [
                { name: "Spaghetti", description: "A classic pasta choice", price: 5.00 },
                { name: "Macaroni", description: "Small and satisfying", price: 5.00 },
                { name: "Fettuccine", description: "Flat ribbon pasta", price: 5.00 },
                { name: "Fusilli", description: "Twisted pasta shape", price: 5.00 }
            ],

            protein: [
                { name: "Grilled Chicken", description: "Juicy and flavourful", price: 4.00 },
                { name: "Crispy Chicken", description: "Crunchy on the outside", price: 5.00 },
                { name: "Beef", description: "Rich and savoury", price: 6.00 },
                { name: "Seafood", description: "A delicious seafood mix", price: 6.00 }
            ],

            sauce: [
                { name: "Bolognese", description: "Classic rich tomato sauce", price: 4.00 },
                { name: "Tomyam", description: "Spicy and tangy flavour", price: 3.00 },
                { name: "Carbonara", description: "Creamy and comforting", price: 4.00 },
                { name: "Aglio Olio", description: "Garlic and olive oil", price: 3.00 }
            ],

            side: [
                { name: "Onion Rings", description: "Crispy golden bites", price: 3.00 },
                { name: "Coleslaw", description: "Fresh and creamy", price: 2.00 },
                { name: "Mashed Potato", description: "Soft and buttery", price: 3.00 },
                { name: "Mixed Salad", description: "Fresh garden vegetables", price: 3.00 }
            ]

        }

    };


    // =====================================
    // HTML ELEMENTS
    // =====================================

    const categoryButtons = document.querySelectorAll(".meal-category-btn");

    const baseHeading = document.getElementById("base-heading");
    const sauceHeading = document.getElementById("sauce-heading");

    const baseOptions = document.getElementById("base-options");
    const proteinOptions = document.getElementById("protein-options");
    const sauceOptions = document.getElementById("sauce-options");
    const sideOptions = document.getElementById("side-options");

    const summaryCategory = document.getElementById("summary-category");

    const summaryBaseLabel = document.getElementById("summary-base-label");
    const summaryBase = document.getElementById("summary-base");

    const summaryProtein = document.getElementById("summary-protein");

    const summarySauceLabel = document.getElementById("summary-sauce-label");
    const summarySauce = document.getElementById("summary-sauce");

    const summarySides = document.getElementById("summary-sides");

    const summaryRequestWrapper = document.getElementById("summary-request-wrapper");
    const summaryRequest = document.getElementById("summary-request");

    const mealTotal = document.getElementById("meal-total");
    const requestInput = document.getElementById("meal-request");

    const addButton = document.getElementById("add-custom-meal");
    const addedMessage = document.getElementById("meal-added-message");


    let currentCategory = "local";


    // =====================================
    // FORMAT PRICE
    // =====================================

    function formatPrice(price) {
        return "RM" + Number(price).toFixed(2);
    }


    // =====================================
    // CREATE CHOICE CARDS
    // =====================================

    function createChoiceCards(items, groupName, inputType) {

        return items.map(function (item, index) {

            const label = document.createElement("label");
            label.className = "meal-choice";

            const input = document.createElement("input");

            input.type = inputType;
            input.name = groupName;
            input.value = item.name;
            input.dataset.price = item.price;

            if (inputType === "radio" && index === 0) {
                input.checked = true;
            }

            const content = document.createElement("span");
            content.className = "choice-content";

            const name = document.createElement("strong");
            name.textContent = item.name;

            const description = document.createElement("small");
            description.textContent = item.description;

            const price = document.createElement("b");

            price.textContent = item.price === 0
                ? "Free"
                : "+ " + formatPrice(item.price);

            content.appendChild(name);
            content.appendChild(description);
            content.appendChild(price);

            label.appendChild(input);
            label.appendChild(content);

            return label;

        });

    }


    // =====================================
    // RENDER CATEGORY
    // =====================================

    function renderCategory(category) {

        const data = mealData[category];

        if (!data) return;

        currentCategory = category;

        baseHeading.textContent = data.baseHeading;
        sauceHeading.textContent = data.sauceHeading;

        summaryCategory.textContent =
            category === "local" ? "LOCAL MEAL" : "WESTERN MEAL";

        summaryBaseLabel.textContent = data.baseLabel;
        summarySauceLabel.textContent = data.sauceLabel;


        // UPDATE CATEGORY BUTTONS

        categoryButtons.forEach(function (button) {

            const active = button.dataset.category === category;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                active ? "true" : "false"
            );

        });


        // CLEAR OLD OPTIONS

        baseOptions.innerHTML = "";
        proteinOptions.innerHTML = "";
        sauceOptions.innerHTML = "";
        sideOptions.innerHTML = "";


        // RENDER NEW OPTIONS

        createChoiceCards(
            data.base,
            "meal-base",
            "radio"
        ).forEach(function (card) {
            baseOptions.appendChild(card);
        });


        createChoiceCards(
            data.protein,
            "meal-protein",
            "radio"
        ).forEach(function (card) {
            proteinOptions.appendChild(card);
        });


        createChoiceCards(
            data.sauce,
            "meal-sauce",
            "radio"
        ).forEach(function (card) {
            sauceOptions.appendChild(card);
        });


        createChoiceCards(
            data.side,
            "meal-side",
            "checkbox"
        ).forEach(function (card) {
            sideOptions.appendChild(card);
        });


        requestInput.value = "";

        addedMessage.hidden = true;
        addButton.textContent = "Add to Cart ↗";

        updateMealSummary();

    }


    // =====================================
    // GET SELECTED OPTION
    // =====================================

    function getSelectedOption(groupName) {

        return document.querySelector(
            'input[name="' + groupName + '"]:checked'
        );

    }


    // =====================================
    // UPDATE CHOICE DESIGN
    // =====================================

    function updateChoiceDesign() {

        document.querySelectorAll(".meal-choice").forEach(function (card) {

            const input = card.querySelector("input");

            card.classList.toggle("selected", input.checked);

        });

    }


    // =====================================
    // UPDATE MEAL SUMMARY
    // =====================================

    function updateMealSummary() {

        const selectedBase = getSelectedOption("meal-base");
        const selectedProtein = getSelectedOption("meal-protein");
        const selectedSauce = getSelectedOption("meal-sauce");

        const selectedSides = Array.from(
            sideOptions.querySelectorAll('input[name="meal-side"]:checked')
        );


        if (!selectedBase || !selectedProtein || !selectedSauce) {
            return null;
        }


        // NONE OPTION BEHAVIOUR

        const noneSide = sideOptions.querySelector(
            'input[name="meal-side"][value="None"]'
        );

        if (noneSide && noneSide.checked) {

            selectedSides.forEach(function (side) {

                if (side.value !== "None") {
                    side.checked = false;
                }

            });

        }


        const activeSides = Array.from(
            sideOptions.querySelectorAll('input[name="meal-side"]:checked')
        ).filter(function (side) {
            return side.value !== "None";
        });


        const basePrice = Number(selectedBase.dataset.price);
        const proteinPrice = Number(selectedProtein.dataset.price);
        const saucePrice = Number(selectedSauce.dataset.price);

        const sidesPrice = activeSides.reduce(function (total, side) {
            return total + Number(side.dataset.price);
        }, 0);


        const total = basePrice + proteinPrice + saucePrice + sidesPrice;


        // UPDATE SUMMARY

        summaryBase.textContent = selectedBase.value;
        summaryProtein.textContent = selectedProtein.value;
        summarySauce.textContent = selectedSauce.value;

        summarySides.textContent = activeSides.length
            ? activeSides.map(function (side) {
                return side.value;
            }).join(", ")
            : "None";


        const request = requestInput.value.trim();

        summaryRequestWrapper.hidden = !request;
        summaryRequest.textContent = request;


        mealTotal.textContent = formatPrice(total);

        updateChoiceDesign();


        return {

            category: currentCategory,
            base: selectedBase.value,
            protein: selectedProtein.value,
            sauce: selectedSauce.value,

            sides: activeSides.map(function (side) {
                return side.value;
            }),

            request: request,
            price: total

        };

    }


    // =====================================
    // CATEGORY BUTTON EVENTS
    // =====================================

    categoryButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            renderCategory(button.dataset.category);

        });

    });


    // =====================================
    // OPTION CHANGE EVENTS
    // =====================================

    document.addEventListener("change", function (event) {

        if (
            event.target.matches(
                'input[name="meal-base"], input[name="meal-protein"], input[name="meal-sauce"], input[name="meal-side"]'
            )
        ) {

            if (event.target.name === "meal-side") {

                const noneOption = sideOptions.querySelector(
                    'input[name="meal-side"][value="None"]'
                );

                if (event.target.value === "None" && event.target.checked) {

                    sideOptions.querySelectorAll(
                        'input[name="meal-side"]:not([value="None"])'
                    ).forEach(function (side) {
                        side.checked = false;
                    });

                } else if (
                    event.target.value !== "None" &&
                    event.target.checked &&
                    noneOption
                ) {

                    noneOption.checked = false;

                }

            }

            updateMealSummary();

        }

    });


    // =====================================
    // SPECIAL REQUEST
    // =====================================

    requestInput.addEventListener("input", function () {
        updateMealSummary();
    });


    // =====================================
    // ADD TO CART
    // =====================================

    addButton.addEventListener("click", function () {

        const meal = updateMealSummary();

        if (!meal) {
            alert("Please complete your meal selections.");
            return;
        }


        const cartItem = {

            id: "custom-" + Date.now(),

            name: meal.category === "local"
                ? "Local Custom Meal"
                : "Western Custom Meal",

            price: meal.price,
            quantity: 1,

            customDetails: {

                category: meal.category,
                base: meal.base,
                protein: meal.protein,
                sauce: meal.sauce,
                sides: meal.sides,
                request: meal.request

            }

        };


        try {

            let cart = JSON.parse(
                localStorage.getItem(CART_KEY)
            ) || [];

            if (!Array.isArray(cart)) {
                cart = [];
            }

            cart.push(cartItem);

            localStorage.setItem(
                CART_KEY,
                JSON.stringify(cart)
            );


            addedMessage.hidden = false;

            addedMessage.textContent =
                "Your custom meal has been added to your cart!";

            addButton.textContent = "Added to Cart ✓";


            setTimeout(function () {

                addButton.textContent = "Add to Cart ↗";

            }, 1800);


        } catch (error) {

            alert(
                "Unable to add your meal. Please check your browser storage and try again."
            );

        }

    });


    // =====================================
    // INITIAL DISPLAY
    // =====================================

    renderCategory("local");

});

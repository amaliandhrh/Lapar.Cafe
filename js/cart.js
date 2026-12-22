
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // GET CART DATA
    // =====================================

    const CART_KEY = "laparCart";
    const METHOD_KEY = "laparOrderMethod";

    let cart = [];

    try {
        cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

        if (!Array.isArray(cart)) {
            cart = [];
        }

        cart = cart.filter(function (item) {
            return item &&
                typeof item.id === "string" &&
                typeof item.name === "string" &&
                Number.isFinite(Number(item.price)) &&
                Number(item.price) > 0 &&
                Number.isInteger(Number(item.quantity)) &&
                Number(item.quantity) > 0;
        });

        cart = cart.map(function (item) {

            const details = item.customDetails;

            const validCustomDetails =
                details &&
                typeof details === "object" &&
                details.base &&
                details.protein &&
                details.sauce
                    ? {
                        base: details.base,
                        protein: details.protein,
                        sauce: details.sauce,
                        sides: Array.isArray(details.sides)
                            ? details.sides
                            : [],
                        request: details.request || ""
                    }
                    : null;

            return {
                id: item.id,
                name: item.name,
                price: Number(item.price),
                quantity: Number(item.quantity),
                customDetails: validCustomDetails
            };

        });

    } catch (error) {
        cart = [];
    }


    // =====================================
    // HTML ELEMENTS
    // =====================================

    const cartContainer = document.getElementById("cart-items-container");
    const emptyCart = document.getElementById("empty-cart");

    const itemCount = document.getElementById("summary-item-count");
    const subtotalDisplay = document.getElementById("summary-subtotal");
    const deliveryDisplay = document.getElementById("summary-delivery");
    const totalDisplay = document.getElementById("summary-total");

    const methodName = document.getElementById("cart-method-name");
    const methodIcon = document.getElementById("cart-method-icon");
    const deliveryNote = document.getElementById("delivery-note");

    const changeMethodButton = document.getElementById("change-method-btn");
    const methodOptions = document.getElementById("cart-method-options");
    const methodButtons = document.querySelectorAll(".method-option");

    const clearButton = document.getElementById("clear-cart-btn");
    const checkoutButton = document.getElementById("checkout-btn");

    const toast = document.getElementById("cart-toast");


    // =====================================
    // GET ORDER METHOD
    // =====================================

    function getOrderMethod() {

        try {
            const savedMethod = localStorage.getItem(METHOD_KEY);

            return savedMethod === "Self Pickup"
                ? "Self Pickup"
                : "Delivery";

        } catch (error) {
            return "Delivery";
        }

    }


    // =====================================
    // SAVE CART
    // =====================================

    function saveCart() {

        try {
            localStorage.setItem(CART_KEY, JSON.stringify(cart));
            return true;

        } catch (error) {
            showToast("Unable to save your cart.");
            return false;
        }

    }


    // =====================================
    // SAVE ORDER METHOD
    // =====================================

    function saveOrderMethod(method) {

        try {
            localStorage.setItem(METHOD_KEY, method);
            return true;

        } catch (error) {
            showToast("Unable to save your order method.");
            return false;
        }

    }


    // =====================================
    // UPDATE ORDER METHOD DISPLAY
    // =====================================

    function updateOrderMethod() {

        const method = getOrderMethod();

        if (method === "Self Pickup") {

            methodName.textContent = "Self Pickup";
            methodIcon.textContent = "🛍️";

            deliveryDisplay.textContent = "RM0.00";

            deliveryNote.textContent =
                "No delivery fee for self pickup.";

        } else {

            methodName.textContent = "Delivery";
            methodIcon.textContent = "🚗";

            deliveryDisplay.textContent = "RM5.00";

            deliveryNote.textContent =
                "A flat delivery fee of RM5.00 applies.";

        }


        methodButtons.forEach(function (button) {

            const isSelected = button.dataset.method === method;

            button.classList.toggle("active", isSelected);

            button.setAttribute(
                "aria-pressed",
                isSelected ? "true" : "false"
            );

        });

        return method;

    }


    // =====================================
    // OPEN / CLOSE METHOD OPTIONS
    // =====================================

    changeMethodButton.addEventListener("click", function () {

        const isOpen = !methodOptions.hidden;

        methodOptions.hidden = isOpen;

        changeMethodButton.setAttribute(
            "aria-expanded",
            isOpen ? "false" : "true"
        );

        changeMethodButton.textContent =
            isOpen ? "Change" : "Close";

    });


    // =====================================
    // SELECT DELIVERY / SELF PICKUP
    // =====================================

    methodButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedMethod = button.dataset.method;
            const currentMethod = getOrderMethod();

            if (selectedMethod === currentMethod) {

                methodOptions.hidden = true;

                changeMethodButton.textContent = "Change";

                changeMethodButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                showToast("This order method is already selected.");

                return;
            }


            if (saveOrderMethod(selectedMethod)) {

                updateOrderMethod();

                updateSummary();

                methodOptions.hidden = true;

                changeMethodButton.textContent = "Change";

                changeMethodButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                showToast(
                    selectedMethod === "Delivery"
                        ? "Delivery selected!"
                        : "Self Pickup selected!"
                );

            }

        });

    });


    // =====================================
    // CALCULATE SUBTOTAL
    // =====================================

    function calculateSubtotal() {

        return cart.reduce(function (total, item) {

            return total + (item.price * item.quantity);

        }, 0);

    }


    // =====================================
    // CREATE CUSTOM MEAL DETAILS
    // =====================================

    function createCustomDetails(details) {

        if (
            !details ||
            !details.base ||
            !details.protein ||
            !details.sauce
        ) {
            return null;
        }

        const wrapper = document.createElement("div");
        wrapper.className = "cart-custom-details";

        const heading = document.createElement("strong");
        heading.className = "custom-details-heading";
        heading.textContent = "Your Custom Meal";

        wrapper.appendChild(heading);


        const detailItems = [
            ["Base", details.base],
            ["Protein", details.protein],
            [
    details.category === "local" ? "Masakan" : "Sauce",
    details.sauce
],
            [
                "Sides",
                Array.isArray(details.sides) && details.sides.length
                    ? details.sides.join(", ")
                    : "None"
            ]
        ];

        detailItems.forEach(function (detail) {

            const row = document.createElement("p");

            const label = document.createElement("span");
            label.textContent = detail[0] + ": ";

            const value = document.createElement("strong");
            value.textContent = detail[1] || "-";

            row.appendChild(label);
            row.appendChild(value);

            wrapper.appendChild(row);

        });


        if (details.request) {

            const request = document.createElement("p");
            request.className = "custom-special-request";

            const requestLabel = document.createElement("span");
            requestLabel.textContent = "Special Request: ";

            const requestValue = document.createElement("strong");
            requestValue.textContent = details.request;

            request.appendChild(requestLabel);
            request.appendChild(requestValue);

            wrapper.appendChild(request);

        }

        return wrapper;

    }


    // =====================================
    // DISPLAY CART ITEMS
    // =====================================

    function displayCart() {

        cartContainer.innerHTML = "";

        if (cart.length === 0) {

            emptyCart.hidden = false;
            cartContainer.hidden = true;

            clearButton.hidden = true;

            checkoutButton.classList.add("disabled");

            checkoutButton.setAttribute(
                "aria-disabled",
                "true"
            );

        } else {

            emptyCart.hidden = true;
            cartContainer.hidden = false;

            clearButton.hidden = false;

            checkoutButton.classList.remove("disabled");

            checkoutButton.setAttribute(
                "aria-disabled",
                "false"
            );


            cart.forEach(function (item) {

                const itemCard = document.createElement("article");
                itemCard.className = "cart-item-card";


                // ITEM DETAILS

                const details = document.createElement("div");
                details.className = "cart-item-details";

                const itemName = document.createElement("h3");
                itemName.textContent = item.name;

                const itemDescription = document.createElement("p");

                itemDescription.textContent =
                    "RM" + item.price.toFixed(2) + " per item";

                const itemPrice = document.createElement("div");
                itemPrice.className = "cart-item-price";

                itemPrice.textContent =
                    "RM" + (item.price * item.quantity).toFixed(2);

                details.appendChild(itemName);
                details.appendChild(itemDescription);


                // SHOW DETAILS ONLY FOR VALID CUSTOM MEALS

                if (item.customDetails) {

                    const customDetailsElement = createCustomDetails(
                        item.customDetails
                    );

                    if (customDetailsElement) {
                        details.appendChild(customDetailsElement);
                    }

                }


                details.appendChild(itemPrice);


                // QUANTITY CONTROLS

                const controls = document.createElement("div");
                controls.className = "cart-item-controls";

                const quantityControl = document.createElement("div");
                quantityControl.className = "quantity-control";


                const minusButton = document.createElement("button");

                minusButton.type = "button";
                minusButton.textContent = "−";
                minusButton.dataset.action = "decrease";
                minusButton.dataset.id = item.id;

                minusButton.setAttribute(
                    "aria-label",
                    "Decrease quantity"
                );


                const quantity = document.createElement("span");
                quantity.textContent = item.quantity;


                const plusButton = document.createElement("button");

                plusButton.type = "button";
                plusButton.textContent = "+";
                plusButton.dataset.action = "increase";
                plusButton.dataset.id = item.id;

                plusButton.setAttribute(
                    "aria-label",
                    "Increase quantity"
                );


                quantityControl.appendChild(minusButton);
                quantityControl.appendChild(quantity);
                quantityControl.appendChild(plusButton);


                // REMOVE BUTTON

                const removeButton = document.createElement("button");

                removeButton.type = "button";
                removeButton.className = "remove-item-btn";
                removeButton.textContent = "Remove";

                removeButton.dataset.action = "remove";
                removeButton.dataset.id = item.id;


                controls.appendChild(quantityControl);
                controls.appendChild(removeButton);

                itemCard.appendChild(details);
                itemCard.appendChild(controls);

                cartContainer.appendChild(itemCard);

            });

        }

        updateSummary();

    }


    // =====================================
    // UPDATE PRICE SUMMARY
    // =====================================

    function updateSummary() {

        const totalQuantity = cart.reduce(function (total, item) {
            return total + item.quantity;
        }, 0);

        const subtotal = calculateSubtotal();
        const method = updateOrderMethod();

        const deliveryFee = method === "Delivery" ? 5.00 : 0.00;
        const total = subtotal + deliveryFee;

        itemCount.textContent = totalQuantity;

        subtotalDisplay.textContent =
            "RM" + subtotal.toFixed(2);

        deliveryDisplay.textContent =
            "RM" + deliveryFee.toFixed(2);

        totalDisplay.textContent =
            "RM" + total.toFixed(2);

    }


    // =====================================
    // QUANTITY AND REMOVE ACTIONS
    // =====================================

    cartContainer.addEventListener("click", function (event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const id = button.dataset.id;
        const action = button.dataset.action;

        const item = cart.find(function (cartItem) {
            return cartItem.id === id;
        });

        if (!item) return;


        if (action === "increase") {

            item.quantity += 1;

            showToast("Quantity updated!");

        }


        if (action === "decrease") {

            if (item.quantity > 1) {

                item.quantity -= 1;

                showToast("Quantity updated!");

            } else {

                showToast("Use Remove to delete this item.");

                return;

            }

        }


        if (action === "remove") {

            cart = cart.filter(function (cartItem) {
                return cartItem.id !== id;
            });

            showToast("Item removed from cart.");

        }


        if (saveCart()) {
            displayCart();
        }

    });


    // =====================================
    // CLEAR CART
    // =====================================

    clearButton.addEventListener("click", function () {

        if (cart.length === 0) return;

        const confirmed = window.confirm(
            "Are you sure you want to remove all items from your cart?"
        );

        if (!confirmed) return;

        cart = [];

        if (saveCart()) {

            displayCart();

            showToast("Your cart has been cleared.");

        }

    });


    // =====================================
    // CHECKOUT BUTTON
    // =====================================

    checkoutButton.addEventListener("click", function (event) {

        if (cart.length === 0) {

            event.preventDefault();

            showToast("Your cart is empty!");

        }

    });


    // =====================================
    // TOAST MESSAGE
    // =====================================

    let toastTimer;

    function showToast(message) {

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {

            toast.classList.remove("show");

        }, 2200);

    }


    // =====================================
    // INITIAL DISPLAY
    // =====================================

    saveCart();

    displayCart();

});


document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // ELEMENTS
    // =========================================

    const checkoutForm = document.getElementById("checkout-form");

    const methodName = document.getElementById("checkout-method-name");
    const methodDescription = document.getElementById("checkout-method-description");

    const deliverySection = document.getElementById("delivery-address-section");

    const addressInput = document.getElementById("delivery-address");

    const paymentOptions = document.getElementById("payment-options");
    const qrPaymentSection = document.getElementById("qr-payment-section");
    const qrPaymentTotal = document.getElementById("qr-payment-total");
    const paymentNote = document.getElementById("payment-note");

    const summaryItems = document.getElementById("checkout-order-items");
    const summaryCount = document.getElementById("checkout-item-count");
    const summarySubtotal = document.getElementById("checkout-subtotal");
    const summaryDelivery = document.getElementById("checkout-delivery-fee");
    const summaryTotal = document.getElementById("checkout-total");

    const placeOrderButton = document.getElementById("place-order-btn");

    const successModal = document.getElementById("order-success-modal");
    const orderReference = document.getElementById("success-order-number");
    const closeSuccessButton = document.getElementById("close-success-modal");


    // =========================================
    // LOCAL STORAGE
    // =========================================

    let cart = JSON.parse(localStorage.getItem("laparCart")) || [];

    let orderMethod = localStorage.getItem("laparOrderMethod") || "Delivery";

    const deliveryFee = 5;


    // =========================================
    // FORMAT PRICE
    // =========================================

    function formatPrice(price) {
        return "RM " + Number(price).toFixed(2);
    }


    // =========================================
    // CALCULATE TOTAL
    // =========================================

    function calculateSubtotal() {
        return cart.reduce((total, item) => {
            return total + (Number(item.price) * Number(item.quantity));
        }, 0);
    }

    function calculateItemCount() {
        return cart.reduce((total, item) => {
            return total + Number(item.quantity);
        }, 0);
    }

    function calculateDeliveryFee() {
        return orderMethod === "Delivery" ? deliveryFee : 0;
    }

    function calculateTotal() {
        return calculateSubtotal() + calculateDeliveryFee();
    }


    // =========================================
    // CHECK EMPTY CART
    // =========================================

    function checkCart() {

        if (cart.length === 0) {

            if (placeOrderButton) {
                placeOrderButton.disabled = true;
                placeOrderButton.textContent = "Your Cart Is Empty";
            }

            if (summaryItems) {
                summaryItems.innerHTML = `
                    <p class="empty-checkout">
                        Your cart is empty.
                        <a href="ordering.html">Start ordering here.</a>
                    </p>
                `;
            }

            return false;
        }

        return true;
    }


    // =========================================
    // UPDATE ORDER METHOD
    // =========================================

    function updateOrderMethod() {

        if (orderMethod === "Delivery") {

            if (methodName) {
                methodName.textContent = "Delivery";
            }

            if (methodDescription) {
                methodDescription.textContent =
                    "Your order will be delivered to your address.";
            }

            if (deliverySection) {
                deliverySection.hidden = false;
            }

            if (addressInput) {
                addressInput.required = true;
            }

        } else {

            if (methodName) {
                methodName.textContent = "Self Pickup";
            }

            if (methodDescription) {
                methodDescription.textContent =
                    "Collect your order directly at #Lapar. Cafe.";
            }

            if (deliverySection) {
                deliverySection.hidden = true;
            }

            if (addressInput) {
                addressInput.required = false;
            }
        }

        updatePaymentOptions();
        updatePaymentDisplay();
        updateSummary();
    }


    // =========================================
    // PAYMENT OPTIONS
    // =========================================

    function updatePaymentOptions() {

        if (!paymentOptions) return;

        let selectedPayment = "";

        const currentPayment = document.querySelector(
            'input[name="payment-method"]:checked'
        );

        if (currentPayment) {
            selectedPayment = currentPayment.value;
        }

        if (orderMethod === "Delivery") {

            paymentOptions.innerHTML = `

                <label class="payment-option" id="cod-option">
                    <input
                        type="radio"
                        name="payment-method"
                        value="Cash on Delivery">

                    <span class="payment-option-content">
                        <span class="payment-icon">💵</span>
                        <span>
                            <strong>Cash on Delivery</strong>
                            <small>Pay when your order arrives.</small>
                        </span>
                    </span>
                </label>

                <label class="payment-option" id="qr-option">
                    <input
                        type="radio"
                        name="payment-method"
                        value="DuitNow QR">

                    <span class="payment-option-content">
                        <span class="payment-icon">📱</span>
                        <span>
                            <strong>DuitNow QR</strong>
                            <small>Scan the QR code to make payment.</small>
                        </span>
                    </span>
                </label>

            `;

            if (selectedPayment === "DuitNow QR") {
                selectPaymentMethod("DuitNow QR");
            } else {
                selectPaymentMethod("Cash on Delivery");
            }

        } else {

            paymentOptions.innerHTML = `

                <label class="payment-option" id="counter-option">
                    <input
                        type="radio"
                        name="payment-method"
                        value="Cash at Counter">

                    <span class="payment-option-content">
                        <span class="payment-icon">💵</span>
                        <span>
                            <strong>Cash at Counter</strong>
                            <small>Pay when collecting your order.</small>
                        </span>
                    </span>
                </label>

                <label class="payment-option" id="qr-option">
                    <input
                        type="radio"
                        name="payment-method"
                        value="DuitNow QR">

                    <span class="payment-option-content">
                        <span class="payment-icon">📱</span>
                        <span>
                            <strong>DuitNow QR</strong>
                            <small>Scan the QR code to make payment.</small>
                        </span>
                    </span>
                </label>

            `;

            if (selectedPayment === "DuitNow QR") {
                selectPaymentMethod("DuitNow QR");
            } else {
                selectPaymentMethod("Cash at Counter");
            }
        }

        // Listen for payment selection
        const paymentRadios = document.querySelectorAll(
            'input[name="payment-method"]'
        );

        paymentRadios.forEach(radio => {
            radio.addEventListener("change", () => {
                updatePaymentDisplay();
            });
        });

        updatePaymentDisplay();
    }


    // =========================================
    // SELECT PAYMENT METHOD
    // =========================================

    function selectPaymentMethod(method) {

        const selectedRadio = document.querySelector(
            `input[name="payment-method"][value="${method}"]`
        );

        if (selectedRadio) {
            selectedRadio.checked = true;
        }
    }


    // =========================================
    // UPDATE PAYMENT DISPLAY
    // =========================================

    function updatePaymentDisplay() {

        const selectedPayment = document.querySelector(
            'input[name="payment-method"]:checked'
        );

        if (!selectedPayment) return;

        const paymentMethod = selectedPayment.value;

        // QR PAYMENT
        if (paymentMethod === "DuitNow QR") {

            if (qrPaymentSection) {
                qrPaymentSection.hidden = false;
            }

            if (qrPaymentTotal) {
                qrPaymentTotal.textContent = formatPrice(calculateTotal());
            }

            if (paymentNote) {
                paymentNote.textContent =
                    "Please scan the QR code and complete your payment using your banking app. This is a demonstration checkout and does not verify actual payments.";
            }

        } else {

            if (qrPaymentSection) {
                qrPaymentSection.hidden = true;
            }

            if (paymentNote) {

                if (paymentMethod === "Cash on Delivery") {
                    paymentNote.textContent =
                        "Please prepare the exact amount and pay when your order arrives.";
                } else {
                    paymentNote.textContent =
                        "Please make your payment at the counter when collecting your order.";
                }
            }
        }

        // Update selected payment styling
        document.querySelectorAll(".payment-option").forEach(option => {
            option.classList.remove("selected");
        });

        const selectedOption = selectedPayment.closest(".payment-option");

        if (selectedOption) {
            selectedOption.classList.add("selected");
        }
    }


    // =========================================
    // UPDATE ORDER SUMMARY
    // =========================================

    function updateSummary() {

        if (summaryItems) {

            summaryItems.innerHTML = "";

            if (cart.length === 0) {

                summaryItems.innerHTML = `
                    <p class="empty-checkout">
                        Your cart is empty.
                        <a href="ordering.html">Start ordering here.</a>
                    </p>
                `;

            } else {

                cart.forEach(item => {

                    const itemRow = document.createElement("div");
                    itemRow.className = "checkout-item";

                    const itemInfo = document.createElement("div");
                    itemInfo.className = "checkout-item-info";

                    const itemName = document.createElement("strong");
                    itemName.textContent = item.name;

                    const itemQuantity = document.createElement("span");
                    itemQuantity.textContent = `Qty: ${item.quantity}`;

                    const itemPrice = document.createElement("strong");
                    itemPrice.textContent = formatPrice(
                        Number(item.price) * Number(item.quantity)
                    );

                    itemInfo.appendChild(itemName);
                    itemInfo.appendChild(itemQuantity);

                    itemRow.appendChild(itemInfo);
                    itemRow.appendChild(itemPrice);

                    summaryItems.appendChild(itemRow);
                });
            }
        }

        if (summaryCount) {
            summaryCount.textContent = calculateItemCount();
        }

        if (summarySubtotal) {
            summarySubtotal.textContent = formatPrice(calculateSubtotal());
        }

        if (summaryDelivery) {
            summaryDelivery.textContent = formatPrice(calculateDeliveryFee());
        }

        if (summaryTotal) {
            summaryTotal.textContent = formatPrice(calculateTotal());
        }

        if (qrPaymentTotal) {
            qrPaymentTotal.textContent = formatPrice(calculateTotal());
        }
    }


    // =========================================
    // PLACE ORDER
    // =========================================

    if (checkoutForm) {

        checkoutForm.addEventListener("submit", function(event) {

            event.preventDefault();

            if (!checkCart()) {
                return;
            }

            const selectedPayment = document.querySelector(
                'input[name="payment-method"]:checked'
            );

            if (!selectedPayment) {
                alert("Please select a payment method.");
                return;
            }

            const customerName = document.getElementById("customer-name").value.trim();
            const customerPhone = document.getElementById("customer-phone").value.trim();

            if (!customerName || !customerPhone) {
                alert("Please complete your customer information.");
                return;
            }

            // DELIVERY ADDRESS VALIDATION
            if (orderMethod === "Delivery") {

                if (!addressInput || !addressInput.value.trim()) {
                    alert("Please complete your delivery address.");

                    if (addressInput) {
                        addressInput.focus();
                    }

                    return;
                }
            }

            const termsCheckbox = document.getElementById("agree-terms");

            if (termsCheckbox && !termsCheckbox.checked) {
                alert("Please agree to the terms before placing your order.");
                return;
            }

            const reference = "LAP" + Date.now().toString().slice(-8);

            if (orderReference) {
                orderReference.textContent = reference;
            }

            // Show confirmation
            if (successModal) {
                successModal.hidden = false;
            } else {
                alert(
                    "Thank you for your order!\n\nOrder Reference: " + reference
                );
            }

            // Demo only: remove cart after successful order submission
            localStorage.removeItem("laparCart");

        });
    }


    // =========================================
    // CLOSE SUCCESS MODAL
    // =========================================

    if (closeSuccessButton) {

        closeSuccessButton.addEventListener("click", () => {
            window.location.href = "index.html";
        });
    }


    // =========================================
    // INITIALISE CHECKOUT
    // =========================================

    updateOrderMethod();
    updateSummary();

    checkCart();

});

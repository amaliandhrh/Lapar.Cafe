
document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    // =====================================
    // MENU DATA
    // =====================================

    const menuData = {
        local: {
            title: "Local Favourites",
            subtitle: "A TASTE OF HOME",
            featured: [
                {
                    id: "nasi-tomyam-ayam",
                    name: "Nasi putih tomyam Ayam",
                    price: 10.00,
                    image: "images/npt.jpg"
                },
                {
                    id: "nasi-buttermilk-ayam",
                    name: "Nasi putih chicken buttermilk",
                    price: 10.00,
                    image: "images/nbm.jpg"
                },
                {
                    id: "nasi-phat-phet-ayam",
                    name: "Nasi putih phat phet Ayam",
                    price: 10.00,
                    image: "images/npp.jpg"
                },
                
            ],
            subcategories: [
                {
                    name: "Nasi Putih",
                    items: [
                        ["Nasi putih salted egg", 11.00],
                        ["Nasi putih masak lemak Ayam", 10.00],
                        ["Nasi putih masak lemak Daging", 14.90],
                        ["Nasi putih sup ayam", 10.00],
                        ["Nasi putih sup daging", 12.90],
                        ["Nasi putih tomyam Daging", 13.90],
                        ["Nasi putih tomyam Campur", 14.90]
                    ]
                },
                {
                    name: "Mi & Kuehtiaw",
                    items: [
                        ["Mi goreng ayam", 10.00],
                        ["Mi goreng Daging", 12.00],
                        ["Mi goreng Seafood", 13.00],
                        ["Kuehtiaw goreng ayam", 10.00],
                        ["Kuehtiaw goreng daging", 12.00],
                        ["Kuehtiaw goreng Seafood", 13.00]
                    ]
                }
            ]
        },

        western: {
            title: "Western",
            subtitle: "CLASSIC COMFORT",
            featured: [
                {
                    id: "pasta-tomyam",
                    name: "Pasta tomyam",
                    price: 14.90,
                    image: "images/pt.jpg"
                },
                {
                    id: "crispy-chicken-chop-tight",
                    name: "Crispy chicken chop (Tight)",
                    price: 14.90,
                    image: "images/cico.jpg"
                },
                {
                    id: "chicken-grill",
                    name: "Chicken grill",
                    price: 14.90,
                    image: "images/cigr.jpg"
                },
            
            ],
            subcategories: [
                {
                    name: "Western",
                    items: [
                        ["Chicken chop Breadcrumb (Breast)", 10.00],
                        ["Chicken chop Breadcrumb (Tight)", 14.90],
                        ["Crispy chicken chop (Breast)", 12.00],
                        ["Fish & chip", 15.00],
                        ["Lamb grill", 26.90],
                        ["Meatball & fries", 12.90],
                        ["Chicken wrap", 12.90],
                        ["Fun Fries", 8.90],
                        ["Chicken Korea", 14.90],
                        ["Nachos", 12.90],
                        ["Mushroom soup & garlic bread", 8.90],
                        ["Fried chicken cheese burger", 14.90],
                        ["Chicken popcorn", 12.90],
                        ["Mantou chicken buttermilk", 14.90],
                        ["Chicken salad", 12.90]
                    ]
                },
                {
                    name: "Pasta",
                    items: [
                        ["Pasta bolognese", 14.90],
                        ["Pasta aglio e olio", 14.90],
                        ["Pasta buttermilk", 14.90]
                    ]
                },
                {
                    name: "Samyang Ramen",
                    items: [
                        ["Samyang Ramen chicken chop", 24.90],
                        ["Samyang Ramen chicken grill", 24.90],
                        ["Samyang Ramen meatball", 22.90],
                        ["Samyang Ramen Lamb grill", 36.90]
                    ]
                }
            ]
        },

        beverages: {
            title: "Beverages",
            subtitle: "SOMETHING TO SIP",
            featured: [
                {
                    id: "bluemix-sparkling",
                    name: "Bluemix sparkling",
                    price: 7.90,
                    image: "images/bs.jpg"
                },
                {
                    id: "hazelnut-drink",
                    name: "Hazelnut",
                    price: 8.90,
                    image: "images/hn.jpg"
                },
                {
                    id: "strawberry-milk",
                    name: "Strawberry Milk",
                    price: 13.90,
                    image: "images/sm.jpg"
                }
            ],
            subcategories: [
                {
                    name: "All Time Fav",
                    items: [
                        ["Mineral water", 3.00],
                        ["Teh O ais", 2.00],
                        ["Teh ais", 4.00],
                        ["Green tea", 4.00],
                        ["Sirap", 2.00],
                        ["Oren sunquick", 4.00],
                        ["Ice lemon tea", 4.00],
                        ["Keladi ais", 4.00],
                        ["Jagung ais", 4.00]
                    ]
                },
                {
                    name: "Milky",
                    items: [
                        ["Caramel", 8.90],
                        ["Butterscotch", 8.90],
                        ["Coconut", 8.90],
                        ["Matcha", 10.90],
                        ["Chocolate", 10.90],
                        ["Honey vanilla", 12.90],
                        ["Banana chocolate", 12.90],
                        ["Strawberry chocolate", 12.90],
                        ["Vanilla chocolate", 12.90]
                    ]
                },
                {
                    name: "Coffee",
                    items: [
                        ["Latte", 10.00],
                        ["Americano", 10.00],
                        ["Butterscotch latte", 11.00],
                        ["Vanilla latte", 11.00],
                        ["Caramel latte", 11.00],
                        ["Hazelnut latte", 11.00],
                        ["Matcha latte", 11.00],
                        ["Strawberry latte", 11.00],
                        ["Banana latte", 12.90],
                        ["Coconut latte", 12.90]
                    ]
                },
                {
                    name: "Sparkling",
                    items: [
                        ["Sweet white lemon", 7.90],
                        ["Thai sweet pink", 7.90],
                        ["Honey lemon", 7.90],
                        ["Pineapple", 7.90],
                        ["Peach", 7.90],
                        ["Mango", 7.90],
                        ["Honeydew", 7.90],
                        ["Rebina sparkling", 7.90],
                        ["Solero sparkling", 10.90]
                    ]
                },
                {
                    name: "Frappe",
                    items: [
                        ["Solero lime milk", 13.90],
                        ["Vanilla milk", 13.90],
                        ["Mango milk", 13.90],
                        ["Double chocolate", 15.90],
                        ["Matcha mango", 15.90],
                        ["Yougurt Strawberry", 15.90],
                        ["Yougurt banana", 15.90],
                        ["Yougurt mango", 15.90],
                        ["Yougurt pineapple", 15.90]
                    ]
                }
            ]
        }
    };


    // =====================================
    // CART DATA
    // =====================================

    const CART_KEY = "laparCart";
    let cart = [];

    try {
        cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

        if (!Array.isArray(cart)) {
            cart = [];
        }
    } catch (error) {
        cart = [];
    }

    function saveCart() {
        try {
            localStorage.setItem(CART_KEY, JSON.stringify(cart));
            return true;
        } catch (error) {
            showToast("Unable to save cart. Please try again.");
            return false;
        }
    }


    // =====================================
    // ELEMENTS
    // =====================================

    const menuContainer = document.getElementById("order-menu-content");
    const cartCount = document.getElementById("cart-item-count");
    const cartSubtotal = document.getElementById("cart-subtotal");
    const proceedButton = document.getElementById("proceed-cart");
    const toast = document.getElementById("order-toast");

    let toastTimer;


    // =====================================
    // HELPERS
    // =====================================

    function formatPrice(price) {
        return "RM" + Number(price).toFixed(2);
    }

    function createSlug(text) {
        return text
            .toLowerCase()
            .replace(/&/g, "and")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
    }

    function showToast(message) {
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 2200);
    }


    // =====================================
    // CART SUMMARY
    // =====================================

    function updateCartSummary() {
        const totalItems = cart.reduce(function (total, item) {
            return total + Number(item.quantity || 0);
        }, 0);

        const subtotal = cart.reduce(function (total, item) {
            return total +
                (Number(item.price) * Number(item.quantity || 0));
        }, 0);

        if (cartCount) {
            cartCount.textContent = totalItems;
        }

        if (cartSubtotal) {
            cartSubtotal.textContent = formatPrice(subtotal);
        }

        if (proceedButton) {
            const isEmpty = totalItems === 0;

            proceedButton.classList.toggle("disabled", isEmpty);
            proceedButton.setAttribute(
                "aria-disabled",
                isEmpty ? "true" : "false"
            );
        }
    }


    // =====================================
    // ADD TO CART
    // =====================================

    function addToCart(id, name, price, button) {
        const existingItem = cart.find(function (item) {
            return item.id === id;
        });

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: id,
                name: name,
                price: Number(price),
                quantity: 1
            });
        }

        if (saveCart()) {
            updateCartSummary();
            showToast(name + " added to your cart!");

            if (button) {
                const originalText = button.textContent;

                button.textContent = "✓ Added";
                button.disabled = true;

                setTimeout(function () {
                    button.textContent = originalText;
                    button.disabled = false;
                }, 900);
            }
        }
    }


    // =====================================
    // CREATE MENU ITEM
    // =====================================

    function createMenuItem(item) {
        const article = document.createElement("article");
        article.className = "order-item";

        const id = item.id || createSlug(item.name);

        const info = document.createElement("div");
        info.className = "order-item-info";

        const heading = document.createElement("h4");
        heading.textContent = item.name;

        const description = document.createElement("p");
        description.textContent = item.description || "Freshly prepared at #Lapar. Cafe.";

        info.appendChild(heading);
        info.appendChild(description);

        const action = document.createElement("div");
        action.className = "order-item-action";

        const price = document.createElement("strong");
        price.textContent = formatPrice(item.price);

        const button = document.createElement("button");
        button.type = "button";
        button.className = "add-cart-btn";
        button.textContent = "+ Add";

        button.addEventListener("click", function () {
            addToCart(id, item.name, item.price, button);
        });

        action.appendChild(price);
        action.appendChild(button);

        article.appendChild(info);
        article.appendChild(action);

        return article;
    }


    // =====================================
    // CREATE FEATURED CARD
    // =====================================

    function createFeaturedCard(item) {
        const card = document.createElement("article");
        card.className = "featured-order-card";

        const imageWrap = document.createElement("div");
        imageWrap.className = "featured-order-image";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;
        image.loading = "lazy";

        const tag = document.createElement("span");
        tag.className = "featured-tag";
        tag.textContent = "FEATURED";

        imageWrap.appendChild(image);
        imageWrap.appendChild(tag);

        const info = document.createElement("div");
        info.className = "featured-order-info";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(item.price);

        const button = document.createElement("button");
        button.type = "button";
        button.className = "add-cart-btn";
        button.textContent = "+ Add";

        button.addEventListener("click", function () {
            addToCart(item.id, item.name, item.price, button);
        });

        info.appendChild(name);
        info.appendChild(price);
        info.appendChild(button);

        card.appendChild(imageWrap);
        card.appendChild(info);

        return card;
    }


    // =====================================
    // RENDER MENU
    // =====================================

    function renderMenu() {
        if (!menuContainer) return;

        menuContainer.innerHTML = "";

        Object.keys(menuData).forEach(function (categoryKey, categoryIndex) {
            const category = menuData[categoryKey];

            const group = document.createElement("section");
            group.className = "order-menu-group";
            group.id = categoryKey + "-menu";
            group.dataset.mainCategory = categoryKey;

            // Main heading
            const heading = document.createElement("div");
            heading.className = "menu-group-heading";

            const headingContent = document.createElement("div");

            const eyebrow = document.createElement("p");
            eyebrow.className = "eyebrow";
            eyebrow.textContent = category.subtitle;

            const title = document.createElement("h3");
            title.textContent = category.title;

            headingContent.appendChild(eyebrow);
            headingContent.appendChild(title);

            const number = document.createElement("span");
            number.textContent =
                String(categoryIndex + 1).padStart(2, "0") +
                " / " + category.title.toUpperCase();

            heading.appendChild(headingContent);
            heading.appendChild(number);

            group.appendChild(heading);


            // Featured items
            const featuredHeading = document.createElement("div");
            featuredHeading.className = "order-subsection-heading";
            featuredHeading.innerHTML =
                "<p class='eyebrow'>CUSTOMER FAVOURITES</p><h4>Featured Picks</h4>";

            group.appendChild(featuredHeading);

            const featuredGrid = document.createElement("div");
            featuredGrid.className = "featured-order-grid";

            category.featured.forEach(function (item) {
                featuredGrid.appendChild(createFeaturedCard(item));
            });

            group.appendChild(featuredGrid);


            // Subcategory navigation
            const jumpNav = document.createElement("div");
            jumpNav.className = "order-subcategory-nav";

            const jumpLabel = document.createElement("span");
            jumpLabel.textContent = "JUMP TO";
            jumpLabel.className = "order-subcategory-label";

            const jumpButtons = document.createElement("div");
            jumpButtons.className = "order-subcategory-buttons";

            category.subcategories.forEach(function (subcategory, index) {
                const targetId =
                    categoryKey + "-subcategory-" + index;

                const jumpButton = document.createElement("button");
                jumpButton.type = "button";
                jumpButton.className = "order-subcategory-btn";
                jumpButton.textContent = subcategory.name;

                jumpButton.addEventListener("click", function () {
                    const target = document.getElementById(targetId);

                    if (target) {
                        target.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });
                    }
                });

                jumpButtons.appendChild(jumpButton);
            });

            jumpNav.appendChild(jumpLabel);
            jumpNav.appendChild(jumpButtons);

            group.appendChild(jumpNav);


            // Subcategory sections
            category.subcategories.forEach(function (subcategory, index) {
                const subSection = document.createElement("div");
                subSection.className = "order-subcategory";
                subSection.id =
                    categoryKey + "-subcategory-" + index;

                const subHeading = document.createElement("div");
                subHeading.className = "order-subcategory-heading";

                const subTitle = document.createElement("h4");
                subTitle.textContent = subcategory.name;

                const itemCount = document.createElement("span");
                itemCount.textContent =
                    subcategory.items.length + " ITEMS";

                subHeading.appendChild(subTitle);
                subHeading.appendChild(itemCount);

                const itemList = document.createElement("div");
                itemList.className = "order-item-list";

                subcategory.items.forEach(function (itemData) {
                    const item = {
                        name: itemData[0],
                        price: itemData[1]
                    };

                    itemList.appendChild(createMenuItem(item));
                });

                subSection.appendChild(subHeading);
                subSection.appendChild(itemList);

                group.appendChild(subSection);
            });

            menuContainer.appendChild(group);
        });
    }


    // =====================================
    // MAIN CATEGORY FILTER
    // =====================================

    const categoryButtons = document.querySelectorAll(
        ".category-filter-btn"
    );

    categoryButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedCategory = button.dataset.category;

            categoryButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const groups = document.querySelectorAll(
                ".order-menu-group"
            );

            groups.forEach(function (group) {
                const category = group.dataset.mainCategory;

                group.hidden =
                    selectedCategory !== "all" &&
                    selectedCategory !== category;
            });

            if (selectedCategory !== "all") {
                const target = document.getElementById(
                    selectedCategory + "-menu"
                );

                if (target) {
                    setTimeout(function () {
                        target.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });
                    }, 50);
                }
            }
        });
    });


    // =====================================
    // DELIVERY / SELF PICKUP
    // =====================================

    const methodButtons = document.querySelectorAll(
        ".order-method-card"
    );

    const methodNote = document.getElementById("method-note");

    let selectedMethod = "Delivery";

    try {
        selectedMethod =
            localStorage.getItem("laparOrderMethod") || "Delivery";
    } catch (error) {
        selectedMethod = "Delivery";
    }

    function updateOrderMethod() {
        methodButtons.forEach(function (button) {
            const method = button.dataset.method;

            button.classList.toggle(
                "selected",
                method === selectedMethod
            );
        });

        if (methodNote) {
            methodNote.textContent =
                "You have selected " + selectedMethod + ".";
        }

        try {
            localStorage.setItem(
                "laparOrderMethod",
                selectedMethod
            );
        } catch (error) {
            // Keep the selection for this page session.
        }
    }

    methodButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            selectedMethod = button.dataset.method;
            updateOrderMethod();
        });
    });


    // =====================================
    // PROCEED TO CART
    // =====================================

    if (proceedButton) {
        proceedButton.addEventListener("click", function (event) {
            const totalItems = cart.reduce(function (total, item) {
                return total + Number(item.quantity || 0);
            }, 0);

            if (totalItems === 0) {
                event.preventDefault();
                showToast(
                    "Your cart is empty. Add something delicious first!"
                );
            }
        });
    }


    // =====================================
    // INITIAL DISPLAY
    // =====================================

    renderMenu();
    updateCartSummary();
    updateOrderMethod();

});

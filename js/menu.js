
/* =========================================
   #LAPAR CAFE - MENU DATA
========================================= */

const menuData = {

    local: {
        featured: [
            {
                id: "nasi-tomyam-ayam",
                name: "Nasi Putih Tomyam Ayam",
                price: 10.00,
                image: "images/npt.jpg",
                description: "Steamed rice served with flavourful chicken tomyam.",
                label: "POPULAR"
            },
            {
                id: "nasi-buttermilk-ayam",
                name: "Nasi Putih Chicken Buttermilk",
                price: 10.00,
                image: "images/nbm.jpg",
                description: "Steamed rice paired with creamy chicken buttermilk.",
                label: "FAVOURITE"
            },
            {
                id: "nasi-phat-phet-ayam",
                name: "Nasi Putih Phat Phet Ayam",
                price: 10.00,
                image: "images/npp.jpg",
                description: "A spicy and aromatic Thai-inspired chicken dish.",
                label: "MUST TRY"
            },
            {
                id: "nasi-sup-ayam",
                name: "Nasi Putih Sup Ayam",
                price: 10.00,
                image: "images/nsa.jpg",
                description: "Warm chicken soup served with steamed rice.",
                label: "COMFORT FOOD"
            }
        ],

        groups: [
            {
                title: "Nasi Putih",
                description: "Steamed rice with your choice of flavour.",
                items: [
                    ["Nasi Putih Salted Egg", 11.00],
                    ["Nasi Putih Masak Lemak Ayam", 10.00],
                    ["Nasi Putih Masak Lemak Daging", 14.90],
                    ["Nasi Putih Sup Daging", 12.90],
                    ["Nasi Putih Tomyam Daging", 13.90],
                    ["Nasi Putih Tomyam Campur", 14.90]
                ]
            },
            {
                title: "Mi & Kuehtiaw",
                description: "Wok-fried noodle favourites.",
                items: [
                    ["Mi Goreng Ayam", 10.00],
                    ["Mi Goreng Daging", 12.00],
                    ["Mi Goreng Seafood", 13.00],
                    ["Kuehtiaw Goreng Ayam", 10.00],
                    ["Kuehtiaw Goreng Daging", 12.00],
                    ["Kuehtiaw Goreng Seafood", 13.00]
                ]
            }
        ]
    },

    western: {
        featured: [
            {
                id: "pasta-tomyam",
                name: "Pasta Tomyam",
                price: 14.90,
                image: "images/pt.jpg",
                description: "Pasta with a delicious tomyam-inspired flavour.",
                label: "POPULAR"
            },
            {
                id: "crispy-chicken-chop-tight",
                name: "Crispy Chicken Chop (Tight)",
                price: 14.90,
                image: "images/cico.jpg",
                description: "Crispy chicken chop with a satisfying crunch.",
                label: "FAVOURITE"
            },
            {
                id: "chicken-grill",
                name: "Chicken Grill",
                price: 14.90,
                image: "images/cigr.jpg",
                description: "Grilled chicken served with delicious sides.",
                label: "MUST TRY"
            },
            {
                id: "meatball-fries",
                name: "Meatball & Fries",
                price: 12.90,
                image: "images/ff.jpg",
                description: "Juicy meatballs served with crispy fries.",
                label: "COMFORT FOOD"
            }
        ],

        groups: [
            {
                title: "Western",
                description: "Classic Western meals and snacks.",
                items: [
                    ["Chicken Chop Breadcrumb (Breast)", 10.00],
                    ["Chicken Chop Breadcrumb (Tight)", 14.90],
                    ["Crispy Chicken Chop (Breast)", 12.00],
                    ["Fish & Chip", 15.00],
                    ["Lamb Grill", 26.90],
                    ["Chicken Wrap", 12.90],
                    ["Fun Fries", 8.90],
                    ["Chicken Korea", 14.90],
                    ["Nachos", 12.90],
                    ["Mushroom Soup & Garlic Bread", 8.90],
                    ["Fried Chicken Cheese Burger", 14.90],
                    ["Chicken Popcorn", 12.90],
                    ["Mantou Chicken Buttermilk", 14.90],
                    ["Chicken Salad", 12.90]
                ]
            },
            {
                title: "Pasta",
                description: "Pasta dishes made for your cravings.",
                items: [
                    ["Pasta Bolognese", 14.90],
                    ["Pasta Aglio e Olio", 14.90],
                    ["Pasta Buttermilk", 14.90]
                ]
            },
            {
                title: "Samyang Ramen",
                description: "Spicy ramen served with your favourite sides.",
                items: [
                    ["Samyang Ramen Chicken Chop", 24.90],
                    ["Samyang Ramen Chicken Grill", 24.90],
                    ["Samyang Ramen Meatball", 22.90],
                    ["Samyang Ramen Lamb Grill", 36.90]
                ]
            }
        ]
    },

    beverages: {
        featured: [
            {
                id: "bluemix-sparkling",
                name: "Bluemix Sparkling",
                price: 7.90,
                image: "images/bs.jpg",
                description: "A refreshing sparkling drink for any occasion.",
                label: "REFRESHING"
            },
            {
                id: "hazelnut-drink",
                name: "Hazelnut",
                price: 8.90,
                image: "images/hn.jpg",
                description: "A smooth drink with a lovely hazelnut flavour.",
                label: "FAVOURITE"
            },
            {
                id: "latte",
                name: "Latte",
                price: 10.00,
                image: "images/lt.jpg",
                description: "A comforting coffee with smooth milk.",
                label: "COFFEE PICK"
            },
            {
                id: "strawberry-milk",
                name: "Strawberry Milk",
                price: 13.90,
                image: "images/sm.jpg",
                description: "A sweet and creamy strawberry milk drink.",
                label: "SWEET PICK"
            }
        ],

        groups: [
            {
                title: "All Time Fav",
                description: "Simple drinks for everyday enjoyment.",
                items: [
                    ["Mineral Water", 3.00],
                    ["Teh O Ais", 2.00],
                    ["Teh Ais", 4.00],
                    ["Green Tea", 4.00],
                    ["Sirap", 2.00],
                    ["Oren Sunquick", 4.00],
                    ["Ice Lemon Tea", 4.00],
                    ["Keladi Ais", 4.00],
                    ["Jagung Ais", 4.00]
                ]
            },
            {
                title: "Milky",
                description: "Creamy drinks with delicious flavours.",
                items: [
                    ["Caramel", 8.90],
                    ["Butterscotch", 8.90],
                    ["Coconut", 8.90],
                    ["Matcha", 10.90],
                    ["Chocolate", 10.90],
                    ["Honey Vanilla", 12.90],
                    ["Banana Chocolate", 12.90],
                    ["Strawberry Chocolate", 12.90],
                    ["Vanilla Chocolate", 12.90]
                ]
            },
            {
                title: "Coffee",
                description: "Coffee favourites for your daily boost.",
                items: [
                    ["Americano", 10.00],
                    ["Butterscotch Latte", 11.00],
                    ["Vanilla Latte", 11.00],
                    ["Caramel Latte", 11.00],
                    ["Hazelnut Latte", 11.00],
                    ["Matcha Latte", 11.00],
                    ["Strawberry Latte", 11.00],
                    ["Banana Latte", 12.90],
                    ["Coconut Latte", 12.90]
                ]
            },
            {
                title: "Sparkling",
                description: "Fruity sparkling drinks.",
                items: [
                    ["Sweet White Lemon", 7.90],
                    ["Thai Sweet Pink", 7.90],
                    ["Honey Lemon", 7.90],
                    ["Pineapple", 7.90],
                    ["Peach", 7.90],
                    ["Mango", 7.90],
                    ["Honeydew", 7.90],
                    ["Rebina Sparkling", 7.90],
                    ["Solero Sparkling", 10.90]
                ]
            },
            {
                title: "Frappe",
                description: "Chilled and blended drinks.",
                items: [
                    ["Solero Lime Milk", 13.90],
                    ["Vanilla Milk", 13.90],
                    ["Mango Milk", 13.90],
                    ["Double Chocolate", 15.90],
                    ["Matcha Mango", 15.90],
                    ["Yougurt Strawberry", 15.90],
                    ["Yougurt Banana", 15.90],
                    ["Yougurt Mango", 15.90],
                    ["Yougurt Pineapple", 15.90]
                ]
            }
        ]
    }
};


/* =========================================
   HELPER FUNCTIONS
========================================= */

function createItemId(name) {
    return name
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

function scrollToMenuElement(element) {
    if (!element) return;

    element.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


/* =========================================
   RENDER FEATURED ITEMS
========================================= */

function renderFeatured(category) {

    const container = document.getElementById(category + "-featured");

    if (!container) return;

    container.innerHTML = "";

    menuData[category].featured.forEach(function(item) {

        const card = document.createElement("article");
        card.className = "menu-product";

        card.innerHTML = `
            <div class="menu-product-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="product-label">${item.label}</span>
            </div>

            <div class="menu-product-info">
                <div class="product-title-row">
                    <h3>${item.name}</h3>
                    <span>RM ${item.price.toFixed(2)}</span>
                </div>

                <p>${item.description}</p>

                <button
                    class="add-menu-item"
                    type="button"
                    data-id="${item.id}"
                    data-name="${item.name}"
                    data-price="${item.price}">
                    ADD TO ORDER +
                </button>
            </div>
        `;

        container.appendChild(card);
    });
}


/* =========================================
   RENDER SUBCATEGORY NAVIGATION + SECTIONS
========================================= */

function renderSubcategories(category) {

    const container = document.getElementById(category + "-subcategories");

    if (!container) return;

    container.innerHTML = "";

    const groups = menuData[category].groups;

    // Create subcategory navigation
    const subNav = document.createElement("nav");
    subNav.className = "subcategory-nav";
    subNav.setAttribute("aria-label", category + " subcategories");

    subNav.innerHTML = `
        <span class="subcategory-nav-label">JUMP TO:</span>
        <div class="subcategory-nav-buttons">
            ${groups.map(function(group, index) {
                const sectionId = category + "-subcategory-" + index;

                return `
                    <button
                        type="button"
                        class="subcategory-btn"
                        data-target="${sectionId}">
                        ${group.title}
                    </button>
                `;
            }).join("")}
        </div>
    `;

    container.appendChild(subNav);

    // Create each subcategory section
    groups.forEach(function(group, groupIndex) {

        const section = document.createElement("section");
        section.className = "menu-subcategory";
        section.id = category + "-subcategory-" + groupIndex;

        let itemRows = "";

        group.items.forEach(function(item, index) {

            const name = item[0];
            const price = item[1];
            const id = createItemId(name);

            itemRows += `
                <div class="menu-list-item">

                    <span class="menu-list-number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                    <h4>${name}</h4>

                    <span class="menu-list-price">
                        RM ${price.toFixed(2)}
                    </span>

                    <button
                        class="add-menu-item"
                        type="button"
                        data-id="${id}"
                        data-name="${name}"
                        data-price="${price}">
                        ADD TO ORDER +
                    </button>

                </div>
            `;
        });

        section.innerHTML = `
            <div class="menu-subcategory-heading">
                <div>
                    <h3>${group.title}</h3>
                    <p>${group.description}</p>
                </div>

                <span>${String(groupIndex + 1).padStart(2, "0")} / ${category.toUpperCase()}</span>
            </div>

            <div class="menu-list-items">
                ${itemRows}
            </div>
        `;

        container.appendChild(section);
    });
}


/* =========================================
   MAIN CATEGORY TABS
========================================= */

const menuTabs = document.querySelectorAll(".menu-tab");
const menuPanels = document.querySelectorAll(".menu-panel");

menuTabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        const category = tab.dataset.category;

        menuTabs.forEach(function(item) {
            item.classList.remove("active");
            item.setAttribute("aria-selected", "false");
        });

        menuPanels.forEach(function(panel) {
            panel.classList.remove("active");
            panel.hidden = true;
        });

        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");

        const selectedPanel = document.getElementById(category + "-panel");

        if (selectedPanel) {

            selectedPanel.hidden = false;
            selectedPanel.classList.add("active");

            // Scroll to the selected category heading
            setTimeout(function() {
                const heading = selectedPanel.querySelector(".menu-category-heading");
                scrollToMenuElement(heading);
            }, 100);
        }

    });

});


/* =========================================
   SUBCATEGORY BUTTON CLICK
========================================= */

document.addEventListener("click", function(event) {

    const button = event.target.closest(".subcategory-btn");

    if (!button) return;

    const targetId = button.dataset.target;
    const targetSection = document.getElementById(targetId);

    if (!targetSection) return;

    // Highlight the selected subcategory button
    const nav = button.closest(".subcategory-nav");

    if (nav) {
        nav.querySelectorAll(".subcategory-btn").forEach(function(btn) {
            btn.classList.remove("active");
        });
    }

    button.classList.add("active");

    scrollToMenuElement(targetSection);
});


/* =========================================
   ADD MENU ITEM TO CART
========================================= */

const cartMessage = document.getElementById("menu-cart-message");

document.addEventListener("click", function(event) {

    const button = event.target.closest(".add-menu-item");

    if (!button) return;

    const id = button.dataset.id;
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    let cart = JSON.parse(localStorage.getItem("laparCart") || "[]");

    const existingItem = cart.find(function(item) {
        return item.id === id;
    });

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem("laparCart", JSON.stringify(cart));

    if (cartMessage) {
        cartMessage.textContent = name + " has been added to your order!";
    }

    const originalText = button.textContent;

    button.textContent = "ADDED ✓";
    button.disabled = true;

    setTimeout(function() {
        button.textContent = originalText;
        button.disabled = false;
    }, 1000);

});


/* =========================================
   INITIALISE MENU
========================================= */

["local", "western", "beverages"].forEach(function(category) {

    renderFeatured(category);
    renderSubcategories(category);

});

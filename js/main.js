const category_nav_list = document.querySelector(".category_nav_list");
const cart = document.querySelector(".cart");
const Count_item_cart = document.querySelector(".Count_item_cart");
const price_cart_total = document.querySelector(".price_cart_total");
const count_item_header = document.querySelector(".count_item_header");
const cart_items = document.getElementById("cart_items");

function openCategList() {
    category_nav_list.classList.toggle("active");
}

function openCloseCart() {
    cart.classList.toggle("active");
}

const navLinks = document.querySelector('.nav_links');
function openCloseMenu() {
    navLinks.classList.toggle('active');
}

fetch("products.json")
    .then((response) => response.json())
    .then((data) => {
        const addToCartButton = document.querySelectorAll(".btn_add_cart");
        console.log(addToCartButton);

        addToCartButton.forEach((button) => {
            button.addEventListener("click", function (e) {
                const productId = e.target.closest('.btn_add_cart').dataset.id;
                console.log(productId);
                const selectedProduct = data.find(
                    (product) => product.id == productId
                );

                addToCart(selectedProduct);

                const allMatchingButtons = document.querySelectorAll(
                    `.btn_add_cart[data-id="${productId}"]`
                );

                allMatchingButtons.forEach((btn) => {
                    btn.classList.add("active");
                    btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> item in cart`;
                });
            });
        });
    });

const addToCart = function (product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart(cart);
};

const updateCart = function (cart) {
    let totalPrice = 0;
    console.log(cart);
    cart_items.innerHTML = "";
    cart.forEach((product, index) => {
        totalPrice += product.price * product.quantity;

        let html = `
            <div class="item_cart">
                    <img src=${product.img} alt="" />
                    <div class="content">
                        <h4>${product.name}</h4>
                        <p class="price_cart">$${product.price * product.quantity}</p>
                        <div class="quantity_control">
                            <button class="decrease_quantity" data-index="${index}">-</button>
                            <span class="quantity">${product.quantity}</span>
                            <button class="Increase_quantity" data-index="${index}">+</button>
                        </div>
                    </div>
                    <button class="delete_item" data-index="${index}">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
            </div>
        `;

        cart_items.insertAdjacentHTML("afterbegin", html);
    });

    const increaseButtons = document.querySelectorAll('.Increase_quantity')
    increaseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemIndex = button.dataset.index;
            increaseQuantity(itemIndex);
        })
    })

    const decreaseButtons = document.querySelectorAll('.decrease_quantity')
    decreaseButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemIndex = button.dataset.index;
            decreaseQuantity(itemIndex);
        })
    })

    const delete_item = document.querySelectorAll(".delete_item");
    delete_item.forEach((button) => {
        button.addEventListener("click", function (e) {
            const itemIndex = button.dataset.index;
            console.log(itemIndex);
            removeItem(itemIndex);
        });
    });

    Count_item_cart.textContent = `${cart.length}`;
    count_item_header.textContent = `${cart.length}`;
    price_cart_total.textContent = `$${totalPrice}`;
};

const increaseQuantity = function(index) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart[index].quantity ++;
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart(cart);
}

const decreaseQuantity = function(index) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if(cart[index].quantity > 1) cart[index].quantity --;
    else return;
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart(cart);
}

const removeItem = function (index) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const removedProduct = cart.splice(index, 1)[0];
    console.log(removedProduct);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart(cart);

    updateButtonsState(removedProduct.id);
};

const updateButtonsState = function (productId) {
    const allMatchingButtons = document.querySelectorAll(
        `.btn_add_cart[data-id="${productId}"]`
    );

    console.log(allMatchingButtons);

    allMatchingButtons.forEach((button) => {
        button.classList.remove("active");
        button.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> add to cart`;
        // updateCart(JSON.parse(localStorage.getItem("cart")) || [])
    });


};

updateCart(JSON.parse(localStorage.getItem("cart")) || []);

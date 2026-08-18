// ==========================================
// سلة المشتريات
// ==========================================

let cart = [];


// عناصر السلة

const cartButton = document.getElementById("cartButton");
const cartBox = document.getElementById("cartBox");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const clearCart = document.getElementById("clearCart");
const orderButton = document.getElementById("orderButton");


// ==========================================
// فتح السلة
// ==========================================

cartButton.addEventListener("click", function () {

    cartBox.classList.add("active");

});


// ==========================================
// إغلاق السلة
// ==========================================

closeCart.addEventListener("click", function () {

    cartBox.classList.remove("active");

});


// ==========================================
// أزرار إضافة للسلة
// ==========================================

const addButtons = document.querySelectorAll(".product-card button");


addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const productCard = button.closest(".product-card");

        const name =
            productCard.querySelector("h3").textContent;

        const priceText =
            productCard.querySelector("strong").textContent;

        const price =
            parseInt(priceText.replace(/[^\d]/g, ""));


        addToCart(name, price);

    });

});


// ==========================================
// إضافة منتج
// ==========================================

function addToCart(name, price) {

    const existingProduct =
        cart.find(function (item) {

            return item.name === name;

        });


    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            name: name,

            price: price,

            quantity: 1

        });

    }


    updateCart();


    // فتح السلة بعد إضافة المنتج

    cartBox.classList.add("active");

}


// ==========================================
// تحديث السلة
// ==========================================

function updateCart() {

    cartItems.innerHTML = "";


    // السلة فارغة

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                السلة فارغة 🛒
            </p>
        `;

        cartCount.textContent = "0";

        cartTotal.textContent = "0 ل.س";

        return;
    }


    let total = 0;

    let totalQuantity = 0;


    cart.forEach(function (item, index) {

        const itemTotal =
            item.price * item.quantity;


        total += itemTotal;

        totalQuantity += item.quantity;


        const cartItem =
            document.createElement("div");

        cartItem.className = "cart-item";


        cartItem.innerHTML = `

            <div class="cart-item-info">

                <h4>
                    ${item.name}
                </h4>

                <div class="cart-item-price">
                    ${item.price.toLocaleString()} ل.س
                </div>

            </div>


            <div class="quantity">

                <button
                    onclick="decreaseQuantity(${index})">
                    -
                </button>

                <span>
                    ${item.quantity}
                </span>

                <button
                    onclick="increaseQuantity(${index})">
                    +
                </button>

            </div>


            <button
                class="remove-item"
                onclick="removeItem(${index})">

                <i class="fa-solid fa-trash"></i>

            </button>

        `;


        cartItems.appendChild(cartItem);

    });


    cartCount.textContent =
        totalQuantity;


    cartTotal.textContent =
        total.toLocaleString() + " ل.س";

}


// ==========================================
// زيادة الكمية
// ==========================================

function increaseQuantity(index) {

    cart[index].quantity++;

    updateCart();

}


// ==========================================
// إنقاص الكمية
// ==========================================

function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }


    updateCart();

}


// ==========================================
// حذف منتج
// ==========================================

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// ==========================================
// حذف جميع المنتجات
// ==========================================

clearCart.addEventListener("click", function () {

    if (cart.length === 0) {

        return;

    }


    const confirmDelete =
        confirm("هل تريد حذف جميع الطلبات من السلة؟");


    if (confirmDelete) {

        cart = [];

        updateCart();

    }

});


// ==========================================
// تأكيد الطلب
// ==========================================

orderButton.addEventListener("click", function () {

    if (cart.length === 0) {

        alert("السلة فارغة، أضف بعض المنتجات أولاً.");

        return;

    }


    let orderText =
        "تم تسجيل طلبك بنجاح!%0A%0A";


    cart.forEach(function (item) {

        orderText +=
            `${item.name} × ${item.quantity}%0A`;

    });


    orderText +=
        `%0Aالإجمالي: ${cartTotal.textContent}`;


    alert(
        "تم تسجيل طلبك بنجاح ✅\n\n" +
        "الإجمالي: " +
        cartTotal.textContent
    );

});
// Global Variables

const canteenName = "RGUKT Campus Canteen";
const gstRate = 5;
const discountRate = 10;

var foodItem = "Chicken Biryani";
let foodPrice = 150;
let foodQuantity = 2;

let cart = [];
let orderId = 1001;


// Common HTML Elements

const cartItems = document.getElementById("cartItems");

const subtotalElement = document.getElementById("subtotal");
const gstAmountElement = document.getElementById("gstAmount");
const discountAmountElement = document.getElementById("discountAmount");
const finalTotalElement = document.getElementById("finalTotal");


// Module 1: Variables and Scope

function exploreScope() {

    console.log("GLOBAL SCOPE");

    console.log("Canteen Name:", canteenName);
    console.log("Food Item:", foodItem);
    console.log("Food Price:", foodPrice);
    console.log("Food Quantity:", foodQuantity);

    console.log("VARIABLE DECLARATIONS");

    var varExample = "Declared using var";
    let letExample = "Declared using let";
    const constExample = "Declared using const";

    console.log(varExample);
    console.log(letExample);
    console.log(constExample);

    console.log("FUNCTION SCOPE");

    function demonstrateFunctionScope() {

        var functionVariable = "I am function scoped";
        console.log(functionVariable);

    }

    demonstrateFunctionScope();

    console.log("BLOCK SCOPE");

    if (true) {

        let blockVariable = "I am block scoped";
        const blockConstant = "I am also block scoped";
        var blockVarVariable = "I am declared using var inside a block";

        console.log(blockVariable);
        console.log(blockConstant);

    }

    console.log(blockVarVariable);

    console.log("LEXICAL SCOPE");

    function outerFunction() {

        let outerVariable = "Variable from outer function";

        function innerFunction() {

            console.log(outerVariable);

        }

        innerFunction();

    }

    outerFunction();

    document.getElementById("scopeOutput").textContent =
        "Variable and scope demonstrations completed. Check the browser console.";

}

document.getElementById("exploreBtn").addEventListener("click", exploreScope);


// Module 2: JavaScript Functions

// Function Declaration

function declarationExample() {

    alert("Function Declaration executed successfully!");

    console.log("Function Declaration executed.");

}

document.querySelector(".dec").addEventListener("click", declarationExample);


// Function Expression

const expressionExample = function () {

    alert("Function Expression executed successfully!");

    console.log("Function Expression executed.");

};

document.querySelector(".exp").addEventListener("click", expressionExample);


// Arrow Function

const arrowExample = () => {

    alert("Arrow Function executed successfully!");

    console.log("Arrow Function executed.");

};

document.querySelector(".arrow").addEventListener("click", arrowExample);


// Anonymous Function

document.querySelector(".anonymous").addEventListener("click", function () {

    alert("Anonymous Function executed successfully!");

    console.log("Anonymous Function executed.");

});


// Immediately Invoked Function Expression

document.querySelector(".iife").addEventListener("click", function () {

    (function () {

        alert("IIFE executed successfully!");

        console.log("Immediately Invoked Function Expression executed.");

    })();

});


// Function with Parameters

function addToCartExample(item, quantity) {

    console.log("Item:", item);
    console.log("Quantity:", quantity);

}

addToCartExample("Biryani", 2);


// Function without Parameters

function welcome() {

    console.log("Welcome to RGUKT Campus Canteen!");

}

welcome();


// Function with Return Value

function calculateBill(price, quantity) {

    return price * quantity;

}

const sampleBill = calculateBill(100, 3);

console.log("Sample Bill:", sampleBill);


// Function without Return value

function showMessage() {

    console.log("Order placed successfully!");

}

showMessage();


// Module 3: JavaScript Events

// Mouse Events

const eventFoodCard = document.getElementById("eventFoodCard");
const eventAddBtn = document.getElementById("eventAddBtn");
const mouseEventOutput = document.getElementById("mouseEventOutput");

eventFoodCard.addEventListener("click", function () {

    mouseEventOutput.textContent =
        "Click event detected on the food card.";

});

eventFoodCard.addEventListener("dblclick", function () {

    mouseEventOutput.textContent =
        "Double-click event detected! Chicken Biryani costs ₹150.";

});

eventFoodCard.addEventListener("mouseover", function () {

    eventFoodCard.style.backgroundColor = "#e4f1e8";

});

eventFoodCard.addEventListener("mouseout", function () {

    eventFoodCard.style.backgroundColor = "white";

});

eventFoodCard.addEventListener("mousedown", function () {

    mouseEventOutput.textContent = "Mouse button pressed.";

});

eventFoodCard.addEventListener("mouseup", function () {

    mouseEventOutput.textContent = "Mouse button released.";

});

eventFoodCard.addEventListener("mousemove", function (event) {

    mouseEventOutput.textContent =
        "Mouse Position: X = " + event.offsetX +
        ", Y = " + event.offsetY;

});


// Add to Cart Using Mouse Event

eventAddBtn.addEventListener("click", function () {

    addItemToCart("Chicken Biryani", 150);

    mouseEventOutput.textContent =
        "Chicken Biryani added to the shopping cart!";

});


// Test Mouse Events

document.getElementById("testMouseBtn").addEventListener("click", function () {

    mouseEventOutput.textContent =
        "Try clicking, double-clicking and moving your mouse over the food card.";

});


// Keyboard Events

const foodSearch = document.getElementById("foodSearch");
const keyboardEventOutput = document.getElementById("keyboardEventOutput");

foodSearch.addEventListener("keydown", function (event) {

    keyboardEventOutput.textContent =
        "Key Pressed: " + event.key;

});

foodSearch.addEventListener("keyup", function (event) {

    keyboardEventOutput.textContent =
        "Key Released: " + event.key;

    const searchValue = foodSearch.value.trim().toLowerCase();

    const foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(function (card) {

        const itemName = card.querySelector("h3").textContent.toLowerCase();

        card.style.display = itemName.includes(searchValue) ? "" : "none";

    });

});

document.getElementById("testKeyboardBtn").addEventListener("click", function () {

    foodSearch.focus();

    keyboardEventOutput.textContent =
        "Type a food item to test keyboard events and search the menu.";

});


// Form Events

const eventOrderForm = document.getElementById("eventOrderForm");

const customerNameInput = document.getElementById("customerName");
const foodCategory = document.getElementById("foodCategory");
const foodQuantityInput = document.getElementById("foodQuantity");

const formEventOutput = document.getElementById("formEventOutput");

customerNameInput.addEventListener("input", function () {

    formEventOutput.textContent =
        "Customer Name: " + customerNameInput.value;

});

customerNameInput.addEventListener("focus", function () {

    formEventOutput.textContent =
        "Customer name field selected.";

});

customerNameInput.addEventListener("blur", function () {

    formEventOutput.textContent =
        "Customer name field lost focus.";

});

foodCategory.addEventListener("change", function () {

    formEventOutput.textContent =
        "Selected Category: " + foodCategory.value;

});

foodQuantityInput.addEventListener("input", function () {

    formEventOutput.textContent =
        "Selected Quantity: " + foodQuantityInput.value;

});

eventOrderForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = customerNameInput.value.trim();
    const category = foodCategory.value;
    const quantity = Number(foodQuantityInput.value);

    if (
        name === "" ||
        category === "" ||
        !Number.isInteger(quantity) ||
        quantity < 1
    ) {

        formEventOutput.textContent =
            "Please enter valid order details.";

        return;

    }

    formEventOutput.textContent =
        "Order Details: " + name +
        " | Category: " + category +
        " | Quantity: " + quantity;

});

document.getElementById("testFormBtn").addEventListener("click", function () {

    customerNameInput.focus();

    formEventOutput.textContent =
        "Interact with the form fields to test form events.";

});


// Window and Document Events

const windowEventOutput = document.getElementById("windowEventOutput");

document.addEventListener("DOMContentLoaded", function () {

    windowEventOutput.textContent =
        "DOMContentLoaded: HTML document has been parsed successfully.";

});

window.addEventListener("load", function () {

    console.log("Load event: All page resources have loaded.");

});

window.addEventListener("resize", function () {

    windowEventOutput.textContent =
        "Window Resized | Width: " + window.innerWidth +
        "px | Height: " + window.innerHeight + "px";

});

window.addEventListener("scroll", function () {

    windowEventOutput.textContent =
        "Page Scroll Position: " + Math.round(window.scrollY) + "px";

});


// Module 4: Event Handling and Event Triggers

// Inline Event Handling

function showInlineMessage() {

    document.getElementById("inlineEventOutput").textContent =
        "Inline event handler executed successfully!";

}

window.showInlineMessage = showInlineMessage;

document.getElementById("inlineEventBtn").setAttribute(
    "onclick",
    "showInlineMessage()"
);


// DOM Event Property

const domEventBtn = document.getElementById("domEventBtn");

domEventBtn.onclick = function () {

    document.getElementById("domEventOutput").textContent =
        "DOM onclick event property executed successfully!";

};


// addEventListener()

const listenerEventBtn = document.getElementById("listenerEventBtn");

const listenerEventOutput = document.getElementById("listenerEventOutput");

function listenerMessage() {

    listenerEventOutput.textContent =
        "addEventListener() executed successfully!";

}

listenerEventBtn.addEventListener("click", listenerMessage);


// removeEventListener()

const removeEventBtn = document.getElementById("removeEventBtn");

const removeEventOutput = document.getElementById("removeEventOutput");

function removableMessage() {

    removeEventOutput.textContent =
        "Event listener executed and removed successfully!";

    removeEventBtn.removeEventListener("click", removableMessage);

}

removeEventBtn.addEventListener("click", removableMessage);


// Programmatically Triggering Events

// click() Method

const autoAddBtn = document.getElementById("autoAddBtn");

autoAddBtn.addEventListener("click", function () {

    eventAddBtn.click();

    document.getElementById("autoAddOutput").textContent =
        "Add to Cart button was triggered automatically using click()!";

});


// dispatchEvent()

const triggerEventBtn = document.getElementById("triggerEventBtn");

const triggerEventOutput = document.getElementById("triggerEventOutput");

cartItems.addEventListener("itemAdded", function () {

    triggerEventOutput.textContent =
        "Custom itemAdded event received! The cart update event was successfully triggered.";

    console.log("itemAdded event received by the shopping cart.");

});

triggerEventBtn.addEventListener("click", function () {

    const itemEvent = new Event("itemAdded");

    cartItems.dispatchEvent(itemEvent);

});


// Custom Events

const customEventBtn = document.getElementById("customEventBtn");

const customEventOutput = document.getElementById("customEventOutput");

document.addEventListener("orderPlaced", function (event) {

    customEventOutput.textContent =
        "Custom Event Received | Order ID: " +
        event.detail.orderId +
        " | Status: " + event.detail.status;

});

customEventBtn.addEventListener("click", function () {

    const orderEvent = new CustomEvent("orderPlaced", {

        detail: {
            orderId: orderId,
            status: "Success"
        }

    });

    document.dispatchEvent(orderEvent);

});


// Module 5: JavaScript Popup Boxes

// Alert Box

document.getElementById("alertBtn").addEventListener("click", function () {

    alert("Welcome to RGUKT Campus Canteen!");

});


// Confirm Box

document.getElementById("confirmBtn").addEventListener("click", function () {

    const result = confirm("Do you want to confirm your order?");

    if (result) {

        alert("Order Confirmed!");

        console.log("Order Confirmed.");

    } else {

        alert("Order Cancelled!");

        console.log("Order Cancelled.");

    }

});


// Prompt Box

document.getElementById("promptBtn").addEventListener("click", function () {

    const name = prompt("Please enter your name:");

    if (name === null) {

        document.getElementById("promptOutput").textContent =
            "Name entry cancelled.";

    } else if (name.trim() === "") {

        document.getElementById("promptOutput").textContent =
            "Please enter a valid name.";

    } else {

        document.getElementById("promptOutput").textContent =
            "Welcome, " + name.trim() + "!";

    }

});


// Campus Canteen Ordering System

// Add Item to Cart

function addItemToCart(name, price) {

    const existingItem = cart.find(function (item) {

        return item.name === name;

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            name: name,
            price: price,
            quantity: 1

        });

    }

    updateCart();

}


// Add to Cart Buttons

const addCartButtons = document.querySelectorAll(".add-cart-btn");

addCartButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        addItemToCart(name, price);

    });

});


// Update Shopping Cart Display

function updateCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<tr><td colspan="5">Your cart is empty.</td></tr>';

        updateBill();

        return;

    }

    cart.forEach(function (item, index) {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = item.name;

        const priceCell = document.createElement("td");
        priceCell.textContent = "₹" + item.price.toFixed(2);

        const quantityCell = document.createElement("td");

        const decreaseButton = document.createElement("button");
        decreaseButton.textContent = "-";

        decreaseButton.addEventListener("click", function () {

            changeQuantity(index, -1);

        });

        const quantityText = document.createElement("span");
        quantityText.textContent = " " + item.quantity + " ";

        const increaseButton = document.createElement("button");
        increaseButton.textContent = "+";

        increaseButton.addEventListener("click", function () {

            changeQuantity(index, 1);

        });

        quantityCell.appendChild(decreaseButton);
        quantityCell.appendChild(quantityText);
        quantityCell.appendChild(increaseButton);

        const subtotalCell = document.createElement("td");

        subtotalCell.textContent =
            "₹" + (item.price * item.quantity).toFixed(2);

        const actionCell = document.createElement("td");

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function () {

            removeItem(index);

        });

        actionCell.appendChild(removeButton);

        row.appendChild(nameCell);
        row.appendChild(priceCell);
        row.appendChild(quantityCell);
        row.appendChild(subtotalCell);
        row.appendChild(actionCell);

        cartItems.appendChild(row);

    });

    updateBill();

}


// Change Quantity

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCart();

}


// Remove Item

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// Calculate GST

function calculateGST(amount) {

    return amount * gstRate / 100;

}


// Calculate Discount

function calculateDiscount(amount) {

    if (amount >= 500) {

        return amount * discountRate / 100;

    }

    return 0;

}


// Update Bill

function updateBill() {

    let subtotal = 0;

    cart.forEach(function (item) {

        subtotal += item.price * item.quantity;

    });

    const gst = calculateGST(subtotal);

    const discount = calculateDiscount(subtotal);

    const finalTotal = subtotal + gst - discount;

    subtotalElement.textContent = subtotal.toFixed(2);

    gstAmountElement.textContent = gst.toFixed(2);

    discountAmountElement.textContent = discount.toFixed(2);

    finalTotalElement.textContent = finalTotal.toFixed(2);

}


// Place Order

document.getElementById("placeOrderBtn").addEventListener("click", function () {

    if (cart.length === 0) {

        alert("Your shopping cart is empty. Please add food items first.");

        return;

    }

    const confirmation = confirm("Do you want to confirm your order?");

    if (!confirmation) {

        document.getElementById("orderOutput").textContent =
            "Order cancelled.";

        return;

    }

    const name = prompt("Please enter your name:");

    if (name === null || name.trim() === "") {

        document.getElementById("orderOutput").textContent =
            "Order cancelled. A valid customer name is required.";

        return;

    }

    let totalItems = 0;
    let subtotal = 0;

    cart.forEach(function (item) {

        totalItems += item.quantity;

        subtotal += item.price * item.quantity;

    });

    const gst = calculateGST(subtotal);

    const discount = calculateDiscount(subtotal);

    const finalTotal = subtotal + gst - discount;

    const currentOrderId = orderId;

    const orderEvent = new CustomEvent("orderPlaced", {

        detail: {
            orderId: currentOrderId,
            status: "Success"
        }

    });

    document.dispatchEvent(orderEvent);

    document.getElementById("orderOutput").textContent =
        "Thank you, " + name.trim() +
        "! Order #" + currentOrderId +
        " placed successfully. Total Items: " + totalItems +
        ". Final Bill: ₹" + finalTotal.toFixed(2);

    alert(
        "Order placed successfully!\n\n" +
        "Customer: " + name.trim() + "\n" +
        "Order ID: " + currentOrderId + "\n" +
        "Total Items: " + totalItems + "\n" +
        "Subtotal: ₹" + subtotal.toFixed(2) + "\n" +
        "GST: ₹" + gst.toFixed(2) + "\n" +
        "Discount: ₹" + discount.toFixed(2) + "\n" +
        "Final Bill: ₹" + finalTotal.toFixed(2)
    );

    orderId++;

    cart = [];

    updateCart();

});


// Initialize Application

(function () {

    console.log("Campus Canteen Application Initialized.");

    console.log("Canteen Name:", canteenName);

    console.log("GST Rate:", gstRate + "%");

    updateCart();

})();


// Typer writer

const welcomeWriter = new Typewriter("#welcome-text",
    {
        loop: true,
        delay: 50,
        deleteSpeed: 40,
        cursor: "|"
    }
);

welcomeWriter.typeString("Welcome to Interactive-JS!")
.pauseFor(1300).deleteAll().typeString("Welcome to RGUKT Canteen!")
.pauseFor(1300).deleteAll().start();

const introPara = new Typewriter("#intro-para",
    {
        loop: false,
        delay : 60,
        cursor : ">>"
    }
)

introPara.typeString("Learn JavaScript by exploring interactive demonstrations \
    and building a Campus Canteen Ordering System.")
    .callFunction(() => {
        document.querySelector("#intro-para .Typewriter__cursor").style.display = "none";
    }).start()


// Particles

particlesJS("home-particles",
    {
        particles:{
            number:{
                value: 200,density:{
                    enable:true,value_area: 700
                }
            },
            color:{ value:"#18492f"},
            shape:{ type:"polygon"},
            opacity:{value: 0.5 },
            size:{ value: 3, random: true},
            line_linked: {
                enable: false,
                distance: 160,
            },
            move:{
                enable:true,
                speed: 1,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out"
            }
        },
        interactivity:{
            detect_on: "window",
            events:{
                onhover:{
                    enable: true, mode: "repulse"
                },
                onclick:{
                    enable: true,
                    mode: "push"
                },
                resize: true
            },
            modes:{
                repulse:{
                    distance: 50, duration: 0.6
                },
                push:{
                    particles_nb: 5
                }
            }
        },
        retina_detect: true
    }
);

// AOS

AOS.init({
    duration: 900,
    once: false,
    offset: 250,
    easing: "ease-out-cubic"
});
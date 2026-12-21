// Module 1

const canteenName = "RGUKT Canteen";
const foodItem = "Cake";
let price = 60;
let quantity = 2;

function exploreScope(){
    console.log("===== CANTEEN DETAILS =====");
    console.log(canteenName);
    console.log(foodItem);
    console.log(price);
    console.log(quantity);

    // Variable declarations
    console.log("===== VARIABLES =====");

    var foodItem = "Masala Dosa"; // local variable
    console.log("local variable")
    console.log(foodItem);

    // Global scope
    console.log("===== GLOBAL SCOPE =====");

    function displayCanteen() {
        console.log(canteenName);
    }

    displayCanteen();

    // Function scope
    console.log("===== FUNCTION SCOPE =====");

    function calculateBill() {
        let total = price * quantity;
        console.log("Total:", total);
    }

    calculateBill();

    // Block scope
    console.log("===== BLOCK SCOPE =====");

    if (true) {
        let quantity = 3;
        console.log("Updated quantity:", quantity);
    }

    console.log("Original quantity:", quantity);

    // Lexical scope
    console.log("===== LEXICAL SCOPE =====");

    function cart() {
        var quantity = 4;
        function displayCart() {
            console.log(foodItem, price, quantity);
        }

        displayCart();
    }

    cart();
}

document.getElementById("exploreBtn").addEventListener("click", exploreScope);


// Module 2
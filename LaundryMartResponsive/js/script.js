/* *********************
        ADD TO CART
**********************/

const tbody = document.getElementById("cart-body");
const addButtons = document.getElementsByClassName("add-item");
const removeButtons = document.getElementsByClassName("remove-item");

const totalPrice = document.getElementById("total-price");
let cart = [];

function updateCart() {

    tbody.innerHTML = "";

    if (cart.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="3">No Added Items</td>
            </tr>
        `;
        totalPrice.textContent = "0";
        return;
    }

    let total = 0;

    // When item is added to cart
    for (let i = 0; i < cart.length; i++) {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${i + 1}</td>
            <td>${cart[i].name}</td>
            <td>₹${cart[i].price}</td>
        `;
        tbody.appendChild(row);
        total = total + cart[i].price;
    }
    totalPrice.textContent = total;
}


/* Add Item */

for (let i = 0; i < addButtons.length; i++) {
    addButtons[i].addEventListener("click", function () {
        const li = this.closest("li");
        const itemName = li.dataset.name;
        const itemPrice = Number(li.dataset.price);

        // Check if item already exists
        let exists = false;

        for (let j = 0; j < cart.length; j++) {
            if (cart[j].name === itemName) {
                exists = true;
                break;
            }
        }
        if (exists) {
            return;
        }

        // Add item
        cart.push({
            name: itemName,
            price: itemPrice
        });

        // Change buttons
        this.style.display = "none";
        li.getElementsByClassName("remove-item")[0].style.display = "inline-block";

        updateCart();

    });

}


/* Remove Item */

for (let i = 0; i < removeButtons.length; i++) {

    removeButtons[i].addEventListener("click", function () {

        const li = this.closest("li");
        const itemName = li.dataset.name;

        // Remove item using splice()
        for (let j = 0; j < cart.length; j++) {

            if (cart[j].name === itemName) {
                cart.splice(j, 1);
                break;
            }

        }
        // Change buttons
        this.style.display = "none";
        li.getElementsByClassName("add-item")[0].style.display = "inline-block";
        updateCart();
    });
}
updateCart();


 

/* *********************
        EMAIL 
  **********************/

const bookingForm = document.getElementById("booking-form");

bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (cart.length == 0) {
        alert("Please add at least one service.");
        return;
    }
 
    const customerName = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    if (customerName == "") {
        alert("Enter your name");
        return;
    }

    if (email == "") {
        alert("Enter your email");
        return;
    }

    if (phone == "") {
        alert("Enter phone number");
        return;
    }

    let services = "";
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        services = services + cart[i].name;
        if (i < cart.length - 1) {
            services = services + ", ";
        }
        total = total + cart[i].price;
    }

    const params = {
        name: customerName,
        email: email,
        phone: phone,
        services: services,
        total: total
    };

    // Send email
    emailjs.send(
        "service_0ha3b9h",
        "template_8dvsf39",
        params
    )
    .then(function () {
        alert("Booking Successful!");
        setTimeout(function () {
            location.reload();
        }, 1000);
    })
    .catch(function () {
        alert("Failed to send email.");
    });
});
/* *********************
    NUMBER ANIMATION 
  **********************/

// Counter Animation
const counters=document.querySelectorAll(".counter");
const speed=100;

counters.forEach(counter=>{
    const update=()=>{
        const target=+counter.dataset.target;
        const count=+counter.innerText;
        const increment=Math.ceil(target/speed);
        if(count<target){
            counter.innerText=count+increment;
            setTimeout(update,20);
        }else{
            counter.innerText=target;
        }
    };
    update();
});

const achievement=document.querySelector("#achivements");
const observer=new IntersectionObserver(entries=>{
    if(entries[0].isIntersecting){
        document.querySelectorAll(".counter").forEach(counter=>{
            const target=+counter.dataset.target;
            let count=0;
            const timer=setInterval(()=>{
                count++;
                counter.innerText=count;
                if(count>=target){
                    clearInterval(timer);
                }
            },15);
        });
        observer.disconnect();
    }
});
observer.observe(achievement);

/* *********************
        ADD TO CART 
  **********************/


//  Add to Cart
const addButtons = document.querySelectorAll(".add-item");
const removeButtons = document.querySelectorAll(".remove-item");

const tbody = document.querySelector("#cart tbody");
const totalPrice = document.getElementById("total-price");

let cart = [];

// Update Cart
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

    cart.forEach((item, index) => {

        total += item.price;

        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.name}</td>
                <td>₹${item.price}</td>
            </tr>
        `;
    });

    totalPrice.textContent = total;
}

// Add Item
addButtons.forEach((button) => {

    button.addEventListener("click", function () {
        const li = this.closest("li");
        const name = li.dataset.name;
        const price = Number(li.dataset.price);

        // Prevent duplicate items
        const alreadyAdded = cart.find(item => item.name === name);
        if (alreadyAdded) {
            return;
        }
        cart.push({
            name,
            price
        });
        this.style.display = "none";
        li.querySelector(".remove-item").style.display = "inline-block";
        updateCart();
    });
});

// Remove Item
removeButtons.forEach((button) => {
    button.addEventListener("click", function () {
        const li = this.closest("li");
        const name = li.dataset.name;
        cart = cart.filter(item => item.name !== name);
        this.style.display = "none";
        li.querySelector(".add-item").style.display = "inline-block";
        updateCart();
    });

});


/* *********************
        EMAIL 
  **********************/
const bookingForm = document.getElementById("booking-form");
bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if(cart.length===0){
        alert("Please add at least one service.");
        return;
    }
    const customerName=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const phone=document.getElementById("phone").value;
    const services=cart.map(item=>item.name).join(", ");
    const total=cart.reduce((sum,item)=>sum+item.price,0);
    const params={
        name:customerName,
        email:email,
        phone:phone,
        services:services,
        total:total
    };
// console.log(params);
    emailjs.send(
        "service_0ha3b9h",
        "template_8dvsf39",
        params
    )

    .then(function(){
        alert("Booking Successful!");
        bookingForm.reset();
        cart=[];
        updateCart();
        document.querySelectorAll(".remove-item").forEach(btn=>{
            btn.style.display="none";
        });
        document.querySelectorAll(".add-item").forEach(btn=>{
            btn.style.display="inline-block";
        });
    })
    .catch(function(error){
        alert("Failed to send email.");
        console.log(error);
    });
});
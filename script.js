// ===== Buyurtma tugmasi =====
const orderBtn = document.getElementById("orderBtn");

orderBtn.addEventListener("click", function () {
    alert("Buyurtmangiz qabul qilindi! Tez orada siz bilan bog'lanamiz.");
});

// ===== Menyu tugmalari =====
const menuButtons = document.querySelectorAll(".card button");

menuButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const card = button.parentElement;
        const foodName = card.querySelector("h3").textContent;
        const price = card.querySelector("p").textContent;

        alert(
            "Tanlangan taom:\n\n" +
            foodName +
            "\nNarxi: " +
            price
        );
    });
});
;

// ===== Galereya rasmi bosilganda =====
const images = document.querySelectorAll(".gallery img");

images.forEach(function (img) {
    img.addEventListener("click", function () {
        window.open(img.src, "_blank");
    });
});

// ===== Header fonini o'zgartirish =====
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");

    if (window.scrollY > 80) {
        header.style.background = "#000";
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,.4)";
    } else {
        header.style.background = "#111";
        header.style.boxShadow = "none";
    }
});

// ===== Kartalar animatsiyasi =====
const cards = document.querySelectorAll(".card");

cards.forEach(function (card) {
    card.addEventListener("mouseenter", function () {
        card.style.transform = "translateY(-12px)";
    });

    card.addEventListener("mouseleave", function () {
        card.style.transform = "translateY(0)";
    });
});

// ===== Sahifa yuklanganda =====
window.addEventListener("load", function () {
    console.log("Royal Restaurant sayti ishga tushdi.");
});





























// ===== Savatcha =====
let cart = [];
let cartCount = 0;

const cartElement = document.getElementById("cartCount");

menuButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        const card = button.parentElement;

        const foodName = card.querySelector("h3").innerText;

        cart.push(foodName);

        cartCount++;

        if (cartElement) {
            cartElement.innerText = cartCount;
        }

        console.log(cart);
    });
});


// ===== Like =====
const likes = document.querySelectorAll(".like-btn");

likes.forEach(function (btn) {

    btn.addEventListener("click", function () {

        if (btn.innerHTML == "🤍") {

            btn.innerHTML = "❤️";

        } else {

            btn.innerHTML = "🤍";

        }

    });

});


// ===== Search =====
const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let text = searchInput.value.toLowerCase();

        cards.forEach(function (card) {

            let title = card.querySelector("h3").innerText.toLowerCase();

            if (title.indexOf(text) > -1) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}


// ===== Dark Mode =====

const darkBtn = document.getElementById("darkMode");

if (darkBtn) {

    darkBtn.onclick = function () {

        document.body.classList.toggle("dark");

    }

}


// ===== Scroll Top =====

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.style.position = "fixed";
topBtn.style.right = "20px";
topBtn.style.bottom = "20px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.borderRadius = "50%";
topBtn.style.border = "none";
topBtn.style.background = "#ff9800";
topBtn.style.color = "white";
topBtn.style.fontSize = "22px";
topBtn.style.display = "none";
topBtn.style.cursor = "pointer";

document.body.appendChild(topBtn);

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


// ===== Menu Animation =====

cards.forEach(function (card) {

    card.style.opacity = "0";

    card.style.transform = "translateY(50px)";

});

window.addEventListener("scroll", function () {

    cards.forEach(function (card) {

        let top = card.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

            card.style.transition = ".8s";

        }

    });

})










// ===== Maxsus Taomlar =====

const foodButtons = document.querySelectorAll(".food button");

let total = 0;

foodButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const food = this.parentElement;

        const name = food.querySelector("h3").innerText;
        const price = food.querySelector("p").innerText;

        total++;

        alert(
            "✅ Savatga qo'shildi!\n\n" +
            "Taom: " + name +
            "\nNarxi: " + price +
            "\n\nSavatdagi mahsulotlar: " + total
        );

    });

});


// ===== Tugma animatsiyasi =====

foodButtons.forEach(function (button) {

    button.addEventListener("mouseenter", function () {

        this.style.transform = "scale(1.05)";

    });

    button.addEventListener("mouseleave", function () {

        this.style.transform = "scale(1)";

    });

});


// ===== Sahifa yuklanganda =====

window.addEventListener("load", function () {

    console.log("Restaurant sayti tayyor!");

});






















const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    const text = `🍽 Yangi buyurtma

👤 Ism: ${name}

📞 Telefon: ${phone}

📝 Buyurtma:
${message}`;

    fetch("http://localhost:3000/send", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            text: text
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert("✅ Buyurtma yuborildi!");
            form.reset();
        } else {
            alert("❌ Server xatosi!");
        }
    })
    .catch(err => {
        console.error(err);
        alert("Serverga ulanib bo'lmadi.");
    });

});
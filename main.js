// Menuga o'tish
const menuBtn = document.getElementById("menuBtn");

menuBtn.addEventListener("click", () => {
    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });
});

// Savat
let cart = [];

const buttons = document.querySelectorAll(".card button");

buttons.forEach((button) => {
    button.addEventListener("click", () => {

        const card = button.parentElement;

        const food = card.querySelector("h3").innerText;
        const price = card.querySelector("p").innerText;

        cart.push({
            food,
            price
        });

        alert(`${food} savatga qo'shildi!\n\nJami: ${cart.length} ta`);
    });
});

// Buyurtma yuborish
const form = document.getElementById("orderForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    const name = inputs[0].value;
    const phone = inputs[1].value;
    const message = inputs[2].value;

    let order = `🍽️ Yangi buyurtma

👤 Ism: ${name}
📞 Telefon: ${phone}

🛒 Savat:
`;

    if (cart.length === 0) {
        order += "Savat bo'sh";
    } else {
        cart.forEach((item, index) => {
            order += `${index + 1}. ${item.food} - ${item.price}\n`;
        });
    }

    order += `\n📝 Izoh:\n${message}`;

 fetch("/order", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name,
        phone,
        message,
        cart
    })
})
.then(() => {
    alert("Buyurtmangiz Telegram botga yuborildi!");
    form.reset();
    cart = [];
})
.catch(() => {
    alert("Xatolik yuz berdi!");
});

});



































// =============================
// Scroll Top
// =============================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};






// =============================
// Kartalar animatsiyasi
// =============================

const cards=document.querySelectorAll(".card");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(60px)";
card.style.transition="1s";

observer.observe(card);

});
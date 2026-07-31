// ==============================
// Menuga o'tish
// ==============================

const menuBtn = document.getElementById("menuBtn");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

    document.getElementById("menu").scrollIntoView({
        behavior:"smooth"
    });

});

}


// ==============================
// Savat
// ==============================

let cart = [];

const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");


function updateCart(){

    if(!cartItems || !totalPrice) return;

    cartItems.innerHTML="";


    if(cart.length === 0){

        cartItems.innerHTML="<p>Savat bo'sh</p>";

        totalPrice.innerHTML="Jami: 0 so'm";

        return;
    }


    let total=0;


    cart.forEach((item,index)=>{


        let div=document.createElement("div");


        div.style.display="flex";
        div.style.justifyContent="space-between";
        div.style.marginBottom="10px";


        div.innerHTML=`

        <span>
        ${item.food} - ${item.price}
        </span>

        <button onclick="removeItem(${index})">
        ❌
        </button>

        `;


        cartItems.appendChild(div);


        total += Number(
            item.price.replace(/\D/g,"")
        );


    });


    totalPrice.innerHTML =
    `Jami: ${total.toLocaleString()} so'm`;

}



function removeItem(index){

    cart.splice(index,1);

    updateCart();

}



// ==============================
// Mahsulot qo'shish
// ==============================


const buttons=document.querySelectorAll(".card button");


buttons.forEach(button=>{


button.addEventListener("click",()=>{


    const card=button.parentElement;


    const food=
    card.querySelector("h3").innerText;


    const price=
    card.querySelector("p").innerText;



    cart.push({

        food,
        price

    });


    updateCart();


    alert(
        food+" savatga qo'shildi!"
    );


});


});



// ==============================
// Buyurtma yuborish
// ==============================


const form=document.getElementById("orderForm");


if(form){


form.addEventListener("submit",(e)=>{


e.preventDefault();



const inputs=form.querySelectorAll(
"input, textarea"
);



const name=inputs[0].value;

const phone=inputs[1].value;

const message=inputs[2].value;



fetch("http://localhost:3000/order",{


method:"POST",


headers:{


"Content-Type":"application/json"


},


body:JSON.stringify({

name,
phone,
message,
cart

})


})


.then(async res=>{


if(!res.ok){


let error=await res.text();

throw new Error(error);


}



alert(
"✅ Buyurtma yuborildi!"
);



form.reset();


cart=[];


updateCart();



})


.catch(err=>{


console.log(err);


alert(
"❌ Buyurtma yuborishda xatolik!"
);


});



});


}




// ==============================
// Tepaga qaytish
// ==============================


const topBtn=document.getElementById("topBtn");


if(topBtn){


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


}



// ==============================
// Kartalar animatsiyasi
// ==============================


const cards=document.querySelectorAll(".card");


const observer=new IntersectionObserver(entries=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.style.opacity="1";

entry.target.style.transform=
"translateY(0)";


}


});


});



cards.forEach(card=>{


card.style.opacity="0";

card.style.transform=
"translateY(50px)";

card.style.transition="1s";


observer.observe(card);


});



// ==============================
// Boshlanish
// ==============================

updateCart();
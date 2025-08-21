let products = [
  {
    id: 1,
    title: "SOLITAIRE",
    image: "./images/p1.png",
    price: 1200,
    desc: "Trendy models of our experts, for the love of your life selected",
  },
  {
    id: 2,
    title: "SOLIRE",
    image: "./images/p2.png",
    price: 10000,
    desc: "Trendy models of our expere love of your life selected",
  },
  {
    id: 3,
    title: "SOLITAE",
    image: "./images/p1.png",
    price: 1200,
    desc: "Trendy models of our experts, for the your life selected",
  },
  {
    id: 4,
    title: "SOLITAI",
    image: "./images/p2.png",
    price: 10000,
    desc: "Trendy models of our experhe love of your life selected",
  },
];
let ceategoru = document.querySelector(".products");
let show = products.map((data) => {
  return `                <div class="cart">
                    <img src="${data.image}" alt="">
                    <span class="name">${data.title}</span>
                    <p>${data.desc}</p>
                    <button>Discover now</button>
                </div>`;
});
ceategoru.innerHTML = show.join("");
let produc = [
  {
    id: 1,
    title: "123GOLD",
    image: "./images/c1.png",
    price: 1200,
    desc: "Gold 585 | 0,100 ct. | tw, si € 365,-",
  },
  {
    id: 2,
    title: "123GOLD",
    image: "./images/c2.png",
    price: 1200,
    desc: "Gold 585 | 0,100 ct. | tw, si € 365,-",
  },
  {
    id: 3,
    title: "123GOLD",
    image: "./images/c1.png",
    price: 1200,
    desc: "Gold 585 | 0,100 ct. | tw, si € 365,-",
  },
  {
    id: 4,
    title: "123GOLD",
    image: "./images/c1.png",
    price: 1200,
    desc: "Gold 585 | 0,100 ct. | tw, si € 365,-",
  },  {
    id: 5,
    title: "123GOLD",
    image: "./images/c1.png",
    price: 1200,
    desc: "Gold 585 | 0,100 ct. | tw, si € 365,-",
  },

];
let ceategor = document.querySelector(".produc");
let shop = produc.map((data) => {
   return`                <div class="cat">
                <img src="${data.image}" alt=""><br>
                <span class="nams">${data.title}</span>
                <p>${data.desc}</p>
                </div><br>`

});
ceategor.innerHTML =shop.join("");
let produc2 = [
  {
     id: 1,
    title: "123GOLD",
    image: "./images/c1.png",
    price: 1200,
    desc: "Gold 585 | 0,100 ct. | tw, si € 365,-",
  },
    {
     id: 2,
    title: "123GOLD",
    image: "./images/c1.png",
    price: 1200,
    desc: "Gold 585 | 0,100 ct. | tw, si € 365,-",
  },
    {
     id: 3,
    title: "123GOLD",
    image: "./images/c1.png",
    price: 1200,
    desc: "Gold 585 | 0,100 ct. | tw, si € 365,-",
  },
    {
     id: 4,
    title: "123GOLD",
    image: "./images/c1.png",
    price: 1200,
    desc: "Gold 585 | 0,100 ct. | tw, si € 365,-",
  },
    {
     id: 5,
    title: "123GOLD",
    image: "./images/c1.png",
    price: 1200,
    desc: "Gold 585 | 0,100 ct. | tw, si € 365,-",
  },
]
let ceategor2 = document.querySelector(".produc2");
let shop2 = produc2.map((data) => {
   return`   <div class="cat2">
                <img src="./images/c1.png" alt=""><br>
                <span class="nams2">123GOLD</span>
                <p>Gold 585 | 0,100 ct. | tw, si € 365,-</p>
                </div>           `
});
ceategor2.innerHTML =shop2.join("");
// _________________________________________________________________________
let open = document.querySelector(".open")
let close = document.querySelector(".close")
let modal = document.querySelector(".modal")

open.onclick = function(){
  modal.style.display = "block"}
close.onclick = function(){
  modal.style.display = "none"}

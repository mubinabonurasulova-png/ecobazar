const product = document.querySelector(".card");
const search = document.querySelector("input");

const products = [
  {
    name: "Red Chilli",
    price: "$14.99",
    image: "./img/1.svg",
  },
  {
    name: "Big Potatos",
    price: "$14.99",
    image: "./img/2.svg",
  },
  {
    name: "Chanise Cabbage",
    price: "$14.99",
    image: "./img/3.svg",
  },
  {
    name: "Ladies Finger",
    price: "$14.99",
    image: "./img/4.svg",
  },
  {
    name: "Red Tomato",
    price: "$14.99",
    image: "./img/5.svg",
  },
  {
    name: "Eggplant",
    price: "$14.99",
    image: "./img/6.svg",
  },
  {
    name: "Fresh Cauliflower",
    price: "$14.99",
    image: "./img/7.svg",
  },
  {
    name: "Green Apple",
    price: "$14.99",
    image: "./img/8.svg",
  },
];

const products2 = [
  {
    name: "Fresh Mango",
    price: "$14.99",
    image: "./img/11.svg",
  },
  {
    name: "Green Capsicum",
    price: "$14.99",
    image: "./img/22.svg",
  },
  {
    name: "Green Chilli",
    price: "$14.99",
    image: "./img/33.svg",
  },
  {
    name: "Green Cucumber",
    price: "$14.99",
    oldPrice: "$20.99",
    image: "./img/44.svg",
    badge: "Sale 50%",
  },
  {
    name: "Green Lettuce",
    price: "$14.99",
    image: "./img/4.svg",
  },
  {
    name: "Green Lettuce",
    price: "$14.99",
    image: "./img/66.svg",
  },
  {
    name: "Ladies Finger",
    price: "$14.99",
    image: "./img/77.svg",
  },
  {
    name: "Green Capsicum",
    price: "$14.99",
    image: "./img/88.svg",
  },
];

function renderProducts(arr) {
  product.innerHTML = "";

  arr.forEach((pro) => {
    product.innerHTML += `
      <div class="card-item">
        <img src="${pro.image}" alt="${pro.name}">
        <h3>${pro.name}</h3>
        <p>${pro.price}</p>
      </div>
    `;
  });
}

//======================================================================

const leftBtn = document.querySelector(".left");
const rightBtn = document.querySelector(".right");

rightBtn.addEventListener("click", () => {
  renderProducts(products2);
});

leftBtn.addEventListener("click", () => {
  renderProducts(products);
});

renderProducts(products);

//========================================================================

search.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase().trim();

  const filteredUS = products.filter((pro) => {
    return pro.name.toLowerCase().includes(query);
  });

  product.innerHTML = "";

  renderProducts(filteredUS);
});

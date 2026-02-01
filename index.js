document.addEventListener("DOMContentLoaded", () => {

  const menu = [
    {
      name: "CHEESE PIZZA",
      price: "$18.00",
      img: "food6.png",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    },
    {
      name: "KOFTA MEAT",
      price: "$40.00",
      img: "food1.jpg",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    },
    {
      name: "SPANISH PIES",
      price: "$14.00",
      img: "food2.png",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    },
    {
      name: "CHEESE TOST",
      price: "$6.00",
      img: "food3.png",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    },
    {
      name: "CHEESE TOST",
      price: "$6.00",
      img: "food4.png",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    },
    {
      name: "CHEESE TOST",
      price: "$6.00",
      img: "food5.png",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    },
    {
      name: "CHEESE TOST",
      price: "$6.00",
      img: "food6.png",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    },
    {
      name: "CHEESE TOST",
      price: "$6.00",
      img: "food7.jpeg",
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    },

  ];

  const menuContainer = document.getElementById("menu-container");

  menu.forEach(item => {
    menuContainer.innerHTML += `
      <div class="menu-item">
        <img src="${item.img}">
        <div class="content">
          <h4>${item.name} <span>${item.price}</span></h4>
          <p>${item.desc}</p>
        </div>
      </div>
    `;
  });

});

function openMenu() {
  document.getElementById("full-menu").scrollIntoView({
    behavior: "smooth"
  });
}


for(i=1 ; i<=6 ; i++){
     document.write(
          `<img src="img/gallery${i}.jpeg">`
     )
 }
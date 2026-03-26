var currentIndex = 0;
var offersItems = document.querySelector(".offers-items");
var totalOffers = document.querySelectorAll(".offer-item").length;
var prevBtn = document.querySelector(".prev");
var nextBtn = document.querySelector(".next");

nextBtn.onclick = function () {
  currentIndex++;
  if (currentIndex >= totalOffers) {
    currentIndex = 0;
  }
  offersItems.style.transform = "translateX(" + (-currentIndex * 100) + "%)";
};

prevBtn.onclick = function () {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = totalOffers - 1;
  }
  offersItems.style.transform = "translateX(" + (-currentIndex * 100) + "%)";
};

var menuItems = [
{
name: "LASAL CHEESE",
price: "$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food1.png"
},
{
name: "JUMBO CRAB SHRIMP",
price: "$24.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food2.png"
},
{
name: "KOKTAIL JUICE",
price: "$12.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food3.png"
},
{
name: "CAPO STEAK",
price: "$60.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food4.png"
},
{
name: "ORGANIC FRUIT SALAD",
price: "$8.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food5.png"
},
{
name: "CHEESE PIZZA",
price: "$18.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food6.png"
},
{
name: "KOFTA MEAT",
price: "$40.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food7.jpeg"
},
{
name: "SPANISH PIES",
price: "$14.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food8.jpeg"
},
{
name: "CHEESE TOST",
price: "$6.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food9.jpeg"
},
{
name: "FRUIT SALAD",
price: "$14.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food10.jpeg"
},
{
name: "CHICKEN SHAWARMA",
price: "$20.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food11.jpeg"
},
{
name: "MEGA CHEESE PIZZA",
price: "$30.00",
description: "Lorem ipsum dolor sit amet consectetur adipisicingelit. At, explicabo.",
image: "food12.jpeg"
}
];

var galleryImages = document.querySelectorAll(".img-gallery img");
var boxContainer = document.getElementById("boxContainer");
var boxItem = document.getElementById("boxItem");
var closeIcon = document.getElementById("close");
var prevIcon = document.getElementById("prev");
var nextIcon = document.getElementById("next");
var currentImgIndex = 0;

for (var i = 0; i < galleryImages.length; i++) {
  galleryImages[i].onclick = function (e) {
    boxContainer.style.display = "flex";
    boxItem.style.backgroundImage = "url(" + e.target.src + ")";
    currentImgIndex = Array.from(galleryImages).indexOf(e.target);
  };
}

closeIcon.onclick = function () {
  boxContainer.style.display = "none";
};

nextIcon.onclick = function () {
  currentImgIndex++;
  if (currentImgIndex >= galleryImages.length) {
    currentImgIndex = 0;
  }
  boxItem.style.backgroundImage = "url(" + galleryImages[currentImgIndex].src + ")";
};

prevIcon.onclick = function () {
  currentImgIndex--;
  if (currentImgIndex < 0) {
    currentImgIndex = galleryImages.length - 1;
  }
  boxItem.style.backgroundImage = "url(" + galleryImages[currentImgIndex].src + ")";
};

var form = document.getElementById("contactForm");
var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var subjectInput = document.getElementById("subject");
var messageInput = document.getElementById("message");

var nameError = document.getElementById("name-error");
var emailError = document.getElementById("email-error");
var subjectError = document.getElementById("subject-error");
var messageError = document.getElementById("message-error");

form.onsubmit = function (e) {
  e.preventDefault();
  var valid = true;

  if (nameInput.value.trim() === "") {
    nameError.innerText = "Name is required";
    valid = false;
  } else {
    nameError.innerText = "";
  }

  if (emailInput.value.trim() === "") {
    emailError.innerText = "Email is required";
    valid = false;
  } else {
    emailError.innerText = "";
  }

  if (subjectInput.value.trim() === "") {
    subjectError.innerText = "Subject is required";
    valid = false;
  } else {
    subjectError.innerText = "";
  }

  if (messageInput.value.trim() === "") {
    messageError.innerText = "Message is required";
    valid = false;
  } else {
    messageError.innerText = "";
  }

  if (valid) {
    form.reset();
  }
};

// Generate Menu Items when DOM is ready
document.addEventListener("DOMContentLoaded", function() {
  var menuLeftContainer = document.getElementById("menuItemsLeft");
  var menuRightContainer = document.getElementById("menuItemsRight");

  if (menuLeftContainer && menuRightContainer) {
    for (var i = 0; i < 6; i++) {
      var menuHTML = `<div class="menu-item">
        <img src="${menuItems[i].image}" alt="${menuItems[i].name}">
        <div>
          <h3>${menuItems[i].name} <span>${menuItems[i].price}</span></h3>
          <p>${menuItems[i].description}.</p>
        </div>
      </div>`;
      menuLeftContainer.innerHTML += menuHTML;
    }

    for (var i = 6; i < 12; i++) {
      var menuHTML = `<div class="menu-item">
        <img src="${menuItems[i].image}" alt="${menuItems[i].name}">
        <div>
          <h3>${menuItems[i].name} <span>${menuItems[i].price}</span></h3>
          <p>${menuItems[i].description}.</p>
        </div>
      </div>`;
      menuRightContainer.innerHTML += menuHTML;
    }
  }
});
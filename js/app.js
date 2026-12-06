// MORIFY MARKETPLACE
// Main JavaScript file
document.addEventListener("DOMContentLoade
d", function () {
console.log("Welcome to Morify!");
// Welcome message
const logo = document.querySelector(".logo");
if (logo) {
logo.addEventListener("click", function () {
alert("Welcome to Morify Marketplace!");
});
logo.style.cursor = "pointer";
}
// Product search foundation
const products = 
document.querySelectorAll(".product");
console.log("Products found:", products.length);
});

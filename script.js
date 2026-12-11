
document.getElementById("year").textContent =
    new Date().getFullYear();


const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {
link.addEventListener("click", function(event) {
const target = document.querySelector(
this.getAttribute("href")
);

if (target) {
event.preventDefault();

target.scrollIntoView({
behavior: "smooth"
});
}
});
});

console.log("Portfolio website loaded successfully!");

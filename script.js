const drop = document.getElementById("respon");
const nav = document.getElementById("nav");
const gambar = document.getElementById("img");

drop.addEventListener("click", () => {
  if (nav.getAttribute("class") === "nav") {
    nav.setAttribute("class", "show");
    gambar.setAttribute("src", "img/x.svg");
  } else {
    nav.setAttribute("class", "nav");
    gambar.setAttribute("src", "img/drop.svg");
  }
});

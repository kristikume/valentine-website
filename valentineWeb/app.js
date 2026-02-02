const container = document.querySelector(".container");
const buttons = document.querySelector(".buttons");
const img = document.querySelector("#img");
const title = document.querySelector("#title");
const text = document.querySelector(".text");
const yBtn = document.querySelector("#yBtn");
const nBtn = document.querySelector("#nBtn");

yBtn.addEventListener("click", () => {
  img.src = "images/bear-kiss-bear-kisses.gif";
  title.textContent = "💫POOOOKIE🥳😍";
  buttons.classList.add("hidden");
  text.classList.add("hidden");
});

const containerReact = container.getBoundingClientRect();
const noButtonReact = nBtn.getBoundingClientRect();

//get the first position of the noButton in the container
const initialLeft = noButtonReact.left - containerReact.left;
const initialTop = noButtonReact.top - containerReact.top;
nBtn.style.position = "absolute";
nBtn.style.left = `${initialLeft}px`;
nBtn.style.top = `${initialTop}px`;

//moves the noButton when mouse is closer
nBtn.addEventListener("mouseover", () => {
  const containerReact = container.getBoundingClientRect();
  const noButtonReact = nBtn.getBoundingClientRect();

  const moveX = containerReact.width - noButtonReact.width;
  const moveY = containerReact.height - noButtonReact.height;

  const randomX = Math.random() * moveX;
  const randomY = Math.random() * moveY;

  //   nBtn.style.position = `absolute`;
  nBtn.style.transition = `left 0.5s ease, top 0.5s ease`;
  nBtn.style.left = `${randomX}px`;
  nBtn.style.top = `${randomY}px`;
});

//noButton goes to its first position when mouse leaves container
container.addEventListener("mouseleave", () => {
  nBtn.style.left = `${initialLeft}px`;
  nBtn.style.top = `${initialTop}px`;
});

"use strict";

const cards = document.querySelector("#drink-cards");
const filters = [...document.querySelectorAll("[data-filter]")];
const specialButton = document.querySelector("#show-special");
let current = "all";

function applyFilter(filter) {
  current = filter;
  for (const button of filters) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  }
  for (const card of cards.children) {
    card.hidden = filter !== "all" && card.dataset.kind !== filter;
  }
  const visible = [...cards.children].filter(card => !card.hidden).length;
  console.info("Фільтр:", filter, "видимих карток:", visible);
}

for (const button of filters) {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
}

specialButton.addEventListener("click", () => {
  const card = document.createElement("article");
  card.className = "card special";
  card.dataset.kind = "special";
  const name = document.createElement("h3");
  name.textContent = "Медовий раф";
  const description = document.createElement("p");
  description.textContent = "Кава з вершками та медом, 230 мл.";
  const price = document.createElement("strong");
  price.textContent = "95 грн";
  card.append(name, description, price);
  cards.append(card);
  specialButton.disabled = true;
  specialButton.textContent = "Напій додано";
  applyFilter("all");
  console.info("Додано напій дня:", name.textContent);
});
applyFilter(current);

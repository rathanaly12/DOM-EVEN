const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
  const card = document.createElement("div");
  card.className = "card";

  // 1 - Random color for card
  card.style.backgroundColor = randomColor();

  // 2 - Set card text
  const p = document.createElement("p");
  p.textContent = "Description";

  // 3 - Set card footer
  const cardFooter = document.createElement("div");
  cardFooter.className = "card-footer";

  // 4 - Manage footer button
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove Card";
  removeBtn.addEventListener("click", () => {
    card.remove();
  });

  cardFooter.appendChild(removeBtn);
  card.appendChild(p);
  card.appendChild(cardFooter);

  // 5 - Add card to containers
  const container = document.querySelector(".container");
  container.appendChild(card);
}

//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector("#create");
btnCreate.addEventListener("click", createCard);

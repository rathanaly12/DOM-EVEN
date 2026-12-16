// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;
const MAX_TRIES = 3;

// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);

const passwordInput = document.getElementById("passwordInput");
passwordInput.addEventListener("keypress", handleEnterPasserord);

const instructionLabel = document.getElementById("instructionLabel");

let triesLeft = MAX_TRIES;

// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

function showGame() {
  triesLeft = MAX_TRIES;
  passwordInput.value = "";
  instructionLabel.textContent = "Enter your code (You can try 3 times only !)";
  show(passwordView);
  hide(lostView);
  hide(wonView);
}

function showWin() {
  hide(passwordView);
  hide(lostView);
  show(wonView);
}

function showLost() {
  hide(passwordView);
  show(lostView);
  hide(wonView);
}

function handleEnterPasserord(event) {
  if (event.key === "Enter") {
    handleCheck();
  }
}

function handleCheck() {
  const enteredCode = Number(passwordInput.value.trim());

  if (enteredCode === SECRET_CODE) {
    showWin();
    return;
  }

  triesLeft -= 1;
  passwordInput.value = "";

  if (triesLeft <= 0) {
    showLost();
  } else {
    instructionLabel.textContent = `Wrong code! You can try ${triesLeft} time${triesLeft === 1 ? "" : "s"} only !`;
  }
}

// MAIN   ---------------------------------------------------------
showGame();

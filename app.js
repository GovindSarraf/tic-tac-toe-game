const boxes = document.querySelectorAll(".btn");
const resetBtn = document.querySelector(".reset");
const newGame = document.querySelector(".new-game");
const gameCon = document.querySelector(".game-container");
const msgCon = document.querySelector(".winner-msg-container");
const msgText = document.querySelector(".mgs-text");

let chance = true;
let num = 0;

const winningOption = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [0, 4, 8],
];

boxes.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (chance) {
      btn.innerText = "O";
      chance = false;
    } else {
      btn.innerText = "X";
      chance = true;
    }
    btn.disabled = true;
    num++;
    let isChecked = checkWinner();
    if (num === 9 && !isChecked && btn !== "") {
      gameDraw();
    }
  });
});
const gameDraw = () => {
  msgCon.classList.remove("hide");
  msgText.innerText = `The game is Draw.`;
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.innerText = "";
    box.disabled = false;
    chance = true;
    msgCon.classList.add("hide");
    num = 0;
  }
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const showWinner = (winner) => {
  msgCon.classList.remove("hide");
  msgText.innerText = `Congratulations! ${winner} is a winner of this game.`;
  disableBoxes();
};

const checkWinner = () => {
  for (let patten of winningOption) {
    let val1 = boxes[patten[0]].innerText;
    let val2 = boxes[patten[1]].innerText;
    let val3 = boxes[patten[2]].innerText;

    if (val1 != "" && val2 != "" && val3 != "") {
      if (val1 === val2 && val1 === val3) {
        showWinner(val1);
      }
    }
  }
};

resetBtn.addEventListener("click", enableBoxes);
newGame.addEventListener("click", enableBoxes);

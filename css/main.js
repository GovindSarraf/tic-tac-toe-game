const boxes = document.querySelectorAll(".btn");
const resetBtn = document.querySelector(".reset");
const newGame = document.querySelector(".new-game");
const gameCon = document.querySelector(".game-container");
const msgCon = document.querySelector(".winner-msg-container");
const msgText = document.querySelector(".mgs-text");

let firstPlayer = true;
let count = 0;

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
    if (firstPlayer) {
      btn.innerText = "X";
      btn.style.color = "red";
      firstPlayer = false;
    } else {
      btn.innerText = "O";
      firstPlayer = true;
    }
    btn.disabled = true;
    count++;
    let isWinner = checkWinner();
    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

const gameDraw = () => {
  msgCon.classList.remove("hide");
  msgText.innerText = `Game was a Draw`;
};

const resetGame = () => {
  firstPlayer = true;
  enableBoxes();
  msgCon.classList.add("hide");
  count = 0;
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const showWinner = (winner) => {
  msgCon.classList.remove("hide");
  msgText.innerText = `Congratulations! ${winner} is winner of this Game.`;
  disableBoxes();
};

const checkWinner = () => {
  for (let patten of winningOption) {
    let pos1 = boxes[patten[0]].innerText;
    let pos2 = boxes[patten[1]].innerText;
    let pos3 = boxes[patten[2]].innerText;

    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 === pos2 && pos2 === pos3) {
        showWinner(pos1);
        return true;
      }
    }
  }
};

resetBtn.addEventListener("click", resetGame);
newGame.addEventListener("click", resetGame);

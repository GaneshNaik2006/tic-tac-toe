// let boxes = document.querySelectorAll(".box");
// let startBtn = document.querySelector("#startbtn");
// let restartBtn = document.querySelector("#restartbtn");
// let msgContainer = document.querySelector(".msgcontainer");
// let msg = document.querySelector(".msg");
// let turn=document.querySelector("h4");
// let player1Input = document.querySelector("#player1");
// let player2Input = document.querySelector("#player2");

// let turno = true; // true for player X, false for player O
// let gameStarted = false; // Tracks if the game is active
// let winpatterns = [
//     [0, 1, 2],
//     [3, 4, 5],
//     [6, 7, 8],
//     [0, 3, 6],
//     [1, 4, 7],
//     [2, 5, 8],
//     [0, 4, 8],
//     [2, 4, 6],
// ];

// let clearboxes = () => {
//     for (let box of boxes) {
//         box.innerText = "";
//         box.classList.remove("xbox", "obox");
//     }
//     msgContainer.classList.add("hide");
// };

// let enableboxes = () => {
//     for (let box of boxes) {
//         box.disabled = false;
//     }
// };

// let disableboxes = () => {
//     for (let box of boxes) {
//         box.disabled = true;
//     }
// };

// let resetgame = () => {
//     turno = true;
//     gameStarted = false; // Stop the game
//     disableboxes(); // Disable the boxes
//     startBtn.disabled = false; // Enable the Start button
//     restartBtn.style.display = "none"; // Hide the Restart button
//     clearboxes(); // Clear the boxes
// };

// let startgame = () => {
//     gameStarted = true; // Start the game
//     startBtn.disabled = true; // Disable the Start button
//     restartBtn.style.display = "inline-block"; // Show the Restart button
//     enableboxes(); // Enable the boxes
// };

// let showwinner = (winner) => {
//     msg.innerText = `Congratulations! The winner is ${winner}`;
//     msgContainer.classList.remove("hide");
//     disableboxes();
// };

// let checkwinner = () => {
//     for (let pattern of winpatterns) {
//         let val1 = boxes[pattern[0]].innerText;
//         let val2 = boxes[pattern[1]].innerText;
//         let val3 = boxes[pattern[2]].innerText;

//         if (val1 !== "" && val1 === val2 && val2 === val3) {
//             console.log("Winner is", val1);
//             showwinner(val1);
//             return;
//         }
//     }

//     // Check for a draw
//     if ([...boxes].every(box => box.innerText !== "")) {
//         msg.innerText = "It's a draw!";
//         msgContainer.classList.remove("hide");
//     }
// };

// boxes.forEach((box) => {
//     box.addEventListener("click", () => {
//         if (gameStarted) {
//             if (turno) {
//                 box.innerText = "O";
//                 box.classList.add("obox");

//             } else {
//                 box.innerText = "X";
//                 box.classList.add("xbox");
//             }
//             turno = !turno;
//             box.disabled = true;
//             checkwinner();
//         }
//     });
// });

// startBtn.addEventListener("click", startgame);
// restartBtn.addEventListener("click", resetgame);

// // Initial state
// restartBtn.style.display = "none"; // Hide Restart button initially
// disableboxes(); // Disable all boxes initially

// let boxes = document.querySelectorAll(".box");
// let startBtn = document.querySelector("#startbtn");
// let restartBtn = document.querySelector("#restartbtn");
// let player1Input = document.querySelector("#player1");
// let player2Input = document.querySelector("#player2");
// let turnIndicator = document.querySelector(".turn-indicator");
// let msgContainer = document.querySelector(".msgcontainer");
// let msg = document.querySelector(".msg");

// let turno = true; // true for player O, false for player X
// let gameStarted = false;
// let player1 = "Player 1"; // Default names
// let player2 = "Player 2";

// let winpatterns = [
//   [0, 1, 2],
//   [3, 4, 5],
//   [6, 7, 8],
//   [0, 3, 6],
//   [1, 4, 7],
//   [2, 5, 8],
//   [0, 4, 8],
//   [2, 4, 6],
// ];

// // Clear boxes and reset visuals
// let clearboxes = () => {
//   boxes.forEach((box) => {
//     box.innerText = "";
//     box.classList.remove("xbox", "obox");
//     box.classList.remove("disabled");
//   });
//   msgContainer.classList.add("hide");
// };

// // Disable clicking on boxes
// let disableboxes = () => {
//   boxes.forEach((box) => box.classList.add("disabled"));
// };

// // Enable clicking on boxes
// let enableboxes = () => {
//   boxes.forEach((box) => box.classList.remove("disabled"));
// };

// // Reset game to initial state
// let resetgame = () => {
//   turno = true;
//   gameStarted = false;
//   disableboxes();
//   startBtn.disabled = false;
//   restartBtn.style.display = "none";
//   clearboxes();
//   turnIndicator.innerText = "";
// };

// // Start the game with player names
// let startgame = () => {
//   player1 = player1Input.value.trim() || "Player 1";
//   player2 = player2Input.value.trim() || "Player 2";
//   gameStarted = true;
//   startBtn.disabled = true;
//   restartBtn.style.display = "inline-block";
//   enableboxes();
//   turnIndicator.innerText = `${player1}'s turn (O)`;
// };

// // Display winner message
// let showwinner = (winner) => {
//   let winnerName = winner === "O" ? player1 : player2;
//   msg.innerText = `Congratulations! The winner is ${winnerName}`;
//   msgContainer.classList.remove("hide");
//   disableboxes();
//   turnIndicator.innerText = "";
// };

// // Check for a winner or draw
// let checkwinner = () => {
//   for (let pattern of winpatterns) {
//     let [a, b, c] = pattern;
//     let val1 = boxes[a].innerText;
//     let val2 = boxes[b].innerText;
//     let val3 = boxes[c].innerText;

//     if (val1 !== "" && val1 === val2 && val2 === val3) {
//       showwinner(val1);
//       return;
//     }
//   }

//   // Check for a draw only if no winner
//   if ([...boxes].every((box) => box.innerText !== "")) {
//     msg.innerText = "It's a draw!";
//     msgContainer.classList.remove("hide");
//     turnIndicator.innerText = "";
//     disableboxes();
//   }
// };

// // Box click event listener
// boxes.forEach((box) => {
//   box.addEventListener("click", () => {
//     if (gameStarted && !box.classList.contains("disabled")) {
//       if (turno) {
//         box.innerText = "O";
//         box.classList.add("obox");
//         turnIndicator.innerText = `${player2}'s turn (X)`;
//       } else {
//         box.innerText = "X";
//         box.classList.add("xbox");
//         turnIndicator.innerText = `${player1}'s turn (O)`;
//       }
//       turno = !turno;
//       box.classList.add("disabled");
//       checkwinner();
//     }
//   });
// });

// // Start and Restart button listeners
// startBtn.addEventListener("click", startgame);
// restartBtn.addEventListener("click", resetgame);

// // Initial setup
// restartBtn.style.display = "none";
// disableboxes();

// let boxes = document.querySelectorAll(".box");
// let startBtn = document.querySelector("#startbtn");
// let restartBtn = document.querySelector("#restartbtn");
// let player1Input = document.querySelector("#player1");
// let player2Input = document.querySelector("#player2");
// let turnIndicator = document.querySelector(".turn-indicator");
// let msgContainer = document.querySelector(".msgcontainer");
// let msg = document.querySelector(".msg");
// let newbtn=document.querySelector("#newbtn");

// let turno = true; // true for player O, false for player X
// let gameStarted = false;
// let player1 = "Player 1"; // Default names
// let player2 = "Player 2";

// let winpatterns = [
//   [0, 1, 2],
//   [3, 4, 5],
//   [6, 7, 8],
//   [0, 3, 6],
//   [1, 4, 7],
//   [2, 5, 8],
//   [0, 4, 8],
//   [2, 4, 6],
// ];

// // Clear boxes and reset visuals
// let clearboxes = () => {
//   boxes.forEach((box) => {
//     box.innerText = "";
//     box.classList.remove("xbox", "obox");
//     box.classList.remove("disabled");
//   });
//   msgContainer.classList.add("hide");
// };

// // Disable clicking on boxes
// let disableboxes = () => {
//   boxes.forEach((box) => box.classList.add("disabled"));
// };

// // Enable clicking on boxes
// let enableboxes = () => {
//   boxes.forEach((box) => box.classList.remove("disabled"));
// };

// // Reset game and start a new one
// let newgame = () => {
//   turno = true;
//   gameStarted = true;
//   player1 = player1Input.value.trim() || "Player 1";
//   player2 = player2Input.value.trim() || "Player 2";
//   clearboxes();
//   enableboxes();
//   msgContainer.classList.add("hide");
//   turnIndicator.innerText = `${player1}'s turn (O)`;
// };

// // Start the game with player names
// let startgame = () => {
//   gameStarted = true;
//   startBtn.disabled = true;
//   restartBtn.style.display = "inline-block";
//   newgame(); // Starts a fresh game immediately
// };

// // Display winner message
// let showwinner = (winner) => {
//   let winnerName = winner === "O" ? player1 : player2;
//   msg.innerText = `Congratulations! The winner is ${winnerName}`;
//   msgContainer.classList.remove("hide");
//   disableboxes();
//   turnIndicator.innerText = "";
// };

// // Check for a winner or draw
// let checkwinner = () => {
//   for (let pattern of winpatterns) {
//     let [a, b, c] = pattern;
//     let val1 = boxes[a].innerText;
//     let val2 = boxes[b].innerText;
//     let val3 = boxes[c].innerText;

//     if (val1 !== "" && val1 === val2 && val2 === val3) {
//       showwinner(val1);
//       return;
//     }
//   }

//   // Check for a draw only if no winner
//   if ([...boxes].every((box) => box.innerText !== "")) {
//     msg.innerText = "It's a draw!";
//     msgContainer.classList.remove("hide");
//     turnIndicator.innerText = "";
//     disableboxes();
//   }
// };

// // Box click event listener
// boxes.forEach((box) => {
//   box.addEventListener("click", () => {
//     if (gameStarted && !box.classList.contains("disabled")) {
//       if (turno) {
//         box.innerText = "O";
//         box.classList.add("obox");
//         turnIndicator.innerText = `${player2}'s turn (X)`;
//       } else {
//         box.innerText = "X";
//         box.classList.add("xbox");
//         turnIndicator.innerText = `${player1}'s turn (O)`;
//       }
//       turno = !turno;
//       box.classList.add("disabled");
//       checkwinner();
//     }
//   });
// });

// // Start and Restart button listeners
// startBtn.addEventListener("click", startgame);
// restartBtn.addEventListener("click", newgame);
// newbtn.addEventListener("click",startgame);
// // Initial setup
// restartBtn.style.display = "none";
// disableboxes();


// let boxes = document.querySelectorAll(".box");
// let startBtn = document.querySelector("#startbtn");
// let restartBtn = document.querySelector("#restartbtn");
// let player1Input = document.querySelector("#player1");
// let player2Input = document.querySelector("#player2");
// let turnIndicator = document.querySelector(".turn-indicator");
// let msgContainer = document.querySelector(".msgcontainer");
// let msg = document.querySelector(".msg");
// let newbtn=document.querySelector("#newbtn");

// let turno = true; // true for player O, false for player X
// let gameStarted = false;
// let player1 = "Player 1"; // Default names
// let player2 = "Player 2";

// let winpatterns = [
//   [0, 1, 2],
//   [3, 4, 5],
//   [6, 7, 8],
//   [0, 3, 6],
//   [1, 4, 7],
//   [2, 5, 8],
//   [0, 4, 8],
//   [2, 4, 6],
// ];

// // Clear boxes and reset visuals
// let clearboxes = () => {
//   boxes.forEach((box) => {
//     box.innerText = "";
//     box.classList.remove("xbox", "obox");
//     box.classList.remove("disabled");
//   });
//   msgContainer.classList.add("hide");
// };

// // Disable clicking on boxes
// let disableboxes = () => {
//   boxes.forEach((box) => box.classList.add("disabled"));
// };

// // Enable clicking on boxes
// let enableboxes = () => {
//   boxes.forEach((box) => box.classList.remove("disabled"));
// };

// // Reset game and start a new one
// let newgame = () => {
//   turno = true;
//   gameStarted = true;
//   player1 = player1Input.value.trim() || "Player 1";
//   player2 = player2Input.value.trim() || "Player 2";
//   clearboxes();
//   enableboxes();
//   msgContainer.classList.add("hide");
//   turnIndicator.innerText = `${player1}'s turn (O)`;
// };

// // Start the game with player names
// let startgame = () => {
//   gameStarted = true;
//   startBtn.disabled = true;
//   restartBtn.style.display = "inline-block";
//   newgame(); // Starts a fresh game immediately
// };

// // Display winner message
// let showwinner = (winner) => {
//   let winnerName = winner === "O" ? player1 : player2;
//   msg.innerText = `Congratulations! The winner is ${winnerName}`;
//   msgContainer.classList.remove("hide");
//   disableboxes();
//   turnIndicator.innerText = "";
// };

// // Check for a winner or draw
// let checkwinner = () => {
//   for (let pattern of winpatterns) {
//     let [a, b, c] = pattern;
//     let val1 = boxes[a].innerText;
//     let val2 = boxes[b].innerText;
//     let val3 = boxes[c].innerText;

//     if (val1 !== "" && val1 === val2 && val2 === val3) {
//       showwinner(val1);
//       return;
//     }
//   }

//   // Check for a draw only if no winner
//   if ([...boxes].every((box) => box.innerText !== "")) {
//     msg.innerText = "It's a draw!";
//     msgContainer.classList.remove("hide");
//     turnIndicator.innerText = "";
//     disableboxes();
//   }
// };

// // Box click event listener
// boxes.forEach((box) => {
//   box.addEventListener("click", () => {
//     if (gameStarted && !box.classList.contains("disabled")) {
//       if (turno) {
//         box.innerText = "O";
//         box.classList.add("obox");
//         turnIndicator.innerText = `${player2}'s turn (X)`;
//       } else {
//         box.innerText = "X";
//         box.classList.add("xbox");
//         turnIndicator.innerText = `${player1}'s turn (O)`;
//       }
//       turno = !turno;
//       box.classList.add("disabled");
//       checkwinner();
//     }
//   });
// });

// // Start and Restart button listeners
// startBtn.addEventListener("click", startgame);
// restartBtn.addEventListener("click", newgame);
// newbtn.addEventListener("click",startgame);
// // Initial setup
// restartBtn.style.display = "none";
// disableboxes();

let boxes = document.querySelectorAll(".box");
let startBtn = document.querySelector("#startbtn");
let restartBtn = document.querySelector("#restartbtn");
let player1Input = document.querySelector("#player1");
let player2Input = document.querySelector("#player2");
let turnIndicator = document.querySelector(".turn-indicator");
let msgContainer = document.querySelector(".msgcontainer");
let msg = document.querySelector(".msg");
let newbtn = document.querySelector("#newbtn");
let clickSound = document.querySelector("#clickSound");
let winSound = document.querySelector("#winSound");

let turno = true; // true for player O, false for player X
let gameStarted = false;
let player1 = "Player 1"; // Default names
let player2 = "Player 2";

let winpatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];



// Clear boxes and reset visuals
let clearboxes = () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.classList.remove("xbox", "obox");
    box.classList.remove("disabled");
  });
  msgContainer.classList.add("hide");
};

// Disable clicking on boxes
let disableboxes = () => {
  boxes.forEach((box) => box.classList.add("disabled"));
};

// Enable clicking on boxes
let enableboxes = () => {
  boxes.forEach((box) => box.classList.remove("disabled"));
};

// Reset game and start a new one
let newgame = () => {
  turno = true;
  gameStarted = true;
  player1 = player1Input.value.trim() || "Player 1";
  player2 = player2Input.value.trim() || "Player 2";
  clearboxes();
  enableboxes();
  msgContainer.classList.add("hide");
  turnIndicator.innerText = `${player1}'s turn (O)`;
};

// Start the game with player names
let startgame = () => {
  gameStarted = true;
  startBtn.disabled = true;
  restartBtn.style.display = "inline-block";
  newgame(); // Starts a fresh game immediately
};

// Display winner message
let showwinner = (winner) => {
  let winnerName = winner === "O" ? player1 : player2;
  msg.innerText = `Congratulations! The winner is ${winnerName}`;
  msgContainer.classList.remove("hide");
  disableboxes();
  turnIndicator.innerText = "";
  winSound.play(); // Play winner sound
};

// Check for a winner or draw
let checkwinner = () => {
  for (let pattern of winpatterns) {
    let [a, b, c] = pattern;
    let val1 = boxes[a].innerText;
    let val2 = boxes[b].innerText;
    let val3 = boxes[c].innerText;

    if (val1 !== "" && val1 === val2 && val2 === val3) {
      showwinner(val1);
      return;
    }
  }

  // Check for a draw only if no winner
  if ([...boxes].every((box) => box.innerText !== "")) {
    msg.innerText = "It's a draw!";
    msgContainer.classList.remove("hide");
    turnIndicator.innerText = "";
    disableboxes();
  }
};

// Box click event listener
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (gameStarted && !box.classList.contains("disabled")) {
      clickSound.play(); // Play click sound
      if (turno) {
        box.innerText = "O";
        box.classList.add("obox");
        turnIndicator.innerText = `${player2}'s turn (X)`;
      } else {
        box.innerText = "X";
        box.classList.add("xbox");
        turnIndicator.innerText = `${player1}'s turn (O)`;
      }
      turno = !turno;
      box.classList.add("disabled");
      checkwinner();
    }
  });
});

// Start and Restart button listeners
startBtn.addEventListener("click", startgame);
restartBtn.addEventListener("click", newgame);
newbtn.addEventListener("click", startgame);

// Initial setup
restartBtn.style.display = "none";
disableboxes();

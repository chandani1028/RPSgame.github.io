let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#computer-score");

// Generate random computer choice
const gencompchoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
};

// Handle a draw
const drawgame = () => {
    console.log("Game was a draw.");
    msg.innerText = "Game was a draw! Play again!";
    msg.style.backgroundColor = "rgb(43, 3, 81)";
};

// Show result and update UI
const showwinner = (userwin, userchoice, compchoice) => {
    if (userwin) {
        userscore++;
        userscorepara.innerText = userscore;
        console.log("You won the game!");
        msg.innerText = `You win!Your ${userchoice} beats ${compchoice}.`;
        msg.style.backgroundColor = "green";
    } else {
        compscore++;
        compscorepara.innerText = compscore;
        console.log("You lost the game!");
        msg.innerText = `You lost!${compchoice} beats your ${userchoice}.`;
        msg.style.backgroundColor = "red";
    }
};

// Game logic
const playgame = (userchoice) => {
    console.log("User choice =", userchoice);
    const compchoice = gencompchoice();
    console.log("Computer choice =", compchoice);

    if (userchoice === compchoice) {
        drawgame();
    } else {
        let userwin = false;

        if (
            (userchoice === "rock" && compchoice === "scissor") ||
            (userchoice === "paper" && compchoice === "rock") ||
            (userchoice === "scissor" && compchoice === "paper")
        ) {
            userwin = true;
        }

        showwinner(userwin, userchoice, compchoice);
    }
};

// Add event listeners
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id").toLowerCase(); // ensure lowercase
        playgame(userchoice);
    });
});


//Player 1
var randomNumber1 = Math.floor(Math.random() * 6) + 1;

console.log(randomNumber1);

var diceImage1 = document.querySelector(".img1");

var randomDiceImage1 = "./images/dice" + randomNumber1 + ".png";

diceImage1.setAttribute("src", randomDiceImage1);

//player 2

var randomNumber2 = Math.floor(Math.random() * 6) + 1;

console.log(randomNumber2);

var diceImage2 = document.querySelector(".img2");

var randomDiceImage2 = "./images/dice" + randomNumber2 + ".png";

diceImage2.setAttribute("src", randomDiceImage2);

// Display changeing

var heading = document.querySelector("h1");

if (randomNumber2 > randomNumber1) {
    heading.innerHTML = "Player 2 Wins ";
} else if (randomNumber1 > randomNumber2) {
    heading.innerHTML = "Player 1 Wins ";
} else {
    heading.innerHTML = "It's a Draw";
}
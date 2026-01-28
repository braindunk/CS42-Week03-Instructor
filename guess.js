"use strict"; // use most modern js in this code

// at the start of the game, we do some things...
let score = 0;

// Math.random() only returns a random # between 0 and 1 fractional decimal floating number
// only use let once to define a variable
let choice;

// when assigning a value to a previously declared varible, just use =
choice = guessnewnumber();

console.log(choice);

// we need a function that be attached to each button being clicked by user
// when i call this function buttonclicked(1) if button #2 calls buttonclicked(2)
function buttonclicked( buttonnumber ) {
  // ask if the number in our variable choice is equal to the number assoc w button the user clicked
  if ( buttonnumber === choice ) {
    // inside the curlies is code to do if the answer to question we asked is true or yes
    score = score + 1; // score++;
    // set the contents of the scoreboard element to hold the current score value
    document.getElementById('scoreboard').innerHTML = score;
  } else {
    // inside the curlies is code to do if the answer to question we asked is false or no
    document.getElementById('scoreboard').innerHTML = 'wrong answer';
  }

  choice = guessnewnumber();
}

function guessnewnumber() {
  return Math.round( Math.random() * 2 ) + 1;
}

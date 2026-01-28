"use strict";

// steps to do something with the user clicking on the button named fred

// 1. establish a score to keep for the player
let score = 0;

// 2. define a var to keep track of the number that my code has "guessed" and expects to player to discover
let choice;

// 3. find the button by its id and save the button object in a variable so we can work with it
let mybutton = document.getElementById('fred');

console.log(mybutton);

// 4. define / create some code in a named block (aka function) that can be run in response to click
function myfunction() {
  document.body.style.backgroundColor = 'red';
}

// 5. associate our named block of code as the thing to do in response to the click on fred
// addEventListener() takes 2 arguments: string name of the event, name of the function to run
mybutton.addEventListener("click", myfunction);
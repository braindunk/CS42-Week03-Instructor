"use strict";

// 1-line comment in javascript, up to the first linebreak, is all a comment

/* multi-line
   comment in javascript
   all still in comment */

// find a named html element and save a reference in a javascript variable

var x = document.getElementById("fred");

// make a block of code that we create that is reusable by creating a function
function myFunction() {
  // inside the curlies is as many lines of code as I want to group together to be performed
  // whenever I write a simple statement with function's name
  window.alert( "Hey!" );
  console.log( "This is a message for the JavaScript console..." );
}

// attach our function to the click event for the button saved in variable x
// 2 arguments: (1) string name of the event we want to attach our function's code to
// (2) the name of the function we defined that holds our block of code
x.addEventListener("click", myFunction );
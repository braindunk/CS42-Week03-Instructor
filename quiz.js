"use strict";

// define question and answers in an array of object values
const data = [
  // question 1 and answers at index position 0
  {
    // inside curlies
    // property name : the value to store in that property
    question: "What is the addition operator?",
    answers: [ "-", "+", "/", "*" ], // zero is the first position in js
    correct_choice: 1
  },
  // question 2 and answers
  {
    question: "What is the object name for a web page?",
    answers: [ "window", "location", "document", "navigator" ],
    correct_choice: 2
  }
];

console.log( data[0] );

// keep track of which question is current
let turn = 0;

// function that can show the current question and its possible answers
function showQuestion() {
  // set the counter display
  // document.getElementById('counter').innerText = turn + 1;
  $('#counter').text( turn + 1 );

  // show question text
  $('#question').text( data[turn].question );

  // render buttons with answers
  $('#answers').empty();
  //for (let index in data[turn].answers ) {
  for (let index = 0; index <= 3; index++ ) {
    let mybutton = $('<button>');
    mybutton.text( data[turn].answers[ index ] );
    // handle event when user clicks an answer: right or wrong?
    if ( index === data[turn].correct_choice ) {
      // decide which answer is correct
      mybutton.click(
        function() {
          $('#wrong').empty();
          $('#right').text('Correct answer');
          nextQuestion();
        }
      );
    } else {
      // decide which answer is wrong
      mybutton.click(
        function() {
          $('#right').empty();
          $('#wrong').text('Wrong answer');
          // nextQuestion();
        }
      );
    }
    
    $('#answers').append(mybutton);
  }
}

// show first question after the page has fully loaded
showQuestion();

function nextQuestion() {
  turn++;
  if ( turn < data.length ) {
    showQuestion();
  } else {
    $('#wrong').empty();
    $('#question').empty();
    $('#answers').empty();
    $('#right').text('Game is over');
  }
}
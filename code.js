let score = 0;

function checkQuestionOne() {
  let correctAnswer = 11;
  let guess = Number(document.querySelector("#question1-input").value);

  if (guess === correctAnswer) {
    document.querySelector("#result").textContent = "Correct!";
    document.querySelector("#result").classList.add("green");
    score += 1;
    document.querySelector("#score-text").textContent = "Score: " + score;
  } else {
    document.querySelector("#result").textContent = "Wrong!";
        document.querySelector("#result").classList.add("red");
  }
  // hide this form
  document.querySelector("#question1").classList.toggle("hidden");
  // show the next
  document.querySelector("#question2").classList.toggle("hidden");
}

function checkQuestion3(){
    let correctAnswer = 2;
    let input = document.querySelector("#question3-input");
    let guess = input.value;
    if(guess == correctAnswer){ // replace these consolelogs with updated html, as above.
        console.log("right");
    }
    else{
        console.log("wrong");
    }
    // hide this form
    document.querySelector("#question2").classList.toggle("hidden");
    // show the next
    document.querySelector("#question3").classList.toggle("hidden");
}
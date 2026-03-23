const answers = {};

const questionBlocks = document.querySelectorAll(".question-block");

questionBlocks.forEach((block) => {
  const buttons = block.querySelectorAll(".answer-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((btn) => {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");

      const question = button.dataset.question;
      const value = Number(button.dataset.value);

      answers[question] = value;
      console.log("Current answers:", answers);
    });
  });
});

function displayResult() {
  const resultContainer = document.getElementById("result-container");

  if (
    answers.q1 === undefined ||
    answers.q2 === undefined ||
    answers.q3 === undefined ||
    answers.q4 === undefined
  ) {
    resultContainer.innerHTML = "Please answer all questions before getting your result.";
    return;
  }

  const totalScore = answers.q1 + answers.q2 + answers.q3 + answers.q4;

  let result = "";

  if (totalScore >= 4 && totalScore <= 6) {
    result = "Explorer: You love trying new things and stepping into new experiences.";
  } else if (totalScore >= 7 && totalScore <= 9) {
    result = "Artist: You are creative, expressive, and full of imagination.";
  } else if (totalScore >= 10 && totalScore <= 12) {
    result = "Leader: You are confident, motivated, and naturally take charge.";
  } else if (totalScore >= 13 && totalScore <= 16) {
    result = "Thinker: You are thoughtful, analytical, and enjoy understanding how things work.";
  } else {
    result = "Something went wrong. Please try again.";
  }

  resultContainer.innerHTML = `Your total score is ${totalScore}.<br>${result}`;
}

document
  .getElementById("show-result-btn")
  .addEventListener("click", displayResult);
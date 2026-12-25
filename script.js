console.log("connected");
const history = document.getElementById("terminal-history");

let step = "start";
let quizChoice = "";
let questionNumber = 0;
let userAnswers = [];
let commandHistory = []; 
let historyIndex = -1;


const personalityQuiz = [
  {
    question: "<p>Q1: On a Friday night, would you prefer:</p><p>(1) Staying in with a book/game</p><p>(2) Going out with friends</p>",
    validOptions: ["1", "2"]
  },
  {
    question: "<p>Q2: When solving a problem, do you rely more on:</p><p>(1) Logic and data</p><p>(2) Gut feeling and empathy</p>",
    validOptions: ["1", "2"]
  },
  {
    question: "<p>Q3: Would you prefer:</p><p>(1) Planning every detail ahead</p><p>(2) Going with the flow</p>",
    validOptions: ["1", "2"]
  },
  {
    question: "<p>Q4: In a group project, you naturally become:</p><p>(1) The strategist who organizes the plan</p><p>(2) The motivator who keeps energy high</p>",
    validOptions: ["1", "2"]
  }
];

const languageQuiz = [
  {
    question: "<p>Q1: What is your main coding goal?</p><p>(1) Websites & interactive UIs</p><p>(2) Data science, AI & scripting</p><p>(3) Games, systems & low-level speed</p>",
    validOptions: ["1", "2", "3"]
  },
  {
    question: "<p>Q2: How do you prefer to learn?</p><p>(1) Fast visual results right away</p><p>(2) Deep, structured rules and types</p>",
    validOptions: ["1", "2"]
  },
  {
    question: "<p>Q3: How much time can you practice daily?</p><p>(1) 15–30 minutes</p><p>(2) 1+ hour</p>",
    validOptions: ["1", "2"]
  }
];

function calculateResult() {
  if (quizChoice === "personality") {
    const ones = userAnswers.filter(ans => ans === "1").length;
    if (ones >= 3) {
      return "<p><strong>RESULT: THE ARCHITECT</strong></p><p>You are analytical, thoughtful, and love deep focus and structured plans.</p>";
    } else if (ones === 2) {
      return "<p><strong>RESULT: THE BALANCED ADAPTER</strong></p><p>You blend logic with intuition, easily switching between solo focus and social energy.</p>";
    } else {
      return "<p><strong>RESULT: THE SPONTANEOUS EXPLORER</strong></p><p>You thrive on connection, adaptability, and following your instincts in the moment.</p>";
    }
  } else {
    const goal = userAnswers[0];
    const style = userAnswers[1];
    if (goal === "1") {
     return style === "1"
    ? "<p><strong>RECOMMENDATION: JAVASCRIPT</strong></p><p>Fastest feedback loop in the browser for UIs and full-stack web apps.</p>"
    : "<p><strong>RECOMMENDATION: TYPESCRIPT</strong></p><p>Adds strict types on top of JS for larger, safer web codebases.</p>";
} else if (goal === "2") {
   return "<p><strong>RECOMMENDATION: PYTHON</strong></p><p>Readable syntax and the standard toolkit for AI, ML, and automation.</p>";
} else {
   return style === "1"
    ? "<p><strong>RECOMMENDATION: C# (WITH UNITY)</strong></p><p>Great balance of ergonomics and tooling for game development.</p>"
    : "<p><strong>RECOMMENDATION: RUST OR C++</strong></p><p>Maximum control over memory and performance for engines and systems.</p>";
}

  }
}

function spawnNewPrompt() {
  const newEntry = document.createElement("form");
  newEntry.classList.add("terminal-form");
  newEntry.innerHTML = `
    <label>user@web:~$</label>
    <input class="real-input" type="text" autocomplete="off">
  `;
  history.append(newEntry);

  const nextInput = newEntry.querySelector(".real-input");
  nextInput.focus();

  const textArea = document.querySelector(".text-area");
  if (textArea) {
    textArea.scrollTop = textArea.scrollHeight;
  }

  activatePrompt(nextInput);
}

function activatePrompt(currentInput) {
  currentInput.addEventListener("keydown", function (event) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        currentInput.value = commandHistory[historyIndex];
      }
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        currentInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        currentInput.value = "";
      }
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      const command = currentInput.value.trim().toLowerCase();

      if (command !== "") {
        commandHistory.push(command);
        historyIndex = commandHistory.length;
      }

      const output = document.createElement("div");

      if (command === "clear") {
        history.innerHTML = "";
        spawnNewPrompt();
        return;
      } else if (command === "help") {
        output.innerHTML = `
          <p>Available Commands:</p>
          <p>- <strong>start</strong> : Begin the quiz</p>
          <p>- <strong>restart</strong> : Reset progress back to the beginning</p>
          <p>- <strong>clear</strong> : Clear the terminal screen</p>
        `;
      } else if (command === "restart") {
        step = "start";
        quizChoice = "";
        questionNumber = 0;
        userAnswers = [];
        output.textContent = 'System reset. Type "start" to begin.';
      }
      
      else if (step === "start") {
        if (command === "start") {
          output.innerHTML = `
            <p>Which path would you like to take?</p>
            <p>Choose by number:</p>
            <ol>
              <li>PERSONALITY TEST</li>
              <li>LANGUAGE TO LEARN</li>
            </ol>
          `;
          step = "menu";
        } else {
          output.textContent = 'Invalid command. Type "start" to begin (or "help").';
        }
      }
      
      else if (step === "menu") {
        if (command === "1") {
          quizChoice = "personality";
          step = "quiz";
          output.innerHTML = personalityQuiz[0].question;
        } else if (command === "2") {
          quizChoice = "language";
          step = "quiz";
          output.innerHTML = languageQuiz[0].question;
        } else {
          output.textContent = "Invalid choice. Please type 1 or 2.";
        }
      }
      
      else if (step === "quiz") {
        const activeQuiz = quizChoice === "personality" ? personalityQuiz : languageQuiz;
        const currentQuestionObj = activeQuiz[questionNumber];

        
        if (!currentQuestionObj.validOptions.includes(command)) {
          output.textContent = `Invalid option. Please type ${currentQuestionObj.validOptions.join(" or ")}.`;
        } else {
          userAnswers.push(command);
          questionNumber++;

          if (questionNumber < activeQuiz.length) {
            output.innerHTML = activeQuiz[questionNumber].question;
          } else {
            step = "done";
            output.innerHTML = `
              ${calculateResult()}
              <hr>
              <p>Type <strong>restart</strong> to take another quiz or <strong>clear</strong> to wipe the screen.</p>
            `;
          }
        }
      }
      else if (step === "done") {
        output.textContent = 'Quiz complete! Type "restart" to play again or "help" for commands.';
      }

      history.append(output);
      currentInput.disabled = true;
      spawnNewPrompt();
    }
  });
}

document.querySelector(".text-area").addEventListener("click", () => {
  const activeInput = document.querySelector(".real-input:not(:disabled)");
  if (activeInput) activeInput.focus();
});


activatePrompt(document.querySelector(".real-input"));

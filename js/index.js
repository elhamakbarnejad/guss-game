const questions = [
  {
    hint: "زبان نشانه‌گذاری که برای ساختاردهی صفحات وب استفاده می‌شود",
    answer: "HTML",
    score: 1,
  },
  {
    hint: "زبانی که برای استایل‌دهی به صفحات وب استفاده می‌شود",
    answer: "CSS",
    score: 0.75,
  },
  {
    hint: "زبانی که باعث زنده شدن صفحات وب می‌شود",
    answer: "JAVASCRIPT",
    score: 1.75,
  },
  {
    hint: "لایبرری محبوب جاوااسکریپت برای ساخت رابط کاربری",
    answer: "REACT",
    score: 1.5,
  },
  {
    hint: "ابزاری برای مدیریت و نسخه‌بندی کدها",
    answer: "GIT",
    score: 0.5,
  },
  {
    hint: "زبان برنامه‌نویسی تایپ‌محور که روی جاوااسکریپت ساخته شده است",
    answer: "TYPESCRIPT",
    score: 1.25,
  },
  {
    hint: "سیستمی که برای طراحی ریسپانسیو استفاده می‌شود",
    answer: "BOOTSTRAP",
    score: 1,
  },
  {
    hint: "فرمت محبوب برای تصاویر وکتوری در وب",
    answer: "SVG",
    score: 0.75,
  },
  {
    hint: "ابزاری برای بسته‌بندی ماژول‌های جاوااسکریپت",
    answer: "WEBPACK",
    score: 1,
  },
  {
    hint: "سرویسی برای میزبانی کد و همکاری تیمی",
    answer: "GITHUB",
    score: 0.5,
  },
];
const inputsContainer = document.querySelector(".inputs");
const hintWord = document.querySelector(".hint-word");
const userWritted = document.querySelector(".user-writted");
const guessCount = document.querySelector(".guess-count");
const scoreCount = document.querySelector(".score");
const continueBtn = document.querySelector(".continue");
const modalScreen = document.querySelector(".modal-screen");
const modalCancelBtn = document.querySelector("#cancel");
const modalnextBtn = document.querySelector(".next");
const resetBtn = document.querySelector(".reset");
let j = 0;
let guess = 3;
let score = 0;
let k=0;
let m=1;

const mainFunction = () => {
  if (j < questions.length) {
    hintWord.innerHTML = questions[j].hint;
    userWritted.innerHTML = "---";
    guessCount.innerHTML = guess;
    scoreCount.innerHTML = score;
    const correctAnswer = questions[j].answer;
    const inputs = createInputs(correctAnswer);
    movementInputs(inputs);
    checkAnswer(inputs, correctAnswer);
  } else {
    //show modal final score
  }
};

const createInputs = (correctAnswer) => {
  const lengthElem = correctAnswer.length;
  inputsContainer.innerHTML = "";
  if (lengthElem) {
    for (let i = 0; i < lengthElem; i++) {
      inputsContainer.insertAdjacentHTML(
        "beforeend",
        `
          <input class="input-ota">
        `
      );
    }
    return (inputs = document.querySelectorAll(".input-ota"));
  }
};
const movementInputs = (inputs) => {
  inputs[0].focus();
  inputs.forEach((input, index) => {
    input.addEventListener("keyup", (event) => {
      const { key } = event;
      if (
        index < inputs.length - 1 &&
        input.value.length === 1 &&
        key !== "Backspace"
      ) {
        inputs[index + 1]?.focus();
      } else {
        if (input.value.length > 1) {
          input.value = input.value.slice(0, 1);
          inputs[index + 1]?.focus();
        } else {
          if (key === "Backspace") {
            inputs[index - 1]?.focus();
          }
        }
      }
      let ota = [...inputs]
        .map((input) => {
          return input.value;
        })
        .join("");
      userWritted.innerHTML = ota.toUpperCase();
    });
  });
};
const checkAnswer = (inputs, correctAnswer) => {.
  continueBtn.onclick = () => {
    let ota = [...inputs]
      .map((input) => {
        return input.value;
      })
      .join("");
    if (ota.toUpperCase() === questions[j].answer.toUpperCase()) {
      scoreCount.innerHTML = questions[j].score;
      j++;
      mainFunction();
    } else {
      guess--;
      guessCount.innerHTML = guess;
      if (guess > 0) {
        mainFunction();
      } else {
        continueBtn.classList.add("disabled");
        continueBtn.disabled = true;
        modalScreen.classList.remove("hidden");
      }
    }
  };
};
const closeModal = () => {
  modalScreen.classList.add("hidden");
};
const reTryModal = () => {
  modalScreen.classList.add("hidden");
  j++;
  guess = 3;
  mainFunction();
  continueBtn.classList.remove("disabled");
  continueBtn.disabled = false;
};
const resetGame = () => {
  j = 0;
  guess = 3;
  score = 0;
  mainFunction();
};
window.addEventListener("load", mainFunction);
window.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    const isModalOpen = !modalScreen.classList.contains("hidden");
    if (isModalOpen) {
      modalnextBtn.click();
    } else continueBtn.click();
  }
});
modalCancelBtn.addEventListener("click", closeModal);
modalnextBtn.addEventListener("click", reTryModal);
resetBtn.addEventListener("click", resetGame);

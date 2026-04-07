"use strict";

const word = document.querySelector(".word");
const input = document.querySelector(".input");
const score = document.querySelector(".score");
const time = document.querySelector(".time");
const modal = document.querySelector(".modal");
const again = document.querySelector(".again");
const highscoreElement = document.querySelector(".recorde");

const selectWrapper = document.querySelector(".custom-select");
const trigger = document.querySelector(".select-trigger");
const options = document.querySelectorAll(".custom-option");
const selectedText = document.getElementById("selectedOption");

let number = 0;
let time_num = 15;
let timerId;

let level = localStorage.getItem("level") || "easy";

if (selectedText) {
  selectedText.textContent = level.charAt(0).toUpperCase() + level.slice(1);
}

let highScore = localStorage.getItem("highscore") || 0;
highscoreElement.textContent = highScore;

const words = [
  "apple",
  "book",
  "car",
  "dog",
  "egg",
  "family",
  "game",
  "house",
  "idea",
  "job",
  "key",
  "light",
  "money",
  "name",
  "orange",
  "people",
  "queen",
  "road",
  "school",
  "time",
  "umbrella",
  "voice",
  "water",
  "xray",
  "youth",
  "zoo",
  "chair",
  "table",
  "window",
  "phone",
  "computer",
  "mouse",
  "keyboard",
  "screen",
  "city",
  "country",
  "village",
  "river",
  "mountain",
  "lake",
];

function writeWords() {
  word.textContent = words[Math.floor(Math.random() * words.length)];
  score.textContent = number;
  time.textContent = time_num;
}

input.addEventListener("input", () => {
  if (input.value.trim().toLowerCase() === word.textContent.toLowerCase()) {
    number++;

    if (level === "easy") {
      time_num += 5;
    } else if (level === "medium") {
      time_num += 3;
    } else if (level === "hard") {
      time_num += 2;
    }

    time.textContent = time_num;
    input.value = "";
    writeWords();
  }
});

function startTimer() {
  clearInterval(timerId);
  timerId = setInterval(() => {
    if (time_num > 0) {
      time_num--;
      time.textContent = time_num;
    } else {
      clearInterval(timerId);
      showModal();
    }
  }, 1000);
}

function showModal() {
  modal.classList.add("active");
  const resultDisp = document.querySelector(".result");
  if (resultDisp) resultDisp.textContent = number;

  if (number > highScore) {
    highScore = number;
    localStorage.setItem("highscore", highScore);
    highscoreElement.textContent = highScore;
  }
}

again.addEventListener("click", () => {
  modal.classList.remove("active");
  number = 0;
  time_num = 15;
  input.value = "";
  input.focus();
  writeWords();
  startTimer();
});

trigger.addEventListener("click", (e) => {
  e.stopPropagation();
  selectWrapper.classList.toggle("open");
});

options.forEach((option) => {
  option.addEventListener("click", function () {
    options.forEach((opt) => opt.classList.remove("selected"));
    this.classList.add("selected");

    const value = this.getAttribute("data-value");
    level = value;
    selectedText.textContent = this.textContent;

    localStorage.setItem("level", value);
    selectWrapper.classList.remove("open");

    again.click();
  });
});

window.addEventListener("click", () => {
  if (selectWrapper.classList.contains("open")) {
    selectWrapper.classList.remove("open");
  }
});

writeWords();
startTimer();

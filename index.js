"use strict";
class InvalidUserInputError extends Error {
    constructor() {
        super("Invalid user input");
        this.name = "InvalidUserInputError";
    }
}
const currentCards = [
    {
        questionText: "What is the capital of France?",
        questionAnswer: "Paris",
    },
];
let currentCardIndex = currentCards.length - 1;
function getElement(id) {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error(`Required page element #${id} was not found`);
    }
    return element;
}
const flashcard = getElement("flashcard");
const quizBack = getElement("quiz-back");
const quizFront = getElement("quiz-front");
const deleteButton = getElement("delete-btn");
const flashcards = getElement("flashcards");
const entryForm = getElement("entry-form");
const frontText = getElement("front-text");
const backText = getElement("back-text");
function normalizeCurrentCardIndex() {
    if (currentCards.length === 0) {
        currentCardIndex = -1;
        return;
    }
    if (currentCardIndex < 0) {
        currentCardIndex = 0;
    }
    if (currentCardIndex >= currentCards.length) {
        currentCardIndex = currentCards.length - 1;
    }
}
function validateCardInput(questionText, questionAnswer) {
    if (questionText === "" || questionAnswer === "") {
        throw new InvalidUserInputError();
    }
}
function renderCard() {
    normalizeCurrentCardIndex();
    flashcards.replaceChildren();
    const currentCard = currentCards[currentCardIndex];
    flashcard.classList.remove("flipped");
    quizFront.textContent = currentCard?.questionText ?? "No cards yet";
    quizBack.textContent = currentCard?.questionAnswer ?? "Add a card below";
    flashcard.disabled = !currentCard;
    currentCards.forEach((card, index) => {
        const flashcard = document.createElement("button");
        flashcard.className = "flashcard";
        flashcard.type = "button";
        flashcard.setAttribute("aria-label", `Select flashcard ${index + 1}: ${card.questionText}`);
        const front = document.createElement("span");
        front.className = "flashcard-face flashcard-front";
        front.textContent = card.questionText;
        const back = document.createElement("span");
        back.className = "flashcard-face flashcard-back";
        back.textContent = card.questionAnswer;
        flashcard.append(front, back);
        flashcards.append(flashcard);
    });
}
flashcard.addEventListener("click", () => {
    flashcard.classList.add("flipped");
});
flashcard.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
        return;
    }
    const selectedCard = event.target.closest(".flashcard");
    if (!selectedCard) {
        return;
    }
    const selectedIndex = Array.from(flashcards.children).indexOf(selectedCard);
    if (selectedIndex === -1) {
        return;
    }
    currentCardIndex = selectedIndex;
    renderCard();
});
deleteButton.addEventListener("click", () => {
    if (currentCardIndex === -1) {
        return;
    }
    currentCards.splice(currentCardIndex, 1);
    normalizeCurrentCardIndex();
    renderCard();
});
entryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const questionText = frontText.value.trim();
    const questionAnswer = backText.value.trim();
    validateCardInput(questionText, questionAnswer);
    currentCards.push({ questionText, questionAnswer });
    currentCardIndex = currentCards.length - 1;
    frontText.value = "";
    backText.value = "";
    renderCard();
});
renderCard();

const popup = document.querySelector("#popup");
const buttons = document.querySelectorAll(".build-card button");

const ideas = [
  "Make a check-in counter. Add a button that increases the count by one and a reset button for the next class.",
  "Create three flashcards from your notes. Add a button to reveal each answer and its page number.",
  "Write a command-line program that takes a file name and prints the number of words in the file."
];

buttons.forEach((button, index) => {
  button.onclick = () => {
    const card = button.closest(".build-card");
    document.querySelector("#title").textContent = card.querySelector("h3").textContent;
    document.querySelector("#task").textContent = ideas[index];
    popup.showModal();
  };
});


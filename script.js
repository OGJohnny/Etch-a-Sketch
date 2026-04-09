const container = document.getElementById("container");
const btn = document.getElementById("size");

function createGrid(size) {
  container.innerHTML = "";

  const squareSize = 100 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.width = `${squareSize}%`;
    square.style.height = `${squareSize}%`;
    square.dataset.interactions = 0;

    square.addEventListener("mouseover", () => {
      let count = parseInt(square.dataset.interactions);
      if (count === 0) {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      } else if (count < 10) {
        square.style.filter = `brightness(${100 - count * 10}%)`;
      }
      if (count < 10) square.dataset.interactions = count + 1;
    });

    container.appendChild(square);
  }
}

btn.addEventListener("click", () => {
  let userInput = prompt("Enter number of squares per side (max 100):");
  let size = parseInt(userInput);

  if (isNaN(size) || size < 1 || size > 100) {
    alert("Please enter a valid number between 1 and 100.");
  } else {
    createGrid(size);
  }
});

createGrid(16);

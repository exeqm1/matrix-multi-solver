btnGenerar = document.getElementById("generate-matrix");

btnGenerar.addEventListener("click", () => {
  inputRows = Number(document.getElementById("rows").value);
  inputColumns = Number(document.getElementById("cols").value);
  matrixContainer = document.querySelector(".matrix-container");

  matrixContainer.innerHTML = ""; 

  matrixContainer.style.display = "grid";
  matrixContainer.style.gridTemplateColumns = `repeat(${inputColumns}, 1fr)`;
  matrixContainer.style.gap = "10px";

  const totalInputs = inputRows * inputColumns;

  for (let i = 0; i < totalInputs; i++) {
    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = "0";  
    matrixContainer.appendChild(input);
  }



});

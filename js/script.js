const colorForm = document.querySelector("[data-color-form]");
const checkedColor = document.querySelector("[data-color-radio]:checked");

document.body.style.backgroundColor = checkedColor.value;

function handleColorChange(event) {
  if (event.target.matches("[data-color-radio]")) {
    document.body.style.backgroundColor = event.target.value;
  }
}

colorForm.addEventListener("change", handleColorChange);

const nameInput = document.querySelector("[data-name-input]");
const nameOutput = document.querySelector("[data-name-output]");

function handleNameInput(event) {
  const value = event.target.value.trim();
  nameOutput.textContent = value || "незнайомець";
}

nameInput.addEventListener("input", handleNameInput);

const validationInput = document.querySelector("[data-validation-input]");

function handleValidationInputBlur(event) {
  const requiredLength = Number(event.target.dataset.length);
  const isValid = event.target.value.length === requiredLength;

  if (isValid) {
    event.target.classList.add("valid");
    event.target.classList.remove("invalid");
  } else {
    event.target.classList.add("invalid");
    event.target.classList.remove("valid");
  }
}

validationInput.addEventListener("blur", handleValidationInputBlur);

const fontSizeControl = document.querySelector("[data-font-size-control]");
const text = document.querySelector("[data-text]");

text.style.fontSize = `${fontSizeControl.value}px`;

function handleFontSizeControlInput(event) {
  text.style.fontSize = `${event.target.value}px`;
}

fontSizeControl.addEventListener("input", handleFontSizeControlInput);

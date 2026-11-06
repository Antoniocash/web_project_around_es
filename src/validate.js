/* modificar la firma de estas funciones, hacerlas más legibles */
/* Main validation functions */
import { disableButton, popupError, popupErrorShow } from "./utils/constants.js"

export function checkInputValidity(input1, input1Error, input2, input2Error) {
  if (!input1.checkValidity()) {
    input1Error.textContent = input1.validationMessage;
    input1Error.classList.add(popupErrorShow);
    input1.classList.add(popupError);
  } else {
    input1Error.textContent = "";
  }

  if (!input2.checkValidity()) {
    input2Error.textContent = input2.validationMessage;
    input2Error.classList.add(popupErrorShow);
    input2.classList.add(popupError);
  } else {
    input2Error.textContent = "";
  }
}

export function resetValidation(input1, input1Error, input2, input2Error) {
  input1Error.textContent = "";
  input1Error.classList.remove(popupErrorShow);
  input1.classList.remove(popupError);
  input2Error.textContent = "";
  input2Error.classList.remove(popupErrorShow);
  input2.classList.remove(popupError);
}

/* Button toggle function */
export function toggleButtonState(input1, input2, button) {
  if (input1.checkValidity() && input2.checkValidity()) {
    button.disabled = false;
    button.classList.remove(disableButton);
  } else {
    button.disabled = true;
    button.classList.add(disableButton);
  }
}

export function setEventListeners(
  title,
  titleError,
  url,
  urlError,
  cardBttn,
  name,
  nameError,
  job,
  jobError,
  profileBttn,
) {
  title.addEventListener("input", () => {
    checkInputValidity(title, titleError, url, urlError, cardBttn);
    toggleButtonState(title, url, cardBttn);
  });
  url.addEventListener("input", () => {
    checkInputValidity(title, titleError, url, urlError, cardBttn);
    toggleButtonState(title, url, cardBttn);
  });

  name.addEventListener("input", () => {
    checkInputValidity(name, nameError, job, jobError, profileBttn);
    toggleButtonState(name, job, profileBttn);
  });

  job.addEventListener("input", () => {
    checkInputValidity(name, nameError, job, jobError, profileBttn);
    toggleButtonState(name, job, profileBttn);
  });
}

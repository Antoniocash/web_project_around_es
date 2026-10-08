export function checkInputValidity(input1, input1Error, input2, input2Error) {
  if (!input1.checkValidity()) {
    input1Error.textContent = input1.validationMessage;
    input1Error.classList.add("popup__error_visible");
    input1.classList.add("popup__input_type_error");
  } else {
    input1Error.textContent = "";
  }

  if (!input2.checkValidity()) {
    input2Error.textContent = input2.validationMessage;
    input2Error.classList.add("popup__error_visible");
    input2.classList.add("popup__input_type_error");
  } else {
    input2Error.textContent = "";
  }
}

export function resetValidity(input1, input1Error, input2, input2Error) {
  input1Error.textContent = "";
  input1Error.classList.remove("popup__error_visible");
  input1.classList.remove("popup__input_type_error");
  input2Error.textContent = "";
  input2Error.classList.remove("popup__error_visible");
  input2.classList.remove("popup__input_type_error");
}

/* modificar la firma de estas funciones, hacerlas más legibles */
/* Main validation functions */
export function checkInputValidity(input1, input1Error, input2, input2Error) {
    if (!input1.checkValidity()) {
        input1Error.textContent = input1.validationMessage;
        input1Error.classList.add("popup__error_visible");
        input1.classList.add("popup__input_type_error");
    }
    else {
        input1Error.textContent = "";
    }
    if (!input2.checkValidity()) {
        input2Error.textContent = input2.validationMessage;
        input2Error.classList.add("popup__error_visible");
        input2.classList.add("popup__input_type_error");
    }
    else {
        input2Error.textContent = "";
    }
}
export function resetValidation(input1, input1Error, input2, input2Error) {
    input1Error.textContent = "";
    input1Error.classList.remove("popup__error_visible");
    input1.classList.remove("popup__input_type_error");
    input2Error.textContent = "";
    input2Error.classList.remove("popup__error_visible");
    input2.classList.remove("popup__input_type_error");
}
/* Button toggle function */
export function toggleButtonState(input1, input2, button) {
    if (input1.checkValidity() && input2.checkValidity()) {
        button.disabled = false;
        button.classList.remove("popup__button_disabled");
    }
    else {
        button.disabled = true;
        button.classList.add("popup__button_disabled");
    }
}
export function setEventListeners(title, titleError, url, urlError, cardBttn, name, nameError, job, jobError, profileBttn) {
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
//# sourceMappingURL=validate.js.map
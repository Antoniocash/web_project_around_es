import { defaultFormConfig } from "../utils/constants.js";
export class FormValidator {
    element;
    inputList;
    button;
    showError;
    inputError;
    disableButton;
    handleFormSubmit;
    constructor(data, element, handleFormSubmit) {
        this.element = element;
        this.inputList = this.element.querySelectorAll(data.inputElements);
        this.button = this.element.querySelector(data.buttonElement);
        this.showError = data.showErrorMssgStyle;
        this.inputError = data.inputErrorStyle;
        this.disableButton = data.disableBttnStyle;
        this.handleFormSubmit = handleFormSubmit;
    }
    validateInputs() {
        let allValid = true;
        this.inputList.forEach((input) => {
            if (!input.checkValidity()) {
                allValid = false;
            }
            input.reportValidity();
        });
        this.toggleButton(allValid);
        return allValid;
    }
    toggleButton(validation) {
        if (!validation) {
            this.button.disabled = true;
            this.button.classList.add(this.disableButton);
        }
        else {
            this.button.disabled = false;
            this.button.classList.remove(this.disableButton);
        }
    }
    handleInput = (evt) => {
        this.validateInputs();
        const input = evt.target;
        const errorId = `#${input.id}-error`;
        const errorElement = this.element.querySelector(errorId);
        if (!input.checkValidity()) {
            input.classList.add(this.inputError);
            errorElement.classList.add(this.showError);
            errorElement.textContent = input.validationMessage;
        }
        else {
            input.classList.remove(this.inputError);
            errorElement.classList.remove(this.showError);
            errorElement.textContent = "";
        }
    };
    getInputValues() {
        const formValues = {};
        this.inputList.forEach((input) => {
            formValues[input.name] = input.value;
        });
        return formValues;
    }
    handleSubmit = (evt) => {
        evt.preventDefault();
        this.handleFormSubmit(this.getInputValues());
    };
    setEventListeners() {
        this.element.addEventListener("submit", this.handleSubmit);
        this.element.addEventListener("input", this.handleInput);
    }
    enableValidation() {
        this.setEventListeners();
    }
    resetValidation() {
        this.element.reset();
    }
}
//# sourceMappingURL=FormValidator.js.map
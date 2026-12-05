import { defaultFormConfig } from "../utils/constants.js"
import type { FormConfig } from "../utils/constants.js";

export interface FormValues {
    [key: string]: string
}

export class FormValidator {
    protected element!: HTMLFormElement;
    private inputList: NodeListOf<HTMLInputElement>;
    private button: HTMLButtonElement;
    private showError: string;
    private inputError: string;
    private disableButton: string;
    private handleFormSubmit: (data: { [key: string]: string }) => void;

    constructor(data: FormConfig, element: HTMLFormElement, handleFormSubmit: (data: { [key: string]: string }) => void) {
        this.element = element;
        this.inputList = this.element.querySelectorAll<HTMLInputElement>(data.inputElements);
        this.button = this.element.querySelector<HTMLButtonElement>(data.buttonElement)!;
        this.showError = data.showErrorMssgStyle;
        this.inputError = data.inputErrorStyle;
        this.disableButton = data.disableBttnStyle;
        this.handleFormSubmit = handleFormSubmit;
    }

    private validateInputs(): boolean {
        let allValid = true;

        this.inputList.forEach((input) => {
            if (!input.checkValidity()) {
                allValid = false;
            }
            input.reportValidity();
        })
        this.toggleButton(allValid)
        return allValid
    }

    private toggleButton(validation: boolean) {
        if (!validation) {
            this.button.disabled = true;
            this.button.classList.add(this.disableButton);
        } else {
            this.button.disabled = false;
            this.button.classList.remove(this.disableButton)
        }
    }

    private handleInput = (evt: InputEvent): void => {
        this.validateInputs();
        const input = evt.target as HTMLInputElement;
        const errorId = `#${input.id}-error`;
        const errorElement = this.element.querySelector(errorId) as HTMLSpanElement;

        if (!input.checkValidity()) {
            input.classList.add(this.inputError)
            errorElement.classList.add(this.showError)
            errorElement.textContent = input.validationMessage
        } else {
            input.classList.remove(this.inputError);
            errorElement.classList.remove(this.showError)
            errorElement.textContent = ""
        }
    }

    private getInputValues(): FormValues {
        const formValues: FormValues = {};
        this.inputList.forEach((input) => {
            formValues[input.name] = input.value
        })

        return formValues
    }

    private handleSubmit = (evt: SubmitEvent): void => {
        evt.preventDefault();
        this.handleFormSubmit(this.getInputValues());
    }

    private setEventListeners() {
        this.element.addEventListener("submit", this.handleSubmit)
        this.element.addEventListener("input", this.handleInput)
    }

    enableValidation() {
        this.setEventListeners();
    }

    resetValidation() {
        this.element.reset();
    }
}
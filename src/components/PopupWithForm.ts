import { Popup } from "./Popup";
import type { FormValues } from "./FormValidator";

type SubmitForm = (data: FormValues) => void;

export class PopupWithForm extends Popup {
    private submit: SubmitForm;

    constructor(selector: string, submit: SubmitForm) {
        super(selector)
        this.submit = submit;
    }

    private getInputValues(): FormValues {
        const inputs = this.element.querySelectorAll(".popup__input") as NodeListOf<HTMLInputElement>
        const inputValues: FormValues = {};
        inputs.forEach((input) => {
            inputValues[input.name] = input.value
        })
        return inputValues;
    }

    setEventListeners(): void {
        super.setEventListeners();
        this.element.addEventListener("submit", (evt: SubmitEvent) => {
            evt.preventDefault();
            const values = this.getInputValues()
            this.submit(values);
        })
    }

    close(): void {
        super.close();
        const form = this.element.querySelector(".popup__form") as HTMLFormElement;
        form.reset();
    }
}
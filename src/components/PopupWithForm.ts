import { Popup } from "./Popup.js";
import type { FormValues } from "./FormValidator.js";

type SubmitForm = (data: FormValues) => void;

export class PopupWithForm extends Popup {
    private submit: SubmitForm;

    constructor(selector: string, submit: SubmitForm) {
        super(selector)
        this.submit = submit;
    }

    setEventListeners(): void {
        super.setEventListeners();
    }

    close(): void {
        super.close();
        const form = this.element.querySelector(".popup__form") as HTMLFormElement;
        form.reset();
    }
}
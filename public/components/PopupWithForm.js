import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    submit;
    constructor(selector, submit) {
        super(selector);
        this.submit = submit;
    }
    setEventListeners() {
        super.setEventListeners();
    }
    close() {
        super.close();
        const form = this.element.querySelector(".popup__form");
        form.reset();
    }
}
//# sourceMappingURL=PopupWithForm.js.map
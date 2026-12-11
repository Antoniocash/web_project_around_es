import { Popup } from "./Popup.js";
import type { FormValues } from "./FormValidator.js";
type SubmitForm = (data: FormValues) => void;
export declare class PopupWithForm extends Popup {
    private submit;
    constructor(selector: string, submit: SubmitForm);
    setEventListeners(): void;
    close(): void;
}
export {};
//# sourceMappingURL=PopupWithForm.d.ts.map
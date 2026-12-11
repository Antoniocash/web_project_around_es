import type { FormConfig } from "../utils/constants.js";
export interface FormValues {
    [key: string]: string;
}
export declare class FormValidator {
    protected element: HTMLFormElement;
    private inputList;
    private button;
    private showError;
    private inputError;
    private disableButton;
    private handleFormSubmit;
    constructor(data: FormConfig, element: HTMLFormElement, handleFormSubmit: (data: {
        [key: string]: string;
    }) => void);
    private validateInputs;
    private toggleButton;
    private handleInput;
    private getInputValues;
    private handleSubmit;
    private setEventListeners;
    enableValidation(): void;
    resetValidation(): void;
}
//# sourceMappingURL=FormValidator.d.ts.map
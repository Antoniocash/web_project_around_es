export interface FormConfig {
    inputElements: string;
    buttonElement: string;
    disableBttnStyle: string;
    inputErrorStyle: string;
    showErrorMssgStyle: string;
}
export declare const defaultFormConfig: FormConfig;
declare const nameInputSelector = ".popup__input_type_name";
declare const jobInputSelector = ".popup__input_type_description";
declare const cardTemplateSelector = "#card-template";
declare const addCardBttnSelector = ".profile__add-button";
declare const profileFormSelector = "#edit-profile-form";
declare const newCardPopupSelector = "#new-card-popup";
declare const cardFormSelector = "#new-card-form";
declare const editProfileBttnSelector = ".profile__edit-button";
declare const profileTitleSelector = ".profile__title";
declare const profileJobSelector = ".profile__description";
declare const editProfilePopupSelector = "#edit-popup";
declare const popupWithImageSelector = "#image-popup";
declare const cardSectionSelector = ".cards__list";
declare const initialCards: {
    name: string;
    link: string;
}[];
export { initialCards, cardSectionSelector, nameInputSelector, jobInputSelector, cardTemplateSelector, addCardBttnSelector, profileFormSelector, newCardPopupSelector, cardFormSelector, editProfileBttnSelector, profileTitleSelector, profileJobSelector, editProfilePopupSelector, popupWithImageSelector, };
//# sourceMappingURL=constants.d.ts.map
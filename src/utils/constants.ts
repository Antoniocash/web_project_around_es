/* Used in FormValidator.ts */
export interface FormConfig {
    inputElements: string,
    buttonElement: string,
    disableBttnStyle: string,
    inputErrorStyle: string,
    showErrorMssgStyle: string,
}

export const defaultFormConfig: FormConfig = {
    inputElements: ".popup__input",
    buttonElement: ".popup__button",
    disableBttnStyle: "popup__button_disabled",
    inputErrorStyle: "popup__input_type_error",
    showErrorMssgStyle: "popup__error_visible"
}

/* Used in index.ts */
const nameInputSelector = ".popup__input_type_name";
const jobInputSelector = ".popup__input_type_description";
const cardTemplateSelector = "#card-template";
const addCardBttnSelector = ".profile__add-button";
const profileFormSelector = "#edit-profile-form";
const newCardPopupSelector = "#new-card-popup"
const cardFormSelector = "#new-card-form";
const editProfileBttnSelector = ".profile__edit-button";
const profileTitleSelector = ".profile__title";
const profileJobSelector = ".profile__description";
const editProfilePopupSelector = "#edit-popup";
const popupWithImageSelector = "#image-popup"
const cardSectionSelector = ".cards__list"

const initialCards = [
    {
        name: "Valle de Yosemite",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
    },
    {
        name: "Lago Louise",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
    },
    {
        name: "Montañas Calvas",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_bald-mountains.jpg",
    },
    {
        name: "Latemar",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_latemar.jpg",
    },
    {
        name: "Parque Nacional de la Vanoise",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_vanoise.jpg",
    },
    {
        name: "Lago di Braies",
        link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lago.jpg",
    },
];

export {
    initialCards,
    cardSectionSelector,
    nameInputSelector,
    jobInputSelector,
    cardTemplateSelector,
    addCardBttnSelector,
    profileFormSelector,
    newCardPopupSelector,
    cardFormSelector,
    editProfileBttnSelector,
    profileTitleSelector,
    profileJobSelector,
    editProfilePopupSelector,
    popupWithImageSelector,
}
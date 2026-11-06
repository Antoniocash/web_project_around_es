/*
All typed selectors for final index.ts

const editProfileBttn = document.querySelector(".profile__edit-button") as HTMLButtonElement;
const editProfileModal = document.querySelector("#edit-popup") as HTMLElement;
const closeProfileBttn = editProfileModal.querySelector(".popup__close") as HTMLButtonElement;
const profileTitle = document.querySelector(".profile__title") as HTMLElement;
const profileJob = document.querySelector(".profile__description") as HTMLElement;
const cardContainer = document.querySelector(".cards__list") as HTMLElement;
const newCardBttn = document.querySelector(".profile__add-button") as HTMLButtonElement;
const newCardModal = document.querySelector("#new-card-popup") as HTMLElement;
const newCardTitleError = document.querySelector("#input-name-error") as HTMLElement;
const newCardUrlError = document.querySelector("#input-link-error") as HTMLElement;
const closeNewCardBttn = newCardModal.querySelector(".popup__close") as HTMLButtonElement;
const profileNameError = editProfileModal.querySelector("#profile-name-error") as HTMLElement;
const profileJobError = editProfileModal.querySelector("#profile-job-error") as HTMLElement;
const zoomCardModal = document.querySelector("#image-popup") as HTMLElement;
const zoomModalCloseBtn = zoomCardModal.querySelector(".popup__close") as HTMLButtonElement;
const zoomModalImg = zoomCardModal.querySelector(".popup__image") as HTMLImageElement;
const zoomModalCaption = zoomCardModal.querySelector(".popup__caption") as HTMLElement;
const cardFormElement = document.querySelector("#new-card-form") as HTMLFormElement;
const profileFormElement = document.querySelector("#edit-profile-form") as HTMLFormElement;
const cardTemplate = document.querySelector("#card-template") as HTMLTemplateElement;
const popupModals = document.querySelectorAll(".popup") as NodeListOf<HTMLElement>;
*/


const newCardBttn = document.querySelector(".profile__add-button");
const newCardTitleInput = document.querySelector(".popup__input_type_card-name");
const newCardUrlInput = document.querySelector(".popup__input_type_url");
const profileModalName = document.querySelector(".popup__input_type_name");
const profileModalJob = document.querySelector(".popup__input_type_description");
const cardSubmitButton = document.querySelector("#card-submit-button");
const profileSubmitButton = document.querySelector("#profile-submit-button");


export interface FormConfig {

    inputElements: string,
    buttonElement: string,
    disableBttnStyle: string,
    inputErrorStyle: string,
    showErrorMssgStyle: string,

}

export const defaultFormConfig = {

    inputElements: ".popup__input",
    buttonElement: ".popup__button",
    disableBttnStyle: "popup__button_disabled",
    inputErrorStyle: "popup__input_type_error",
    showErrorMssgStyle: "popup__error_visible"

}
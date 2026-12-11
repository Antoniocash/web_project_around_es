import type { FormValues } from "./components/FormValidator.js"
import { Section } from "./components/Section.js";
import { UserInfo, type UserInfoValues } from "./components/UserInfo.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { Card, type CardData } from "./components/Card.js";
import {
    initialCards,
    cardSectionSelector,
    defaultFormConfig,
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
    popupWithImageSelector
} from "./utils/constants.js";
import { FormValidator } from "./components/FormValidator.js";

const editProfileBttn = document.querySelector(editProfileBttnSelector) as HTMLButtonElement;
const cardFormElement = document.querySelector(cardFormSelector) as HTMLFormElement;
const profileFormElement = document.querySelector(profileFormSelector) as HTMLFormElement;
const newCardBttn = document.querySelector(addCardBttnSelector) as HTMLButtonElement;
const nameInput = document.querySelector(nameInputSelector) as HTMLInputElement;
const jobInput = document.querySelector(jobInputSelector) as HTMLInputElement;

//////////////* Section *//////////////
function renderer(data: CardData) {
    const newCardInstance = new Card(data, cardTemplateSelector, () => handleCardClick(data))
    const newCard = newCardInstance.getView();
    return newCard
}
const newSectionInstance = new Section({ items: initialCards, renderer: renderer }, cardSectionSelector)

newSectionInstance.renderItems();
//////////////* Popups *//////////////

//Profile Form Popup
/* Edit Profile handler */
const editProfilePopup = new PopupWithForm(editProfilePopupSelector, (data) => handleProfileFormSubmit(data))
function handleOpenEditProfile() {
    editProfilePopup.open();
    const newInfo = userInfo.getUserInfo();
    nameInput.value = newInfo.name;
    jobInput.value = newInfo.job;
}

/* Profile Form Submission*/
const userInfo = new UserInfo({ name: profileTitleSelector, job: profileJobSelector });
function handleProfileFormSubmit(data: FormValues) {
    const newData = { name: data.name, job: data.description }
    userInfo.setUserInfo(newData as UserInfoValues);
    editProfilePopup.close()
}

//Image Popup
const cardPopup = new PopupWithImage(popupWithImageSelector);

//Card From Popup
/* New Card Creation */
function handleCardClick(data: CardData): void {
    cardPopup.renderPopup(data.name, data.link);
}

function handleCardFormSubmit(data: FormValues) {
    const newCardData = { name: data["place-name"], link: data.link }
    console.log(newCardData)
    const newCard = renderer(newCardData as CardData);
    newSectionInstance.addItem(newCard);
    cardFormPopup.close();
}
const cardFormPopup = new PopupWithForm(newCardPopupSelector, (data) => handleCardFormSubmit(data))


function handleOpenNewCardPopup() {
    cardFormPopup.open();
}

/* Form Validations*/
const profileFormValidation = new FormValidator(defaultFormConfig, profileFormElement, (data) => handleProfileFormSubmit(data));
const cardFormValidation = new FormValidator(defaultFormConfig, cardFormElement, (data) => handleCardFormSubmit(data));

profileFormValidation.enableValidation();
cardFormValidation.enableValidation();

/////////////* Event Listeners *///////////
editProfileBttn.addEventListener("click", () => handleOpenEditProfile())
newCardBttn.addEventListener("click", () => handleOpenNewCardPopup())
cardFormPopup.setEventListeners();
cardPopup.setEventListeners();
editProfilePopup.setEventListeners();

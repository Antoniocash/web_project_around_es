import { checkInputValidity, resetValidation, toggleButtonState, setEventListeners as setValidationListeners, } from "./validate.js";
const editProfileBttn = document.querySelector(".profile__edit-button");
const editProfileModal = document.querySelector("#edit-popup");
const closeProfileBttn = editProfileModal.querySelector(".popup__close");
const profileTitle = document.querySelector(".profile__title");
const profileJob = document.querySelector(".profile__description");
const cardContainer = document.querySelector(".cards__list");
const newCardBttn = document.querySelector(".profile__add-button");
const newCardModal = document.querySelector("#new-card-popup");
const newCardTitleError = document.querySelector("#input-name-error");
const newCardUrlError = document.querySelector("#input-link-error");
const closeNewCardBttn = newCardModal.querySelector(".popup__close");
const profileNameError = editProfileModal.querySelector("#profile-name-error");
const profileJobError = editProfileModal.querySelector("#profile-job-error");
const zoomCardModal = document.querySelector("#image-popup");
const zoomModalCloseBtn = zoomCardModal.querySelector(".popup__close");
const zoomModalImg = zoomCardModal.querySelector(".popup__image");
const zoomModalCaption = zoomCardModal.querySelector(".popup__caption");
const cardFormElement = document.querySelector("#new-card-form");
const profileFormElement = document.querySelector("#edit-profile-form");
const cardTemplate = document.querySelector("#card-template");
const popupModals = document.querySelectorAll(".popup");
/* Sample Array */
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



function handleOpenEditModal() {
    openModal(editProfileModal);
    fillProfileForm();
    toggleButtonState(profileModalName, profileModalJob, profileSubmitButton);
    profileSubmitButton.disabled = true;
    profileSubmitButton.classList.add("popup__button_disabled");
}
/* Edit Profile function */
function handleProfileFormSubmit(evt) {
    evt.preventDefault();
    checkInputValidity(profileModalName, profileNameError, profileModalJob, profileJobError);
    if (profileModalName.checkValidity() && profileModalJob.checkValidity()) {
        const newNameValue = profileModalName.value;
        const newJobValue = profileModalJob.value;
        profileJob.textContent = newJobValue;
        profileTitle.textContent = newNameValue;
        closeModal(editProfileModal);
    }
}
/* New card submission function */
function handleCardFormSubmit(evt) {
    evt.preventDefault();
    checkInputValidity(newCardTitleInput, newCardTitleError, newCardUrlInput, newCardUrlError);
    if (newCardTitleInput.checkValidity() && newCardUrlInput.checkValidity()) {
        renderCard(newCardTitleInput.value, newCardUrlInput.value, cardContainer);
        closeModal(newCardModal);
        newCardTitleInput.value = "";
        newCardUrlInput.value = "";
    }
}
/* Event Listeners */
function setEventListeners() {
    editProfileBttn.addEventListener("click", () => handleOpenEditModal());
    closeProfileBttn.addEventListener("click", () => closeModal(editProfileModal));
    newCardBttn.addEventListener("click", () => openModal(newCardModal));
    closeNewCardBttn.addEventListener("click", () => closeModal(newCardModal));
    zoomModalCloseBtn.addEventListener("click", () => closeModal(zoomCardModal));
    profileFormElement.addEventListener("submit", handleProfileFormSubmit);
    cardFormElement.addEventListener("submit", handleCardFormSubmit);
    setValidationListeners(newCardTitleInput, newCardTitleError, newCardUrlInput, newCardUrlError, cardSubmitButton, profileModalName, profileNameError, profileModalJob, profileJobError, profileSubmitButton);
    /* Modal closing function */
    popupModals.forEach((popup) => {
        popup.addEventListener("click", (evt) => {
            if (evt.target === popup) {
                closeModal(popup);
            }
        });
    });
}
setEventListeners();
initialCards.forEach((card) => {
    renderCard(card.name, card.link, cardContainer);
});
console.log(profileModalName, profileModalJob, profileNameError, profileJobError);
//# sourceMappingURL=index.js.map
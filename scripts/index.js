import { checkInputValidity, resetValidity } from "./validate.js";
const editProfileBttn = document.querySelector(".profile__edit-button");
const editProfileModal = document.querySelector("#edit-popup");
const closeProfileBttn = editProfileModal.querySelector(".popup__close");
const profileTitle = document.querySelector(".profile__title");
const profileJob = document.querySelector(".profile__description");
const cardContainer = document.querySelector(".cards__list");
const newCardBttn = document.querySelector(".profile__add-button");
const newCardModal = document.querySelector("#new-card-popup");
const newCardTitleInput = newCardModal.querySelector(
  ".popup__input_type_card-name",
);
const newCardTitleError = document.querySelector("#input-name-error");
const newCardUrlInput = newCardModal.querySelector(".popup__input_type_url");
const newCardUrlError = document.querySelector("#input-link-error");
const cardSubmitButton = document.querySelector("#card-submit-button");
const closeNewCardBttn = newCardModal.querySelector(".popup__close");
const profileModalName = editProfileModal.querySelector(
  ".popup__input_type_name",
);
const profileNameError = editProfileModal.querySelector("#profile-name-error");
const profileModalJob = editProfileModal.querySelector(
  ".popup__input_type_description",
);
const profileJobError = editProfileModal.querySelector("#profile-job-error");
const profileSubmitButton = editProfileModal.querySelector(
  "#profile-submit-button",
);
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

/* Card Rendering */
function getCardElement(
  name = "Sin título",
  link = "./images/placeholder.jpg",
) {
  const cardElement = cardTemplate.content
    .querySelector(".card")
    .cloneNode(true);
  const titleElement = cardElement.querySelector(".card__title");
  titleElement.textContent = name;

  const imgElement = cardElement.querySelector(".card__image");
  imgElement.src = link;
  imgElement.alt = name;

  const cardLikeBttn = cardElement.querySelector(".card__like-button");

  function likeBttnHandler() {
    cardLikeBttn.classList.toggle("card__like-button_is-active");
  }
  cardLikeBttn.addEventListener("click", likeBttnHandler);

  const cardDeleteBttn = cardElement.querySelector(".card__delete-button");

  function deleteBttnHandler() {
    cardElement.remove();
  }

  function openImgModal() {
    openModal(zoomCardModal);
    zoomModalImg.src = link;
    zoomModalImg.alt = name;
    zoomModalCaption.textContent = name;
  }

  imgElement.addEventListener("click", openImgModal);
  zoomModalCloseBtn.addEventListener("click", () => closeModal(zoomCardModal));
  cardDeleteBttn.addEventListener("click", deleteBttnHandler);

  return cardElement;
}

function renderCard(name, link, ctn) {
  const cardEl = getCardElement(name, link);
  ctn.prepend(cardEl);
}

function fillProfileForm() {
  profileModalName.value = profileTitle.textContent;
  profileModalJob.value = profileJob.textContent;
}

/* Modal (pop-ups) functions */
function openModal(modal) {
  return modal.classList.add("popup_is-opened");
}

function closeModal(modal) {
  const modalForm = modal.querySelector(".popup__form");
  if (modalForm) {
    const inputs = modalForm.querySelectorAll(".popup__input");
    const errors = modalForm.querySelectorAll(".popup__error");
    if (inputs[1] && errors[1]) {
      resetValidity(inputs[0], errors[0], inputs[1], errors[1]);
    }
    inputs.forEach((input) => {
      input.value = "";
    });
  }

  return modal.classList.remove("popup_is-opened");
}

function handleOpenEditModal() {
  openModal(editProfileModal);
  fillProfileForm();
  toggleButtonState(profileModalName, profileModalJob, profileSubmitButton);
  profileSubmitButton.disabled = true;
  profileSubmitButton.classList.add("popup__button_disabled");
}

/* Button toggle function */
function toggleButtonState(firstInput, secondInput, button) {
  if (firstInput.checkValidity() && secondInput.checkValidity()) {
    button.disabled = false;
    button.classList.remove("popup__button_disabled");
  } else {
    button.disabled = true;
    button.classList.add("popup__button_disabled");
  }
}

/* Edit Profile function */
function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  checkInputValidity(
    profileModalName,
    profileNameError,
    profileModalJob,
    profileJobError,
  );

  if (profileModalName.checkValidity() && profileModalJob.checkValidity()) {
    let newNameValue = profileModalName.value;
    let newJobValue = profileModalJob.value;

    profileJob.textContent = newJobValue;
    profileTitle.textContent = newNameValue;
    closeModal(editProfileModal);
  }
}

/* New card submission function */
function handleCardFormSubmit(evt) {
  evt.preventDefault();

  checkInputValidity(
    newCardTitleInput,
    newCardTitleError,
    newCardUrlInput,
    newCardUrlError,
  );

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

  closeProfileBttn.addEventListener("click", () =>
    closeModal(editProfileModal),
  );

  newCardBttn.addEventListener("click", () => openModal(newCardModal));

  closeNewCardBttn.addEventListener("click", () => closeModal(newCardModal));

  zoomModalCloseBtn.addEventListener("click", () => closeModal(zoomCardModal));

  profileFormElement.addEventListener("submit", handleProfileFormSubmit);

  newCardTitleInput.addEventListener("input", () =>
    toggleButtonState(newCardTitleInput, newCardUrlInput, cardSubmitButton),
  );
  newCardUrlInput.addEventListener("input", () =>
    toggleButtonState(newCardTitleInput, newCardUrlInput, cardSubmitButton),
  );

  profileModalName.addEventListener("input", () =>
    toggleButtonState(profileModalName, profileModalJob, profileSubmitButton),
  );

  profileModalJob.addEventListener("input", () =>
    toggleButtonState(profileModalName, profileModalJob, profileSubmitButton),
  );

  document.addEventListener("keydown", (evt) => {
    const activeModal = document.querySelector(".popup_is-opened");
    if (activeModal && evt.key === "Escape") {
      closeModal(activeModal);
    }
  });

  cardFormElement.addEventListener("submit", handleCardFormSubmit);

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

console.log(
  profileModalName,
  profileModalJob,
  profileNameError,
  profileJobError,
);

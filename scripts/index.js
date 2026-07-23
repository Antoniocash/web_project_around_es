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
const newCardUrlInput = newCardModal.querySelector(".popup__input_type_url");
const closeNewCardBttn = newCardModal.querySelector(".popup__close");
const profileModalName = editProfileModal.querySelector(
  ".popup__input_type_name",
);
const profileModalJob = editProfileModal.querySelector(
  ".popup__input_type_description",
);
const zoomCardModal = document.querySelector("#image-popup");
const zoomModalCloseBtn = zoomCardModal.querySelector(".popup__close");
const zoomModalImg = zoomCardModal.querySelector(".popup__image");
const zoomModalCaption = zoomCardModal.querySelector(".popup__caption");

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

const cardTemplate = document.querySelector("#card-template");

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

  zoomModalCloseBtn.addEventListener("click", closeModal(zoomCardModal));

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

function openModal(modal) {
  return modal.classList.add("popup_is-opened");
}

function closeModal(modal) {
  return modal.classList.remove("popup_is-opened");
}

function handleOpenEditModal() {
  openModal(editProfileModal);
  fillProfileForm();
}

editProfileBttn.addEventListener("click", () => handleOpenEditModal());

closeProfileBttn.addEventListener("click", () => closeModal(editProfileModal));

newCardBttn.addEventListener("click", () => openModal(newCardModal));

closeNewCardBttn.addEventListener("click", () => closeModal(newCardModal));

zoomModalCloseBtn.addEventListener("click", () => closeModal(zoomCardModal));

let formElement = document.querySelector("#edit-profile-form");

function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  let newNameValue = profileModalName.value;
  let newJobValue = profileModalJob.value;

  profileJob.textContent = newJobValue;
  profileTitle.textContent = newNameValue;

  closeModal(editProfileModal);
}

formElement.addEventListener("submit", handleProfileFormSubmit);

let cardFormElement = document.querySelector("#new-card-form");

function handleCardFormSubmit(evt) {
  evt.preventDefault();

  renderCard(newCardTitleInput.value, newCardUrlInput.value, cardContainer);

  closeModal(newCardModal);
  newCardTitleInput.value = "";
  newCardUrlInput.value = "";
}

cardFormElement.addEventListener("submit", handleCardFormSubmit);

initialCards.forEach((card) => {
  renderCard(card.name, card.link, cardContainer);
});

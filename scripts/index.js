const editProfileBttn = document.querySelector(".profile__edit-button");
const editProfileModal = document.querySelector("#edit-popup");
const closeProfileBttn = editProfileModal.querySelector(".popup__close");
const profileTitle = document.querySelector(".profile__title");
const profileJob = document.querySelector(".profile__description");

const modalName = editProfileModal.querySelector(".popup__input_type_name");
const modalJob = editProfileModal.querySelector(
  ".popup__input_type_description",
);

console.log(profileTitle.textContent);

function fillProfileForm() {
  modalName.value = profileTitle.textContent;
  modalJob.value = profileJob.textContent;
}

function openModal(modal) {
  return modal.classList.add("popup_is-opened");
}

function handleOpenEditModal() {
  fillProfileForm();
  openModal(editProfileModal);
}

function closeModal(modal) {
  return modal.classList.remove("popup_is-opened");
}

editProfileBttn.addEventListener("click", () => handleOpenEditModal());

closeProfileBttn.addEventListener("click", () => closeModal(editProfileModal));

let formElement = document.querySelector("#edit-profile-form");

function handleProfileFormSubmit(evt) {
  evt.preventDefault();

  let newNameValue = modalName.value;
  let newJobValue = modalJob.value;

  // Selecciona los elementos donde se introducirán los valores de los campos
  profileJob.textContent = newJobValue;
  profileTitle.textContent = newNameValue;
  // Inserta nuevos valores utilizando la propiedad textContent
  // de los elementos seleccionados
}

// Conecta el controlador (handler) al formulario:
// se observará el evento submit
formElement.addEventListener("submit", handleProfileFormSubmit);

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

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

initialCards.forEach(function (place) {
  console.log(place.name);
});

//---------------------------
const editProfileButton = document.querySelector(".profile__edit-button");
const openProfileModal = document.querySelector("#edit-popup");
const closeEditProfile = document.querySelector(".popup__close");
const profileName = document.querySelector(".profile__title");
const editProfileName = document.querySelector(".popup__input_type_name");
const profileDescription = document.querySelector(".profile__description");
const editProfileDescription = document.querySelector(
  ".popup__input_type_description",
);
const submitProfile = document.querySelector("#edit-profile-form");

//------ comienzan acciones
editProfileButton.addEventListener("click", handleOpenEditModal);
submitProfile.addEventListener("submit", handleProfileFormSubmit);

closeEditProfile.addEventListener("click", function () {
  closeModal(openProfileModal);
});

//------ funciones "dentro" de las acciones
function openModal(popup) {
  popup.classList.add("popup_is-opened");
}

function closeModal(popup) {
  popup.classList.remove("popup_is-opened");
}

function fillProfileForm() {
  editProfileName.value = profileName.textContent;
  editProfileDescription.value = profileDescription.textContent;
}

function handleOpenEditModal() {
  console.log("clic detectado");
  openModal(openProfileModal);
  fillProfileForm();
}

function handleProfileFormSubmit(evt) {
  evt.preventDefault();
  profileName.textContent = editProfileName.value;
  profileDescription.textContent = editProfileDescription.value;
  closeModal(openProfileModal);
}

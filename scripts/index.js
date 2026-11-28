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
const cardTemplate = document.querySelector("#card-template");
const cardContainer = document.querySelector(".cards__list");

const newCardBtn = document.querySelector(".profile__add-button");
const openCardModal = document.querySelector("#new-card-popup");
const closeCardModal = openCardModal.querySelector(".popup__close");
const newCardTitle = document.querySelector(".popup__input_type_card-name");
const newCardImage = document.querySelector(".popup__input_type_url");
const submitNewCard = openCardModal.querySelector("#new-card-form");

const imageModal = document.querySelector("#image-popup");
const closeImageModal = imageModal.querySelector(".popup__close");
const imageModalImage = imageModal.querySelector(".popup__image");
const imageModalCaption = imageModal.querySelector(".popup__caption");

//------ comienzan acciones
editProfileButton.addEventListener("click", handleOpenEditModal);
submitProfile.addEventListener("submit", handleProfileFormSubmit);
closeEditProfile.addEventListener("click", function () {
  closeModal(openProfileModal);
});

initialCards.forEach(function (card) {
  renderCard(card.name, card.link, cardContainer);
});

newCardBtn.addEventListener("click", handleOpenCardModal); // abrir pop-up card
submitNewCard.addEventListener("submit", handleCardFormSubmit);
closeCardModal.addEventListener("click", function () {
  closeModal(openCardModal);
});

closeImageModal.addEventListener("click", function () {
  closeModal(imageModal);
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

function getCardElement(
  name = "Sin título",
  link = "./images/placeholder.jpg",
) {
  const cardElement = cardTemplate.content.cloneNode(true);
  const cardTitle = cardElement.querySelector(".card__title");
  const cardImage = cardElement.querySelector(".card__image");

  cardImage.src = link;
  cardImage.alt = name;
  cardTitle.textContent = name;

  const likeButton = cardElement.querySelector(".card__like-button");
  likeButton.addEventListener("click", handleLikeButton);

  const deleteButton = cardElement.querySelector(".card__delete-button");
  deleteButton.addEventListener("click", handleDeleteButton);

  cardImage.addEventListener("click", handleOpenImageModal);

  return cardElement;
}

function renderCard(name, link, cardContainer) {
  cardContainer.prepend(getCardElement(name, link));
}

function handleOpenCardModal() {
  console.log("clic detectado");
  openModal(openCardModal);
  fillProfileForm();
}

function handleCardFormSubmit(evt) {
  evt.preventDefault();
  renderCard(newCardTitle.value, newCardImage.value, cardContainer);
  closeModal(openCardModal);
}

function handleLikeButton(evt) {
  evt.preventDefault();
  console.log("le diste like :)");
  evt.target.classList.toggle("card__like-button_is-active");
}

function handleDeleteButton(evt) {
  evt.preventDefault();
  const card = evt.target.closest(".card");
  card.remove();
}

function handleOpenImageModal(evt) {
  openModal(imageModal);
  console.log("abrir esta publicación");

  const cardTitle = evt.target.closest(".card").querySelector(".card__title");
  imageModalCaption.textContent = cardTitle.textContent;

  const cardImage = evt.target.closest(".card").querySelector(".card__image");
  imageModalImage.src = cardImage.src;

  imageModalImage.alt = cardTitle.textContent;
}

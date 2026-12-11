export class Card {
    element;
    titleElement;
    imgElement;
    likeBttn;
    deleteBttn;
    data;
    templateSelector;
    handleCardClick;
    constructor(data, templateSelector, handleCardClick) {
        this.data = data;
        this.templateSelector = templateSelector;
        this.handleCardClick = handleCardClick;
        const cardTemplate = document.querySelector(this.templateSelector);
        const cardElement = cardTemplate.content.querySelector(".card").cloneNode(true);
        this.element = cardElement;
        this.imgElement = cardElement.querySelector(".card__image");
        this.titleElement = cardElement.querySelector(".card__title");
        this.likeBttn = cardElement.querySelector(".card__like-button");
        this.deleteBttn = cardElement.querySelector(".card__delete-button");
        this.titleElement.textContent = data.name;
        this.imgElement.src = data.link;
        this.imgElement.alt = data.name;
        this.setEventListeners();
    }
    setEventListeners() {
        this.likeBttn.addEventListener("click", () => { this.likeBttn.classList.toggle("card__like-button_is-active"); });
        this.deleteBttn.addEventListener("click", () => { this.element.remove(); });
        this.imgElement.addEventListener("click", this.handleCardClick);
    }
    getView() {
        return this.element;
    }
}
//# sourceMappingURL=Card.js.map
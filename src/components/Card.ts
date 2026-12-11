export interface CardData {
    name: string,
    link: string,
}

export class Card {
    protected element!: HTMLElement;
    private titleElement!: HTMLElement;
    private imgElement!: HTMLImageElement;
    private likeBttn!: HTMLButtonElement;
    private deleteBttn!: HTMLButtonElement;
    private data: CardData;
    private templateSelector: string;
    private handleCardClick: (evt: MouseEvent) => void;

    constructor(data: CardData, templateSelector: string, handleCardClick: (evt: MouseEvent) => void) {
        this.data = data;
        this.templateSelector = templateSelector;
        this.handleCardClick = handleCardClick;

        const cardTemplate = document.querySelector(this.templateSelector) as HTMLTemplateElement;
        const cardElement = cardTemplate.content.querySelector(".card")!.cloneNode(true) as HTMLElement;
        this.element = cardElement;

        this.imgElement = cardElement.querySelector(".card__image") as HTMLImageElement;
        this.titleElement = cardElement.querySelector(".card__title") as HTMLElement;
        this.likeBttn = cardElement.querySelector(".card__like-button") as HTMLButtonElement;
        this.deleteBttn = cardElement.querySelector(".card__delete-button") as HTMLButtonElement;

        this.titleElement.textContent = data.name
        this.imgElement.src = data.link
        this.imgElement.alt = data.name
        this.setEventListeners()
    }

    private setEventListeners(): void {
        this.likeBttn.addEventListener("click", () => { this.likeBttn.classList.toggle("card__like-button_is-active") });
        this.deleteBttn.addEventListener("click", () => { this.element.remove() });
        this.imgElement.addEventListener("click", this.handleCardClick);
    }

    getView(): HTMLElement {
        return this.element;
    }

}
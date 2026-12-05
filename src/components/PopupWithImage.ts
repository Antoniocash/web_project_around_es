import { Popup } from "./Popup";

export class PopupWithImage extends Popup {
    private imageUrl: string;
    private name: string;

    constructor(selector: string, imageUrl: string, name: string) {
        super(selector);
        this.imageUrl = imageUrl;
        this.name = name;
    }

    open(): void {
        super.open();
        const popupImg = this.element.querySelector(".popup__image") as HTMLImageElement;
        const popupImgTxt = this.element.querySelector(".popup__caption") as HTMLElement;
        popupImg.src = this.imageUrl;
        popupImg.alt = this.name;
        popupImgTxt.textContent = this.name;
    }
}
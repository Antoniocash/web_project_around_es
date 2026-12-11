import { Popup } from "./Popup.js";

export class PopupWithImage extends Popup {
    private link: string = "";
    private name: string = "";

    constructor(selector: string) {
        super(selector);
    }

    open(): void {
        super.open();
        const popupImg = this.element.querySelector(".popup__image") as HTMLImageElement;
        const popupImgTxt = this.element.querySelector(".popup__caption") as HTMLElement;
        popupImg.src = this.link;
        popupImg.alt = this.name;
        popupImgTxt.textContent = this.name;
    }

    renderPopup(name: string, link: string): void {
        this.link = link;
        this.name = name;
        this.open()
    }
}
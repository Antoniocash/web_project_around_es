import { Popup } from "./Popup.js";
export class PopupWithImage extends Popup {
    link = "";
    name = "";
    constructor(selector) {
        super(selector);
    }
    open() {
        super.open();
        const popupImg = this.element.querySelector(".popup__image");
        const popupImgTxt = this.element.querySelector(".popup__caption");
        popupImg.src = this.link;
        popupImg.alt = this.name;
        popupImgTxt.textContent = this.name;
    }
    renderPopup(name, link) {
        this.link = link;
        this.name = name;
        this.open();
    }
}
//# sourceMappingURL=PopupWithImage.js.map
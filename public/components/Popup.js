export class Popup {
    element;
    escHandler;
    constructor(selector) {
        const container = document.querySelector(selector);
        this.element = container;
        this.escHandler = (evt) => this.handleEscClose(evt);
    }
    open() {
        document.addEventListener("keydown", this.escHandler);
        this.element.classList.add("popup_is-opened");
    }
    close() {
        this.element.classList.remove("popup_is-opened");
        document.removeEventListener("keydown", this.escHandler);
    }
    handleEscClose(evt) {
        if (this.element && evt.key === "Escape") {
            this.close();
        }
    }
    handleClickOverlay(evt) {
        if (evt.target === this.element) {
            this.close();
        }
    }
    setEventListeners() {
        const closeBttn = this.element.querySelector(".popup__close");
        closeBttn.addEventListener("click", () => this.close());
        this.element.addEventListener("click", (evt) => this.handleClickOverlay(evt));
    }
}
//# sourceMappingURL=Popup.js.map
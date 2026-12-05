export class Popup {
    protected element!: HTMLElement;
    private escHandler: (evt: KeyboardEvent) => void;

    constructor(selector: string) {

        const container = document.querySelector(selector) as HTMLElement;
        this.element = container;
        this.escHandler = (evt) => this.handleEscClose(evt);
    }

    open(): void {
        document.addEventListener("keydown", this.escHandler);
        this.element.classList.add("popup_is-opened");
    }

    close(): void {
        this.element.classList.remove("popup_is-opened");
        document.removeEventListener("keydown", this.escHandler)
    }

    private handleEscClose(evt: KeyboardEvent): void {
        if (this.element && evt.key === "Escape") {
            this.close()
        }
    }

    private handleClickOverlay(evt: MouseEvent): void {
        if (evt.target === this.element) {
            this.close()
        }
    }

    setEventListeners() {
        const closeBttn = this.element.querySelector(".popup__close") as HTMLButtonElement;
        closeBttn.addEventListener("click", () => this.close())
        this.element.addEventListener("click", (evt) => this.handleClickOverlay(evt))
    }
}
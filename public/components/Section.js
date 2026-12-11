export class Section {
    element;
    items;
    renderer;
    constructor({ items, renderer }, selector) {
        this.items = items;
        this.renderer = renderer;
        const container = document.querySelector(selector);
        this.element = container;
        this.renderItems();
    }
    renderItems() {
        this.items.forEach((item) => {
            const card = this.renderer(item);
            this.addItem(card);
        });
    }
    addItem(element) {
        this.element.append(element);
    }
}
//# sourceMappingURL=Section.js.map
interface SectionData<T> {
    items: T[],
    renderer: (item: T) => HTMLElement,
}

export class Section<T> {
    private element!: HTMLElement;
    private items: T[];
    private renderer: (item: T) => HTMLElement;

    constructor({ items, renderer }: SectionData<T>, selector: string) {
        this.items = items;
        this.renderer = renderer;

        const container = document.querySelector(selector) as HTMLElement;
        this.element = container;

        this.renderItems()
    }

    renderItems(): void {
        this.items.forEach((item) => {
            const card = this.renderer(item);
            this.addItem(card);
        })
    }

    addItem(element: HTMLElement): void {
        this.element.append(element)
    }
}
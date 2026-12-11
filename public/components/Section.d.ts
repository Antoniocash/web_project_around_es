interface SectionData<T> {
    items: T[];
    renderer: (item: T) => HTMLElement;
}
export declare class Section<T> {
    private element;
    private items;
    private renderer;
    constructor({ items, renderer }: SectionData<T>, selector: string);
    renderItems(): void;
    addItem(element: HTMLElement): void;
}
export {};
//# sourceMappingURL=Section.d.ts.map
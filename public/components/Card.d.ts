export interface CardData {
    name: string;
    link: string;
}
export declare class Card {
    protected element: HTMLElement;
    private titleElement;
    private imgElement;
    private likeBttn;
    private deleteBttn;
    private data;
    private templateSelector;
    private handleCardClick;
    constructor(data: CardData, templateSelector: string, handleCardClick: (evt: MouseEvent) => void);
    private setEventListeners;
    getView(): HTMLElement;
}
//# sourceMappingURL=Card.d.ts.map
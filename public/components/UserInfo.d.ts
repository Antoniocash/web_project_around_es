type UserInfoSelector = {
    name: string;
    job: string;
};
export type UserInfoValues = {
    name: string;
    job: string;
};
export declare class UserInfo {
    private element;
    private nameElement;
    private jobElement;
    constructor({ name, job }: UserInfoSelector);
    getUserInfo(): UserInfoValues;
    setUserInfo({ name, job }: UserInfoValues): void;
}
export {};
//# sourceMappingURL=UserInfo.d.ts.map
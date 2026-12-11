type UserInfoSelector = {
    name: string,
    job: string
}

export type UserInfoValues = {
    name: string,
    job: string
}

export class UserInfo {
    private element!: HTMLElement;
    private nameElement: HTMLElement;
    private jobElement: HTMLElement;

    constructor({ name, job }: UserInfoSelector) {
        this.nameElement = document.querySelector(name) as HTMLElement;
        this.jobElement = document.querySelector(job) as HTMLElement;
    }

    getUserInfo(): UserInfoValues {
        const userName = this.nameElement.textContent;
        const userJob = this.jobElement.textContent;
        return { name: userName!, job: userJob! }
    }

    setUserInfo({ name, job }: UserInfoValues): void {
        this.nameElement.textContent = name;
        this.jobElement.textContent = job;
    }

}
export class UserInfo {
    element;
    nameElement;
    jobElement;
    constructor({ name, job }) {
        this.nameElement = document.querySelector(name);
        this.jobElement = document.querySelector(job);
    }
    getUserInfo() {
        const userName = this.nameElement.textContent;
        const userJob = this.jobElement.textContent;
        return { name: userName, job: userJob };
    }
    setUserInfo({ name, job }) {
        this.nameElement.textContent = name;
        this.jobElement.textContent = job;
    }
}
//# sourceMappingURL=UserInfo.js.map
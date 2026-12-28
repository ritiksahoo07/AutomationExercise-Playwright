import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";
import { generateUniqueEmail, InvalidData, LoginCredentials, TestData } from "../constants/TestData";

export class LoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }


    private signupName(): Locator {
        return this.page.locator('[data-qa="signup-name"]');
    }

    private signupEmail(): Locator {
        return this.page.locator('[data-qa="signup-email"]');
    }

    private signupBtn(): Locator {
        return this.page.locator('[data-qa="signup-button"]');
    }

    private loginHeading(): Locator {
        return this.page.getByText("Login to your account")
    }

    private loginEmail(): Locator {
        return this.page.locator('[data-qa="login-email"]');
    }

    private loginPassword(): Locator {
        return this.page.locator('[data-qa="login-password"]');
    }

    private loginBtn(): Locator {
        return this.page.locator('[data-qa="login-button"]');
    }

    private invalidCredentialsMessage(): Locator {
        return this.page.getByText("Your email or password is incorrect!");
    }

    private duplicateEmailMessage(): Locator {
        return this.page.getByText("Email Address already exist!");
    }

    private newSignupHeading(): Locator {
        return this.page.getByText("New User Signup!");
    }


    public getLoginHeading(): Locator {
        return this.loginHeading();
    }

    public getInvalidCredentialsMessage(): Locator {
        return this.invalidCredentialsMessage();
    }

    public getDuplicateEmailMessage(): Locator {
        return this.duplicateEmailMessage();
    }

    public getNewSignupHeading(): Locator {
        return this.newSignupHeading();
    }


    async submitValidLoginForm(
        email: string = LoginCredentials.LOGIN_EMAIL,
        password: string = LoginCredentials.LOGIN_PASSWORD
    ) {
        await this.loginEmail().fill(email);
        await this.loginPassword().fill(password);
        await this.loginBtn().click();
    }

    async submitInvalidLoginForm() {
        await this.loginEmail().fill(InvalidData.EMAIL);
        await this.loginPassword().fill(InvalidData.PASSWORD);
        await this.loginBtn().click();
    }

    async submitSignupForm(email: string = generateUniqueEmail()) {
        await this.signupName().fill(TestData.USERNAME);
        await this.signupEmail().fill(email);
        await this.signupBtn().click();
    }
}
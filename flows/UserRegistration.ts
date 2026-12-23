import { AccountCreatedPage } from "../components/AccountCreatedPage";
import { LoginPage } from "../components/LoginPage";
import { SignupPage } from "../components/SignupPage";

export class UserRegistration {

    constructor(
        private loginPage: LoginPage,
        private signupPage: SignupPage,
        private accountCreatedPage: AccountCreatedPage
    ){}

    async registerUser(email: string, password: string){
        await this.loginPage.submitSignupForm();
        await this.signupPage.submitRegistrationForm(email);
    }
}
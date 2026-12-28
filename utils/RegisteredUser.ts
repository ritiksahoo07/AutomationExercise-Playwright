import { generateUniqueEmail, TestData } from "../constants/TestData";
import { UserRegistration } from "../flows/UserRegistration";

export class RegisteredUser {
    
    private email: string;
    private password: string;

    constructor(private userRegistration: UserRegistration){
        this.email = generateUniqueEmail();
        this.password = TestData.PASSWORD;
    }

    async register() {
        await this.userRegistration.registerUser(
            this.email,
            this.password
        )
    }

    getEmail(): string {
        return this.email;
    }

    getPassword(): string {
        return this.password;
    }
}
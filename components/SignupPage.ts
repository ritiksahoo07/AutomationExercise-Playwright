import { Page, Locator } from "@playwright/test";
import { BasePage } from "../base/BasePage";
import { TestData } from "../constants/TestData";

export class SignupPage extends BasePage {

    constructor(page: Page){
        super(page);
    }


    private radioBtn(): Locator {
        return this.page.locator(`[value="${TestData.TITLE}"]`);   
    }

    private password(): Locator {
        return this.page.locator("#password");
    }

    private daysLocator(): Locator {
        return this.page.locator("#days");
    }

    private monthsLocator(): Locator {
        return this.page.locator('[name="months"]');
    }
    
    private yearsLocator(): Locator {
        return this.page.locator("#years");
    }

    private newsletterCheckbox(): Locator {
        return this.page.locator('#newsletter');
    }

    private offerCheckbox(): Locator {
        return this.page.locator('#optin');
    }

    private firstName(): Locator {
        return this.page.locator('#first_name');
    }

    private lastName(): Locator {
        return this.page.locator('#last_name');
    }

    private company(): Locator {
        return this.page.locator('#company');
    }

    private address(): Locator {
        return this.page.locator('#address1');
    }

    private country(): Locator {
        return this.page.locator('[name="country"]');
    }

    private state(): Locator {
        return this.page.locator('[name="state"]');
    }

    private city(): Locator {
        return this.page.locator('[name="city"]');
    }

    private zipcode(): Locator {
        return this.page.locator('[name="zipcode"]');
    }

    private mobileNumber(): Locator {
        return this.page.locator("#mobile_number");
    }

    private createAccountBtn(): Locator {
        return this.page.locator('[data-qa="create-account"]');
    }

    private accountInfoHeading(): Locator {
        return this.page.getByText("Enter Account Information");
    }

    public getAccountInfoHeading(): Locator {
        return this.accountInfoHeading();
    }
    

    async submitRegistrationForm(
        password: string = TestData.PASSWORD
    ) {
        await this.radioBtn().check();
        await this.password().fill(password);
        await this.daysLocator().selectOption({value: TestData.DAY});
        await this.monthsLocator().selectOption({value: TestData.MONTH});
        await this.yearsLocator().selectOption({value: TestData.YEAR});
        await this.newsletterCheckbox().check();
        await this.offerCheckbox().check();
        await this.firstName().fill(TestData.FIRST_NAME);
        await this.lastName().fill(TestData.LAST_NAME);
        await this.company().fill(TestData.COMPANY);
        await this.address().fill(TestData.ADDRESS);
        await this.country().selectOption({value: TestData.COUNTRY});
        await this.state().fill(TestData.STATE);
        await this.city().fill(TestData.CITY);
        await this.zipcode().fill(TestData.ZIPCODE);
        await this.mobileNumber().fill(TestData.MOBILE_NUMBER);
        await this.createAccountBtn().click();
    }
}
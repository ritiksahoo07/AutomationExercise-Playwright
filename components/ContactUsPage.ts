import { Locator, Page } from "@playwright/test";
import { BasePage } from "../base/BasePage";
import { FilePath } from "../../constants/FilePaths";
import { TestData } from "../../constants/TestData";

export class ContactUsPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    private uploadFileInput(): Locator {
        return this.page.locator('[name="upload_file"]');
    }

    private inTouchHeading(): Locator {
        return this.page.getByText('Get In Touch')
    }

    private name(): Locator {
        return this.page.locator('[data-qa="name"]');
    }

    private email(): Locator {
        return this.page.locator('[data-qa="email"]');
    }

    private subject(): Locator {
        return this.page.locator('[data-qa="subject"]');
    }

    private message(): Locator {
        return this.page.locator('[data-qa="message"]');
    }

    private submitBtn(): Locator {
        return this.page.locator('[data-qa="submit-button"]');
    }

    private successAlert(): Locator {
        return this.page.locator('.status');
    }

    private homeBtn(): Locator {
        return this.page.locator('.btn-success');
    }


    public getInTouchHeading(): Locator {
        return this.inTouchHeading();
    }

    public getSuccessAlert(): Locator {
        return this.successAlert();
    }


    async submitContactUsForm() {
        await this.name().fill(TestData.USERNAME);
        await this.email().fill(TestData.EMAIL);
        await this.subject().fill(TestData.SUBJECT);
        await this.message().fill(TestData.MESSAGE);
        await this.uploadFileInput().setInputFiles(FilePath.TEST_PICTURE);
        this.page.once('dialog', async dialog => {
            await dialog.accept();
        });
        await this.submitBtn().click();
    }

    async clickHomeBtn() {
        await this.homeBtn().click();
    }
} 
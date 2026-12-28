export const TestData = {
    USERNAME: "sahu sh",
    EMAIL: "ahkieewwypqr.ah@gmail.com",
    PASSWORD: "airhwqeeervvkuy2945",
    FIRST_NAME: "tik",
    LAST_NAME: "hoo",
    COMPANY: "abc co",
    ADDRESS: "Bbc",
    ADDRESS2: "tttt",
    STATE: "Odi",
    CITY: "Bb",
    ZIPCODE: "873",
    MOBILE_NUMBER: "20234",
    TITLE: "Mr",
    DAY: "25",
    MONTH: "2",
    YEAR: "2005",
    COUNTRY: "Australia",
    SUBJECT: "Fiii",
    MESSAGE: "tikkk",
    SEARCH_PRODUCT: "T-Shirt",
    QUANTITY: "4",
    COMMENT: "Hey",
}

export const InvalidData = {
    EMAIL: "oiu.hu00@gmail.com",
    PASSWORD: "tes55"
}

export const PaymentData = {
    NAME_ON_CARD: "Test User",
    CARD_NUMBER: "23949",
    CVC: '123',
    EXPIRY_MONTH: '12',
    EXPIRY_YEAR: '2027'
}

export const LoginCredentials = {
    LOGIN_EMAIL: "sahu.rit@gmail.com",
    LOGIN_PASSWORD: "UserValid",
    LOGIN_USERNAME: "sahu sh"
}

export const UpdatedUserData = {
    USERNAME: "updated user",
    EMAIL: TestData.EMAIL,
    PASSWORD: TestData.PASSWORD,
    TITLE: "Mrs",
    DAY: "15",
    MONTH: "6",
    YEAR: "2002",
    FIRST_NAME: "UpdatedFirst",
    LAST_NAME: "UpdatedLast",
    COMPANY: "Updated Company",
    ADDRESS: "Updated Address 1",
    ADDRESS2: "Updated Address 2",
    COUNTRY: "Canada",
    ZIPCODE: "56001",
    STATE: "Ontario",
    CITY: "Toronto",
    MOBILE_NUMBER: "9876543210"
}

export const generateUniqueEmail = () => {
    return `testuser${Date.now()}@example.com`;
}
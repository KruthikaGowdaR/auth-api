const bcrypt = require("bcrypt");
const { validateEmail, comparePassword } = require("../utils/validation");

describe("Email Validation Tests", () => {
    test("Should return true for valid email format", () => {
        expect(validateEmail("user@example.com")).toBe(true);
    });

    test("Should return false for invalid email format", () => {
        expect(validateEmail("userexample.com")).toBe(false);
    });
});

describe("Password Compare Tests", () => {
    test("Should return true for matching passwords", async () => {
        const hashed = await bcrypt.hash("mypassword", 10);
        const result = await comparePassword("mypassword", hashed);
        expect(result).toBe(true);
    });

    test("Should return false for incorrect password", async () => {
        const hashed = await bcrypt.hash("mypassword", 10);
        const result = await comparePassword("wrongpassword", hashed);
        expect(result).toBe(false);
    });
});

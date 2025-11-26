const { capitalize, reverseString, calculator, ceasarCipher, analyzeArray } = require('./testJest');

test("capitalize function capitalizes the first letter of a string", () => {
	expect(capitalize("hello")).toBe("Hello");
	expect(capitalize("world")).toBe("World");
});

test("reverseString function reverses a string", () => {
	expect(reverseString("hello")).toBe("olleh");
	expect(reverseString("world")).toBe("dlrow");
});

describe("calculator object", () => {
	test("adds two numbers", () => {
		expect(calculator.add(2, 3)).toBe(5);
	});

	test("subtracts two numbers", () => {
		expect(calculator.subtract(5, 3)).toBe(2);
	});

	test("multiplies two numbers", () => {
		expect(calculator.multiply(2, 3)).toBe(6);
	});

	test("divides two numbers", () => {
		expect(calculator.divide(6, 3)).toBe(2);
	});

	test("throws error when dividing by zero", () => {
		expect(() => {
			calculator.divide(6, 0);
		}).toThrow("Cannot divide by zero");
	});
});

test("ceasarCipher function shifts letters correctly", () => {
    expect(ceasarCipher("abc", 1)).toBe("bcd");
    expect(ceasarCipher("xyz", 2)).toBe("zab");
    expect(ceasarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("analyzeArray function returns correct analysis", () => {
    const result = analyzeArray([1, 2, 3, 4, 5]);
    expect(result).toEqual({
        average: 3,
        min: 1,
        max: 5,
        length: 5
    });
});

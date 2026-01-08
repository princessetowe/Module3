const readline = require('readline');

const r = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

class Calculator {
    add(a, b, c = 0) { return a + b + c; }
    subtract(a, b, c = 0) { return a - b - c; }
    multiply(a, b, c = 1) { return a * b * c; }
    divide(a, b, c = 1) { return b === 0 || c === 0 ? "Error: Division by zero" : a / b / c; }
}

const calc = new Calculator();

function start() {
    console.log("\n1. Add  2. Subtract  3. Multiply  4. Divide  5. Exit");
    r.question("Choose (1-5): ", (choice) => {
        if (choice === '5') {
            r.close();
            return;
        }

        r.question("First number: ", (n1) => {
            r.question("Second number: ", (n2) => {
                r.question("Third number (press Enter to skip): ", (n3) => {
                    const a = Number(n1), b = Number(n2), c = n3.trim() ? Number(n3) : null;
                    let result;

                    if (choice === '1') result = c !== null ? calc.add(a, b, c) : calc.add(a, b);
                    else if (choice === '2') result = c !== null ? calc.subtract(a, b, c) : calc.subtract(a, b);
                    else if (choice === '3') result = c !== null ? calc.multiply(a, b, c) : calc.multiply(a, b);
                    else if (choice === '4') result = c !== null ? calc.divide(a, b, c) : calc.divide(a, b);
                    else { console.log("Invalid choice"); start(); return; }

                    console.log(`Result: ${result}\n`);
                    start();
                });
            });
        });
    });
}

start();
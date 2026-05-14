#!/usr/bin/env node

import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

export const calculate = (num1: number, num2: number, operator: string): number | null => {
  switch (operator) {
    case '+':
      return num1 + num2;
    case '-':
      return num1 - num2;
    case '*':
      return num1 * num2;
    case '/':
      return num2 !== 0 ? num1 / num2 : null;
    default:
      return null;
  }
};

const askQuestion = (): void => {
  rl.question('Enter calculation (e.g., 5 + 3): ', (input: string) => {
    const match = input.match(/^(\d+)\s*([+\-*/])\s*(\d+)$/);
    if (match) {
      const [, num1 = '', operator = '', num2 = ''] = match;
      const result = calculate(parseFloat(num1), parseFloat(num2), operator);
      if (result !== null) {
        console.log(`Result: ${result}`);
      } else {
        console.log('Error: Division by zero or invalid operator.');
      }
    } else {
      if (input.toLowerCase() === 'exit') {
        console.log('Goodbye!');
        rl.close();
        return;
      }
      console.log('Invalid input format. Please try again.');
    }
    askQuestion();
  });
};

console.log('Welcome to the CLI Calculator!');
askQuestion();
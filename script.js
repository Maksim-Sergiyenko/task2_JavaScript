// 1. Виконай додавання 0,1 і 0,2 добийся математично правильної відповіді.

let a = 0.1;
let b = 0.2;
let sum = (a * 10 + b *10) / 10;
console.log(sum);

// 2. Виконай додавання рядка "1" і цифри 2 (обидві операнди повинні бути в змінних), добийся математично правильної відповіді.

let str = '1';
let numb = 2;
let result = Number(str) + numb;
console.log(result);

// 3. Користувач вказує обсяг флешки в Гб. Програма повинна порахувати скільки файлів розміром в 820 Мб поміщається на флешку.

const flashGb = prompt('Введіть обсяг флешки в Гб');
const flashMb = flashGb * 1024;
const fileSize = 820;
const filesCount = Math.floor(flashMb / fileSize);
alert('На флешку поміститься ' + filesCount + 'файлів');

// 4. Шоколадка і решта 

const money = Number(prompt('Сума грошей в гаманці'));
const price = Number(prompt('Ціна 1 шоколадки'));
const chocolates = Math.floor(money / price);
const change = money - price * chocolates; 
alert('Ви можете купити ' + chocolates + ' шоколадок. ' + ' Здача ' + change + ' грн . ') 

// 5. Число задом наперед

const number = Number(prompt("Введіть тризначне число"));
const reversed = 
  (number % 10) * 100 + 
  Math.floor(number / 10 % 10) * 10 +
  Math.floor(number / 100);
  alert("Число задом на перед" + reversed);

  // 6. Депозит в банку

  const deposite = Number(prompt("Введіть суму депозиту"));
  const percent = 0.05;
  const period = 2 / 12;
  const interest = deposite * percent * period;
  alert("Сума нарохований відсотків становить: " + interest + " грн");

  // 7. Що повернуть вирази

  2 && 0 && 3 // 0

  2 || 0 || 3 // 2

  2 && 0 || 3 // 0, 3




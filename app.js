
10 % 4; // 2
3 + 4 * 2; // 11
(3 + 4) * 2; // 14
"7" + 2;   // 72
"7" - 2; // 5
"10" / "2" // 5
2 + 2 + "2" // 42
"2" + 2 + 2 // 222
"3" == 3 // true
"3" === 3 // false
false == 0 // true
Number("") // 0
Number("7px") // NaN
parseInt("7px") // 7
parseFloat("3.5kg") + 1 // 4.5
"4" * "5" - 1 // 19


console.log(typeof ("5" + 3)); // 53 შედეგი; ტიპი: string
console.log(typeof ("5" - 3)); // 2 შედეგი; ტიპი: Number
console.log(typeof (5 > 3)); // true შედეგი; ტიპი: boolean
console.log(typeof Number("abc")); // NaN შედეგი; ტიპი: Number
console.log(typeof "false"); // string
console.log(typeof (10 % 3)); // 1 შედეგი; ტიპი: Number



const price1 = "20";
const price2 = "15";
// აქ რადგან ბრჭყალებში წერია, მივიღებდით სტრინგს და შესაბამისად კონსოლ ლოგში გაამოიტანდა 2015 და 1007.5.
const num1 = Number(price1);// 20 (Number)
const num2 = Number(price2);// 15 (Number)
console.log(num1 + num2); // აქ უკვე გადავაკეთებული მნიშვნელობა ჩაჯდება და იქნება 35 
console.log((num1 + num2) / 2); // აქ იქნება 17.5



const students = 47;
const roomSize = 6;
const leftover = students % roomSize;
console.log("დარჩენილი სტუდენტები: " + leftover);
const fullRooms = (students- students % roomSize) / roomSize;
console.log("სრული ოთახები: " + fullRooms)



const today = 2;
const day1 = 25;
const result1 = (today + day1) % 7;
console.log(result1, "კვირა");

const today2 = 0;
const day2 = 100;
const result2 = (today2 + day2) % 7;
console.log(result2, "ოთხშაბათი");


const n = 84;
const isEven = n % 2 === 0;
const isOdd = n % 2 !== 0;
const divBy3 = n % 3 === 0;
const divBy5 = n % 5 === 0;
const divBy3and5 = n % 3 === 0 && n % 5 === 0;
const lastDigit = n % 10;

console.log(isEven);
console.log(isOdd);
console.log(divBy3);
console.log(divBy5);
console.log(divBy3and5);
console.log(lastDigit);


const n2 = 45
const isEven2 = n % 2 === 0;
const isOdd2 = n % 2 !== 0;
const divBy31 = n % 3 === 0;
const divBy52 = n % 5 === 0;
const divBy3and51 = n % 3 ===  0 && n % 5 === 0; 
const lastDigit1 = n % 10;

console.log(isEven);
console.log(isOdd);
console.log(divBy3);
console.log(divBy5);
console.log(divBy3and5);
console.log(lastDigit);
// შედეგები არ შეცვლილა

const totalMinute = 135;
const minute = totalMinute % 60;
const hours = (totalMinute - totalMinute % 60) / 60
console.log(hours + " სთ " + minute + " წთ");


const totalSeconds = 3725;
const s = totalSeconds % 60;
const totalMins = (totalSeconds - totalSeconds % 60) / 60;
const m = totalMins % 60;
const h = (totalMins - totalMins % 60) / 60;
console.log(h + " სთ " + m + " წთ " + s + " წმ");


const canBorrow = hasCard && !hasDebt;
const canEnter = hasTicket || isVIP; // ? ver gavige


// რა ცხრილი????????????????????? რანაირააააად?





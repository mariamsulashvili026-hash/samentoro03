
const age = 15;
const isStudent = true;
const hasCoupon = false;
const tickets = 7;
const TICKET_PRICE = 8;
const GROUP_SIZE = 3;


// isAdult: იქნება false, რადგან გვიწერია რომ 15 წლისაა;
//studentDiscount: იქნება false, რადგან სტუდენტია, მაგრამ ფასდაკლების კუპონი არ აქვს
//freeSnack: აქაც სავარაუოდ false, რადგან 12 წელზზე მეტისაა და არც კუპონი აქვს.


const isAdult = age >= 18;
const studentDiscount = isStudent && !hasCoupon;
const freeSnack = age <= 12 || !hasCoupon;
const ticketsCost = tickets * TICKET_PRICE;
const  leftoverTickets= tickets % GROUP_SIZE;
const fullGroups = (tickets - leftoverTickets) / GROUP_SIZE;

console.log("სრულწლოვანია: " + isAdult);
console.log("სტუდენტური ფასდაკლება: " + studentDiscount);
console.log("უფასო სნექი: " + freeSnack);
console.log("ბილეთების ჯამური ფასი: " + ticketsCost);
console.log("დარჩენილი ბილეთები: " + leftoverTickets);
console.log("სრული ჯგუფები: " + fullGroups);

console.log("ჯგუფები: " + fullGroups + ", დარჩა: " + leftoverTickets);
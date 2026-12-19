// Task 10 - Cinema

const age = 15;
const isStudent = true;
const hasCoupon = false;
const tickets = 7;
const TICKET_PRICE = 8;
const GROUP_SIZE = 3;
const isAdult = age >= 18;
const studentDiscount = isStudent && !hasCoupon;
const freeSnack = age < 12 || hasCoupon;
const ticketsCost = tickets * TICKET_PRICE;
const leftoverTickets = tickets % GROUP_SIZE;
const fullGroups = (tickets - leftoverTickets) / GROUP_SIZE;
console.log("სრულწლოვანია:", isAdult);
console.log("სტუდენტური ფასდაკლება:", studentDiscount);
console.log("უფასო წასახემსებელი:", freeSnack);
console.log("ბილეთების ღირებულება:", ticketsCost);
console.log("სრული ჯგუფები:", fullGroups);
console.log("დარჩენილი ბილეთები:", leftoverTickets);
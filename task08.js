// Task 8 - Truth Tables

const hasCard1 = true;
const hasDebt1 = false;
const hasCard2 = true;
const hasDebt2 = true;
const hasCard3 = false;
const hasDebt3 = false;
const hasCard4 = false;
const hasDebt4 = true;
// ვარაუდი: ბარათი აქვს და დავალიანება არ აქვს
const canBorrow1 = hasCard1 && !hasDebt1;
const canBorrow2 = hasCard2 && !hasDebt2;
const canBorrow3 = hasCard3 && !hasDebt3;
const canBorrow4 = hasCard4 && !hasDebt4;
const hasTicket1 = true;
const isVIP1 = false;
const hasTicket2 = true;
const isVIP2 = true;
const hasTicket3 = false;
const isVIP3 = true;
const hasTicket4 = false;
const isVIP4 = false;
// ვარაუდი: ბილეთი აქვს ან VIP არის
const canEnter1 = hasTicket1 || isVIP1;
const canEnter2 = hasTicket2 || isVIP2;
const canEnter3 = hasTicket3 || isVIP3;
const canEnter4 = hasTicket4 || isVIP4;
console.log("Borrow 1:", canBorrow1); // ვარაუდი: true
console.log("Borrow 2:", canBorrow2); // ვარაუდი: false
console.log("Borrow 3:", canBorrow3); // ვარაუდი: false
console.log("Borrow 4:", canBorrow4); // ვარაუდი: false
console.log("Enter 1:", canEnter1); // ვარაუდი: true
console.log("Enter 2:", canEnter2); // ვარაუდი: true
console.log("Enter 3:", canEnter3); // ვარაუდი: true
console.log("Enter 4:", canEnter4); // ვარაუდი: false

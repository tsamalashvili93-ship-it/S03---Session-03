// Task 3 - Price calculation

const price1 = "20";
const price2 = "15";

// ვარაუდი: ჯამი იქნება 35
console.log(Number(price1) + Number(price2));

// ვარაუდი: საშუალო იქნება 17.5
console.log((Number(price1) + Number(price2)) / 2);

// Task 4 - PBreakout room-ები
// კლასში 47 სტუდენტია, ოთახში 6 ადგილია.
const students = 47;
const roomSize = 6;

// ვარაუდი: დარჩება 5 სტუდენტი
const leftover = students % roomSize;

// ვარაუდი: შეივსება 7 სრული ოთახი
const fullRooms = (students - leftover) / roomSize;

console.log("სრული ოთახები:", fullRooms);
console.log("დარჩენილი სტუდენტები:", leftover);
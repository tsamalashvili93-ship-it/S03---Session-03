// Task 7 - Time Converter

const totalMinutes = 135;
const totalSeconds = 3725;
// ვარაუდი: 135 წუთი არის 2 საათი და 15 წუთი
const hours = (totalMinutes - totalMinutes % 60) / 60;
const minutes = totalMinutes % 60;
// ვარაუდი: 3725 წამი არის 1 საათი, 2 წუთი და 5 წამი
const secondsHours = (totalSeconds - totalSeconds % 3600) / 3600;
const remainingSeconds = totalSeconds % 3600;
const secondsMinutes = (remainingSeconds - remainingSeconds % 60) / 60;
const seconds = remainingSeconds % 60;
console.log("წუთები:", hours, "საათი და", minutes, "წუთი");
console.log("წამები:", secondsHours, "საათი,", secondsMinutes, "წუთი და", seconds, "წამი");
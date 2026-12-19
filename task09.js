// Task 9 - Boolean Precedence

// ვარაუდი: ჯერ && შესრულდება, ამიტომ შედეგი იქნება true
console.log(true || false && false); 
// ვარაუდი: ფრჩხილებში ჯერ OR შესრულდება, შემდეგ AND
console.log((true || false) && false);
// ვარაუდი: !true იქნება false, შემდეგ false || true
console.log(!true || true);
// ვარაუდი: ფრჩხილებში true || true იქნება true, შემდეგ ! აბრუნებს false-ს
console.log(!(true || true));
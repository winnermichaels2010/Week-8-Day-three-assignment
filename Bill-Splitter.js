let totalBill = 15000, numberOfPeople = 4, tipPercent = 10;
let tipAmount = (tipPercent / 100) * totalBill;
let totalWithTip = totalBill + tipAmount;
console.log(`Tip amount: ${tipAmount}`);
console.log(`Total with tip: ${totalWithTip}`);
console.log(`Each person pays: ${totalWithTip / numberOfPeople}`);
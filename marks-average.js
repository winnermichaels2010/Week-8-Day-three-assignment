let eng = 78, math = 85, sci = 60, hist = 92, art = 74;
let avg = (eng + math + sci + hist + art) / 5;
let grade = avg >= 90 ? "A" : avg >= 80 ? "B" : avg >= 70 ? "C" : avg >= 60 ? "D" : "F";
console.log(`Average: ${avg}, Grade: ${grade}`);
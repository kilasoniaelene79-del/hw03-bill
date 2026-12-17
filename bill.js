// ანგარიშის გაყოფა მეგობრებს შორის

const billText = "100";
const friends = 4;
const wallet = 50;

// 2. ტექსტის რიცხვად გადაქცევა
const bill = Number(billText);

// 3. ნაშთის პოვნა (%) და თითოეული მეგობრის მთელი წილის დათვლა
const remainder = bill % friends;
const share = (bill - remainder) / friends;

console.log("ანგარიში:", bill);
console.log("ნაშთი:", remainder);
console.log("თითოეული მეგობრის მთელი წილი:", share);

// 4. მეგობრების რაოდენობა ლუწია თუ კენტი
if (friends % 2 === 0) {
  console.log("მეგობრების რაოდენობა ლუწია");
} else {
  console.log("მეგობრების რაოდენობა კენტია");
}

// 5 & 6. შედარება მხოლოდ ===-ით და ორი პირობის გაერთიანება &&-ით
if (wallet >= share && bill > 0) {
  console.log("საფულეში საკმარისი თანხაა და ანგარიში 0-ზე მეტია");
} else {
  console.log("თანხა არ არის საკმარისი ან ანგარიში 0-ია");
}

// 7. Number("ten") შემოწმება
console.log(Number("ten")); // აჩვენებს NaN-ს (Not-a-Number), რადგან ტექსტი "ten" რიცხვად ვერ გარდაიქმნება
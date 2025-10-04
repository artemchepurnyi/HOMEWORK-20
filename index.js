
const userObj = {
  firstName: 'John',
  lastName: 'Smith',
  age: 30,
  fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
};
console.log(userObj);


console.log(userObj.fullName()); 


function defUpperStr(str) {
  return (str || 'default text').toUpperCase();
}
console.log(defUpperStr('My text'));
console.log(defUpperStr());


function evenFn(n) {
  const arr = [];
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) arr.push(i);
  }
  return arr;
}
console.log(evenFn(10));
console.log(evenFn(15));
console.log(evenFn(20));


function weekFn(n) {
  if (typeof n !== 'number' || n % 1 !== 0 || n < 1 || n > 7) return null;
  let day;
  switch (n) {
    case 1: day = 'Понеділок'; break;
    case 2: day = 'Вівторок'; break;
    case 3: day = 'Середа'; break;
    case 4: day = 'Четвер'; break;
    case 5: day = 'П’ятниця'; break;
    case 6: day = 'Субота'; break;
    case 7: day = 'Неділя'; break;
    default: day = null;
  }
  return day;
}
console.log(weekFn(1));
console.log(weekFn(3));
console.log(weekFn(7));
console.log(weekFn(9));
console.log(weekFn(1.5));
console.log(weekFn('2'));


function ageClassification(n) {
  return n < 0 ? null
    : n <= 0 ? null
    : n <= 24 ? 'Дитинство'
    : n <= 44 ? 'Молодість'
    : n <= 65 ? 'Зрілість'
    : n <= 75 ? 'Старість'
    : n <= 90 ? 'Довголіття'
    : n <= 122 ? 'Рекорд'
    : null;
}
console.log(ageClassification(24.01));
console.log(ageClassification(65.1));
console.log(ageClassification(150));


function oddFn(n) {
  const arr = [];
  let i = 1;
  while (i <= n) {
    if (i % 2 !== 0) arr.push(i);
    i++;
  }
  return arr;
}
console.log(oddFn(10));
console.log(oddFn(15));
console.log(oddFn(20));


function mainFunc(a, b, cb) {
  return typeof cb === 'function' ? cb(a, b) : false;
}

function cbRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function cbPow(num, pow) {
  return Math.pow(num, pow);
}

function cbAdd(a, b) {
  return a + b;
}

console.log(mainFunc(2, 5, cbRandom));
console.log(mainFunc(2, 5, cbPow));
console.log(mainFunc(2, 5, cbAdd));
console.log(mainFunc(2, 5, 'not a func'));
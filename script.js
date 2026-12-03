//  1 
const student = {
    name: "Ivan",
    age: 21,
    skills: ["js", "css"]
};

// Деструктуризация объекта
const { name, age } = student;

// Деструктуризация массива
const [firstSkill, secondSkill] = student.skills;

console.log(name, age);
console.log(firstSkill, secondSkill);

// Функция с деструктуризацией параметров
function printStudent({ name, age }) {
    console.log(`Student ${name}, age ${age}`);
}

printStudent(student);


// 2 

function sumAndMultiply(first, ...rest) {
    const sum = rest.reduce((total, num) => total + num, 0);

    return first * sum;
}

console.log(sumAndMultiply(2, 3, 4, 5));


//  3 

const arrayFirst = [4, 5, 6];
const arraySecond = [1, 2];
const arrayThird = [9, 10];
const arrayFourth = [3];
const arrayFiveth = [7, 8];

const newArray = [
    ...arraySecond,
    ...arrayFourth,
    ...arrayFirst,
    ...arrayFiveth,
    ...arrayThird
];

console.log(newArray);

// надеюсь сейчас сохраню правильно 
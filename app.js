// Lesson 1

// Задание 1

/*var fullName = "Ismailova Albina Kanybekovna"
var correctPassword = "12345";

var userSurname = prompt("enter your surName -");
var userName = prompt("enter your name -");
var userLastName = prompt("enter your lastName -");
var password = prompt("Введите пароль:");


var userFullName = userSurname + " " + userName + " " + userLastName;

if (userFullName === fullName && password === correctPassword) {
    alert("Здравствуйте, " + fullName + "! Доступ разрешен");
} else {
    alert("Данные неверны");
}*/



// Задание 2



/*var day = Number(prompt("Введите день рождения:"));
var month = prompt("Введите месяц рождения:").toLowerCase();

if (day < 1 || day > 31) {
    console.log("Ошибка В месяце не может быть такого дня");
}else if ((month === "март" && day >= 21 && day <= 31) ||
    (month === "апрель" && day >= 1 && day <= 19)) {
    console.log("Ваш знак зодиака — Овен");
}else if ((month === "апрель" && day >= 20 && day <= 30) ||
    (month === "май" && day >= 1 && day <= 20)) {
    console.log("Ваш знак зодиака — Телец");
}else if ((month === "май" && day >= 21 && day <= 31) ||
    (month === "июнь" && day >= 1 && day <= 20)) {
    console.log("Ваш знак зодиака — Близнецы");
}else if ((month === "июнь" && day >= 21 && day <= 30) ||
    (month === "июль" && day >= 1 && day <= 22)) {
    console.log("Ваш знак зодиака — Рак");
}else if ((month === "июль" && day >= 23 && day <= 31) ||
    (month === "август" && day >= 1 && day <= 22)) {
    console.log("Ваш знак зодиака — Лев");
}else if ((month === "август" && day >= 23 && day <= 31) ||
    (month === "сентябрь" && day >= 1 && day <= 22)) {
    console.log("Ваш знак зодиака — Дева");
}else {
    console.log("Ошибка Проверьте корректность месяца или дня");
}*/


// Lesson 2

// Задание 1

var serial = {
    name: "Великолепный век",
    releaseDate: 2011,
    mainActor: "Халит Эргенч, Мерьем Узерли",
    episodes: 139,

    details: {
        country: "Турция",
        genre: "Историческая драма",
        director: "Ягыз Алп Акайдын",
        facts: "Сериал был продан более чем в 70 стран и стал одним из самых популярных турецких сериалов в мире"
    }
};

console.log("Сериал " + serial.name +  ", был выпущен " + serial.releaseDate + " года. " +
    "В главных ролях " + serial.mainActor + ". " +
    "В сериале " + serial.name + " " + serial.episodes + " эпизодов. " +
    "Страна производства: " + serial.details.country + ". " +
    "Жанр: " + serial.details.genre + ". " +
    "Режиссёр: " + serial.details.director + ". " +
    "Интересный факт: " + serial.details.facts + "."
);

// Задание 2

var day = "monday";

switch (day) {
    case "Monday":
    case "monday":
        console.log("Понедельник");
        break;

    case "Tuesday":
    case "tuesday":
        console.log("Вторник");
        break;

    case "Wednesday":
    case "wednesday":
        console.log("Среда");
        break;

    case "Thursday":
    case "thursday":
        console.log("Четверг");
        break;

    case "Friday":
    case "friday":
        console.log("Пятница");
        break;

    case "Saturday":
    case "saturday":
        console.log("Суббота");
        break;

    case "Sunday":
    case "sunday":
        console.log("Воскресенье");
        break;

    default:
        console.log("Такого дня недели не существует");
}


// Lesson 3

// Задание 1

var i = 0;

while (i <= 20) {
    console.log(i);
    i += 2;
}

// Задание 2

let sum = 0;
let number;

do {
    number = +prompt("Введите число:");

    if (number >= 0) {
        sum = sum + number;
    }

} while (number >= 0);

console.log("Сумма чисел - " + sum);
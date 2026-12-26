// 8
const developer = {
    name: "Бегимай",
    position: "Frontend Developer",
    age: 18,
    projectCount: 1,
    monthsLearning: 3,
    isAvailable: true,
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
    contacts: {
        email: "begimaitoigonbaevna@gmail.com",
        phone: "+996 776005378",
        city: "Бишкек"
    }
};

console.log(developer.name);
console.log(developer.position);
console.log("Старая профессия:", developer.position);
developer["position"] = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;

console.log("Новая профессия:", developer.position);
console.log("Новое кол-во проектов:", developer.projectCount);
console.log("Новые месяцы:", developer.monthsLearning);

developer.status = "Учусь";
developer.contacts["telegram"] = "@begimai";

console.log(developer.status);
console.log(developer.contacts.telegram);

console.log("name" in developer);
console.log("portfolioUrl" in developer);
console.log("contacts" in developer);
console.log("email" in developer.contacts);

developer.middleName = undefined;
console.log("middleName" in developer);
console.log("telegram" in developer.contacts);
console.log(developer.middleName === null);

developer.tempNote = "Временные данные";
delete developer.tempNote;

console.log("tempNote" in developer);
console.log(developer.tempNote);

const devNameElem = document.querySelector("#developer-name");
if (devNameElem) {
    devNameElem.textContent = "Привет! Я " + developer.name + " 👋";
}

const devPositionElem = document.querySelector("#developer-position");
if (devPositionElem) {
    devPositionElem.textContent = developer.position;
}

const devCityElem = document.querySelector("#developer-city");
if (devCityElem) {
    devCityElem.textContent = "Город: " + developer.contacts.city;
}

const devEmailElem = document.querySelector("#developer-email");
if (devEmailElem) {
    devEmailElem.textContent = "Email: " + developer.contacts.email;
}

const statProjects = document.querySelector("#stat-projects");
if (statProjects) {
    statProjects.textContent = developer.projectCount;
}

const statExperience = document.querySelector("#stat-experience");
if (statExperience) {
    statExperience.textContent = developer.monthsLearning;
}

const availabilityElem = document.querySelector("#developer-availability");
if (availabilityElem) {
    availabilityElem.textContent = developer.isAvailable
        ? "Открыт к новым проектам"
        : "Сейчас не принимаю проекты";
}

// 6
const studentName = developer.name;
const description = "Учусь делать сайт";
const age = developer.age;
const city = developer.contacts.city;
let profession = "Студент 1-курса";
let labNumber = 14;

if (document.querySelector("#studentname")) document.querySelector("#studentname").textContent = studentName;
if (document.querySelector("#student-role")) document.querySelector("#student-role").textContent = profession;
if (document.querySelector("#student-desc")) document.querySelector("#student-desc").textContent = "Описание: " + description;
if (document.querySelector("#student-age")) document.querySelector("#student-age").textContent = "Возраст: " + age;
if (document.querySelector("#student-city")) document.querySelector("#student-city").textContent = "Город: " + city;
if (document.querySelector("#projectsCount")) document.querySelector("#projectsCount").textContent = "Лабораторная работа: " + labNumber;

let finishedProjects = 1;
let newProjects = 0;
let studyMonths = developer.monthsLearning;
let totalProjects = developer.projectCount;
let projectsPerMonth = (totalProjects / studyMonths).toFixed(1);
let counter = finishedProjects;
counter += 2;
counter -= 1;
counter++;
counter--;

let strNumber = "5";
let calculationResult = Number(strNumber) + 2;

if (document.querySelector("#stat-finished")) document.querySelector("#stat-finished").textContent = "Завершенные проекты: " + finishedProjects;
if (document.querySelector("#stat-new")) document.querySelector("#stat-new").textContent = "Новые проекты: " + newProjects;
if (document.querySelector("#stat-total")) document.querySelector("#stat-total").textContent = "Всего проектов: " + totalProjects;
if (document.querySelector("#stat-months")) document.querySelector("#stat-months").textContent = "Месяцы обучения: " + studyMonths;
if (document.querySelector("#stat-math")) document.querySelector("#stat-math").textContent = "Среднее за месяц (/): " + projectsPerMonth;
if (document.querySelector("#stat-assign")) document.querySelector("#stat-assign").textContent = "Присваивание: " + counter;
if (document.querySelector("#stat-convert")) document.querySelector("#stat-convert").textContent = "Number('5') + 2 = " + calculationResult;

const projectName = "Growing Landing";
const upperProject = projectName.toUpperCase();
const lowerProfession = profession.toLowerCase();
const sentenceConcat = "Меня зовут " + studentName + ", я " + lowerProfession + ".";
const sentenceTemplate = `Я ${studentName}, изучаю веб-разработку и создаю проект ${upperProject}.`;

if (document.querySelector("#original-text")) document.querySelector("#original-text").textContent = "Текст успешно изменён через JavaScript!";
if (document.querySelector("#concat-sentence")) document.querySelector("#concat-sentence").textContent = "Конкатенация: " + sentenceConcat;
if (document.querySelector("#template-sentence")) document.querySelector("#template-sentence").textContent = "Шаблонная строка: " + sentenceTemplate;

let userRole = "student";
let isRegistered = true;
let basePrice = 10000;
let experience = developer.monthsLearning;
const diffProjects = totalProjects - newProjects;
const doubleProjects = totalProjects * 2;
const remainderTwo = totalProjects % 2;
console.log("Разница (-):", diffProjects);
console.log("Удвоено (*):", doubleProjects);
console.log("Остаток от деления на 2 (%):", remainderTwo);

console.log("Длина имени:", studentName.length);
const origEl = document.querySelector("#original-text");
if (origEl) {
    console.log("Текст до изменения:", origEl.textContent);
    origEl.textContent = "Текст успешно изменён через JavaScript!";
}

const sampleBool = true;
console.log("typeof имени (string):", typeof studentName);
console.log("typeof возраста (number):", typeof age);
console.log("typeof статуса (boolean):", typeof sampleBool);

console.log('"5" + 2:', "5" + 2);
console.log('Number("5") + 2:', Number("5") + 2);
console.log('Number("Привет"):', Number("Привет"));

let developerLevel = "";
let ageStatus = age >= 18 ? "Совершеннолетний" : "Несовершеннолетний";
let canBeJunior = (age >= 18 && experience >= 6 && totalProjects >= 3)
    ? "Может претендовать"
    : "Не может претендовать";

if (totalProjects === 0) developerLevel = "Нет проектов";
else if (totalProjects <= 2) developerLevel = "Новичок";
else if (totalProjects <= 5) developerLevel = "Начинающий разработчик";
else developerLevel = "Опытный разработчик";

let accessStatus = isRegistered ? "Доступ к проектам разрешён" : "Доступ запрещён";
let discountPercent = userRole === "student" ? 30 : 0;
let discountAmount = (basePrice * discountPercent) / 100;
let finalPrice = basePrice - discountAmount;
let categoryName = "Веб-сайт";
let categoryDesc = "Создание сайтов и приложений.";
let categoryExample = "Интернет-магазин";
let currentProjectStatus = totalProjects >= 5 ? "Завершён" : "В разработке";

if (document.querySelector("#res-projects-val")) document.querySelector("#res-projects-val").textContent = totalProjects;
if (document.querySelector("#res-exp-val")) document.querySelector("#res-exp-val").textContent = experience;
if (document.querySelector("#res-age-val")) document.querySelector("#res-age-val").textContent = age;
if (document.querySelector("#res-level")) document.querySelector("#res-level").textContent = developerLevel;
if (document.querySelector("#res-junior")) document.querySelector("#res-junior").textContent = canBeJunior;

if (document.querySelector("#res-status-val")) document.querySelector("#res-status-val").textContent = "Студент";
if (document.querySelector("#res-reg-val")) document.querySelector("#res-reg-val").textContent = isRegistered ? "Да" : "Нет";
if (document.querySelector("#res-age-val2")) document.querySelector("#res-age-val2").textContent = age;
if (document.querySelector("#res-base-val")) document.querySelector("#res-base-val").textContent = basePrice + " сом";
if (document.querySelector("#res-access")) document.querySelector("#res-access").textContent = accessStatus;
if (document.querySelector("#res-discount")) document.querySelector("#res-discount").textContent = `Скидка ${discountPercent}% (${discountAmount} сом)`;
if (document.querySelector("#res-final-price")) document.querySelector("#res-final-price").textContent = finalPrice + " сом";

if (document.querySelector("#res-cat-name")) document.querySelector("#res-cat-name").textContent = categoryName;
if (document.querySelector("#res-cat-desc")) document.querySelector("#res-cat-desc").textContent = categoryDesc;
if (document.querySelector("#res-cat-example")) document.querySelector("#res-cat-example").textContent = "Пример: " + categoryExample;

if (document.querySelector("#card-age")) document.querySelector("#card-age").textContent = age + " лет (" + ageStatus + ")";
if (document.querySelector("#card-projects")) document.querySelector("#card-projects").textContent = totalProjects;
if (document.querySelector("#card-experience")) document.querySelector("#card-experience").textContent = experience + " месяцев";
if (document.querySelector("#card-level-val")) document.querySelector("#card-level-val").textContent = developerLevel;
if (document.querySelector("#card-junior")) document.querySelector("#card-junior").textContent = canBeJunior;
if (document.querySelector("#card-category")) document.querySelector("#card-category").textContent = categoryName;
if (document.querySelector("#card-desc")) document.querySelector("#card-desc").textContent = categoryDesc;
if (document.querySelector("#card-example")) document.querySelector("#card-example").textContent = categoryExample;
if (document.querySelector("#card-access")) document.querySelector("#card-access").textContent = accessStatus;
if (document.querySelector("#card-base-price")) document.querySelector("#card-base-price").textContent = basePrice + " сом";
if (document.querySelector("#card-discount")) document.querySelector("#card-discount").textContent = discountPercent + "% (" + discountAmount + " сом)";
if (document.querySelector("#card-final-price")) document.querySelector("#card-final-price").textContent = finalPrice + " сом";
if (document.querySelector("#card-project-status")) document.querySelector("#card-project-status").textContent = currentProjectStatus;

// ЛАБОРАТОРНАЯ РАБОТА №9
console.log("Массив навыков:", developer.skills);
console.log("Первый навык:", developer.skills[0]);
console.log("Третий навык:", developer.skills[2]);
console.log("Последний навык:", developer.skills[developer.skills.length - 1]);

const skillsCountElem = document.querySelector("#skills-count");
const statSkillsElem = document.querySelector("#stat-skills");
if (skillsCountElem) skillsCountElem.textContent = developer.skills.length;
if (statSkillsElem) statSkillsElem.textContent = developer.skills.length;

const newSkillsLength = developer.skills.push("React");
console.log("Новая длина после push():", newSkillsLength);
console.log("Добавленный элемент:", developer.skills[developer.skills.length - 1]);

const removedSkill = developer.skills.pop();
console.log("Удалённый элемент через pop():", removedSkill);
if (skillsCountElem) skillsCountElem.textContent = developer.skills.length;
if (statSkillsElem) statSkillsElem.textContent = developer.skills.length;

console.log("--- Перебор циклом for ---");
for (let i = 0; i < developer.skills.length; i++) {
    console.log(`Индекс ${i}: ${developer.skills[i]}`);
}

console.log("--- Перебор циклом while ---");
let index = 0;
while (index < developer.skills.length) {
    console.log(developer.skills[index]);
    index++;
}

console.log("--- Перебор циклом for...of ---");
for (const skill of developer.skills) {
    console.log(skill);
}

developer.services = [
    {
        icon: "◈",
        title: "Лендинги",
        description: "Современные одностраничные сайты с понятной структурой."
    },
    {
        icon: "▦",
        title: "Адаптивная вёрстка",
        description: "Аккуратные интерфейсы для телефона, планшета и компьютера."
    },
    {
        icon: "⌘",
        title: "Интерактивность",
        description: "Кнопки, формы и динамические элементы на JavaScript."
    }
];

console.log("Первый заголовок услуги:", developer.services[0].title);
console.log("Количество услуг:", developer.services.length);

// 10
function sayHello() {
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

function greet(name) {
    console.log("Привет, " + name + "!");
}
greet("Айбек");
greet("Алина");

function calculateTotal(price, quantity) {
    return price * quantity;
}
console.log(calculateTotal(500, 3));

function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}
console.log(calculateDiscount(1000, 15));

function printNumber() {
    console.log(10);
}
function returnNumber() {
    return 10;
}
const resPrint = printNumber();
const resReturn = returnNumber();
console.log(resPrint);
console.log(resReturn);

function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;
    return info;
}
console.log(getDeveloperInfo());

const getProjectCount = function () {
    return developer.projectCount;
};
console.log(getProjectCount());

const getExperience = () => developer.monthsLearning;
console.log(getExperience());

function first() {
    return "JavaScript";
}
const second = function () {
    return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());

function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}
showSkills(developer.skills);

function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-badge");
    tag.textContent = skill;
    return tag;
}

function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    if (!container) return;

    container.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        container.appendChild(createSkillTag(skills[i]));
    }

    if (skillsCountElem) skillsCountElem.textContent = skills.length;
    if (statSkillsElem) statSkillsElem.textContent = skills.length;
}

function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const iconEl = document.createElement("span");
    iconEl.classList.add("service-icon");
    iconEl.textContent = service.icon;

    const numberEl = document.createElement("span");
    numberEl.classList.add("card-number");
    numberEl.textContent = String(index + 1).padStart(2, "0");

    const titleEl = document.createElement("h3");
    titleEl.textContent = service.title;

    const descEl = document.createElement("p");
    descEl.textContent = service.description;

    const arrowEl = document.createElement("span");
    arrowEl.classList.add("card-arrow");
    arrowEl.textContent = "→";

    card.appendChild(iconEl);
    card.appendChild(numberEl);
    card.appendChild(titleEl);
    card.appendChild(descEl);
    card.appendChild(arrowEl);

    return card;
}

function renderServices(services) {
    const container = document.querySelector("#services-list");
    if (!container) return;

    container.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        container.appendChild(createServiceCard(services[i], i));
    }
}

developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});

renderSkills(developer.skills);
renderServices(developer.services);

// 11
// 14 лаба 3
const themeBtn = document.querySelector(".theme-toggle");
function Newtheme(dark) {
    if (!themeBtn) return;
    document.body.classList.toggle("dark", dark);
    themeBtn.textContent = dark ? "☀" : "☾";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute(
        "aria-label",
        dark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
    );
}
if (themeBtn) {
    themeBtn.disabled = false;
    Newtheme(localStorage.getItem("theme") === "dark");

    themeBtn.addEventListener("click", () => {
        const dark = !document.body.classList.contains("dark");
        Newtheme(dark);
        localStorage.setItem("theme", dark ? "dark" : "light");
    });
}

const faqQuestions = document.querySelectorAll(".faq-question");
console.log("Количество вопросов FAQ:", faqQuestions.length);

for (const button of faqQuestions) {
    button.disabled = false;
    button.setAttribute("aria-expanded", "false");

    const initialIcon = button.querySelector("span");
    if (initialIcon) initialIcon.textContent = "+";

    button.addEventListener("click", () => {
        const currentItem = button.closest(".faq-item");
        if (!currentItem) return;

        const isAlreadyOpen = currentItem.classList.contains("active");

        for (const otherBtn of faqQuestions) {
            const otherItem = otherBtn.closest(".faq-item");
            if (otherItem) otherItem.classList.remove("active");
            otherBtn.setAttribute("aria-expanded", "false");
            const otherIcon = otherBtn.querySelector("span");
            if (otherIcon) otherIcon.textContent = "+";
        }

        if (!isAlreadyOpen) {
            currentItem.classList.add("active");
            button.setAttribute("aria-expanded", "true");
            const icon = button.querySelector("span");
            if (icon) icon.textContent = "−";
        }
    });
}

const reviews = [
    {
        text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
        author: "Алина М.",
        role: "Учебный отзыв (вымышленный)",
        rating: 5
    },
    {
        text: "«Удобно видеть пошаговое развитие проекта от базовой вёрстки к интерактиву на JavaScript.»",
        author: "Азамат И.",
        role: "Учебный отзыв (вымышленный)",
        rating: 5
    },
    {
        text: "«Понятная логика компонентов и аккуратная подача материала на примере Growing Landing.»",
        author: "Айгерим Т.",
        role: "Учебный отзыв (вымышленный)",
        rating: 4
    }
];

let currentIndex = 0;

const reviewTextEl = document.querySelector("#review-text");
const reviewAuthorEl = document.querySelector("#review-author");
const reviewRoleEl = document.querySelector("#review-role");
const reviewStarsEl = document.querySelector(".review-stars");
const reviewCounterEl = document.querySelector("#review-counter");
const prevReviewBtn = document.querySelector("#prev-review");
const nextReviewBtn = document.querySelector("#next-review");

function renderSlide() {
    if (!reviews.length) return;
    const review = reviews[currentIndex];

    if (reviewTextEl) reviewTextEl.textContent = review.text;
    if (reviewAuthorEl) reviewAuthorEl.textContent = review.author;
    if (reviewRoleEl) reviewRoleEl.textContent = review.role;
    if (reviewStarsEl) {
        reviewStarsEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    }
    if (reviewCounterEl) {
        const currentFormatted = String(currentIndex + 1).padStart(2, "0");
        const totalFormatted = String(reviews.length).padStart(2, "0");
        reviewCounterEl.textContent = `${currentFormatted} / ${totalFormatted}`;
    }
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

if (prevReviewBtn) {
    prevReviewBtn.disabled = false;
    prevReviewBtn.addEventListener("click", prevSlide);
}
if (nextReviewBtn) {
    nextReviewBtn.disabled = false;
    nextReviewBtn.addEventListener("click", nextSlide);
}

renderSlide();

// 14 лаба — 9 и 10
const reviewsSlider = document.querySelector("#review-card") || document.querySelector(".reviews-slider");
let sliderIntervalId = null;

function startSlider() {
    if (sliderIntervalId !== null) return;
    sliderIntervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(sliderIntervalId);
    sliderIntervalId = null;
}

if (reviewsSlider) {
    reviewsSlider.addEventListener("mouseenter", stopSlider);
    reviewsSlider.addEventListener("mouseleave", startSlider);
}
startSlider();

// 12
const portfolioProjects = [
    {
        id: 1,
        title: "Growing Landing",
        description: "Лендинг личного портфолио с адаптивной сеткой.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmlHTQw3ynxQ1ho7mDg5onkf_Xa6NXF58ibVusnK3uzg&s=10"
    },
    {
        id: 2,
        title: "Кафе",
        description: "Страница кафе",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbvQl4tG3RgZmlnXcqMiUSGuJVX2Jon22FbOfiStIwly88dc-rU3vIsbZg&s=10"
    },
    {
        id: 3,
        title: "Магазин одежды",
        description: "Страница с товарами",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRa_ouijFPlGL14IxRwv4C18wMznSvTflA7ayJjmP3_2bCSK2m9OsyyBk&s=10"
    },
    {
        id: 4,
        title: "Образовательные курсы",
        description: "Страница с информациями обо всех курсах компании",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2024,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7hPAB5Zq3ghY_EeYCUCoOEqFMhiJXz1KE-M665RWRNcPxbEQU-TGPQPs&s=10"
    },
    {
        id: 5,
        title: "Магазин электроники",
        description: "Страница с товарами электроники",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPZ0XszzkQfwzCpY-pSJnl0MHHkNvQgx8J6B1Ug0TMZusNfHfyXBqEZlM&s=10"
    },
    {
        id: 6,
        title: "Book Store",
        description: "Онлайн-магазин книг с подборками по жанрам.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2wakSoYaoCpZrGYKJh5o-I8Pd01axRJj9cEV-woiqvvdj-SDpu9nZQG9r&s=10"
    },
    {
        id: 7,
        title: "Eco Market",
        description: "Магазин натуральных товаров и фермерских продуктов.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtZUupHjqMQb-hCSUMmN84YkMatBiZOJUWvRNYj-NH31qdPSI8jRQsAzFo&s=10"
    },
    {
        id: 8,
        title: "Sport Gear",
        description: "Витрина спортивной одежды и аксессуаров.",
        category: "shop",
        technologies: ["HTML", "JavaScript"],
        rating: 3,
        year: 2024,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFNIY2KFhhz9Yx-WQANHwymwYqk0M-ttIRpFpPRDhLbA&s"
    },
    {
        id: 9,
        title: "Учебное приложение",
        description: "Веб-приложение для планирования учебных задач.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "https://www.keu.kg/media/images/image_28dd4c6c.width-1440.format-webp.webp"
    },
    {
        id: 10,
        title: "Health",
        description: "Приложение для похудения и поддержки здоровья.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYWRYaX-9yGGPB4ouUHzGd5zaT-4efEa7H5yxqAcxSgA&s=10"
    },
    {
        id: 11,
        title: "Habit Flow",
        description: "Трекер ежедневных привычек и регулярных занятий.",
        category: "app",
        technologies: ["JavaScript", "React"],
        rating: 4,
        year: 2026,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmlHTQw3ynxQ1ho7mDg5onkf_Xa6NXF58ibVusnK3uzg&s=10"
    },
    {
        id: 12,
        title: "Google map",
        description: "Приложение для ориентации с картами.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 2,
        year: 2024,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc46nKDz926FlmPEtIE2cC4bADf29UYpKoY56lzbWa-ZyG5X-irjoWuRJW&s=10"
    }
];

// 14
const jsonProjects = JSON.stringify(portfolioProjects);
const restoredProjects = JSON.parse(jsonProjects);

console.log("Тип jsonProjects:", typeof jsonProjects);
console.log("Исходное количество проектов:", portfolioProjects.length);
console.log("Восстановленное количество проектов:", restoredProjects.length);
console.log("Является ли restoredProjects массивом:", Array.isArray(restoredProjects));

const titlesList = portfolioProjects.map((project) => project.title);
console.log("ЛР12 — Названия проектов:", titlesList);

const foundById = portfolioProjects.find((project) => project.id === 5);
const notFoundById = portfolioProjects.find((project) => project.id === 999);
console.log("ЛР12 — Проект с id=5:", foundById);
console.log("ЛР12 — Проект с id=999:", notFoundById);

const hasReact = portfolioProjects.some((project) => project.technologies.includes("React"));
const hasKotlin = portfolioProjects.some((project) => project.technologies.includes("Kotlin"));
console.log("ЛР12 — Есть проект с React:", hasReact);
console.log("ЛР12 — Есть проект с Kotlin:", hasKotlin);

// 14 лаба — 7
let favorites = [];
try {
    const parsedFavorites = JSON.parse(localStorage.getItem("favorites") ?? "[]");
    if (Array.isArray(parsedFavorites)) {
        favorites = parsedFavorites;
    }
} catch {
    favorites = [];
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateProjects();
}

// 14 лаба 8
let onlyFavorites = false;
const favFilterBtn = document.querySelector("#favorites-filter-btn");
const favCountEl = document.querySelector("#favorites-count");

function filterFavorites(items) {
    return onlyFavorites
        ? items.filter((p) => favorites.includes(p.id))
        : items;
}

function updateFavoritesCounter() {
    if (favCountEl) {
        favCountEl.textContent = String(favorites.length);
    }
    if (favFilterBtn) {
        favFilterBtn.classList.toggle("is-active", onlyFavorites);
        favFilterBtn.setAttribute("aria-pressed", String(onlyFavorites));
    }
}

if (favFilterBtn) {
    favFilterBtn.addEventListener("click", () => {
        onlyFavorites = !onlyFavorites;
        currentLimit = 4;
        updateProjects();
    });
}

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-item-card");

    const isFav = favorites.includes(project.id);

    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-btn");
    if (isFav) heart.classList.add("is-favorite");
    heart.textContent = isFav ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFav));
    heart.setAttribute("aria-label", "Избранное");
    heart.addEventListener("click", () => toggleFavorite(project.id));

    const img = document.createElement("img");
    img.src = project.image || "images/growing-landing.jpg";
    img.alt = project.title;
    img.classList.add("project-item-image");
    img.loading = "lazy";

    const title = document.createElement("h3");
    title.classList.add("project-item-title");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.classList.add("project-item-desc");
    desc.textContent = project.description;

    const techsWrap = document.createElement("div");
    techsWrap.classList.add("project-item-techs");

    project.technologies.forEach((tech) => {
        const badge = document.createElement("span");
        badge.classList.add("project-tech-tag");
        badge.textContent = tech;
        techsWrap.appendChild(badge);
    });

    const meta = document.createElement("div");
    meta.classList.add("project-item-meta");

    const ratingEl = document.createElement("span");
    ratingEl.textContent = `Рейтинг: ${project.rating}/5`;

    const yearEl = document.createElement("span");
    yearEl.textContent = `Год: ${project.year}`;

    meta.appendChild(ratingEl);
    meta.appendChild(yearEl);

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(techsWrap);
    card.appendChild(meta);
    card.appendChild(heart);

    return card;
}

function renderProjects(projectArray, limit = 4) {
    const listContainer = document.getElementById("projects-list");
    if (!listContainer) return;

    listContainer.textContent = "";
    projectArray.slice(0, limit).forEach((project) => {
        listContainer.appendChild(createProjectCard(project));
    });
}

function filterProjects(projectArray, category = "all") {
    if (category === "all") return projectArray;
    return projectArray.filter((project) => project.category === category);
}

function filterByTechnology(projectArray, technology = "all") {
    if (technology === "all") return projectArray;
    return projectArray.filter((project) => project.technologies.includes(technology));
}

function sortProjects(projectArray, sortBy = "default") {
    const sortedCopy = [...projectArray];

    switch (sortBy) {
        case "name-asc":
            sortedCopy.sort((a, b) => a.title.localeCompare(b.title, "ru"));
            break;
        case "name-desc":
            sortedCopy.sort((a, b) => b.title.localeCompare(a.title, "ru"));
            break;
        case "rating-desc":
            sortedCopy.sort((a, b) => b.rating - a.rating);
            break;
        case "year-desc":
            sortedCopy.sort((a, b) => b.year - a.year);
            break;
        default:
            break;
    }

    return sortedCopy;
}

function updateCounter(foundCount) {
    const countEl = document.getElementById("count");
    if (!countEl) return;

    const totalCount = portfolioProjects.length;
    const shownCount = Math.min(foundCount, currentLimit);
    countEl.textContent = `Найдено: ${foundCount} из ${totalCount} (показано: ${shownCount})`;
}

function showMore() {
    currentLimit += 4;
    updateProjects();
}

function updateEmptyState(filteredArray) {
    const emptyStateEl = document.getElementById("empty-state");
    const showMoreButton = document.getElementById("show-more");
    if (!emptyStateEl || !showMoreButton) return;

    const isEmpty = filteredArray.length === 0;
    emptyStateEl.classList.toggle("hidden", !isEmpty);
    showMoreButton.classList.toggle("hidden", currentLimit >= filteredArray.length);
}

let currentCategory = "all";
let currentTechnology = "all";
let currentSortBy = "default";
let currentLimit = 4;
let lab13Query = "";

const searchProjects = (projects, query = "") => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;

    return projects.filter(
        (project) =>
            project.title.toLowerCase().includes(q) ||
            project.description.toLowerCase().includes(q) ||
            project.technologies.some((tech) => tech.toLowerCase().includes(q))
    );
};

function updateProjects() {
    let processed = searchProjects(portfolioProjects, lab13Query);
    processed = filterProjects(processed, currentCategory);
    processed = filterByTechnology(processed, currentTechnology);
    processed = filterFavorites(processed);
    processed = sortProjects(processed, currentSortBy);

    renderProjects(processed, currentLimit);
    updateCounter(processed.length);
    updateEmptyState(processed);
    updateFavoritesCounter();
}

const labCategoryButtons = document.querySelectorAll(".category");
const labTechSelect = document.getElementById("tech");
const labSortSelect = document.getElementById("sort");
const labShowMoreBtn = document.getElementById("show-more");
const lab13SearchInput = document.querySelector("#project-search");
const Searchbtn = document.querySelector("#clear-search");

// 14 лаба 4
let category = "all";
let technology = "all";
let sortBy = "default";
const allowedCategories = ["all", "landing", "shop", "app"];
const allowedTechnologies = ["all", "HTML", "CSS", "JavaScript", "React"];
const allowedSortBy = ["default", "name-asc", "name-desc", "rating-desc", "year-desc"];

function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({
        category,
        technology,
        sortBy
    }));
}

function restoreFilters() {
    try {
        const saved = JSON.parse(localStorage.getItem("filters") ?? "{}");
        if (allowedCategories.includes(saved.category)) category = saved.category;
        if (allowedTechnologies.includes(saved.technology)) technology = saved.technology;
        if (allowedSortBy.includes(saved.sortBy)) sortBy = saved.sortBy;
    } catch {
        // Если JSON повреждён — используем значения по умолчанию
    }

    currentCategory = category;
    currentTechnology = technology;
    currentSortBy = sortBy;
}

function syncFilterUI() {
    labCategoryButtons.forEach((btn) => {
        const isActive = btn.dataset.category === category;
        btn.classList.toggle("is-selected", isActive);
    });

    if (labTechSelect) labTechSelect.value = technology;
    if (labSortSelect) labSortSelect.value = sortBy;
}

labCategoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        category = btn.dataset.category;
        currentCategory = category;
        currentLimit = 4;

        syncFilterUI();
        saveFilters();
        updateProjects();
    });
});

if (labTechSelect) {
    labTechSelect.addEventListener("change", () => {
        technology = labTechSelect.value;
        currentTechnology = technology;
        currentLimit = 4;

        saveFilters();
        updateProjects();
    });
}

if (labSortSelect) {
    labSortSelect.addEventListener("change", () => {
        sortBy = labSortSelect.value;
        currentSortBy = sortBy;
        currentLimit = 4;

        saveFilters();
        updateProjects();
    });
}

// 14 лаба 11
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

const delayedUpdate = debounce(updateProjects, 300);

if (lab13SearchInput) {
    lab13SearchInput.addEventListener("input", () => {
        lab13Query = lab13SearchInput.value;
        currentLimit = 4;
        if (lab13Query.trim() === "") {
            updateProjects();
        } else {
            delayedUpdate();
        }
    });
}

if (Searchbtn) {
    Searchbtn.addEventListener("click", () => {
        if (lab13SearchInput) {
            lab13SearchInput.value = "";
            lab13SearchInput.focus();
        }
        lab13Query = "";
        currentLimit = 4;
        updateProjects();
    });
}

if (labShowMoreBtn) {
    labShowMoreBtn.addEventListener("click", showMore);
}

restoreFilters();
syncFilterUI();
updateProjects();

const visitorInput = document.querySelector("#visitor-name");
const greetBtn = document.querySelector("#greet-button");
const greetingMsg = document.querySelector("#greeting-message");

function formatGreeting(visitorName = "будущий разработчик") {
    const cleanName = visitorName.trim();
    const targetName = cleanName ? cleanName : "будущий разработчик";
    return `Привет, ${targetName}! 👋`;
}

if (visitorInput && greetBtn && greetingMsg) {
    visitorInput.disabled = false;
    greetBtn.disabled = false;

    greetBtn.addEventListener("click", () => {
        greetingMsg.textContent = formatGreeting(visitorInput.value);
    });
}

// 13
const FormP = document.querySelector("#contact-form");
const Nameinput = document.querySelector("#contact-name");
const lab13EmailInput = document.querySelector("#contact-email");
const lab13PhoneInput = document.querySelector("#contact-phone");
const lab13ServiceSelect = document.querySelector("#contact-service");
const lab13MessageInput = document.querySelector("#contact-message");
const lab13AgreementInput = document.querySelector("#contact-agreement");

const lab13NameError = document.querySelector("#name-error");
const lab13EmailError = document.querySelector("#email-error");
const lab13PhoneError = document.querySelector("#phone-error");
const lab13ServiceError = document.querySelector("#service-error");
const lab13MessageError = document.querySelector("#message-error");
const lab13AgreementError = document.querySelector("#agreement-error");

const lab13MessageCount = document.querySelector("#message-count");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function showResult(input, errorEl, message) {
    if (errorEl) errorEl.textContent = message;
    const isInvalid = message !== "";
    if (input) {
        input.classList.toggle("invalid", isInvalid);
        input.classList.toggle("valid", !isInvalid);
        input.setAttribute("aria-invalid", String(isInvalid));
    }
    return !isInvalid;
}

function validateName() {
    if (!Nameinput) return false;
    const val = Nameinput.value.trim();
    if (val.length < 2 || val.length > 50) {
        return showResult(Nameinput, lab13NameError, "Имя должно быть от 2 до 50 символов.");
    }
    if (!nameRe.test(val)) {
        return showResult(Nameinput, lab13NameError, "Разрешены только буквы, пробел и дефис.");
    }
    return showResult(Nameinput, lab13NameError, "");
}

function validateEmail() {
    if (!lab13EmailInput) return false;
    const valid = emailRe.test(lab13EmailInput.value.trim());
    return showResult(lab13EmailInput, lab13EmailError, valid ? "" : "Введите корректный email.");
}

function validatePhone() {
    if (!lab13PhoneInput) return false;
    const cleaned = lab13PhoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(cleaned);
    return showResult(lab13PhoneInput, lab13PhoneError, valid ? "" : "Введите номер в формате +996 и 9 цифр.");
}

function validateService() {
    if (!lab13ServiceSelect) return false;
    const valid = lab13ServiceSelect.value !== "";
    return showResult(lab13ServiceSelect, lab13ServiceError, valid ? "" : "Выберите услугу.");
}

function updateLab13Counter() {
    if (lab13MessageInput && lab13MessageCount) {
        lab13MessageCount.textContent = String(lab13MessageInput.value.length);
    }
}

function validateMessage() {
    if (!lab13MessageInput) return false;
    const len = lab13MessageInput.value.trim().length;
    const valid = len >= 10 && len <= 500;
    return showResult(lab13MessageInput, lab13MessageError, valid ? "" : "Сообщение от 10 до 500 символов.");
}

function validAgree() {
    if (!lab13AgreementInput) return false;
    const valid = lab13AgreementInput.checked;
    return showResult(lab13AgreementInput, lab13AgreementError, valid ? "" : "Необходимо согласие.");
}

function clearValidation() {
    [Nameinput, lab13EmailInput, lab13PhoneInput, lab13ServiceSelect, lab13MessageInput, lab13AgreementInput].forEach((el) => {
        if (el) {
            el.classList.remove("valid", "invalid");
            el.removeAttribute("aria-invalid");
        }
    });
    [lab13NameError, lab13EmailError, lab13PhoneError, lab13ServiceError, lab13MessageError, lab13AgreementError].forEach((err) => {
        if (err) err.textContent = "";
    });
}

function eleven(digits) {
    if (!digits) return "";
    let result = `+996 (${digits.slice(0, 3)}`;
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

function getLab13Digits(value) {
    let digits = value.replace(/\D/g, "");
    if (digits.startsWith("996")) digits = digits.slice(3);
    return digits.slice(0, 9);
}

if (lab13PhoneInput) {
    lab13PhoneInput.addEventListener("keydown", (event) => {
        if (event.key !== "Backspace") return;
        const start = lab13PhoneInput.selectionStart;
        const end = lab13PhoneInput.selectionEnd;
        if (start !== end || start === null) return;

        const current = lab13PhoneInput.value;
        if (start > 0 && /[\s()-]/.test(current[start - 1])) {
            const digits = getLab13Digits(current);
            if (digits.length > 0) {
                event.preventDefault();
                lab13PhoneInput.value = eleven(digits.slice(0, -1));
            }
        }
    });

    lab13PhoneInput.addEventListener("input", () => {
        lab13PhoneInput.value = eleven(getLab13Digits(lab13PhoneInput.value));
        validatePhone();
    });

    lab13PhoneInput.addEventListener("blur", validatePhone);
}

if (Nameinput) {
    Nameinput.addEventListener("blur", validateName);
    Nameinput.addEventListener("input", () => {
        if (Nameinput.classList.contains("invalid")) validateName();
    });
}

if (lab13EmailInput) {
    lab13EmailInput.addEventListener("blur", validateEmail);
    lab13EmailInput.addEventListener("input", () => {
        if (lab13EmailInput.classList.contains("invalid")) validateEmail();
    });
}

if (lab13ServiceSelect) {
    lab13ServiceSelect.addEventListener("change", validateService);
}

if (lab13MessageInput) {
    lab13MessageInput.addEventListener("input", () => {
        updateLab13Counter();
        if (lab13MessageInput.classList.contains("invalid")) validateMessage();
    });
    lab13MessageInput.addEventListener("blur", validateMessage);
}

if (lab13AgreementInput) {
    lab13AgreementInput.addEventListener("change", validAgree);
}

// 14 лаба 5
if (lab13MessageInput) {
    lab13MessageInput.value = localStorage.getItem("draft") ?? "";
    updateLab13Counter();

    lab13MessageInput.addEventListener("input", () => {
        localStorage.setItem("draft", lab13MessageInput.value);
    });
}

const serviceSOM = ["landing", "layout", "interactive", "webapp"];
function bindOrderServiceButtons() {
    document.querySelectorAll("#services-list .service-card").forEach((card, index) => {
        if (card.querySelector(".order-service-btn")) return;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "button button-outline order-service-btn";
        btn.dataset.service = serviceSOM[index] || "landing";
        btn.textContent = "Заказать";

        btn.addEventListener("click", () => {
            if (lab13ServiceSelect) {
                lab13ServiceSelect.value = btn.dataset.service;
                const optText = lab13ServiceSelect.options[lab13ServiceSelect.selectedIndex]?.text || "";
                if (lab13MessageInput) {
                    lab13MessageInput.value = `Здравствуйте! Хочу заказать: ${optText}.`;
                    localStorage.setItem("draft", lab13MessageInput.value);
                    updateLab13Counter();
                }
                validateService();
            }
            if (FormP) FormP.scrollIntoView({ behavior: "smooth" });
            if (Nameinput) Nameinput.focus({ preventScroll: true });
        });

        card.appendChild(btn);
    });
}
bindOrderServiceButtons();

// 14 лаба 12
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) resolve("Заявка принята!");
            else reject(new Error("Ошибка отправки"));
        }, 2000);
    });
}

// 14 лаба 14
const statusEl = document.querySelector("#form-status");
const spinnerEl = statusEl ? statusEl.querySelector(".spinner") : null;
const statusTextEl = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn") || document.querySelector(".contact-submit");

function setState(type, message = "") {
    if (!statusEl) return;
    statusEl.classList.remove("loading", "success", "error", "is-hidden");
    statusEl.classList.add(type);
    statusEl.hidden = false;
    if (spinnerEl) {
        spinnerEl.hidden = type !== "loading";
        spinnerEl.classList.toggle("is-hidden", type !== "loading");
    }
    if (statusTextEl) {
        statusTextEl.textContent = message;
    } else {
        statusEl.textContent = message;
    }
    if (sendBtn) sendBtn.disabled = type === "loading";
}

// 14 лаба 13
let sending = false;
if (FormP) {
    FormP.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (sending) return;

        const checks = [
            validateName(),
            validateEmail(),
            validatePhone(),
            validateService(),
            validateMessage(),
            validAgree()
        ];
        if (!checks.every(Boolean)) {
            setState("error", "Исправьте ошибки в форме.");
            return;
        }

        const data = Object.fromEntries(new FormData(FormP));
        data.phone = String(data.phone || "").replace(/[\s()-]/g, "");
        console.log("Данные формы:", data);

        sending = true;
        setState("loading", "Отправляем...");

        try {
            const result = await sendForm(Math.random() > 0.3);
            FormP.reset();
            clearValidation();
            updateLab13Counter();
            localStorage.removeItem("draft");
            setState("success", result);
        } catch (err) {
            setState("error", err.message);
        } finally {
            sending = false;
            if (sendBtn) sendBtn.disabled = false;
        }
    });
}

// 14 лаба 6
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(visits));
console.log("Загрузок в текущей вкладке (sessionStorage):", visits);

const sessionVisitsEl = document.querySelector("#session-visits");
if (sessionVisitsEl) {
    sessionVisitsEl.textContent = `Загрузок в этой вкладке: ${visits}`;
}

// 15 — загрузка данных из JSON без удаления старых массивов до проверки
async function initLab15FromJson() {
    try {
        const [projectsRes, servicesRes, reviewsRes] = await Promise.all([
            fetch("data/projects.json"),
            fetch("data/services.json"),
            fetch("data/reviews.json")
        ]);

        if (!projectsRes.ok || !servicesRes.ok || !reviewsRes.ok) {
            throw new Error("Не удалось загрузить один из JSON-файлов");
        }

        const [loadedProjects, loadedServices, loadedReviews] = await Promise.all([
            projectsRes.json(),
            servicesRes.json(),
            reviewsRes.json()
        ]);

        if (Array.isArray(loadedServices) && loadedServices.length) {
            developer.services = loadedServices;
            renderServices(developer.services);
            bindOrderServiceButtons();
        }

        if (Array.isArray(loadedReviews) && loadedReviews.length) {
            reviews.length = 0;
            reviews.push(...loadedReviews);
            currentIndex = 0;
            renderSlide();
        }

        if (Array.isArray(loadedProjects) && loadedProjects.length) {
            portfolioProjects.length = 0;
            portfolioProjects.push(...loadedProjects);
            updateProjects();
        }

        console.log("Lab 15 JSON загружен:", {
            projects: portfolioProjects.length,
            services: developer.services.length,
            reviews: reviews.length
        });
    } catch (error) {
        console.error("Ошибка загрузки Lab 15 JSON:", error);
    }
}

initLab15FromJson();

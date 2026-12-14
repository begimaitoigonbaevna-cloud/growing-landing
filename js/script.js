//1
const projects = [
  // landing 
  {
    id: 1,
    title: "Neon Horizon",
    description: "Короткометражный научно-фантастический фильм о путешествии сквозь орбитальную станцию.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2024,
    image: "images/movie-neon-horizon.jpg"
  },
  {
    id: 2,
    title: "Silent Peak",
    description: "Документальная зарисовка о зимнем восхождении на заснеженный горный хребет.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2024,
    image: "images/movie-silent-peak.jpg"
  },
  {
    id: 3,
    title: "Midnight Espresso",
    description: "Атмосферная ночная драма о случайной встрече в маленькой кофейне.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2025,
    image: "images/movie-midnight-espresso.jpg"
  },
  {
    id: 4,
    title: "Pulse of the City",
    description: "Визуальный этюд о ритме мегаполиса от рассвета до позднего вечера.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 3,
    year: 2023,
    image: "images/movie-city-pulse.jpg"
  },

  // shop
  {
    id: 5,
    title: "Cyber Chronicles",
    description: "Приключенческий фильм о хакерах и подпольных гонках в городе будущего.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2025,
    image: "images/movie-cyber-chronicles.jpg"
  },
  {
    id: 6,
    title: "Paper Labyrinth",
    description: "Детективная история о старом книжном магазине и зашифрованных рукописях.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2024,
    image: "images/movie-paper-labyrinth.jpg"
  },
  {
    id: 7,
    title: "Green Valley Tales",
    description: "Семейное кино о жизни фермерской общины и сохранении природы.",
    category: "shop",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2024,
    image: "images/movie-green-valley.jpg"
  },
  {
    id: 8,
    title: "Clockwork Atelier",
    description: "Историческая лента о мастере старинных механизмов и утраченных чертежах.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 3,
    year: 2023,
    image: "images/movie-clockwork-atelier.jpg"
  },

  // app 
  {
    id: 9,
    title: "Chrono Runner",
    description: "Динамичный фантастический фильм об агентах, спасающих временную линию.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2026,
    image: "images/movie-chrono-runner.jpg"
  },
  {
    id: 10,
    title: "Echoes of Mars",
    description: "Космическая драма о первой исследовательской экспедиции на красной планете.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 4,
    year: 2025,
    image: "images/movie-echoes-mars.jpg"
  },
  {
    id: 11,
    title: "Storm Warning",
    description: "Напряжённый триллер о команде метеорологов во время шторма в океане.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2024,
    image: "images/movie-storm-warning.jpg"
  },
  {
    id: 12,
    title: "Mindframe",
    description: "Психологический фильм о памяти, снах и цифровых архивах воспоминаний.",
    category: "app",
    technologies: ["JavaScript", "React"],
    rating: 5,
    year: 2026,
    image: "images/movie-mindframe.jpg"
  }
];

console.log("Всего фильмов в массиве:", projects.length);

//4
const projectTitles = projects.map((movie) => movie.title);
console.log("Названия фильмов:", projectTitles);

//5
const foundMovie = projects.find((movie) => movie.id === 3);
console.log("Найденный фильм (id = 3):", foundMovie);
const missingMovie = projects.find((movie) => movie.id === 999);
console.log("Результат поиска по несуществующему ID (id = 999):", missingMovie); // undefined
console.log("Название (безопасно):", missingMovie ? missingMovie.title : "Фильм не найден");

//6
const hasReact = projects.some((movie) => movie.technologies.includes("React"));
console.log("Есть ли хотя бы один фильм с React:", hasReact);
const hasRuby = projects.some((movie) => movie.technologies.includes("Ruby"));
console.log("Есть ли фильм с Ruby:", hasRuby);

//7
function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card");
  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.title;
  img.classList.add("project-card_image");

  const title = document.createElement("h3");
  title.classList.add("project-card_title");
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.classList.add("project-card_desc");
  desc.textContent = project.description;

  const techList = document.createElement("div");
  techList.classList.add("project-card_techs");

  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("tech-tag");
    tag.textContent = tech;
    techList.appendChild(tag);
  });

  const meta = document.createElement("div");
  meta.classList.add("project-card_meta");

  const rating = document.createElement("span");
  rating.classList.add("project-card_rating");
  rating.textContent = `★ ${project.rating}`;

  const year = document.createElement("span");
  year.classList.add("project-card_year");
  year.textContent = String(project.year);

  meta.appendChild(rating);
  meta.appendChild(year);

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(techList);
  card.appendChild(meta);

  return card;
}

//8
function renderProjects(items, currentLimit = 4) {
  const container = document.getElementById("projects-list");
  if (!container) return;
  container.textContent = "";
  const visibleProjects = items.slice(0, currentLimit);
  visibleProjects.forEach((project) => {
    const card = createProjectCard(project);
    container.appendChild(card);
  });
}




//9
function filterProjects(items, selectedCategory = "all") {
  if (selectedCategory === "all") {
    return items;
  }
  return items.filter((project) => project.category === selectedCategory);
}

//10
function filterByTechnology(items, tech = "all") {
  if (tech === "all") {
    return items;
  }

  return items.filter((project) => project.technologies.includes(tech));
}

//11
function sortProjects(items, sortMode = "default") {
  const result = [...items];
  switch (sortMode) {
    case "name-asc":
      result.sort((a, b) => a.title.localeCompare(b.title, "ru"));
      break;
    case "name-desc":
      result.sort((a, b) => b.title.localeCompare(a.title, "ru"));
      break;
    case "rating-desc":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "year-desc":
      result.sort((a, b) => b.year - a.year);
      break;
    case "default":
    default:
      break;
  }

  return result;
}

//12
function updateCounter(count) {
  const counter = document.getElementById("count");
  if (!counter) return;

  const totalCount = projects.length;
  const visibleCount = Math.min(count, limit);

  counter.textContent = `${count} из ${totalCount} (показано: ${visibleCount})`;
}

//13
function showMore() {
  limit += 4;
  updateProjects();
}

//14
function updateEmptyState(items) {
  const emptyState = document.getElementById("empty-state");
  const projectsList = document.getElementById("projects-list");
  const showMoreBtnEl = document.getElementById("show-more");

  const isEmpty = items.length === 0;
  const shouldHideShowMore = limit >= items.length;

  if (emptyState) {
    emptyState.classList.toggle("hidden", !isEmpty);
  }

  if (projectsList) {
    projectsList.classList.toggle("hidden", isEmpty);
  }

  if (showMoreBtnEl) {
    showMoreBtnEl.classList.toggle("hidden", shouldHideShowMore);
  }
}

//15
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;

function updateProjects() {
  const byCategory = filterProjects(projects, category);
  const byTechnology = filterByTechnology(byCategory, technology);
  const sorted = sortProjects(byTechnology, sortBy);
  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const showMoreBtn = document.getElementById("show-more");

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    category = btn.dataset.category;
    limit = 4;
    updateProjects();
  });
});

if (techSelect) {
  techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
  });
}

if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
  });
}

if (showMoreBtn) {
  showMoreBtn.addEventListener("click", showMore);
}

updateProjects();







//11 lab

const themeBtn = document.querySelector('.theme-toggle');

if (themeBtn) {
    themeBtn.addEventListener('click', (event) => {
        console.log("Тип события:", event.type);
        console.log("Целевой элемент:", event.target);
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        themeBtn.textContent = isDark ? '☀️' : '🌙';
        themeBtn.setAttribute('aria-pressed', String(isDark));
        themeBtn.setAttribute(
            'aria-label', 
            isDark ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'
        );
    });
}

const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach((btn) => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.contains('active');


        faqQuestions.forEach((otherBtn) => {
            const otherItem = otherBtn.closest('.faq-item');
            otherItem.classList.remove('active');
            // 10
            otherBtn.setAttribute('aria-expanded', 'false');
            // 10
            const otherIcon = otherBtn.querySelector('.icon');
            if (otherIcon) otherIcon.textContent = '+';
        });

        if (!isOpen) {
            item.classList.add('active');
            // 10
            btn.setAttribute('aria-expanded', 'true');
            // 10
            const icon = btn.querySelector('.icon');
            if (icon) icon.textContent = '−'; 
        }
    });
});



const reviews = [
    {
        text: "Отличный ресурс для обучения веб-разработке. Всё понятно и по шагам!",
        author: "Азамат И.",
        rating: 5
    },
    {
        text: "Нравится практический подход. Сразу применяю знания на проекте Growing Landing.",
        author: "Айгерим Т.",
        rating: 5
    },
    {
        text: "Удобные уроки и реальные примеры. Рекомендую всем начинающим!",
        author: "Эмир Д.",
        rating: 4
    }
];
let currentIndex = 0;


const reviewTextEl = document.querySelector('#review-text');
const authorNameEl = document.querySelector('#review-author');
const ratingEl = document.querySelector('.review-stars');
const counterEl = document.querySelector('#review-counter');

function renderSlide() {
    const review = reviews[currentIndex];
    if (reviewTextEl) reviewTextEl.textContent = review.text;
    if (authorNameEl) authorNameEl.textContent = review.author;
    if (ratingEl) {
        ratingEl.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    }
    if (counterEl) {
        const currentStr = String(currentIndex + 1).padStart(2, '0');
        const totalStr = String(reviews.length).padStart(2, '0');
        counterEl.textContent = `${currentStr} / ${totalStr}`;
    }
}

// 13
function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

// 14
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

// 15
const btnPrev = document.querySelector('#prev-review');
const btnNext = document.querySelector('#next-review');

if (btnPrev && btnNext) {
    btnPrev.removeAttribute('disabled');
    btnNext.removeAttribute('disabled');
    
    btnPrev.addEventListener('click', prevSlide);
    btnNext.addEventListener('click', nextSlide);
}

renderSlide();






function sayHello() {
    console.log ("Привет, Growing Landing!");
}
sayHello();
sayHello();

//2 
function greet(name){
    console.log (`Привет,  ${name}!`);
}
greet("Begimai");
greet("Айбек");
greet("Алина");

//3 
function calculateTotal(price, quantity) {
    const total = price * quantity;
    console.log (`Итого -  ${total} сом`);
}
calculateTotal (500, 3);

//4
function calculateDiscount(price, percent) {
  const discountAmount = price - (price * percent) / 100;
  return discountAmount; 
}
const discountedPrice = calculateDiscount(1000, 15);
console.log(discountedPrice); 

//5
function printNumber() {
    console.log(10);
}
function returnNumber() {
    return 10;
}
const a = printNumber();
const b = returnNumber();
console.log (a);
console.log (b);

const developer = {
    name: "Бегимай",
    position: "Frontend Developer",
    age: 17,
    projectCount: 3,
    monthsLearning: 2,
    isAvailable: true,
    
    //2
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],

    services: [
        { icon: "0", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
        { icon: "01", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
        { icon: "02", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
    ]
};

//8
const getExperience = () => developer.monthsLearning; 
console.log (getExperience());

//6
function getDeveloperInfo() {
  const info = developer.name;
  return info;
}
console.log(getDeveloperInfo());

//7
const getProjectCount = function() {
    return developer.projectCount;
};
console.log (getProjectCount());

//9
//Function Declaration
function first() {
  return "JavaScript";
}

//Function Expression
const second = function() {
  return "JavaScript";
};

//Arrow Function
const third = () => "JavaScript";
console.log(first(), second(), third());

//10
function showSkills(skills) {
  for (let i = 0; i < developer.skills.length; i++) {
    console.log(skills[i]);
  }
}
showSkills(developer.skills);

//11
function createSkillTag(skill) {
  const tag = document.createElement("span");
  tag.classList.add("skill-tag");
  tag.textContent = skill;
  return tag;
}

//12
console.log (12)
function renderSkills(skills) {
  const container = document.querySelector("#skills-list");
  if (container) {
      container.replaceChildren();
      for (let i = 0; i < skills.length; i++) {
        container.appendChild(createSkillTag(skills[i]));
      }
  }
}
renderSkills(developer.skills);

//13
function createServiceCard(service, index) {
  const article = document.createElement("article");
  article.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const description = document.createElement("p");
  description.textContent = service.description;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "✓";

  article.appendChild(icon);
  article.appendChild(number);
  article.appendChild(title);
  article.appendChild(description);
  article.appendChild(arrow);

  return article;
}

//14
function renderServices(services) {
  const container = document.querySelector("#services-list");
  if (container) {
      container.replaceChildren();
      for (let i = 0; i < services.length; i++) {
        container.appendChild(createServiceCard(services[i], i));
      }
  }
}

developer.services.push({
    icon: "04",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});

//15
renderSkills(developer.skills);
renderServices(developer.services);
developer.services[3].title = "Веб-приложения под ключ";
renderServices(developer.services);

//3
console.log("Первый навык:", developer.skills[0]);
console.log("Третий навык:", developer.skills[2]);
console.log("Последний навык:", developer.skills[developer.skills.length - 1]);

//4
const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было:", oldSkill, "| Стало:", developer.skills[2]);
developer.skills[2] = "JavaScript";

//5
const skillsCountEl = document.querySelector("#skills-count");
if (skillsCountEl) {
    skillsCountEl.textContent = developer.skills.length;
}

//6, 7
developer.skills.push("React");  
developer.skills.pop();   

//8
for (let i = 0; i < developer.skills.length; i++) {
    console.log(`Индекс ${i}:`, developer.skills[i]);
}

//9
let Index = 0;
while (Index < developer.skills.length) {
    console.log("while:", developer.skills[Index]);
    Index++;
}
for (const skill of developer.skills) {
    console.log("for...of:", skill);
}

//10
const skillsListContainer = document.querySelector("#skills-list");
if (skillsListContainer) {
    skillsListContainer.innerHTML = "";
    for (let i = 0; i < developer.skills.length; i++) {
        const span = document.createElement("span");
        span.textContent = developer.skills[i];
        span.classList.add("skill");
        skillsListContainer.appendChild(span);
    }
}

const studentName = "Бегимай";
const description = "Учусь делать сайт";
const age = 17;
const city = "Бишкек";
let profession = "Студент 1-курса";
let labNumber = 9; 

if(document.querySelector("#studentname")) document.querySelector("#studentname").textContent = studentName;
if(document.querySelector("#student-role")) document.querySelector("#student-role").textContent = profession;
if(document.querySelector("#student-desc")) document.querySelector("#student-desc").textContent = "Описание: " + description;
if(document.querySelector("#student-age")) document.querySelector("#student-age").textContent = "Возраст: " + age;
if(document.querySelector("#student-city")) document.querySelector("#student-city").textContent = "Город: " + city;
if(document.querySelector("#projectsCount")) document.querySelector("#projectsCount").textContent = "Лабораторная работа: " + labNumber;

const devNameElem = document.querySelector("#developer-name");
if (devNameElem) {
    devNameElem.textContent = "Привет! Я " + developer.name;
}

const statProjects = document.querySelector("#stat-projects");
if (statProjects) {
    statProjects.textContent = developer.projectCount;
}

const statExperience = document.querySelector("#stat-experience");
if (statExperience) {
    statExperience.textContent = developer.monthsLearning;
}

const statSkills = document.querySelector("#stat-skills");
if (statSkills) {
    statSkills.textContent = developer.skills.length;
}

let finishedProjects = developer.projectCount;
let newProjects = 0;      
let studyMonths = developer.monthsLearning; 
let totalProjects = finishedProjects + newProjects; 
let projectsPerMonth = totalProjects / studyMonths; 

let counter = finishedProjects;
counter += 2; counter -= 1; counter++; counter--; 

let strNumber = "5";
let calculationResult = Number(strNumber) + 2; 

let userRole = "student";   
let isRegistered = true;    
let basePrice = 10000;      
let experience = 2;         

let developerLevel = "Начинающий разработчик";
let ageStatus = age >= 18 ? "Совершеннолетний" : "Несовершеннолетний";
let canBeJunior = (age >= 17 && experience >= 2 && totalProjects >= 3) ? "Может претендовать" : "Не может претендовать";

let accessStatus = "Доступ к проектам разрешён";
let discountPercent = 30;
let discountAmount = (basePrice * discountPercent) / 100;
let finalPrice = basePrice - discountAmount;

let categoryName = "Веб-сайт";
let categoryDesc = "Создание сайтов и веб-приложений для бизнеса и портфолио.";
let categoryExample = "Интернет-магазин";
let currentProjectStatus = totalProjects >= 3 ? "В разработке / Активен" : "Новый";

if(document.querySelector("#res-status-val")) document.querySelector("#res-status-val").textContent = "Студент";
if(document.querySelector("#res-reg-val")) document.querySelector("#res-reg-val").textContent = isRegistered ? "Да" : "Нет";
if(document.querySelector("#res-age-val2")) document.querySelector("#res-age-val2").textContent = age;
if(document.querySelector("#res-base-val")) document.querySelector("#res-base-val").textContent = basePrice + " сом";
if(document.querySelector("#res-access")) document.querySelector("#res-access").textContent = accessStatus;
if(document.querySelector("#res-discount")) document.querySelector("#res-discount").textContent = `Скидка ${discountPercent}% (${discountAmount} сом)`;
if(document.querySelector("#res-final-price")) document.querySelector("#res-final-price").textContent = finalPrice + " сом";

if(document.querySelector("#res-cat-name")) document.querySelector("#res-cat-name").textContent = categoryName;
if(document.querySelector("#res-cat-desc")) document.querySelector("#res-cat-desc").textContent = categoryDesc;
if(document.querySelector("#res-cat-example")) document.querySelector("#res-cat-example").textContent = "Пример: " + categoryExample;

if(document.querySelector("#card-age")) document.querySelector("#card-age").textContent = age + " лет (" + ageStatus + ")";
if(document.querySelector("#card-projects")) document.querySelector("#card-projects").textContent = totalProjects;
if(document.querySelector("#card-experience")) document.querySelector("#card-experience").textContent = experience + " месяцев";
if(document.querySelector("#card-level-val")) document.querySelector("#card-level-val").textContent = developerLevel;
if(document.querySelector("#card-junior")) document.querySelector("#card-junior").textContent = canBeJunior;
if(document.querySelector("#card-category")) document.querySelector("#card-category").textContent = categoryName;
if(document.querySelector("#card-desc")) document.querySelector("#card-desc").textContent = categoryDesc;
if(document.querySelector("#card-example")) document.querySelector("#card-example").textContent = categoryExample;
if(document.querySelector("#card-access")) document.querySelector("#card-access").textContent = accessStatus;
if(document.querySelector("#card-base-price")) document.querySelector("#card-base-price").textContent = basePrice + " сом";
if(document.querySelector("#card-discount")) document.querySelector("#card-discount").textContent = discountPercent + "% (" + discountAmount + " сом)";
if(document.querySelector("#card-final-price")) document.querySelector("#card-final-price").textContent = finalPrice + " сом";
if(document.querySelector("#card-project-status")) document.querySelector("#card-project-status").textContent = currentProjectStatus;

if(document.querySelector("#stat-finished")) document.querySelector("#stat-finished").textContent = "Завершенные проекты: " + finishedProjects;
if(document.querySelector("#stat-new")) document.querySelector("#stat-new").textContent = "Новые проекты: " + newProjects;
if(document.querySelector("#stat-total")) document.querySelector("#stat-total").textContent = "Всего проектов: " + totalProjects;
if(document.querySelector("#stat-months")) document.querySelector("#stat-months").textContent = "Месяцы обучения: " + studyMonths;

if(document.querySelector("#stat-math")) document.querySelector("#stat-math").textContent = "Среднее за месяц (/): " + projectsPerMonth;
if(document.querySelector("#stat-assign")) document.querySelector("#stat-assign").textContent = "Присваивание: " + counter;
if(document.querySelector("#stat-convert")) document.querySelector("#stat-convert").textContent = "Number('5') + 2 = " + calculationResult;

//
if(document.querySelector("#res-projects-val")) {
    document.querySelector("#res-projects-val").textContent = totalProjects;
}
if(document.querySelector("#res-exp-val")) {
    document.querySelector("#res-exp-val").textContent = experience;
}
if(document.querySelector("#res-age-val")) {
    document.querySelector("#res-age-val").textContent = age;
}
if(document.querySelector("#res-level")) {
    document.querySelector("#res-level").textContent = developerLevel;
}
if(document.querySelector("#res-junior")) {
    document.querySelector("#res-junior").textContent = canBeJunior;
}
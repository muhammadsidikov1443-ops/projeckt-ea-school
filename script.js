/* Адрес API для отправки заявок (замени на свой URL FastAPI или Telegram-бота при подключении) */
const LEAD_API_ENDPOINT = "";

/* Словарь локализации интерфейса (RU / UZ / EN) */
const TRANSLATIONS = {
    ru: {
        topbar_city: "г. Ташкент, Чиланзарский район, проспект Бунёдкор, 42/1",
        topbar_intake: "Зимний набор на учебный год открыт",
        btn_tour: "Записаться на экскурсию",
        btn_apply: "Подать заявку",
        nav_programs: "Программы",
        prog_primary: "Начальная школа",
        prog_middle: "Средняя школа",
        prog_high: "Старшая школа",
        nav_admission: "Поступление",
        adm_tuition: "Стоимость обучения",
        adm_results: "Результаты выпускников",
        adm_faq: "Частые вопросы родителей",
        nav_life: "Школьная жизнь",
        life_leadership: "Руководство",
        life_careers: "Карьера",
        life_support: "Как мы поддерживаем учеников",
        life_blog: "Блог",
        nav_contacts: "Контакты",
        hero_badge: "Новогодний набор открыт",
        hero_desc: "Современная школа в Ташкенте с углублённым изучением математики, английского языка и информатики, иностранными языками и внимательным сопровождением каждого ученика.",
        hero_card_title: "Школа в цифрах",
        prog_kicker: "Образовательные ступени",
        adm_kicker: "Условия обучения",
        life_kicker: "Команда и среда",
        contacts_title: "Контакты и местонахождение"
    },
    uz: {
        topbar_city: "Toshkent shahri, Chilonzor tumani, Bunyodkor shoh ko'chasi, 42/1",
        topbar_intake: "O'quv yili uchun qishki qabul ochiq",
        btn_tour: "Ekskursiyaga yozilish",
        btn_apply: "Ariza topshirish",
        nav_programs: "Dasturlar",
        prog_primary: "Boshlang'ich maktab",
        prog_middle: "O'rta maktab",
        prog_high: "Yuqori maktab",
        nav_admission: "Qabul",
        adm_tuition: "O'qish narxi",
        adm_results: "Bitiruvchilar natijalari",
        adm_faq: "Ota-onalarning ko'p beriladigan savollari",
        nav_life: "Maktab hayoti",
        life_leadership: "Rahbariyat",
        life_careers: "Karyera",
        life_support: "O'quvchilarni qanday qo'llab-quvvatlaymiz",
        life_blog: "Blog",
        nav_contacts: "Kontaktlar",
        hero_badge: "Yangi yil qabuli ochiq",
        hero_desc: "Toshkentdagi matematika, ingliz tili va informatika chuqurlashtirib o'qitiladigan, xorijiy tillar va har bir o'quvchiga e'tiborli yondashuvga ega zamonaviy maktab.",
        hero_card_title: "Maktab raqamlarda",
        prog_kicker: "Ta'lim bosqichlari",
        adm_kicker: "O'qish shartlari",
        life_kicker: "Jamoa va muhit",
        contacts_title: "Kontaktlar va joylashuv"
    },
    en: {
        topbar_city: "Tashkent, Chilanzar District, Bunyodkor Avenue, 42/1",
        topbar_intake: "Winter enrollment is now open",
        btn_tour: "Book a Campus Tour",
        btn_apply: "Apply Now",
        nav_programs: "Programs",
        prog_primary: "Primary School",
        prog_middle: "Middle School",
        prog_high: "High School",
        nav_admission: "Admissions",
        adm_tuition: "Tuition Fees",
        adm_results: "Graduate Outcomes",
        adm_faq: "Parent FAQ",
        nav_life: "School Life",
        life_leadership: "Leadership",
        life_careers: "Careers",
        life_support: "Student Support",
        life_blog: "Blog",
        nav_contacts: "Contacts",
        hero_badge: "New Year Intake Open",
        hero_desc: "A modern school in Tashkent with in-depth math, English, and computer science, foreign languages, and dedicated student support.",
        hero_card_title: "School in Numbers",
        prog_kicker: "Academic Stages",
        adm_kicker: "Enrollment Terms",
        life_kicker: "Team & Community",
        contacts_title: "Contacts & Location"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    initSnowflakes(24);
    initLanguageSwitcher();
    initDesktopDropdowns();
    initMobileMenu();
    initFaqAccordion();
    initModal();
    initLeadForm();
});

/**
 * Создаёт плавный новогодний снег на первом экране
 * @param {number} count
 */
function initSnowflakes(count) {
    const snowLayer = document.getElementById("snow-layer");
    if (!snowLayer) {
        return;
    }

    for (let i = 0; i < count; i += 1) {
        const flake = document.createElement("span");
        flake.className = "snowflake";
        flake.textContent = "*";
        flake.style.left = `${Math.random() * 100}%`;
        flake.style.fontSize = `${Math.floor(Math.random() * 12) + 12}px`;
        flake.style.animationDuration = `${(Math.random() * 6 + 6).toFixed(1)}s`;
        flake.style.animationDelay = `${(Math.random() * 5).toFixed(1)}s`;
        snowLayer.appendChild(flake);
    }
}

/**
 * Переключение языков интерфейса RU / UZ / EN
 */
function initLanguageSwitcher() {
    const buttons = document.querySelectorAll(".lang-btn");
    if (!buttons.length) {
        return;
    }

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const lang = button.getAttribute("data-lang");
            if (!lang || !TRANSLATIONS[lang]) {
                return;
            }

            buttons.forEach((btn) => btn.classList.remove("is-active"));
            button.classList.add("is-active");
            document.documentElement.lang = lang;

            applyTranslations(lang);
        });
    });
}

function applyTranslations(lang) {
    const dictionary = TRANSLATIONS[lang];
    if (!dictionary) {
        return;
    }

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.getAttribute("data-i18n");
        if (key && dictionary[key]) {
            element.textContent = dictionary[key];
        }
    });
}

/**
 * Позволяет открывать выпадающие пункты меню по клику и закрывать при клике вне меню
 */
function initDesktopDropdowns() {
    const navItems = document.querySelectorAll(".nav__item");

    navItems.forEach((item) => {
        const trigger = item.querySelector(".nav__trigger");
        if (!trigger) {
            return;
        }

        trigger.addEventListener("click", (event) => {
            event.stopPropagation();
            const isAlreadyOpen = item.classList.contains("is-open");

            closeAllDropdowns();

            if (!isAlreadyOpen) {
                item.classList.add("is-open");
                trigger.setAttribute("aria-expanded", "true");
            }
        });
    });

    document.addEventListener("click", () => {
        closeAllDropdowns();
    });
}

function closeAllDropdowns() {
    document.querySelectorAll(".nav__item.is-open").forEach((openItem) => {
        openItem.classList.remove("is-open");
        const trigger = openItem.querySelector(".nav__trigger");
        if (trigger) {
            trigger.setAttribute("aria-expanded", "false");
        }
    });
}

/**
 * Управление мобильным меню
 */
function initMobileMenu() {
    const burgerBtn = document.getElementById("burger-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    if (!burgerBtn || !mobileMenu) {
        return;
    }

    burgerBtn.addEventListener("click", () => {
        const isOpen = mobileMenu.classList.toggle("is-open");
        burgerBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("is-open");
            burgerBtn.setAttribute("aria-expanded", "false");
        });
    });
}

/**
 * Аккордеон для блока частых вопросов (FAQ)
 */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {
        const button = item.querySelector(".faq-item__question");
        const answer = item.querySelector(".faq-item__answer");
        const icon = item.querySelector(".faq-item__icon");

        if (!button || !answer) {
            return;
        }

        button.addEventListener("click", () => {
            const isExpanded = button.getAttribute("aria-expanded") === "true";

            faqItems.forEach((otherItem) => {
                const otherBtn = otherItem.querySelector(".faq-item__question");
                const otherAns = otherItem.querySelector(".faq-item__answer");
                const otherIcon = otherItem.querySelector(".faq-item__icon");

                if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
                if (otherAns) otherAns.hidden = true;
                if (otherIcon) otherIcon.textContent = "+";
            });

            if (!isExpanded) {
                button.setAttribute("aria-expanded", "true");
                answer.hidden = false;
                if (icon) icon.textContent = "−";
            }
        });
    });
}

/**
 * Управление модальным окном для подачи заявки и записи на экскурсию
 */
function initModal() {
    const modal = document.getElementById("modal");
    const closeBtn = document.getElementById("modal-close");
    const doneBtn = document.getElementById("modal-done-btn");
    const triggers = document.querySelectorAll("[data-open-modal]");

    if (!modal) {
        return;
    }

    triggers.forEach((btn) => {
        btn.addEventListener("click", () => {
            const mode = btn.getAttribute("data-open-modal") || "apply";
            const program = btn.getAttribute("data-program");
            openModal(mode, program);
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener("click", closeModal);
    }

    if (doneBtn) {
        doneBtn.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modal.hidden) {
            closeModal();
        }
    });
}

/**
 * Открывает модальное окно в нужном режиме ("apply" или "tour")
 * @param {string} mode
 * @param {string | null} program
 */
function openModal(mode, program = null) {
    const modal = document.getElementById("modal");
    const badge = document.getElementById("modal-badge");
    const title = document.getElementById("modal-title");
    const subtitle = document.getElementById("modal-subtitle");
    const tourDateGroup = document.getElementById("tour-date-group");
    const programSelect = document.getElementById("program-select");
    const formWrap = document.getElementById("modal-form-wrap");
    const successWrap = document.getElementById("modal-success");

    if (!modal) {
        return;
    }

    clearFormErrors();
    if (formWrap) {
        formWrap.hidden = false;
    }
    if (successWrap) {
        successWrap.hidden = true;
    }

    if (mode === "tour") {
        if (badge) badge.textContent = "Экскурсия по школе";
        if (title) title.textContent = "Записаться на экскурсию";
        if (subtitle) {
            subtitle.textContent = "Выберите удобную дату и оставьте контакты для согласования визита.";
        }
        if (tourDateGroup) {
            tourDateGroup.hidden = false;
        }
    } else {
        if (badge) badge.textContent = "Заявка";
        if (title) title.textContent = "Подать заявку";
        if (subtitle) {
            subtitle.textContent = "Заполните форму, чтобы подать заявку на обучение или связаться со школой.";
        }
        if (tourDateGroup) {
            tourDateGroup.hidden = true;
        }
    }

    if (program && programSelect) {
        const exists = Array.from(programSelect.options).some((opt) => opt.value === program);
        if (exists) {
            programSelect.value = program;
        }
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
}

function closeModal() {
    const modal = document.getElementById("modal");
    if (!modal) {
        return;
    }

    modal.hidden = true;
    document.body.style.overflow = "";
}

/**
 * Проверка, локальное сохранение и отправка формы
 */
function initLeadForm() {
    const form = document.getElementById("lead-form");
    const formWrap = document.getElementById("modal-form-wrap");
    const successWrap = document.getElementById("modal-success");

    if (!form) {
        return;
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        clearFormErrors();

        const nameInput = document.getElementById("parent-name");
        const phoneInput = document.getElementById("parent-phone");
        const programSelect = document.getElementById("program-select");
        const tourDateInput = document.getElementById("tour-date");
        const tourDateGroup = document.getElementById("tour-date-group");

        const nameValue = nameInput ? nameInput.value.trim() : "";
        const phoneValue = phoneInput ? phoneInput.value.trim() : "";
        const digitsOnly = phoneValue.replace(/\D/g, "");

        let isValid = true;

        if (nameValue.length < 2) {
            setError("name-error", "Введите имя (не менее 2 символов).");
            isValid = false;
        }

        if (digitsOnly.length < 7) {
            setError("phone-error", "Введите корректный номер телефона.");
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        const payload = {
            name: nameValue,
            phone: phoneValue,
            program: programSelect ? programSelect.value : "",
            tourDate: tourDateGroup && !tourDateGroup.hidden && tourDateInput
                ? tourDateInput.value
                : null,
            language: document.documentElement.lang || "ru",
            createdAt: new Date().toISOString()
        };

        saveLeadLocally(payload);
        await sendLeadToServer(payload);

        if (formWrap) {
            formWrap.hidden = true;
        }
        if (successWrap) {
            successWrap.hidden = false;
        }

        form.reset();
    });
}

function saveLeadLocally(payload) {
    try {
        const existing = JSON.parse(localStorage.getItem("ea_school_leads") || "[]");
        existing.push(payload);
        localStorage.setItem("ea_school_leads", JSON.stringify(existing));
    } catch (error) {
        console.warn("Не удалось сохранить заявку в localStorage:", error);
    }
}

async function sendLeadToServer(payload) {
    console.log("Заявка Euroasia School in Tashkent:", payload);

    if (!LEAD_API_ENDPOINT) {
        return;
    }

    try {
        await fetch(LEAD_API_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });
    } catch (error) {
        console.error("Ошибка отправки заявки на сервер:", error);
    }
}

function setError(elementId, message) {
    const el = document.getElementById(elementId);
    if (el) {
        el.textContent = message;
    }
}

function clearFormErrors() {
    setError("name-error", "");
    setError("phone-error", "");
}
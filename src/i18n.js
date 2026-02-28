import i18n from "i18next"
import { initReactI18next } from "react-i18next"

const resources = {
    uz: {
        translation: {
            home: "Bosh sahifa",
            platform: "Platforma",
            articles: "Maqolalar",
            videos: "Videodarslar",
            books: "Bizning kitob",
            resources: "Resurslar",
            drugs: "Dorilar bazasi",
            courses: "O‘quv kurslari",
            contacts: "Aloqa",
            login: "Kirish",
            logout: "Chiqish"
        }
    },
    en: {
        translation: {
            home: "Home",
            platform: "Platform",
            articles: "Articles",
            videos: "Video lessons",
            books: "Our book",
            resources: "Resources",
            drugs: "Drug database",
            courses: "Courses",
            contacts: "Contacts",
            login: "Login",
            logout: "Logout"
        }
    },
    ru: {
        translation: {
            home: "Главная",
            platform: "Платформа",
            articles: "Статьи",
            videos: "Видеоуроки",
            books: "Наша книга",
            resources: "Ресурсы",
            drugs: "База лекарств",
            courses: "Курсы",
            contacts: "Контакты",
            login: "Вход",
            logout: "Выход"
        }
    }
}

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: localStorage.getItem("lang") || "uz",
        fallbackLng: "uz",
        interpolation: { escapeValue: false }
    })

export default i18n

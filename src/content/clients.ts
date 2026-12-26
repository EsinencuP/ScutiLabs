import type { StaticImageData } from "next/image";
import academyLogo from "@/assets/clients/2k-academy.svg";
import drNonaLogo from "@/assets/clients/dr-nona.png";
import type { L10n } from "@/i18n/config";
import type { ProjectStatus } from "./projects";

type ClientText = {
  name: string;
  origin: string;
  about: string;
  /** What was built: the public website and the system behind it. */
  site: string[];
  system: string[];
};

export type Client = {
  slug: string;
  logo: StaticImageData;
  status: ProjectStatus;
  /** Public website; omitted until the client launches it. */
  url?: { href: string; label: string };
  text: L10n<ClientText>;
};

/** Companies that ordered a website together with a CRM. Not portfolio demos: real clients only. */
export const clients: Client[] = [
  {
    slug: "dr-nona",
    logo: drNonaLogo,
    status: "live",
    url: { href: "https://www.drnona.md", label: "drnona.md" },
    text: {
      ru: {
        name: "Dr. Nona",
        origin: "Израиль · Молдова · Румыния",
        about:
          "Израильская компания, которая выпускает косметику и продукты по собственной формуле с компонентами Мёртвого моря. К нам за сотрудничеством обратились её представители из Молдовы и Румынии.",
        site: [
          "Электронный каталог на 50 продуктов",
          "Русская и румынская версии",
          "Подборка товаров и заявка на заказ без онлайн-оплаты",
          "Страницы о компании, формуле и сертификатах",
        ],
        system: [
          "Заявки с сайта и база клиентов",
          "Уведомления менеджерам в Telegram",
          "Продажи, средний чек и заказы по регионам",
          "Прогноз закупок по продажам за 90 дней",
          "Проверка отзывов перед публикацией",
        ],
      },
      ro: {
        name: "Dr. Nona",
        origin: "Israel · Moldova · România",
        about:
          "Companie israeliană care produce cosmetice și produse după o formulă proprie, cu componente din Marea Moartă. Reprezentanții ei din Moldova și România ni s-au adresat pentru o colaborare.",
        site: [
          "Catalog electronic cu 50 de produse",
          "Versiuni în rusă și română",
          "Selecție de produse și cerere de comandă, fără plată online",
          "Pagini despre companie, formulă și certificate",
        ],
        system: [
          "Cererile de pe site și baza de clienți",
          "Notificări pentru manageri în Telegram",
          "Vânzări, valoarea medie a comenzii și comenzi pe regiuni",
          "Prognoza achizițiilor după vânzările din 90 de zile",
          "Verificarea recenziilor înainte de publicare",
        ],
      },
      en: {
        name: "Dr. Nona",
        origin: "Israel · Moldova · Romania",
        about:
          "An Israeli company that makes cosmetics and other products to its own formula with Dead Sea components. Its representatives in Moldova and Romania approached us to work together.",
        site: [
          "Electronic catalogue of 50 products",
          "Russian and Romanian versions",
          "Product selection and order requests, with no online payment",
          "Pages about the company, the formula and certificates",
        ],
        system: [
          "Website requests and a customer database",
          "Telegram notifications for managers",
          "Sales, average order value and orders by region",
          "Purchase forecast based on 90 days of sales",
          "Review moderation before publication",
        ],
      },
    },
  },
  {
    slug: "2k-academy",
    logo: academyLogo,
    status: "development",
    text: {
      ru: {
        name: "2K Академия",
        origin: "Онлайн-образование",
        about:
          "Образовательная платформа: академия подбирает ученику преподавателя, организует занятия и сопровождает обучение. Делаем для неё под ключ публичную страницу и платформу для учителей, учеников и менеджеров.",
        site: ["Публичная страница академии", "Заявки на обучение поступают менеджеру"],
        system: [
          "Учителю: расписание, журнал и проверка домашних заданий",
          "Ученику: уроки, домашние задания и прогресс",
          "Менеджеру: заявки, ученики, расписание и оплаты",
          "У каждой роли свой кабинет и свои права доступа",
        ],
      },
      ro: {
        name: "2K Academy",
        origin: "Educație online",
        about:
          "Platformă educațională: academia îi găsește elevului un profesor, organizează lecțiile și însoțește procesul de învățare. Realizăm la cheie pagina publică și platforma pentru profesori, elevi și manageri.",
        site: ["Pagina publică a academiei", "Cererile de înscriere ajung la manager"],
        system: [
          "Pentru profesor: orar, catalog și verificarea temelor",
          "Pentru elev: lecții, teme și progres",
          "Pentru manager: cereri, elevi, orar și plăți",
          "Fiecare rol are propriul cabinet și propriile drepturi de acces",
        ],
      },
      en: {
        name: "2K Academy",
        origin: "Online education",
        about:
          "An education platform: the academy matches each student with a teacher, organises lessons and supports the learning process. We are building its public page and a platform for teachers, students and managers, end to end.",
        site: ["The academy's public page", "Enrolment requests go to a manager"],
        system: [
          "For teachers: schedule, class journal and homework review",
          "For students: lessons, homework and progress",
          "For managers: requests, students, schedule and payments",
          "Each role has its own workspace and access rights",
        ],
      },
    },
  },
];

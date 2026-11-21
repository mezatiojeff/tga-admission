import { ElementType, Fragment, FormEvent, ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";

// Images actualisées : étudiants africains en Chine & échanges interculturels
const studentsImage =
    "/about.webp";

// Images qui défilent en arrière-plan du hero
const heroSlides = [
    "/hero-shanghai.webp",
    "/hero-depart.webp",
    "/hero-etudiants.webp",
    "/hero-chengdu.webp",
    "/hero-equipe.webp",
];

const studentStories = [
    {
        image:
            "/story1.webp",
        alt: "Étudiants africains et internationaux sur un campus universitaire",
        city: { fr: "Wuhan", en: "Wuhan" },
        label: { fr: "Le grand départ", en: "The great departure" },
    },
    {
        image:
            "/story2.webp",
        alt: "Jeunes étudiants en échange universitaire",
        city: { fr: "XI'AN", en: "XI'AN" },
        label: { fr: "Une nouvelle experience culinaire", en: "A new culinary experience" },
    },
    {
        image:
            "/story3.webp",
        alt: "Groupe d'étudiants soudés pour la réussite",
        city: { fr: "Beijing", en: "Beijing" },
        label: { fr: "Des villes futuristes", en: "Futuristic cities" },
    },
];

const testimonials = [
    {
        quote: {
            fr: "TGA m’a accompagnée du choix de l’université jusqu’à mon arrivée à Jilin. Je ne me suis jamais sentie seule dans les démarches.",
            en: "TGA supported me from university selection until my arrival in Jilin. I never felt alone in the process.",
        },
        name: "Etenoh Wyls",
        university: "Jilin International Studies University",
        program: { fr: "Master en Ingénierie financière", en: "Master in Financial Engineering" },
        image: "/avis-1.webp",
    },
    {
        quote: {
            fr: "Le suivi était très professionnel. Mon conseiller répondait à toutes mes questions et mon visa a été obtenu sans stress.",
            en: "The follow-up was very professional. My advisor answered all my questions and my visa was obtained without stress.",
        },
        name: "Wora Thores ",
        university: "North Sichuan Medical University",
        program: { fr: "Licence en Langue chinoise", en: "Bachelor in Chinese Language" },
        image: "/avis-3.webp",
    },
    {
        quote: {
            fr: "J’ai obtenu une bourse que je ne pensais pas accessible. Merci à toute l’équipe pour la patience et la transparence.",
            en: "I obtained a scholarship I didn't think was accessible. Thanks to the whole team for their patience and transparency.",
        },
        name: "Simbou Cedrina",
        university: "Panzhihua University",
        program: { fr: "Master en Médecine ", en: "Master in Medicine " },
        image: "/avis-2.webp",
    },
];

type IconName =
    | "arrow"
    | "book"
    | "check"
    | "chevron"
    | "clock"
    | "file"
    | "globe"
    | "graduation"
    | "heart"
    | "mail"
    | "menu"
    | "message"
    | "phone"
    | "pin"
    | "plane"
    | "quote"
    | "shield"
    | "sparkles"
    | "user"
    | "x"
    | "whatsapp"
    | "facebook"
    | "tiktok"
    | "gmail";

function Icon({
    name,
    size = 20,
    className = "",
}: {
    name: IconName;
    size?: number;
    className?: string;
}) {
    if (name === "whatsapp") {
        return (
            <svg
                className={className}
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
        );
    }

    if (name === "tiktok") {
        return (
            <svg
                className={className}
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
            </svg>
        );
    }

    if (name === "facebook") {
        return (
            <svg
                className={className}
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
            </svg>
        );
    }

    if (name === "gmail") {
        return (
            <svg
                className={className}
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
            </svg>
        );
    }

    const paths: Record<Exclude<IconName, "whatsapp" | "facebook" | "gmail" | "tiktok">, ReactNode> = {
        arrow: (
            <>
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
            </>
        ),
        book: (
            <>
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
            </>
        ),
        check: <path d="m5 12 4 4L19 6" />,
        chevron: <path d="m9 18 6-6-6-6" />,
        clock: (
            <>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
            </>
        ),
        file: (
            <>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                <path d="M14 2v6h6M8 13h8M8 17h6" />
            </>
        ),
        globe: (
            <>
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
            </>
        ),
        graduation: (
            <>
                <path d="m2 10 10-5 10 5-10 5Z" />
                <path d="M6 12v5c3 2 9 2 12 0v-5M22 10v6" />
            </>
        ),
        heart: (
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8Z" />
        ),
        mail: (
            <>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
            </>
        ),
        menu: (
            <>
                <path d="M4 7h16M4 12h16M4 17h16" />
            </>
        ),
        message: (
            <>
                <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />
                <path d="M8 9h8M8 13h5" />
            </>
        ),
        phone: (
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.4 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
        ),
        pin: (
            <>
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
            </>
        ),
        plane: (
            <>
                <path d="M22 2 9 15" />
                <path d="m22 2-7 20-4-9-9-4Z" />
            </>
        ),
        quote: (
            <>
                <path d="M10 11H5a5 5 0 0 1 5-5v11a3 3 0 0 1-3 3H5" />
                <path d="M22 11h-5a5 5 0 0 1 5-5v11a3 3 0 0 1-3 3h-2" />
            </>
        ),
        shield: (
            <>
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                <path d="m9 12 2 2 4-4" />
            </>
        ),
        sparkles: (
            <>
                <path d="m12 3-1.5 4.5L6 9l4.5 1.5L12 15l1.5-4.5L18 9l-4.5-1.5Z" />
                <path d="m19 15-.7 2.3L16 18l2.3.7L19 21l.7-2.3L22 18l-2.3-.7Z" />
            </>
        ),
        user: (
            <>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 22a8 8 0 0 1 16 0" />
            </>
        ),
        x: (
            <>
                <path d="m6 6 12 12M18 6 6 18" />
            </>
        ),
    };
    return (
        <svg
            className={className}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {paths[name as Exclude<IconName, "whatsapp" | "facebook" | "gmail" | "tiktok">]}
        </svg>
    );
}

const services = [
    {
        icon: "graduation" as const,
        number: "01",
        title: { fr: "Orientation académique", en: "Academic Guidance" },
        text: {
            fr: "Nous identifions le programme et l’université qui correspondent à votre profil, vos ambitions et votre budget, avec des conseils honnêtes.",
            en: "We identify the program and university that match your profile, ambitions and budget, with honest advice.",
        },
    },
    {
        icon: "file" as const,
        number: "02",
        title: { fr: "Dossier d’admission", en: "Admission File" },
        text: {
            fr: "Constitution, traduction et vérification minutieuse de chaque document, jusqu’à l’obtention de votre lettre d’admission.",
            en: "Preparation, translation and careful verification of every document, until your admission letter is secured.",
        },
    },
    {
        icon: "shield" as const,
        number: "03",
        title: { fr: "Visa étudiant", en: "Student Visa" },
        text: {
            fr: "Un accompagnement rigoureux pour préparer votre demande de visa et anticiper chaque exigence administrative.",
            en: "Rigorous support to prepare your visa application and anticipate every administrative requirement.",
        },
    },
    {
        icon: "plane" as const,
        number: "04",
        title: { fr: "Départ & installation", en: "Departure & Settlement" },
        text: {
            fr: "Préparation au voyage, accueil et conseils pratiques pour démarrer votre vie en Chine l’esprit tranquille.",
            en: "Travel preparation, welcome and practical advice to start your life in China with peace of mind.",
        },
    },
];

const languageCourses = [
    {
        badge: "EN",
        title: { fr: "Cours d’anglais", en: "English courses" },
        text: {
            fr: "Pour suivre sereinement l’un des nombreux programmes enseignés entièrement en anglais en Chine.",
            en: "To confidently follow one of the many programs taught entirely in English in China.",
        },
        points: [
            { fr: "Compréhension et expression orale", en: "Listening and speaking" },
            { fr: "Vocabulaire académique et universitaire", en: "Academic and university vocabulary" },
            { fr: "Progression adaptée à votre niveau", en: "Progress adapted to your level" },
        ],
    },
    {
        badge: "中文",
        title: { fr: "Cours de chinois", en: "Chinese courses" },
        text: {
            fr: "Pour vous sentir à l’aise dès votre arrivée, vous intégrer sur le campus et vivre pleinement votre expérience.",
            en: "To feel at ease from the moment you arrive, settle in on campus and make the most of your experience.",
        },
        points: [
            { fr: "Conversation du quotidien", en: "Everyday conversation" },
            { fr: "Prononciation et tons du mandarin", en: "Mandarin pronunciation and tones" },
            { fr: "Découverte des caractères", en: "Introduction to characters" },
        ],
    },
];

const steps = [
    {
        number: "01",
        title: { fr: "Échange découverte", en: "Discovery chat" },
        text: {
            fr: "Un premier entretien gratuit pour comprendre votre profil, vos objectifs et votre budget.",
            en: "A free first conversation to understand your profile, goals and budget.",
        },
    },
    {
        number: "02",
        title: { fr: "Sélection sur mesure", en: "Tailored selection" },
        text: {
            fr: "Nous identifions les universités et les opportunités de bourse qui vous correspondent vraiment.",
            en: "We identify the universities and scholarship opportunities that truly suit you.",
        },
    },
    {
        number: "03",
        title: { fr: "Dossier & admission", en: "File & admission" },
        text: {
            fr: "Votre conseiller prépare, vérifie et suit chaque document avec précision.",
            en: "Your advisor prepares, checks and tracks each document with precision.",
        },
    },
    {
        number: "04",
        title: { fr: "Visa & grand départ", en: "Visa & departure" },
        text: {
            fr: "Nous restons à vos côtés jusqu’à votre arrivée sur le campus.",
            en: "We stay by your side until your arrival on campus.",
        },
    },
];

const faqs = [
    {
        q: {
            fr: "Comment savoir si TGA est une agence fiable ?",
            en: "How can I know TGA is a reliable agency?",
        },
        a: {
            fr: "Nous privilégions la transparence : conditions expliquées avant tout engagement, aucun frais caché et un suivi clair de chaque étape de votre dossier. Votre premier échange est gratuit et sans engagement, pour vous permettre de juger par vous-même.",
            en: "We put transparency first: conditions explained before any commitment, no hidden fees and clear tracking of every step of your file. Your first consultation is free and without obligation, so you can judge for yourself.",
        },
    },
    {
        q: {
            fr: "Puis-je postuler sans parler chinois ?",
            en: "Can I apply without speaking Chinese?",
        },
        a: {
            fr: "Oui. De nombreux programmes sont enseignés entièrement en anglais. Nous vous orientons vers les cursus compatibles avec votre niveau linguistique.",
            en: "Yes. Many programs are taught entirely in English. We guide you toward curricula compatible with your language level.",
        },
    },
    {
        q: {
            fr: "Est-ce que TGA offre des cours d'anglais et de chinois ?",
            en: "Does TGA offer English and Chinese courses?",
        },
        a: {
            fr: "Eh bien oui. Nous proposons des cours d'anglais et de chinois pour vous aider à améliorer vos compétences linguistiques avant de commencer vos études en Chine.",
            en: "Yes. We offer English and Chinese courses to help you improve your language skills before starting your studies in China.",
        },
    },
    {
        q: {
            fr: "Combien de temps dure une procédure ?",
            en: "How long does the procedure take?",
        },
        a: {
            fr: "En moyenne, une procédure complète prend entre 6 et 12 semaines selon l’université, la période et la complexité de votre dossier.",
            en: "On average, a complete procedure takes between 6 and 12 weeks depending on the university, period, and complexity of your file.",
        },
    },
    {
        q: {
            fr: "Est-il possible d’obtenir une bourse ?",
            en: "Is it possible to get a scholarship?",
        },
        a: {
            fr: "Oui, plusieurs bourses partielles ou complètes existent. Nous évaluons votre éligibilité et vous aidons à constituer une candidature compétitive.",
            en: "Yes, several partial or full scholarships exist. We evaluate your eligibility and help you build a competitive application.",
        },
    },
    {
        q: {
            fr: "Est-ce que TGA m’accompagne une fois en Chine ?",
            en: "Does TGA support me once in China?",
        },
        a: {
            fr: "Absolument. Notre accompagnement inclut la préparation au départ et des conseils d’installation pour faciliter vos premiers pas sur place.",
            en: "Absolutely. Our support includes pre-departure preparation and settlement tips to ease your first steps on site.",
        },
    },
];

const countries = [
    "Gabon",
    "Côte d'Ivoire",
    "Niger",
    "Bénin",
    "Togo",
    "Congo",
    "Rwanda",
];

export default function App() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [openFaq, setOpenFaq] = useState(0);
    const [lang, setLang] = useState<"fr" | "en">(() => {
        try {
            const saved = localStorage.getItem("tga-lang");
            if (saved === "fr" || saved === "en") return saved;
        } catch {
            /* stockage indisponible : on garde le français */
        }
        return "fr";
    });
    const [activeSection, setActiveSection] = useState("");
    const [scrolled, setScrolled] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    // Mémorise le choix FR/EN et met à jour la langue de la page.
    useEffect(() => {
        try {
            localStorage.setItem("tga-lang", lang);
        } catch {
            /* ignoré */
        }
        document.documentElement.lang = lang;
    }, [lang]);

    // La barre du haut devient plus opaque dès qu'on quitte le haut de page.
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Ferme le menu mobile avec la touche Échap.
    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenuOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [menuOpen]);

    // Repère la section visible au milieu de l'écran pour surligner le menu.
    useEffect(() => {
        if (typeof IntersectionObserver === "undefined") return;
        const ids = ["accueil", "chiffres", "apropos", "services", "methode", "langues", "pourquoi", "vie", "temoignages", "faq", "contact"];
        const els = ids
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" },
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    // Apparition au scroll : tout élément portant data-reveal="délai_ms"
    // (ou data-reveal="clip:délai_ms" pour un dévoilement en rideau).
    useLayoutEffect(() => {
        const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
        els.forEach((el) => {
            const v = el.dataset.reveal ?? "";
            el.classList.add(v.startsWith("clip") ? "reveal-clip" : "reveal");
            el.style.setProperty("--reveal-delay", `${parseInt(v.replace(/\D/g, ""), 10) || 0}ms`);
        });

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce || typeof IntersectionObserver === "undefined") {
            els.forEach((el) => el.classList.add("is-visible"));
            return;
        }
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        io.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    const t = {
        aproposMenu: { fr: "À propos", en: "About" },
        servicesMenu: { fr: "Nos services", en: "Services" },
        methodeMenu: { fr: "Notre méthode", en: "Method" },
        languesMenu: { fr: "Langues", en: "Languages" },
        langSub: { fr: "Cours de langues", en: "Language courses" },
        langTitle: { fr: "Maîtrisez la langue,", en: "Master the language," },
        langTitleEnd: { fr: "avant même de partir.", en: "before you even leave." },
        langDesc: {
            fr: "Avec TGA Admission, apprenez l’anglais et le chinois pour aborder vos études en Chine avec confiance. Un bon niveau de langue facilite votre admission, votre quotidien sur le campus et votre réussite.",
            en: "With TGA Admission, learn English and Chinese to approach your studies in China with confidence. A good language level makes admission, daily campus life and success easier.",
        },
        langCta: { fr: "Demander des informations", en: "Ask for information" },
        testimonialsMenu: { fr: "Témoignages", en: "Testimonials" },
        faqMenu: { fr: "FAQ", en: "FAQ" },
        contactMenu: { fr: "Nous contacter", en: "Contact" },
        talkProject: { fr: "Parlons de votre projet", en: "Let's talk about your project" },
        badge: {
            fr: "Agence professionnelle",
            en: "Professional agency",
        },
        heroTitle1: {
            fr: "Étudiez en Chine.",
            en: "Study in China.",
        },
        heroTitle2: {
            fr: "En toute confiance.",
            en: "With full confidence.",
        },
        heroDesc: {
            fr: "TGA Group Education vous accompagne de A à Z : choix de l’université, dossier d’admission, bourses, visa et installation. Un conseiller dédié, des étapes claires, aucune mauvaise surprise.",
            en: "TGA Group Education supports you from A to Z: university choice, admission file, scholarships, visa and settlement. A dedicated advisor, clear steps, no unpleasant surprises.",
        },
        startProject: {
            fr: "Parler à un conseiller",
            en: "Talk to an advisor",
        },
        discoverServices: { fr: "Découvrir nos services", en: "Discover our services" },
        customSupport: {
            fr: "Un conseiller dédié",
            en: "A dedicated advisor",
        },
        reply24h: { fr: "Réponse sous 24h", en: "24h response time" },
        noCommitment: {
            fr: "Transparence totale",
            en: "Full transparency",
        },
        destination: { fr: "Votre destination", en: "Your destination" },
        chinaAwaits: { fr: "La Chine vous attend", en: "China awaits you" },
        partnersCount: { fr: "Universités partenaires", en: "Partner universities" },
        stats1: { fr: "Dossiers acceptés", en: "Accepted files" },
        stats2: { fr: "Universités partenaires", en: "Partner universities" },
        stats3: { fr: "Villes disponibles", en: "Available cities" },
        stats4: { fr: "Délai de réponse", en: "Response time" },
        whoAreWe: { fr: "Qui sommes-nous ?", en: "Who are we?" },
        aboutTitle1: { fr: "Plus qu’une agence,", en: "More than an agency," },
        aboutTitle2: { fr: "un partenaire de confiance.", en: "a trusted partner." },
        aboutDesc1: {
            fr: "TGA Group Education accompagne les étudiants africains qui rêvent d’études en Chine. Notre conviction : une ambition internationale ne doit jamais être freinée par la complexité des démarches.",
            en: "TGA Group Education supports African students who dream of studying in China. Our conviction: an international ambition should never be held back by complicated procedures.",
        },
        aboutDesc2: {
            fr: "Chaque projet est traité avec rigueur : une analyse honnête de votre profil, un dossier vérifié point par point et un suivi humain, de votre première question jusqu’à votre arrivée sur le campus.",
            en: "Every project is handled with rigor: an honest review of your profile, a file checked point by point and human support, from your first question until you arrive on campus.",
        },
        feat1Title: { fr: "Expertise terrain", en: "Field expertise" },
        feat1Text: {
            fr: "Des conseils fondés sur une connaissance réelle du système universitaire chinois.",
            en: "Advice based on real knowledge of the Chinese university system.",
        },
        feat2Title: {
            fr: "Un interlocuteur unique",
            en: "A single point of contact",
        },
        feat2Text: {
            fr: "Un conseiller dédié qui connaît votre dossier et répond à vos questions.",
            en: "A dedicated advisor who knows your file and answers your questions.",
        },
        ourSupport: { fr: "Notre accompagnement", en: "Our support" },
        supportTitle1: { fr: "De votre rêve au campus,", en: "From your dream to the campus," },
        supportTitle2: {
            fr: "nous gérons chaque étape.",
            en: "we manage every step.",
        },
        supportDesc: {
            fr: "Une prise en charge complète et transparente : vous gardez l’esprit libre pour préparer votre réussite, nous nous occupons des démarches.",
            en: "Complete and transparent support: you keep a clear mind to prepare for success while we take care of the paperwork.",
        },
        learnMore: { fr: "En savoir plus", en: "Learn more" },
        methodSub: {
            fr: "Une méthode claire et rigoureuse",
            en: "A clear, rigorous method",
        },
        methodTitle: { fr: "Votre projet en", en: "Your project in" },
        methodTitleEnd: { fr: "étapes.", en: "steps." },
        methodDesc: {
            fr: "À chaque étape, vous savez exactement où en est votre dossier et quelle est la prochaine action. Aucune zone d’ombre.",
            en: "At each step, you know exactly where your file stands and what the next action is. No grey areas.",
        },
        whyTga: { fr: "Pourquoi TGA ?", en: "Why TGA?" },
        whyTitle: { fr: "Votre confiance se mérite. Nous la construisons.", en: "Your trust is earned. We build it." },
        trust1Title: { fr: "Transparence totale", en: "Total transparency" },
        trust1Text: {
            fr: "Aucun frais caché, aucune promesse irréaliste. Chaque information vous est expliquée clairement.",
            en: "No hidden fees, no unrealistic promises. Every piece of information is clearly explained to you.",
        },
        trust2Title: {
            fr: "Conseiller dédié",
            en: "Dedicated advisor",
        },
        trust2Text: {
            fr: "Un interlocuteur unique qui connaît votre dossier et reste joignable.",
            en: "A single contact who knows your file and stays reachable.",
        },
        trust3Title: { fr: "Réseau solide", en: "Strong network" },
        trust3Text: {
            fr: "Des relations de confiance avec des universités reconnues.",
            en: "Trusted relationships with recognized universities.",
        },
        trust4Title: { fr: "Présents jusqu’au bout", en: "Present all the way" },
        trust4Text: {
            fr: "Notre mission ne s’arrête pas à votre admission : nous restons à vos côtés jusqu’à votre installation.",
            en: "Our mission doesn’t stop at your admission: we stay by your side until you are settled in.",
        },
        lifeSub: { fr: "La vie qui vous attend", en: "The life awaiting you" },
        lifeTitle1: { fr: "Plus qu’un diplôme,", en: "More than a degree," },
        lifeTitle2: { fr: "une expérience.", en: "an experience." },
        lifeDesc: {
            fr: "Des rencontres, une nouvelle culture et des souvenirs qui dépassent largement les murs de l’université.",
            en: "Encounters, a new culture, and memories that go far beyond university walls.",
        },
        theyDared: {
            fr: "Ils nous ont fait confiance",
            en: "They trusted us",
        },
        dareTitle1: { fr: "Leurs projets sont devenus", en: "Their projects became" },
        dareTitle2: { fr: "réalité.", en: "reality." },
        faqSub: { fr: "Questions fréquentes", en: "Frequently asked questions" },
        faqTitle1: { fr: "Vous avez des", en: "Do you have" },
        faqTitle2: { fr: "questions ?", en: "questions?" },
        faqDesc: {
            fr: "Vous ne trouvez pas votre réponse ? Un conseiller vous répond directement, sans engagement.",
            en: "Can’t find your answer? An advisor will answer you directly, with no obligation.",
        },
        askQuestion: { fr: "Poser une question", en: "Ask a question" },
        readyStep: {
            fr: "Prêt à lancer votre projet en Chine ?",
            en: "Ready to launch your project in China?",
        },
        readyDesc: {
            fr: "Dites-nous où vous en êtes. Un conseiller TGA vous répond sous 24h pour un premier échange gratuit et sans engagement : nous analysons votre profil et vous proposons une feuille de route claire.",
            en: "Tell us where you stand. A TGA advisor replies within 24h for a free, no-obligation first chat: we review your profile and offer you a clear roadmap.",
        },
        emailLabel: { fr: "E-mail", en: "Email" },
        phoneLabel: { fr: "WhatsApp officiel", en: "Official WhatsApp" },
        fullName: { fr: "Nom complet", en: "Full name" },
        fullNamePlace: { fr: "Votre nom", en: "Your name" },
        nationalityLabel: { fr: "Nationalité", en: "Nationality" },
        selectCountry: { fr: "Sélectionnez votre pays", en: "Select your country" },
        projectLabel: { fr: "Votre projet", en: "Your project" },
        projectPlace: {
            fr: "Parlez-nous de votre niveau d’études, de la formation souhaitée...",
            en: "Tell us about your study level, desired training...",
        },
        sendWhatsApp: {
            fr: "Envoyer ma demande sur WhatsApp",
            en: "Send my request on WhatsApp",
        },
        formNote: {
            fr: "En cliquant, WhatsApp s’ouvre avec votre message pré-rempli, envoyé directement à notre équipe. Réponse sous 24h.",
            en: "By clicking, WhatsApp opens with your pre-filled message, sent directly to our team. Reply within 24h.",
        },
        rights: { fr: "Tous droits réservés.", en: "All rights reserved." },
    };

    const submitContact = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const name = data.get("name");
        const nationality = data.get("nationality");
        const message = data.get("message");

        const text = encodeURIComponent(
            lang === "fr"
                ? `Bonjour TGA Group Education,\n\nJe souhaite envoyer ma demande :\n- Nom : ${name}\n- Nationalité : ${nationality}\n- Projet :\n${message}`
                : `Hello TGA Group Education,\n\nI would like to submit my application:\n- Name: ${name}\n- Nationality: ${nationality}\n- Project:\n${message}`
        );
        window.open(`https://wa.me/8619584441772?text=${text}`, "_blank", "noopener,noreferrer");
    };

    return (
        <main className="min-w-0 overflow-hidden bg-[#f8f5ec] text-[#17130a]">
            <header className="site-header fixed inset-x-0 top-0 z-50 px-3 sm:px-5">
                <div
                    className={`header-bar mx-auto max-w-[1240px] overflow-hidden rounded-[1.6rem] border text-white backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ${scrolled || menuOpen
                        ? "border-white/15 bg-[#0a0a0a]/90 shadow-[0_18px_50px_-18px_rgb(0_0_0/0.7)]"
                        : "border-white/15 bg-black/30"
                        }`}
                >
                    <div className="flex h-16 items-center justify-between gap-4 pl-4 pr-2.5 lg:pl-5 lg:pr-3">
                        <a
                            href="#accueil"
                            className="flex items-center gap-3"
                            aria-label="TGA Group Education, accueil"
                        >
                            <img
                                src="/logo.webp"
                                alt="TGA Group Education Logo"
                                width={103}
                                height={48}
                                decoding="async"
                                className="h-10 w-auto sm:h-11"
                            />
                            <span className="hidden border-l border-white/20 pl-3 leading-tight sm:block lg:hidden xl:block">
                                <span className="block text-sm font-bold tracking-wider text-[#f5c542]">GROUP</span>
                                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-white/65">
                                    Education
                                </span>
                            </span>
                        </a>

                        <nav className="hidden items-center gap-1 text-sm font-medium text-white/75 lg:flex">
                            <a
                                className={`nav-link whitespace-nowrap rounded-full px-3 py-2 xl:px-4 ${activeSection === "apropos" ? "is-active" : ""}`}
                                aria-current={activeSection === "apropos" ? "true" : undefined}
                                href="#apropos"
                            >
                                {t.aproposMenu[lang]}
                            </a>
                            <a
                                className={`nav-link whitespace-nowrap rounded-full px-3 py-2 xl:px-4 ${activeSection === "services" ? "is-active" : ""}`}
                                aria-current={activeSection === "services" ? "true" : undefined}
                                href="#services"
                            >
                                {t.servicesMenu[lang]}
                            </a>
                            <a
                                className={`nav-link whitespace-nowrap rounded-full px-3 py-2 xl:px-4 ${activeSection === "methode" ? "is-active" : ""}`}
                                aria-current={activeSection === "methode" ? "true" : undefined}
                                href="#methode"
                            >
                                {t.methodeMenu[lang]}
                            </a>
                            <a
                                className={`nav-link whitespace-nowrap rounded-full px-3 py-2 xl:px-4 ${activeSection === "langues" ? "is-active" : ""}`}
                                aria-current={activeSection === "langues" ? "true" : undefined}
                                href="#langues"
                            >
                                {t.languesMenu[lang]}
                            </a>
                            <a
                                className={`nav-link whitespace-nowrap rounded-full px-3 py-2 xl:px-4 ${activeSection === "temoignages" ? "is-active" : ""}`}
                                aria-current={activeSection === "temoignages" ? "true" : undefined}
                                href="#temoignages"
                            >
                                {t.testimonialsMenu[lang]}
                            </a>
                            <a
                                className={`nav-link whitespace-nowrap rounded-full px-3 py-2 xl:px-4 ${activeSection === "faq" ? "is-active" : ""}`}
                                aria-current={activeSection === "faq" ? "true" : undefined}
                                href="#faq"
                            >
                                {t.faqMenu[lang]}
                            </a>
                        </nav>

                        <div className="hidden items-center gap-3 lg:flex">
                            <div className="flex items-center rounded-full bg-white/10 p-1 text-xs font-bold">
                                <button
                                    onClick={() => setLang("fr")}
                                    aria-pressed={lang === "fr"}
                                    className={`rounded-full px-3 py-1.5 transition ${lang === "fr" ? "bg-[#d4af37] text-[#0a0a0a]" : "text-white/60 hover:text-white"}`}
                                >
                                    FR
                                </button>
                                <button
                                    onClick={() => setLang("en")}
                                    aria-pressed={lang === "en"}
                                    className={`rounded-full px-3 py-1.5 transition ${lang === "en" ? "bg-[#d4af37] text-[#0a0a0a]" : "text-white/60 hover:text-white"}`}
                                >
                                    EN
                                </button>
                            </div>

                            <a
                                href="#contact"
                                className="flex items-center gap-2 whitespace-nowrap rounded-full bg-[#d4af37] px-4 py-2.5 text-sm font-bold text-[#0a0a0a] transition hover:-translate-y-0.5 hover:bg-[#e6c250] xl:px-5"
                            >
                                {t.talkProject[lang]} <Icon name="arrow" size={17} />
                            </a>
                        </div>

                        <div className="flex items-center gap-2 lg:hidden">
                            <div className="flex items-center rounded-full bg-white/10 p-1 text-xs font-bold">
                                <button
                                    onClick={() => setLang("fr")}
                                    aria-pressed={lang === "fr"}
                                    className={`rounded-full px-3 py-2 ${lang === "fr" ? "bg-[#d4af37] text-[#0a0a0a]" : "text-white/60"}`}
                                >
                                    FR
                                </button>
                                <button
                                    onClick={() => setLang("en")}
                                    aria-pressed={lang === "en"}
                                    className={`rounded-full px-3 py-2 ${lang === "en" ? "bg-[#d4af37] text-[#0a0a0a]" : "text-white/60"}`}
                                >
                                    EN
                                </button>
                            </div>
                            <button
                                onClick={() => setMenuOpen(!menuOpen)}
                                className="grid h-11 w-11 place-items-center rounded-full bg-white/10"
                                aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                                aria-expanded={menuOpen}
                            >
                                <Icon name={menuOpen ? "x" : "menu"} />
                            </button>
                        </div>
                    </div>
                    <div
                        className={`mobile-menu-wrap grid lg:hidden ${menuOpen ? "is-open" : ""}`}
                        aria-hidden={!menuOpen}
                    >
                        <nav className="mobile-menu min-h-0">
                            <div className="flex flex-col gap-5 border-t border-white/10 px-5 py-6 text-lg font-semibold">
                                {[
                                    [t.aproposMenu[lang], "#apropos"],
                                    [t.servicesMenu[lang], "#services"],
                                    [t.methodeMenu[lang], "#methode"],
                                    [t.languesMenu[lang], "#langues"],
                                    [t.testimonialsMenu[lang], "#temoignages"],
                                    [t.faqMenu[lang], "#faq"],
                                    [t.contactMenu[lang], "#contact"],
                                ].map(([label, href], i) => (
                                    <a
                                        key={href}
                                        onClick={closeMenu}
                                        href={href}
                                        tabIndex={menuOpen ? 0 : -1}
                                        style={{ transitionDelay: menuOpen ? `${80 + i * 45}ms` : "0ms" }}
                                        className={`transition duration-300 ${menuOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                                            } ${activeSection === href.slice(1) ? "text-[#e6c14a]" : ""}`}
                                    >
                                        {label}
                                    </a>
                                ))}
                            </div>
                        </nav>
                    </div>
                </div>
            </header>

            <section
                id="accueil"
                className="hero-section relative min-h-[100svh] overflow-hidden bg-[#0a0a0a] text-white lg:min-h-[800px]"
            >
                <HeroSlideshow slides={heroSlides} />
                <div className="absolute -left-40 top-40 h-[500px] w-[500px] rounded-full bg-[#d4af37]/10 blur-[100px]" />
                <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-5 py-14 pb-20 sm:py-20 lg:min-h-[720px] lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-16">
                    <div className="relative z-10 pt-10 lg:pt-0">
                        <div data-reveal="0" className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-4 py-2 text-xs font-bold uppercase tracking-[.15em] text-white/90 backdrop-blur-sm">
                            <span className="h-2 w-2 rounded-full bg-[#d4af37]" /> {t.badge[lang]}
                        </div>
                        <RevealTitle
                            as="h1"
                            className="hero-title max-w-3xl text-[clamp(3.2rem,7vw,6.4rem)] font-semibold leading-[.92] tracking-[-.06em]"
                            text={t.heroTitle1[lang]}
                            accent={t.heroTitle2[lang]}
                            delay={150}
                        />
                        <p data-reveal="550" className="mt-8 max-w-xl text-lg leading-8 text-white/85">
                            {t.heroDesc[lang]}
                        </p>
                        <div data-reveal="700" className="mt-9 flex flex-col gap-3 sm:flex-row">
                            <a href="#contact" className="button-primary">
                                {t.startProject[lang]} <Icon name="arrow" size={19} />
                            </a>
                            <a href="#services" className="button-secondary">
                                {t.discoverServices[lang]}
                            </a>
                        </div>
                        <div data-reveal="850" className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-white/80">
                            {[t.customSupport[lang], t.reply24h[lang], t.noCommitment[lang]].map((label) => (
                                <span key={label} className="flex items-center gap-2">
                                    <span className="check-dot">
                                        <Icon name="check" size={13} />
                                    </span>{" "}
                                    {label}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div data-reveal="300" className="hero-visual relative mx-auto w-full max-w-[480px] lg:mx-0 lg:justify-self-end">
                        <div className="hero-logo-card grid place-items-center rounded-[1.75rem] border border-[#d4af37]/30 bg-[#0a0a0a]/55 px-6 py-8 shadow-2xl backdrop-blur-xl sm:px-8 sm:py-10">
                            <img
                                src="/logo-full.webp"
                                alt="TGA Group Education, ensemble pour un avenir meilleur"
                                width={900}
                                height={737}
                                decoding="async"
                                className="h-auto w-full max-w-[400px] drop-shadow-[0_10px_40px_rgb(212_175_55/0.3)]"
                            />
                        </div>
                        <div className="floating-card absolute -top-7 right-4 rounded-2xl bg-white p-3 text-[#17130a] shadow-2xl sm:-right-6 sm:p-4">
                            <div className="flex items-center gap-3">
                                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#d4af37]/15 text-[#8c6508]">
                                    <Icon name="graduation" />
                                </span>
                                <div>
                                    <b className="block text-lg">50+</b>
                                    <span className="text-xs text-slate-500">{t.partnersCount[lang]}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="chiffres" className="border-b border-[#17130a]/10 bg-white">
                <div className="stats-grid mx-auto grid max-w-[1240px] grid-cols-2 px-5 py-8 md:grid-cols-4 lg:px-8">
                    {[
                        ["98%", t.stats1[lang], "shield"],
                        ["50+", t.stats2[lang], "graduation"],
                        ["12", t.stats3[lang], "pin"],
                        ["24h", t.stats4[lang], "clock"],
                    ].map(([value, label, icon], i) => (
                        <div
                            key={label}
                            data-reveal={String(i * 100)}
                            className="stat-item flex items-center justify-center gap-3 px-3 py-4 text-left sm:gap-4 sm:px-4"
                        >
                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#d4af37]/15 text-[#8c6508] ring-1 ring-[#d4af37]/40 sm:h-12 sm:w-12">
                                <Icon name={icon as IconName} size={22} />
                            </span>
                            <div>
                                <strong className="block text-2xl font-bold leading-none tracking-tight text-[#8c6508] sm:text-3xl lg:text-4xl">
                                    <CountUp value={value} delay={i * 100} />
                                </strong>
                                <span className="mt-1 block text-xs font-semibold leading-snug text-[#17130a]/70 sm:text-sm">
                                    {label}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section id="apropos" className="section-space">
                <div className="mx-auto grid max-w-[1240px] items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">
                    <div className="relative">
                        <div data-reveal="clip:0" className="image-reveal aspect-[4/4.4] overflow-hidden rounded-[1.75rem] bg-slate-200">
                            <img
                                src={studentsImage}
                                alt="Étudiants africains réunis devant une université en Chine"
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div data-reveal="600" className="relative ml-auto -mt-16 mr-3 max-w-[245px] rounded-2xl bg-[#d4af37] p-5 text-[#0a0a0a] shadow-xl sm:absolute sm:-bottom-6 sm:-right-7 sm:m-0 sm:p-6">
                            <Icon name="quote" size={28} className="mb-3 opacity-70" />
                            <p className="font-serif text-xl italic leading-snug">
                                {lang === "fr" ? "« Votre réussite est le cœur de notre mission. »" : "« Your success is the core of our mission. »"}
                            </p>
                        </div>
                    </div>
                    <div>
                        <Eyebrow>{t.whoAreWe[lang]}</Eyebrow>
                        <RevealTitle className="section-title" text={t.aboutTitle1[lang]} accent={t.aboutTitle2[lang]} />
                        <p data-reveal="250" className="mt-7 text-lg leading-8 text-[#17130a]/62">
                            {t.aboutDesc1[lang]}
                        </p>
                        <p data-reveal="350" className="mt-4 leading-7 text-[#17130a]/70">
                            {t.aboutDesc2[lang]}
                        </p>
                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {[
                                [t.feat1Title[lang], t.feat1Text[lang]],
                                [t.feat2Title[lang], t.feat2Text[lang]],
                            ].map(([title, text], i) => (
                                <div
                                    key={title}
                                    data-reveal={String(450 + i * 120)}
                                    className="lift-card rounded-2xl border border-[#17130a]/10 bg-white p-5"
                                >
                                    <span className="mb-4 grid h-9 w-9 place-items-center rounded-full bg-[#d4af37]/15 text-[#8c6508]">
                                        <Icon name="check" size={18} />
                                    </span>
                                    <h3 className="font-bold">{title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-[#17130a]/70">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section id="services" className="section-space bg-[#0a0a0a] text-white">
                <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
                    <div className="grid gap-7 lg:grid-cols-[1fr_.8fr] lg:items-end">
                        <div>
                            <Eyebrow light>{t.ourSupport[lang]}</Eyebrow>
                            <RevealTitle className="section-title text-white" text={t.supportTitle1[lang]} accent={t.supportTitle2[lang]} />
                        </div>
                        <p data-reveal="200" className="max-w-xl text-base leading-7 text-white/72 lg:justify-self-end">
                            {t.supportDesc[lang]}
                        </p>
                    </div>
                    <div className="mt-14 grid gap-px overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
                        {services.map((service, i) => (
                            <article
                                key={service.number}
                                data-reveal={String(i * 110)}
                                className="service-card group relative bg-[#141414] p-7 transition duration-300 hover:bg-[#1d1a10] lg:min-h-[340px]"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#d4af37] text-[#0a0a0a]">
                                        <Icon name={service.icon} size={23} />
                                    </span>
                                    <span className="text-sm font-bold text-white/25">{service.number}</span>
                                </div>
                                <h3 className="mt-16 text-xl font-bold">{service.title[lang]}</h3>
                                <p className="mt-4 text-sm leading-7 text-white/72">{service.text[lang]}</p>
                                <a
                                    href="#contact"
                                    className="animated-link -mb-2 mt-4 inline-flex items-center gap-2 py-2 text-sm font-bold text-[#e6c14a]"
                                >
                                    {t.learnMore[lang]} <Icon name="arrow" size={17} />
                                </a>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="methode" className="section-space">
                <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <Eyebrow>{t.methodSub[lang]}</Eyebrow>
                        <RevealTitle className="section-title" text={t.methodTitle[lang]} accent={`4 ${t.methodTitleEnd[lang]}`} />
                        <p data-reveal="200" className="mt-5 text-[#17130a]/70">
                            {t.methodDesc[lang]}
                        </p>
                    </div>
                    <div className="relative mt-16 grid gap-8 md:grid-cols-4">
                        <div className="absolute left-[12%] right-[12%] top-8 hidden border-t border-dashed border-[#b8891f]/45 md:block" />
                        {steps.map((step, index) => (
                            <div key={step.number} data-reveal={String(index * 130)} className="step-card relative text-center">
                                <span className="relative z-10 mx-auto grid h-16 w-16 place-items-center rounded-full border-8 border-[#f8f5ec] bg-[#d4af37] text-sm font-extrabold text-[#0a0a0a] shadow-lg shadow-[#d4af37]/30">
                                    {step.number}
                                </span>
                                <h3 className="mt-6 font-bold">{step.title[lang]}</h3>
                                <p className="mx-auto mt-3 max-w-[240px] text-sm leading-6 text-[#17130a]/70">
                                    {step.text[lang]}
                                </p>
                                {index < 3 && (
                                    <Icon
                                        name="chevron"
                                        className="absolute -right-5 top-6 hidden text-[#b8891f]/50 md:block"
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="langues" className="section-space relative overflow-hidden bg-[#0a0a0a] text-white">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-[#d4af37]/10 blur-3xl"
                />
                <div className="relative mx-auto grid max-w-[1240px] gap-12 px-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16 lg:px-8">
                    <div>
                        <Eyebrow light>{t.langSub[lang]}</Eyebrow>
                        <RevealTitle className="section-title text-white" text={t.langTitle[lang]} accent={t.langTitleEnd[lang]} />
                        <p data-reveal="200" className="mt-6 max-w-xl text-base leading-8 text-white/72">
                            {t.langDesc[lang]}
                        </p>
                        <a data-reveal="300" href="#contact" className="button-primary mt-9">
                            {t.langCta[lang]} <Icon name="arrow" size={18} />
                        </a>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        {languageCourses.map((course, i) => (
                            <article
                                key={course.badge}
                                data-reveal={String(i * 120)}
                                className="lift-card rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 sm:p-8"
                            >
                                <span className="grid h-14 min-w-14 w-fit place-items-center rounded-2xl bg-gradient-to-br from-[#f3d27a] via-[#d4af37] to-[#b8891f] px-3 text-lg font-extrabold text-[#0a0a0a]">
                                    {course.badge}
                                </span>
                                <h3 className="mt-6 text-xl font-bold">{course.title[lang]}</h3>
                                <p className="mt-3 text-sm leading-6 text-white/70">{course.text[lang]}</p>
                                <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                                    {course.points.map((point) => (
                                        <li key={point.en} className="flex items-start gap-3 text-sm leading-6 text-white/80">
                                            <span className="check-dot mt-0.5 shrink-0">
                                                <Icon name="check" size={13} />
                                            </span>
                                            {point[lang]}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="pourquoi" className="bg-gradient-to-br from-[#f3d27a] via-[#d4af37] to-[#b8891f] py-20 text-[#0a0a0a]">
                <div className="mx-auto grid max-w-[1240px] gap-12 px-5 lg:grid-cols-[.7fr_1.3fr] lg:px-8">
                    <div>
                        <Eyebrow ink>{t.whyTga[lang]}</Eyebrow>
                        <RevealTitle className="text-4xl font-semibold leading-tight tracking-[-.04em] md:text-5xl" text={t.whyTitle[lang]} />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {[
                            ["shield", t.trust1Title[lang], t.trust1Text[lang]],
                            ["user", t.trust2Title[lang], t.trust2Text[lang]],
                            ["globe", t.trust3Title[lang], t.trust3Text[lang]],
                            ["heart", t.trust4Title[lang], t.trust4Text[lang]],
                        ].map(([icon, title, text], i) => (
                            <div
                                key={title}
                                data-reveal={String(i * 100)}
                                className="trust-card rounded-2xl border border-black/15 bg-black/10 p-6 backdrop-blur-sm"
                            >
                                <Icon name={icon as IconName} size={25} />
                                <h3 className="mt-5 font-bold">{title}</h3>
                                <p className="mt-2 text-sm leading-6 text-[#0a0a0a]/75">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="vie" className="overflow-hidden bg-[#0a0a0a] py-20 text-white md:py-28">
                <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
                    <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-end">
                        <div>
                            <Eyebrow light>{t.lifeSub[lang]}</Eyebrow>
                            <RevealTitle className="section-title text-white" text={t.lifeTitle1[lang]} accent={t.lifeTitle2[lang]} />
                        </div>
                        <p data-reveal="200" className="max-w-xl leading-7 text-white/72 md:justify-self-end">
                            {t.lifeDesc[lang]}
                        </p>
                    </div>
                    <div className="mt-12 grid gap-4 md:grid-cols-3">
                        {studentStories.map((story, index) => (
                            <article
                                key={story.alt}
                                data-reveal={`clip:${index * 150}`}
                                className="student-story group relative h-[390px] overflow-hidden rounded-[1.5rem] md:h-[520px]"
                            >
                                <img
                                    src={story.image}
                                    alt={story.alt}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-[#0a0a0a]/5 to-transparent" />
                                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 transition duration-500 group-hover:translate-y-0 md:p-7">
                                    <p className="text-xs font-bold uppercase tracking-[.18em] text-[#e6c14a]">
                                        {story.city[lang]}
                                    </p>
                                    <h3 className="mt-2 max-w-[260px] text-2xl font-semibold leading-tight">
                                        {story.label[lang]}
                                    </h3>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="temoignages" className="section-space">
                <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                        <div>
                            <Eyebrow>{t.theyDared[lang]}</Eyebrow>
                            <RevealTitle className="section-title" text={t.dareTitle1[lang]} accent={t.dareTitle2[lang]} />
                        </div>
                        <div className="flex gap-1 text-[#c9a227]" aria-label="5 étoiles">
                            ★★★★★
                        </div>
                    </div>
                    <div className="mt-14 space-y-12 lg:space-y-20">
                        {testimonials.map(({ quote, name, program, image, university }, index) => {
                            const field = program[lang].split(" • ")[0];
                            const photoRight = index % 2 === 1;
                            return (
                                <article
                                    key={name}
                                    data-reveal={String(index * 80)}
                                    className={`grid items-center gap-7 md:gap-12 lg:gap-16 ${photoRight ? "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"}`}
                                >
                                    <div
                                        className={`relative mx-auto w-full max-w-[400px] md:max-w-none ${photoRight ? "md:order-2" : ""}`}
                                    >
                                        <div
                                            aria-hidden="true"
                                            className={`absolute inset-0 rounded-[1.75rem] border-2 border-[#d4af37]/50 ${photoRight ? "-translate-x-3 translate-y-3" : "translate-x-3 translate-y-3"}`}
                                        />
                                        <div className="image-reveal relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-slate-200 shadow-[0_24px_60px_rgba(23,19,10,.18)]">
                                            <img
                                                src={image}
                                                alt={`Portrait de ${name}`}
                                                width={800}
                                                height={1000}
                                                loading="lazy"
                                                decoding="async"
                                                className="h-full w-full object-cover"
                                            />
                                            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent" />
                                            <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/55 px-3.5 py-2 text-xs font-bold text-white backdrop-blur-md">
                                                <Icon name="plane" size={15} className="text-[#f5c542]" />
                                                {lang === "fr" ? "Visa obtenu en septembre 2026" : "Visa granted in September 2026"}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="testimonial-card rounded-[1.75rem] border border-[#17130a]/10 bg-white p-7 shadow-[0_18px_50px_rgba(11,27,59,.06)] sm:p-10">
                                        <div className="flex items-center justify-between gap-4">
                                            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#d4af37]/15 text-[#8c6508] ring-1 ring-[#d4af37]/40">
                                                <Icon name="quote" size={24} />
                                            </span>
                                            <span className="text-lg tracking-widest text-[#c9a227]" aria-label="5 étoiles">
                                                ★★★★★
                                            </span>
                                        </div>
                                        <p className="mt-6 text-xl font-medium leading-9 text-[#17130a] sm:text-2xl sm:leading-10">
                                            « {quote[lang]} »
                                        </p>
                                        <div className="mt-8 flex items-center gap-4 border-t border-[#17130a]/10 pt-6">
                                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#0a0a0a] text-[#f5c542]">
                                                <Icon name="graduation" size={21} />
                                            </span>
                                            <div>
                                                <h3 className="text-base font-bold">{name.replace(/\.$/, "")}</h3>
                                                <p className="mt-0.5 text-sm text-[#17130a]/70">{field}</p>
                                                {university && (
                                                    <p className="mt-0.5 text-sm font-semibold text-[#8c6508]">{university}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section id="faq" className="section-space border-y border-[#17130a]/8 bg-white">
                <div className="mx-auto grid max-w-[1100px] gap-12 px-5 lg:grid-cols-[.65fr_1.35fr] lg:px-8">
                    <div>
                        <Eyebrow>{t.faqSub[lang]}</Eyebrow>
                        <RevealTitle className="section-title" text={t.faqTitle1[lang]} accent={t.faqTitle2[lang]} />
                        <p data-reveal="200" className="mt-5 leading-7 text-[#17130a]/70">
                            {t.faqDesc[lang]}
                        </p>
                        <a
                            href="#contact"
                            className="animated-link mt-7 inline-flex items-center gap-2 font-bold text-[#8c6508]"
                        >
                            {t.askQuestion[lang]} <Icon name="arrow" size={18} />
                        </a>
                    </div>
                    <div data-reveal="250" className="divide-y divide-[#17130a]/10 border-y border-[#17130a]/10">
                        {faqs.map((faqItem, index) => (
                            <div key={index}>
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                                    className="flex w-full items-center justify-between gap-5 py-6 text-left font-bold"
                                    aria-expanded={openFaq === index}
                                    aria-controls={`faq-panel-${index}`}
                                >
                                    {faqItem.q[lang]}
                                    <span
                                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition ${openFaq === index ? "rotate-45 bg-[#d4af37] text-[#0a0a0a]" : "bg-[#17130a]/5"}`}
                                    >
                                        +
                                    </span>
                                </button>
                                <div
                                    id={`faq-panel-${index}`}
                                    aria-hidden={openFaq !== index}
                                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${openFaq === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="max-w-2xl pb-6 pr-12 text-sm leading-7 text-[#17130a]/70">
                                            {faqItem.a[lang]}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="contact" className="bg-[#0a0a0a] py-20 text-white md:py-28">
                <div className="mx-auto grid max-w-[1240px] gap-14 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
                    <div>
                        <Eyebrow light>{t.talkProject[lang]}</Eyebrow>
                        <RevealTitle className="text-4xl font-semibold leading-[1.05] tracking-[-.045em] md:text-6xl" text={t.readyStep[lang]} />
                        <p data-reveal="200" className="mt-6 max-w-md leading-7 text-white/72">
                            {t.readyDesc[lang]}
                        </p>
                        <div data-reveal="350" className="mt-10 space-y-4">
                            <a
                                href="https://mail.google.com/mail/?view=cm&fs=1&to=tgagroupeducation@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4"
                            >
                                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#EA4335]/20 text-[#EA4335]">
                                    <Icon name="gmail" size={20} />
                                </span>
                                <span className="min-w-0">
                                    <small className="block text-white/62">{t.emailLabel[lang]}</small>
                                    <b className="text-sm break-all">tgagroupeducation@gmail.com</b>
                                </span>
                            </a>

                            <div className="flex items-center gap-4 cursor-default">
                                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366]/20 text-[#25D366]">
                                    <Icon name="whatsapp" size={22} />
                                </span>
                                <span>
                                    <small className="block text-white/62">{t.phoneLabel[lang]}</small>
                                    <b className="text-sm">+86 195 8444 1772</b>
                                </span>
                            </div>

                            <a href="https://www.facebook.com/share/1CEpaxMc4y/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4">
                                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#4267B2]/20 text-[#4267B2]">
                                    <Icon name="facebook" size={20} />
                                </span>
                                <span>
                                    <small className="block text-white/62">Facebook</small>
                                    <b className="text-sm">TGA Group Education Official</b>
                                </span>
                            </a>

                            <a href="https://www.tiktok.com/@tga.groupeducation21" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4">
                                <span className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white">
                                    <Icon name="tiktok" size={20} />
                                </span>
                                <span>
                                    <small className="block text-white/62">TikTok</small>
                                    <b className="text-sm">{lang === "fr" ? "Suivez-nous sur TikTok" : "Follow us on TikTok"}</b>
                                </span>
                            </a>
                        </div>
                    </div>
                    <form
                        onSubmit={submitContact}
                        data-reveal="200"
                        className="rounded-[1.5rem] bg-white p-6 text-[#17130a] shadow-2xl sm:p-9"
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <label className="form-label">
                                {t.fullName[lang]}
                                <input required name="name" className="form-input" placeholder={t.fullNamePlace[lang]} />
                            </label>
                            <label className="form-label">
                                {t.nationalityLabel[lang]}
                                <select required name="nationality" className="form-input bg-white">
                                    <option value="">{t.selectCountry[lang]}</option>
                                    {countries.map((c) => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                            </label>
                        </div>
                        <label className="form-label mt-5">
                            {t.projectLabel[lang]}
                            <textarea
                                required
                                name="message"
                                rows={5}
                                className="form-input resize-none"
                                placeholder={t.projectPlace[lang]}
                            />
                        </label>
                        <button type="submit" className="button-primary mt-6 w-full justify-center">
                            {t.sendWhatsApp[lang]} <Icon name="whatsapp" size={19} />
                        </button>
                        <p className="mt-4 text-center text-xs text-[#17130a]/60">
                            {t.formNote[lang]}
                        </p>
                    </form>
                </div>
            </section>

            <footer className="border-t border-white/10 bg-[#0a0a0a] text-white">
                <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-7 px-5 py-8 text-sm text-white/62 md:flex-row md:items-center lg:px-8">
                    <a href="#accueil" className="flex items-center gap-3 text-white">
                        <div className="flex items-center gap-3">
                            <img
                                src="/logo.webp"
                                alt="TGA Group Education Logo"
                                width={103}
                                height={48}
                                loading="lazy"
                                decoding="async"
                                className="h-11 w-auto sm:h-12"
                            />
                            <div className="leading-tight">
                                <span className="block text-base font-extrabold tracking-wider text-[#f5c542]">
                                    GROUP
                                </span>
                                <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-white/65">
                                    Education
                                </span>
                            </div>
                        </div>
                    </a>
                    <p>© {new Date().getFullYear()} TGA Group Education. {t.rights[lang]}</p>
                    <div className="flex flex-wrap gap-5 items-center">
                        <a className="hover:text-white" href="#services">{t.servicesMenu[lang]}</a>
                        <a className="hover:text-white" href="#faq">{t.faqMenu[lang]}</a>
                        <a className="hover:text-white" href="#contact">{t.contactMenu[lang]}</a>
                    </div>
                </div>
            </footer>

            <a
                href="https://wa.me/8619584441772"
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-contact fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-110"
                aria-label="Contact WhatsApp"
            >
                <Icon name="whatsapp" size={28} />
            </a>
        </main>
    );
}

function Eyebrow({
    children,
    light = false,
    ink = false,
}: {
    children: ReactNode;
    light?: boolean; // sur fond noir
    ink?: boolean; // sur le bandeau or
}) {
    const text = ink ? "text-[#0a0a0a]/75" : light ? "text-[#d4af37]" : "text-[#8c6508]";
    const bar = ink ? "bg-[#0a0a0a]/50" : light ? "bg-[#d4af37]/60" : "bg-[#8c6508]";
    return (
        <p className={`mb-5 flex items-center gap-3 text-xs font-extrabold uppercase tracking-[.2em] ${text}`}>
            <span className={`h-px w-8 ${bar}`} />
            {children}
        </p>
    );
}

/**
 * Titre à révélation mot par mot : chaque mot monte depuis un masque,
 * avec un décalage (stagger), au moment où le titre entre dans l'écran.
 */
function RevealTitle({
    text,
    accent,
    as = "h2",
    className = "",
    delay = 0,
}: {
    text: string;
    accent?: string;
    as?: "h1" | "h2" | "h3";
    className?: string;
    delay?: number;
}) {
    const Tag = as as ElementType;
    const [ref, visible] = useInView<HTMLElement>(0.2);

    const renderWords = (value: string, offset: number) =>
        value
            .split(" ")
            .filter(Boolean)
            .map((word, i) => (
                <Fragment key={`${offset}-${i}`}>
                    <span className="reveal-word">
                        <span
                            className="reveal-word-inner"
                            style={{ transitionDelay: `${delay + (offset + i) * 70}ms` }}
                        >
                            {word}
                        </span>
                    </span>{" "}
                </Fragment>
            ));

    const mainCount = text.split(" ").filter(Boolean).length;

    return (
        <Tag
            ref={ref}
            aria-label={accent ? `${text} ${accent}` : text}
            className={`${className} ${visible ? "is-visible" : ""}`}
        >
            <span aria-hidden="true">
                {renderWords(text, 0)}
                {accent && <span className="title-accent">{renderWords(accent, mainCount)}</span>}
            </span>
        </Tag>
    );
}

/** Renvoie [ref, visible] : visible passe à true (une seule fois) quand l'élément entre à l'écran. */
function useInView<T extends HTMLElement>(threshold = 0.2) {
    const ref = useRef<T>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (typeof IntersectionObserver === "undefined") {
            setVisible(true);
            return;
        }
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    io.disconnect();
                }
            },
            { threshold, rootMargin: "0px 0px -8% 0px" },
        );
        io.observe(el);
        return () => io.disconnect();
    }, [threshold]);

    return [ref, visible] as const;
}

/** Compteur animé : "98%" compte de 0 à 98 puis garde le "%". */
function CountUp({
    value,
    delay = 0,
    duration = 1600,
}: {
    value: string;
    delay?: number;
    duration?: number;
}) {
    const match = value.match(/^(\d+)(.*)$/);
    const target = match ? parseInt(match[1], 10) : 0;
    const suffix = match ? match[2] : "";
    const hasNumber = match !== null;
    const [ref, visible] = useInView<HTMLSpanElement>(0.5);
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!visible || !hasNumber) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setCount(target);
            return;
        }
        let raf = 0;
        const start = performance.now() + delay;
        const tick = (now: number) => {
            const p = Math.min(Math.max((now - start) / duration, 0), 1);
            setCount(Math.round(target * (1 - Math.pow(1 - p, 4))));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [visible, hasNumber, target, delay, duration]);

    if (!hasNumber) return <>{value}</>;
    return (
        <span ref={ref} className="tabular-nums">
            {count}
            {suffix}
        </span>
    );
}

/** Fond du hero : les images défilent en fondu avec un lent zoom. */
function HeroSlideshow({ slides, interval = 6500 }: { slides: string[]; interval?: number }) {
    const [index, setIndex] = useState(-1);
    const [reached, setReached] = useState(1);
    const [reduceMotion] = useState(
        () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );

    // La première image apparaît en fondu juste après l'affichage de la page.
    useEffect(() => {
        const id = requestAnimationFrame(() => setIndex(0));
        return () => cancelAnimationFrame(id);
    }, []);

    // Passe à l'image suivante ; un clic sur un point relance le minuteur.
    useEffect(() => {
        if (reduceMotion || index < 0) return;
        const id = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), interval);
        return () => window.clearTimeout(id);
    }, [index, slides.length, interval, reduceMotion]);

    // On ne charge que l'image courante et la suivante.
    useEffect(() => {
        if (index >= 0) setReached((r) => Math.max(r, Math.min(index + 1, slides.length - 1)));
    }, [index, slides.length]);

    return (
        <>
            <div
                className="hero-bg absolute inset-x-0 top-0 h-[88svh] max-h-[820px] overflow-hidden lg:inset-0 lg:h-auto lg:max-h-none"
                aria-hidden="true"
            >
                {slides.map((src, i) =>
                    i <= reached ? (
                        <img
                            key={src}
                            src={src}
                            alt=""
                            decoding="async"
                            className={`hero-slide ${i === index ? "is-active" : ""}`}
                        />
                    ) : null,
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/55 via-[#0a0a0a]/30 to-[#0a0a0a]/40 lg:bg-gradient-to-r lg:from-[#0a0a0a]/85 lg:via-[#0a0a0a]/45 lg:to-[#0a0a0a]/10" />
                <div className="absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-[#0a0a0a] to-transparent lg:block" />
            </div>
            <div className="absolute inset-x-0 bottom-3 z-10">
                <div className="mx-auto flex max-w-[1240px] px-5 lg:px-8">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            type="button"
                            aria-label={`Image ${i + 1}`}
                            aria-current={i === index}
                            onClick={() => setIndex(i)}
                            className="py-3 pr-2"
                        >
                            <span className="block h-[3px] w-9 overflow-hidden rounded-full bg-white/25">
                                <span
                                    className={`hero-dot-fill ${i === index && !reduceMotion ? "is-active" : ""} ${i === index && reduceMotion ? "w-full" : ""}`}
                                    style={{ animationDuration: `${interval}ms` }}
                                />
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
}
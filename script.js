function sendEmail() {
    window.location.href = "mailto:amilakothalawala@gmail.com";
}

const translations = {
    // ENGLISH
    "en": {
        "nav_services": "Services", "nav_workflow": "Workflow", "nav_portfolio": "Portfolio", "nav_pricing": "Pricing", "nav_hire": "Hire Me",
        "hero_title": "Building Scalable Cloud & <br> <span style='color: #22d3ee;'>Private AI Solutions</span>",
        "hero_role": "Cloud Architect | Mail Server Specialist",
        "hero_desc": "I provide end-to-end digital solutions. From building Dockerized Mail Infrastructure to executing Digital Marketing Strategies.",
        "btn_talk": "Let's Talk",
        
        "sec_whatido": "What I Do", "sec_solutions": "End-to-End Digital Solutions",
        "srv_cloud_title": "Cloud Virtualization", "srv_cloud_desc": "Designing High-Availability clusters with Proxmox VE.",
        "srv_mail_title": "Enterprise Mail Server", "srv_mail_desc": "Deploying secure, Dockerized Mail (Mailcow) & Carbonio solutions.",
        "srv_mon_title": "Centralized Monitoring", "srv_mon_desc": "Setting up Grafana & Zabbix dashboards. 24/7 Proactive monitoring.",
        "srv_ai_title": "Private AI & Automation", "srv_ai_desc": "Deploying Self-Hosted AI (Ollama) and building automated workflows.",
        "srv_mkt_title": "Business Digitalization", "srv_mkt_desc": "Taking businesses online. SEO & Marketing Strategies.",
        "srv_sec_title": "Security & Auditing", "srv_sec_desc": "Hardening Linux servers, configuring Firewalls (pfSense).",

        "wf_title": "How We Will Work Together",
        "wf_step1_title": "Discovery", "wf_step1_desc": "Audit infrastructure & analyze bottlenecks.",
        "wf_step2_title": "Strategy", "wf_step2_desc": "Design scalable architecture tailored to budget.",
        "wf_step3_title": "Deployment", "wf_step3_desc": "Implement solution, migrate data, and launch.",
        "wf_step4_title": "Optimization", "wf_step4_desc": "Ongoing tuning and scaling for future growth.",

        "proj_title": "Featured Projects",
        "proj_1_title": "🚀 Proxmox Sizer", "proj_1_desc": "Web tool for SysAdmins to calculate hardware requirements.",
        "proj_2_title": "💰 Kasi App", "proj_2_desc": "Self-hosted expense tracker built with Go & SQLite.",
        "proj_3_title": "📧 Mail & Monitoring", "proj_3_desc": "Dockerized Mailcow with unified Grafana Dashboard.",

        "price_sub": "Investment", "price_title": "Pricing & Rates",
        "rate_hour_title": "Hourly Consultation", "rate_hour_desc": "Quick fixes, Audits & Troubleshooting.",
        "rate_proj_title": "Project Based", "rate_proj_desc": "Migrations, Setups & Transformations.",
        "rate_custom": "Custom",
        "btn_book": "Book Now", "btn_quote": "Get a Quote",

        "faq_sub": "Common Questions", "faq_title": "Frequently Asked Questions",
        "faq_q1": "Do you provide 24/7 Support?", "faq_a1": "Standard hours are European Time (EET). Emergency support available.",
        "faq_q2": "How do payments work?", "faq_a2": "50% deposit required. I accept Bank Transfer, PayPal, and Crypto (USDT).",

        "footer_text": "Ready to transform your business?", "btn_contact": "Contact Me"
    },

    // LITHUANIAN
    "lt": {
        "nav_services": "Paslaugos", "nav_workflow": "Eiga", "nav_portfolio": "Darbai", "nav_pricing": "Kainos", "nav_hire": "Samdyti",
        "hero_title": "Kuriame Keičiamo Dydžio <br> <span style='color: #22d3ee;'>Debesų ir AI Sprendimus</span>",
        "hero_role": "Debesų Architektas | Pašto Serverių Specialistas",
        "hero_desc": "Teikiu kompleksinius skaitmeninius sprendimus. Nuo Dockerizuotų Pašto Serverių iki Skaitmeninės Rinkodaros.",
        "btn_talk": "Susisiekime",
        
        "sec_whatido": "Ką Aš Darau", "sec_solutions": "Skaitmeniniai Sprendimai",
        "srv_cloud_title": "Debesų Virtualizacija", "srv_cloud_desc": "Didelio prieinamumo klasterių kūrimas su Proxmox VE.",
        "srv_mail_title": "Verslo Pašto Serveriai", "srv_mail_desc": "Saugūs Dockerizuoti Pašto Serveriai (Mailcow) ir Carbonio.",
        "srv_mon_title": "Centralizuota Stebėsena", "srv_mon_desc": "Grafana ir Zabbix diegimas serverių stebėjimui 24/7.",
        "srv_ai_title": "Privatus AI", "srv_ai_desc": "Privačių AI diegimas ir automatizavimas.",
        "srv_mkt_title": "Verslo Skaitmenizacija", "srv_mkt_desc": "Verslo perkėlimas į internetą. SEO ir Rinkodara.",
        "srv_sec_title": "Saugumas", "srv_sec_desc": "Linux serverių stiprinimas, ugniasienės (pfSense).",

        "wf_title": "Kaip Mes Dirbsime",
        "wf_step1_title": "Auditas", "wf_step1_desc": "Infrastruktūros analizė ir problemų nustatymas.",
        "wf_step2_title": "Strategija", "wf_step2_desc": "Keičiamo dydžio architektūros projektavimas.",
        "wf_step3_title": "Diegimas", "wf_step3_desc": "Sprendimų diegimas ir duomenų migracija.",
        "wf_step4_title": "Optimizavimas", "wf_step4_desc": "Nuolatinis tobulinimas ir plėtra.",

        "proj_title": "Projektai",
        "proj_1_title": "🚀 Proxmox Sizer", "proj_1_desc": "Įrankis aparatinės įrangos resursų skaičiavimui.",
        "proj_2_title": "💰 Kasi App", "proj_2_desc": "Privatus biudžeto valdymas su Go ir SQLite.",
        "proj_3_title": "📧 Mail & Monitoring", "proj_3_desc": "Docker Mailcow su Grafana stebėsena.",

        "price_sub": "Investicija", "price_title": "Kainos",
        "rate_hour_title": "Valandinė Konsultacija", "rate_hour_desc": "Greiti taisymai, auditas ir trikčių šalinimas.",
        "rate_proj_title": "Projektas", "rate_proj_desc": "Migracija, diegimas ir transformacija.",
        "rate_custom": "Sutartinė",
        "btn_book": "Užsakyti", "btn_quote": "Gauti Pasiūlymą",

        "faq_sub": "DUK", "faq_title": "Dažniausi Klausimai",
        "faq_q1": "Ar teikiate 24/7 pagalbą?", "faq_a1": "Standartinės valandos (EET). Skubiais atvejais padedame.",
        "faq_q2": "Kaip vyksta mokėjimai?", "faq_a2": "50% avansas. Bankas, PayPal ir Kripto (USDT).",

        "footer_text": "Pasiruošę transformuoti verslą?", "btn_contact": "Susisiekti"
    },

    // GERMAN
    "de": {
        "nav_services": "Leistungen", "nav_workflow": "Ablauf", "nav_portfolio": "Portfolio", "nav_pricing": "Preise", "nav_hire": "Kontakt",
        "hero_title": "Skalierbare Cloud & <br> <span style='color: #22d3ee;'>Private AI-Lösungen</span>",
        "hero_role": "Cloud Architect | Mail-Server Spezialist",
        "hero_desc": "Ich biete digitale End-to-End-Lösungen. Vom Aufbau Dockerisierter Mail-Infrastruktur bis zu Digital Marketing Strategien.",
        "btn_talk": "Kontaktieren",

        "sec_whatido": "Leistungen", "sec_solutions": "Digitale Lösungen",
        "srv_cloud_title": "Cloud Virtualisierung", "srv_cloud_desc": "Design von HA-Clustern mit Proxmox VE.",
        "srv_mail_title": "Mail Server", "srv_mail_desc": "Sichere Docker Mail-Server (Mailcow).",
        "srv_mon_title": "Monitoring", "srv_mon_desc": "Grafana & Zabbix Dashboards. 24/7 Überwachung.",
        "srv_ai_title": "Private AI", "srv_ai_desc": "Self-Hosted AI (Ollama) Deployment.",
        "srv_mkt_title": "Digitalisierung", "srv_mkt_desc": "Webhosting und SEO Strategien.",
        "srv_sec_title": "Sicherheit", "srv_sec_desc": "Linux-Server Härtung und Firewalls.",

        "wf_title": "Unser Arbeitsablauf",
        "wf_step1_title": "Analyse", "wf_step1_desc": "Infrastruktur-Audit.",
        "wf_step2_title": "Strategie", "wf_step2_desc": "Architektur-Design.",
        "wf_step3_title": "Deployment", "wf_step3_desc": "Implementierung und Migration.",
        "wf_step4_title": "Optimierung", "wf_step4_desc": "Skalierung für Wachstum.",

        "proj_title": "Projekte",
        "proj_1_title": "🚀 Proxmox Sizer", "proj_1_desc": "Tool zur Hardware-Berechnung.",
        "proj_2_title": "💰 Kasi App", "proj_2_desc": "Self-hosted Expense Tracker.",
        "proj_3_title": "📧 Mail & Monitoring", "proj_3_desc": "Docker Mailcow mit Grafana.",

        "price_sub": "Preise", "price_title": "Konditionen",
        "rate_hour_title": "Stundensatz", "rate_hour_desc": "Audits & Troubleshooting.",
        "rate_proj_title": "Projektbasis", "rate_proj_desc": "Migrationen & Setups.",
        "rate_custom": "Individuell",
        "btn_book": "Buchen", "btn_quote": "Angebot",

        "faq_sub": "FAQ", "faq_title": "Häufige Fragen",
        "faq_q1": "24/7 Support?", "faq_a1": "Standardzeiten (EET). Notfall-Support verfügbar.",
        "faq_q2": "Zahlungsmethoden?", "faq_a2": "50% Anzahlung. Bank, PayPal, Krypto (USDT).",

        "footer_text": "Bereit für den Start?", "btn_contact": "Kontakt"
    },

    // FRENCH
    "fr": {
        "nav_services": "Services", "nav_workflow": "Processus", "nav_portfolio": "Portfolio", "nav_pricing": "Tarifs", "nav_hire": "Contact",
        "hero_title": "Solutions Cloud & <br> <span style='color: #22d3ee;'>IA Privée Évolutives</span>",
        "hero_role": "Architecte Cloud | Spécialiste Mail",
        "hero_desc": "Solutions numériques complètes. De l'infrastructure Dockerisée au Marketing Digital.",
        "btn_talk": "Discutons",

        "sec_whatido": "Expertise", "sec_solutions": "Solutions Numériques",
        "srv_cloud_title": "Virtualisation Cloud", "srv_cloud_desc": "Clusters HA avec Proxmox VE.",
        "srv_mail_title": "Serveur Mail", "srv_mail_desc": "Serveurs Mail Dockerisés (Mailcow) sécurisés.",
        "srv_mon_title": "Monitoring", "srv_mon_desc": "Tableaux de bord Grafana & Zabbix.",
        "srv_ai_title": "IA Privée", "srv_ai_desc": "Déploiement d'IA auto-hébergée (Ollama).",
        "srv_mkt_title": "Digitalisation", "srv_mkt_desc": "Hébergement Web et SEO.",
        "srv_sec_title": "Sécurité", "srv_sec_desc": "Sécurisation Linux et Pare-feu.",

        "wf_title": "Notre Processus",
        "wf_step1_title": "Audit", "wf_step1_desc": "Analyse de l'infrastructure.",
        "wf_step2_title": "Stratégie", "wf_step2_desc": "Architecture sur mesure.",
        "wf_step3_title": "Déploiement", "wf_step3_desc": "Mise en œuvre et migration.",
        "wf_step4_title": "Optimisation", "wf_step4_desc": "Mise à l'échelle.",

        "proj_title": "Projets",
        "proj_1_title": "🚀 Proxmox Sizer", "proj_1_desc": "Outil de calcul matériel.",
        "proj_2_title": "💰 Kasi App", "proj_2_desc": "Gestionnaire de budget auto-hébergé.",
        "proj_3_title": "📧 Mail & Monitoring", "proj_3_desc": "Mailcow Dockerisé avec Grafana.",

        "price_sub": "Tarifs", "price_title": "Nos Offres",
        "rate_hour_title": "Consultation Horaire", "rate_hour_desc": "Audits & Dépannage.",
        "rate_proj_title": "Par Projet", "rate_proj_desc": "Migrations & Installations.",
        "rate_custom": "Sur Devis",
        "btn_book": "Réserver", "btn_quote": "Devis Gratuit",

        "faq_sub": "FAQ", "faq_title": "Questions Fréquentes",
        "faq_q1": "Support 24/7 ?", "faq_a1": "Heures standard (EET). Support d'urgence disponible.",
        "faq_q2": "Paiements ?", "faq_a2": "Acompte de 50%. Virement, PayPal, Crypto (USDT).",

        "footer_text": "Prêt à transformer votre entreprise ?", "btn_contact": "Contactez-moi"
    }
};

function changeLang(lang) {
    const elements = document.querySelectorAll('[data-lang]');
    elements.forEach(element => {
        const key = element.getAttribute('data-lang');
        if (translations[lang] && translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    const btns = document.querySelectorAll('.lang-btn');
    if(lang === 'en') btns[0].classList.add('active');
    if(lang === 'lt') btns[1].classList.add('active');
    if(lang === 'de') btns[2].classList.add('active');
    if(lang === 'fr') btns[3].classList.add('active');
    localStorage.setItem('selectedLang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('selectedLang') || 'en';
    changeLang(savedLang);
});

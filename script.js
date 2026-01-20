function sendEmail() {
    window.location.href = "mailto:amilakothalawala@gmail.com";
}

const translations = {
    // --- ENGLISH ---
    "en": {
        "nav_services": "Services", "nav_workflow": "Workflow", "nav_skills": "Skills", "nav_portfolio": "Portfolio", "nav_pricing": "Pricing", "nav_hire": "Hire Me", "nav_support": "Support",
        
        "hero_title": "Building Secure, Scalable <br> <span style='color: #22d3ee;'>Hybrid Cloud Infrastructure</span>",
        "hero_role": "Senior Infrastructure Architect | DevSecOps Specialist | Linux Engineer",
        "hero_desc": "I bridge the gap between On-Premise hardware and Cloud. Specializing in <strong>High-Availability Proxmox Clusters</strong>, <strong>Dockerized Microservices</strong>, and <strong>Security-First Architecture</strong>.",
        "btn_talk": "Let's Talk", "btn_ticket": "Submit Ticket",

        "sec_whatido": "What I Do", "sec_solutions": "Infrastructure & DevOps Solutions",
        "srv_cloud_title": "Hybrid Cloud & Migration", "srv_cloud_desc": "Designing High-Availability clusters with Proxmox VE. Migrating legacy servers to modern Cloud (AWS/GCP).",
        "srv_mail_title": "Communication Infrastructure", "srv_mail_desc": "Deploying secure, Dockerized Mail (Mailcow/Mailu) & Carbonio solutions. Ensuring high deliverability.",
        "srv_mon_title": "Centralized Monitoring", "srv_mon_desc": "Setting up Grafana, Prometheus & Zabbix dashboards. 24/7 Proactive monitoring to detect CPU/RAM spikes.",
        "srv_ai_title": "On-Premise AI Infrastructure", "srv_ai_desc": "Deploying Self-Hosted AI (Ollama) on local hardware and building automated workflows using n8n & Flowise.",
        "srv_devops_title": "DevOps & Automation", "srv_devops_desc": "Implementing CI/CD pipelines, Infrastructure as Code (Terraform), and container orchestration with Docker & Kubernetes.",
        "srv_sec_title": "Security & Auditing", "srv_sec_desc": "Hardening Linux servers, configuring Firewalls (pfSense), and conducting vulnerability audits to meet ISO 27001 standards.",

        "wf_title": "Engineering Process",
        "wf_step1_title": "Audit & Discovery", "wf_step1_desc": "I audit your current infrastructure, analyze logs/metrics, and identify bottlenecks.",
        "wf_step2_title": "Architecture Design", "wf_step2_desc": "I design a scalable, secure Cloud Architecture tailored to your specific budget.",
        "wf_step3_title": "Implementation", "wf_step3_desc": "I implement the solution using IaC (Terraform), setup monitoring, and launch live.",
        "wf_step4_title": "Hardening & Scaling", "wf_step4_desc": "Ongoing security hardening, performance tuning, and load balancing.",

        "skill_title": "Technical Expertise",
        "sk_cloud": "Private Cloud", "sk_multi": "Multi-Cloud", "sk_devops": "DevOps & Automation", "sk_sec": "Security",

        "proj_title": "Featured Projects",
        "proj_1_title": "🚀 Proxmox Resource Sizer", "proj_1_desc": "A specialized capacity planning tool aimed at Virtualization Architects to calculate resource requirements for Enterprise Private Clouds.",
        "proj_2_title": "💰 Kasi App", "proj_2_desc": "A Cloud-Native microservice application built with Go (Golang) and Docker, demonstrating secure container orchestration.",
        "proj_3_title": "📧 Mail & Monitoring Stack", "proj_3_desc": "Deployed a High-Availability Dockerized Mailcow cluster with unified Grafana Dashboard for Infrastructure Reliability.",
        "proj_4_title": "🤖 AI Automation Workflows", "proj_4_desc": "Built private, self-hosted AI workflows using n8n, Flowise, and Ollama to automate secure internal operations.",

        "price_sub": "Investment", "price_title": "Pricing & Rates",
        "rate_hour_title": "Hourly Consultation", "rate_hour_desc": "Quick fixes, Audits & Troubleshooting.",
        "rate_proj_title": "Project Based", "rate_proj_desc": "Migrations, Setups & Transformations.",
        "rate_custom": "Custom",
        "btn_book": "Book Now", "btn_quote": "Get a Quote",

        "faq_sub": "Common Questions", "faq_title": "Frequently Asked Questions",
        "faq_q1": "Do you provide 24/7 Support?", "faq_a1": "My standard working hours are based on European Time (EET). However, for critical production issues, I offer emergency support.",
        "faq_q2": "Is my confidential data safe?", "faq_a2": "Absolutely. As an Information Security MSc holder, I use encrypted connections (VPN), strict access controls, and I am happy to sign an NDA.",
        "faq_q3": "How do payments work?", "faq_a3": "For Project-based work, a 50% deposit is required. I accept Bank Transfer, PayPal, and Crypto (USDT).",
        "faq_q4": "Can I hire you for Maintenance?", "faq_a4": "Yes! I offer monthly retainer packages to keep your infrastructure secure, updated, and running smoothly.",

        "footer_text": "Ready to secure your infrastructure?", "btn_contact": "Contact Me"
    },

    // --- LITHUANIAN ---
    "lt": {
        "nav_services": "Paslaugos", "nav_workflow": "Eiga", "nav_skills": "Įgūdžiai", "nav_portfolio": "Projektai", "nav_pricing": "Kainos", "nav_hire": "Samdyti", "nav_support": "Pagalba",
        
        "hero_title": "Kuriame Saugią, Keičiamo Dydžio <br> <span style='color: #22d3ee;'>Hibridinę Debesų Infrastruktūrą</span>",
        "hero_role": "Infrastruktūros Architektas | DevSecOps Specialistas | Linux Inžinierius",
        "hero_desc": "Sujungiu vietinę (On-Premise) įrangą su debesija. Specializuojuosi <strong>Proxmox Klasteriuose</strong>, <strong>Dockerizuotose Mikro-paslaugose</strong> ir <strong>Saugumo Architektūroje</strong>.",
        "btn_talk": "Susisiekime", "btn_ticket": "Pateikti Užklausą",

        "sec_whatido": "Ką Aš Darau", "sec_solutions": "Infrastruktūros ir DevOps Sprendimai",
        "srv_cloud_title": "Hibridinis Debesis ir Migracija", "srv_cloud_desc": "Didelio prieinamumo Proxmox klasterių kūrimas. Migracija į modernų debesį (AWS/GCP).",
        "srv_mail_title": "Komunikacijos Infrastruktūra", "srv_mail_desc": "Saugūs Dockerizuoti Pašto Serveriai (Mailcow/Mailu). Aukštas pristatomumas.",
        "srv_mon_title": "Centralizuota Stebėsena", "srv_mon_desc": "Grafana ir Zabbix stebėsena. 24/7 apkrovų stebėjimas ir problemų prevencija.",
        "srv_ai_title": "Vietinė AI Infrastruktūra", "srv_ai_desc": "Privačių AI (Ollama) diegimas vietinėje įrangoje ir automatizavimas su n8n.",
        "srv_devops_title": "DevOps ir Automatizavimas", "srv_devops_desc": "CI/CD procesai, Infrastruktūra kaip kodas (Terraform) ir Docker/Kubernetes orkestravimas.",
        "srv_sec_title": "Saugumas ir Auditas", "srv_sec_desc": "Linux serverių stiprinimas, ugniasienių (pfSense) konfigūravimas ir ISO 27001 auditas.",

        "wf_title": "Inžinerinis Procesas",
        "wf_step1_title": "Auditas", "wf_step1_desc": "Dabartinės infrastruktūros analizė ir problemų nustatymas.",
        "wf_step2_title": "Architektūra", "wf_step2_desc": "Saugaus ir keičiamo dydžio debesų sprendimo projektavimas.",
        "wf_step3_title": "Diegimas", "wf_step3_desc": "Sprendimų diegimas naudojant Terraform, stebėsenos nustatymas ir paleidimas.",
        "wf_step4_title": "Stiprinimas ir Plėtra", "wf_step4_desc": "Nuolatinis saugumo stiprinimas, optimizavimas ir apkrovos paskirstymas.",

        "skill_title": "Techninė Ekspertizė",
        "sk_cloud": "Privatus Debesis", "sk_multi": "Multi-Cloud", "sk_devops": "DevOps ir Automatizavimas", "sk_sec": "Saugumas",

        "proj_title": "Pabrėžti Projektai",
        "proj_1_title": "🚀 Proxmox Sizer", "proj_1_desc": "Įrankis architektams, skirtas skaičiuoti privačių debesų resursų poreikius.",
        "proj_2_title": "💰 Kasi App", "proj_2_desc": "Cloud-Native mikro-paslauga su Go ir Docker, demonstruojanti saugų orkestravimą.",
        "proj_3_title": "📧 Mail & Monitoring Stack", "proj_3_desc": "Didelio prieinamumo Docker Mailcow klasteris su infrastruktūros stebėsena.",
        "proj_4_title": "🤖 AI Automation Workflows", "proj_4_desc": "Privatūs AI darbo procesai su n8n ir Ollama saugioms vidaus operacijoms.",

        "price_sub": "Investicija", "price_title": "Kainos",
        "rate_hour_title": "Valandinė Konsultacija", "rate_hour_desc": "Greiti taisymai, auditas ir trikčių šalinimas.",
        "rate_proj_title": "Projektas", "rate_proj_desc": "Migracija, diegimas ir transformacija.",
        "rate_custom": "Sutartinė",
        "btn_book": "Užsakyti", "btn_quote": "Gauti Pasiūlymą",

        "faq_sub": "DUK", "faq_title": "Dažniausi Klausimai",
        "faq_q1": "Ar teikiate 24/7 pagalbą?", "faq_a1": "Standartinės valandos (EET). Skubiais atvejais teikiu avarinę pagalbą.",
        "faq_q2": "Ar mano duomenys saugūs?", "faq_a2": "Taip. Naudoju VPN, griežtą prieigos kontrolę ir pasirašau NDA.",
        "faq_q3": "Kaip vyksta mokėjimai?", "faq_a3": "50% avansas. Bankas, PayPal ir Kripto (USDT).",
        "faq_q4": "Ar teikiate priežiūros paslaugas?", "faq_a4": "Taip! Siūlau mėnesinius planus infrastruktūros palaikymui ir atnaujinimui.",

        "footer_text": "Pasiruošę apsaugoti savo infrastruktūrą?", "btn_contact": "Susisiekti"
    },

    // --- GERMAN ---
    "de": {
        "nav_services": "Dienstleistungen", "nav_workflow": "Ablauf", "nav_skills": "Skills", "nav_portfolio": "Portfolio", "nav_pricing": "Preise", "nav_hire": "Kontakt", "nav_support": "Support",
        
        "hero_title": "Sichere, Skalierbare <br> <span style='color: #22d3ee;'>Hybrid Cloud Infrastruktur</span>",
        "hero_role": "Senior Infrastructure Architect | DevSecOps Specialist | Linux Engineer",
        "hero_desc": "Ich verbinde On-Premise Hardware mit der Cloud. Spezialisiert auf <strong>HA Proxmox Cluster</strong>, <strong>Docker Microservices</strong> und <strong>Security-First Architektur</strong>.",
        "btn_talk": "Kontaktieren", "btn_ticket": "Ticket Senden",

        "sec_whatido": "Expertise", "sec_solutions": "Infrastruktur & DevOps Lösungen",
        "srv_cloud_title": "Hybrid Cloud & Migration", "srv_cloud_desc": "Design von HA-Clustern mit Proxmox VE. Migration auf AWS/GCP zur Kostensenkung.",
        "srv_mail_title": "Kommunikations-Infrastruktur", "srv_mail_desc": "Sichere Docker Mail-Server (Mailcow) & Carbonio Lösungen. Hohe Zustellbarkeit.",
        "srv_mon_title": "Zentrales Monitoring", "srv_mon_desc": "Einrichtung von Grafana & Zabbix Dashboards. 24/7 Überwachung zur Fehlervermeidung.",
        "srv_ai_title": "On-Premise AI Infrastruktur", "srv_ai_desc": "Deployment von Self-Hosted AI (Ollama) auf lokaler Hardware und Automatisierung mit n8n.",
        "srv_devops_title": "DevOps & Automatisierung", "srv_devops_desc": "CI/CD Pipelines, Infrastructure as Code (Terraform) und Container-Orchestrierung mit Kubernetes.",
        "srv_sec_title": "Sicherheit & Audit", "srv_sec_desc": "Härtung von Linux-Servern, Firewalls (pfSense) und Sicherheitsaudits nach ISO 27001.",

        "wf_title": "Engineering Prozess",
        "wf_step1_title": "Audit & Analyse", "wf_step1_desc": "Audit der Infrastruktur und Identifizierung von Engpässen.",
        "wf_step2_title": "Architektur-Design", "wf_step2_desc": "Design einer sicheren Cloud-Architektur passend zum Budget.",
        "wf_step3_title": "Implementierung", "wf_step3_desc": "Umsetzung mit IaC (Terraform), Monitoring-Setup und Go-Live.",
        "wf_step4_title": "Härtung & Skalierung", "wf_step4_desc": "Laufende Sicherheits-Härtung und Performance-Optimierung.",

        "skill_title": "Technische Expertise",
        "sk_cloud": "Private Cloud", "sk_multi": "Multi-Cloud", "sk_devops": "DevOps & Automation", "sk_sec": "Sicherheit",

        "proj_title": "Projekte",
        "proj_1_title": "🚀 Proxmox Sizer", "proj_1_desc": "Kapazitätsplanungs-Tool für Virtualisierungs-Architekten.",
        "proj_2_title": "💰 Kasi App", "proj_2_desc": "Cloud-Native Microservice mit Go und Docker für sichere Orchestrierung.",
        "proj_3_title": "📧 Mail & Monitoring Stack", "proj_3_desc": "HA Docker Mailcow Cluster mit zentralem Infrastruktur-Monitoring.",
        "proj_4_title": "🤖 AI Automation Workflows", "proj_4_desc": "Private AI Workflows mit n8n und Ollama für sichere interne Operationen.",

        "price_sub": "Investition", "price_title": "Preise & Konditionen",
        "rate_hour_title": "Stundensatz", "rate_hour_desc": "Schnelle Hilfe, Audits & Troubleshooting.",
        "rate_proj_title": "Projektbasis", "rate_proj_desc": "Migrationen, Setups & Transformationen.",
        "rate_custom": "Individuell",
        "btn_book": "Buchen", "btn_quote": "Angebot anfordern",

        "faq_sub": "FAQ", "faq_title": "Häufige Fragen",
        "faq_q1": "Bieten Sie 24/7 Support?", "faq_a1": "Standardzeiten (EET). Notfall-Support ist verfügbar.",
        "faq_q2": "Sind meine Daten sicher?", "faq_a2": "Absolut. Ich nutze VPN, strikte Zugangskontrollen und unterzeichne NDAs.",
        "faq_q3": "Zahlungsmethoden?", "faq_a3": "50% Anzahlung. Bank, PayPal, Krypto (USDT).",
        "faq_q4": "Bieten Sie Wartung an?", "faq_a4": "Ja! Ich biete monatliche Pakete für Updates und Sicherheit an.",

        "footer_text": "Bereit, Ihre Infrastruktur zu sichern?", "btn_contact": "Kontakt"
    },

    // --- FRENCH ---
    "fr": {
        "nav_services": "Services", "nav_workflow": "Processus", "nav_skills": "Compétences", "nav_portfolio": "Portfolio", "nav_pricing": "Tarifs", "nav_hire": "Contact", "nav_support": "Support",
        
        "hero_title": "Infrastructure Cloud Hybride <br> <span style='color: #22d3ee;'>Sécurisée & Évolutive</span>",
        "hero_role": "Architecte Infrastructure | Spécialiste DevSecOps | Ingénieur Linux",
        "hero_desc": "Je fais le pont entre le matériel sur site et le Cloud. Spécialisé en <strong>Clusters Proxmox HA</strong>, <strong>Microservices Dockerisés</strong> et <strong>Architecture Sécurisée</strong>.",
        "btn_talk": "Discutons", "btn_ticket": "Soumettre un Ticket",

        "sec_whatido": "Expertise", "sec_solutions": "Solutions Infrastructure & DevOps",
        "srv_cloud_title": "Cloud Hybride & Migration", "srv_cloud_desc": "Conception de clusters HA avec Proxmox VE. Migration vers AWS/GCP pour réduire les coûts.",
        "srv_mail_title": "Infrastructure de Communication", "srv_mail_desc": "Déploiement de Serveurs Mail Dockerisés (Mailcow) sécurisés. Haute délivrabilité.",
        "srv_mon_title": "Monitoring Centralisé", "srv_mon_desc": "Tableaux de bord Grafana & Zabbix. Surveillance 24/7 pour prévenir les pannes.",
        "srv_ai_title": "Infrastructure IA Sur Site", "srv_ai_desc": "Déploiement d'IA auto-hébergée (Ollama) sur matériel local et automatisation avec n8n.",
        "srv_devops_title": "DevOps & Automatisation", "srv_devops_desc": "Pipelines CI/CD, Infrastructure as Code (Terraform) et orchestration avec Kubernetes.",
        "srv_sec_title": "Sécurité & Audit", "srv_sec_desc": "Sécurisation Linux, pare-feu (pfSense) et audits de vulnérabilité ISO 27001.",

        "wf_title": "Processus d'Ingénierie",
        "wf_step1_title": "Audit & Découverte", "wf_step1_desc": "Analyse de l'infrastructure et identification des goulots d'étranglement.",
        "wf_step2_title": "Architecture", "wf_step2_desc": "Conception d'une architecture Cloud sécurisée et évolutive.",
        "wf_step3_title": "Implémentation", "wf_step3_desc": "Mise en œuvre avec IaC (Terraform), monitoring et lancement.",
        "wf_step4_title": "Sécurisation & Échelle", "wf_step4_desc": "Renforcement continu de la sécurité et optimisation des performances.",

        "skill_title": "Expertise Technique",
        "sk_cloud": "Cloud Privé", "sk_multi": "Multi-Cloud", "sk_devops": "DevOps & Automation", "sk_sec": "Sécurité",

        "proj_title": "Projets Phares",
        "proj_1_title": "🚀 Proxmox Sizer", "proj_1_desc": "Outil de planification de capacité pour architectes de virtualisation.",
        "proj_2_title": "💰 Kasi App", "proj_2_desc": "Microservice Cloud-Native avec Go et Docker, démontrant une orchestration sécurisée.",
        "proj_3_title": "📧 Mail & Monitoring Stack", "proj_3_desc": "Cluster Mailcow HA Dockerisé avec monitoring d'infrastructure unifié.",
        "proj_4_title": "🤖 Automatisation IA", "proj_4_desc": "Workflows IA privés avec n8n et Ollama pour opérations internes sécurisées.",

        "price_sub": "Investissement", "price_title": "Tarifs",
        "rate_hour_title": "Consultation Horaire", "rate_hour_desc": "Audits, correctifs rapides et dépannage.",
        "rate_proj_title": "Par Projet", "rate_proj_desc": "Migrations, installations et transformations.",
        "rate_custom": "Sur Devis",
        "btn_book": "Réserver", "btn_quote": "Obtenir un Devis",

        "faq_sub": "FAQ", "faq_title": "Questions Fréquentes",
        "faq_q1": "Support 24/7 ?", "faq_a1": "Heures standard (EET). Support d'urgence disponible pour les cas critiques.",
        "faq_q2": "Mes données sont-elles en sécurité ?", "faq_a2": "Absolument. J'utilise VPN, contrôles d'accès stricts et je signe des NDA.",
        "faq_q3": "Comment fonctionnent les paiements ?", "faq_a3": "Acompte de 50%. Virement, PayPal, Crypto (USDT).",
        "faq_q4": "Proposez-vous de la maintenance ?", "faq_a4": "Oui ! Je propose des forfaits mensuels pour la sécurité et les mises à jour.",

        "footer_text": "Prêt à sécuriser votre infrastructure ?", "btn_contact": "Contactez-moi"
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
    
    // Set Active Button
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

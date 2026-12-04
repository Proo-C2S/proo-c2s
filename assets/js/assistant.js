/**
 * PRO C2S - Smart Local Assistant Widget (FR / EN / Darija)
 * Zero-cost client-side knowledge & job matching engine.
 */
(function() {
    'use strict';

    if (window.__PROC2S_ASSISTANT_LOADED__) return;
    window.__PROC2S_ASSISTANT_LOADED__ = true;

    // Resolve base path so links & CSS work from root, /offres/, and /articles/
    function resolveBasePath() {
        try {
            const path = window.location.pathname.replace(/\\/g, '/');
            if (/\/(offres|articles)\/[^/]+$/i.test(path)) {
                return '../';
            }
        } catch (e) {}
        return '';
    }

    const BASE = resolveBasePath();

    // Load dedicated widget stylesheet cleanly
    (function injectStylesheet() {
        const href = BASE + 'assets/css/assistant.css?v=1';
        if (!document.querySelector('link[href*="assistant.css"]')) {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            document.head.appendChild(link);
        }
    })();

    const JOBS = [
        {
            titleFr: "Agent d'Accueil & Réception",
            titleEn: "Reception & Front Desk Agent",
            sector: "Accueil & Services",
            url: BASE + "offres/agent-accueil.html",
            kw: ["accueil", "reception", "hotesse", "hote", "standard", "secretaire", "secretariat", "front desk"]
        },
        {
            titleFr: "Agent de Brancardage & Accompagnement",
            titleEn: "Hospital Stretcher-Bearer",
            sector: "Santé & Clinique",
            url: BASE + "offres/agent-brancardage.html",
            kw: ["brancard", "hopital", "clinique", "sante", "medical", "patient", "chu", "stretcher", "hospital"]
        },
        {
            titleFr: "Assistant Administratif",
            titleEn: "Administrative Assistant",
            sector: "Administration",
            url: BASE + "offres/assistant-administratif.html",
            kw: ["assistant", "administratif", "admin", "bureautique", "office", "archivage", "saisie", "administrative"]
        },
        {
            titleFr: "Chauffeur Professionnel",
            titleEn: "Professional Driver",
            sector: "Transport & Logistique",
            url: BASE + "offres/chauffeur-professionnel.html",
            kw: ["chauffeur", "permis", "conduite", "voiture", "transport", "livreur", "coursier", "driver", "chifor"]
        },
        {
            titleFr: "Gestionnaire de Paie & Administration RH",
            titleEn: "Payroll & HR Specialist",
            sector: "RH & Finance",
            url: BASE + "offres/gestionnaire-paie.html",
            kw: ["paie", "payroll", "bulletin", "comptab", "sage", "ir", "salaire"]
        },
        {
            titleFr: "Maître-Nageur Sauveteur",
            titleEn: "Certified Lifeguard",
            sector: "Sport & Loisirs",
            url: BASE + "offres/maitre-nageur-sauveteur.html",
            kw: ["nageur", "piscine", "natation", "sauveteur", "aquatique", "mns", "secourisme", "lifeguard", "pool"]
        },
        {
            titleFr: "Moniteur de Sport & Coaching",
            titleEn: "Sports Instructor & Coach",
            sector: "Sport & Bien-être",
            url: BASE + "offres/moniteur-sport.html",
            kw: ["sport", "coach", "fitness", "musculation", "gym", "moniteur", "instructor"]
        },
        {
            titleFr: "Responsable Ressources Humaines (RH)",
            titleEn: "Human Resources Manager",
            sector: "Ressources Humaines",
            url: BASE + "offres/responsable-rh.html",
            kw: ["responsable rh", "rrh", "drh", "hr manager", "ressources humaines", "recruteur"]
        },
        {
            titleFr: "Technicien Support Applicatif & IT",
            titleEn: "IT & Application Support Technician",
            sector: "Informatique & IT",
            url: BASE + "offres/support-applicatif-it.html",
            kw: ["support", "it", "informatique", "technicien", "helpdesk", "reseau", "systeme", "developpeur", "dev", "tech"]
        }
    ];

    function normalizeText(str) {
        return String(str || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^\w\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function hasAny(norm, list) {
        for (let i = 0; i < list.length; i++) {
            if (norm.includes(list[i])) return true;
        }
        return false;
    }

    function detectLanguage(norm) {
        const darijaWords = [
            "salam", "slm", "labas", "kifach", "fin", "chno", "chnou", "bghit", "khdma", "khedma",
            "ndfe3", "nsift", "taman", "ch7al", "chhal", "wach", "afak", "chokran", "merhba", "marhba",
            "dyal", "dyalkom", "kain", "kayn", "kaynin", "khoya", "sahbi", "blassa", "mdina", "chifor", "waqtach"
        ];
        if (hasAny(norm, darijaWords)) return 'darija';

        const enWords = [
            "hello", "hi", "hey", "job", "jobs", "career", "apply", "submit", "resume", "quote",
            "pricing", "price", "where", "address", "location", "cleaning", "staffing", "hours", "phone", "thanks"
        ];
        if (hasAny(norm, enWords)) return 'en';

        const pageLang = localStorage.getItem('proC2sLang');
        return pageLang === 'en' ? 'en' : 'fr';
    }

    function getUiLang() {
        return localStorage.getItem('proC2sLang') === 'en' ? 'en' : 'fr';
    }

    const UI_TEXT = {
        fr: {
            launcher: "Assistant PRO C2S",
            title: "Assistant PRO C2S",
            sub: "Réponse instantanée • FR / EN / Darija",
            placeholder: "Posez votre question (ex: offres, CV, devis)...",
            welcome: "Bonjour ! Je suis l'assistant virtuel <strong>PRO C2S</strong>.<br>Comment puis-je vous aider aujourd'hui ? Vous pouvez me demander nos offres d'emploi, comment déposer votre CV, ou demander un devis entreprise.",
            chips: [
                { label: "Offres d'emploi", query: "Quelles sont vos offres d'emploi ?" },
                { label: "Déposer mon CV", query: "Comment déposer mon CV ?" },
                { label: "Devis Entreprise", query: "Je veux demander un devis entreprise" },
                { label: "Contact & Adresse", query: "Où êtes-vous situés et comment vous contacter ?" }
            ],
            resetTitle: "Nouvelle conversation",
            closeTitle: "Fermer"
        },
        en: {
            launcher: "PRO C2S Assistant",
            title: "PRO C2S Assistant",
            sub: "Instant reply • FR / EN / Darija",
            placeholder: "Ask a question (e.g. jobs, CV, quote)...",
            welcome: "Hello! I am the <strong>PRO C2S</strong> virtual assistant.<br>How can I help you today? Ask me about open positions, how to submit your CV, or corporate staffing quotes.",
            chips: [
                { label: "Browse Jobs", query: "What job openings do you have?" },
                { label: "Submit my CV", query: "How can I submit my CV?" },
                { label: "Company Quote", query: "I want to request a corporate quote" },
                { label: "Contact & Address", query: "Where are you located and how to contact you?" }
            ],
            resetTitle: "New conversation",
            closeTitle: "Close"
        }
    };

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function buildReply(rawInput) {
        const norm = normalizeText(rawInput);
        const lang = detectLanguage(norm);
        const waLink = "https://wa.me/212663449824?text=" + encodeURIComponent(
            lang === 'en'
                ? "Hello PRO C2S, I have a question from your website."
                : "Bonjour PRO C2S, j'ai une question depuis votre site web."
        );

        // 1. Check specific job match first
        const matchedJobs = JOBS.filter(function(job) {
            return hasAny(norm, job.kw);
        });

        if (matchedJobs.length > 0 && !hasAny(norm, ["devis", "quote", "prix", "tarif", "taman", "entreprise", "client"])) {
            const top = matchedJobs.slice(0, 3);
            const itemsHtml = top.map(function(j) {
                const name = lang === 'en' ? j.titleEn : j.titleFr;
                return '<li><strong>' + escapeHtml(name) + '</strong> (' + escapeHtml(j.sector) + ') — ' + (lang === 'en' ? 'All of Morocco' : 'Partout au Maroc') + '</li>';
            }).join('');

            const actions = top.map(function(j) {
                return {
                    label: (lang === 'en' ? 'View: ' : (lang === 'darija' ? 'Chof l-offre: ' : 'Voir : ')) + (lang === 'en' ? j.titleEn : j.titleFr),
                    href: j.url,
                    icon: 'fa-solid fa-briefcase'
                };
            });
            actions.push({ label: lang === 'en' ? 'All Jobs' : 'Toutes les offres', href: BASE + 'offres.html', icon: 'fa-solid fa-list' });

            let msg = '';
            if (lang === 'darija') {
                msg = 'Lqit lik had les offres li kay-nasbo talab dyalk (khedma <strong>partout au Maroc</strong>):<ul>' + itemsHtml + '</ul>Clicki 3la l-offre bach t-chouf les détails w t-postuli directement b CV dyalk.';
            } else if (lang === 'en') {
                msg = 'Here are our matching openings (available <strong>across all of Morocco</strong>):<ul>' + itemsHtml + '</ul>Click an offer below to view requirements and apply directly.';
            } else {
                msg = 'Voici les postes correspondants ouverts chez PRO C2S (<strong>partout au Maroc</strong>) :<ul>' + itemsHtml + '</ul>Cliquez sur une fiche ci-dessous pour consulter les détails et postuler.';
            }
            return { html: msg, actions: actions };
        }

        // 2. Greeting
        if (/^(bonjour|salut|hello|hi|hey|salam|slm|bonsoir|marhba|merhba)\b/.test(norm) && norm.split(' ').length <= 4) {
            if (lang === 'darija') {
                return {
                    html: 'Marhba bik f <strong>PRO C2S</strong>! Chno bghiti t-3ref lyoma? Wash kayn chi poste kat-qelleb 3lih, wla bghiti t-dfe3 CV, wla t-tleb devis l charika?',
                    actions: [
                        { label: 'Chof les offres', href: BASE + 'offres.html', icon: 'fa-solid fa-briefcase' },
                        { label: 'Dépôt CV', action: 'openCv', icon: 'fa-solid fa-file-arrow-up' },
                        { label: 'WhatsApp', href: waLink, icon: 'fa-brands fa-whatsapp', cls: 'whatsapp', target: '_blank' }
                    ]
                };
            }
            if (lang === 'en') {
                return {
                    html: 'Welcome to <strong>PRO C2S</strong>! How can I assist you today? You can explore our open jobs, submit your CV, or request a staffing/IT/cleaning quote.',
                    actions: [
                        { label: 'Browse Jobs', href: BASE + 'offres.html', icon: 'fa-solid fa-briefcase' },
                        { label: 'Submit CV', action: 'openCv', icon: 'fa-solid fa-file-arrow-up' },
                        { label: 'Request Quote', href: BASE + 'index.html#simulateur', icon: 'fa-solid fa-calculator' }
                    ]
                };
            }
            return {
                html: 'Bonjour et bienvenue chez <strong>PRO C2S</strong> ! Souhaitez-vous consulter nos offres d\'emploi, déposer votre CV, ou demander un devis pour votre entreprise ?',
                actions: [
                    { label: 'Voir les offres', href: BASE + 'offres.html', icon: 'fa-solid fa-briefcase' },
                    { label: 'Déposer mon CV', action: 'openCv', icon: 'fa-solid fa-file-arrow-up' },
                    { label: 'Demander un devis', href: BASE + 'index.html#simulateur', icon: 'fa-solid fa-calculator' }
                ]
            };
        }

        // 3. Submit CV / How to apply
        if (hasAny(norm, ["cv", "postul", "candidat", "depose", "ndfe3", "nsift", "apply", "submit", "resume"])) {
            if (lang === 'darija') {
                return {
                    html: 'Bash t-dfe3 CV dyalk (PDF wla Word, max 10 Mo) f daqiqa wahda:<br>1. Dkhol l <strong>Offres d\'emploi</strong> w khtar l-poste li bghiti,<br>2. Wla clicki 3la <strong>Déposer mon CV</strong> directement bach y-wssel l l\'équipe RH f blassa.',
                    actions: [
                        { label: 'Déposer mon CV daba', action: 'openCv', icon: 'fa-solid fa-file-arrow-up' },
                        { label: 'Chof les 9 offres', href: BASE + 'offres.html', icon: 'fa-solid fa-briefcase' },
                        { label: 'WhatsApp RH', href: waLink, icon: 'fa-brands fa-whatsapp', cls: 'whatsapp', target: '_blank' }
                    ]
                };
            }
            if (lang === 'en') {
                return {
                    html: 'To apply, you can either pick a position in our <strong>Job Portal</strong> or submit a spontaneous application with your CV (PDF/Word, up to 10 MB). Our HR team reviews applications within 24–48 business hours.',
                    actions: [
                        { label: 'Submit CV Now', action: 'openCv', icon: 'fa-solid fa-file-arrow-up' },
                        { label: 'View Open Jobs', href: BASE + 'offres.html', icon: 'fa-solid fa-briefcase' }
                    ]
                };
            }
            return {
                html: 'Vous pouvez postuler en 1 minute via nos fiches de postes ou via le <strong>dépôt direct de CV</strong> (PDF ou Word, jusqu\'à 10 Mo). Notre équipe RH étudie chaque dossier sous 24h à 48h ouvrées.',
                actions: [
                    { label: 'Déposer mon CV', action: 'openCv', icon: 'fa-solid fa-file-arrow-up' },
                    { label: 'Voir les offres', href: BASE + 'offres.html', icon: 'fa-solid fa-briefcase' }
                ]
            };
        }

        // 4. All Jobs / General Offers
        if (hasAny(norm, ["offre", "emploi", "poste", "job", "jobs", "career", "recrute", "khdma", "khedma", "lkhdma", "travail", "mission"])) {
            if (lang === 'darija') {
                return {
                    html: '3andna <strong>9 offres meftouhin</strong> f l-Meghrib kaml (Partout au Maroc):<ul><li>Support IT, Gestionnaire de Paie, Responsable RH, Assistant Admin</li><li>Agent d\'Accueil, Chauffeur Pro, Brancardier, Maître-Nageur, Moniteur Sport</li></ul>',
                    actions: [
                        { label: 'Chof ga3 les offres', href: BASE + 'offres.html', icon: 'fa-solid fa-briefcase' },
                        { label: 'Déposer CV direct', action: 'openCv', icon: 'fa-solid fa-file-arrow-up' }
                    ]
                };
            }
            if (lang === 'en') {
                return {
                    html: 'We currently have <strong>9 active job openings</strong> across all of Morocco (IT Support, Payroll Specialist, HR Manager, Admin Assistant, Receptionist, Professional Driver, Stretcher-Bearer, Lifeguard, Sports Coach).',
                    actions: [
                        { label: 'Browse All 9 Jobs', href: BASE + 'offres.html', icon: 'fa-solid fa-briefcase' },
                        { label: 'Submit CV', action: 'openCv', icon: 'fa-solid fa-file-arrow-up' }
                    ]
                };
            }
            return {
                html: 'Nous avons actuellement <strong>9 offres ouvertes partout au Maroc</strong> : Support IT, Gestionnaire de Paie, Responsable RH, Assistant Administratif, Agent d\'Accueil, Chauffeur Pro, Agent de Brancardage, Maître-Nageur et Moniteur Sport.',
                actions: [
                    { label: 'Consulter les 9 offres', href: BASE + 'offres.html', icon: 'fa-solid fa-briefcase' },
                    { label: 'Déposer un CV', action: 'openCv', icon: 'fa-solid fa-file-arrow-up' }
                ]
            };
        }

        // 5. Company Quote / Pricing / Services
        if (hasAny(norm, ["devis", "prix", "tarif", "cout", "budget", "entreprise", "client", "partenariat", "simulateur", "taman", "ch7al", "chhal", "quote", "pricing", "price"])) {
            if (lang === 'darija') {
                return {
                    html: 'L-tarif kay-t-beddel 3la hassab l-pôle (<strong>Intérim, IT, wla Nettoyage</strong>) w 3adad l-profils li mehtajin.<br>T9der t-dir talab dyal <strong>Devis gratuit</strong> f 30 seconde f Simulateur RH wla t-contactina f WhatsApp!',
                    actions: [
                        { label: 'Simulateur / Devis', href: BASE + 'index.html#simulateur', icon: 'fa-solid fa-calculator' },
                        { label: 'Contact Direction', href: BASE + 'index.html#contact', icon: 'fa-solid fa-envelope' },
                        { label: 'WhatsApp', href: waLink, icon: 'fa-brands fa-whatsapp', cls: 'whatsapp', target: '_blank' }
                    ]
                };
            }
            if (lang === 'en') {
                return {
                    html: 'Our rates are tailored to your industry, required profiles, and headcount across <strong>Temp Staffing, IT Profiles, and Professional Cleaning</strong>. Use our HR Simulator for a fast corporate quote within 24h.',
                    actions: [
                        { label: 'Request Quote', href: BASE + 'index.html#simulateur', icon: 'fa-solid fa-calculator' },
                        { label: 'Corporate Contact', href: BASE + 'index.html#contact', icon: 'fa-solid fa-envelope' }
                    ]
                };
            }
            return {
                html: 'Nos tarifs sont établis sur mesure selon le pôle (<strong>Intérim, Profils IT ou Propreté Professionnelle</strong>) et l\'effectif souhaité. Demandez votre devis gratuit en ligne avec réponse sous 24h ouvrées.',
                actions: [
                    { label: 'Simulateur & Devis', href: BASE + 'index.html#simulateur', icon: 'fa-solid fa-calculator' },
                    { label: 'Contacter la Direction', href: BASE + 'index.html#contact', icon: 'fa-solid fa-envelope' }
                ]
            };
        }

        // 6. Three Service Poles (Interim, IT, Nettoyage)
        if (hasAny(norm, ["interim", "temporaire", "cdd", "cdi", "delegation", "staffing", "informatique", "nettoyage", "proprete", "hygiene", "cleaning", "service"])) {
            if (lang === 'darija') {
                return {
                    html: 'PRO C2S kat-qaddem 3 pôles principaux f l-Meghrib kaml:<ul><li><strong>Intérim & Recrutement</strong> (délégation de personnel 100% conforme CNSS/AMO)</li><li><strong>Solutions & Profils IT</strong> (support, réseaux, développeurs, chefs de projet)</li><li><strong>Nettoyage Professionnel</strong> (bureaux, cliniques, hôtels, sites industriels)</li></ul>',
                    actions: [
                        { label: 'Pôle Intérim', href: BASE + 'interim.html', icon: 'fa-solid fa-users' },
                        { label: 'Pôle Informatique', href: BASE + 'informatique.html', icon: 'fa-solid fa-laptop-code' },
                        { label: 'Pôle Nettoyage', href: BASE + 'nettoyage.html', icon: 'fa-solid fa-sparkles' }
                    ]
                };
            }
            if (lang === 'en') {
                return {
                    html: 'PRO C2S operates across 3 core divisions throughout Morocco:<ul><li><strong>Temporary Staffing & Recruitment</strong> (full Labor Code & CNSS/AMO compliance)</li><li><strong>IT Profiles & Engineering</strong> (support, sysadmins, developers)</li><li><strong>Professional Cleaning & Hygiene</strong> (offices, healthcare, industrial facilities)</li></ul>',
                    actions: [
                        { label: 'Temp Work', href: BASE + 'interim.html', icon: 'fa-solid fa-users' },
                        { label: 'IT Services', href: BASE + 'informatique.html', icon: 'fa-solid fa-laptop-code' },
                        { label: 'Cleaning', href: BASE + 'nettoyage.html', icon: 'fa-solid fa-sparkles' }
                    ]
                };
            }
            return {
                html: 'PRO C2S intervient sur 3 pôles d\'expertise partout au Maroc :<ul><li><strong>Travail Temporaire & Intérim</strong> (gestion administrative & CNSS/AMO incluse)</li><li><strong>Profils & Solutions IT</strong> (techniciens, ingénieurs, support applicatif)</li><li><strong>Propreté & Hygiène Industrielle</strong> (bureaux, santé, industrie)</li></ul>',
                actions: [
                    { label: 'Pôle Intérim', href: BASE + 'interim.html', icon: 'fa-solid fa-users' },
                    { label: 'Pôle Informatique', href: BASE + 'informatique.html', icon: 'fa-solid fa-laptop-code' },
                    { label: 'Pôle Nettoyage', href: BASE + 'nettoyage.html', icon: 'fa-solid fa-sparkles' }
                ]
            };
        }

        // 7. CNSS / Legal / Salary / Protection
        if (hasAny(norm, ["cnss", "amo", "assurance", "contrat", "loi", "cndp", "salaire", "remuneration", "droit", "protection"])) {
            if (lang === 'darija') {
                return {
                    html: 'Ga3 l-kheddama m3a PRO C2S kay-stafdo men:<br>• <strong>Déclaration CNSS & AMO</strong> men awwel nhar.<br>• <strong>Assurance accident de travail</strong>.<br>• <strong>Contrat conforme l Code du Travail</strong> w protection des données (Loi 09-08 CNDP).',
                    actions: [
                        { label: 'Mentions légales', href: BASE + 'mentions-legales.html', icon: 'fa-solid fa-scale-balanced' },
                        { label: 'Confidentialité', href: BASE + 'politique-confidentialite.html', icon: 'fa-solid fa-shield-halved' }
                    ]
                };
            }
            if (lang === 'en') {
                return {
                    html: 'All placed staff benefit from <strong>CNSS & AMO registration from day one</strong>, workplace accident insurance, and contracts fully compliant with Moroccan Labor Law and Law 09-08 (CNDP).',
                    actions: [
                        { label: 'Legal Notice', href: BASE + 'mentions-legales.html', icon: 'fa-solid fa-scale-balanced' },
                        { label: 'Privacy Policy', href: BASE + 'politique-confidentialite.html', icon: 'fa-solid fa-shield-halved' }
                    ]
                };
            }
            return {
                html: 'Tous nos intérimaires bénéficient d\'une <strong>déclaration CNSS & AMO dès le 1er jour</strong>, d\'une couverture accident du travail et de contrats 100% conformes au Code du Travail marocain et à la Loi 09-08 (CNDP).',
                actions: [
                    { label: 'Mentions légales', href: BASE + 'mentions-legales.html', icon: 'fa-solid fa-scale-balanced' },
                    { label: 'Confidentialité', href: BASE + 'politique-confidentialite.html', icon: 'fa-solid fa-shield-halved' }
                ]
            };
        }

        // 8. Location / Address / Contact / Hours
        if (hasAny(norm, ["adresse", "siege", "localisation", "ville", "rabat", "casa", "casablanca", "tanger", "maroc", "morocco", "fin", "contact", "tel", "telephone", "phone", "whatsapp", "email", "mail", "horaire", "heure", "ouvert", "waqtach", "num", "numero", "where", "address", "location", "hours"])) {
            if (lang === 'darija') {
                return {
                    html: '<strong>Siège social :</strong> Imm. 69, 4ème Étage, Appt 04, Av. Patrice Lumumba, Hassan - Rabat.<br><strong>Khedma :</strong> Partout au Maroc.<br><strong>Tél :</strong> +212 5 20 70 48 30 / +212 6 63 44 98 24<br><strong>Email :</strong> procssentreprise@gmail.com<br><strong>Awqat l-3amal :</strong> Lundi – Vendredi (08h30 – 17h30).',
                    actions: [
                        { label: 'WhatsApp Direct', href: waLink, icon: 'fa-brands fa-whatsapp', cls: 'whatsapp', target: '_blank' },
                        { label: 'Formulaire Contact', href: BASE + 'index.html#contact', icon: 'fa-solid fa-envelope' }
                    ]
                };
            }
            if (lang === 'en') {
                return {
                    html: '<strong>Headquarters:</strong> Imm. 69, 4th Floor, Appt 04, Av. Patrice Lumumba, Hassan - Rabat, Morocco.<br><strong>Coverage:</strong> All of Morocco.<br><strong>Phone:</strong> +212 5 20 70 48 30 / +212 6 63 44 98 24<br><strong>Email:</strong> procssentreprise@gmail.com<br><strong>Hours:</strong> Monday – Friday, 08:30 – 17:30.',
                    actions: [
                        { label: 'WhatsApp Direct', href: waLink, icon: 'fa-brands fa-whatsapp', cls: 'whatsapp', target: '_blank' },
                        { label: 'Contact Form', href: BASE + 'index.html#contact', icon: 'fa-solid fa-envelope' }
                    ]
                };
            }
            return {
                html: '<strong>Siège social :</strong> Imm. 69, 4ème Étage, Appt 04, Av. Patrice Lumumba, Hassan - Rabat.<br><strong>Couverture :</strong> Partout au Maroc.<br><strong>Téléphone :</strong> +212 5 20 70 48 30 / +212 6 63 44 98 24<br><strong>Email :</strong> procssentreprise@gmail.com<br><strong>Horaires :</strong> Lundi – Vendredi (08h30 – 17h30).',
                actions: [
                    { label: 'WhatsApp Direct', href: waLink, icon: 'fa-brands fa-whatsapp', cls: 'whatsapp', target: '_blank' },
                    { label: 'Formulaire Contact', href: BASE + 'index.html#contact', icon: 'fa-solid fa-envelope' }
                ]
            };
        }

        // 9. Thanks
        if (hasAny(norm, ["merci", "thanks", "thank", "chokran", "baraka", "bslama", "au revoir", "bye"])) {
            if (lang === 'darija') {
                return { html: 'La chokr 3la wajib! Ila htaiti chi haja okhra, hna dima hna wla t9der t-contactina f WhatsApp.', actions: [] };
            }
            if (lang === 'en') {
                return { html: 'You\'re very welcome! Feel free to ask if you need anything else or reach us on WhatsApp.', actions: [] };
            }
            return { html: 'Avec grand plaisir ! N\'hésitez pas si vous avez d\'autres questions ou contactez-nous directement sur WhatsApp.', actions: [] };
        }

        // 10. Helpful fallback
        if (lang === 'darija') {
            return {
                html: 'Smah lia ma fhemtch soal b dabt, walakin n9der n-3awnk f had l-hajat:',
                actions: [
                    { label: 'Les offres d\'emploi', href: BASE + 'offres.html', icon: 'fa-solid fa-briefcase' },
                    { label: 'Déposer mon CV', action: 'openCv', icon: 'fa-solid fa-file-arrow-up' },
                    { label: 'Devis Entreprise', href: BASE + 'index.html#simulateur', icon: 'fa-solid fa-calculator' },
                    { label: 'WhatsApp RH', href: waLink, icon: 'fa-brands fa-whatsapp', cls: 'whatsapp', target: '_blank' }
                ]
            };
        }
        if (lang === 'en') {
            return {
                html: 'I can help you with our open job positions, submitting your CV, requesting a corporate quote, or contacting our team in Rabat:',
                actions: [
                    { label: 'Open Jobs', href: BASE + 'offres.html', icon: 'fa-solid fa-briefcase' },
                    { label: 'Submit CV', action: 'openCv', icon: 'fa-solid fa-file-arrow-up' },
                    { label: 'Corporate Quote', href: BASE + 'index.html#simulateur', icon: 'fa-solid fa-calculator' },
                    { label: 'WhatsApp', href: waLink, icon: 'fa-brands fa-whatsapp', cls: 'whatsapp', target: '_blank' }
                ]
            };
        }
        return {
            html: 'Je peux vous renseigner sur nos offres d\'emploi, le dépôt de CV, nos services (Intérim, IT, Nettoyage) ou un devis entreprise :',
            actions: [
                { label: 'Voir les offres', href: BASE + 'offres.html', icon: 'fa-solid fa-briefcase' },
                { label: 'Déposer mon CV', action: 'openCv', icon: 'fa-solid fa-file-arrow-up' },
                { label: 'Demander un devis', href: BASE + 'index.html#simulateur', icon: 'fa-solid fa-calculator' },
                { label: 'WhatsApp', href: waLink, icon: 'fa-brands fa-whatsapp', cls: 'whatsapp', target: '_blank' }
            ]
        };
    }

    function initAssistant() {
        if (document.getElementById('proc2sAiLauncher')) return;

        const lang = getUiLang();
        const t = UI_TEXT[lang];

        const launcher = document.createElement('button');
        launcher.type = 'button';
        launcher.id = 'proc2sAiLauncher';
        launcher.className = 'proc2s-ai-launcher';
        launcher.setAttribute('aria-label', t.launcher);
        launcher.setAttribute('aria-expanded', 'false');
        launcher.innerHTML =
            '<span class="proc2s-ai-launcher-icon"><i class="fa-solid fa-robot"></i><span class="proc2s-ai-dot"></span></span>' +
            '<span class="proc2s-ai-launcher-label">' + t.launcher + '</span>';

        const drawer = document.createElement('section');
        drawer.id = 'proc2sAiDrawer';
        drawer.className = 'proc2s-ai-drawer';
        drawer.setAttribute('role', 'dialog');
        drawer.setAttribute('aria-label', t.title);
        drawer.setAttribute('aria-hidden', 'true');
        drawer.innerHTML =
            '<div class="proc2s-ai-header">' +
                '<div class="proc2s-ai-header-left">' +
                    '<div class="proc2s-ai-avatar"><i class="fa-solid fa-robot"></i></div>' +
                    '<div>' +
                        '<h3 class="proc2s-ai-title" id="proc2sAiTitle">' + t.title + '</h3>' +
                        '<div class="proc2s-ai-sub"><span class="proc2s-ai-sub-dot"></span><span id="proc2sAiSub">' + t.sub + '</span></div>' +
                    '</div>' +
                '</div>' +
                '<div class="proc2s-ai-header-actions">' +
                    '<button type="button" class="proc2s-ai-icon-btn" id="proc2sAiReset" title="' + t.resetTitle + '"><i class="fa-solid fa-rotate-right"></i></button>' +
                    '<button type="button" class="proc2s-ai-icon-btn" id="proc2sAiClose" title="' + t.closeTitle + '"><i class="fa-solid fa-xmark"></i></button>' +
                '</div>' +
            '</div>' +
            '<div class="proc2s-ai-messages" id="proc2sAiMessages"></div>' +
            '<div class="proc2s-ai-chips" id="proc2sAiChips"></div>' +
            '<form class="proc2s-ai-input-bar" id="proc2sAiForm">' +
                '<input type="text" class="proc2s-ai-input" id="proc2sAiInput" placeholder="' + t.placeholder + '" autocomplete="off" maxlength="300">' +
                '<button type="submit" class="proc2s-ai-send" aria-label="Envoyer"><i class="fa-solid fa-paper-plane"></i></button>' +
            '</form>';

        document.body.appendChild(launcher);
        document.body.appendChild(drawer);

        const messagesEl = document.getElementById('proc2sAiMessages');
        const chipsEl = document.getElementById('proc2sAiChips');
        const formEl = document.getElementById('proc2sAiForm');
        const inputEl = document.getElementById('proc2sAiInput');
        const closeBtn = document.getElementById('proc2sAiClose');
        const resetBtn = document.getElementById('proc2sAiReset');

        function renderChips() {
            const cur = UI_TEXT[getUiLang()];
            chipsEl.innerHTML = '';
            cur.chips.forEach(function(c) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'proc2s-ai-chip';
                btn.textContent = c.label;
                btn.addEventListener('click', function() {
                    sendUserMessage(c.query);
                });
                chipsEl.appendChild(btn);
            });
        }

        function appendBotMessage(html, actions) {
            const wrap = document.createElement('div');
            wrap.className = 'proc2s-ai-msg bot';

            const bubble = document.createElement('div');
            bubble.className = 'proc2s-ai-bubble';
            bubble.innerHTML = html;
            wrap.appendChild(bubble);

            if (actions && actions.length > 0) {
                const actWrap = document.createElement('div');
                actWrap.className = 'proc2s-ai-actions';
                actions.forEach(function(act) {
                    if (act.action === 'openCv') {
                        const btn = document.createElement('button');
                        btn.type = 'button';
                        btn.className = 'proc2s-ai-action-link';
                        btn.innerHTML = '<i class="' + act.icon + '"></i> ' + escapeHtml(act.label);
                        btn.addEventListener('click', function() {
                            if (typeof window.openDirectCvModal === 'function') {
                                toggleDrawer(false);
                                window.openDirectCvModal();
                            } else {
                                window.location.href = BASE + 'offres.html';
                            }
                        });
                        actWrap.appendChild(btn);
                    } else {
                        const a = document.createElement('a');
                        a.className = 'proc2s-ai-action-link' + (act.cls ? (' ' + act.cls) : '');
                        a.href = act.href;
                        if (act.target) {
                            a.target = act.target;
                            a.rel = 'noopener noreferrer';
                        }
                        a.innerHTML = '<i class="' + act.icon + '"></i> ' + escapeHtml(act.label);
                        actWrap.appendChild(a);
                    }
                });
                wrap.appendChild(actWrap);
            }

            messagesEl.appendChild(wrap);
            messagesEl.scrollTop = messagesEl.scrollHeight;
        }

        function appendUserMessage(text) {
            const wrap = document.createElement('div');
            wrap.className = 'proc2s-ai-msg user';

            const bubble = document.createElement('div');
            bubble.className = 'proc2s-ai-bubble';
            bubble.textContent = text;
            wrap.appendChild(bubble);

            messagesEl.appendChild(wrap);
            messagesEl.scrollTop = messagesEl.scrollHeight;
        }

        function resetChat() {
            const cur = UI_TEXT[getUiLang()];
            messagesEl.innerHTML = '';
            appendBotMessage(cur.welcome, []);
            renderChips();
        }

        function sendUserMessage(text) {
            const clean = String(text || '').trim();
            if (!clean) return;
            appendUserMessage(clean);
            inputEl.value = '';

            const typing = document.createElement('div');
            typing.className = 'proc2s-ai-typing';
            typing.innerHTML = '<span></span><span></span><span></span>';
            messagesEl.appendChild(typing);
            messagesEl.scrollTop = messagesEl.scrollHeight;

            setTimeout(function() {
                if (typing.parentNode) typing.parentNode.removeChild(typing);
                const reply = buildReply(clean);
                appendBotMessage(reply.html, reply.actions);
            }, 240);
        }

        function toggleDrawer(forceState) {
            const shouldOpen = typeof forceState === 'boolean' ? forceState : !drawer.classList.contains('open');
            drawer.classList.toggle('open', shouldOpen);
            drawer.setAttribute('aria-hidden', shouldOpen ? 'false' : 'true');
            launcher.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
            if (shouldOpen) {
                setTimeout(function() { inputEl.focus(); }, 120);
            }
        }

        function syncUiLanguage() {
            const cur = UI_TEXT[getUiLang()];
            const lbl = launcher.querySelector('.proc2s-ai-launcher-label');
            const titleEl = document.getElementById('proc2sAiTitle');
            const subEl = document.getElementById('proc2sAiSub');
            if (lbl) lbl.textContent = cur.launcher;
            if (titleEl) titleEl.textContent = cur.title;
            if (subEl) subEl.textContent = cur.sub;
            launcher.setAttribute('aria-label', cur.launcher);
            inputEl.placeholder = cur.placeholder;
            resetBtn.title = cur.resetTitle;
            closeBtn.title = cur.closeTitle;
            renderChips();
        }

        launcher.addEventListener('click', function() { toggleDrawer(); });
        closeBtn.addEventListener('click', function() { toggleDrawer(false); });
        resetBtn.addEventListener('click', resetChat);

        formEl.addEventListener('submit', function(e) {
            e.preventDefault();
            sendUserMessage(inputEl.value);
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && drawer.classList.contains('open')) {
                toggleDrawer(false);
            }
        });

        // Sync if user switches FR / EN on the page
        document.querySelectorAll('.lang-btn').forEach(function(btn) {
            btn.addEventListener('click', function() {
                setTimeout(syncUiLanguage, 30);
            });
        });

        resetChat();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAssistant);
    } else {
        initAssistant();
    }
})();

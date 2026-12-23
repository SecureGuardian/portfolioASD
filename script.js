
(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  const languageToggle = document.querySelector('.language-toggle');
  const savedTheme = localStorage.getItem('portfolio-theme');
  const savedLanguage = localStorage.getItem('portfolio-language');

  function applyTheme(theme) {
    const isLight = theme === 'light';
    root.dataset.theme = theme;
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.title = isLight ? 'Activer le mode sombre' : 'Activer le mode clair';
      themeToggle.querySelector('.theme-icon').textContent = isLight ? '☾' : '☀';
      themeToggle.querySelector('.theme-label').textContent = isLight ? 'Mode sombre' : 'Mode clair';
    }
  }

  const translations = {
    fr: {
      pageTitle: 'Abdellatif Rafiki | GRC, Cybersécurité & AI Security',
      description: 'Abdellatif Rafiki, expert GRC, cybersécurité et AI Security. Gouvernance, analyse de risques, conformité et sécurité de l’IA.',
      skip: 'Aller au contenu principal',
      homeAria: 'Retour à l’accueil',
      brandSmall: 'GRC · Cybersécurité · AI Security',
      menu: 'Ouvrir le menu',
      nav: ['Expertise', 'Méthode', 'Expérience', 'Études de cas', 'Rendez-vous', 'Contact'],
      availability: 'Échange professionnel',
      heroEyebrow: 'GOUVERNANCE · RISQUE · CONFORMITÉ',
      heroLine1: 'Maîtriser le risque numérique.',
      heroLine2: 'Sécuriser l’innovation.',
      heroLead: 'Expert GRC & Cybersécurité spécialisé dans l’AI-Augmented Security Governance, j’accompagne les organisations critiques dans la maîtrise de leurs risques, leur conformité et la sécurisation de leurs usages de l’intelligence artificielle.',
      heroButton: 'Découvrir mon expertise',
      contactButton: 'Me contacter',
      trust: [['13+', 'ans d’expérience'], ['ISO 27001', 'Lead Auditor'], ['3', 'secteurs critiques']],
      visualAria: 'Schéma des domaines d’expertise',
      introEyebrow: '01 / À PROPOS',
      introTitle: 'Transformer le risque en <span>décisions maîtrisées.</span>',
      intro: [
        'Expert en Gouvernance, Risque & Conformité, j’interviens dans des environnements bancaires, assurantiels, énergétiques et SaaS.',
        'Mon approche relie gouvernance de la sécurité, analyse de risques, conformité réglementaire et sécurité applicative. J’intègre également l’intelligence artificielle pour automatiser les analyses, améliorer le pilotage GRC et sécuriser les systèmes fondés sur les LLM et les pipelines ML.'
      ],
      expertiseEyebrow: '02 / DOMAINES D’INTERVENTION',
      expertiseTitle: 'Une expertise au service de la <span>résilience.</span>',
      expertiseNote: 'Des interventions orientées décision, conformité et réduction concrète de l’exposition au risque.',
      expertise: [
        ['Gouvernance GRC', 'SMSI, PSSI, tableaux de bord, KPIs, plans de remédiation et pilotage des audits de sécurité.'],
        ['Analyse de risques', 'Identification, scoring et traitement des risques avec EBIOS RM, MEHARI, STRIDE et Threat Modeling.'],
        ['AI Security & Governance', 'EU AI Act, ISO 42001, LLM Security, Prompt Injection, Shadow AI et automatisation GRC par l’IA.'],
        ['Conformité réglementaire', 'NIS2, DORA, RGPD, PCI-DSS, LPM et Privacy by Design, adaptés aux enjeux métiers et opérationnels.']
      ],
      skillsEyebrow: '03 / RÉFÉRENTIELS & OUTILS',
      skillsTitle: 'Des référentiels aux <span>outils opérationnels.</span>',
      skillsNote: 'Une pratique construite sur des référentiels reconnus et leur application dans des environnements critiques.',
      skillGroups: [
        ['Référentiels', 'ISO 27001 · ISO 27005 · EBIOS RM · MEHARI · NIST CSF · CIS Controls'],
        ['Réglementation', 'NIS2 · DORA · RGPD · PCI-DSS · LPM · Privacy by Design'],
        ['AI Security', 'EU AI Act · ISO 42001 · OWASP LLM · LLM Audit · Prompt Injection · Shadow AI'],
        ['Outils', 'Splunk · Nessus · Qualys · Burp Suite · Nmap · ServiceNow GRC · JIRA · Power BI']
      ],
      methodEyebrow: '04 / MÉTHODE',
      methodTitle: 'Une approche structurée, du risque à la <span>résilience.</span>',
      methodNote: 'Des missions cadrées pour relier les exigences de sécurité aux décisions métiers et aux résultats opérationnels.',
      method: [
        ['Comprendre', 'Contexte métier, actifs critiques, parties prenantes et exigences réglementaires.'],
        ['Évaluer', 'Scénarios de risques, écarts de conformité, menaces et niveau d’exposition.'],
        ['Sécuriser', 'Mesures de réduction du risque, Security by Design et plans de remédiation priorisés.'],
        ['Piloter', 'Indicateurs, preuves, comités de suivi et amélioration continue de la posture.']
      ],
      experienceEyebrow: '05 / EXPÉRIENCE',
      experienceTitle: 'Des environnements critiques, des <span>résultats concrets.</span>',
      experience: [
        ['Expert GRC & Sécurité Applicative · AI Integration Lead', 'Pilotage de la sécurité applicative de solutions SaaS, intégration de l’IA dans les analyses de risques, automatisation de la classification des risques et génération de rapports GRC.'],
        ['Ingénieur Sécurité GRC · Vulnerability & Risk Management', 'Management d’audits de sécurité, accompagnement des équipes infrastructure et applicatives, tableaux de bord Splunk et reporting des indicateurs de risque.'],
        ['Assistant RSSI · RGPD & Risk Management', 'Analyse de risques SaaS et Cloud, anonymisation des données personnelles, Privacy by Design et rédaction de Plans d’Assurance Sécurité.'],
        ['Ingénieur Sécurité · Assistant RSSI · Auditeur · AMO', 'Contrôle des habilitations administrateurs, audits applicatifs, référentiels de sécurité, plans de remédiation et automatisation des contrôles.'],
        ['Auditeur Sécurité · Pentest & Conformité Partenaires', 'Audits organisationnels, tests d’intrusion depuis Internet, rapports de failles et refonte des politiques de sécurité partenaires.']
      ],
      casesEyebrow: '06 / ÉTUDES DE CAS',
      casesTitle: 'Des sujets de sécurité liés aux <span>enjeux métiers.</span>',
      casesNote: 'Les descriptions sont volontairement génériques afin de préserver la confidentialité des organisations accompagnées.',
      cases: [
        ['AI SECURITY', 'GRC augmentée par l’IA', 'Automatisation de la classification des risques et de la génération de rapports GRC avec intégration d’un framework de gestion des risques IA.', 'Voir le contexte'],
        ['SAAS SECURITY', 'Security by Design SaaS', 'Validation des exigences de sécurité dès la conception et pilotage des audits internes, externes et fournisseurs.', 'Voir le contexte'],
        ['PRIVACY', 'Anonymisation et RGPD', 'Pilotage de l’anonymisation des données personnelles, Privacy by Design et sécurisation des fournisseurs SaaS.', 'Voir le contexte'],
        ['PILOTAGE DU RISQUE', 'Dashboards et détection ML', 'Tableaux de bord Splunk, suivi des indicateurs de risque et détection d’anomalies comportementales.', 'Voir le contexte']
      ],
      credentialsEyebrow: '07 / CERTIFICATIONS & FORMATION',
      credentialsTitle: 'Des bases solides pour <span>inspirer confiance.</span>',
      credentialsNote: 'Les certifications obtenues et les formations suivies sont présentées séparément pour rester transparent sur leur statut.',
      certifications: 'Certifications',
      education: 'Formations & parcours',
      contactEyebrow: '08 / CONTACT',
      contactTitle: 'Un enjeu de sécurité ou de conformité ?<br><span>Échangeons.</span>',
      contactText: 'Pour une mission GRC, une analyse de risques, un besoin de conformité ou un sujet AI Security, vous pouvez me contacter directement.',
      name: 'Nom', email: 'E-mail', phone: 'Téléphone', contactChoice: 'Canal de contact souhaité', emailOption: 'E-mail', smsOption: 'SMS', message: 'Message', honeypot: 'Ne pas remplir', send: 'Envoyer la demande', confidential: 'Votre message sera traité de manière confidentielle.', status: { email: 'Votre demande a été envoyée par e-mail.', sms: 'Votre demande a été transmise par SMS.', email_error: 'Impossible d’envoyer l’e-mail.', sms_error: 'Impossible d’envoyer le SMS.' },
      bookingEyebrow: '09 / RENDEZ-VOUS',
      bookingTitle: 'Un échange clair, un <span>créneau simple.</span>',
      bookingText: 'Choisissez un créneau de 30 minutes pour discuter de vos besoins en GRC, analyse de risques, conformité ou AI Security.',
      bookingButton: 'Choisir un créneau', bookingAria: 'Informations du rendez-vous',
      footerLegal: 'Mentions légales', footerPrivacy: 'Confidentialité', footerSecurity: 'Security', footerTop: 'Retour en haut ↑',
      dialogEyebrow: 'ÉTUDE DE CAS', dialogClose: 'Fermer', dialogNote: 'Les détails opérationnels et les résultats chiffrés ne sont pas publiés afin de respecter la confidentialité des organisations accompagnées.',
      dialogCases: {
        ai: ['GRC augmentée par l’IA', 'Mise en place d’une approche combinant analyse de risques, classification assistée par LLM et génération de livrables GRC. L’objectif est d’améliorer la vitesse de traitement tout en conservant une validation humaine et une traçabilité des décisions.', ['AI GRC', 'LLM Security', 'EU AI Act', 'Risk Framework']],
        saas: ['Security by Design pour solutions SaaS', 'Intégration des exigences de sécurité en amont des projets SaaS, revue des mesures proposées, pilotage des audits et validation des Plans d’Assurance Sécurité des prestataires.', ['SaaS', 'Security by Design', 'Audit', 'ISO 27001']],
        rgpd: ['Anonymisation des données et RGPD', 'Pilotage d’un projet d’anonymisation des données personnelles, mise en œuvre du Privacy by Design et accompagnement des équipes dans un cadre Agile.', ['RGPD', 'Privacy by Design', 'Anonymisation', 'Agile']],
        soc: ['Dashboards sécurité et détection ML', 'Construction de tableaux de bord de sécurité et suivi des indicateurs de risque, avec exploitation de la détection d’anomalies comportementales pour faciliter le pilotage des plans d’action.', ['Splunk', 'SIEM', 'KRI', 'Machine Learning']]
      }
    },
    en: {
      pageTitle: 'Abdellatif Rafiki | GRC, Cybersecurity & AI Security',
      description: 'Abdellatif Rafiki, GRC, cybersecurity and AI Security expert. Governance, risk assessment, compliance and AI security.',
      skip: 'Skip to main content', homeAria: 'Back to homepage', brandSmall: 'GRC · Cybersecurity · AI Security', menu: 'Open menu',
      nav: ['Expertise', 'Approach', 'Experience', 'Case studies', 'Book a call', 'Contact'], availability: 'Professional discussion',
      heroEyebrow: 'GOVERNANCE · RISK · COMPLIANCE', heroLine1: 'Master digital risk.', heroLine2: 'Secure innovation.',
      heroLead: 'GRC & Cybersecurity expert specialized in AI-Augmented Security Governance, I help critical organizations manage risk, meet compliance requirements and secure their use of artificial intelligence.', heroButton: 'Discover my expertise', contactButton: 'Get in touch',
      trust: [['13+', 'years of experience'], ['ISO 27001', 'Lead Auditor'], ['3', 'critical sectors']], visualAria: 'Expertise domains diagram',
      introEyebrow: '01 / ABOUT', introTitle: 'Turning risk into <span>controlled decisions.</span>', intro: ['GRC expert working across banking, insurance, energy and SaaS environments.', 'My approach connects security governance, risk assessment, regulatory compliance and application security. I also use artificial intelligence to automate analysis, improve GRC oversight and secure systems built on LLMs and ML pipelines.'],
      expertiseEyebrow: '02 / AREAS OF EXPERTISE', expertiseTitle: 'Expertise focused on <span>resilience.</span>', expertiseNote: 'Decision-oriented engagements focused on compliance and the concrete reduction of risk exposure.', expertise: [['GRC Governance', 'ISMS, security policies, dashboards, KPIs, remediation plans and security audit management.'], ['Risk Assessment', 'Risk identification, scoring and treatment using EBIOS RM, MEHARI, STRIDE and Threat Modeling.'], ['AI Security & Governance', 'EU AI Act, ISO 42001, LLM Security, Prompt Injection, Shadow AI and AI-powered GRC automation.'], ['Regulatory Compliance', 'NIS2, DORA, GDPR, PCI-DSS, LPM and Privacy by Design, aligned with business and operational needs.']],
      skillsEyebrow: '03 / FRAMEWORKS & TOOLS', skillsTitle: 'From frameworks to <span>operational tools.</span>', skillsNote: 'A practice built on recognized frameworks and their application in critical environments.', skillGroups: [['Frameworks', 'ISO 27001 · ISO 27005 · EBIOS RM · MEHARI · NIST CSF · CIS Controls'], ['Regulation', 'NIS2 · DORA · GDPR · PCI-DSS · LPM · Privacy by Design'], ['AI Security', 'EU AI Act · ISO 42001 · OWASP LLM · LLM Audit · Prompt Injection · Shadow AI'], ['Tools', 'Splunk · Nessus · Qualys · Burp Suite · Nmap · ServiceNow GRC · JIRA · Power BI']],
      methodEyebrow: '04 / APPROACH', methodTitle: 'A structured approach, from risk to <span>resilience.</span>', methodNote: 'Clearly framed engagements that connect security requirements to business decisions and operational outcomes.', method: [['Understand', 'Business context, critical assets, stakeholders and regulatory requirements.'], ['Assess', 'Risk scenarios, compliance gaps, threats and level of exposure.'], ['Secure', 'Risk reduction measures, Security by Design and prioritized remediation plans.'], ['Steer', 'Indicators, evidence, steering committees and continuous posture improvement.']],
      experienceEyebrow: '05 / EXPERIENCE', experienceTitle: 'Critical environments, <span>concrete outcomes.</span>', experience: [['GRC & Application Security Expert · AI Integration Lead', 'Leading application security for SaaS solutions, integrating AI into risk assessments, automating risk classification and generating GRC reports.'], ['GRC Security Engineer · Vulnerability & Risk Management', 'Managing security audits, supporting infrastructure and application teams, building Splunk dashboards and reporting risk indicators.'], ['Deputy CISO Assistant · GDPR & Risk Management', 'SaaS and Cloud risk assessment, personal data anonymization, Privacy by Design and drafting Security Assurance Plans.'], ['Security Engineer · CISO Assistant · Auditor · PMO', 'Administrative access reviews, application audits, security frameworks, remediation plans and control automation.'], ['Security Auditor · Pentesting & Partner Compliance', 'Organizational audits, Internet-facing penetration tests, vulnerability reporting and redesign of partner security policies.']],
      casesEyebrow: '06 / CASE STUDIES', casesTitle: 'Security topics connected to <span>business challenges.</span>', casesNote: 'Descriptions are intentionally generic to protect the confidentiality of the organizations supported.', cases: [['AI SECURITY', 'AI-augmented GRC', 'Automating risk classification and GRC report generation with an AI risk management framework.', 'View context'], ['SAAS SECURITY', 'Security by Design for SaaS', 'Validating security requirements from the design stage and managing internal, external and supplier audits.', 'View context'], ['PRIVACY', 'Anonymization and GDPR', 'Leading personal data anonymization, Privacy by Design and SaaS supplier security.', 'View context'], ['RISK MANAGEMENT', 'Dashboards and ML detection', 'Splunk dashboards, risk indicator tracking and behavioral anomaly detection.', 'View context']],
      credentialsEyebrow: '07 / CERTIFICATIONS & EDUCATION', credentialsTitle: 'Solid foundations to <span>build trust.</span>', credentialsNote: 'Certifications and education are shown separately to keep their status transparent.', certifications: 'Certifications', education: 'Education & background',
      contactEyebrow: '08 / CONTACT', contactTitle: 'A security or compliance challenge?<br><span>Let’s talk.</span>', contactText: 'For a GRC engagement, risk assessment, compliance need or AI Security topic, you can contact me directly.', name: 'Name', email: 'Email', phone: 'Phone', contactChoice: 'Preferred contact channel', emailOption: 'Email', smsOption: 'SMS', message: 'Message', honeypot: 'Do not fill in', send: 'Send request', confidential: 'Your message will be handled confidentially.', status: { email: 'Your request was sent by email.', sms: 'Your request was sent by SMS.', email_error: 'The email could not be sent.', sms_error: 'The SMS could not be sent.' },
      bookingEyebrow: '09 / BOOK A CALL', bookingTitle: 'A clear conversation, a <span>simple slot.</span>', bookingText: 'Choose a 30-minute slot to discuss your GRC, risk assessment, compliance or AI Security needs.', bookingButton: 'Choose a slot', bookingAria: 'Booking information',
      footerLegal: 'Legal notice', footerPrivacy: 'Privacy', footerSecurity: 'Security', footerTop: 'Back to top ↑', dialogEyebrow: 'CASE STUDY', dialogClose: 'Close', dialogNote: 'Operational details and quantified results are not published to protect the confidentiality of the organizations supported.',
      dialogCases: { ai: ['AI-augmented GRC', 'A combined approach using risk assessment, LLM-assisted classification and GRC deliverable generation. The goal is to improve processing speed while preserving human validation and decision traceability.', ['AI GRC', 'LLM Security', 'EU AI Act', 'Risk Framework']], saas: ['Security by Design for SaaS solutions', 'Integrating security requirements early in SaaS projects, reviewing proposed controls, managing audits and validating supplier Security Assurance Plans.', ['SaaS', 'Security by Design', 'Audit', 'ISO 27001']], rgpd: ['Data anonymization and GDPR', 'Leading a personal data anonymization project, implementing Privacy by Design and supporting teams in an Agile environment.', ['GDPR', 'Privacy by Design', 'Anonymization', 'Agile']], soc: ['Security dashboards and ML detection', 'Building security dashboards and tracking risk indicators, using behavioral anomaly detection to support action-plan steering.', ['Splunk', 'SIEM', 'KRI', 'Machine Learning']] }
    }
  };

  function setText(selector, value, html = false) {
    const element = document.querySelector(selector);
    if (element) html ? element.innerHTML = value : element.textContent = value;
  }

  function setAllText(selector, values) {
    document.querySelectorAll(selector).forEach((element, index) => {
      if (values[index] !== undefined) element.textContent = values[index];
    });
  }

  function applyLanguage(language) {
    const t = translations[language] || translations.fr;
    const isEnglish = language === 'en';
    document.documentElement.lang = language;
    document.title = t.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description);
    document.querySelector('.skip-link').textContent = t.skip;
    document.querySelector('.brand').setAttribute('aria-label', t.homeAria);
    setText('.brand small', t.brandSmall);
    setText('.menu-toggle .sr-only', t.menu);
    setAllText('.main-nav a', t.nav);
    setLastText('.availability', t.availability);
    setText('.hero-copy .eyebrow', t.heroEyebrow);
    setText('.hero h1 .hero-line', t.heroLine1);
    setText('.hero h1 span:nth-of-type(2)', t.heroLine2);
    setText('.hero-lead', t.heroLead);
    setButtonText('.hero-actions .button-primary', t.heroButton);
    setText('.hero-actions .button-ghost', t.contactButton);
    setAllText('.trust-row strong', t.trust.map(item => item[0]));
    setAllText('.trust-row span', t.trust.map(item => item[1]));
    document.querySelector('.hero-visual')?.setAttribute('aria-label', t.visualAria);

    setText('#a-propos .eyebrow', t.introEyebrow);
    setText('#a-propos h2', t.introTitle, true);
    setAllText('#a-propos .intro-copy > p', t.intro);
    setText('#expertise .eyebrow', t.expertiseEyebrow);
    setText('#expertise h2', t.expertiseTitle, true);
    setText('#expertise .section-note', t.expertiseNote);
    document.querySelectorAll('.expertise-card').forEach((card, i) => { setTextWithin(card, 'h3', t.expertise[i][0]); setTextWithin(card, 'p', t.expertise[i][1]); });
    setText('.skills-section .eyebrow', t.skillsEyebrow);
    setText('.skills-section h2', t.skillsTitle, true);
    setText('.skills-section .muted-copy', t.skillsNote);
    document.querySelectorAll('.skill-group').forEach((group, i) => { setTextWithin(group, 'strong', t.skillGroups[i][0]); setTextWithin(group, 'p', t.skillGroups[i][1]); });
    setText('#methode .eyebrow', t.methodEyebrow);
    setText('#methode h2', t.methodTitle, true);
    setText('#methode .section-note', t.methodNote);
    document.querySelectorAll('.method-step').forEach((step, i) => { setTextWithin(step, 'h3', t.method[i][0]); setTextWithin(step, 'p', t.method[i][1]); });
    setText('#experience .eyebrow', t.experienceEyebrow);
    setText('#experience h2', t.experienceTitle, true);
    document.querySelectorAll('.timeline-content').forEach((item, i) => { setTextWithin(item, '.role', t.experience[i][0]); setTextWithin(item, 'p:not(.role)', t.experience[i][1]); });
    setText('#etudes-de-cas .eyebrow', t.casesEyebrow);
    setText('#etudes-de-cas h2', t.casesTitle, true);
    setText('#etudes-de-cas .section-note', t.casesNote);
    document.querySelectorAll('.case-card').forEach((card, i) => { setTextWithin(card, '.case-kicker', t.cases[i][0]); setTextWithin(card, 'h3', t.cases[i][1]); setTextWithin(card, '.case-body > p:not(.case-kicker)', t.cases[i][2]); setButtonTextWithin(card, '.case-button', t.cases[i][3]); });
    setText('.credentials-section .eyebrow', t.credentialsEyebrow);
    setText('.credentials-section h2', t.credentialsTitle, true);
    setText('.credentials-section .section-note', t.credentialsNote);
    setAllText('.credential-column > h3', [t.certifications, t.education]);
    setText('#contact .eyebrow', t.contactEyebrow);
    setText('#contact h2', t.contactTitle, true);
    setText('#contact .contact-panel > div:first-child p:not(.eyebrow)', t.contactText);
    setAllText('.contact-form > label:not(.honeypot)', [t.name, t.email, t.phone, t.message]);
    setText('.contact-choice legend', t.contactChoice);
    setText('.email-choice span', t.emailOption);
    setText('.sms-choice span', t.smsOption);
    setFirstText('.honeypot', t.honeypot);
    setButtonText('.contact-form .button', t.send);
    renderFormStatus(t);
    setText('.form-note', t.confidential);
    setText('#rendez-vous .eyebrow', t.bookingEyebrow);
    setText('#rendez-vous h2', t.bookingTitle, true);
    setText('#rendez-vous .booking-content > p:not(.eyebrow)', t.bookingText);
    document.querySelector('.booking-details')?.setAttribute('aria-label', t.bookingAria);
    setButtonText('#rendez-vous .button', t.bookingButton);
    setAllText('.footer-links a', [t.footerLegal, t.footerPrivacy, t.footerSecurity, t.footerTop]);
    setText('.dialog-inner .eyebrow', t.dialogEyebrow);
    document.querySelector('.dialog-close')?.setAttribute('aria-label', t.dialogClose);
    setText('.dialog-note', t.dialogNote);
    if (languageToggle) {
      languageToggle.querySelector('span').textContent = isEnglish ? 'FR' : 'EN';
      languageToggle.title = isEnglish ? 'Français' : 'English';
      languageToggle.setAttribute('aria-label', isEnglish ? 'Passer en français' : 'Switch to English');
    }
    localStorage.setItem('portfolio-language', language);
  }

  function renderFormStatus(t) {
    const status = document.querySelector('#form-status');
    const result = new URLSearchParams(window.location.search).get('sent');
    if (!status || !result || !t.status[result]) return;
    status.hidden = false;
    status.textContent = t.status[result];
    status.classList.remove('form-status-success', 'form-status-error');
    status.classList.add(result.endsWith('_error') ? 'form-status-error' : 'form-status-success');
  }

  function setTextWithin(parent, selector, value) {
    const element = parent.querySelector(selector);
    if (element) element.textContent = value;
  }

  function setButtonText(selector, value) {
    const element = document.querySelector(selector);
    if (!element) return;
    const icon = element.querySelector('[aria-hidden="true"]');
    element.textContent = value + ' ';
    if (icon) element.appendChild(icon);
  }

  function setButtonTextWithin(parent, selector, value) {
    const element = parent.querySelector(selector);
    if (!element) return;
    const icon = element.querySelector('[aria-hidden="true"]');
    element.textContent = value + ' ';
    if (icon) element.appendChild(icon);
  }

  function setLastText(selector, value) {
    const element = document.querySelector(selector);
    if (!element) return;
    const textNode = [...element.childNodes].reverse().find(node => node.nodeType === Node.TEXT_NODE);
    if (textNode) textNode.nodeValue = `\n        ${value}\n      `;
  }

  function setFirstText(selector, value) {
    const element = document.querySelector(selector);
    if (!element) return;
    const textNode = [...element.childNodes].find(node => node.nodeType === Node.TEXT_NODE);
    if (textNode) textNode.nodeValue = value + ' ';
  }

  applyTheme(savedTheme || 'dark');
  applyLanguage(savedLanguage || (navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'fr'));

  themeToggle?.addEventListener('click', () => applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light'));
  languageToggle?.addEventListener('click', () => applyLanguage(document.documentElement.lang === 'en' ? 'fr' : 'en'));

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  const year = document.querySelector('#current-year');
  const dialog = document.querySelector('#case-dialog');
  const dialogTitle = document.querySelector('#dialog-title');
  const dialogText = document.querySelector('#dialog-text');
  const dialogTags = document.querySelector('#dialog-tags');
  const closeButton = document.querySelector('.dialog-close');

  if (year) year.textContent = new Date().getFullYear();

  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));

  document.querySelectorAll('.case-button').forEach(button => button.addEventListener('click', () => {
    const item = translations[document.documentElement.lang]?.dialogCases?.[button.dataset.case] || translations.fr.dialogCases[button.dataset.case];
    if (!item || !dialog) return;
    dialogTitle.textContent = item[0];
    dialogText.textContent = item[1];
    dialogTags.replaceChildren(...item[2].map(tag => { const element = document.createElement('span'); element.textContent = tag; return element; }));
    dialog.showModal();
  }));
  closeButton?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
})();

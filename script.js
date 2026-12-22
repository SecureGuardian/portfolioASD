(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  const year = document.querySelector('#current-year');
  const dialog = document.querySelector('#case-dialog');
  const dialogTitle = document.querySelector('#dialog-title');
  const dialogText = document.querySelector('#dialog-text');
  const dialogTags = document.querySelector('#dialog-tags');
  const closeButton = document.querySelector('.dialog-close');

  const cases = {
    ai: {
      title: 'GRC augmentée par l’IA',
      text: 'Mise en place d’une approche combinant analyse de risques, classification assistée par LLM et génération de livrables GRC. L’objectif est d’améliorer la vitesse de traitement tout en conservant une validation humaine et une traçabilité des décisions.',
      tags: ['AI GRC', 'LLM Security', 'EU AI Act', 'Risk Framework']
    },
    saas: {
      title: 'Security by Design pour solutions SaaS',
      text: 'Intégration des exigences de sécurité en amont des projets SaaS, revue des mesures proposées, pilotage des audits et validation des Plans d’Assurance Sécurité des prestataires.',
      tags: ['SaaS', 'Security by Design', 'Audit', 'ISO 27001']
    },
    rgpd: {
      title: 'Anonymisation des données et RGPD',
      text: 'Pilotage d’un projet d’anonymisation des données personnelles, mise en œuvre du Privacy by Design et accompagnement des équipes dans un cadre Agile.',
      tags: ['RGPD', 'Privacy by Design', 'Anonymisation', 'Agile']
    },
    soc: {
      title: 'Dashboards sécurité et détection ML',
      text: 'Construction de tableaux de bord de sécurité et suivi des indicateurs de risque, avec exploitation de la détection d’anomalies comportementales pour faciliter le pilotage des plans d’action.',
      tags: ['Splunk', 'SIEM', 'KRI', 'Machine Learning']
    }
  };

  if (year) year.textContent = new Date().getFullYear();

  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton?.setAttribute('aria-expanded', 'false');
    });
  });

  document.querySelectorAll('.case-button').forEach((button) => {
    button.addEventListener('click', () => {
      const item = cases[button.dataset.case];
      if (!item || !dialog) return;
      dialogTitle.textContent = item.title;
      dialogText.textContent = item.text;
      dialogTags.replaceChildren(...item.tags.map((tag) => {
        const element = document.createElement('span');
        element.textContent = tag;
        return element;
      }));
      dialog.showModal();
    });
  });

  closeButton?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
})();

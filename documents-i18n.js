(() => {
  const data = {
    ru: {
      title: "Документы кооператива «Коло»",
      eyebrow: "Уставной пакет",
      intro: "Основные документы для регистрации, управления, приема участников, финансовой прозрачности и этического взаимодействия внутри кооператива.",
      nav: ["Документы", "Состав пакета", "Как использовать"],
      overviewTitle: "Состав пакета документов",
      fileOpen: "Открыть документ",
      useTitle: "Как использовать документы",
      open: "Открыть документ",
      footer: "Документы кооператива",
      home: "На главную",
      cards: [
        ["Статут", "Базовый учредительный документ: цели, членство, органы управления, имущество, отчетность, реорганизация и ликвидация.", "docs/statute.html"],
        ["Протокол учредительного собрания", "Фиксирует решение о создании кооператива, утверждении Статута, взносах и первом составе органов управления.", "docs/founding-protocol.html"],
        ["Регламенты", "Внутренний распорядок, финансовый регламент, Совет представителей и расширенное Положение о Фонде поддержки талантов.", "docs/internal-regulations.html"],
        ["Финансовый регламент", "Источники финансирования, бюджет, взносы, распределение прибыли, отчетность и финансовый контроль.", "docs/financial-regulations.html"],
        ["Фонд поддержки талантов", "Микрогранты, беспроцентные займы, обучение, критерии отбора проектов и отчетность получателей.", "docs/talent-fund.html"],
        ["Заявление о вступлении", "Форма для новых участников: личные данные, направление участия, согласие со Статутом и правилами кооператива.", "docs/membership-application.html"],
        ["Кодекс этики", "Принципы уважения, честности, взаимопомощи, ответственности, недискриминации и экологичного отношения к делу.", "docs/code-of-ethics.html"]
      ],
      overview: [
        ["Статут", "Описывает правовую основу кооператива, миссию, членство, Совет представителей, Правление, ревизию, имущество и порядок изменения документов."],
        ["Протокол", "Используется для учредительного собрания и внутреннего архива. В нем указываются учредители, повестка, решения и подписи."],
        ["Регламент внутреннего распорядка", "Определяет правила членства, собраний, финансовой дисциплины, использования ресурсов и урегулирования конфликтов."],
        ["Финансовый регламент", "Фиксирует источники финансирования, бюджет, взносы, распределение прибыли, отчетность и контроль."],
        ["Фонд поддержки талантов", "Регулирует микрогранты, беспроцентные займы, обучение, критерии отбора проектов и отчетность получателей."],
        ["Заявление и Кодекс этики", "Помогают принимать новых участников прозрачно и поддерживать общие ценности сообщества."]
      ],
      use: [
        ["Для регистрации", "Статут, протокол учредительного собрания и список учредителей готовятся как основной пакет для юридической проверки и регистрации."],
        ["Для управления", "Регламенты помогают Совету представителей, Правлению и ревизионной комиссии принимать решения по понятным правилам."],
        ["Для участников", "Заявление, Кодекс этики и правила Фонда делают вступление, поддержку проектов и взаимодействие внутри сообщества прозрачными."]
      ],
      calloutTitle: "Важно для подачи в Швейцарии",
      calloutText: "Перед официальной регистрацией документы нужно проверить у юриста или Treuhand-специалиста с учетом кантона регистрации.",
      calloutLink: "Открыть управление"
    },
    uk: {
      title: "Документи кооперативу «Коло»",
      eyebrow: "Статутний пакет",
      intro: "Основні документи для реєстрації, управління, прийому учасників, фінансової прозорості та етичної взаємодії всередині кооперативу.",
      nav: ["Документи", "Склад пакета", "Як використовувати"],
      overviewTitle: "Склад пакета документів",
      fileOpen: "Відкрити документ",
      useTitle: "Як використовувати документи",
      open: "Відкрити документ",
      footer: "Документи кооперативу",
      home: "На головну",
      cards: [
        ["Статут", "Базовий установчий документ: цілі, членство, органи управління, майно, звітність, реорганізація та ліквідація.", "docs/statute.html"],
        ["Протокол установчих зборів", "Фіксує рішення про створення кооперативу, затвердження Статуту, внески та перший склад органів управління.", "docs/founding-protocol.html"],
        ["Регламенти", "Внутрішній порядок, фінансовий регламент, Рада представників і розширене Положення про Фонд підтримки талантів.", "docs/internal-regulations.html"],
        ["Фінансовий регламент", "Джерела фінансування, бюджет, внески, розподіл прибутку, звітність і фінансовий контроль.", "docs/financial-regulations.html"],
        ["Фонд підтримки талантів", "Мікрогранти, безвідсоткові позики, навчання, критерії відбору проєктів і звітність отримувачів.", "docs/talent-fund.html"],
        ["Заява про вступ", "Форма для нових учасників: особисті дані, напрям участі, згода зі Статутом і правилами кооперативу.", "docs/membership-application.html"],
        ["Кодекс етики", "Принципи поваги, чесності, взаємодопомоги, відповідальності, недискримінації та екологічного ставлення до справи.", "docs/code-of-ethics.html"]
      ],
      overview: [
        ["Статут", "Описує правову основу кооперативу, місію, членство, Раду представників, Правління, ревізію, майно та порядок зміни документів."],
        ["Протокол", "Використовується для установчих зборів і внутрішнього архіву. У ньому зазначаються засновники, порядок денний, рішення та підписи."],
        ["Регламент внутрішнього порядку", "Визначає правила членства, зборів, фінансової дисципліни, використання ресурсів і врегулювання конфліктів."],
        ["Фінансовий регламент", "Фіксує джерела фінансування, бюджет, внески, розподіл прибутку, звітність і контроль."],
        ["Фонд підтримки талантів", "Регулює мікрогранти, безвідсоткові позики, навчання, критерії відбору проєктів і звітність отримувачів."],
        ["Заява і Кодекс етики", "Допомагають приймати нових учасників прозоро і підтримувати спільні цінності."]
      ],
      use: [
        ["Для реєстрації", "Статут, протокол установчих зборів і список засновників готуються як основний пакет для юридичної перевірки та реєстрації."],
        ["Для управління", "Регламенти допомагають Раді представників, Правлінню і ревізійній комісії ухвалювати рішення за зрозумілими правилами."],
        ["Для учасників", "Заява, Кодекс етики і правила Фонду роблять вступ, підтримку проєктів і взаємодію прозорими."]
      ],
      calloutTitle: "Важливо для подання у Швейцарії",
      calloutText: "Перед офіційною реєстрацією документи потрібно перевірити у юриста або Treuhand-фахівця з урахуванням кантону реєстрації.",
      calloutLink: "Відкрити управління"
    },
    en: {
      title: "Kolo Cooperative Documents",
      eyebrow: "Constitutional Package",
      intro: "Core documents for registration, governance, member admission, financial transparency, and ethical cooperation inside the cooperative.",
      nav: ["Documents", "Package", "How to use"],
      overviewTitle: "Document Package",
      fileOpen: "Open document",
      useTitle: "How to Use the Documents",
      open: "Open document",
      footer: "Cooperative documents",
      home: "Home",
      cards: [
        ["Statutes", "The founding document: goals, membership, governing bodies, property, reporting, reorganization, and liquidation.", "docs/statute.html"],
        ["Founding Meeting Minutes", "Records the decision to create the cooperative, approve the statutes, set contributions, and elect first governing bodies.", "docs/founding-protocol.html"],
        ["Regulations", "Internal rules, financial regulation, Council of Representatives, and expanded Talent Support Fund regulation.", "docs/internal-regulations.html"],
        ["Financial Regulation", "Funding sources, budget, contributions, profit allocation, reporting, and financial control.", "docs/financial-regulations.html"],
        ["Talent Support Fund", "Micro-grants, interest-free loans, training, project selection criteria, and recipient reporting.", "docs/talent-fund.html"],
        ["Membership Application", "Form for new members: personal data, participation area, and consent to the statutes and cooperative rules.", "docs/membership-application.html"],
        ["Code of Ethics", "Principles of respect, honesty, mutual support, responsibility, non-discrimination, and sustainable conduct.", "docs/code-of-ethics.html"]
      ],
      overview: [
        ["Statutes", "Describe the legal basis, mission, membership, Council of Representatives, Board, audit, property, and amendment procedure."],
        ["Minutes", "Used for the founding meeting and internal archive. They include founders, agenda, resolutions, and signatures."],
        ["Internal Rules", "Define membership rules, meetings, financial discipline, use of resources, and conflict resolution."],
        ["Financial Regulation", "Sets sources of funding, budget, contributions, profit allocation, reporting, and control."],
        ["Talent Support Fund", "Regulates micro-grants, interest-free loans, training, project selection criteria, and recipient reporting."],
        ["Application and Code of Ethics", "Help admit new members transparently and maintain shared community values."]
      ],
      use: [
        ["For Registration", "The statutes, founding minutes, and founders list form the core package for legal review and registration."],
        ["For Governance", "Regulations help the Council of Representatives, Board, and audit body make decisions under clear rules."],
        ["For Members", "The application, Code of Ethics, and Fund rules make joining, project support, and cooperation transparent."]
      ],
      calloutTitle: "Important for Swiss filing",
      calloutText: "Before official registration, the documents should be reviewed by a lawyer or Treuhand specialist for the chosen canton.",
      calloutLink: "Open governance"
    },
    de: {
      title: "Dokumente der Genossenschaft «Kolo»",
      eyebrow: "Statutarisches Paket",
      intro: "Zentrale Dokumente für Registrierung, Governance, Aufnahme von Mitgliedern, finanzielle Transparenz und ethische Zusammenarbeit.",
      nav: ["Dokumente", "Paketinhalt", "Verwendung"],
      overviewTitle: "Inhalt des Dokumentenpakets",
      fileOpen: "Dokument öffnen",
      useTitle: "Verwendung der Dokumente",
      open: "Dokument öffnen",
      footer: "Dokumente der Genossenschaft",
      home: "Zur Startseite",
      cards: [
        ["Statuten", "Grundlegendes Gründungsdokument: Ziele, Mitgliedschaft, Organe, Vermögen, Berichte, Reorganisation und Auflösung.", "docs/statute.html"],
        ["Protokoll der Gründungsversammlung", "Hält Gründung, Genehmigung der Statuten, Beiträge und erste Zusammensetzung der Organe fest.", "docs/founding-protocol.html"],
        ["Reglemente", "Interne Ordnung, Finanzreglement, Vertreterrat und erweitertes Reglement des Talentförderfonds.", "docs/internal-regulations.html"],
        ["Finanzreglement", "Finanzierungsquellen, Budget, Beiträge, Gewinnverwendung, Berichterstattung und Kontrolle.", "docs/financial-regulations.html"],
        ["Talentförderfonds", "Mikrobeiträge, zinslose Darlehen, Ausbildung, Auswahlkriterien und Berichtspflichten.", "docs/talent-fund.html"],
        ["Beitrittserklärung", "Formular für neue Mitglieder: persönliche Daten, Tätigkeitsbereich und Zustimmung zu Statuten und Regeln.", "docs/membership-application.html"],
        ["Ethik-Kodex", "Grundsätze von Respekt, Ehrlichkeit, gegenseitiger Hilfe, Verantwortung, Nichtdiskriminierung und Nachhaltigkeit.", "docs/code-of-ethics.html"]
      ],
      overview: [
        ["Statuten", "Beschreiben Rechtsgrundlage, Mission, Mitgliedschaft, Vertreterrat, Vorstand, Revision, Vermögen und Änderungsverfahren."],
        ["Protokoll", "Dient der Gründungsversammlung und dem Archiv. Es enthält Gründer, Traktanden, Beschlüsse und Unterschriften."],
        ["Interne Ordnung", "Regelt Mitgliedschaft, Sitzungen, finanzielle Disziplin, Ressourcennutzung und Konfliktlösung."],
        ["Finanzreglement", "Regelt Finanzierungsquellen, Budget, Beiträge, Gewinnverwendung, Berichterstattung und Kontrolle."],
        ["Talentförderfonds", "Regelt Mikrobeiträge, zinslose Darlehen, Ausbildung, Auswahlkriterien und Berichtspflichten."],
        ["Beitritt und Ethik-Kodex", "Sichern transparente Aufnahme neuer Mitglieder und gemeinsame Werte."]
      ],
      use: [
        ["Für die Registrierung", "Statuten, Gründungsprotokoll und Gründerliste bilden das Kernpaket für Prüfung und Registrierung."],
        ["Für die Verwaltung", "Reglemente helfen Vertreterrat, Vorstand und Revision, Entscheidungen nach klaren Regeln zu treffen."],
        ["Für Mitglieder", "Beitrittserklärung, Ethik-Kodex und Fondsregeln machen Aufnahme, Förderung und Zusammenarbeit transparent."]
      ],
      calloutTitle: "Wichtig für die Einreichung in der Schweiz",
      calloutText: "Vor der offiziellen Registrierung sollten die Dokumente durch eine juristische Fachperson oder Treuhandstelle geprüft werden.",
      calloutLink: "Governance öffnen"
    },
    fr: {
      title: "Documents de la coopérative «Kolo»",
      eyebrow: "Dossier statutaire",
      intro: "Documents essentiels pour l’enregistrement, la gouvernance, l’admission des membres, la transparence financière et l’éthique interne.",
      nav: ["Documents", "Dossier", "Utilisation"],
      overviewTitle: "Composition du dossier",
      fileOpen: "Ouvrir le document",
      useTitle: "Utilisation des documents",
      open: "Ouvrir le document",
      footer: "Documents de la coopérative",
      home: "Accueil",
      cards: [
        ["Statuts", "Document fondateur : objectifs, adhésion, organes, patrimoine, rapports, réorganisation et dissolution.", "docs/statute.html"],
        ["Procès-verbal fondateur", "Consigne la création, l’approbation des statuts, les contributions et les premiers organes.", "docs/founding-protocol.html"],
        ["Règlements", "Règles internes, règlement financier, Conseil des représentants et règlement du Fonds des talents.", "docs/internal-regulations.html"],
        ["Règlement financier", "Sources de financement, budget, contributions, affectation du bénéfice, rapports et contrôle financier.", "docs/financial-regulations.html"],
        ["Fonds des talents", "Micro-subventions, prêts sans intérêt, formation, critères de sélection et rapports des bénéficiaires.", "docs/talent-fund.html"],
        ["Demande d’adhésion", "Formulaire pour nouveaux membres : données personnelles, domaine de participation et accord avec les règles.", "docs/membership-application.html"],
        ["Code d’éthique", "Respect, honnêteté, entraide, responsabilité, non-discrimination et approche durable.", "docs/code-of-ethics.html"]
      ],
      overview: [
        ["Statuts", "Décrivent la base juridique, la mission, l’adhésion, le Conseil des représentants, le Comité, la révision, le patrimoine et les modifications."],
        ["Procès-verbal", "Utilisé pour l’assemblée fondatrice et les archives internes : fondateurs, ordre du jour, décisions et signatures."],
        ["Règlement intérieur", "Définit l’adhésion, les réunions, la discipline financière, l’usage des ressources et la résolution des conflits."],
        ["Règlement financier", "Fixe les sources de financement, le budget, les contributions, l’affectation du bénéfice, les rapports et le contrôle."],
        ["Fonds des talents", "Règle micro-subventions, prêts sans intérêt, formation, critères de sélection et rapports des bénéficiaires."],
        ["Demande et Code d’éthique", "Assurent une admission transparente et des valeurs communes."]
      ],
      use: [
        ["Pour l’enregistrement", "Les statuts, le procès-verbal fondateur et la liste des fondateurs forment le dossier de base."],
        ["Pour la gouvernance", "Les règlements aident les organes à prendre des décisions selon des règles claires."],
        ["Pour les membres", "La demande, le Code d’éthique et les règles du Fonds rendent l’adhésion et la coopération transparentes."]
      ],
      calloutTitle: "Important pour le dépôt en Suisse",
      calloutText: "Avant l’enregistrement officiel, les documents doivent être vérifiés par un juriste ou un spécialiste Treuhand.",
      calloutLink: "Ouvrir la gouvernance"
    },
    it: {
      title: "Documenti della cooperativa «Kolo»",
      eyebrow: "Pacchetto statutario",
      intro: "Documenti principali per registrazione, governance, ammissione dei membri, trasparenza finanziaria e cooperazione etica.",
      nav: ["Documenti", "Pacchetto", "Uso"],
      overviewTitle: "Composizione del pacchetto",
      fileOpen: "Apri documento",
      useTitle: "Come usare i documenti",
      open: "Apri documento",
      footer: "Documenti della cooperativa",
      home: "Home",
      cards: [
        ["Statuto", "Documento fondativo: obiettivi, adesione, organi, patrimonio, rendicontazione, riorganizzazione e scioglimento.", "docs/statute.html"],
        ["Verbale dell’assemblea costitutiva", "Registra creazione, approvazione dello statuto, contributi e primi organi di governo.", "docs/founding-protocol.html"],
        ["Regolamenti", "Regole interne, regolamento finanziario, Consiglio dei rappresentanti e Fondo di sostegno ai talenti.", "docs/internal-regulations.html"],
        ["Regolamento finanziario", "Fonti di finanziamento, budget, contributi, distribuzione degli utili, rendicontazione e controllo.", "docs/financial-regulations.html"],
        ["Fondo talenti", "Micro-grant, prestiti senza interessi, formazione, criteri di selezione e rendicontazione.", "docs/talent-fund.html"],
        ["Domanda di adesione", "Modulo per nuovi membri: dati personali, area di partecipazione e consenso alle regole.", "docs/membership-application.html"],
        ["Codice etico", "Rispetto, onestà, mutuo aiuto, responsabilità, non discriminazione e sostenibilità.", "docs/code-of-ethics.html"]
      ],
      overview: [
        ["Statuto", "Descrive base giuridica, missione, adesione, Consiglio dei rappresentanti, Direzione, revisione, patrimonio e modifiche."],
        ["Verbale", "Usato per l’assemblea costitutiva e l’archivio: fondatori, ordine del giorno, decisioni e firme."],
        ["Regole interne", "Definiscono adesione, riunioni, disciplina finanziaria, uso delle risorse e gestione dei conflitti."],
        ["Regolamento finanziario", "Stabilisce fonti di finanziamento, budget, contributi, distribuzione degli utili, rapporti e controllo."],
        ["Fondo talenti", "Regola micro-grant, prestiti senza interessi, formazione, criteri di selezione e rendicontazione."],
        ["Domanda e Codice etico", "Aiutano ad accogliere nuovi membri in modo trasparente e a mantenere valori comuni."]
      ],
      use: [
        ["Per la registrazione", "Statuto, verbale costitutivo e lista dei fondatori formano il pacchetto base per verifica e registrazione."],
        ["Per la governance", "I regolamenti aiutano gli organi a decidere secondo regole chiare."],
        ["Per i membri", "Domanda, Codice etico e regole del Fondo rendono trasparenti adesione, sostegno e cooperazione."]
      ],
      calloutTitle: "Importante per la Svizzera",
      calloutText: "Prima della registrazione ufficiale, i documenti devono essere verificati da un giurista o specialista Treuhand.",
      calloutLink: "Apri governance"
    }
  };

  function lang() {
    const selected = window.koloLanguage || localStorage.getItem("kolo-language") || "uk";
    return data[selected] ? selected : "uk";
  }

  function withLang(href, language) {
    const [path, hash = ""] = href.split("#");
    return `${path || "documents.html"}?lang=${language}${hash ? `#${hash}` : ""}`;
  }

  function render() {
    const language = lang();
    const t = data[language];
    document.title = `${t.title} | Коло`;
    document.querySelector("#documentsHero").className = "page-hero document-hero";
    document.querySelector("#documentsHero").innerHTML = `<img src="assets/sector-education.png" alt=""><div class="document-hero-content"><p class="eyebrow">${t.eyebrow}</p><h1>${t.title}</h1><p>${t.intro}</p></div>`;
    document.querySelector("#documentsNav").innerHTML = `
      <a href="#documentList">${t.nav[0]}</a>
      <a href="#documentPackage">${t.nav[1]}</a>
      <a href="#documentUsage">${t.nav[2]}</a>
      <a href="${withLang("docs/statute.html", language)}">${t.cards[0][0]}</a>
      <a href="${withLang("docs/membership-application.html", language)}">${t.cards[5][0]}</a>
    `;
    const cardIds = ["statute", "protocol", "regulations", "financial", "fund", "application", "ethics"];
    document.querySelector("#documentCards").innerHTML = t.cards.map((card, index) => `
      <article class="article-card" id="${cardIds[index]}">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <h2>${card[0]}</h2>
        <p>${card[1]}</p>
        <a class="button secondary" href="${withLang(card[2], language)}">${t.open}</a>
      </article>
    `).join("");
    document.querySelector("#documentsOverviewTitle").textContent = t.overviewTitle;
    document.querySelector("#documentOverview").innerHTML = t.overview.map(([title, text]) => `<li><strong>${title}</strong><span>${text}</span></li>`).join("");
    document.querySelector("#documentsUseTitle").textContent = t.useTitle;
    const useLinks = ["docs/founding-protocol.html", "governance.html", "docs/membership-application.html"];
    document.querySelector("#documentUse").innerHTML = t.use.map(([title, text], index) => `<article class="detail"><strong>${title}</strong><p>${text}</p><div class="document-usage-actions"><a class="button secondary" href="${withLang(useLinks[index], language)}">${t.open}</a></div></article>`).join("");
    document.querySelector("#documentCallout").innerHTML = `<div><h3>${t.calloutTitle}</h3><p>${t.calloutText}</p></div><a class="button secondary" href="${withLang("governance.html", language)}">${t.calloutLink}</a>`;
    const footer = document.querySelector(".footer");
    footer.querySelector("span").textContent = t.footer;
    footer.querySelector("a").textContent = t.home;
    footer.querySelector("a").href = withLang("index.html", language);
  }

  document.addEventListener("DOMContentLoaded", render);
  window.addEventListener("kolo-language-change", render);
})();

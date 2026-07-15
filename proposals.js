const koloProposalStateKey = "kolo-suisse-state";

const koloProposalT = (source) => window.koloT?.(source) ?? source;

const suggestedArticles = [
  {
    id: "suggested-kolo-invitation",
    title: "Если у вас есть талант — приходите в «Коло»",
    category: "Приглашение",
    body: "Текст для афиши, соцсетей и сайта: кооператив как пространство для переселенцев, мастеров, фермеров, творцов и предпринимателей.",
    url: "article-kolo-invitation.html",
    image: "assets/community-hero.png"
  },
  {
    id: "suggested-talent-fund",
    title: "Фонд поддержки талантов «Коло»",
    category: "Фонд талантов",
    body: "Расширенное положение о фонде: цели, источники финансирования, управление, микрогранты, заявки и отчетность.",
    url: "article-talent-fund.html",
    image: "assets/sector-culture.png"
  },
  {
    id: "suggested-representative-council",
    title: "Совет представителей кооператива",
    category: "Управление",
    body: "Представительная модель управления: делегаты направлений, полномочия Совета, кворум, отзыв представителей и связь с Правлением.",
    url: "article-representative-council.html",
    image: "assets/sector-education.png"
  },
  {
    id: "suggested-financial-reporting",
    title: "Распределение прибыли и отчетность",
    category: "Финансы",
    body: "Механизм распределения прибыли, резервов, фонда талантов, финансовых отчетов и контроля со стороны ревизии.",
    url: "article-financial-reporting.html",
    image: "assets/sector-trade.png"
  },
  {
    id: "suggested-government-presentation",
    title: "Презентация «Коло» для государственных органов",
    category: "Партнерство",
    body: "Официальное описание социальной миссии, структуры управления, финансовой модели и пользы кооператива для интеграции в Швейцарии.",
    url: "article-government-presentation.html",
    image: "assets/community-hero.png"
  }
];

const suggestedArticleTranslations = {
  uk: [
    ["Якщо у вас є талант — приходьте в «Коло»", "Запрошення", "Текст для афіші, соцмереж і сайту: кооператив як простір для переселенців, майстрів, фермерів, творців і підприємців."],
    ["Фонд підтримки талантів «Коло»", "Фонд талантів", "Розширене положення про фонд: цілі, джерела фінансування, управління, мікрогранти, заявки і звітність."],
    ["Рада представників кооперативу", "Управління", "Представницька модель управління: делегати напрямів, повноваження ради, кворум, відкликання представників і зв’язок із Правлінням."],
    ["Розподіл прибутку і звітність", "Фінанси", "Механізм розподілу прибутку, резервів, фонду талантів, фінансових звітів і контролю з боку ревізії."],
    ["Презентація «Коло» для державних органів", "Партнерство", "Офіційний опис соціальної місії, структури управління, фінансової моделі та користі кооперативу для інтеграції у Швейцарії."]
  ],
  en: [
    ["If You Have a Talent — Come to KOLO", "Invitation", "Text for posters, social media, and the website: the cooperative as a space for newcomers, craftspeople, farmers, creators, and entrepreneurs."],
    ["KOLO Talent Support Fund", "Talent Fund", "An expanded fund policy: goals, funding sources, governance, microgrants, applications, and reporting."],
    ["Cooperative Representative Council", "Governance", "Representative governance: sector delegates, council powers, quorum, recall of representatives, and connection with the Board."],
    ["Profit Distribution and Reporting", "Finance", "A mechanism for distributing profit, reserves, the Talent Fund, financial reports, and revision control."],
    ["KOLO Presentation for Public Authorities", "Partnership", "An official description of the social mission, governance structure, financial model, and integration value in Switzerland."]
  ],
  de: [
    ["Wenn Sie ein Talent haben — kommen Sie zu KOLO", "Einladung", "Text für Plakate, soziale Medien und Website: die Genossenschaft als Raum für Zugewanderte, Handwerker, Bauern, Kreative und Unternehmer."],
    ["KOLO-Talentförderfonds", "Talentfonds", "Erweitertes Fondsreglement: Ziele, Finanzierungsquellen, Verwaltung, Mikrobeiträge, Anträge und Berichterstattung."],
    ["Vertreterrat der Genossenschaft", "Verwaltung", "Vertretermodell: Delegierte der Bereiche, Befugnisse des Rates, Quorum, Abberufung und Verbindung zum Vorstand."],
    ["Gewinnverteilung und Berichterstattung", "Finanzen", "Mechanismus für Gewinnverteilung, Reserven, Talentfonds, Finanzberichte und Kontrolle durch Revision."],
    ["KOLO-Präsentation für Behörden", "Partnerschaft", "Offizielle Beschreibung von sozialer Mission, Governance, Finanzmodell und Nutzen für Integration in der Schweiz."]
  ],
  fr: [
    ["Si vous avez un talent — rejoignez KOLO", "Invitation", "Texte pour affiches, réseaux sociaux et site : la coopérative comme espace pour nouveaux arrivants, artisans, fermiers, créateurs et entrepreneurs."],
    ["Fonds de soutien aux talents KOLO", "Fonds des talents", "Règlement élargi du fonds : objectifs, sources de financement, gouvernance, micro-subventions, demandes et rapports."],
    ["Conseil des représentants de la coopérative", "Gouvernance", "Modèle représentatif : délégués des secteurs, pouvoirs du conseil, quorum, révocation et lien avec le comité."],
    ["Répartition du bénéfice et rapports", "Finances", "Mécanisme de répartition du bénéfice, réserves, Fonds des talents, rapports financiers et contrôle de révision."],
    ["Présentation de KOLO aux autorités publiques", "Partenariat", "Description officielle de la mission sociale, de la gouvernance, du modèle financier et de la valeur d’intégration en Suisse."]
  ],
  it: [
    ["Se hai un talento — vieni a KOLO", "Invito", "Testo per poster, social media e sito: la cooperativa come spazio per nuovi arrivati, artigiani, agricoltori, creativi e imprenditori."],
    ["Fondo di sostegno ai talenti KOLO", "Fondo talenti", "Regolamento ampliato del fondo: obiettivi, fonti di finanziamento, governance, microgrant, domande e rendicontazione."],
    ["Consiglio dei rappresentanti della cooperativa", "Governance", "Modello rappresentativo: delegati dei settori, poteri del consiglio, quorum, revoca dei rappresentanti e rapporto con il direttivo."],
    ["Distribuzione degli utili e rendicontazione", "Finanze", "Meccanismo di distribuzione degli utili, riserve, Fondo talenti, rendiconti finanziari e controllo di revisione."],
    ["Presentazione KOLO per enti pubblici", "Partenariato", "Descrizione ufficiale della missione sociale, governance, modello finanziario e valore per l’integrazione in Svizzera."]
  ]
};

function koloProposalEscape(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function koloProposalLoadState() {
  try {
    return JSON.parse(localStorage.getItem(koloProposalStateKey)) || {};
  } catch {
    return {};
  }
}

function koloProposalDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString(window.koloLocale?.() ?? "ru-RU");
}

function koloProposalArticles(state) {
  const language = window.koloLanguage || localStorage.getItem("kolo-language") || "ru";
  const translated = suggestedArticleTranslations[language];
  if (!translated) return suggestedArticles;
  return suggestedArticles.map((article, index) => ({
    ...article,
    title: translated[index]?.[0] || article.title,
    category: translated[index]?.[1] || article.category,
    body: translated[index]?.[2] || article.body
  }));
}

function koloRenderPolls(state) {
  document.querySelectorAll("[data-kolo-polls]").forEach((holder) => {
    const polls = Array.isArray(state.polls) ? state.polls : [];
    holder.innerHTML = "";

    if (!polls.length) {
      holder.innerHTML = `<p class="muted">${koloProposalEscape(koloProposalT("Пока нет предложенных голосований."))}</p>`;
      return;
    }

    polls.slice().reverse().forEach((poll) => {
      const options = Array.isArray(poll.options) ? poll.options : [];
      const item = document.createElement("article");
      item.className = "proposal-card";
      item.innerHTML = `
        <small>${koloProposalEscape(koloProposalT("Предложенное голосование"))}</small>
        <strong>${koloProposalEscape(poll.question)}</strong>
        <div class="proposal-options">${options.map((option) => `<span>${koloProposalEscape(option)}</span>`).join("")}</div>
        <time>${koloProposalEscape(koloProposalDate(poll.createdAt))}</time>
      `;
      holder.append(item);
    });
  });
}

function koloRenderArticles(state) {
  document.querySelectorAll("[data-kolo-articles]").forEach((holder) => {
    const articles = koloProposalArticles(state);
    holder.innerHTML = "";

    articles.slice().forEach((article, index) => {
      const topicParams = article.url ? null : new URLSearchParams({
        id: article.topicId || article.id,
        title: article.title,
        category: article.category,
        body: article.body
      });
      const href = article.url || `topic.html?${topicParams.toString()}`;
      const item = document.createElement("article");
      item.className = "proposal-card";
      item.innerHTML = `
        <img class="proposal-card-image" src="${koloProposalEscape(article.image || "assets/community-hero.png")}" alt="">
        <small>${String(index + 1).padStart(2, "0")} · ${koloProposalEscape(article.category)}</small>
        <strong>${koloProposalEscape(article.title)}</strong>
        <p>${koloProposalEscape(article.body).slice(0, 260)}${article.body?.length > 260 ? "..." : ""}</p>
        <a class="button secondary" href="${href}">${koloProposalEscape(koloProposalT("Открыть статью"))}</a>
      `;
      holder.append(item);
    });
  });
}

function koloRenderProposalSections() {
  const state = koloProposalLoadState();
  koloRenderPolls(state);
  koloRenderArticles(state);
}

koloRenderProposalSections();
window.addEventListener("storage", koloRenderProposalSections);
window.addEventListener("kolo-language-change", koloRenderProposalSections);


const stateKey = "kolo-suisse-state";

const suggestedArticles = [
  {
    id: "suggested-kolo-invitation",
    title: "Если у вас есть талант — приходите в «Коло»",
    category: "Приглашение",
    body: "Текст для афиши, соцсетей и сайта: кооператив как пространство для переселенцев, мастеров, фермеров, творцов и предпринимателей.",
    url: "article-kolo-invitation.html",
    image: "assets/community-hero.png",
    createdAt: "2026-07-14T00:00:00.000Z",
    status: "proposal"
  },
  {
    id: "suggested-talent-fund",
    title: "Фонд поддержки талантов «Коло»",
    category: "Фонд талантов",
    body: "Расширенное положение о фонде: цели, источники финансирования, управление, микрогранты, заявки и отчетность.",
    url: "article-talent-fund.html",
    image: "assets/sector-culture.png",
    createdAt: "2026-07-14T00:00:00.000Z",
    status: "proposal"
  },
  {
    id: "suggested-representative-council",
    title: "Совет представителей кооператива",
    category: "Управление",
    body: "Представительная модель управления: делегаты направлений, полномочия Совета, кворум, отзыв представителей и связь с Правлением.",
    url: "article-representative-council.html",
    image: "assets/sector-education.png",
    createdAt: "2026-07-14T00:00:00.000Z",
    status: "proposal"
  },
  {
    id: "suggested-financial-reporting",
    title: "Распределение прибыли и отчетность",
    category: "Финансы",
    body: "Механизм распределения прибыли, резервов, фонда талантов, финансовых отчетов и контроля со стороны ревизии.",
    url: "article-financial-reporting.html",
    image: "assets/sector-trade.png",
    createdAt: "2026-07-14T00:00:00.000Z",
    status: "proposal"
  },
  {
    id: "suggested-government-presentation",
    title: "Презентация «Коло» для государственных органов",
    category: "Партнерство",
    body: "Официальное описание социальной миссии, структуры управления, финансовой модели и пользы кооператива для интеграции в Швейцарии.",
    url: "article-government-presentation.html",
    image: "assets/community-hero.png",
    createdAt: "2026-07-14T00:00:00.000Z",
    status: "proposal"
  }
];

const mainArticles = [
  {
    id: "main-kolo-cooperative",
    title: "КОЛО — кооператив нового поколения",
    category: "Главная статья",
    body: "Сообщество людей, которые раскрывают таланты, создают проекты и строят будущее вместе.",
    url: "article-kolo-cooperative.html",
    image: "assets/community-hero.png"
  },
  {
    id: "main-entrepreneur-union",
    title: "Союз предпринимателей «Общее Дело»",
    category: "Предпринимательство",
    body: "Закрытое сообщество предпринимателей, мастеров, специалистов и инвесторов, основанное на доверии и взаимной поддержке.",
    url: "article-entrepreneur-union.html",
    image: "assets/sector-education.png"
  },
  {
    id: "main-participation-types",
    title: "Категории участия в кооперативе",
    category: "Членство",
    body: "Пайщик, вкладчик, инвестор и целевой инвестор: права, взносы, инвестиции и внутренняя экономическая сеть.",
    url: "article-participation-types.html",
    image: "assets/sector-trade.png"
  },
  {
    id: "main-new-drevo",
    title: "Новый этап развития DREVO",
    category: "Развитие",
    body: "Кооператив на базе артели, рекомендации, советы направлений и сеть доверия для развития проектов общего дела.",
    url: "article-new-development-drevo.html",
    image: "assets/sector-crafts.png"
  },
  {
    id: "main-sustainable-technologies",
    title: "Технологии устойчивого развития",
    category: "Технологии",
    body: "Энергоэффективность, возобновляемая энергия, экологичное производство, водные технологии и инфраструктура будущего.",
    url: "article-sustainable-technologies.html",
    image: "assets/sector-technology.png"
  },
  {
    id: "main-five-directions",
    title: "Пять направлений кооператива DREVO",
    category: "Направления",
    body: "Культура, здоровье, еда, проживание и технологии как пять взаимосвязанных корней устойчивого сообщества.",
    url: "article-five-directions.html",
    image: "assets/sector-farming.png"
  }
];

const defaults = {
  dataVersion: 6,
  memberCount: 156,
  paidTotal: 15600,
  registeredTotal: 156,
  publicTotal: 36,
  realizedTotal: 14,
  refundTotal: 0,
  selectedPlan: "donation",
  registrations: [{ id: "KOLO-156", amount: 100, plan: "questionnaire", active: true }],
  votes: { yes: 1280, no: 214, skip: 396 },
  votedBy: {},
  authorizedId: "",
  currentResumeId: "",
  resumeProfiles: [],
  polls: [],
  articles: suggestedArticles,
  topics: [
    {
      id: "zurich-joint-fair",
      title: "Совместная ярмарка в Zurich",
      category: "Торговля",
      body: "Собираем производителей, ремесленников и координаторов для общей торговой площадки.",
      comments: []
    },
    {
      id: "talent-fund-contest",
      title: "Конкурс Фонда поддержки талантов",
      category: "Совместный проект",
      body: "Готовим проекты на конкурс микрогрантов для членов кооператива.",
      comments: []
    }
  ],
  activity: ["KOLO-156 активен, базовый счетчик готов."]
};

let state = normalizeState(loadState());

const t = (source) => window.koloT?.(source) ?? source;
const formatNumber = (value) => new Intl.NumberFormat(window.koloLocale?.() ?? "ru-RU").format(value);
const formatMoney = (value) => new Intl.NumberFormat(window.koloLocale?.() ?? "ru-RU", {
  style: "currency",
  currency: "CHF",
  maximumFractionDigits: 0
}).format(value);

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(stateKey));
    if (!saved) return structuredClone(defaults);

    if (saved.dataVersion !== defaults.dataVersion) {
      return {
        ...defaults,
        votes: saved.votes ?? defaults.votes,
        votedBy: saved.votedBy ?? defaults.votedBy,
        topics: saved.topics ?? defaults.topics,
        polls: saved.polls ?? defaults.polls,
        articles: saved.articles ?? defaults.articles,
        registrations: defaults.registrations,
        activity: defaults.activity
      };
    }

    return { ...defaults, ...saved };
  } catch {
    return structuredClone(defaults);
  }
}

function normalizeState(value) {
  const articles = Array.isArray(value.articles) ? value.articles : [];
  const hassuggestedArticles = suggestedArticles.every((article) =>
    articles.some((entry) => entry.id === article.id || entry.url === article.url)
  );
  const hasOnlyGeneratedPosts = articles.length > 0 && articles.every((article) => !article.url);

  if (!hassuggestedArticles || hasOnlyGeneratedPosts) {
    return {
      ...value,
      articles: suggestedArticles
    };
  }

  return value;
}

function saveState() {
  localStorage.setItem(stateKey, JSON.stringify(state));
}

function nextId() {
  const highest = state.registrations
    .map((entry) => Number(entry.id.replace("KOLO-", "")))
    .filter(Number.isFinite)
    .reduce((max, value) => Math.max(max, value), 156);
  return `KOLO-${highest + 1}`;
}

function renderStats() {
  document.querySelector("#memberCount").textContent = formatNumber(state.memberCount);
  document.querySelector("#paidTotal").textContent = formatMoney(state.paidTotal);
  document.querySelector("#registeredTotal").textContent = formatNumber(state.registeredTotal);
  document.querySelector("#publicTotal").textContent = formatNumber(state.publicTotal);
  document.querySelector("#realizedTotal").textContent = formatNumber(state.realizedTotal);
  document.querySelector("#issuedId").textContent = state.registrations.at(-1)?.id ?? "KOLO-156";
}

function renderPlans() {
  document.querySelectorAll(".plan").forEach((button) => {
    button.classList.toggle("active", button.dataset.plan === state.selectedPlan);
  });

  document.querySelectorAll(".conditional").forEach((field) => {
    const visibleFor = field.dataset.for.split(" ");
    field.hidden = !visibleFor.includes(state.selectedPlan);
  });
}

function renderActivity() {
  const list = document.querySelector("#activityLog");
  list.innerHTML = "";
  [...new Set(state.activity)].slice(-4).reverse().forEach((item) => {
    const li = document.createElement("li");
    li.textContent = t(item);
    list.append(li);
  });
}

function renderVotes() {
  const labels = { yes: t("Да"), no: t("Нет"), skip: t("Не компетентен") };
  const total = Object.values(state.votes).reduce((sum, value) => sum + value, 0);
  const bars = document.querySelector("#voteBars");
  bars.innerHTML = "";

  Object.entries(state.votes).forEach(([key, value]) => {
    const percent = total ? Math.round((value / total) * 100) : 0;
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <span>${labels[key]}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${percent}%"></span></span>
      <strong>${percent}%</strong>
    `;
    bars.append(row);
  });

  const authState = document.querySelector("#authState");
  authState.textContent = state.authorizedId
    ? `${t("Статус: авторизован как")} ${state.authorizedId}.`
    : t("Статус: не авторизован.");
}

function proposalId(prefix) {
  if (globalThis.crypto?.randomUUID) return `${prefix}-${globalThis.crypto.randomUUID()}`;
  return `${prefix}-${Date.now()}-${Math.round(Math.random() * 10000)}`;
}

function renderPollProposals() {
  document.querySelectorAll("#pollProposalList").forEach((holder) => {
    holder.innerHTML = "";
    const polls = (state.polls || []).filter((poll) => poll.status === "approved");
    if (!polls.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = t("Пока нет одобренных предложенных голосований.");
      holder.append(empty);
      return;
    }

    polls.slice().reverse().forEach((poll) => {
      const item = document.createElement("article");
      item.className = "proposal-card";
      const options = Array.isArray(poll.options) ? poll.options : [];
      item.innerHTML = `
        <small>${escapeHtml(t("Одобрено администратором"))}</small>
        <strong>${escapeHtml(poll.question)}</strong>
        <div class="proposal-options">${options.map((option) => `<span>${escapeHtml(t(option))}</span>`).join("")}</div>
        <time>${new Date(poll.createdAt).toLocaleDateString(window.koloLocale?.() ?? "ru-RU")}</time>
      `;
      holder.append(item);
    });
  });
}

function renderArticleProposals() {
  document.querySelectorAll("#generatedArticles, #articleProposalList, #mediaArticleList").forEach((holder) => {
    holder.innerHTML = "";
    const articles = holder.id === "generatedArticles" ? mainArticles : suggestedArticles;
    if (!articles.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = t("Пока нет статей.");
      holder.append(empty);
      return;
    }

    articles.slice().forEach((article, index) => {
      const item = document.createElement("article");
      item.className = "proposal-card";
      const topicParams = article.url ? null : new URLSearchParams({
        id: article.topicId || article.id,
        title: article.title,
        category: article.category,
        body: article.body
      });
      const href = article.url || `topic.html?${topicParams.toString()}`;
      item.innerHTML = `
        <img class="proposal-card-image" src="${escapeHtml(article.image || "assets/community-hero.png")}" alt="">
        <small>${String(index + 1).padStart(2, "0")} · ${escapeHtml(article.category)}</small>
        <strong>${escapeHtml(article.title)}</strong>
        <p>${escapeHtml(article.body).slice(0, 240)}${article.body.length > 240 ? "..." : ""}</p>
        <a class="button secondary" href="${href}">${escapeHtml(t("Открыть статью"))}</a>
      `;
      holder.append(item);
    });
  });
}

function renderTopics() {
  const holder = document.querySelector("#topics");
  holder.innerHTML = "";
  state.topics.forEach((topic, index) => {
    if (!topic.id) topic.id = `topic-${index + 1}`;
    if (!Array.isArray(topic.comments)) topic.comments = [];
  });
  saveState();
  state.topics.slice().reverse().forEach((topic) => {
    const item = document.createElement("article");
    item.className = "topic";
    const topicParams = new URLSearchParams({
      id: topic.id,
      title: topic.title,
      category: topic.category,
      body: topic.body
    });
    item.innerHTML = `
      <small>${escapeHtml(t(topic.category))}</small>
      <a class="topic-link" href="topic.html?${topicParams.toString()}" target="_blank" rel="noopener">
        <strong>${escapeHtml(t(topic.title))}</strong>
      </a>
      <span>${escapeHtml(t(topic.body))}</span>
      <span class="topic-comments-count">${topic.comments.length} комментариев</span>
    `;
    holder.append(item);
  });
}

function fillResumeForm(profile) {
  const form = document.querySelector("#resumeForm");
  if (!form || !profile) return;

  Object.entries(profile).forEach(([key, value]) => {
    const field = form.elements[key];
    if (!field) return;
    if (field.type === "checkbox") field.checked = Boolean(value);
    else field.value = value ?? "";
  });
  document.querySelector("#resumeMemberId").textContent = profile.memberId;
  document.querySelector("#resumeSaveState").textContent =
    profile.updatedAt ? `Сохранено: ${new Date(profile.updatedAt).toLocaleString()}` : "Новая анкета";
}

function renderResumeRegistry() {
  const registry = document.querySelector("#resumeRegistry");
  if (!registry) return;

  const search = document.querySelector("#resumeSearch").value.trim().toLowerCase();
  const sector = document.querySelector("#resumeSectorFilter").value;
  const status = document.querySelector("#resumeStatusFilter").value;
  const profiles = state.resumeProfiles.filter((profile) => {
    const haystack = [profile.memberId, profile.fullName, profile.targetRole, profile.skills, profile.languages]
      .join(" ").toLowerCase();
    return (!search || haystack.includes(search)) &&
      (!sector || profile.resumeSector === sector) &&
      (!status || profile.reviewStatus === status);
  });

  registry.innerHTML = "";
  if (!profiles.length) {
    registry.innerHTML = '<div class="empty-registry">Сохраненных анкет по выбранным условиям пока нет.</div>';
    return;
  }

  profiles.slice().reverse().forEach((profile) => {
    const item = document.createElement("article");
    item.className = "resume-record";
    item.innerHTML = `
      <div>
        <span class="record-id">${escapeHtml(profile.memberId)}</span>
        <h4>${escapeHtml(profile.fullName || "Без имени")}</h4>
        <p><strong>${escapeHtml(profile.targetRole || "Роль не указана")}</strong></p>
        <p>${escapeHtml(profile.summary || "Профессиональное описание не заполнено.")}</p>
      </div>
      <div>
        <p>${escapeHtml(profile.resumeSector || "Без направления")}</p>
        <p>${escapeHtml(profile.resumeCanton || "")} · ${escapeHtml(profile.employment || "")}</p>
        <p>${escapeHtml(profile.languages || "Языки не указаны")}</p>
      </div>
      <label>
        Статус обработки
        <select data-resume-status="${escapeHtml(profile.memberId)}">
          ${["Новая анкета", "На рассмотрении", "Нужна информация", "Предложена вакансия", "Трудоустроен"]
            .map((option) => `<option${profile.reviewStatus === option ? " selected" : ""}>${option}</option>`).join("")}
        </select>
      </label>
    `;
    registry.append(item);
  });

  registry.querySelectorAll("[data-resume-status]").forEach((select) => {
    select.addEventListener("change", () => {
      const profile = state.resumeProfiles.find((entry) => entry.memberId === select.dataset.resumeStatus);
      if (!profile) return;
      profile.reviewStatus = select.value;
      profile.updatedAt = new Date().toISOString();
      saveState();
      renderResumeRegistry();
    });
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function sync() {
  saveState();
  renderStats();
  renderPlans();
  renderActivity();
  renderVotes();
  renderPollProposals();
  renderArticleProposals();
  renderTopics();
  renderResumeRegistry();
  window.koloRefreshLanguage?.();
}

function decodeGoogleCredential(credential) {
  const payload = credential.split(".")[1];
  const normalized = payload.replaceAll("-", "+").replaceAll("_", "/");
  return JSON.parse(decodeURIComponent(atob(normalized).split("").map((char) =>
    `%${char.charCodeAt(0).toString(16).padStart(2, "0")}`
  ).join("")));
}

function handleGoogleCredential(response) {
  try {
    const profile = decodeGoogleCredential(response.credential);
    const form = document.querySelector("#joinForm");
    form.elements.name.value = profile.name ?? "";
    form.elements.email.value = profile.email ?? "";
    state.selectedPlan = "questionnaire";
    renderPlans();
    document.querySelector("#googleStatus").textContent =
      `Google-профиль ${profile.email ?? ""} подключен. Завершите заявление и внесите взнос.`;
  } catch {
    document.querySelector("#googleStatus").textContent =
      "Не удалось прочитать Google-профиль. Попробуйте еще раз.";
  }
}

function startGoogleRegistration() {
  const status = document.querySelector("#googleStatus");
  const clientId = document.querySelector('meta[name="google-client-id"]')?.content?.trim();

  if (!clientId) {
    status.textContent =
      "Google-регистрация подготовлена. Для запуска добавьте OAuth Client ID в настройках сайта.";
    return;
  }

  if (!window.google?.accounts?.id) {
    status.textContent = "Сервис Google еще загружается. Попробуйте через несколько секунд.";
    return;
  }

  window.google.accounts.id.initialize({
    client_id: clientId,
    callback: handleGoogleCredential
  });
  window.google.accounts.id.prompt();
}

document.querySelector("#googleRegisterButton").addEventListener("click", startGoogleRegistration);

document.querySelectorAll(".plan").forEach((button) => {
  button.addEventListener("click", () => {
    state.selectedPlan = button.dataset.plan;
    const amount = button.dataset.amount;
    if (amount) document.querySelector("#joinForm input[name='amount']").value = amount;
    renderPlans();
  });
});

document.querySelector("#joinForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const amount = Math.max(100, Number(data.get("amount") || 100));
  const id = nextId();

  state.memberCount += 1;
  state.paidTotal += amount;
  if (state.selectedPlan !== "donation") state.registeredTotal += 1;
  if (state.selectedPlan === "public") state.publicTotal += 1;

  state.registrations.push({
    id,
    amount,
    plan: state.selectedPlan,
    name: data.get("name"),
    email: data.get("email"),
    active: true
  });
  state.activity.push(
    state.selectedPlan === "donation"
      ? `${id}: поддержка ${amount} CHF подтверждена без оформления членства.`
      : `${id}: заявление члена принято, взнос ${amount} CHF подтвержден.`
  );
  if (state.selectedPlan !== "donation") {
    document.querySelector(".resume-disclosure").open = true;
    const profile = {
      memberId: id,
      fullName: data.get("name"),
      resumeEmail: data.get("email"),
      resumeCanton: data.get("canton"),
      resumeSector: data.get("sector") || "Торговля",
      summary: data.get("offers") || "",
      adminContext: data.get("needs") || "",
      reviewStatus: "Новая анкета",
      updatedAt: ""
    };
    state.resumeProfiles.push(profile);
    state.currentResumeId = id;
    fillResumeForm(profile);
  }
  event.currentTarget.reset();
  event.currentTarget.amount.value = 100;
  sync();
  if (state.selectedPlan !== "donation") document.querySelector("#resume").scrollIntoView({ behavior: "smooth" });
});

document.querySelector("#cancelButton").addEventListener("click", () => {
  const id = document.querySelector("#cancelId").value.trim().toUpperCase();
  const registration = state.registrations.find((entry) => entry.id === id);

  if (!registration || !registration.active) {
    state.activity.push(`${id || "ID"} не найден или уже аннулирован.`);
    sync();
    return;
  }

  registration.active = false;
  state.memberCount = Math.max(0, state.memberCount - 1);
  state.paidTotal = Math.max(0, state.paidTotal - registration.amount);
  state.refundTotal += registration.amount;
  state.activity.push(`${id} аннулирован, возврат ${registration.amount} CHF создан.`);
  sync();
});

document.querySelector("#loginButton").addEventListener("click", () => {
  const id = document.querySelector("#loginId").value.trim().toUpperCase();
  const registration = state.registrations.find(
    (entry) => entry.id === id && entry.active && entry.plan !== "donation"
  );
  state.authorizedId = registration ? id : "";
  if (!registration) state.activity.push(`${id || "ID"} не прошел авторизацию как член кооператива.`);
  sync();
});

document.querySelectorAll("[data-vote]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!state.authorizedId) {
      state.activity.push("Голосование отклонено: нужна авторизация по ID.");
      sync();
      return;
    }

    if (state.votedBy[state.authorizedId]) {
      state.activity.push(`${state.authorizedId} уже голосовал.`);
      sync();
      return;
    }

    const vote = button.dataset.vote;
    state.votes[vote] += 1;
    state.votedBy[state.authorizedId] = vote;
    state.activity.push(`${state.authorizedId} проголосовал.`);
    sync();
  });
});

document.querySelector("#topicForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  state.topics.push({
    id: `topic-${Date.now()}`,
    title: data.get("title"),
    category: data.get("category"),
    body: data.get("body"),
    comments: []
  });
  state.activity.push("Новая тема опубликована на площадке общения.");
  event.currentTarget.reset();
  sync();
});

document.querySelector("#resumeForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const profile = Object.fromEntries(formData.entries());
  if (!profile.memberId) {
    document.querySelector("#resumeSaveState").textContent = "Сначала зарегистрируйтесь как член кооператива";
    return;
  }
  profile.shareConsent = event.currentTarget.elements.shareConsent.checked;
  profile.reviewStatus = state.resumeProfiles.find((entry) => entry.memberId === profile.memberId)?.reviewStatus || "Новая анкета";
  profile.updatedAt = new Date().toISOString();

  const index = state.resumeProfiles.findIndex((entry) => entry.memberId === profile.memberId);
  if (index >= 0) state.resumeProfiles[index] = profile;
  else state.resumeProfiles.push(profile);
  state.currentResumeId = profile.memberId;
  document.querySelector("#resumeSaveState").textContent = `Сохранено: ${new Date(profile.updatedAt).toLocaleString()}`;
  state.activity.push(`${profile.memberId}: рабочая анкета резюме сохранена.`);
  sync();
});

document.querySelector("#clearResumeButton").addEventListener("click", () => {
  const form = document.querySelector("#resumeForm");
  const memberId = form.elements.memberId.value;
  form.reset();
  form.elements.memberId.value = memberId;
  document.querySelector("#resumeSaveState").textContent = "Черновик очищен";
});

["#resumeSearch", "#resumeSectorFilter", "#resumeStatusFilter"].forEach((selector) => {
  document.querySelector(selector).addEventListener("input", renderResumeRegistry);
  document.querySelector(selector).addEventListener("change", renderResumeRegistry);
});

document.querySelector("#exportResumesButton").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state.resumeProfiles, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "kolo-resumes.json";
  link.click();
  URL.revokeObjectURL(link.href);
});

document.querySelector("#pollForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const question = String(data.get("question")).trim();
  const mode = data.get("mode");
  const options = mode === "standard"
    ? [t("Да"), t("Нет"), t("Не компетентен")]
    : buildContextOptions(question);
  const poll = {
    id: proposalId("poll"),
    question,
    mode,
    options,
    createdAt: new Date().toISOString(),
    status: "proposal"
  };

  state.polls.push(poll);
  state.activity.push("Предложенное голосование сохранено и ожидает одобрения администратора.");

  const pollPreview = document.querySelector("#pollPreview");
  pollPreview.classList.remove("is-empty");
  pollPreview.innerHTML = `
    <strong>${escapeHtml(question)}</strong>
    ${options.map((option) => `<div class="poll-option">${escapeHtml(option)}</div>`).join("")}
    <p class="muted">${escapeHtml(t("Черновик отправлен администратору на одобрение."))}</p>
  `;
  event.currentTarget.reset();
  sync();
});

function buildContextOptions(question) {
  const lower = question.toLowerCase();
  if (lower.includes("поддерж") || lower.includes("help")) {
    return [t("Финансовая поддержка"), t("Правовая поддержка"), t("Интеграционная поддержка")];
  }
  if (lower.includes("работ") || lower.includes("job")) {
    return [t("Поиск вакансий"), t("Признание квалификации"), t("Языковые курсы")];
  }
  if (lower.includes("жиль") || lower.includes("housing")) {
    return [t("Временное жилье"), t("Долгосрочная аренда"), t("Консультация по договору")];
  }
  return [t("Приоритет высокий"), t("Приоритет средний"), t("Нужно больше данных")];
}

document.querySelector("#postButton").addEventListener("click", () => {
  const templates = {
    uk: [
      `Кооператив «Коло» вже об'єднує ${formatNumber(state.memberCount)} учасників і прихильників.`,
      "Ми створюємо робочі місця, розвиваємо спільне виробництво й торгівлю, підтримуємо таланти та соціальні проєкти у Швейцарії.",
      "Стати членом кооперативу або підтримати його роботу можна через внесок від 100 CHF."
    ],
    ru: [
      "Кооператив «Коло» уже объединяет " + formatNumber(state.memberCount) + " участников и сторонников.",
      "Мы создаем рабочие места, развиваем совместное производство и торговлю, поддерживаем таланты и социальные проекты в Швейцарии.",
      "Стать членом кооператива или поддержать его работу можно через взнос от 100 CHF."
    ]
  };
  const draft = (templates[window.koloLanguage] ?? templates.uk).join("\n\n");
  document.querySelector("#postDraft").textContent = draft;
  const title = t("Автопост медиа-мониторинга");
  const article = {
    id: proposalId("article"),
    title,
    category: t("Медиа-мониторинг"),
    body: draft,
    createdAt: new Date().toISOString(),
    status: "proposal"
  };
  article.topicId = article.id;
  state.topics.push({
    id: article.topicId,
    title: article.title,
    category: article.category,
    body: article.body,
    comments: []
  });
  state.activity.push("Предложенная статья из медиа-мониторинга сохранена.");
  sync();
});

sync();
const currentProfile = state.resumeProfiles.find((profile) => profile.memberId === state.currentResumeId);
if (currentProfile) fillResumeForm(currentProfile);
window.addEventListener("kolo-language-change", sync);


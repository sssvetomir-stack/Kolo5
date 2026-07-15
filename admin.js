const stateKey = "kolo-suisse-state";
const commentsKey = "kolo-topic-comments";
const sessionKey = "kolo-admin-session";
const adminCode = "KOLO-ADMIN";

const defaults = {
  dataVersion: 6,
  memberCount: 156,
  paidTotal: 15600,
  registeredTotal: 156,
  publicTotal: 36,
  realizedTotal: 14,
  refundTotal: 0,
  registrations: [{ id: "KOLO-156", amount: 100, plan: "questionnaire", active: true, name: "", email: "" }],
  resumeProfiles: [],
  topics: [],
  polls: [],
  activity: ["KOLO-156 активен, базовый счетчик готов."]
};

let state = loadState();
let separateComments = loadSeparateComments();

const t = (source) => window.koloT?.(source) ?? source;
const formatNumber = (value) => new Intl.NumberFormat(window.koloLocale?.() ?? "uk-UA").format(value || 0);
const formatMoney = (value) => new Intl.NumberFormat(window.koloLocale?.() ?? "uk-UA", {
  style: "currency",
  currency: "CHF",
  maximumFractionDigits: 0
}).format(value || 0);
const resumeStatuses = ["Новая анкета", "На рассмотрении", "Нужна информация", "Предложена вакансия", "Трудоустроен"];
const resumeStatusAliases = {
  "Нова анкета": "Новая анкета",
  "На розгляді": "На рассмотрении",
  "Потрібна інформація": "Нужна информация",
  "Запропоновано вакансію": "Предложена вакансия",
  "Працевлаштовано": "Трудоустроен"
};

function loadState() {
  try {
    return { ...defaults, ...(JSON.parse(localStorage.getItem(stateKey)) || {}) };
  } catch {
    return { ...defaults };
  }
}

function loadSeparateComments() {
  try {
    return JSON.parse(localStorage.getItem(commentsKey)) || {};
  } catch {
    return {};
  }
}

function saveState() {
  localStorage.setItem(stateKey, JSON.stringify(state));
  localStorage.setItem(commentsKey, JSON.stringify(separateComments));
}

function normalizeResumeStatus(status) {
  return resumeStatusAliases[status] || status || "Новая анкета";
}

function seedTestData() {
  const demoRegistrations = [
    { id: "KOLO-157", amount: 100, plan: "questionnaire", active: true, name: "Olena Ivanenko", email: "olena.demo@example.ch" },
    { id: "KOLO-158", amount: 150, plan: "public", active: true, name: "Andrii Melnyk", email: "andrii.demo@example.ch" },
    { id: "KOLO-159", amount: 100, plan: "questionnaire", active: true, name: "Iryna Kovalenko", email: "iryna.demo@example.ch" },
    { id: "KOLO-160", amount: 200, plan: "donation", active: true, name: "Marta Shevchenko", email: "marta.demo@example.ch" },
    { id: "KOLO-161", amount: 100, plan: "public", active: false, name: "Serhii Bondar", email: "serhii.demo@example.ch" },
    { id: "KOLO-162", amount: 120, plan: "questionnaire", active: true, name: "Kateryna Hrytsenko", email: "kateryna.demo@example.ch" }
  ];

  const demoProfiles = [
    {
      memberId: "KOLO-157",
      fullName: "Olena Ivanenko",
      resumeEmail: "olena.demo@example.ch",
      phone: "+41 76 000 15 70",
      resumeCanton: "Vaud",
      resumeSector: "Образование",
      employment: "Частичная занятость",
      availability: "В течение месяца",
      workPermit: "Status S",
      targetRole: "Координатор языковых курсов",
      summary: "Опыт организации учебных групп, украинский и русский родные, французский B1.",
      experience: "5 лет в образовательных проектах и волонтерской координации.",
      education: "Педагогическое образование, сертификаты фасилитации.",
      skills: "обучение, координация, коммуникация, Google Workspace",
      languages: "Українська C2, Русский C2, Français B1, English B1",
      portfolio: "",
      cvLink: "",
      salary: "35 CHF в час",
      adminContext: "Нужен гибкий график и поддержка с французской терминологией.",
      reviewStatus: "На рассмотрении",
      updatedAt: "2026-06-08T10:30:00.000Z"
    },
    {
      memberId: "KOLO-158",
      fullName: "Andrii Melnyk",
      resumeEmail: "andrii.demo@example.ch",
      phone: "+41 77 000 15 80",
      resumeCanton: "Zurich",
      resumeSector: "Технологии",
      employment: "Проектная работа",
      availability: "Сразу",
      workPermit: "Status S",
      targetRole: "Frontend-разработчик",
      summary: "Создает сайты и простые CRM-интерфейсы, хочет участвовать в цифровой платформе кооператива.",
      experience: "React, HTML, CSS, автоматизация форм, поддержка малого бизнеса.",
      education: "Курсы веб-разработки, портфолио проектов.",
      skills: "JavaScript, React, HTML, CSS, аналитика",
      languages: "Українська C2, English B2, Deutsch A2",
      portfolio: "https://example.ch/andrii",
      cvLink: "",
      salary: "55 CHF в час",
      adminContext: "Готов брать короткие задачи и наставлять новичков.",
      reviewStatus: "Предложена вакансия",
      updatedAt: "2026-06-09T12:15:00.000Z"
    },
    {
      memberId: "KOLO-159",
      fullName: "Iryna Kovalenko",
      resumeEmail: "iryna.demo@example.ch",
      phone: "+41 78 000 15 90",
      resumeCanton: "Bern",
      resumeSector: "Ремесла",
      employment: "Собственный проект",
      availability: "Через 1–3 месяца",
      workPermit: "Status S",
      targetRole: "Мастер текстиля и координатор мастер-классов",
      summary: "Шьет малые серии текстильных изделий и готова вести мастер-классы.",
      experience: "10 лет работы с текстилем, ремонт одежды, сувенирные изделия.",
      education: "Профессиональное училище, дизайн текстиля.",
      skills: "шитье, выкройки, обучение, упаковка продукта",
      languages: "Українська C2, Deutsch A2",
      portfolio: "",
      cvLink: "",
      salary: "по проекту",
      adminContext: "Нужен доступ к оборудованию и помощь с продажами.",
      reviewStatus: "Нужна информация",
      updatedAt: "2026-06-07T09:00:00.000Z"
    },
    {
      memberId: "KOLO-161",
      fullName: "Serhii Bondar",
      resumeEmail: "serhii.demo@example.ch",
      phone: "+41 79 000 16 10",
      resumeCanton: "Ticino",
      resumeSector: "Фермерство",
      employment: "Полная занятость",
      availability: "Сразу",
      workPermit: "Status S",
      targetRole: "Помощник на ферме",
      summary: "Имеет опыт сезонных сельскохозяйственных работ и складской логистики.",
      experience: "Полевые работы, упаковка продукции, водительские задачи.",
      education: "Среднее специальное образование.",
      skills: "фермерство, склад, логистика, базовый итальянский",
      languages: "Українська C2, Italiano A2",
      portfolio: "",
      cvLink: "",
      salary: "4200 CHF в месяц",
      adminContext: "Регистрация аннулирована, проверить возможность восстановления.",
      reviewStatus: "Новая анкета",
      updatedAt: "2026-06-06T14:45:00.000Z"
    },
    {
      memberId: "KOLO-162",
      fullName: "Kateryna Hrytsenko",
      resumeEmail: "kateryna.demo@example.ch",
      phone: "+41 75 000 16 20",
      resumeCanton: "Geneva",
      resumeSector: "Культура",
      employment: "Проектная работа",
      availability: "Обсуждается",
      workPermit: "Status S",
      targetRole: "Куратор культурных событий",
      summary: "Организует выставки, музыкальные встречи и коммуникацию с локальными партнерами.",
      experience: "Культурные события, работа с волонтерами, публичные коммуникации.",
      education: "Культурный менеджмент.",
      skills: "ивенты, партнерства, коммуникация, социальные сети",
      languages: "Українська C2, Français B2, English B1",
      portfolio: "",
      cvLink: "",
      salary: "по проекту",
      adminContext: "Можно предложить медиа-направление и события кооператива.",
      reviewStatus: "Трудоустроен",
      updatedAt: "2026-06-10T16:20:00.000Z"
    }
  ];

  const demoTopics = [
    {
      id: "demo-language-club",
      title: "Языковой клуб для новых участников",
      category: "Образование",
      body: "Предлагаем еженедельные встречи для практики французского и немецкого языка.",
      comments: [{ author: "Olena", message: "Готова помочь с организацией первой группы.", createdAt: "2026-06-08T11:00:00.000Z" }]
    },
    {
      id: "demo-craft-market",
      title: "Осенняя ярмарка ремесел",
      category: "Торговля",
      body: "Нужны производители, упаковка, фото товаров и координатор площадки.",
      comments: []
    }
  ];

  state.registrations = state.registrations || [];
  state.resumeProfiles = state.resumeProfiles || [];
  state.topics = state.topics || [];
  state.activity = state.activity || [];

  let changed = false;
  demoRegistrations.forEach((entry) => {
    if (!state.registrations.some((item) => item.id === entry.id)) {
      state.registrations.push(entry);
      changed = true;
    }
  });
  demoProfiles.forEach((profile) => {
    if (!state.resumeProfiles.some((item) => item.memberId === profile.memberId)) {
      state.resumeProfiles.push(profile);
      changed = true;
    }
  });
  demoTopics.forEach((topic) => {
    if (!state.topics.some((item) => item.id === topic.id)) {
      state.topics.push(topic);
      changed = true;
    }
  });

  if (!changed) return;

  const activeDemoMembers = demoRegistrations.filter((entry) => entry.active && entry.plan !== "donation").length;
  const publicDemoMembers = demoRegistrations.filter((entry) => entry.active && entry.plan === "public").length;
  const paidDemoTotal = demoRegistrations.filter((entry) => entry.active).reduce((sum, entry) => sum + entry.amount, 0);
  state.memberCount = Math.max(state.memberCount || 0, 156 + activeDemoMembers);
  state.registeredTotal = Math.max(state.registeredTotal || 0, 156 + activeDemoMembers);
  state.publicTotal = Math.max(state.publicTotal || 0, 36 + publicDemoMembers);
  state.paidTotal = Math.max(state.paidTotal || 0, 15600 + paidDemoTotal);
  state.activity.push("Добавлены тестовые участники, резюме и темы для проверки админ-панели.");
  saveState();
}

seedTestData();

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function planLabel(plan) {
  return {
    donation: "Поддержка",
    questionnaire: "Членство",
    public: "Публичный участник"
  }[plan] || plan || "Членство";
}

function setLoggedIn(loggedIn) {
  document.querySelector("#adminLogin").hidden = loggedIn;
  document.querySelector("#adminDashboard").hidden = !loggedIn;
  if (loggedIn) renderAdmin();
}

function renderStats() {
  document.querySelector("#adminMembers").textContent = formatNumber(state.memberCount);
  document.querySelector("#adminPaid").textContent = formatMoney(state.paidTotal);
  document.querySelector("#adminProfiles").textContent = formatNumber(state.resumeProfiles?.length || 0);
  document.querySelector("#adminTopics").textContent = formatNumber((state.topics?.length || 0) + (state.polls?.length || 0));
}

function renderRegistrations() {
  const query = document.querySelector("#registrationSearch").value.trim().toLowerCase();
  const rows = document.querySelector("#registrationRows");
  const registrations = (state.registrations || []).filter((entry) => {
    const haystack = [entry.id, entry.name, entry.email, entry.plan].join(" ").toLowerCase();
    return !query || haystack.includes(query);
  });

  rows.innerHTML = registrations.length ? registrations.map((entry) => `
    <tr>
      <td><strong>${escapeHtml(entry.id)}</strong></td>
      <td>${escapeHtml(entry.name || "Без имени")}<br><small>${escapeHtml(entry.email || "")}</small></td>
      <td>${escapeHtml(t(planLabel(entry.plan)))}</td>
      <td>${formatMoney(entry.amount || 0)}</td>
      <td>${entry.active === false ? t("Аннулирована") : t("Активна")}</td>
      <td><button class="admin-mini-button ${entry.active === false ? "" : "danger"}" data-registration-toggle="${escapeHtml(entry.id)}">${entry.active === false ? t("Восстановить") : t("Аннулировать")}</button></td>
    </tr>
  `).join("") : `<tr><td colspan="6"><div class="admin-empty">${t("Заявок не найдено")}</div></td></tr>`;
}

function renderResumes() {
  const query = document.querySelector("#resumeAdminSearch").value.trim().toLowerCase();
  const holder = document.querySelector("#resumeAdminRows");
  const profiles = (state.resumeProfiles || []).filter((profile) => {
    profile.reviewStatus = normalizeResumeStatus(profile.reviewStatus);
    const haystack = [profile.memberId, profile.fullName, profile.targetRole, profile.skills, profile.languages, profile.reviewStatus, t(profile.reviewStatus)].join(" ").toLowerCase();
    return !query || haystack.includes(query);
  });

  holder.innerHTML = profiles.length ? profiles.map((profile) => `
    <article class="admin-record">
      <div>
        <h4>${escapeHtml(profile.fullName || "Без имени")} · ${escapeHtml(profile.memberId || "")}</h4>
        <p><strong>${escapeHtml(profile.targetRole || "Роль не указана")}</strong></p>
        <p>${escapeHtml(profile.summary || "Профессиональное описание не заполнено.")}</p>
        <p>${escapeHtml(profile.resumeSector || "")} ${profile.resumeCanton ? "· " + escapeHtml(profile.resumeCanton) : ""}</p>
      </div>
      <div class="admin-actions">
        <select data-resume-status="${escapeHtml(profile.memberId)}">
          ${resumeStatuses.map((status) => `<option value="${escapeHtml(status)}"${normalizeResumeStatus(profile.reviewStatus) === status ? " selected" : ""}>${status}</option>`).join("")}
        </select>
      </div>
    </article>
  `).join("") : `<div class="admin-empty">${t("Резюме не найдены")}</div>`;
}

function renderTopics() {
  const query = document.querySelector("#topicAdminSearch").value.trim().toLowerCase();
  const holder = document.querySelector("#topicAdminRows");
  const polls = (state.polls || []).filter((poll) => {
    const haystack = [poll.question, poll.status, ...(poll.options || [])].join(" ").toLowerCase();
    return !query || haystack.includes(query);
  });
  const topics = (state.topics || []).filter((topic) => {
    const haystack = [topic.title, topic.category, topic.body].join(" ").toLowerCase();
    return !query || haystack.includes(query);
  });

  const pollRows = polls.map((poll) => `
    <article class="admin-record admin-topic-record">
      <div>
        <h4>${escapeHtml(poll.question || "Без вопроса")}</h4>
        <p><strong>${poll.status === "approved" ? t("Одобрено") : t("На одобрении")}</strong></p>
        <p>${(poll.options || []).map((option) => escapeHtml(option)).join(" · ")}</p>
      </div>
      <div class="admin-actions">
        <button class="admin-mini-button" data-poll-approve="${escapeHtml(poll.id || "")}" type="button">${t("Одобрить")}</button>
        <button class="admin-mini-button danger" data-poll-reject="${escapeHtml(poll.id || "")}" type="button">${t("Отклонить")}</button>
      </div>
    </article>
  `);

  const topicRows = topics.map((topic) => {
    if (!topic.id) topic.id = `topic-${Date.now()}`;
    const comments = separateComments[topic.id]?.length ? separateComments[topic.id] : (topic.comments || []);
    const params = new URLSearchParams({
      id: topic.id || "",
      title: topic.title || "",
      category: topic.category || "",
      body: topic.body || ""
    });
    return `
      <article class="admin-record admin-topic-record">
        <form class="admin-topic-form" data-topic-edit="${escapeHtml(topic.id || "")}">
          <label>${t("Название статьи")}<input name="title" value="${escapeHtml(topic.title || "")}" required></label>
          <label>${t("Категория")}<input name="category" value="${escapeHtml(topic.category || "")}"></label>
          <label>${t("Текст статьи")}<textarea name="body" rows="4" required>${escapeHtml(topic.body || "")}</textarea></label>
          <div class="admin-comment-list">
            <strong>${comments.length} ${t("комментариев")}</strong>
            ${comments.length ? comments.map((comment, index) => `
              <div class="admin-comment-row">
                <span><b>${escapeHtml(comment.author || "Без имени")}</b>: ${escapeHtml(comment.message || "")}</span>
                <button class="admin-mini-button danger" data-comment-delete="${escapeHtml(topic.id || "")}" data-comment-index="${index}" type="button">${t("Удалить комментарий")}</button>
              </div>
            `).join("") : `<p class="muted">${t("Комментариев пока нет")}</p>`}
          </div>
          <div class="admin-actions">
            <button class="admin-mini-button" type="submit">${t("Сохранить статью")}</button>
          </div>
        </form>
        <div class="admin-actions">
          <a class="admin-mini-button" href="topic.html?${params.toString()}" target="_blank" rel="noopener">${t("Открыть")}</a>
          <button class="admin-mini-button danger" data-topic-delete="${escapeHtml(topic.id || "")}" type="button">${t("Удалить статью")}</button>
        </div>
      </article>
    `;
  });

  holder.innerHTML = pollRows.length || topicRows.length
    ? [...pollRows, ...topicRows].join("")
    : `<div class="admin-empty">${t("Темы и голосования не найдены")}</div>`;
}

function renderActivity() {
  const list = document.querySelector("#adminActivity");
  const activity = state.activity || [];
  list.innerHTML = activity.length
    ? activity.slice().reverse().map((entry) => `<li>${escapeHtml(t(entry))}</li>`).join("")
    : `<li>${t("Журнал пуст")}</li>`;
}

function renderAdmin() {
  state = loadState();
  separateComments = loadSeparateComments();
  renderStats();
  renderRegistrations();
  renderResumes();
  renderTopics();
  renderActivity();
  window.koloRefreshLanguage?.();
}

document.querySelector("#adminAuthForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const code = new FormData(event.currentTarget).get("adminCode");
  if (String(code).trim() !== adminCode) {
    document.querySelector("#adminAuthMessage").textContent = t("Неверный код администратора");
    return;
  }
  sessionStorage.setItem(sessionKey, "true");
  setLoggedIn(true);
});

document.querySelector("#adminLogoutButton").addEventListener("click", () => {
  sessionStorage.removeItem(sessionKey);
  setLoggedIn(false);
});

document.querySelectorAll("[data-admin-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-admin-tab]").forEach((tab) => tab.classList.toggle("active", tab === button));
    document.querySelectorAll("[data-admin-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.adminPanel !== button.dataset.adminTab;
    });
  });
});

document.querySelector("#registrationSearch").addEventListener("input", renderRegistrations);
document.querySelector("#resumeAdminSearch").addEventListener("input", renderResumes);
document.querySelector("#topicAdminSearch").addEventListener("input", renderTopics);

document.addEventListener("click", (event) => {
  const registrationId = event.target.dataset.registrationToggle;
  if (registrationId) {
    const registration = state.registrations.find((entry) => entry.id === registrationId);
    if (registration) {
      registration.active = registration.active === false;
      state.activity = [...(state.activity || []), `${registration.id}: статус регистрации изменен администратором.`];
      saveState();
      renderAdmin();
    }
  }

  const topicId = event.target.dataset.topicDelete;
  if (topicId) {
    state.topics = (state.topics || []).filter((topic) => topic.id !== topicId);
    delete separateComments[topicId];
    state.activity = [...(state.activity || []), `${topicId}: тема удалена администратором.`];
    saveState();
    renderAdmin();
  }

  const commentTopicId = event.target.dataset.commentDelete;
  if (commentTopicId) {
    const commentIndex = Number(event.target.dataset.commentIndex);
    const topic = (state.topics || []).find((entry) => entry.id === commentTopicId);
    const comments = separateComments[commentTopicId]?.length ? separateComments[commentTopicId] : (topic?.comments || []);
    if (!Number.isInteger(commentIndex) || !comments[commentIndex]) return;
    comments.splice(commentIndex, 1);
    if (topic) topic.comments = comments;
    separateComments[commentTopicId] = comments;
    state.activity = [...(state.activity || []), `${commentTopicId}: комментарий удален администратором.`];
    saveState();
    renderAdmin();
  }

  const pollApproveId = event.target.dataset.pollApprove;
  if (pollApproveId) {
    const poll = (state.polls || []).find((entry) => entry.id === pollApproveId);
    if (!poll) return;
    poll.status = "approved";
    poll.approvedAt = new Date().toISOString();
    state.activity = [...(state.activity || []), `${poll.question || poll.id}: голосование одобрено администратором.`];
    saveState();
    renderAdmin();
  }

  const pollRejectId = event.target.dataset.pollReject;
  if (pollRejectId) {
    const poll = (state.polls || []).find((entry) => entry.id === pollRejectId);
    state.polls = (state.polls || []).filter((entry) => entry.id !== pollRejectId);
    state.activity = [...(state.activity || []), `${poll?.question || pollRejectId}: голосование отклонено администратором.`];
    saveState();
    renderAdmin();
  }
});

document.addEventListener("submit", (event) => {
  const topicId = event.target.dataset.topicEdit;
  if (!topicId) return;
  event.preventDefault();
  const topic = (state.topics || []).find((entry) => entry.id === topicId);
  if (!topic) return;
  const data = new FormData(event.target);
  topic.title = String(data.get("title") || "").trim();
  topic.category = String(data.get("category") || "").trim() || "Тема сообщества";
  topic.body = String(data.get("body") || "").trim();
  state.activity = [...(state.activity || []), `${topicId}: статья обновлена администратором.`];
  saveState();
  renderAdmin();
});

document.addEventListener("change", (event) => {
  const memberId = event.target.dataset.resumeStatus;
  if (!memberId) return;
  const profile = state.resumeProfiles.find((entry) => entry.memberId === memberId);
  if (!profile) return;
  profile.reviewStatus = normalizeResumeStatus(event.target.value);
  profile.updatedAt = new Date().toISOString();
  state.activity = [...(state.activity || []), `${memberId}: статус резюме изменен на ${profile.reviewStatus}.`];
  saveState();
  renderAdmin();
});

document.querySelector("#clearActivityButton").addEventListener("click", () => {
  state.activity = [];
  saveState();
  renderAdmin();
});

document.querySelector("#adminExportButton").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "kolo-admin-export.json";
  link.click();
  URL.revokeObjectURL(link.href);
});

if (sessionStorage.getItem(sessionKey) === "true") setLoggedIn(true);
window.addEventListener("kolo-language-change", renderAdmin);

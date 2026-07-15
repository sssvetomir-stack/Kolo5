const cabinetStateKey = "kolo-suisse-state";
const cabinetSessionKey = "kolo-member-session";
const cabinetAdminSessionKey = "kolo-admin-session";
const cabinetAdminCode = "KOLO-ADMIN";

const cabinetDefaults = {
  memberCount: 156,
  paidTotal: 15600,
  registeredTotal: 156,
  publicTotal: 36,
  realizedTotal: 14,
  refundTotal: 0,
  registrations: [{ id: "KOLO-156", amount: 100, plan: "questionnaire", active: true, name: "", email: "" }],
  resumeProfiles: [],
  topics: [],
  activity: ["KOLO-156 активен, базовый счетчик готов."]
};

let cabinetState = loadCabinetState();
let activeMemberId = localStorage.getItem(cabinetSessionKey) || "";

function loadCabinetState() {
  try {
    return { ...cabinetDefaults, ...(JSON.parse(localStorage.getItem(cabinetStateKey)) || {}) };
  } catch {
    return { ...cabinetDefaults };
  }
}

function saveCabinetState() {
  localStorage.setItem(cabinetStateKey, JSON.stringify(cabinetState));
}

function ensureCabinetDemoData() {
  const demoRegistrations = [
    { id: "KOLO-157", amount: 100, plan: "questionnaire", active: true, name: "Olena Ivanenko", email: "olena.demo@example.ch" },
    { id: "KOLO-158", amount: 150, plan: "public", active: true, name: "Andrii Melnyk", email: "andrii.demo@example.ch" },
    { id: "KOLO-159", amount: 100, plan: "questionnaire", active: true, name: "Iryna Kovalenko", email: "iryna.demo@example.ch" }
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
      targetRole: "Координатор языковых курсов",
      summary: "Опыт организации учебных групп, украинский и русский родные, французский B1.",
      skills: "обучение, координация, коммуникация, Google Workspace",
      languages: "Українська C2, Русский C2, Français B1, English B1",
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
      targetRole: "Frontend-разработчик",
      summary: "Создает сайты и простые CRM-интерфейсы, хочет участвовать в цифровой платформе кооператива.",
      skills: "JavaScript, React, HTML, CSS, аналитика",
      languages: "Українська C2, English B2, Deutsch A2",
      portfolio: "https://example.ch/andrii",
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
      targetRole: "Мастер текстиля",
      summary: "Шьет малые серии текстильных изделий и готова вести мастер-классы.",
      skills: "шитье, выкройки, обучение, упаковка продукта",
      languages: "Українська C2, Deutsch A2",
      reviewStatus: "Нужна информация",
      updatedAt: "2026-06-07T09:00:00.000Z"
    }
  ];
  cabinetState.registrations = cabinetState.registrations || [];
  cabinetState.resumeProfiles = cabinetState.resumeProfiles || [];
  cabinetState.topics = cabinetState.topics || [];
  let changed = false;
  demoRegistrations.forEach((entry) => {
    if (!cabinetState.registrations.some((item) => item.id === entry.id)) {
      cabinetState.registrations.push(entry);
      changed = true;
    }
  });
  demoProfiles.forEach((profile) => {
    if (!cabinetState.resumeProfiles.some((item) => item.memberId === profile.memberId)) {
      cabinetState.resumeProfiles.push(profile);
      changed = true;
    }
  });
  if (!cabinetState.topics.length) {
    cabinetState.topics.push(
      { id: "talent-fund-contest", title: "Конкурс Фонда поддержки талантов", category: "Совместный проект", body: "Готовим проекты на конкурс микрогрантов для членов кооператива.", comments: [] },
      { id: "zurich-joint-fair", title: "Совместная ярмарка в Zurich", category: "Торговля", body: "Собираем производителей и ремесленников для общей торговой площадки.", comments: [] }
    );
    changed = true;
  }
  if (changed) saveCabinetState();
}

function findRegistration(memberId) {
  return (cabinetState.registrations || []).find((entry) => entry.id.toUpperCase() === memberId.toUpperCase());
}

function findProfile(memberId) {
  return (cabinetState.resumeProfiles || []).find((entry) => entry.memberId.toUpperCase() === memberId.toUpperCase());
}

function formatCabinetMoney(value) {
  return new Intl.NumberFormat(window.koloLocale?.() || "ru-RU", {
    style: "currency",
    currency: "CHF",
    maximumFractionDigits: 0
  }).format(value || 0);
}

function escapeCabinetHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function cabinetT(source) {
  return window.koloT ? window.koloT(source) : source;
}

function getCabinetLanguage() {
  return window.koloLanguage || new URLSearchParams(window.location.search).get("lang") || localStorage.getItem("kolo-language") || "uk";
}

function createCabinetHref(path) {
  const [beforeHash, hash = ""] = String(path).split("#");
  const [pathname, query = ""] = beforeHash.split("?");
  const params = new URLSearchParams(query);
  params.set("lang", getCabinetLanguage());
  return `${pathname}?${params.toString()}${hash ? `#${hash}` : ""}`;
}

function updateCabinetLinks() {
  document.querySelectorAll("[data-cabinet-link]").forEach((link) => {
    link.setAttribute("href", createCabinetHref(link.dataset.cabinetLink));
  });
  document.querySelectorAll(".brand, .nav a, .footer a").forEach((link) => {
    const base = link.getAttribute("href") || "index.html";
    link.setAttribute("href", createCabinetHref(base));
  });
  document.querySelectorAll(".cabinet-toolbar-actions a").forEach((link) => {
    const base = link.getAttribute("href") || "index.html#resume";
    link.setAttribute("href", createCabinetHref(base));
  });
}

function showCabinet(memberId) {
  const registration = findRegistration(memberId);
  if (!registration) return false;
  activeMemberId = registration.id;
  localStorage.setItem(cabinetSessionKey, activeMemberId);
  document.querySelector("#memberLogin").hidden = true;
  document.querySelector("#memberDashboard").hidden = false;
  renderCabinet();
  return true;
}

function renderCabinet() {
  const registration = findRegistration(activeMemberId);
  const profile = findProfile(activeMemberId);
  if (!registration) {
    document.querySelector("#memberLogin").hidden = false;
    document.querySelector("#memberDashboard").hidden = true;
    return;
  }

  const displayName = profile?.fullName || registration.name || registration.id;
  document.querySelector("#memberGreeting").textContent = `${cabinetT("Добро пожаловать")}, ${displayName}`;
  document.querySelector("#cabinetMemberId").textContent = registration.id;
  document.querySelector("#cabinetMemberStatus").textContent = registration.active === false ? cabinetT("Аннулирована") : cabinetT("Активна");
  document.querySelector("#cabinetMemberAmount").textContent = formatCabinetMoney(registration.amount);
  document.querySelector("#cabinetResumeStatus").textContent = profile?.reviewStatus ? cabinetT(profile.reviewStatus) : cabinetT("Анкета не заполнена");

  const form = document.querySelector("#memberProfileForm");
  form.elements.name.value = registration.name || profile?.fullName || "";
  form.elements.email.value = registration.email || profile?.resumeEmail || "";
  form.elements.phone.value = profile?.phone || registration.phone || "";
  form.elements.canton.value = profile?.resumeCanton || registration.canton || "";
  form.elements.memberNote.value = registration.memberNote || "";

  document.querySelector("#cabinetResume").innerHTML = profile ? `
    <dl class="cabinet-resume-list">
      <div><dt>${escapeCabinetHtml(cabinetT("Направление"))}</dt><dd>${escapeCabinetHtml(cabinetT(profile.resumeSector || "-"))}</dd></div>
      <div><dt>${escapeCabinetHtml(cabinetT("Желаемая роль"))}</dt><dd>${escapeCabinetHtml(profile.targetRole || "-")}</dd></div>
      <div><dt>${escapeCabinetHtml(cabinetT("Занятость"))}</dt><dd>${escapeCabinetHtml(cabinetT(profile.employment || "-"))}</dd></div>
      <div><dt>${escapeCabinetHtml(cabinetT("Описание"))}</dt><dd>${escapeCabinetHtml(profile.summary || "-")}</dd></div>
      <div><dt>${escapeCabinetHtml(cabinetT("Навыки"))}</dt><dd>${escapeCabinetHtml(profile.skills || "-")}</dd></div>
      <div><dt>${escapeCabinetHtml(cabinetT("Языки"))}</dt><dd>${escapeCabinetHtml(profile.languages || "-")}</dd></div>
    </dl>
  ` : `
    <p class="cabinet-muted">${escapeCabinetHtml(cabinetT("Профессиональная анкета пока не заполнена."))}</p>
    <a class="button secondary" href="${escapeCabinetHtml(createCabinetHref("index.html#resume"))}">${escapeCabinetHtml(cabinetT("Заполнить анкету"))}</a>
  `;

  const topics = (cabinetState.topics || []).slice(-4).reverse();
  document.querySelector("#cabinetTopics").innerHTML = topics.length ? topics.map((topic) => {
    const params = new URLSearchParams({
      id: topic.id || "",
      title: topic.title || "",
      category: topic.category || "",
      body: topic.body || "",
      lang: getCabinetLanguage()
    });
    return `
      <article class="cabinet-topic">
        <small>${escapeCabinetHtml(cabinetT(topic.category || "Тема"))}</small>
        <a href="topic.html?${params.toString()}">${escapeCabinetHtml(topic.title || "Без названия")}</a>
        <p class="cabinet-muted">${escapeCabinetHtml(topic.body || "")}</p>
      </article>
    `;
  }).join("") : `<p class="cabinet-muted">${escapeCabinetHtml(cabinetT("Тем сообщества пока нет."))}</p>`;
}

ensureCabinetDemoData();

document.querySelector("#memberAuthForm").addEventListener("submit", (event) => {
  event.preventDefault();
  cabinetState = loadCabinetState();
  ensureCabinetDemoData();
  const form = new FormData(event.currentTarget);
  const memberId = String(form.get("memberId") || "").trim().toUpperCase();
  const email = String(form.get("memberEmail") || "").trim().toLowerCase();
  const registration = findRegistration(memberId);
  if (!registration) {
    document.querySelector("#memberAuthMessage").textContent = cabinetT("ID участника не найден.");
    return;
  }
  if (email && registration.email && registration.email.toLowerCase() !== email) {
    document.querySelector("#memberAuthMessage").textContent = cabinetT("Email не совпадает с регистрацией.");
    return;
  }
  showCabinet(registration.id);
});

document.querySelector("#memberProfileForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const registration = findRegistration(activeMemberId);
  if (!registration) return;
  const form = new FormData(event.currentTarget);
  registration.name = String(form.get("name") || "").trim();
  registration.email = String(form.get("email") || "").trim();
  registration.phone = String(form.get("phone") || "").trim();
  registration.canton = String(form.get("canton") || "").trim();
  registration.memberNote = String(form.get("memberNote") || "").trim();
  const profile = findProfile(activeMemberId);
  if (profile) {
    profile.fullName = registration.name || profile.fullName;
    profile.resumeEmail = registration.email || profile.resumeEmail;
    profile.phone = registration.phone || profile.phone;
    profile.resumeCanton = registration.canton || profile.resumeCanton;
    profile.updatedAt = new Date().toISOString();
  }
  cabinetState.activity = [...(cabinetState.activity || []), `${registration.id}: участник обновил личный кабинет.`];
  saveCabinetState();
  document.querySelector("#cabinetSavedState").textContent = `${cabinetT("Сохранено")}: ${new Date().toLocaleString()}`;
  renderCabinet();
});

document.querySelector("#memberLogoutButton").addEventListener("click", () => {
  localStorage.removeItem(cabinetSessionKey);
  activeMemberId = "";
  document.querySelector("#memberLogin").hidden = false;
  document.querySelector("#memberDashboard").hidden = true;
});

document.querySelectorAll("[data-cabinet-admin-form]").forEach((adminForm) => {
  adminForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const code = String(form.get("adminCode") || "").trim();
    const message = event.currentTarget.querySelector("[data-cabinet-admin-message]");
    if (code !== cabinetAdminCode) {
      message.textContent = cabinetT("Неверный код администратора.");
      return;
    }
    sessionStorage.setItem(cabinetAdminSessionKey, "true");
    window.location.href = createCabinetHref("admin.html");
  });
});

updateCabinetLinks();
if (activeMemberId) showCabinet(activeMemberId);
window.addEventListener("kolo-language-change", () => {
  updateCabinetLinks();
  renderCabinet();
});

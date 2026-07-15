(() => {
  const ui = {
    ru: { brand: "Кооператив «Коло»", back: "К документам", print: "Печать / PDF", lang: "Язык", signChair: "Председатель", signSecretary: "Секретарь", date: "Дата", signature: "Подпись" },
    uk: { brand: "Кооператив «Коло»", back: "До документів", print: "Друк / PDF", lang: "Мова", signChair: "Голова", signSecretary: "Секретар", date: "Дата", signature: "Підпис" },
    en: { brand: "Kolo Cooperative", back: "Documents", print: "Print / PDF", lang: "Language", signChair: "Chairperson", signSecretary: "Secretary", date: "Date", signature: "Signature" },
    de: { brand: "Genossenschaft «Kolo»", back: "Dokumente", print: "Drucken / PDF", lang: "Sprache", signChair: "Vorsitz", signSecretary: "Sekretariat", date: "Datum", signature: "Unterschrift" },
    fr: { brand: "Coopérative «Kolo»", back: "Documents", print: "Imprimer / PDF", lang: "Langue", signChair: "Présidence", signSecretary: "Secrétariat", date: "Date", signature: "Signature" },
    it: { brand: "Cooperativa «Kolo»", back: "Documenti", print: "Stampa / PDF", lang: "Lingua", signChair: "Presidenza", signSecretary: "Segreteria", date: "Data", signature: "Firma" }
  };

  const docTitles = {
    "statute.html": {
      ru: ["Статут торгово-промышленного и социального кооператива «Коло»", "Проект базового учредительного документа для кооператива, ориентированного на профессиональную интеграцию переселенцев, развитие талантов, ремесел, торговли, культуры, образования и социальных инициатив в Швейцарии."],
      uk: ["Статут торгово-промислового і соціального кооперативу «Коло»", "Проєкт базового установчого документа для кооперативу, орієнтованого на професійну інтеграцію переселенців, розвиток талантів, ремесел, торгівлі, культури, освіти та соціальних ініціатив у Швейцарії."],
      en: ["Statutes of the Trade, Industrial and Social Cooperative “Kolo”", "Draft founding document for a cooperative focused on professional integration of displaced people, talent development, crafts, trade, culture, education and social initiatives in Switzerland."],
      de: ["Statuten der Handels-, Industrie- und Sozialgenossenschaft «Kolo»", "Entwurf eines Gründungsdokuments für eine Genossenschaft zur beruflichen Integration von Zugewanderten, Talentförderung, Handwerk, Handel, Kultur, Bildung und sozialen Initiativen in der Schweiz."],
      fr: ["Statuts de la coopérative commerciale, industrielle et sociale «Kolo»", "Projet de document fondateur pour une coopérative axée sur l’intégration professionnelle des personnes déplacées, le développement des talents, l’artisanat, le commerce, la culture, l’éducation et les initiatives sociales en Suisse."],
      it: ["Statuto della cooperativa commerciale, industriale e sociale «Kolo»", "Bozza di documento fondativo per una cooperativa dedicata all’integrazione professionale dei migranti, allo sviluppo dei talenti, all’artigianato, al commercio, alla cultura, all’educazione e alle iniziative sociali in Svizzera."]
    },
    "founding-protocol.html": {
      ru: ["Протокол учредительного собрания", "Торгово-промышленного и социального кооператива «Коло»."],
      uk: ["Протокол установчих зборів", "Торгово-промислового і соціального кооперативу «Коло»."],
      en: ["Founding Meeting Minutes", "For the Trade, Industrial and Social Cooperative “Kolo”."],
      de: ["Protokoll der Gründungsversammlung", "Der Handels-, Industrie- und Sozialgenossenschaft «Kolo»."],
      fr: ["Procès-verbal de l’assemblée fondatrice", "De la coopérative commerciale, industrielle et sociale «Kolo»."],
      it: ["Verbale dell’assemblea costitutiva", "Della cooperativa commerciale, industriale e sociale «Kolo»."]
    },
    "internal-regulations.html": {
      ru: ["Регламент внутреннего распорядка", "Документ определяет порядок внутренней работы кооператива, правила поведения участников, использования ресурсов и решения конфликтов."],
      uk: ["Регламент внутрішнього порядку", "Документ визначає порядок внутрішньої роботи кооперативу, правила поведінки учасників, використання ресурсів і вирішення конфліктів."],
      en: ["Internal Rules", "This document defines internal operations, member conduct, use of resources and conflict resolution."],
      de: ["Interne Ordnung", "Dieses Dokument regelt die interne Arbeit der Genossenschaft, das Verhalten der Mitglieder, die Ressourcennutzung und Konfliktlösung."],
      fr: ["Règlement intérieur", "Ce document définit le fonctionnement interne, la conduite des membres, l’utilisation des ressources et la résolution des conflits."],
      it: ["Regolamento interno", "Il documento definisce il funzionamento interno, il comportamento dei membri, l’uso delle risorse e la risoluzione dei conflitti."]
    },
    "financial-regulations.html": {
      ru: ["Финансовый регламент", "Регламент определяет источники финансирования, бюджет, взносы, распределение прибыли, отчетность и контроль."],
      uk: ["Фінансовий регламент", "Регламент визначає джерела фінансування, бюджет, внески, розподіл прибутку, звітність і контроль."],
      en: ["Financial Regulation", "The regulation defines funding sources, budget, contributions, profit allocation, reporting and control."],
      de: ["Finanzreglement", "Das Reglement definiert Finanzierungsquellen, Budget, Beiträge, Gewinnverwendung, Berichterstattung und Kontrolle."],
      fr: ["Règlement financier", "Le règlement définit les sources de financement, le budget, les contributions, l’affectation du bénéfice, les rapports et le contrôle."],
      it: ["Regolamento finanziario", "Il regolamento definisce fonti di finanziamento, budget, contributi, distribuzione degli utili, rendicontazione e controllo."]
    },
    "talent-fund.html": {
      ru: ["Положение о Фонде поддержки талантов", "Фонд поддерживает проекты участников, направленные на раскрытие творческого, ремесленного, предпринимательского и социального потенциала."],
      uk: ["Положення про Фонд підтримки талантів", "Фонд підтримує проєкти учасників, спрямовані на розкриття творчого, ремісничого, підприємницького та соціального потенціалу."],
      en: ["Talent Support Fund Regulation", "The Fund supports member projects that develop creative, craft, entrepreneurial and social potential."],
      de: ["Reglement des Talentförderfonds", "Der Fonds unterstützt Projekte von Mitgliedern zur Entfaltung kreativer, handwerklicher, unternehmerischer und sozialer Potenziale."],
      fr: ["Règlement du Fonds de soutien aux talents", "Le Fonds soutient les projets des membres qui développent le potentiel créatif, artisanal, entrepreneurial et social."],
      it: ["Regolamento del Fondo di sostegno ai talenti", "Il Fondo sostiene progetti dei membri orientati allo sviluppo del potenziale creativo, artigianale, imprenditoriale e sociale."]
    },
    "membership-application.html": {
      ru: ["Заявление о вступлении", "В торгово-промышленный и социальный кооператив «Коло»."],
      uk: ["Заява про вступ", "До торгово-промислового і соціального кооперативу «Коло»."],
      en: ["Membership Application", "To the Trade, Industrial and Social Cooperative “Kolo”."],
      de: ["Beitrittserklärung", "Zur Handels-, Industrie- und Sozialgenossenschaft «Kolo»."],
      fr: ["Demande d’adhésion", "À la coopérative commerciale, industrielle et sociale «Kolo»."],
      it: ["Domanda di adesione", "Alla cooperativa commerciale, industriale e sociale «Kolo»."]
    },
    "code-of-ethics.html": {
      ru: ["Кодекс этики и ценностей", "Кодекс определяет ценности и нормы поведения участников кооператива «Коло»."],
      uk: ["Кодекс етики і цінностей", "Кодекс визначає цінності та норми поведінки учасників кооперативу «Коло»."],
      en: ["Code of Ethics and Values", "The Code defines values and standards of conduct for members of the Kolo Cooperative."],
      de: ["Ethik- und Wertekodex", "Der Kodex definiert Werte und Verhaltensnormen für Mitglieder der Genossenschaft «Kolo»."],
      fr: ["Code d’éthique et de valeurs", "Le Code définit les valeurs et normes de conduite des membres de la coopérative «Kolo»."],
      it: ["Codice etico e dei valori", "Il Codice definisce valori e norme di comportamento per i membri della cooperativa «Kolo»."]
    }
  };

  const sections = {
    "statute.html": {
      ru: [
        ["1. Общие положения", ["Кооператив «Коло» является добровольным объединением физических и юридических лиц, созданным для совместной экономической, социальной, образовательной и культурной деятельности.", "Кооператив действует на принципах добровольного членства, равноправия, взаимопомощи, прозрачности, социальной ответственности и устойчивого развития.", "Юридический адрес, кантон регистрации и официальные представители определяются учредительным собранием и последующими решениями уполномоченных органов."]],
        ["2. Цели и задачи", ["Содействие социальной и профессиональной интеграции переселенцев в Швейцарию.", "Создание условий для раскрытия талантов участников в ремесле, культуре, фермерстве, торговле, технологиях, образовании и социальных проектах.", "Развитие Фонда поддержки талантов, микрогрантов, консультаций, наставничества и иных инструментов поддержки участников."]],
        ["3. Членство", ["Членами Кооператива могут быть совершеннолетние физические лица и юридические лица, разделяющие цели и принципы Кооператива.", "Прием осуществляется на основании заявления, согласия со Статутом и внутренними регламентами, а также решения уполномоченного органа.", "Каждый член обязан соблюдать Статут, Кодекс этики, решения органов управления, финансовую дисциплину и уважительно взаимодействовать с другими участниками."]],
        ["4. Органы управления", ["Высшим органом стратегического управления является Совет представителей, формируемый от направлений деятельности Кооператива.", "Правление осуществляет оперативное управление, организует текущую деятельность и отвечает за исполнение решений Совета представителей.", "Ревизионная комиссия или независимый аудитор осуществляет контроль финансовой отчетности и целевого использования средств."]],
        ["5. Финансы и имущество", ["Имущество Кооператива формируется из взносов, доходов от деятельности, грантов, пожертвований, целевых взносов и партнерских программ.", "Средства используются на развитие Кооператива, социальные программы, поддержку талантов, резервный фонд, инфраструктуру и утвержденные проекты.", "Финансовая отчетность публикуется в доступной для членов форме не реже одного раза в год."]],
        ["6. Заключительные положения", ["Вопросы, не урегулированные Статутом, регулируются внутренними документами Кооператива и применимым законодательством Швейцарии.", "Статут вступает в силу после утверждения учредительным собранием."]]
      ],
      uk: [
        ["1. Загальні положення", ["Кооператив «Коло» є добровільним об’єднанням фізичних і юридичних осіб, створеним для спільної економічної, соціальної, освітньої та культурної діяльності.", "Кооператив діє на принципах добровільного членства, рівноправності, взаємодопомоги, прозорості, соціальної відповідальності та сталого розвитку.", "Юридична адреса, кантон реєстрації та офіційні представники визначаються установчими зборами і подальшими рішеннями уповноважених органів."]],
        ["2. Цілі та завдання", ["Сприяння соціальній і професійній інтеграції переселенців у Швейцарії.", "Створення умов для розкриття талантів учасників у ремеслі, культурі, фермерстві, торгівлі, технологіях, освіті та соціальних проєктах.", "Розвиток Фонду підтримки талантів, мікрогрантів, консультацій, наставництва та інших інструментів підтримки учасників."]],
        ["3. Членство", ["Членами Кооперативу можуть бути повнолітні фізичні особи та юридичні особи, які поділяють цілі й принципи Кооперативу.", "Прийом здійснюється на підставі заяви, згоди зі Статутом і внутрішніми регламентами, а також рішення уповноваженого органу.", "Кожен член зобов’язаний дотримуватися Статуту, Кодексу етики, рішень органів управління, фінансової дисципліни та поважно взаємодіяти з іншими учасниками."]],
        ["4. Органи управління", ["Вищим органом стратегічного управління є Рада представників, що формується від напрямів діяльності Кооперативу.", "Правління здійснює оперативне управління, організовує поточну діяльність і відповідає за виконання рішень Ради представників.", "Ревізійна комісія або незалежний аудитор здійснює контроль фінансової звітності та цільового використання коштів."]],
        ["5. Фінанси і майно", ["Майно Кооперативу формується з внесків, доходів від діяльності, грантів, пожертв, цільових внесків і партнерських програм.", "Кошти використовуються на розвиток Кооперативу, соціальні програми, підтримку талантів, резервний фонд, інфраструктуру та затверджені проєкти.", "Фінансова звітність публікується у доступній для членів формі не рідше одного разу на рік."]],
        ["6. Заключні положення", ["Питання, не врегульовані Статутом, регулюються внутрішніми документами Кооперативу і застосовним законодавством Швейцарії.", "Статут набирає чинності після затвердження установчими зборами."]]
      ],
      en: [
        ["1. General Provisions", ["The Kolo Cooperative is a voluntary association of individuals and legal entities created for joint economic, social, educational and cultural activity.", "The Cooperative operates on the principles of voluntary membership, equality, mutual aid, transparency, social responsibility and sustainable development.", "The legal address, canton of registration and official representatives are determined by the founding meeting and subsequent decisions of authorized bodies."]],
        ["2. Goals and Tasks", ["To support the social and professional integration of displaced people in Switzerland.", "To create conditions for developing members’ talents in crafts, culture, farming, trade, technology, education and social projects.", "To develop the Talent Support Fund, micro-grants, consulting, mentoring and other support tools for members."]],
        ["3. Membership", ["Adult individuals and legal entities that share the goals and principles of the Cooperative may become members.", "Admission is based on an application, acceptance of the Statutes and internal regulations, and a decision of the authorized body.", "Each member must observe the Statutes, Code of Ethics, decisions of governing bodies, financial discipline and respectful cooperation."]],
        ["4. Governing Bodies", ["The highest strategic body is the Council of Representatives, formed from the Cooperative’s areas of activity.", "The Board manages daily operations and is responsible for implementing decisions of the Council of Representatives.", "The Audit Commission or an independent auditor controls financial reporting and targeted use of funds."]],
        ["5. Finance and Property", ["The Cooperative’s property is formed from contributions, operating income, grants, donations, targeted contributions and partnership programs.", "Funds are used for cooperative development, social programs, talent support, reserve fund, infrastructure and approved projects.", "Financial reporting is published in a form accessible to members at least once a year."]],
        ["6. Final Provisions", ["Matters not regulated by the Statutes are governed by internal documents and applicable Swiss law.", "The Statutes enter into force after approval by the founding meeting."]]
      ],
      de: [
        ["1. Allgemeine Bestimmungen", ["Die Genossenschaft «Kolo» ist ein freiwilliger Zusammenschluss natürlicher und juristischer Personen für gemeinsame wirtschaftliche, soziale, bildungsbezogene und kulturelle Tätigkeit.", "Die Genossenschaft handelt nach den Grundsätzen freiwilliger Mitgliedschaft, Gleichberechtigung, gegenseitiger Hilfe, Transparenz, sozialer Verantwortung und nachhaltiger Entwicklung.", "Rechtssitz, Registrierungskanton und offizielle Vertretung werden durch die Gründungsversammlung und spätere Beschlüsse der zuständigen Organe bestimmt."]],
        ["2. Ziele und Aufgaben", ["Förderung der sozialen und beruflichen Integration von Zugewanderten in der Schweiz.", "Schaffung von Bedingungen zur Entfaltung der Talente der Mitglieder in Handwerk, Kultur, Landwirtschaft, Handel, Technologie, Bildung und sozialen Projekten.", "Entwicklung des Talentförderfonds, von Mikrobeiträgen, Beratung, Mentoring und weiteren Unterstützungsinstrumenten."]],
        ["3. Mitgliedschaft", ["Mitglieder können volljährige natürliche Personen und juristische Personen werden, die Ziele und Grundsätze der Genossenschaft teilen.", "Die Aufnahme erfolgt aufgrund eines Antrags, der Zustimmung zu Statuten und Reglementen sowie eines Beschlusses des zuständigen Organs.", "Jedes Mitglied ist verpflichtet, Statuten, Ethik-Kodex, Beschlüsse der Organe, finanzielle Disziplin und respektvolle Zusammenarbeit einzuhalten."]],
        ["4. Organe", ["Oberstes strategisches Organ ist der Vertreterrat, der aus den Tätigkeitsbereichen der Genossenschaft gebildet wird.", "Der Vorstand führt die laufenden Geschäfte und setzt die Beschlüsse des Vertreterrats um.", "Die Revisionsstelle oder ein unabhängiger Prüfer kontrolliert die Finanzberichte und die zweckgebundene Mittelverwendung."]],
        ["5. Finanzen und Vermögen", ["Das Vermögen entsteht aus Beiträgen, Erträgen, Zuschüssen, Spenden, zweckgebundenen Beiträgen und Partnerschaften.", "Die Mittel werden für Entwicklung, soziale Programme, Talentförderung, Reservefonds, Infrastruktur und genehmigte Projekte verwendet.", "Die Finanzberichterstattung wird den Mitgliedern mindestens einmal jährlich zugänglich gemacht."]],
        ["6. Schlussbestimmungen", ["Nicht geregelte Fragen richten sich nach internen Dokumenten und dem anwendbaren Schweizer Recht.", "Die Statuten treten nach Genehmigung durch die Gründungsversammlung in Kraft."]]
      ],
      fr: [
        ["1. Dispositions générales", ["La coopérative «Kolo» est une association volontaire de personnes physiques et morales créée pour une activité économique, sociale, éducative et culturelle commune.", "La coopérative agit selon les principes d’adhésion volontaire, d’égalité, d’entraide, de transparence, de responsabilité sociale et de développement durable.", "L’adresse légale, le canton d’enregistrement et les représentants officiels sont déterminés par l’assemblée fondatrice et les décisions ultérieures."]],
        ["2. Objectifs et tâches", ["Favoriser l’intégration sociale et professionnelle des personnes déplacées en Suisse.", "Créer des conditions pour développer les talents des membres dans l’artisanat, la culture, l’agriculture, le commerce, la technologie, l’éducation et les projets sociaux.", "Développer le Fonds de soutien aux talents, les micro-subventions, le conseil, le mentorat et d’autres outils de soutien."]],
        ["3. Adhésion", ["Les personnes physiques majeures et les personnes morales partageant les objectifs et principes de la coopérative peuvent devenir membres.", "L’admission repose sur une demande, l’acceptation des Statuts et règlements internes, ainsi qu’une décision de l’organe compétent.", "Chaque membre doit respecter les Statuts, le Code d’éthique, les décisions des organes, la discipline financière et une coopération respectueuse."]],
        ["4. Organes", ["L’organe stratégique suprême est le Conseil des représentants, formé à partir des domaines d’activité de la coopérative.", "Le Comité gère les opérations courantes et exécute les décisions du Conseil des représentants.", "La Commission de révision ou un auditeur indépendant contrôle les rapports financiers et l’usage ciblé des fonds."]],
        ["5. Finances et patrimoine", ["Le patrimoine provient des contributions, revenus d’activité, subventions, dons, contributions ciblées et partenariats.", "Les fonds servent au développement, aux programmes sociaux, au soutien des talents, à la réserve, à l’infrastructure et aux projets approuvés.", "Le rapport financier est mis à disposition des membres au moins une fois par an."]],
        ["6. Dispositions finales", ["Les questions non réglées par les Statuts sont régies par les documents internes et le droit suisse applicable.", "Les Statuts entrent en vigueur après approbation par l’assemblée fondatrice."]]
      ],
      it: [
        ["1. Disposizioni generali", ["La cooperativa «Kolo» è un’associazione volontaria di persone fisiche e giuridiche creata per attività economiche, sociali, educative e culturali comuni.", "La cooperativa opera secondo i principi di adesione volontaria, uguaglianza, mutuo aiuto, trasparenza, responsabilità sociale e sviluppo sostenibile.", "Sede legale, cantone di registrazione e rappresentanti ufficiali sono determinati dall’assemblea costitutiva e dalle successive decisioni degli organi competenti."]],
        ["2. Obiettivi e compiti", ["Favorire l’integrazione sociale e professionale dei migranti in Svizzera.", "Creare condizioni per sviluppare i talenti dei membri in artigianato, cultura, agricoltura, commercio, tecnologia, educazione e progetti sociali.", "Sviluppare il Fondo di sostegno ai talenti, micro-grant, consulenza, mentoring e altri strumenti di supporto."]],
        ["3. Adesione", ["Possono diventare membri persone fisiche maggiorenni e persone giuridiche che condividono obiettivi e principi della cooperativa.", "L’ammissione avviene su domanda, accettazione dello Statuto e dei regolamenti interni, e decisione dell’organo competente.", "Ogni membro deve rispettare Statuto, Codice etico, decisioni degli organi, disciplina finanziaria e cooperazione rispettosa."]],
        ["4. Organi", ["L’organo strategico supremo è il Consiglio dei rappresentanti, formato dai settori di attività della cooperativa.", "La Direzione gestisce l’attività corrente e attua le decisioni del Consiglio dei rappresentanti.", "La Commissione di revisione o un revisore indipendente controlla la rendicontazione finanziaria e l’uso mirato dei fondi."]],
        ["5. Finanze e patrimonio", ["Il patrimonio deriva da contributi, redditi di attività, sovvenzioni, donazioni, contributi mirati e partnership.", "I fondi sono utilizzati per sviluppo, programmi sociali, sostegno ai talenti, riserva, infrastruttura e progetti approvati.", "La rendicontazione finanziaria è resa accessibile ai membri almeno una volta all’anno."]],
        ["6. Disposizioni finali", ["Le questioni non regolate dallo Statuto sono disciplinate dai documenti interni e dalla legge svizzera applicabile.", "Lo Statuto entra in vigore dopo l’approvazione dell’assemblea costitutiva."]]
      ]
    }
  };

  const shared = {
    "founding-protocol.html": {
      ru: [["Данные собрания", ["Дата проведения: «___» ____________ 20__ года.", "Место проведения: ______________________________.", "Форма проведения: очно / онлайн / смешанная."]], ["Повестка дня", ["Создание кооператива «Коло».", "Утверждение Статута.", "Определение взносов.", "Избрание органов управления.", "Утверждение внутренних документов."]], ["Решили", ["Создать торгово-промышленный и социальный кооператив «Коло».", "Утвердить Статут в предложенной редакции.", "Утвердить представительную систему управления через Совет представителей.", "Поручить Правлению подготовить документы для регистрации."]]],
      uk: [["Дані зборів", ["Дата проведення: «___» ____________ 20__ року.", "Місце проведення: ______________________________.", "Форма проведення: очно / онлайн / змішана."]], ["Порядок денний", ["Створення кооперативу «Коло».", "Затвердження Статуту.", "Визначення внесків.", "Обрання органів управління.", "Затвердження внутрішніх документів."]], ["Вирішили", ["Створити торгово-промисловий і соціальний кооператив «Коло».", "Затвердити Статут у запропонованій редакції.", "Затвердити представницьку систему управління через Раду представників.", "Доручити Правлінню підготувати документи для реєстрації."]]],
      en: [["Meeting Data", ["Date: “___” ____________ 20__.", "Place: ______________________________.", "Format: in person / online / mixed."]], ["Agenda", ["Creation of the Kolo Cooperative.", "Approval of the Statutes.", "Determination of contributions.", "Election of governing bodies.", "Approval of internal documents."]], ["Resolved", ["To create the Trade, Industrial and Social Cooperative “Kolo”.", "To approve the Statutes in the proposed wording.", "To approve representative governance through the Council of Representatives.", "To instruct the Board to prepare registration documents."]]],
      de: [["Angaben zur Versammlung", ["Datum: «___» ____________ 20__.", "Ort: ______________________________.", "Form: Präsenz / online / gemischt."]], ["Traktanden", ["Gründung der Genossenschaft «Kolo».", "Genehmigung der Statuten.", "Festlegung der Beiträge.", "Wahl der Organe.", "Genehmigung interner Dokumente."]], ["Beschlüsse", ["Die Handels-, Industrie- und Sozialgenossenschaft «Kolo» wird gegründet.", "Die Statuten werden in der vorgeschlagenen Fassung genehmigt.", "Die repräsentative Governance durch den Vertreterrat wird genehmigt.", "Der Vorstand wird beauftragt, die Registrierung vorzubereiten."]]],
      fr: [["Données de l’assemblée", ["Date : «___» ____________ 20__.", "Lieu : ______________________________.", "Format : présentiel / en ligne / mixte."]], ["Ordre du jour", ["Création de la coopérative «Kolo».", "Approbation des Statuts.", "Détermination des contributions.", "Élection des organes.", "Approbation des documents internes."]], ["Décisions", ["Créer la coopérative commerciale, industrielle et sociale «Kolo».", "Approuver les Statuts dans la version proposée.", "Approuver la gouvernance représentative par le Conseil des représentants.", "Mandater le Comité pour préparer l’enregistrement."]]],
      it: [["Dati dell’assemblea", ["Data: «___» ____________ 20__.", "Luogo: ______________________________.", "Formato: presenza / online / misto."]], ["Ordine del giorno", ["Creazione della cooperativa «Kolo».", "Approvazione dello Statuto.", "Determinazione dei contributi.", "Elezione degli organi.", "Approvazione dei documenti interni."]], ["Decisioni", ["Creare la cooperativa commerciale, industriale e sociale «Kolo».", "Approvare lo Statuto nella versione proposta.", "Approvare la governance rappresentativa tramite Consiglio dei rappresentanti.", "Incaricare la Direzione di preparare la registrazione."]]]
    },
    "internal-regulations.html": {
      ru: [["1. Общие положения", ["Регламент обязателен для всех членов, работников, представителей органов управления и участников проектов.", "Регламент применяется вместе со Статутом, Финансовым регламентом и Кодексом этики."]], ["2. Членство и участие", ["Новые участники подают заявление и подтверждают согласие с документами Кооператива.", "Участник обязан соблюдать сроки, договоренности и уважительно взаимодействовать с другими членами."]], ["3. Ресурсы и конфликты", ["Ресурсы Кооператива используются только по согласованному назначению.", "Конфликты решаются через диалог, медиацию, Этический комитет или Совет представителей."]]],
      uk: [["1. Загальні положення", ["Регламент обов’язковий для всіх членів, працівників, представників органів управління та учасників проєктів.", "Регламент застосовується разом зі Статутом, Фінансовим регламентом і Кодексом етики."]], ["2. Членство та участь", ["Нові учасники подають заяву і підтверджують згоду з документами Кооперативу.", "Учасник зобов’язаний дотримуватися строків, домовленостей і поважно взаємодіяти з іншими членами."]], ["3. Ресурси і конфлікти", ["Ресурси Кооперативу використовуються лише за погодженим призначенням.", "Конфлікти вирішуються через діалог, медіацію, Етичний комітет або Раду представників."]]],
      en: [["1. General Provisions", ["The rules are binding on all members, employees, governing body representatives and project participants.", "They apply together with the Statutes, Financial Regulation and Code of Ethics."]], ["2. Membership and Participation", ["New members submit an application and confirm acceptance of the Cooperative documents.", "Members must respect deadlines, agreements and cooperate respectfully."]], ["3. Resources and Conflicts", ["Cooperative resources are used only for approved purposes.", "Conflicts are resolved through dialogue, mediation, the Ethics Committee or the Council of Representatives."]]],
      de: [["1. Allgemeines", ["Die Ordnung ist für alle Mitglieder, Mitarbeitenden, Organe und Projektteilnehmenden verbindlich.", "Sie gilt zusammen mit Statuten, Finanzreglement und Ethik-Kodex."]], ["2. Mitgliedschaft und Teilnahme", ["Neue Mitglieder stellen einen Antrag und bestätigen die Zustimmung zu den Dokumenten.", "Mitglieder halten Fristen und Vereinbarungen ein und arbeiten respektvoll zusammen."]], ["3. Ressourcen und Konflikte", ["Ressourcen der Genossenschaft werden nur für genehmigte Zwecke verwendet.", "Konflikte werden durch Dialog, Mediation, Ethikkomitee oder Vertreterrat gelöst."]]],
      fr: [["1. Dispositions générales", ["Le règlement s’applique à tous les membres, employés, représentants des organes et participants aux projets.", "Il s’applique avec les Statuts, le Règlement financier et le Code d’éthique."]], ["2. Adhésion et participation", ["Les nouveaux membres déposent une demande et confirment leur accord avec les documents.", "Les membres respectent délais, accords et coopération respectueuse."]], ["3. Ressources et conflits", ["Les ressources sont utilisées uniquement aux fins approuvées.", "Les conflits sont résolus par dialogue, médiation, comité d’éthique ou Conseil des représentants."]]],
      it: [["1. Disposizioni generali", ["Il regolamento è vincolante per membri, dipendenti, rappresentanti degli organi e partecipanti ai progetti.", "Si applica insieme a Statuto, Regolamento finanziario e Codice etico."]], ["2. Adesione e partecipazione", ["I nuovi membri presentano domanda e confermano l’accettazione dei documenti.", "I membri rispettano scadenze, accordi e cooperano con rispetto."]], ["3. Risorse e conflitti", ["Le risorse della cooperativa sono usate solo per scopi approvati.", "I conflitti sono risolti tramite dialogo, mediazione, Comitato etico o Consiglio dei rappresentanti."]]]
    }
  };

  function makeSimple(titleMap) {
    return titleMap;
  }

  const simpleSections = {
    "financial-regulations.html": makeSimple({
      ru: [["1. Источники финансирования", ["Вступительные и членские взносы, целевые взносы, пожертвования, доходы от деятельности, гранты и партнерские программы."]], ["2. Бюджет и прибыль", ["Бюджет формируется ежегодно и утверждается Советом представителей.", "Прибыль направляется на развитие, Фонд поддержки талантов, резервный фонд и утвержденные проекты."]], ["3. Отчетность", ["Правление готовит квартальные сводки и годовой финансовый отчет.", "Ревизионная комиссия или аудитор проверяет отчетность."]]],
      uk: [["1. Джерела фінансування", ["Вступні та членські внески, цільові внески, пожертви, доходи від діяльності, гранти і партнерські програми."]], ["2. Бюджет і прибуток", ["Бюджет формується щороку і затверджується Радою представників.", "Прибуток спрямовується на розвиток, Фонд підтримки талантів, резервний фонд і затверджені проєкти."]], ["3. Звітність", ["Правління готує квартальні зведення і річний фінансовий звіт.", "Ревізійна комісія або аудитор перевіряє звітність."]]],
      en: [["1. Funding Sources", ["Admission and membership fees, targeted contributions, donations, operating income, grants and partnership programs."]], ["2. Budget and Profit", ["The budget is prepared annually and approved by the Council of Representatives.", "Profit is directed to development, the Talent Support Fund, reserve fund and approved projects."]], ["3. Reporting", ["The Board prepares quarterly summaries and an annual financial report.", "The Audit Commission or auditor reviews the accounts."]]],
      de: [["1. Finanzierungsquellen", ["Eintritts- und Mitgliederbeiträge, zweckgebundene Beiträge, Spenden, Erträge, Zuschüsse und Partnerschaften."]], ["2. Budget und Gewinn", ["Das Budget wird jährlich erstellt und vom Vertreterrat genehmigt.", "Gewinn wird für Entwicklung, Talentförderfonds, Reservefonds und genehmigte Projekte verwendet."]], ["3. Berichterstattung", ["Der Vorstand erstellt Quartalsübersichten und einen Jahresfinanzbericht.", "Revision oder Prüfer kontrollieren die Berichte."]]],
      fr: [["1. Sources de financement", ["Cotisations d’entrée et d’adhésion, contributions ciblées, dons, revenus d’activité, subventions et partenariats."]], ["2. Budget et bénéfice", ["Le budget est préparé chaque année et approuvé par le Conseil des représentants.", "Le bénéfice est affecté au développement, au Fonds des talents, à la réserve et aux projets approuvés."]], ["3. Rapports", ["Le Comité prépare des synthèses trimestrielles et un rapport financier annuel.", "La révision ou l’auditeur contrôle les comptes."]]],
      it: [["1. Fonti di finanziamento", ["Quote di ingresso e adesione, contributi mirati, donazioni, redditi, sovvenzioni e partnership."]], ["2. Budget e utile", ["Il budget è preparato annualmente e approvato dal Consiglio dei rappresentanti.", "L’utile è destinato a sviluppo, Fondo talenti, riserva e progetti approvati."]], ["3. Rendicontazione", ["La Direzione prepara riepiloghi trimestrali e un rapporto finanziario annuale.", "La revisione o il revisore controlla i conti."]]]
    }),
    "talent-fund.html": makeSimple({
      ru: [["1. Цели Фонда", ["Финансирование образовательных, ремесленных, культурных, фермерских, технологических и социальных проектов.", "Поддержка переселенцев через обучение, наставничество, оборудование, ярмарки и запуск инициатив."]], ["2. Формы поддержки", ["Микрогранты до 3 000 CHF, беспроцентные микрозаймы, сертификаты на обучение, консультации, выставки и ярмарки."]], ["3. Заявки и отчетность", ["Заявитель подает описание проекта, бюджет, сроки и ожидаемый результат.", "Получатель предоставляет отчет о целевом использовании средств."]]],
      uk: [["1. Цілі Фонду", ["Фінансування освітніх, ремісничих, культурних, фермерських, технологічних і соціальних проєктів.", "Підтримка переселенців через навчання, наставництво, обладнання, ярмарки і запуск ініціатив."]], ["2. Форми підтримки", ["Мікрогранти до 3 000 CHF, безвідсоткові позики, сертифікати на навчання, консультації, виставки і ярмарки."]], ["3. Заявки і звітність", ["Заявник подає опис проєкту, бюджет, строки та очікуваний результат.", "Отримувач надає звіт про цільове використання коштів."]]],
      en: [["1. Fund Goals", ["Funding educational, craft, cultural, farming, technology and social projects.", "Supporting displaced people through training, mentoring, equipment, fairs and initiative launch."]], ["2. Forms of Support", ["Micro-grants up to CHF 3,000, interest-free microloans, training certificates, consulting, exhibitions and fairs."]], ["3. Applications and Reporting", ["The applicant submits a project description, budget, timeline and expected result.", "The recipient reports on targeted use of funds."]]],
      de: [["1. Ziele des Fonds", ["Finanzierung von Bildungs-, Handwerks-, Kultur-, Landwirtschafts-, Technologie- und Sozialprojekten.", "Unterstützung Zugewanderter durch Ausbildung, Mentoring, Ausrüstung, Märkte und Projektstart."]], ["2. Unterstützungsformen", ["Mikrobeiträge bis 3 000 CHF, zinslose Darlehen, Bildungsgutscheine, Beratung, Ausstellungen und Märkte."]], ["3. Anträge und Berichte", ["Der Antrag enthält Projektbeschreibung, Budget, Zeitplan und erwartetes Ergebnis.", "Empfänger berichten über die zweckgebundene Mittelverwendung."]]],
      fr: [["1. Objectifs du Fonds", ["Financer des projets éducatifs, artisanaux, culturels, agricoles, technologiques et sociaux.", "Soutenir les personnes déplacées par formation, mentorat, équipement, foires et lancement d’initiatives."]], ["2. Formes de soutien", ["Micro-subventions jusqu’à 3 000 CHF, prêts sans intérêt, certificats de formation, conseil, expositions et foires."]], ["3. Demandes et rapports", ["Le demandeur fournit description, budget, calendrier et résultat attendu.", "Le bénéficiaire rend compte de l’usage ciblé des fonds."]]],
      it: [["1. Obiettivi del Fondo", ["Finanziare progetti educativi, artigianali, culturali, agricoli, tecnologici e sociali.", "Sostenere i migranti tramite formazione, mentoring, attrezzature, fiere e avvio di iniziative."]], ["2. Forme di sostegno", ["Micro-grant fino a 3 000 CHF, prestiti senza interessi, certificati formativi, consulenza, mostre e fiere."]], ["3. Domande e rendicontazione", ["Il richiedente presenta descrizione, budget, tempi e risultato atteso.", "Il beneficiario riferisce sull’uso mirato dei fondi."]]]
    }),
    "membership-application.html": makeSimple({
      ru: [["Данные заявителя", ["ФИО, дата рождения, адрес, телефон, e-mail, гражданство или статус пребывания."]], ["Сфера участия", ["Ремесло, торговля, фермерство, культура, образование, технологии, социальные проекты или другое направление."]], ["Заявление и согласие", ["Прошу принять меня в члены кооператива «Коло». Подтверждаю согласие со Статутом, регламентами и Кодексом этики."]]],
      uk: [["Дані заявника", ["ПІБ, дата народження, адреса, телефон, e-mail, громадянство або статус перебування."]], ["Сфера участі", ["Ремесло, торгівля, фермерство, культура, освіта, технології, соціальні проєкти або інший напрям."]], ["Заява і згода", ["Прошу прийняти мене в члени кооперативу «Коло». Підтверджую згоду зі Статутом, регламентами і Кодексом етики."]]],
      en: [["Applicant Data", ["Full name, date of birth, address, phone, e-mail, citizenship or residence status."]], ["Participation Area", ["Crafts, trade, farming, culture, education, technology, social projects or another area."]], ["Application and Consent", ["I request admission as a member of the Kolo Cooperative. I confirm acceptance of the Statutes, regulations and Code of Ethics."]]],
      de: [["Angaben zur Person", ["Name, Geburtsdatum, Adresse, Telefon, E-Mail, Staatsangehörigkeit oder Aufenthaltsstatus."]], ["Tätigkeitsbereich", ["Handwerk, Handel, Landwirtschaft, Kultur, Bildung, Technologie, soziale Projekte oder anderes."]], ["Antrag und Zustimmung", ["Ich beantrage die Aufnahme als Mitglied der Genossenschaft «Kolo» und bestätige die Zustimmung zu Statuten, Reglementen und Ethik-Kodex."]]],
      fr: [["Données du demandeur", ["Nom, date de naissance, adresse, téléphone, e-mail, nationalité ou statut de séjour."]], ["Domaine de participation", ["Artisanat, commerce, agriculture, culture, éducation, technologie, projets sociaux ou autre."]], ["Demande et accord", ["Je demande mon admission comme membre de la coopérative «Kolo» et confirme mon accord avec les Statuts, règlements et Code d’éthique."]]],
      it: [["Dati del richiedente", ["Nome, data di nascita, indirizzo, telefono, e-mail, cittadinanza o status di soggiorno."]], ["Area di partecipazione", ["Artigianato, commercio, agricoltura, cultura, educazione, tecnologia, progetti sociali o altro."]], ["Domanda e consenso", ["Chiedo di essere ammesso come membro della cooperativa «Kolo» e confermo l’accettazione di Statuto, regolamenti e Codice etico."]]]
    }),
    "code-of-ethics.html": makeSimple({
      ru: [["1. Основные принципы", ["Честность, открытость, взаимопомощь, ответственность и справедливость.", "Участники уважают друг друга и соблюдают договоренности."]], ["2. Ценности", ["Уважение к человеку, социальная интеграция, развитие талантов, экологичность и культура диалога."]], ["3. Ответственность", ["Нарушения рассматриваются Этическим комитетом, Советом представителей или Правлением."]]],
      uk: [["1. Основні принципи", ["Чесність, відкритість, взаємодопомога, відповідальність і справедливість.", "Учасники поважають одне одного і дотримуються домовленостей."]], ["2. Цінності", ["Повага до людини, соціальна інтеграція, розвиток талантів, екологічність і культура діалогу."]], ["3. Відповідальність", ["Порушення розглядаються Етичним комітетом, Радою представників або Правлінням."]]],
      en: [["1. Principles", ["Honesty, openness, mutual support, responsibility and fairness.", "Members respect each other and honor agreements."]], ["2. Values", ["Respect for the person, social integration, talent development, sustainability and culture of dialogue."]], ["3. Responsibility", ["Violations are reviewed by the Ethics Committee, Council of Representatives or Board."]]],
      de: [["1. Grundsätze", ["Ehrlichkeit, Offenheit, gegenseitige Hilfe, Verantwortung und Fairness.", "Mitglieder respektieren einander und halten Vereinbarungen ein."]], ["2. Werte", ["Respekt vor dem Menschen, soziale Integration, Talentförderung, Nachhaltigkeit und Dialogkultur."]], ["3. Verantwortung", ["Verstöße werden durch Ethikkomitee, Vertreterrat oder Vorstand geprüft."]]],
      fr: [["1. Principes", ["Honnêteté, ouverture, entraide, responsabilité et équité.", "Les membres se respectent et respectent les accords."]], ["2. Valeurs", ["Respect de la personne, intégration sociale, développement des talents, durabilité et culture du dialogue."]], ["3. Responsabilité", ["Les violations sont examinées par le Comité d’éthique, le Conseil des représentants ou le Comité."]]],
      it: [["1. Principi", ["Onestà, apertura, mutuo aiuto, responsabilità ed equità.", "I membri si rispettano e rispettano gli accordi."]], ["2. Valori", ["Rispetto della persona, integrazione sociale, sviluppo dei talenti, sostenibilità e cultura del dialogo."]], ["3. Responsabilità", ["Le violazioni sono esaminate dal Comitato etico, dal Consiglio dei rappresentanti o dalla Direzione."]]]
    })
  };

  const supported = ["uk", "en", "de", "fr", "it", "ru"];

  function fileKey() {
    return window.location.pathname.split("/").pop();
  }

  function language() {
    const url = new URLSearchParams(window.location.search).get("lang");
    const saved = localStorage.getItem("kolo-language");
    return supported.includes(url) ? url : supported.includes(saved) ? saved : "uk";
  }

  function sectionData(key, lang) {
    if (key === "statute.html") return sections[key][lang] || sections[key].ru;
    return shared[key]?.[lang] || simpleSections[key]?.[lang] || shared[key]?.ru || simpleSections[key]?.ru || [];
  }

  function render() {
    const key = fileKey();
    const lang = language();
    const t = ui[lang] || ui.uk;
    const header = docTitles[key]?.[lang] || docTitles[key]?.ru;
    if (!header) return;
    localStorage.setItem("kolo-language", lang);
    document.documentElement.lang = lang;
    document.title = `${header[0]} | Kolo`;
    const options = supported.map((code) => `<option value="${code}" ${code === lang ? "selected" : ""}>${code.toUpperCase()}</option>`).join("");
    const body = `
      <header class="doc-top">
        <div class="brand"><span class="brand-mark">K</span><span>${t.brand}</span></div>
        <div class="doc-actions">
          <a href="../documents.html?lang=${lang}">${t.back}</a>
          <select id="docLanguage" aria-label="${t.lang}">${options}</select>
          <button onclick="window.print()">${t.print}</button>
        </div>
      </header>
      <h1>${header[0]}</h1>
      <p class="lead">${header[1]}</p>
      ${sectionData(key, lang).map(([title, items]) => `<section><h2>${title}</h2><ol>${items.map((item) => `<li>${item}</li>`).join("")}</ol></section>`).join("")}
      <div class="signature-grid"><div class="signature">${t.signChair}<br><br>________________________</div><div class="signature">${t.signSecretary || t.signature}<br><br>________________________</div></div>
    `;
    document.querySelector(".document").innerHTML = body;
    document.querySelector("#docLanguage").addEventListener("change", (event) => {
      const next = event.target.value;
      localStorage.setItem("kolo-language", next);
      window.location.search = `?lang=${next}`;
    });
  }

  document.addEventListener("DOMContentLoaded", render);
})();

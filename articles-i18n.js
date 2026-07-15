(() => {
  const labels = {
    uk: { open: "Відкрити статтю", all: "Усі статті", home: "На головну", footer: "Статті кооперативу" },
    en: { open: "Open article", all: "All articles", home: "Home", footer: "Cooperative articles" },
    de: { open: "Artikel öffnen", all: "Alle Artikel", home: "Zur Startseite", footer: "Artikel der Genossenschaft" },
    fr: { open: "Ouvrir l’article", all: "Tous les articles", home: "Accueil", footer: "Articles de la coopérative" },
    it: { open: "Apri l’articolo", all: "Tutti gli articoli", home: "Home", footer: "Articoli della cooperativa" },
    ru: { open: "Открыть статью", all: "Все статьи", home: "На главную", footer: "Статьи кооператива" }
  };

  const list = {
    uk: {
      title: "Статті кооперативу",
      eyebrow: "Концепція і розвиток",
      intro: "Матеріали про підприємницький союз, категорії участі, мережу DREVO, сталі технології та п’ять напрямів розвитку.",
      items: [
        ["КОЛО — кооператив нового покоління", "Спільнота людей, які розкривають таланти, створюють проєкти та будують майбутнє разом.", "article-kolo-cooperative.html"],
        ["Союз підприємців «Спільна Справа»", "Закрита спільнота підприємців, майстрів, фахівців та інвесторів, заснована на довірі, якості та взаємній підтримці.", "article-entrepreneur-union.html"],
        ["Категорії участі в кооперативі", "Пайовик, вкладник, інвестор і цільовий інвестор: права, внески, інвестиції та внутрішня економічна мережа у швейцарській моделі.", "article-participation-types.html"],
        ["Новий етап розвитку DREVO", "Кооператив на основі артілі, рекомендації, ради напрямів і мережа довіри для розвитку проєктів та спільної справи.", "article-new-development-drevo.html"],
        ["Технології сталого розвитку", "Енергоефективність, відновлювана енергія, екологічне виробництво, водні технології та інфраструктура майбутнього.", "article-sustainable-technologies.html"],
        ["П’ять напрямів кооперативу DREVO", "Культура, здоров’я, їжа, проживання і технології як п’ять взаємопов’язаних коренів сталої спільноти.", "article-five-directions.html"]
      ]
    },
    en: {
      title: "Cooperative Articles",
      eyebrow: "Concept and Development",
      intro: "Materials about the entrepreneurs’ union, participation categories, the DREVO network, sustainable technologies, and five development areas.",
      items: [
        ["KOLO — A New Generation Cooperative", "A community where people reveal talents, create projects, and build the future together.", "article-kolo-cooperative.html"],
        ["Entrepreneurs’ Union “Common Cause”", "A trusted community of entrepreneurs, craftspeople, specialists, and investors built on reputation, quality, and mutual support.", "article-entrepreneur-union.html"],
        ["Participation Categories in the Cooperative", "Member-shareholder, contributor, investor, and project investor: rights, fees, investment logic, and the internal Swiss-style economic network.", "article-participation-types.html"],
        ["A New Stage of DREVO Development", "An artel-based cooperative model with recommendations, sector councils, and a trust network for projects and common work.", "article-new-development-drevo.html"],
        ["Sustainable Development Technologies", "Energy efficiency, renewable energy, ecological production, water technologies, and future-oriented local infrastructure.", "article-sustainable-technologies.html"],
        ["Five Directions of the DREVO Cooperative", "Culture, health, food, living, and technology as five connected roots of a sustainable community.", "article-five-directions.html"]
      ]
    },
    de: {
      title: "Artikel der Genossenschaft",
      eyebrow: "Konzept und Entwicklung",
      intro: "Materialien über den Unternehmerbund, Beteiligungsformen, das DREVO-Netzwerk, nachhaltige Technologien und fünf Entwicklungsrichtungen.",
      items: [
        ["KOLO — Genossenschaft einer neuen Generation", "Eine Gemeinschaft, in der Menschen Talente entfalten, Projekte schaffen und gemeinsam Zukunft gestalten.", "article-kolo-cooperative.html"],
        ["Unternehmerbund „Gemeinsame Sache“", "Eine vertrauensbasierte Gemeinschaft von Unternehmern, Handwerkern, Fachleuten und Investoren, getragen von Qualität und gegenseitiger Unterstützung.", "article-entrepreneur-union.html"],
        ["Beteiligungsformen in der Genossenschaft", "Genossenschaftsmitglied, Einleger, Investor und Projektinvestor: Rechte, Beiträge, Investitionen und internes Wirtschaftsnetz nach Schweizer Modell.", "article-participation-types.html"],
        ["Neue Entwicklungsphase von DREVO", "Ein genossenschaftliches Modell auf Artel-Basis mit Empfehlungen, Fachräten und einem Vertrauensnetz für Projekte.", "article-new-development-drevo.html"],
        ["Technologien der nachhaltigen Entwicklung", "Energieeffizienz, erneuerbare Energie, ökologische Produktion, Wassertechnologien und Infrastruktur der Zukunft.", "article-sustainable-technologies.html"],
        ["Fünf Richtungen der DREVO-Genossenschaft", "Kultur, Gesundheit, Ernährung, Wohnen und Technologie als fünf verbundene Wurzeln einer nachhaltigen Gemeinschaft.", "article-five-directions.html"]
      ]
    },
    fr: {
      title: "Articles de la coopérative",
      eyebrow: "Concept et développement",
      intro: "Documents sur l’union d’entrepreneurs, les formes de participation, le réseau DREVO, les technologies durables et cinq axes de développement.",
      items: [
        ["KOLO — coopérative nouvelle génération", "Une communauté où les personnes révèlent leurs talents, créent des projets et construisent l’avenir ensemble.", "article-kolo-cooperative.html"],
        ["Union d’entrepreneurs « Cause commune »", "Une communauté d’entrepreneurs, d’artisans, de spécialistes et d’investisseurs fondée sur la confiance, la qualité et l’entraide.", "article-entrepreneur-union.html"],
        ["Catégories de participation à la coopérative", "Sociétaire, contributeur, investisseur et investisseur ciblé : droits, apports, logique d’investissement et réseau économique interne.", "article-participation-types.html"],
        ["Nouvelle étape du développement DREVO", "Un modèle coopératif inspiré de l’artel, avec recommandations, conseils sectoriels et réseau de confiance pour les projets.", "article-new-development-drevo.html"],
        ["Technologies du développement durable", "Efficacité énergétique, énergie renouvelable, production écologique, technologies de l’eau et infrastructure d’avenir.", "article-sustainable-technologies.html"],
        ["Cinq directions de la coopérative DREVO", "Culture, santé, alimentation, habitat et technologies comme cinq racines liées d’une communauté durable.", "article-five-directions.html"]
      ]
    },
    it: {
      title: "Articoli della cooperativa",
      eyebrow: "Concetto e sviluppo",
      intro: "Materiali sull’unione degli imprenditori, le categorie di partecipazione, la rete DREVO, le tecnologie sostenibili e cinque aree di sviluppo.",
      items: [
        ["KOLO — cooperativa di nuova generazione", "Una comunità in cui le persone rivelano talenti, creano progetti e costruiscono insieme il futuro.", "article-kolo-cooperative.html"],
        ["Unione degli imprenditori «Causa Comune»", "Una comunità di imprenditori, artigiani, specialisti e investitori basata su fiducia, qualità e sostegno reciproco.", "article-entrepreneur-union.html"],
        ["Categorie di partecipazione nella cooperativa", "Socio, contribuente, investitore e investitore di progetto: diritti, quote, investimenti e rete economica interna in stile svizzero.", "article-participation-types.html"],
        ["Nuova fase di sviluppo di DREVO", "Un modello cooperativo basato sull’artel, con raccomandazioni, consigli di settore e una rete di fiducia per i progetti.", "article-new-development-drevo.html"],
        ["Tecnologie per lo sviluppo sostenibile", "Efficienza energetica, energie rinnovabili, produzione ecologica, tecnologie dell’acqua e infrastrutture del futuro.", "article-sustainable-technologies.html"],
        ["Cinque direzioni della cooperativa DREVO", "Cultura, salute, cibo, abitare e tecnologie come cinque radici collegate di una comunità sostenibile.", "article-five-directions.html"]
      ]
    },
    ru: {
      title: "Статьи кооператива",
      eyebrow: "Концепция и развитие",
      intro: "Материалы о предпринимательском союзе, категориях участия, сети DREVO, устойчивых технологиях и пяти направлениях развития.",
      items: [
        ["КОЛО — кооператив нового поколения", "Сообщество людей, которые раскрывают таланты, создают проекты и строят будущее вместе.", "article-kolo-cooperative.html"],
        ["Союз предпринимателей «Общее Дело»", "Закрытое сообщество предпринимателей, мастеров, специалистов и инвесторов, основанное на доверии, качестве и взаимной поддержке.", "article-entrepreneur-union.html"],
        ["Категории участия в кооперативе", "Пайщик, вкладчик, инвестор и целевой инвестор: права, взносы, инвестиции и внутренняя экономическая сеть в швейцарской модели.", "article-participation-types.html"],
        ["Новый этап развития DREVO", "Кооператив на базе артели, рекомендации, советы направлений и сеть доверия для развития проектов и общего дела.", "article-new-development-drevo.html"],
        ["Технологии устойчивого развития", "Энергоэффективность, возобновляемая энергия, экологичное производство, водные технологии и инфраструктура будущего.", "article-sustainable-technologies.html"],
        ["Пять направлений кооператива DREVO", "Культура, здоровье, еда, проживание и технологии как пять взаимосвязанных корней устойчивого сообщества.", "article-five-directions.html"]
      ]
    }
  };

  const articles = {
    "article-entrepreneur-union.html": {
      uk: {
        title: "Союз підприємців «Спільна Справа»",
        eyebrow: "Підприємницька спільнота",
        intro: "«Спільна Справа» — це закрита спільнота підприємців, майстрів, фахівців, інвесторів і керівників проєктів, об’єднаних спільними цінностями, діловою репутацією та прагненням створювати корисні продукти й послуги.",
        sections: [
          ["Хто ми", "Основа союзу — довіра, особиста відповідальність, якість роботи та взаємна підтримка. Учасники зберігають самостійність, але отримують доступ до контактів, рекомендацій, спільних подій і проєктів."],
          ["Мета", "Створити сильну мережу підприємців і професіоналів, які допомагають одне одному знаходити клієнтів, партнерів, знання, ресурси та можливості для розвитку."],
          ["Цінності", "Довіра, відповідальність, взаємодопомога, творення, розвиток і якість. Репутація важливіша за короткострокову вигоду, а домовленості мають виконуватися чесно."],
          ["Завдання союзу", "Союз поширює інформацію про проєкти учасників, організовує зустрічі, допомагає знаходити партнерів та інвесторів, підтримує стандарти якості й сприяє вирішенню спірних питань."],
          ["Принцип вступу", "Вступ відбувається за рекомендацією чинних учасників. Такий підхід допомагає зберігати високий рівень довіри та якість взаємодії всередині спільноти."]
        ],
        quote: "Одна людина може зробити багато. Спільнота однодумців може зробити неможливе."
      },
      en: {
        title: "Entrepreneurs’ Union “Common Cause”",
        eyebrow: "Business Community",
        intro: "“Common Cause” is a trusted community of entrepreneurs, craftspeople, specialists, investors, and project leaders united by shared values, reputation, and the wish to create useful products and services.",
        sections: [
          ["Who We Are", "The union is based on trust, personal responsibility, quality work, and mutual support. Members remain independent while gaining access to contacts, recommendations, events, and shared projects."],
          ["Purpose", "To build a strong network of entrepreneurs and professionals who help each other find clients, partners, knowledge, resources, and opportunities for growth."],
          ["Values", "Trust, responsibility, mutual aid, creation, development, and quality. Reputation matters more than short-term gain, and agreements must be honored."],
          ["Tasks of the Union", "The union shares information about member projects, organizes meetings, helps find partners and investors, maintains quality standards, and supports dispute resolution."],
          ["Entry Principle", "Entry happens through recommendations from existing members. This keeps trust and cooperation quality high inside the community."]
        ],
        quote: "One person can do a lot. A community of like-minded people can do the impossible."
      },
      de: {
        title: "Unternehmerbund „Gemeinsame Sache“",
        eyebrow: "Unternehmergemeinschaft",
        intro: "„Gemeinsame Sache“ ist eine vertrauensbasierte Gemeinschaft von Unternehmern, Handwerkern, Fachleuten, Investoren und Projektleitern, die gemeinsame Werte und den Wunsch nach nützlichen Produkten und Dienstleistungen teilen.",
        sections: [
          ["Wer wir sind", "Die Grundlage sind Vertrauen, persönliche Verantwortung, Arbeitsqualität und gegenseitige Unterstützung. Mitglieder bleiben selbstständig und erhalten Zugang zu Kontakten, Empfehlungen, Veranstaltungen und Projekten."],
          ["Ziel", "Ein starkes Netzwerk aufzubauen, in dem Unternehmer und Fachleute Kunden, Partner, Wissen, Ressourcen und Entwicklungsmöglichkeiten finden."],
          ["Werte", "Vertrauen, Verantwortung, gegenseitige Hilfe, Gestaltung, Entwicklung und Qualität. Reputation ist wichtiger als kurzfristiger Gewinn."],
          ["Aufgaben", "Der Bund verbreitet Informationen über Projekte, organisiert Treffen, hilft bei der Partnersuche, unterstützt Qualitätsstandards und hilft bei Streitfragen."],
          ["Aufnahmeprinzip", "Die Aufnahme erfolgt über Empfehlungen bestehender Mitglieder. So bleiben Vertrauen und Qualität der Zusammenarbeit erhalten."]
        ],
        quote: "Ein Mensch kann viel bewirken. Eine Gemeinschaft Gleichgesinnter kann Unmögliches schaffen."
      },
      fr: {
        title: "Union d’entrepreneurs « Cause commune »",
        eyebrow: "Communauté entrepreneuriale",
        intro: "« Cause commune » est une communauté d’entrepreneurs, d’artisans, de spécialistes, d’investisseurs et de responsables de projets unis par des valeurs communes et la volonté de créer des produits et services utiles.",
        sections: [
          ["Qui nous sommes", "L’union repose sur la confiance, la responsabilité personnelle, la qualité du travail et l’entraide. Les membres restent autonomes tout en accédant à des contacts, recommandations, événements et projets communs."],
          ["Objectif", "Créer un réseau solide d’entrepreneurs et de professionnels qui s’aident à trouver clients, partenaires, connaissances, ressources et possibilités de développement."],
          ["Valeurs", "Confiance, responsabilité, entraide, création, développement et qualité. La réputation compte davantage que le gain à court terme."],
          ["Missions", "L’union diffuse les projets des membres, organise des rencontres, aide à trouver partenaires et investisseurs, maintient les standards de qualité et soutient la résolution des différends."],
          ["Principe d’entrée", "L’entrée se fait par recommandation de membres actifs afin de préserver la confiance et la qualité des relations."]
        ],
        quote: "Une personne peut faire beaucoup. Une communauté de personnes unies peut accomplir l’impossible."
      },
      it: {
        title: "Unione degli imprenditori «Causa Comune»",
        eyebrow: "Comunità imprenditoriale",
        intro: "«Causa Comune» è una comunità di imprenditori, artigiani, specialisti, investitori e responsabili di progetto uniti da valori condivisi e dal desiderio di creare prodotti e servizi utili.",
        sections: [
          ["Chi siamo", "L’unione si basa su fiducia, responsabilità personale, qualità del lavoro e sostegno reciproco. I membri restano autonomi e accedono a contatti, raccomandazioni, eventi e progetti comuni."],
          ["Obiettivo", "Creare una rete forte di imprenditori e professionisti che si aiutano a trovare clienti, partner, conoscenze, risorse e opportunità di crescita."],
          ["Valori", "Fiducia, responsabilità, mutuo aiuto, creazione, sviluppo e qualità. La reputazione conta più del vantaggio a breve termine."],
          ["Compiti", "L’unione diffonde informazioni sui progetti, organizza incontri, aiuta a trovare partner e investitori, mantiene standard di qualità e sostiene la risoluzione delle controversie."],
          ["Principio di ingresso", "L’ingresso avviene tramite raccomandazioni di membri attivi, mantenendo alto il livello di fiducia nella comunità."]
        ],
        quote: "Una persona può fare molto. Una comunità di persone affini può fare l’impossibile."
      },
      ru: {
        title: "Союз предпринимателей «Общее Дело»",
        eyebrow: "Предпринимательское сообщество",
        intro: "«Общее Дело» — закрытое сообщество предпринимателей, мастеров, специалистов, инвесторов и руководителей проектов, объединенных общими ценностями, деловой репутацией и стремлением создавать полезные продукты и услуги.",
        sections: [
          ["Кто мы", "Основа союза — доверие, личная ответственность, качество работы и взаимная поддержка. Участники сохраняют самостоятельность, но получают доступ к контактам, рекомендациям, событиям и совместным проектам."],
          ["Цель", "Создать сильную сеть предпринимателей и профессионалов, которые помогают друг другу находить клиентов, партнеров, знания, ресурсы и возможности для развития."],
          ["Ценности", "Доверие, ответственность, взаимопомощь, созидание, развитие и качество. Репутация важнее краткосрочной выгоды, а договоренности должны выполняться честно."],
          ["Задачи союза", "Союз распространяет информацию о проектах участников, организует встречи, помогает искать партнеров и инвесторов, поддерживает стандарты качества и содействует разрешению спорных вопросов."],
          ["Принцип вступления", "Вступление осуществляется по рекомендации действующих участников. Такой подход помогает сохранять высокий уровень доверия и качество взаимодействия внутри сообщества."]
        ],
        quote: "Один человек может сделать многое. Сообщество единомышленников может сделать невозможное."
      }
    },
    "article-participation-types.html": {
      uk: {
        title: "Категорії участі в кооперативі",
        eyebrow: "Членство та інвестиції",
        intro: "Для швейцарської моделі участі використовується структура: пайовик, вкладник, інвестор і цільовий інвестор. Капітал дає фінансові права, але не замінює демократичну участь.",
        sections: [
          ["Пайовик, учасник кооперативу", "Пайовик є членом кооперативу і власником одного або кількох паїв. Він підписує договір, робить обов’язковий пайовий внесок, отримує право голосу, доступ до внутрішньої мережі, інформаційну підтримку і знижку 10% на товари та послуги учасників."],
          ["Вкладник", "Вкладник — пайовик, який розмістив додаткові кошти у фонді розвитку кооперативу від 500 CHF. Він отримує умови, визначені договором, знижку 15% всередині мережі та можливість використовувати частину вкладених коштів через товари й послуги учасників."],
          ["Інвестор", "Інвестор підтримує діяльність кооперативу або окремі напрями від 5 000 CHF. Він може брати участь в інвестиційних програмах і отримувати дохід згідно із затвердженими правилами та умовами договору."],
          ["Формула розрахунку", "Можлива формула виплати: X = (Y × C × Z) ÷ P, де X — сума виплати, Y — чистий прибуток, C — частка прибутку для виплат, Z — вклад інвестора, P — загальна сума інвестиційних внесків."],
          ["Цільовий інвестор", "Цільовий інвестор вкладає кошти у конкретний проєкт, виробництво або послугу. Він може бути інвестором, виробником, керівником проєкту, консультантом чи стратегічним партнером. Умови фіксуються окремим договором."],
          ["Функції кооперативу", "Кооператив створює внутрішній ринок товарів і послуг між учасниками, поширює рекламну й новинну інформацію, контролює якість, строки, домовленості та допомагає вирішувати спірні ситуації."]
        ]
      },
      en: {
        title: "Participation Categories in the Cooperative",
        eyebrow: "Membership and Investment",
        intro: "For the Swiss model, participation is structured as member-shareholder, contributor, investor, and project investor. Capital creates financial rights but does not replace democratic participation.",
        sections: [
          ["Member-shareholder", "A member-shareholder owns one or more cooperative shares, signs a membership agreement, makes the required share contribution, receives voting rights, network access, information support, and a 10% discount on member goods and services."],
          ["Contributor", "A contributor is a member-shareholder who places additional funds in the cooperative development fund from 500 CHF. The contributor receives contract-defined terms, a 15% network discount, and may use part of the contribution through member goods and services."],
          ["Investor", "An investor supports the cooperative or specific directions from 5,000 CHF. They may participate in investment programs and receive income according to approved rules and contract terms."],
          ["Calculation Formula", "A possible payout formula is X = (Y × C × Z) ÷ P, where X is the payout, Y is net profit, C is the profit share allocated to payouts, Z is the investor contribution, and P is the total investment pool."],
          ["Project Investor", "A project investor funds a specific project, production line, or service. They may act as investor, producer, project lead, consultant, or strategic partner. Terms are set in a separate agreement."],
          ["Cooperative Functions", "The cooperative creates an internal market for member goods and services, shares promotional and news information, monitors quality, deadlines, agreements, and helps resolve disputes."]
        ]
      },
      de: {
        title: "Beteiligungsformen in der Genossenschaft",
        eyebrow: "Mitgliedschaft und Investitionen",
        intro: "Das Schweizer Modell unterscheidet Genossenschaftsmitglied, Einleger, Investor und Projektinvestor. Kapital schafft finanzielle Rechte, ersetzt aber nicht die demokratische Beteiligung.",
        sections: [
          ["Genossenschaftsmitglied", "Ein Mitglied besitzt einen oder mehrere Anteile, unterzeichnet die Mitgliedschaftsvereinbarung, leistet den Pflichtanteil, erhält Stimmrecht, Zugang zum Netzwerk, Informationen und 10% Rabatt auf Waren und Dienstleistungen der Mitglieder."],
          ["Einleger", "Ein Einleger ist ein Mitglied, das zusätzliche Mittel ab 500 CHF in den Entwicklungsfonds einbringt. Die Bedingungen werden vertraglich geregelt, dazu kommen 15% Rabatt im Netzwerk und mögliche Nutzung über Waren und Dienstleistungen."],
          ["Investor", "Ein Investor unterstützt die Genossenschaft oder einzelne Richtungen ab 5 000 CHF. Er kann an Investitionsprogrammen teilnehmen und Erträge nach Regeln und Vertrag erhalten."],
          ["Berechnungsformel", "Eine mögliche Formel lautet X = (Y × C × Z) ÷ P: X Auszahlung, Y Reingewinn, C Anteil für Auszahlungen, Z Beitrag des Investors, P Gesamtsumme der Investitionsbeiträge."],
          ["Projektinvestor", "Ein Projektinvestor finanziert ein konkretes Projekt, eine Produktion oder Dienstleistung und kann Investor, Produzent, Projektleiter, Berater oder strategischer Partner sein. Die Bedingungen stehen in einem separaten Vertrag."],
          ["Funktionen der Genossenschaft", "Die Genossenschaft schafft einen internen Markt, verbreitet Informationen, überwacht Qualität, Fristen und Vereinbarungen und hilft bei Streitfragen."]
        ]
      },
      fr: {
        title: "Catégories de participation à la coopérative",
        eyebrow: "Adhésion et investissement",
        intro: "Le modèle suisse distingue sociétaire, contributeur, investisseur et investisseur ciblé. Le capital donne des droits financiers sans remplacer la participation démocratique.",
        sections: [
          ["Sociétaire", "Le sociétaire détient une ou plusieurs parts, signe l’accord d’adhésion, verse l’apport obligatoire, reçoit le droit de vote, l’accès au réseau, l’appui informationnel et une remise de 10% sur les biens et services des membres."],
          ["Contributeur", "Le contributeur est un sociétaire qui place des fonds supplémentaires dès 500 CHF dans le fonds de développement. Les conditions sont définies par contrat, avec une remise de 15% dans le réseau."],
          ["Investisseur", "L’investisseur soutient la coopérative ou certaines directions dès 5 000 CHF. Il peut participer aux programmes d’investissement et recevoir un revenu selon les règles approuvées et le contrat."],
          ["Formule de calcul", "Une formule possible est X = (Y × C × Z) ÷ P : X paiement, Y bénéfice net, C part du bénéfice affectée aux paiements, Z apport de l’investisseur, P total des apports."],
          ["Investisseur ciblé", "L’investisseur ciblé finance un projet, une production ou un service précis. Il peut être investisseur, producteur, responsable de projet, consultant ou partenaire stratégique."],
          ["Fonctions de la coopérative", "La coopérative crée un marché interne, diffuse l’information, contrôle qualité, délais et accords, et aide à résoudre les litiges."]
        ]
      },
      it: {
        title: "Categorie di partecipazione nella cooperativa",
        eyebrow: "Adesione e investimenti",
        intro: "Nel modello svizzero la partecipazione comprende socio, contribuente, investitore e investitore di progetto. Il capitale dà diritti finanziari ma non sostituisce la partecipazione democratica.",
        sections: [
          ["Socio", "Il socio possiede una o più quote, firma l’accordo di adesione, versa la quota obbligatoria, riceve diritto di voto, accesso alla rete, supporto informativo e uno sconto del 10% sui beni e servizi dei membri."],
          ["Contribuente", "Il contribuente è un socio che versa fondi aggiuntivi nel fondo di sviluppo da 500 CHF. Le condizioni sono contrattuali, con sconto del 15% nella rete e possibile utilizzo tramite beni e servizi."],
          ["Investitore", "L’investitore sostiene la cooperativa o singole aree da 5 000 CHF. Può partecipare a programmi di investimento e ricevere reddito secondo regole approvate e contratto."],
          ["Formula di calcolo", "Una formula possibile è X = (Y × C × Z) ÷ P: X pagamento, Y utile netto, C quota dell’utile destinata ai pagamenti, Z contributo dell’investitore, P totale degli investimenti."],
          ["Investitore di progetto", "L’investitore di progetto finanzia un progetto, una produzione o un servizio specifico e può agire come investitore, produttore, responsabile, consulente o partner strategico."],
          ["Funzioni della cooperativa", "La cooperativa crea un mercato interno, diffonde informazioni, controlla qualità, scadenze e accordi e aiuta a risolvere controversie."]
        ]
      },
      ru: {
        title: "Категории участия в кооперативе",
        eyebrow: "Членство и инвестиции",
        intro: "Для швейцарской модели участия используется структура: пайщик, вкладчик, инвестор и целевой инвестор. Капитал дает финансовые права, но не заменяет демократическое участие.",
        sections: [
          ["Пайщик, участник кооператива", "Пайщик является членом кооператива и владельцем одного или нескольких паев. Он подписывает договор, вносит обязательный паевой взнос, получает право голоса, доступ к внутренней сети, информационную поддержку и скидку 10% на товары и услуги участников."],
          ["Вкладчик", "Вкладчик — пайщик, разместивший дополнительные средства в фонде развития кооператива от 500 CHF. Он получает условия, определенные договором, скидку 15% внутри сети и возможность использовать часть вложенных средств через товары и услуги участников."],
          ["Инвестор", "Инвестор поддерживает деятельность кооператива или отдельные направления от 5 000 CHF. Он может участвовать в инвестиционных программах и получать доход согласно утвержденным правилам и условиям договора."],
          ["Формула расчета", "Возможная формула выплаты: X = (Y × C × Z) ÷ P, где X — сумма выплаты, Y — чистая прибыль, C — доля прибыли для выплат, Z — вклад инвестора, P — общая сумма инвестиционных вкладов."],
          ["Целевой инвестор", "Целевой инвестор вкладывает средства в конкретный проект, производство или услугу. Он может быть инвестором, производителем, руководителем проекта, консультантом или стратегическим партнером. Условия фиксируются отдельным договором."],
          ["Функции кооператива", "Кооператив создает внутренний рынок товаров и услуг между участниками, распространяет рекламную и новостную информацию, контролирует качество, сроки, договоренности и помогает решать спорные ситуации."]
        ]
      }
    },
    "article-new-development-drevo.html": {
      uk: {
        title: "Новий етап розвитку DREVO",
        eyebrow: "Кооператив на основі артілі",
        intro: "DREVO розвиває модель кооперативу, де люди, групи, товари та проєкти поєднуються у розгалужену мережу довіри, рекомендацій і спільної праці.",
        sections: [
          ["Запрошення", "Кооператив запрошує підприємців, майстрів, виробників, фахівців, інвесторів і керівників проєктів об’єднуватися з однодумцями та розвивати справу разом."],
          ["Переваги", "Учасники отримують обмін досвідом, спільні закупівлі, партнерську підтримку, розширення контактів, участь у загальних проєктах і доступ до внутрішнього ринку."],
          ["Структура DREVO", "Люди, товари, послуги й об’єднання групуються за принципом дерева. Кожен напрям утворює своє Коло з власною радою та стандартами якості."],
          ["Ради Коло", "Ради формуються з досвідчених учасників, яким довіряє спільнота. Вони оцінюють професійний рівень, якість продукції, допомагають вирішувати спірні питання та дають рекомендації."],
          ["Прийняття учасників", "Для прийняття до кооперативу потрібне схвалення не менше трьох членів ради відповідного Кола. Це підтримує довіру й відповідальність."]
        ],
        quote: "Об’єднуємо людей. Розвиваємо проєкти. Творимо майбутнє разом."
      },
      en: {
        title: "A New Stage of DREVO Development",
        eyebrow: "Artel-Based Cooperative",
        intro: "DREVO develops a cooperative model where people, groups, goods, and projects connect through a branching network of trust, recommendations, and common work.",
        sections: [
          ["Invitation", "The cooperative invites entrepreneurs, craftspeople, producers, specialists, investors, and project leaders to unite with like-minded people and grow together."],
          ["Benefits", "Members gain experience exchange, joint purchasing, partner support, wider contacts, participation in common projects, and access to an internal market."],
          ["DREVO Structure", "People, goods, services, and associations are grouped like a tree. Each direction forms its own Kolo with a council and quality standards."],
          ["Kolo Councils", "Councils are formed from experienced trusted members. They assess professionalism, product quality, resolve disputes, and provide recommendations."],
          ["Admission", "Admission requires approval by at least three council members of the relevant Kolo. This supports trust and responsibility."]
        ],
        quote: "Uniting people. Developing projects. Creating the future together."
      },
      de: {
        title: "Neue Entwicklungsphase von DREVO",
        eyebrow: "Genossenschaft auf Artel-Basis",
        intro: "DREVO entwickelt ein Modell, in dem Menschen, Gruppen, Waren und Projekte durch ein verzweigtes Netz aus Vertrauen, Empfehlungen und gemeinsamer Arbeit verbunden werden.",
        sections: [
          ["Einladung", "Die Genossenschaft lädt Unternehmer, Handwerker, Produzenten, Fachleute, Investoren und Projektleiter ein, sich mit Gleichgesinnten zu verbinden."],
          ["Vorteile", "Mitglieder erhalten Erfahrungsaustausch, gemeinsame Beschaffung, Partnerunterstützung, neue Kontakte, Beteiligung an Projekten und Zugang zum internen Markt."],
          ["Struktur von DREVO", "Menschen, Waren, Dienstleistungen und Zusammenschlüsse werden nach dem Baumprinzip gruppiert. Jede Richtung bildet ein eigenes Kolo mit Rat und Qualitätsstandards."],
          ["Kolo-Räte", "Räte bestehen aus erfahrenen, vertrauenswürdigen Mitgliedern. Sie bewerten Professionalität und Qualität, helfen bei Konflikten und geben Empfehlungen."],
          ["Aufnahme", "Für die Aufnahme sind mindestens drei Zustimmungen des zuständigen Kolo-Rates erforderlich. Das stärkt Vertrauen und Verantwortung."]
        ],
        quote: "Menschen verbinden. Projekte entwickeln. Zukunft gemeinsam gestalten."
      },
      fr: {
        title: "Nouvelle étape du développement DREVO",
        eyebrow: "Coopérative inspirée de l’artel",
        intro: "DREVO développe un modèle où personnes, groupes, biens et projets se relient dans un réseau ramifié de confiance, recommandations et travail commun.",
        sections: [
          ["Invitation", "La coopérative invite entrepreneurs, artisans, producteurs, spécialistes, investisseurs et responsables de projets à s’unir avec des personnes partageant les mêmes valeurs."],
          ["Avantages", "Les membres bénéficient d’échanges d’expérience, d’achats groupés, de soutien partenarial, de nouveaux contacts, de projets communs et d’un marché interne."],
          ["Structure DREVO", "Personnes, biens, services et associations sont organisés selon le principe de l’arbre. Chaque direction forme son Kolo avec conseil et standards de qualité."],
          ["Conseils Kolo", "Les conseils réunissent des membres expérimentés et reconnus. Ils évaluent professionnalisme et qualité, aident à résoudre les conflits et donnent des recommandations."],
          ["Admission", "L’admission exige l’approbation d’au moins trois membres du conseil du Kolo concerné. Cela renforce confiance et responsabilité."]
        ],
        quote: "Unir les personnes. Développer les projets. Créer l’avenir ensemble."
      },
      it: {
        title: "Nuova fase di sviluppo di DREVO",
        eyebrow: "Cooperativa basata sull’artel",
        intro: "DREVO sviluppa un modello in cui persone, gruppi, beni e progetti si collegano in una rete ramificata di fiducia, raccomandazioni e lavoro comune.",
        sections: [
          ["Invito", "La cooperativa invita imprenditori, artigiani, produttori, specialisti, investitori e responsabili di progetto a unirsi con persone affini."],
          ["Vantaggi", "I membri ottengono scambio di esperienze, acquisti comuni, sostegno dei partner, nuovi contatti, progetti condivisi e accesso al mercato interno."],
          ["Struttura DREVO", "Persone, beni, servizi e associazioni sono organizzati come un albero. Ogni direzione forma il proprio Kolo con consiglio e standard di qualità."],
          ["Consigli Kolo", "I consigli sono formati da membri esperti e fidati. Valutano professionalità e qualità, aiutano nei conflitti e danno raccomandazioni."],
          ["Ammissione", "L’ammissione richiede l’approvazione di almeno tre membri del consiglio del Kolo pertinente. Ciò sostiene fiducia e responsabilità."]
        ],
        quote: "Unire persone. Sviluppare progetti. Creare insieme il futuro."
      },
      ru: {
        title: "Новый этап развития DREVO",
        eyebrow: "Кооператив на основе артели",
        intro: "DREVO развивает модель кооператива, где люди, группы, товары и проекты соединяются в разветвленную сеть доверия, рекомендаций и совместного труда.",
        sections: [
          ["Приглашение", "Кооператив приглашает предпринимателей, мастеров, производителей, специалистов, инвесторов и руководителей проектов объединяться с единомышленниками и развивать дело вместе."],
          ["Преимущества", "Участники получают обмен опытом, совместные закупки, партнерскую поддержку, расширение контактов, участие в общих проектах и доступ к внутреннему рынку."],
          ["Структура DREVO", "Люди, товары, услуги и объединения группируются по принципу дерева. Каждое направление образует свое Коло с собственным советом и стандартами качества."],
          ["Советы Коло", "Советы формируются из опытных участников, которым доверяет сообщество. Они оценивают профессиональный уровень, качество продукции, помогают решать спорные вопросы и дают рекомендации."],
          ["Принятие участников", "Для принятия в кооператив требуется одобрение не менее трех членов совета соответствующего Коло. Это поддерживает доверие и ответственность."]
        ],
        quote: "Объединяем людей. Развиваем проекты. Созидаем будущее вместе."
      }
    },
    "article-sustainable-technologies.html": {
      uk: {
        title: "Технології сталого розвитку",
        eyebrow: "Економіка, природа і майбутнє",
        intro: "Технології сталого розвитку є ключовим напрямом кооперативу. Вони поєднують прогрес, повагу до природи, самодостатність громад і відповідальне використання ресурсів.",
        sections: [
          ["Принципи", "Енергоефективність, відновлювана енергія, екологічність виробництва, біотехнології, відновлення ґрунтів і водойм, локалізація та самодостатність."],
          ["Енергетика", "Сонячні панелі, локальні вітрові турбіни, малі гідростанції, біогазові установки, накопичувачі енергії та енергетичні кооперативи."],
          ["Будівництво і транспорт", "Енергоефективні будинки, натуральні та перероблені матеріали, розумні системи управління ресурсами, електротранспорт, велоінфраструктура і спільне користування транспортом."],
          ["Сільське господарство і відходи", "Органічне землеробство, пермакультура, вертикальні ферми, теплиці, роздільний збір, компостування і безвідходні виробничі цикли."],
          ["Інфраструктура", "Розумні поселення, датчики моніторингу довкілля, дрони, супутниковий контроль, атмосферні генератори води, біофільтри і повторне використання води."],
          ["Наука та освіта", "Центри екотехнологій, хакатони, конференції, підготовка майстрів і фермерів, молодіжні лабораторії та підтримка стартапів у сфері екотехнологій."]
        ],
        quote: "Сталий розвиток — це шлях до сильного, здорового і самодостатнього майбутнього."
      },
      en: {
        title: "Sustainable Development Technologies",
        eyebrow: "Economy, Nature, and the Future",
        intro: "Sustainable technologies are a key cooperative direction. They connect progress, respect for nature, community self-sufficiency, and responsible resource use.",
        sections: [
          ["Principles", "Energy efficiency, renewable energy, ecological production, biotechnology, soil and water restoration, localization, and self-sufficiency."],
          ["Energy", "Solar panels, local wind turbines, small hydropower, biogas units, energy storage, and energy cooperatives."],
          ["Construction and Transport", "Efficient homes, natural and recycled materials, smart resource systems, electric transport, cycling infrastructure, and shared mobility."],
          ["Agriculture and Waste", "Organic farming, permaculture, vertical farms, greenhouses, separate collection, composting, and zero-waste production cycles."],
          ["Infrastructure", "Smart settlements, environmental sensors, drones, satellite monitoring, atmospheric water generators, biofilters, and water reuse."],
          ["Science and Education", "Eco-technology centers, hackathons, conferences, training for craftspeople and farmers, youth labs, and support for eco-startups."]
        ],
        quote: "Sustainable development is a path toward a stronger, healthier, and more self-sufficient future."
      },
      de: {
        title: "Technologien der nachhaltigen Entwicklung",
        eyebrow: "Wirtschaft, Natur und Zukunft",
        intro: "Nachhaltige Technologien sind eine zentrale Richtung der Genossenschaft. Sie verbinden Fortschritt, Respekt vor der Natur, Selbstversorgung und verantwortliche Ressourcennutzung.",
        sections: [
          ["Prinzipien", "Energieeffizienz, erneuerbare Energie, ökologische Produktion, Biotechnologien, Wiederherstellung von Böden und Gewässern, Lokalisierung und Selbstständigkeit."],
          ["Energie", "Solarmodule, lokale Windturbinen, kleine Wasserkraft, Biogasanlagen, Speicher und Energiegenossenschaften."],
          ["Bauen und Verkehr", "Energieeffiziente Häuser, natürliche und recycelte Materialien, intelligente Ressourcensteuerung, Elektromobilität, Radwege und gemeinsame Mobilität."],
          ["Landwirtschaft und Abfall", "Ökolandbau, Permakultur, vertikale Farmen, Gewächshäuser, getrennte Sammlung, Kompostierung und abfallarme Kreisläufe."],
          ["Infrastruktur", "Intelligente Siedlungen, Umweltsensoren, Drohnen, Satellitenkontrolle, Wassergewinnung aus Luft, Biofilter und Wiederverwendung von Wasser."],
          ["Wissenschaft und Bildung", "Zentren für Ökotechnologien, Hackathons, Konferenzen, Ausbildung von Handwerkern und Landwirten, Jugendlabore und Unterstützung für Start-ups."]
        ],
        quote: "Nachhaltige Entwicklung ist ein Weg in eine stärkere, gesündere und selbstständigere Zukunft."
      },
      fr: {
        title: "Technologies du développement durable",
        eyebrow: "Économie, nature et avenir",
        intro: "Les technologies durables sont un axe clé de la coopérative. Elles relient progrès, respect de la nature, autonomie des communautés et usage responsable des ressources.",
        sections: [
          ["Principes", "Efficacité énergétique, énergies renouvelables, production écologique, biotechnologies, restauration des sols et de l’eau, localisation et autonomie."],
          ["Énergie", "Panneaux solaires, petites éoliennes locales, micro-hydroélectricité, biogaz, stockage d’énergie et coopératives énergétiques."],
          ["Construction et transport", "Maisons efficaces, matériaux naturels et recyclés, gestion intelligente des ressources, transport électrique, pistes cyclables et mobilité partagée."],
          ["Agriculture et déchets", "Agriculture biologique, permaculture, fermes verticales, serres, tri, compostage et cycles de production sans déchets."],
          ["Infrastructure", "Écoquartiers intelligents, capteurs environnementaux, drones, suivi satellite, générateurs d’eau atmosphérique, biofiltres et réutilisation de l’eau."],
          ["Science et éducation", "Centres d’écotechnologies, hackathons, conférences, formation d’artisans et d’agriculteurs, laboratoires jeunesse et soutien aux start-ups vertes."]
        ],
        quote: "Le développement durable est un chemin vers un avenir plus fort, plus sain et plus autonome."
      },
      it: {
        title: "Tecnologie per lo sviluppo sostenibile",
        eyebrow: "Economia, natura e futuro",
        intro: "Le tecnologie sostenibili sono una direzione chiave della cooperativa. Collegano progresso, rispetto per la natura, autosufficienza delle comunità e uso responsabile delle risorse.",
        sections: [
          ["Principi", "Efficienza energetica, energie rinnovabili, produzione ecologica, biotecnologie, ripristino di suoli e acque, localizzazione e autosufficienza."],
          ["Energia", "Pannelli solari, turbine eoliche locali, piccolo idroelettrico, biogas, accumulo energetico e cooperative energetiche."],
          ["Costruzione e trasporto", "Case efficienti, materiali naturali e riciclati, sistemi intelligenti, trasporto elettrico, piste ciclabili e mobilità condivisa."],
          ["Agricoltura e rifiuti", "Agricoltura biologica, permacultura, fattorie verticali, serre, raccolta differenziata, compostaggio e cicli produttivi senza sprechi."],
          ["Infrastruttura", "Insediamenti intelligenti, sensori ambientali, droni, monitoraggio satellitare, generatori d’acqua atmosferica, biofiltri e riuso dell’acqua."],
          ["Scienza e formazione", "Centri di ecotecnologie, hackathon, conferenze, formazione per artigiani e agricoltori, laboratori giovanili e sostegno alle start-up verdi."]
        ],
        quote: "Lo sviluppo sostenibile è una via verso un futuro più forte, sano e autosufficiente."
      },
      ru: {
        title: "Технологии устойчивого развития",
        eyebrow: "Экономика, природа и будущее",
        intro: "Технологии устойчивого развития являются ключевым направлением кооператива. Они соединяют прогресс, уважение к природе, самодостаточность сообществ и ответственное использование ресурсов.",
        sections: [
          ["Принципы", "Энергоэффективность, возобновляемая энергия, экологичность производства, биотехнологии, восстановление почв и водоемов, локализация и самодостаточность."],
          ["Энергетика", "Солнечные панели, локальные ветровые турбины, малые гидростанции, биогазовые установки, накопители энергии и энергетические кооперативы."],
          ["Строительство и транспорт", "Энергоэффективные дома, натуральные и переработанные материалы, умные системы управления ресурсами, электротранспорт, велоинфраструктура и совместное пользование транспортом."],
          ["Сельское хозяйство и отходы", "Органическое земледелие, пермакультура, вертикальные фермы, теплицы, раздельный сбор, компостирование и безотходные производственные циклы."],
          ["Инфраструктура", "Умные поселения, датчики мониторинга окружающей среды, дроны, спутниковый контроль, атмосферные генераторы воды, биофильтры и повторное использование воды."],
          ["Наука и образование", "Центры экотехнологий, хакатоны, конференции, подготовка мастеров и фермеров, молодежные лаборатории и поддержка стартапов в сфере экотехнологий."]
        ],
        quote: "Устойчивое развитие — путь к более сильному, здоровому и самодостаточному будущему."
      }
    },
    "article-five-directions.html": {
      uk: {
        title: "П’ять напрямів кооперативу DREVO",
        eyebrow: "Культура, здоров’я, їжа, проживання, технології",
        intro: "Кооператив фокусується на п’яти взаємопов’язаних напрямах, які підтримують сталий розвиток, гармонію з природою та якість життя.",
        sections: [
          ["1. Культура", "Збереження культурної спадщини, підтримка мистецтва, концерти, театральні постановки, виставки, майстер-класи, ремесла та простори для обміну ідеями."],
          ["2. Здоров’я", "Фізичне, ментальне і соціальне благополуччя: йога, медитація, натуральні методи підтримки здоров’я, травництво, профілактика та культура здорового способу життя."],
          ["3. Їжа", "Підтримка локальних фермерів, органічне виробництво, еко-городи, переробка, харчова кооперація, спільні закупівлі та якісне сезонне харчування."],
          ["4. Проживання", "Тематичні колівінги, екопоселення та кооперативні простори: культурні, оздоровчі, агро-, освітні та техно-колівінги."],
          ["5. Технології", "Інтеграція зелених технологій у повсякденне життя: відновлювана енергія, екологічне будівництво, цифрові платформи, водні технології та сталий розвиток територій."],
          ["Єдина система", "Культура формує цінності. Здоров’я підтримує людину. Їжа забезпечує життєву основу. Проживання створює простір для розвитку. Технології дають інструменти майбутнього."]
        ],
        quote: "Культура. Здоров’я. Їжа. Проживання. Технології. П’ять коренів одного Древа."
      },
      en: {
        title: "Five Directions of the DREVO Cooperative",
        eyebrow: "Culture, Health, Food, Living, Technology",
        intro: "The cooperative focuses on five connected directions that support sustainable growth, harmony with nature, and quality of life.",
        sections: [
          ["1. Culture", "Preserving cultural heritage, supporting arts, concerts, theatre, exhibitions, workshops, crafts, and spaces for exchanging ideas."],
          ["2. Health", "Physical, mental, and social well-being: yoga, meditation, natural health practices, herbal knowledge, prevention, and healthy lifestyle culture."],
          ["3. Food", "Support for local farmers, organic production, eco-gardens, processing, food cooperation, joint purchases, and quality seasonal nutrition."],
          ["4. Living", "Thematic colivings, eco-settlements, and cooperative spaces: cultural, wellness, agro, educational, and technology colivings."],
          ["5. Technology", "Green technologies in daily life: renewable energy, ecological construction, digital platforms, water technologies, and sustainable territorial development."],
          ["One System", "Culture shapes values. Health supports people. Food provides the living base. Living creates development space. Technology gives tools for the future."]
        ],
        quote: "Culture. Health. Food. Living. Technology. Five roots of one Tree."
      },
      de: {
        title: "Fünf Richtungen der DREVO-Genossenschaft",
        eyebrow: "Kultur, Gesundheit, Ernährung, Wohnen, Technologie",
        intro: "Die Genossenschaft konzentriert sich auf fünf verbundene Richtungen, die nachhaltiges Wachstum, Harmonie mit der Natur und Lebensqualität fördern.",
        sections: [
          ["1. Kultur", "Bewahrung des Kulturerbes, Förderung von Kunst, Konzerten, Theater, Ausstellungen, Workshops, Handwerk und Räumen für Ideenaustausch."],
          ["2. Gesundheit", "Körperliches, mentales und soziales Wohlbefinden: Yoga, Meditation, natürliche Methoden, Kräuterkunde, Prävention und gesunde Lebensweise."],
          ["3. Ernährung", "Unterstützung lokaler Bauern, ökologische Produktion, Gärten, Verarbeitung, Lebensmittelkooperation, gemeinsame Einkäufe und saisonale Qualität."],
          ["4. Wohnen", "Thematische Colivings, Ökosiedlungen und genossenschaftliche Räume: Kultur-, Gesundheits-, Agro-, Bildungs- und Tech-Colivings."],
          ["5. Technologie", "Grüne Technologien im Alltag: erneuerbare Energie, ökologisches Bauen, digitale Plattformen, Wassertechnologien und nachhaltige Gebietsentwicklung."],
          ["Ein System", "Kultur formt Werte. Gesundheit unterstützt den Menschen. Ernährung gibt Grundlage. Wohnen schafft Raum. Technologie gibt Werkzeuge für die Zukunft."]
        ],
        quote: "Kultur. Gesundheit. Ernährung. Wohnen. Technologie. Fünf Wurzeln eines Baumes."
      },
      fr: {
        title: "Cinq directions de la coopérative DREVO",
        eyebrow: "Culture, santé, alimentation, habitat, technologies",
        intro: "La coopérative se concentre sur cinq axes liés qui soutiennent la croissance durable, l’harmonie avec la nature et la qualité de vie.",
        sections: [
          ["1. Culture", "Préservation du patrimoine culturel, soutien à l’art, concerts, théâtre, expositions, ateliers, artisanat et espaces d’échange d’idées."],
          ["2. Santé", "Bien-être physique, mental et social : yoga, méditation, méthodes naturelles, herboristerie, prévention et culture d’un mode de vie sain."],
          ["3. Alimentation", "Soutien aux fermiers locaux, production biologique, jardins écologiques, transformation, coopération alimentaire, achats groupés et alimentation saisonnière de qualité."],
          ["4. Habitat", "Colivings thématiques, éco-lieux et espaces coopératifs : culturels, bien-être, agro, éducatifs et technologiques."],
          ["5. Technologies", "Technologies vertes dans la vie quotidienne : énergie renouvelable, construction écologique, plateformes numériques, technologies de l’eau et développement territorial durable."],
          ["Un système", "La culture forme les valeurs. La santé soutient la personne. L’alimentation donne la base. L’habitat crée l’espace. Les technologies donnent les outils."]
        ],
        quote: "Culture. Santé. Alimentation. Habitat. Technologies. Cinq racines d’un même arbre."
      },
      it: {
        title: "Cinque direzioni della cooperativa DREVO",
        eyebrow: "Cultura, salute, cibo, abitare, tecnologie",
        intro: "La cooperativa si concentra su cinque direzioni collegate che sostengono crescita sostenibile, armonia con la natura e qualità della vita.",
        sections: [
          ["1. Cultura", "Tutela del patrimonio culturale, sostegno all’arte, concerti, teatro, mostre, laboratori, artigianato e spazi per lo scambio di idee."],
          ["2. Salute", "Benessere fisico, mentale e sociale: yoga, meditazione, metodi naturali, erboristeria, prevenzione e cultura di uno stile di vita sano."],
          ["3. Cibo", "Sostegno agli agricoltori locali, produzione biologica, orti ecologici, trasformazione, cooperazione alimentare, acquisti comuni e cibo stagionale di qualità."],
          ["4. Abitare", "Coliving tematici, eco-insediamenti e spazi cooperativi: culturali, benessere, agro, educativi e tecnologici."],
          ["5. Tecnologie", "Tecnologie verdi nella vita quotidiana: energie rinnovabili, edilizia ecologica, piattaforme digitali, tecnologie dell’acqua e sviluppo sostenibile dei territori."],
          ["Un sistema", "La cultura forma i valori. La salute sostiene la persona. Il cibo dà la base. L’abitare crea spazio. Le tecnologie danno strumenti per il futuro."]
        ],
        quote: "Cultura. Salute. Cibo. Abitare. Tecnologie. Cinque radici di un unico Albero."
      },
      ru: {
        title: "Пять направлений кооператива DREVO",
        eyebrow: "Культура, здоровье, еда, проживание, технологии",
        intro: "Кооператив фокусируется на пяти взаимосвязанных направлениях, которые поддерживают устойчивый рост, гармонию с природой и качество жизни.",
        sections: [
          ["1. Культура", "Сохранение культурного наследия, поддержка искусства, концерты, театральные постановки, выставки, мастер-классы, ремесла и пространства для обмена идеями."],
          ["2. Здоровье", "Физическое, ментальное и социальное благополучие: йога, медитация, натуральные методы поддержания здоровья, травничество, профилактика и культура здорового образа жизни."],
          ["3. Еда", "Поддержка локальных фермеров, органическое производство, эко-огороды, переработка, пищевая кооперация, совместные закупки и качественное сезонное питание."],
          ["4. Проживание", "Тематические коливинги, экопоселения и кооперативные пространства: культурные, оздоровительные, агро-, образовательные и техно-коливинги."],
          ["5. Технологии", "Интеграция зеленых технологий в повседневную жизнь: возобновляемая энергия, экологическое строительство, цифровые платформы, водные технологии и устойчивое развитие территорий."],
          ["Единая система", "Культура формирует ценности. Здоровье поддерживает человека. Еда обеспечивает жизненную основу. Проживание создает пространство для развития. Технологии дают инструменты будущего."]
        ],
        quote: "Культура. Здоровье. Еда. Проживание. Технологии. Пять корней одного Древа."
      }
    },
    "article-kolo-cooperative.html": {
      uk: {
        title: "КОЛО — кооператив нового покоління",
        eyebrow: "Головна стаття",
        intro: "«Коло» — це простір співпраці, взаємної підтримки та спільного розвитку для людей, які хочуть створювати корисні проєкти разом.",
        sections: [
          ["Чому саме кооператив?", "Кооператив — це форма організації, де люди об’єднуються заради спільної мети. Головна цінність кооперативу — не капітал, а людина. Учасник може пропонувати ідеї, створювати проєкти й впливати на розвиток спільної справи."],
          ["Місія", "Ми створюємо умови, у яких людина може розкрити таланти, отримати підтримку однодумців, знайти застосування своєму досвіду та стати частиною спільноти."],
          ["Для переселенців у Швейцарії", "Кооператив допомагає переселенцям адаптуватися, знайти своє місце в суспільстві та реалізувати професійний потенціал."],
          ["Що робить кооператив", "«Коло» об’єднує торгівлю, ремесло, мале виробництво, культуру, освіту, соціальні проєкти, фермерство, технології та оздоровлення."],
          ["Фонд підтримки талантів", "Фонд допомагає учасникам запускати проєкти: навчання, обладнання, майстерні, перші партії продукції, виставки та соціальні ініціативи."]
        ],
        quote: "КОЛО — це коло людей, об’єднаних спільними цінностями, працею і прагненням створювати краще майбутнє."
      },
      en: {
        title: "KOLO — A New Generation Cooperative",
        eyebrow: "Main Article",
        intro: "KOLO is a space of cooperation, mutual support, and shared development for people who want to create useful projects together.",
        sections: [
          ["Why a Cooperative?", "A cooperative is an organization where people unite around a common goal. Its main value is not capital, but the person. Members can propose ideas, create projects, and influence the common work."],
          ["Mission", "We create conditions where people can reveal talents, receive support, apply their experience, and become part of a community."],
          ["For Newcomers in Switzerland", "The cooperative helps newcomers adapt, find their place in society, and realize their professional potential."],
          ["What the Cooperative Does", "KOLO connects trade, crafts, small production, culture, education, social projects, farming, technologies, and wellness."],
          ["Talent Support Fund", "The fund helps members launch projects: training, equipment, workshops, first product batches, exhibitions, and social initiatives."]
        ],
        quote: "KOLO is a circle of people united by shared values, common work, and the wish to create a better future."
      },
      de: {
        title: "KOLO — Genossenschaft einer neuen Generation",
        eyebrow: "Hauptartikel",
        intro: "KOLO ist ein Raum für Zusammenarbeit, gegenseitige Unterstützung und gemeinsame Entwicklung für Menschen, die nützliche Projekte schaffen möchten.",
        sections: [
          ["Warum eine Genossenschaft?", "Eine Genossenschaft ist eine Organisationsform, in der sich Menschen für ein gemeinsames Ziel verbinden. Der wichtigste Wert ist nicht Kapital, sondern der Mensch."],
          ["Mission", "Wir schaffen Bedingungen, in denen Menschen Talente entfalten, Unterstützung erhalten, ihre Erfahrung einsetzen und Teil einer Gemeinschaft werden können."],
          ["Für Zugewanderte in der Schweiz", "Die Genossenschaft hilft Zugewanderten, sich zu integrieren, ihren Platz in der Gesellschaft zu finden und berufliches Potenzial zu entfalten."],
          ["Was die Genossenschaft macht", "KOLO verbindet Handel, Handwerk, kleine Produktion, Kultur, Bildung, soziale Projekte, Landwirtschaft, Technologien und Gesundheit."],
          ["Talentförderfonds", "Der Fonds unterstützt Mitglieder beim Start von Projekten: Ausbildung, Ausrüstung, Werkstätten, erste Produktserien, Ausstellungen und soziale Initiativen."]
        ],
        quote: "KOLO ist ein Kreis von Menschen, verbunden durch gemeinsame Werte, Arbeit und den Wunsch nach einer besseren Zukunft."
      },
      fr: {
        title: "KOLO — coopérative nouvelle génération",
        eyebrow: "Article principal",
        intro: "KOLO est un espace de coopération, d’entraide et de développement commun pour les personnes qui veulent créer ensemble des projets utiles.",
        sections: [
          ["Pourquoi une coopérative ?", "Une coopérative réunit des personnes autour d’un objectif commun. Sa valeur principale n’est pas le capital, mais la personne."],
          ["Mission", "Nous créons des conditions pour révéler les talents, recevoir du soutien, appliquer l’expérience et faire partie d’une communauté."],
          ["Pour les nouveaux arrivants en Suisse", "La coopérative aide les nouveaux arrivants à s’adapter, trouver leur place dans la société et réaliser leur potentiel professionnel."],
          ["Activités", "KOLO relie commerce, artisanat, petite production, culture, éducation, projets sociaux, agriculture, technologies et bien-être."],
          ["Fonds de soutien aux talents", "Le fonds aide à lancer des projets : formation, équipement, ateliers, premières séries de produits, expositions et initiatives sociales."]
        ],
        quote: "KOLO est un cercle de personnes unies par des valeurs communes, le travail partagé et le désir d’un avenir meilleur."
      },
      it: {
        title: "KOLO — cooperativa di nuova generazione",
        eyebrow: "Articolo principale",
        intro: "KOLO è uno spazio di collaborazione, sostegno reciproco e sviluppo comune per persone che vogliono creare progetti utili insieme.",
        sections: [
          ["Perché una cooperativa?", "Una cooperativa unisce le persone attorno a un obiettivo comune. Il valore principale non è il capitale, ma la persona."],
          ["Missione", "Creiamo condizioni in cui le persone possono rivelare talenti, ricevere sostegno, applicare esperienza ed entrare in una comunità."],
          ["Per i nuovi arrivati in Svizzera", "La cooperativa aiuta i nuovi arrivati ad adattarsi, trovare il proprio posto nella società e realizzare il potenziale professionale."],
          ["Cosa fa la cooperativa", "KOLO collega commercio, artigianato, piccola produzione, cultura, formazione, progetti sociali, agricoltura, tecnologie e benessere."],
          ["Fondo di sostegno ai talenti", "Il fondo aiuta ad avviare progetti: formazione, attrezzature, laboratori, prime produzioni, mostre e iniziative sociali."]
        ],
        quote: "KOLO è un cerchio di persone unite da valori comuni, lavoro condiviso e desiderio di creare un futuro migliore."
      },
      ru: {
        title: "КОЛО — кооператив нового поколения",
        eyebrow: "Главная статья",
        intro: "«Коло» — пространство сотрудничества, взаимной поддержки и совместного развития для людей, которые хотят создавать полезные проекты вместе.",
        sections: [
          ["Почему именно кооператив?", "Кооператив — это форма организации, где люди объединяются ради общей цели. Главная ценность кооператива — не капитал, а человек."],
          ["Миссия", "Мы создаём условия, в которых человек может раскрыть таланты, получить поддержку, найти применение опыту и стать частью сообщества."],
          ["Для переселенцев в Швейцарии", "Кооператив помогает переселенцам адаптироваться, найти своё место в обществе и реализовать профессиональный потенциал."],
          ["Чем занимается кооператив", "«Коло» объединяет торговлю, ремесло, малое производство, культуру, образование, социальные проекты, фермерство, технологии и оздоровление."],
          ["Фонд поддержки талантов", "Фонд помогает участникам реализовывать проекты: обучение, оборудование, запуск мастерской, выставки и социальные инициативы."]
        ],
        quote: "КОЛО — круг людей, объединённых общими ценностями, совместным трудом и стремлением создавать лучшее будущее."
      }
    },
    "article-kolo-invitation.html": {
      uk: { title: "Якщо у вас є талант — приходьте в «Коло»", eyebrow: "Запрошення", intro: "Кооператив «Коло» запрошує переселенців у Швейцарію та всіх, хто шукає можливість розкрити свої таланти.", sections: [["Простір реалізації", "Тут зустрічаються майстри, фермери, творці, фахівці й підприємці, щоб разом створювати, обмінюватися досвідом і розвиватися."], ["Для кого", "Проєкт створений для людей, які шукають роботу, підтримку, професійне оточення і можливість запустити власну ініціативу."], ["Що пропонує «Коло»", "Спільноту, ярмарки, майстер-класи, просування товарів і послуг, наставництво та підтримку через Фонд талантів."]], quote: "Кожен талант має цінність. Кожна людина важлива." },
      en: { title: "If You Have a Talent — Come to KOLO", eyebrow: "Invitation", intro: "KOLO invites newcomers in Switzerland and everyone looking for a way to reveal their talents.", sections: [["A Space for Realization", "Craftspeople, farmers, creators, specialists, and entrepreneurs meet here to create, exchange experience, and grow together."], ["Who It Is For", "The project is for people looking for work, support, a professional circle, and a chance to launch an initiative."], ["What KOLO Offers", "Community, fairs, workshops, promotion of goods and services, mentoring, and support through the Talent Fund."]], quote: "Every talent has value. Every person matters." },
      de: { title: "Wenn Sie ein Talent haben — kommen Sie zu KOLO", eyebrow: "Einladung", intro: "KOLO lädt Zugewanderte in der Schweiz und alle ein, die ihre Talente entfalten möchten.", sections: [["Raum für Entfaltung", "Handwerker, Bauern, Kreative, Fachleute und Unternehmer treffen sich hier, um gemeinsam zu schaffen und zu wachsen."], ["Für wen", "Das Projekt ist für Menschen gedacht, die Arbeit, Unterstützung, ein berufliches Umfeld und die Möglichkeit suchen, eine Initiative zu starten."], ["Was KOLO bietet", "Gemeinschaft, Märkte, Workshops, Förderung von Waren und Dienstleistungen, Mentoring und Unterstützung durch den Talentfonds."]], quote: "Jedes Talent hat Wert. Jeder Mensch ist wichtig." },
      fr: { title: "Si vous avez un talent — rejoignez KOLO", eyebrow: "Invitation", intro: "KOLO invite les nouveaux arrivants en Suisse et tous ceux qui veulent révéler leurs talents.", sections: [["Un espace de réalisation", "Artisans, agriculteurs, créateurs, spécialistes et entrepreneurs s’y rencontrent pour créer, partager l’expérience et grandir ensemble."], ["Pour qui", "Le projet s’adresse aux personnes qui cherchent du travail, du soutien, un réseau professionnel et la possibilité de lancer une initiative."], ["Ce que propose KOLO", "Communauté, foires, ateliers, promotion des produits et services, mentorat et soutien par le Fonds des talents."]], quote: "Chaque talent a de la valeur. Chaque personne compte." },
      it: { title: "Se hai un talento — vieni a KOLO", eyebrow: "Invito", intro: "KOLO invita i nuovi arrivati in Svizzera e tutti coloro che cercano un modo per rivelare i propri talenti.", sections: [["Uno spazio di realizzazione", "Artigiani, agricoltori, creativi, specialisti e imprenditori si incontrano per creare, condividere esperienza e crescere insieme."], ["Per chi", "Il progetto è per persone che cercano lavoro, sostegno, un ambiente professionale e la possibilità di avviare un’iniziativa."], ["Cosa offre KOLO", "Comunità, fiere, laboratori, promozione di beni e servizi, mentoring e sostegno tramite il Fondo talenti."]], quote: "Ogni talento ha valore. Ogni persona è importante." },
      ru: { title: "Если у вас есть талант — приходите в «Коло»", eyebrow: "Приглашение", intro: "Кооператив «Коло» приглашает переселенцев в Швейцарию и всех, кто ищет возможность раскрыть свои таланты.", sections: [["Пространство для реализации", "Здесь встречаются мастера, фермеры, творцы, специалисты и предприниматели, чтобы вместе создавать, обмениваться опытом и развиваться."], ["Для кого", "Проект создан для людей, которые ищут работу, поддержку, профессиональное окружение и возможность запустить инициативу."], ["Что предлагает «Коло»", "Сообщество, ярмарки, мастер-классы, продвижение товаров и услуг, наставничество и поддержку через Фонд талантов."]], quote: "Каждый талант имеет ценность. Каждый человек важен." }
    },
    "article-talent-fund.html": {
      uk: { title: "Фонд підтримки талантів «Коло»", eyebrow: "Фонд талантів", intro: "Фонд підтримки талантів фінансує і просуває проєкти, що відповідають цінностям кооперативу.", sections: [["Призначення", "Фонд допомагає розкривати творчий, ремісничий і підприємницький потенціал учасників."], ["Форми підтримки", "Мікрогранти, безвідсоткові позики, навчальні сертифікати, допомога з виставками, ярмарками і просуванням."], ["Заявки і контроль", "Заявки розглядаються радою фонду, а отримувачі подають звіт про цільове використання коштів."]], quote: "Фонд супроводжує людину від ідеї до сталого проєкту." },
      en: { title: "KOLO Talent Support Fund", eyebrow: "Talent Fund", intro: "The Talent Support Fund finances and promotes projects aligned with the cooperative’s values.", sections: [["Purpose", "The fund helps reveal the creative, craft, and entrepreneurial potential of members."], ["Support Formats", "Microgrants, interest-free loans, learning certificates, help with exhibitions, fairs, and promotion."], ["Applications and Control", "Applications are reviewed by the fund council, and recipients report on the targeted use of funds."]], quote: "The fund accompanies a person from idea to sustainable project." },
      de: { title: "KOLO-Talentförderfonds", eyebrow: "Talentfonds", intro: "Der Talentförderfonds finanziert und fördert Projekte, die den Werten der Genossenschaft entsprechen.", sections: [["Zweck", "Der Fonds hilft, kreatives, handwerkliches und unternehmerisches Potenzial der Mitglieder zu entfalten."], ["Formen der Unterstützung", "Mikrobeiträge, zinslose Darlehen, Bildungszertifikate sowie Hilfe bei Ausstellungen, Märkten und Werbung."], ["Anträge und Kontrolle", "Anträge werden vom Fondsrat geprüft, Empfänger berichten über die zweckgebundene Verwendung."]], quote: "Der Fonds begleitet Menschen von der Idee zum tragfähigen Projekt." },
      fr: { title: "Fonds de soutien aux talents KOLO", eyebrow: "Fonds des talents", intro: "Le fonds finance et promeut des projets alignés avec les valeurs de la coopérative.", sections: [["But", "Le fonds aide à révéler le potentiel créatif, artisanal et entrepreneurial des membres."], ["Formes de soutien", "Micro-subventions, prêts sans intérêt, certificats de formation, aide aux expositions, foires et promotion."], ["Demandes et contrôle", "Les demandes sont examinées par le conseil du fonds et les bénéficiaires rendent compte de l’utilisation ciblée."]], quote: "Le fonds accompagne la personne de l’idée au projet durable." },
      it: { title: "Fondo di sostegno ai talenti KOLO", eyebrow: "Fondo talenti", intro: "Il fondo finanzia e promuove progetti coerenti con i valori della cooperativa.", sections: [["Scopo", "Il fondo aiuta a rivelare il potenziale creativo, artigianale e imprenditoriale dei membri."], ["Forme di sostegno", "Microgrant, prestiti senza interessi, certificati formativi, aiuto per mostre, fiere e promozione."], ["Domande e controllo", "Le domande sono valutate dal consiglio del fondo e i beneficiari rendicontano l’uso mirato dei fondi."]], quote: "Il fondo accompagna la persona dall’idea al progetto sostenibile." },
      ru: { title: "Фонд поддержки талантов «Коло»", eyebrow: "Фонд талантов", intro: "Фонд поддержки талантов финансирует и продвигает проекты, соответствующие ценностям кооператива.", sections: [["Назначение", "Фонд помогает раскрывать творческий, ремесленный и предпринимательский потенциал участников."], ["Формы поддержки", "Микрогранты, беспроцентные займы, сертификаты на обучение, помощь с выставками, ярмарками и продвижением."], ["Заявки и контроль", "Заявки рассматривает Совет Фонда, а получатели отчитываются о целевом использовании средств."]], quote: "Фонд сопровождает человека от идеи до устойчивого проекта." }
    },
    "article-representative-council.html": {
      uk: { title: "Рада представників кооперативу", eyebrow: "Управління", intro: "Рада представників дозволяє напрямам кооперативу брати участь у стратегічних рішеннях через делегатів.", sections: [["Формування", "Кожен напрям обирає представника і заступника на визначений строк."], ["Повноваження", "Рада затверджує стратегію, бюджет, пріоритети, контролює правління і створює робочі групи."], ["Рішення", "Звичайні рішення ухвалюються більшістю, важливі — кваліфікованою більшістю."]], quote: "Представницька система зберігає голос кожного напряму." },
      en: { title: "Cooperative Representative Council", eyebrow: "Governance", intro: "The Representative Council lets cooperative sectors participate in strategic decisions through delegates.", sections: [["Formation", "Each sector elects a representative and deputy for a defined term."], ["Powers", "The council approves strategy, budget, priorities, supervises the board, and creates working groups."], ["Decisions", "Ordinary decisions are made by majority; important decisions require a qualified majority."]], quote: "Representative governance preserves the voice of every sector." },
      de: { title: "Vertreterrat der Genossenschaft", eyebrow: "Verwaltung", intro: "Der Vertreterrat ermöglicht den Bereichen der Genossenschaft, über Delegierte an strategischen Entscheidungen teilzunehmen.", sections: [["Bildung", "Jeder Bereich wählt einen Vertreter und Stellvertreter für eine festgelegte Amtszeit."], ["Befugnisse", "Der Rat genehmigt Strategie, Budget, Prioritäten, kontrolliert den Vorstand und bildet Arbeitsgruppen."], ["Entscheidungen", "Gewöhnliche Entscheidungen erfolgen mit Mehrheit, wichtige mit qualifizierter Mehrheit."]], quote: "Das Vertretersystem bewahrt die Stimme jedes Bereichs." },
      fr: { title: "Conseil des représentants de la coopérative", eyebrow: "Gouvernance", intro: "Le conseil permet aux secteurs de participer aux décisions stratégiques par l’intermédiaire de délégués.", sections: [["Formation", "Chaque secteur élit un représentant et un suppléant pour une durée définie."], ["Pouvoirs", "Le conseil approuve stratégie, budget, priorités, contrôle le comité et crée des groupes de travail."], ["Décisions", "Les décisions ordinaires se prennent à la majorité, les décisions importantes à majorité qualifiée."]], quote: "Le système représentatif préserve la voix de chaque secteur." },
      it: { title: "Consiglio dei rappresentanti della cooperativa", eyebrow: "Governance", intro: "Il consiglio permette ai settori della cooperativa di partecipare alle decisioni strategiche tramite delegati.", sections: [["Formazione", "Ogni settore elegge un rappresentante e un supplente per un mandato definito."], ["Poteri", "Il consiglio approva strategia, budget, priorità, controlla il consiglio direttivo e crea gruppi di lavoro."], ["Decisioni", "Le decisioni ordinarie sono prese a maggioranza, quelle importanti con maggioranza qualificata."]], quote: "Il sistema rappresentativo conserva la voce di ogni settore." },
      ru: { title: "Совет представителей кооператива", eyebrow: "Управление", intro: "Совет представителей позволяет направлениям кооператива участвовать в стратегических решениях через делегатов.", sections: [["Формирование", "Каждое направление выбирает представителя и заместителя на установленный срок."], ["Полномочия", "Совет утверждает стратегию, бюджет, приоритеты, контролирует Правление и создаёт рабочие группы."], ["Решения", "Обычные решения принимаются большинством, важные — квалифицированным большинством."]], quote: "Представительная система сохраняет голос каждого направления." }
    },
    "article-financial-reporting.html": {
      uk: { title: "Розподіл прибутку і звітність", eyebrow: "Фінанси", intro: "Фінансова модель кооперативу має бути прозорою, зрозумілою учасникам і придатною для звітності.", sections: [["Прибуток", "Прибуток формується з діяльності, послуг, програм, грантів, пожертв і дозволених джерел."], ["Розподіл", "Кошти можуть іти на розвиток, Фонд талантів, резерв і підтримку активних учасників."], ["Звітність", "Правління готує квартальні огляди і річний звіт, який перевіряє ревізія або аудитор."]], quote: "Прозора звітність зміцнює довіру." },
      en: { title: "Profit Distribution and Reporting", eyebrow: "Finance", intro: "The cooperative’s financial model must be transparent, understandable to members, and suitable for reporting.", sections: [["Profit", "Profit comes from activity, services, programs, grants, donations, and permitted sources."], ["Distribution", "Funds may support development, the Talent Fund, reserves, and active members."], ["Reporting", "The board prepares quarterly summaries and an annual report checked by revision or an auditor."]], quote: "Transparent reporting strengthens trust." },
      de: { title: "Gewinnverteilung und Berichterstattung", eyebrow: "Finanzen", intro: "Das Finanzmodell der Genossenschaft muss transparent, verständlich und berichtsfähig sein.", sections: [["Gewinn", "Gewinn entsteht aus Tätigkeit, Dienstleistungen, Programmen, Zuschüssen, Spenden und zulässigen Quellen."], ["Verteilung", "Mittel können Entwicklung, Talentfonds, Reserve und aktive Mitglieder unterstützen."], ["Berichte", "Der Vorstand erstellt Quartalsübersichten und einen Jahresbericht, geprüft durch Revision oder Auditor."]], quote: "Transparente Berichterstattung stärkt Vertrauen." },
      fr: { title: "Répartition du bénéfice et rapports", eyebrow: "Finances", intro: "Le modèle financier doit être transparent, compréhensible pour les membres et adapté au reporting.", sections: [["Bénéfice", "Le bénéfice provient des activités, services, programmes, subventions, dons et sources autorisées."], ["Répartition", "Les fonds peuvent soutenir le développement, le Fonds des talents, la réserve et les membres actifs."], ["Rapports", "Le comité prépare des synthèses trimestrielles et un rapport annuel vérifié par révision ou audit."]], quote: "La transparence financière renforce la confiance." },
      it: { title: "Distribuzione degli utili e rendicontazione", eyebrow: "Finanze", intro: "Il modello finanziario deve essere trasparente, comprensibile ai membri e adatto alla rendicontazione.", sections: [["Utile", "L’utile deriva da attività, servizi, programmi, sovvenzioni, donazioni e fonti consentite."], ["Distribuzione", "I fondi possono sostenere sviluppo, Fondo talenti, riserva e membri attivi."], ["Rendicontazione", "Il direttivo prepara riepiloghi trimestrali e un rapporto annuale controllato da revisione o auditor."]], quote: "La rendicontazione trasparente rafforza la fiducia." },
      ru: { title: "Распределение прибыли и отчётность", eyebrow: "Финансы", intro: "Финансовая модель кооператива должна быть прозрачной, понятной участникам и пригодной для отчётности.", sections: [["Прибыль", "Прибыль формируется из деятельности, услуг, программ, грантов, пожертвований и разрешённых источников."], ["Распределение", "Средства могут идти на развитие, Фонд талантов, резерв и поддержку активных участников."], ["Отчётность", "Правление готовит квартальные обзоры и годовой отчёт, который проверяет ревизия или аудитор."]], quote: "Прозрачная отчётность укрепляет доверие." }
    },
    "article-government-presentation.html": {
      uk: { title: "Презентація «Коло» для державних органів", eyebrow: "Партнерство", intro: "«Коло» — соціально орієнтований кооператив для професійної інтеграції переселенців у Швейцарії.", sections: [["Місія", "Допомагати людям адаптуватися, знаходити роботу, запускати проєкти і брати участь у суспільному житті."], ["Структура", "Рада представників, Правління, ревізія і Фонд талантів забезпечують управління та прозорість."], ["Співпраця", "Кооператив може взаємодіяти з державними, громадськими і некомерційними програмами."]], quote: "Талант людини стає ресурсом для суспільства." },
      en: { title: "KOLO Presentation for Public Authorities", eyebrow: "Partnership", intro: "KOLO is a socially oriented cooperative for professional integration of newcomers in Switzerland.", sections: [["Mission", "To help people adapt, find work, launch projects, and participate in public life."], ["Structure", "The Representative Council, Board, revision, and Talent Fund provide governance and transparency."], ["Cooperation", "The cooperative can work with public, civic, and nonprofit programs."]], quote: "A person’s talent becomes a resource for society." },
      de: { title: "KOLO-Präsentation für Behörden", eyebrow: "Partnerschaft", intro: "KOLO ist eine sozial orientierte Genossenschaft zur beruflichen Integration von Zugewanderten in der Schweiz.", sections: [["Mission", "Menschen bei Integration, Arbeitssuche, Projektstart und gesellschaftlicher Teilhabe unterstützen."], ["Struktur", "Vertreterrat, Vorstand, Revision und Talentfonds sichern Verwaltung und Transparenz."], ["Zusammenarbeit", "Die Genossenschaft kann mit staatlichen, zivilgesellschaftlichen und gemeinnützigen Programmen kooperieren."]], quote: "Das Talent eines Menschen wird zur Ressource für die Gesellschaft." },
      fr: { title: "Présentation de KOLO aux autorités publiques", eyebrow: "Partenariat", intro: "KOLO est une coopérative sociale pour l’intégration professionnelle des nouveaux arrivants en Suisse.", sections: [["Mission", "Aider les personnes à s’adapter, trouver du travail, lancer des projets et participer à la vie publique."], ["Structure", "Conseil des représentants, comité, révision et Fonds des talents assurent gouvernance et transparence."], ["Coopération", "La coopérative peut travailler avec des programmes publics, civiques et associatifs."]], quote: "Le talent d’une personne devient une ressource pour la société." },
      it: { title: "Presentazione KOLO per enti pubblici", eyebrow: "Partenariato", intro: "KOLO è una cooperativa sociale per l’integrazione professionale dei nuovi arrivati in Svizzera.", sections: [["Missione", "Aiutare le persone ad adattarsi, trovare lavoro, avviare progetti e partecipare alla vita pubblica."], ["Struttura", "Consiglio dei rappresentanti, direttivo, revisione e Fondo talenti garantiscono governance e trasparenza."], ["Cooperazione", "La cooperativa può collaborare con programmi pubblici, civici e non profit."]], quote: "Il talento di una persona diventa una risorsa per la società." },
      ru: { title: "Презентация «Коло» для государственных органов", eyebrow: "Партнёрство", intro: "«Коло» — социально ориентированный кооператив для профессиональной интеграции переселенцев в Швейцарии.", sections: [["Миссия", "Помогать людям адаптироваться, находить работу, запускать проекты и участвовать в общественной жизни."], ["Структура", "Совет представителей, Правление, ревизия и Фонд талантов обеспечивают управление и прозрачность."], ["Сотрудничество", "Кооператив может взаимодействовать с государственными, общественными и некоммерческими программами."]], quote: "Талант человека становится ресурсом для общества." }
    }
  };

  const articleImages = {
    "article-kolo-cooperative.html": "assets/community-hero.png",
    "article-participation-types.html": "assets/sector-trade.png",
    "article-new-development-drevo.html": "assets/sector-crafts.png",
    "article-sustainable-technologies.html": "assets/sector-technology.png",
    "article-five-directions.html": "assets/sector-farming.png",
    "article-entrepreneur-union.html": "assets/sector-education.png",
    "article-kolo-invitation.html": "assets/community-hero.png",
    "article-talent-fund.html": "assets/sector-culture.png",
    "article-representative-council.html": "assets/sector-education.png",
    "article-financial-reporting.html": "assets/sector-trade.png",
    "article-government-presentation.html": "assets/community-hero.png"
  };

  function currentLanguage() {
    const saved = window.koloLanguage || localStorage.getItem("kolo-language") || "uk";
    return labels[saved] ? saved : "uk";
  }

  function withLang(href, language) {
    const [path, hash = ""] = href.split("#");
    return `${path}?lang=${language}${hash ? `#${hash}` : ""}`;
  }

  function renderList(language) {
    const data = list[language] || list.uk;
    const hero = document.querySelector(".page-hero");
    const cards = document.querySelector(".article-list");
    if (!hero || !cards) return;
    document.title = `${data.title} | Коло`;
    hero.classList.add("article-hero");
    hero.innerHTML = `<img src="assets/community-hero.png" alt=""><div class="page-hero-content"><p class="eyebrow">${data.eyebrow}</p><h1>${data.title}</h1><p>${data.intro}</p></div>`;
    cards.innerHTML = data.items.map((item, index) => `
      <article class="article-card">
        <img class="article-card-image" src="${articleImages[item[2]] || "assets/community-hero.png"}" alt="">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <h2>${item[0]}</h2>
        <p>${item[1]}</p>
        <a class="button secondary" href="${withLang(item[2], language)}">${labels[language].open}</a>
      </article>
    `).join("");
    updateFooter(language, labels[language].footer, labels[language].home, "index.html");
  }

  function renderArticle(language, key) {
    const page = articles[key]?.[language] || articles[key]?.uk;
    const article = document.querySelector(".article-page");
    if (!page || !article) return;
    document.title = `${page.title} | Коло`;
    article.innerHTML = `
      <p class="eyebrow">${page.eyebrow}</p>
      <h1>${page.title}</h1>
      <p class="intro">${page.intro}</p>
      <img class="article-image" src="${articleImages[key] || "assets/community-hero.png"}" alt="">
      ${page.sections.map(([title, body]) => `<h2>${title}</h2><p>${body}</p>`).join("")}
      ${page.quote ? `<blockquote>${page.quote}</blockquote>` : ""}
    `;
    updateFooter(language, labels[language].footer, labels[language].all, "articles.html");
  }

  function updateFooter(language, text, linkText, linkHref) {
    const footer = document.querySelector(".footer");
    if (!footer) return;
    const span = footer.querySelector("span");
    const link = footer.querySelector("a");
    if (span) span.textContent = text;
    if (link) {
      link.textContent = linkText;
      link.href = withLang(linkHref, language);
    }
  }

  function render() {
    const language = currentLanguage();
    const key = window.location.pathname.split("/").pop() || "index.html";
    if (key === "articles.html") renderList(language);
    else renderArticle(language, key);
  }

  document.addEventListener("DOMContentLoaded", render);
  window.addEventListener("kolo-language-change", render);
})();

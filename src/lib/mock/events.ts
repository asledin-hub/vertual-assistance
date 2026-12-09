import type { Locale } from "@/i18n/config";
import type {
  CalendarEvent,
  EventKind,
  EventReminder,
} from "@/lib/types";

type Copy = {
  title: string;
  location: string;
  notes: string;
};

type Seed = {
  id: string;
  date: string;
  start: number;
  end: number;
  kind: EventKind;
  favorite?: boolean;
  reminder?: EventReminder;
  videoLink?: string;
  attendees?: string[];
  copy: Record<Locale, Copy>;
};

const seeds: Seed[] = [
  {
    id: "ev-1",
    date: "2026-12-07",
    start: 9 * 60,
    end: 9 * 60 + 30,
    kind: "meeting",
    favorite: true,
    reminder: "15",
    videoLink: "https://meet.google.com/studio-weekly",
    attendees: ["Studio team"],
    copy: {
      en: {
        title: "Weekly planning",
        location: "Google Meet",
        notes:
          "Set the week's three priorities and clear last week's loose ends.",
      },
      ar: {
        title: "التخطيط الأسبوعي",
        location: "Google Meet",
        notes: "حدّد أولويات الأسبوع الثلاث وأنهِ مهام الأسبوع الماضي المعلّقة.",
      },
      fr: {
        title: "Planification hebdomadaire",
        location: "Google Meet",
        notes:
          "Fixez les trois priorités de la semaine et clôturez les restes de la semaine passée.",
      },
    },
  },
  {
    id: "ev-2",
    date: "2026-12-07",
    start: 14 * 60,
    end: 15 * 60,
    kind: "meeting",
    reminder: "15",
    videoLink: "https://zoom.us/j/design-review",
    attendees: ["Maya Haddad", "Liam Chen"],
    copy: {
      en: {
        title: "Design review",
        location: "Zoom",
        notes:
          "Walk through the new dashboard states and agree on the last spacing pass.",
      },
      ar: {
        title: "مراجعة التصميم",
        location: "Zoom",
        notes:
          "استعرض حالات لوحة التحكم الجديدة واتفق على آخر تعديلات التباعد.",
      },
      fr: {
        title: "Revue de design",
        location: "Zoom",
        notes:
          "Passez en revue les nouveaux états du tableau de bord et validez la dernière passe d'espacement.",
      },
    },
  },
  {
    id: "ev-3",
    date: "2026-12-08",
    start: 10 * 60,
    end: 10 * 60 + 30,
    kind: "meeting",
    reminder: "15",
    videoLink: "https://meet.google.com/product-sync",
    attendees: ["Product team", "Engineering"],
    copy: {
      en: {
        title: "Product sync",
        location: "Google Meet",
        notes:
          "Align on the December scope and flag anything that should move to January.",
      },
      ar: {
        title: "تزامن المنتج",
        location: "Google Meet",
        notes: "توافق على نطاق ديسمبر وحدّد ما ينبغي نقله إلى يناير.",
      },
      fr: {
        title: "Synchro produit",
        location: "Google Meet",
        notes:
          "Alignez le périmètre de décembre et signalez ce qui doit glisser en janvier.",
      },
    },
  },
  {
    id: "ev-4",
    date: "2026-12-08",
    start: 12 * 60 + 30,
    end: 13 * 60 + 30,
    kind: "personal",
    reminder: "60",
    attendees: ["Maya Haddad"],
    copy: {
      en: {
        title: "Lunch with Maya",
        location: "Café Lumière",
        notes:
          "Catch up on the Halcyon handover and the new hiring plan.",
      },
      ar: {
        title: "غداء مع مايا",
        location: "Café Lumière",
        notes: "تحدّث عن تسليم Halcyon وخطة التوظيف الجديدة.",
      },
      fr: {
        title: "Déjeuner avec Maya",
        location: "Café Lumière",
        notes:
          "Faites le point sur la passation Halcyon et le nouveau plan de recrutement.",
      },
    },
  },
  {
    id: "ev-5",
    date: "2026-12-08",
    start: 15 * 60,
    end: 16 * 60 + 30,
    kind: "focus",
    copy: {
      en: {
        title: "Deep work — partnership deck",
        location: "Studio · notifications off",
        notes:
          "Finish the narrative and the three proof points before the review.",
      },
      ar: {
        title: "عمل عميق — عرض الشراكة",
        location: "الاستوديو · الإشعارات مغلقة",
        notes: "أكمل السرد ونقاط الإثبات الثلاث قبل المراجعة.",
      },
      fr: {
        title: "Travail profond — présentation partenariat",
        location: "Studio · notifications coupées",
        notes:
          "Terminez le récit et les trois points de preuve avant la revue.",
      },
    },
  },
  {
    id: "ev-6",
    date: "2026-12-09",
    start: 9 * 60,
    end: 9 * 60 + 20,
    kind: "meeting",
    reminder: "5",
    videoLink: "https://meet.google.com/studio-standup",
    attendees: ["Studio team"],
    copy: {
      en: {
        title: "Daily stand-up",
        location: "Google Meet",
        notes: "Two-minute round: what moved, what is blocked, what is next.",
      },
      ar: {
        title: "Stand-up اليومي",
        location: "Google Meet",
        notes: "جولة دقيقتين: ما تحرّك، وما المتعطّل، وما التالي.",
      },
      fr: {
        title: "Stand-up quotidien",
        location: "Google Meet",
        notes: "Tour de deux minutes : ce qui avance, ce qui bloque, la suite.",
      },
    },
  },
  {
    id: "ev-7",
    date: "2026-12-09",
    start: 10 * 60,
    end: 10 * 60 + 45,
    kind: "meeting",
    favorite: true,
    reminder: "60",
    videoLink: "https://zoom.us/j/halcyon-onboarding",
    attendees: ["Sarah Chen", "Halcyon Labs"],
    copy: {
      en: {
        title: "Client onboarding call",
        location: "Zoom",
        notes:
          "Agenda attached. Confirm the kickoff dates and the shared drive structure.",
      },
      ar: {
        title: "مكالمة تعريف العميل",
        location: "Zoom",
        notes:
          "الأجندة مرفقة. أكّد مواعيد الانطلاق وهيكل المجلد المشترك.",
      },
      fr: {
        title: "Appel d'onboarding client",
        location: "Zoom",
        notes:
          "Ordre du jour joint. Confirmez les dates de lancement et l'arborescence partagée.",
      },
    },
  },
  {
    id: "ev-8",
    date: "2026-12-09",
    start: 11 * 60 + 30,
    end: 12 * 60 + 15,
    kind: "focus",
    copy: {
      en: {
        title: "Deep work — Q1 narrative",
        location: "Focus block · notifications off",
        notes: "Draft the opening story arc and the one-slide summary.",
      },
      ar: {
        title: "عمل عميق — سرد الربع الأول",
        location: "جلسة تركيز · الإشعارات مغلقة",
        notes: "اكتب قوس القصة الافتتاحي والملخص المكوّن من شريحة واحدة.",
      },
      fr: {
        title: "Travail profond — récit T1",
        location: "Bloc de concentration · notifications coupées",
        notes: "Rédigez l'arc narratif d'ouverture et le résumé en une diapositive.",
      },
    },
  },
  {
    id: "ev-9",
    date: "2026-12-09",
    start: 14 * 60,
    end: 14 * 60 + 45,
    kind: "meeting",
    favorite: true,
    reminder: "30",
    attendees: ["Sarah Chen", "Daniel Park"],
    copy: {
      en: {
        title: "Partnership review",
        location: "Boardroom 2",
        notes:
          "Sarah walks through the revised terms; Daniel covers delivery risk.",
      },
      ar: {
        title: "مراجعة الشراكة",
        location: "قاعة الاجتماعات 2",
        notes: "تستعرض سارة الشروط المنقّحة، ويغطي دانيال مخاطر التسليم.",
      },
      fr: {
        title: "Revue de partenariat",
        location: "Salle 2",
        notes:
          "Sarah présente les conditions révisées ; Daniel couvre le risque de livraison.",
      },
    },
  },
  {
    id: "ev-10",
    date: "2026-12-09",
    start: 16 * 60 + 30,
    end: 17 * 60,
    kind: "meeting",
    reminder: "15",
    attendees: ["Daniel Park"],
    copy: {
      en: {
        title: "Follow-up call",
        location: "Phone",
        notes:
          "Close the open questions from the review and agree on next steps.",
      },
      ar: {
        title: "مكالمة متابعة",
        location: "هاتف",
        notes: "أغلق الأسئلة المفتوحة من المراجعة واتفق على الخطوات التالية.",
      },
      fr: {
        title: "Appel de suivi",
        location: "Téléphone",
        notes:
          "Clôturez les questions ouvertes de la revue et convenez des prochaines étapes.",
      },
    },
  },
  {
    id: "ev-11",
    date: "2026-12-09",
    start: 18 * 60 + 30,
    end: 19 * 60 + 15,
    kind: "personal",
    reminder: "60",
    copy: {
      en: {
        title: "Strength training",
        location: "Riverside Gym",
        notes: "Lower-body session; keep the evening free afterwards.",
      },
      ar: {
        title: "تدريب القوة",
        location: "Riverside Gym",
        notes: "جلسة للجزء السفلي من الجسم، وأبقِ المساء هادئًا بعدها.",
      },
      fr: {
        title: "Musculation",
        location: "Riverside Gym",
        notes: "Séance bas du corps ; gardez la soirée libre ensuite.",
      },
    },
  },
  {
    id: "ev-12",
    date: "2026-12-10",
    start: 9 * 60,
    end: 10 * 60 + 30,
    kind: "meeting",
    favorite: true,
    reminder: "60",
    videoLink: "https://meet.google.com/q1-roadmap",
    attendees: ["Leadership team"],
    copy: {
      en: {
        title: "Quarterly roadmap",
        location: "Google Meet",
        notes: "Agree the three bets for Q1 and who owns each one.",
      },
      ar: {
        title: "خارطة طريق الربع",
        location: "Google Meet",
        notes: "اتفق على الرهانات الثلاثة للربع الأول ومن يملك كلًا منها.",
      },
      fr: {
        title: "Feuille de route trimestrielle",
        location: "Google Meet",
        notes: "Validez les trois paris du T1 et leur responsable.",
      },
    },
  },
  {
    id: "ev-13",
    date: "2026-12-10",
    start: 13 * 60,
    end: 14 * 60,
    kind: "personal",
    reminder: "60",
    attendees: ["Nadia Rahal"],
    copy: {
      en: {
        title: "Podcast recording",
        location: "Studio B",
        notes: "Episode on calm operations. Bring the three listener questions.",
      },
      ar: {
        title: "تسجيل البودكاست",
        location: "Studio B",
        notes: "حلقة عن العمل الهادئ. أحضر أسئلة المستمعين الثلاثة.",
      },
      fr: {
        title: "Enregistrement du podcast",
        location: "Studio B",
        notes:
          "Épisode sur les opérations sereines. Apportez les trois questions des auditeurs.",
      },
    },
  },
  {
    id: "ev-14",
    date: "2026-12-10",
    start: 16 * 60,
    end: 16 * 60 + 45,
    kind: "focus",
    favorite: true,
    reminder: "30",
    copy: {
      en: {
        title: "Contract review",
        location: "Home office",
        notes:
          "Read the renewal clause and note anything that needs legal input.",
      },
      ar: {
        title: "مراجعة العقد",
        location: "المكتب المنزلي",
        notes: "اقرأ بند التجديد وسجّل ما يحتاج رأيًا قانونيًا.",
      },
      fr: {
        title: "Revue du contrat",
        location: "Bureau à domicile",
        notes:
          "Lisez la clause de renouvellement et notez ce qui demande un avis juridique.",
      },
    },
  },
  {
    id: "ev-15",
    date: "2026-12-11",
    start: 10 * 60,
    end: 11 * 60,
    kind: "meeting",
    reminder: "15",
    videoLink: "https://meet.google.com/hiring-panel",
    attendees: ["People team", "Amina Yusuf"],
    copy: {
      en: {
        title: "Hiring panel",
        location: "Google Meet",
        notes: "Senior designer interview. Compare notes right after the call.",
      },
      ar: {
        title: "لجنة التوظيف",
        location: "Google Meet",
        notes: "مقابلة مصمم أول. قارن الملاحظات فور انتهاء المكالمة.",
      },
      fr: {
        title: "Comité de recrutement",
        location: "Google Meet",
        notes:
          "Entretien designer senior. Comparez les notes juste après l'appel.",
      },
    },
  },
  {
    id: "ev-16",
    date: "2026-12-11",
    start: 14 * 60,
    end: 14 * 60 + 45,
    kind: "meeting",
    reminder: "15",
    attendees: ["Studio team"],
    copy: {
      en: {
        title: "Offsite planning",
        location: "Studio",
        notes: "Pick the venue, the two workshop themes and the travel window.",
      },
      ar: {
        title: "تخطيط اللقاء الخارجي",
        location: "الاستوديو",
        notes: "اختر المكان وموضوعي الورشة ونافذة السفر.",
      },
      fr: {
        title: "Planification du séminaire",
        location: "Studio",
        notes:
          "Choisissez le lieu, les deux thèmes d'atelier et la fenêtre de déplacement.",
      },
    },
  },
  {
    id: "ev-17",
    date: "2026-12-12",
    start: 11 * 60,
    end: 11 * 60 + 45,
    kind: "personal",
    reminder: "1440",
    copy: {
      en: {
        title: "Dentist appointment",
        location: "Al Noor Clinic",
        notes: "Six-month check-up. Bring the insurance card.",
      },
      ar: {
        title: "موعد طبيب الأسنان",
        location: "عيادة النور",
        notes: "فحص كل ستة أشهر. أحضر بطاقة التأمين.",
      },
      fr: {
        title: "Rendez-vous dentiste",
        location: "Clinique Al Noor",
        notes: "Contrôle semestriel. Apportez la carte d'assurance.",
      },
    },
  },
  {
    id: "ev-18",
    date: "2026-12-14",
    start: 9 * 60 + 30,
    end: 11 * 60,
    kind: "focus",
    favorite: true,
    copy: {
      en: {
        title: "Board prep",
        location: "Focus block · notifications off",
        notes:
          "Pull the metrics, the risks and the three decisions the board needs to make.",
      },
      ar: {
        title: "تحضير مجلس الإدارة",
        location: "جلسة تركيز · الإشعارات مغلقة",
        notes:
          "اجمع المؤشرات والمخاطر والقرارات الثلاثة التي يحتاج المجلس لاتخاذها.",
      },
      fr: {
        title: "Préparation du conseil",
        location: "Bloc de concentration · notifications coupées",
        notes:
          "Rassemblez les indicateurs, les risques et les trois décisions attendues du conseil.",
      },
    },
  },
  {
    id: "ev-19",
    date: "2026-12-14",
    start: 14 * 60,
    end: 15 * 60,
    kind: "meeting",
    favorite: true,
    reminder: "30",
    videoLink: "https://meet.google.com/strategy-review",
    attendees: ["Sarah Chen", "Leadership team"],
    copy: {
      en: {
        title: "Strategy review",
        location: "Google Meet",
        notes: "Half-year checkpoint: what to double down on and what to stop.",
      },
      ar: {
        title: "مراجعة الاستراتيجية",
        location: "Google Meet",
        notes: "نقطة منتصف العام: ما الذي نضاعف عليه وما الذي نتوقفه.",
      },
      fr: {
        title: "Revue de stratégie",
        location: "Google Meet",
        notes:
          "Point semestriel : ce qu'il faut amplifier et ce qu'il faut arrêter.",
      },
    },
  },
  {
    id: "ev-20",
    date: "2026-12-15",
    start: 10 * 60,
    end: 12 * 60,
    kind: "meeting",
    favorite: true,
    reminder: "60",
    videoLink: "https://zoom.us/j/halcyon-workshop",
    attendees: ["Halcyon Labs", "Sarah Chen"],
    copy: {
      en: {
        title: "Client workshop",
        location: "Zoom",
        notes:
          "Two-hour working session on the onboarding journey. Screen-share ready.",
      },
      ar: {
        title: "ورشة العميل",
        location: "Zoom",
        notes:
          "جلسة عمل لمدة ساعتين حول رحلة التعريف. شارك الشاشة جاهزًا.",
      },
      fr: {
        title: "Atelier client",
        location: "Zoom",
        notes:
          "Session de travail de deux heures sur le parcours d'onboarding. Partage d'écran prêt.",
      },
    },
  },
  {
    id: "ev-21",
    date: "2026-12-16",
    start: 9 * 60,
    end: 9 * 60 + 20,
    kind: "meeting",
    reminder: "5",
    videoLink: "https://meet.google.com/studio-standup",
    attendees: ["Studio team"],
    copy: {
      en: {
        title: "Daily stand-up",
        location: "Google Meet",
        notes: "Quick round before the narrative block.",
      },
      ar: {
        title: "Stand-up اليومي",
        location: "Google Meet",
        notes: "جولة سريعة قبل جلسة السرد.",
      },
      fr: {
        title: "Stand-up quotidien",
        location: "Google Meet",
        notes: "Tour rapide avant le bloc de récit.",
      },
    },
  },
  {
    id: "ev-22",
    date: "2026-12-16",
    start: 10 * 60,
    end: 12 * 60,
    kind: "focus",
    favorite: true,
    copy: {
      en: {
        title: "Deep work — Q1 narrative",
        location: "Focus block · notifications off",
        notes: "Turn yesterday's outline into the full story.",
      },
      ar: {
        title: "عمل عميق — سرد الربع الأول",
        location: "جلسة تركيز · الإشعارات مغلقة",
        notes: "حوّل مخطط الأمس إلى القصة الكاملة.",
      },
      fr: {
        title: "Travail profond — récit T1",
        location: "Bloc de concentration · notifications coupées",
        notes: "Transformez le plan d'hier en récit complet.",
      },
    },
  },
  {
    id: "ev-23",
    date: "2026-12-16",
    start: 15 * 60,
    end: 16 * 60,
    kind: "meeting",
    reminder: "15",
    attendees: ["Maya Haddad", "Liam Chen"],
    copy: {
      en: {
        title: "Design critique",
        location: "Studio",
        notes:
          "Review the onboarding screens and decide what ships this week.",
      },
      ar: {
        title: "نقد التصميم",
        location: "الاستوديو",
        notes: "راجع شاشات التعريف وحدّد ما سيُطلق هذا الأسبوع.",
      },
      fr: {
        title: "Critique de design",
        location: "Studio",
        notes:
          "Passez en revue les écrans d'onboarding et décidez de ce qui sort cette semaine.",
      },
    },
  },
  {
    id: "ev-24",
    date: "2026-12-18",
    start: 12 * 60 + 30,
    end: 14 * 60,
    kind: "personal",
    reminder: "60",
    attendees: ["Studio team"],
    copy: {
      en: {
        title: "Team lunch",
        location: "Café Lumière",
        notes: "End-of-year lunch. No agenda, just people.",
      },
      ar: {
        title: "غداء الفريق",
        location: "Café Lumière",
        notes: "غداء نهاية العام. بلا أجندة، فقط الناس.",
      },
      fr: {
        title: "Déjeuner d'équipe",
        location: "Café Lumière",
        notes: "Déjeuner de fin d'année. Pas d'ordre du jour, juste les personnes.",
      },
    },
  },
  {
    id: "ev-25",
    date: "2026-12-21",
    start: 10 * 60,
    end: 11 * 60 + 30,
    kind: "meeting",
    favorite: true,
    reminder: "60",
    videoLink: "https://meet.google.com/year-review",
    attendees: ["Leadership team"],
    copy: {
      en: {
        title: "Year-end review",
        location: "Google Meet",
        notes: "Wins, misses and the two habits to keep next year.",
      },
      ar: {
        title: "مراجعة نهاية العام",
        location: "Google Meet",
        notes:
          "الإنجازات والإخفاقات والعادتان اللتان ستحافظ عليهما العام المقبل.",
      },
      fr: {
        title: "Bilan de fin d'année",
        location: "Google Meet",
        notes:
          "Réussites, ratés et les deux habitudes à garder l'an prochain.",
      },
    },
  },
  {
    id: "ev-26",
    date: "2026-12-28",
    start: 9 * 60,
    end: 10 * 60,
    kind: "focus",
    copy: {
      en: {
        title: "Inbox zero",
        location: "Focus block · notifications off",
        notes: "Clear the backlog before the holiday break.",
      },
      ar: {
        title: "صندوق وارد صفر",
        location: "جلسة تركيز · الإشعارات مغلقة",
        notes: "أفرغ المتراكم قبل عطلة الأعياد.",
      },
      fr: {
        title: "Boîte de réception à zéro",
        location: "Bloc de concentration · notifications coupées",
        notes: "Videz le retard avant les fêtes.",
      },
    },
  },
  {
    id: "ev-27",
    date: "2026-12-31",
    start: 16 * 60,
    end: 17 * 60,
    kind: "personal",
    copy: {
      en: {
        title: "New year prep",
        location: "Home office",
        notes: "Set the first three priorities for January.",
      },
      ar: {
        title: "تحضير العام الجديد",
        location: "المكتب المنزلي",
        notes: "حدّد الأولويات الثلاث الأولى لشهر يناير.",
      },
      fr: {
        title: "Préparation du nouvel an",
        location: "Bureau à domicile",
        notes: "Fixez les trois premières priorités de janvier.",
      },
    },
  },
];

export function getEvents(locale: Locale): CalendarEvent[] {
  return seeds.map((seed) => {
    const copy = seed.copy[locale];

    return {
      id: seed.id,
      title: copy.title,
      date: seed.date,
      startMinutes: seed.start,
      endMinutes: seed.end,
      kind: seed.kind,
      location: copy.location,
      videoLink: seed.videoLink,
      attendees: seed.attendees ?? [],
      notes: copy.notes,
      reminder: seed.reminder ?? "none",
      favorite: seed.favorite ?? false,
    };
  });
}

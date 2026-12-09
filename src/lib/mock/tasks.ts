import type { Locale } from "@/i18n/config";
import type {
  Project,
  Task,
  TaskPriority,
  TaskRepeat,
} from "@/lib/types";

/**
 * Demo task data for December 2026. Structure is shared across locales and the
 * visible copy is layered on top so every language keeps the same shape.
 */

type TaskSeed = {
  id: string;
  projectId: string;
  dueDate: string;
  dueTime: number | null;
  priority: TaskPriority;
  done: boolean;
  important: boolean;
  estimateMinutes: number | null;
  repeat: TaskRepeat;
  myDay: boolean;
  createdAt: string;
  completedAt?: string;
};

type TaskCopy = {
  title: string;
  notes: string;
  subtasks: string[];
  tags: string[];
};

const projectsByLocale: Record<Locale, Project[]> = {
  en: [
    { id: "client", name: "Client work", tone: "blue" },
    { id: "finance", name: "Finance", tone: "mint" },
    { id: "marketing", name: "Marketing", tone: "violet" },
    { id: "launch", name: "Launch", tone: "rose" },
    { id: "ops", name: "Operations", tone: "amber" },
    { id: "personal", name: "Personal", tone: "slate" },
  ],
  ar: [
    { id: "client", name: "عمل العملاء", tone: "blue" },
    { id: "finance", name: "مالية", tone: "mint" },
    { id: "marketing", name: "التسويق", tone: "violet" },
    { id: "launch", name: "الإطلاق", tone: "rose" },
    { id: "ops", name: "العمليات", tone: "amber" },
    { id: "personal", name: "شخصي", tone: "slate" },
  ],
  fr: [
    { id: "client", name: "Clients", tone: "blue" },
    { id: "finance", name: "Finance", tone: "mint" },
    { id: "marketing", name: "Marketing", tone: "violet" },
    { id: "launch", name: "Lancement", tone: "rose" },
    { id: "ops", name: "Opérations", tone: "amber" },
    { id: "personal", name: "Personnel", tone: "slate" },
  ],
};

const taskSeeds: TaskSeed[] = [
  {
    id: "tk-contract",
    projectId: "client",
    dueDate: "2026-12-08",
    dueTime: 18 * 60 + 30,
    priority: "urgent",
    done: false,
    important: true,
    estimateMinutes: 20,
    repeat: "none",
    myDay: false,
    createdAt: "2026-12-02",
  },
  {
    id: "tk-invoice",
    projectId: "finance",
    dueDate: "2026-12-07",
    dueTime: 14 * 60,
    priority: "urgent",
    done: false,
    important: false,
    estimateMinutes: 15,
    repeat: "none",
    myDay: false,
    createdAt: "2026-12-03",
  },
  {
    id: "tk-crm",
    projectId: "ops",
    dueDate: "2026-12-04",
    dueTime: null,
    priority: "normal",
    done: false,
    important: false,
    estimateMinutes: 45,
    repeat: "none",
    myDay: false,
    createdAt: "2026-11-28",
  },
  {
    id: "tk-standup",
    projectId: "ops",
    dueDate: "2026-12-09",
    dueTime: 9 * 60 + 15,
    priority: "high",
    done: false,
    important: false,
    estimateMinutes: 15,
    repeat: "none",
    myDay: true,
    createdAt: "2026-12-08",
  },
  {
    id: "tk-slides",
    projectId: "client",
    dueDate: "2026-12-09",
    dueTime: 13 * 60 + 30,
    priority: "high",
    done: false,
    important: true,
    estimateMinutes: 60,
    repeat: "none",
    myDay: true,
    createdAt: "2026-12-06",
  },
  {
    id: "tk-payroll",
    projectId: "finance",
    dueDate: "2026-12-09",
    dueTime: 16 * 60,
    priority: "urgent",
    done: false,
    important: false,
    estimateMinutes: 30,
    repeat: "none",
    myDay: true,
    createdAt: "2026-12-08",
  },
  {
    id: "tk-newsletter",
    projectId: "marketing",
    dueDate: "2026-12-09",
    dueTime: 17 * 60,
    priority: "normal",
    done: false,
    important: false,
    estimateMinutes: 45,
    repeat: "none",
    myDay: false,
    createdAt: "2026-12-05",
  },
  {
    id: "tk-pricing",
    projectId: "marketing",
    dueDate: "2026-12-10",
    dueTime: 11 * 60,
    priority: "high",
    done: false,
    important: false,
    estimateMinutes: 90,
    repeat: "none",
    myDay: false,
    createdAt: "2026-12-04",
  },
  {
    id: "tk-venue",
    projectId: "launch",
    dueDate: "2026-12-10",
    dueTime: null,
    priority: "urgent",
    done: false,
    important: true,
    estimateMinutes: 20,
    repeat: "none",
    myDay: false,
    createdAt: "2026-12-01",
  },
  {
    id: "tk-podcast",
    projectId: "personal",
    dueDate: "2026-12-11",
    dueTime: null,
    priority: "normal",
    done: false,
    important: false,
    estimateMinutes: 15,
    repeat: "none",
    myDay: false,
    createdAt: "2026-12-07",
  },
  {
    id: "tk-thankyou",
    projectId: "client",
    dueDate: "2026-12-12",
    dueTime: null,
    priority: "high",
    done: false,
    important: false,
    estimateMinutes: 30,
    repeat: "none",
    myDay: false,
    createdAt: "2026-12-06",
  },
  {
    id: "tk-inventory",
    projectId: "ops",
    dueDate: "2026-12-13",
    dueTime: null,
    priority: "normal",
    done: false,
    important: false,
    estimateMinutes: 60,
    repeat: "none",
    myDay: false,
    createdAt: "2026-12-02",
  },
  {
    id: "tk-plan",
    projectId: "ops",
    dueDate: "2026-12-15",
    dueTime: 10 * 60,
    priority: "high",
    done: false,
    important: false,
    estimateMinutes: 120,
    repeat: "none",
    myDay: false,
    createdAt: "2026-12-01",
  },
  {
    id: "tk-report",
    projectId: "marketing",
    dueDate: "2026-12-16",
    dueTime: null,
    priority: "urgent",
    done: false,
    important: true,
    estimateMinutes: 30,
    repeat: "monthly",
    myDay: false,
    createdAt: "2026-11-30",
  },
  {
    id: "tk-holiday",
    projectId: "personal",
    dueDate: "2026-12-18",
    dueTime: null,
    priority: "normal",
    done: false,
    important: false,
    estimateMinutes: 30,
    repeat: "none",
    myDay: false,
    createdAt: "2026-12-03",
  },
  {
    id: "tk-reading",
    projectId: "personal",
    dueDate: "",
    dueTime: null,
    priority: "normal",
    done: false,
    important: false,
    estimateMinutes: 20,
    repeat: "none",
    myDay: false,
    createdAt: "2026-11-25",
  },
  {
    id: "tk-ideas",
    projectId: "marketing",
    dueDate: "",
    dueTime: null,
    priority: "normal",
    done: false,
    important: false,
    estimateMinutes: 15,
    repeat: "none",
    myDay: false,
    createdAt: "2026-12-04",
  },
  {
    id: "tk-done-recap",
    projectId: "client",
    dueDate: "2026-12-08",
    dueTime: null,
    priority: "high",
    done: true,
    important: false,
    estimateMinutes: 30,
    repeat: "none",
    myDay: false,
    createdAt: "2026-12-01",
    completedAt: "2026-12-08",
  },
  {
    id: "tk-done-invoices",
    projectId: "finance",
    dueDate: "2026-12-07",
    dueTime: null,
    priority: "normal",
    done: true,
    important: false,
    estimateMinutes: 20,
    repeat: "none",
    myDay: false,
    createdAt: "2026-11-29",
    completedAt: "2026-12-07",
  },
  {
    id: "tk-done-sync",
    projectId: "ops",
    dueDate: "2026-12-09",
    dueTime: null,
    priority: "normal",
    done: true,
    important: false,
    estimateMinutes: 15,
    repeat: "none",
    myDay: false,
    createdAt: "2026-12-08",
    completedAt: "2026-12-09",
  },
];

const copyByLocale: Record<Locale, Record<string, TaskCopy>> = {
  en: {
    "tk-contract": {
      title: "Send signed contract to Sarah",
      notes:
        "Sarah needs the countersigned PDF before her legal team reviews it on Thursday. Use the shared drive link and copy finance.",
      subtasks: [
        "Export the signed PDF",
        "Check the client address",
        "Email Sarah with finance copied",
      ],
      tags: ["contract", "client"],
    },
    "tk-invoice": {
      title: "Approve invoice #2043",
      notes:
        "Acme's retainer invoice. Check the hours against the November timesheet before approving.",
      subtasks: ["Compare against the November timesheet"],
      tags: ["invoice", "finance"],
    },
    "tk-crm": {
      title: "Clean up CRM tags",
      notes: "Merge duplicate tags and retire the old campaign labels.",
      subtasks: ["Merge duplicate tags", "Remove stale campaign labels"],
      tags: ["crm", "data"],
    },
    "tk-standup": {
      title: "Prep stand-up notes",
      notes:
        "Three bullets: shipped, blocked, next. Keep it under two minutes.",
      subtasks: [],
      tags: ["standup", "team"],
    },
    "tk-slides": {
      title: "Prep slides for partnership review",
      notes:
        "Deck for the 1:30 review with Northwind. Lead with the pilot numbers and close on next quarter's ask.",
      subtasks: [
        "Pull the pilot metrics",
        "Draft the ask slide",
        "Rehearse the ten-minute version",
      ],
      tags: ["partnership", "slides"],
    },
    "tk-payroll": {
      title: "Sign off December payroll",
      notes: "Check overtime and the new starter before releasing the run.",
      subtasks: ["Check overtime hours"],
      tags: ["payroll", "finance"],
    },
    "tk-newsletter": {
      title: "Review December newsletter draft",
      notes:
        "Check the launch section and the new testimonial before it goes to the list.",
      subtasks: ["Proof the launch section", "Confirm the testimonial"],
      tags: ["newsletter", "editorial"],
    },
    "tk-pricing": {
      title: "Update pricing page copy",
      notes:
        "Reflect the new team plan and remove the retired starter tier.",
      subtasks: ["Rewrite the plan blurbs", "Update the comparison table"],
      tags: ["website", "copy"],
    },
    "tk-venue": {
      title: "Book venue for launch party",
      notes:
        "Need a room for 60 on the 18th. Ask about AV and a cancellation policy.",
      subtasks: [],
      tags: ["event", "venue"],
    },
    "tk-podcast": {
      title: "Reply to podcast invite",
      notes:
        "They want a forty-minute remote recording in January. Suggest the week of the 12th.",
      subtasks: [],
      tags: ["email", "podcast"],
    },
    "tk-thankyou": {
      title: "Send Q4 thank-you notes",
      notes: "Handwritten for the top five clients, email for the rest.",
      subtasks: ["Write the top five notes", "Send the email version"],
      tags: ["clients", "email"],
    },
    "tk-inventory": {
      title: "Restock office supplies",
      notes: "Printer paper, coffee and whiteboard markers are running low.",
      subtasks: [],
      tags: ["office", "supplies"],
    },
    "tk-plan": {
      title: "Draft Q1 plan",
      notes:
        "One page: goals, bets, and what we are explicitly not doing.",
      subtasks: [
        "Collect team input",
        "Write the goals section",
        "Add the roadmap",
        "Share for feedback",
      ],
      tags: ["planning", "q1"],
    },
    "tk-report": {
      title: "Send monthly performance report",
      notes:
        "Recurring update for the leadership channel. Pull the numbers straight from the dashboard.",
      subtasks: ["Export the dashboard", "Write the summary"],
      tags: ["report", "monthly"],
    },
    "tk-holiday": {
      title: "Plan holiday travel",
      notes:
        "Compare trains and flights for the 23rd and book before prices climb.",
      subtasks: [],
      tags: ["travel", "personal"],
    },
    "tk-reading": {
      title: "Read 'The Art of Noticing'",
      notes: "Two chapters a week, notes in the reading doc.",
      subtasks: [],
      tags: ["reading"],
    },
    "tk-ideas": {
      title: "Collect launch-week content ideas",
      notes: "Ask the team for hooks, clips and customer quotes.",
      subtasks: [],
      tags: ["ideas", "launch"],
    },
    "tk-done-recap": {
      title: "Share November client recap",
      notes: "The recap went out to every retainer client.",
      subtasks: ["Pull the highlights", "Send the recap"],
      tags: ["client", "recap"],
    },
    "tk-done-invoices": {
      title: "Archive October invoices",
      notes: "Everything is in the finance archive and reconciled.",
      subtasks: [],
      tags: ["finance", "archive"],
    },
    "tk-done-sync": {
      title: "Sync calendar with the team",
      notes: "Shared availability for December is up to date.",
      subtasks: [],
      tags: ["calendar", "team"],
    },
  },
  ar: {
    "tk-contract": {
      title: "إرسال العقد الموقّع إلى Sarah",
      notes:
        "تحتاج Sarah نسخة PDF موقّعة قبل مراجعة فريقها القانوني يوم الخميس. استخدم رابط المجلد المشترك وأضف المالية في النسخة.",
      subtasks: [
        "تصدير ملف PDF الموقّع",
        "التحقق من عنوان العميل",
        "إرسال البريد إلى Sarah مع نسخة للمالية",
      ],
      tags: ["عقد", "عميل"],
    },
    "tk-invoice": {
      title: "الموافقة على الفاتورة #2043",
      notes:
        "فاتورة أتعاب Acme الشهرية. راجع الساعات مقابل جدول نوفمبر قبل الموافقة.",
      subtasks: ["المقارنة مع جدول نوفمبر"],
      tags: ["فاتورة", "مالية"],
    },
    "tk-crm": {
      title: "تنظيف وسوم CRM",
      notes: "دمج الوسوم المكررة وإزالة وسوم الحملات القديمة.",
      subtasks: ["دمج الوسوم المكررة", "إزالة وسوم الحملات القديمة"],
      tags: ["crm", "بيانات"],
    },
    "tk-standup": {
      title: "تحضير ملاحظات الاجتماع اليومي",
      notes: "ثلاث نقاط: ما أُنجز، ما تعطّل، والخطوة التالية. في أقل من دقيقتين.",
      subtasks: [],
      tags: ["اجتماع", "فريق"],
    },
    "tk-slides": {
      title: "تحضير شرائح مراجعة الشراكة",
      notes:
        "عرض لاجتماع الساعة 1:30 مع Northwind. ابدأ بأرقام التجربة واختم بطلب الربع القادم.",
      subtasks: [
        "جمع مؤشرات التجربة",
        "كتابة شريحة الطلب",
        "التدرّب على نسخة العشر دقائق",
      ],
      tags: ["شراكة", "شرائح"],
    },
    "tk-payroll": {
      title: "اعتماد رواتب ديسمبر",
      notes: "راجع الساعات الإضافية والموظف الجديد قبل إطلاق الدفعة.",
      subtasks: ["مراجعة الساعات الإضافية"],
      tags: ["رواتب", "مالية"],
    },
    "tk-newsletter": {
      title: "مراجعة مسودة نشرة ديسمبر",
      notes: "راجع قسم الإطلاق والشهادة الجديدة قبل الإرسال إلى القائمة.",
      subtasks: ["تدقيق قسم الإطلاق", "تأكيد الشهادة"],
      tags: ["نشرة", "تحرير"],
    },
    "tk-pricing": {
      title: "تحديث نص صفحة الأسعار",
      notes: "اعكس خطة الفريق الجديدة واحذف الخطة الأساسية المتوقفة.",
      subtasks: ["إعادة كتابة وصف الخطط", "تحديث جدول المقارنة"],
      tags: ["موقع", "نصوص"],
    },
    "tk-venue": {
      title: "حجز مكان لحفلة الإطلاق",
      notes: "نحتاج قاعة لستين شخصًا يوم 18. اسأل عن الصوتيات وسياسة الإلغاء.",
      subtasks: [],
      tags: ["فعالية", "مكان"],
    },
    "tk-podcast": {
      title: "الرد على دعوة البودكاست",
      notes:
        "يريدون تسجيلًا عن بُعد مدته أربعون دقيقة في يناير. اقترح أسبوع 12.",
      subtasks: [],
      tags: ["بريد", "بودكاست"],
    },
    "tk-thankyou": {
      title: "إرسال رسائل شكر الربع الرابع",
      notes: "بخط اليد لأفضل خمسة عملاء، وبالبريد للبقية.",
      subtasks: ["كتابة رسائل الخمسة الأوائل", "إرسال النسخة البريدية"],
      tags: ["عملاء", "بريد"],
    },
    "tk-inventory": {
      title: "إعادة تعبئة مستلزمات المكتب",
      notes: "ورق الطابعة والقهوة وأقلام السبورة على وشك النفاد.",
      subtasks: [],
      tags: ["مكتب", "مستلزمات"],
    },
    "tk-plan": {
      title: "إعداد خطة الربع الأول",
      notes: "صفحة واحدة: الأهداف، الرهانات، وما لن نفعله صراحةً.",
      subtasks: [
        "جمع مدخلات الفريق",
        "كتابة قسم الأهداف",
        "إضافة خارطة الطريق",
        "مشاركتها للملاحظات",
      ],
      tags: ["تخطيط", "الربع الأول"],
    },
    "tk-report": {
      title: "إرسال تقرير الأداء الشهري",
      notes:
        "تحديث دوري لقناة القيادة. خذ الأرقام مباشرة من لوحة المعلومات.",
      subtasks: ["تصدير لوحة المعلومات", "كتابة الملخص"],
      tags: ["تقرير", "شهري"],
    },
    "tk-holiday": {
      title: "تخطيط سفر العطلة",
      notes: "قارن القطارات والرحلات ليوم 23 واحجز قبل ارتفاع الأسعار.",
      subtasks: [],
      tags: ["سفر", "شخصي"],
    },
    "tk-reading": {
      title: "قراءة «فن الملاحظة»",
      notes: "فصلان كل أسبوع، والملاحظات في مستند القراءة.",
      subtasks: [],
      tags: ["قراءة"],
    },
    "tk-ideas": {
      title: "جمع أفكار محتوى أسبوع الإطلاق",
      notes: "اطلب من الفريق الأفكار والمقاطع واقتباسات العملاء.",
      subtasks: [],
      tags: ["أفكار", "إطلاق"],
    },
    "tk-done-recap": {
      title: "مشاركة ملخص عملاء نوفمبر",
      notes: "أُرسل الملخص إلى كل عملاء العقود الشهرية.",
      subtasks: ["جمع أبرز النقاط", "إرسال الملخص"],
      tags: ["عميل", "ملخص"],
    },
    "tk-done-invoices": {
      title: "أرشفة فواتير أكتوبر",
      notes: "كل شيء في أرشيف المالية ومطابق.",
      subtasks: [],
      tags: ["مالية", "أرشيف"],
    },
    "tk-done-sync": {
      title: "مزامنة التقويم مع الفريق",
      notes: "أوقات التوفر المشتركة لشهر ديسمبر محدّثة.",
      subtasks: [],
      tags: ["تقويم", "فريق"],
    },
  },
  fr: {
    "tk-contract": {
      title: "Envoyer le contrat signé à Sarah",
      notes:
        "Sarah a besoin du PDF contresigné avant la revue de son équipe juridique jeudi. Utilisez le lien du dossier partagé et mettez la finance en copie.",
      subtasks: [
        "Exporter le PDF signé",
        "Vérifier l'adresse du client",
        "Envoyer l'e-mail à Sarah avec la finance en copie",
      ],
      tags: ["contrat", "client"],
    },
    "tk-invoice": {
      title: "Valider la facture n°2043",
      notes:
        "Facture d'acompte d'Acme. Vérifiez les heures par rapport à la feuille de novembre avant de valider.",
      subtasks: ["Comparer avec la feuille de novembre"],
      tags: ["facture", "finance"],
    },
    "tk-crm": {
      title: "Nettoyer les tags CRM",
      notes: "Fusionner les tags en double et retirer les anciens labels de campagne.",
      subtasks: ["Fusionner les tags en double", "Retirer les anciens labels"],
      tags: ["crm", "données"],
    },
    "tk-standup": {
      title: "Préparer les notes du stand-up",
      notes:
        "Trois points : livré, bloqué, ensuite. Moins de deux minutes.",
      subtasks: [],
      tags: ["stand-up", "équipe"],
    },
    "tk-slides": {
      title: "Préparer les slides de la revue de partenariat",
      notes:
        "Deck pour la revue de 13h30 avec Northwind. Commencez par les chiffres du pilote et terminez sur la demande du prochain trimestre.",
      subtasks: [
        "Récupérer les métriques du pilote",
        "Rédiger la slide de demande",
        "Répéter la version de dix minutes",
      ],
      tags: ["partenariat", "slides"],
    },
    "tk-payroll": {
      title: "Valider la paie de décembre",
      notes: "Vérifiez les heures supplémentaires et la nouvelle recrue avant le lancement.",
      subtasks: ["Vérifier les heures supplémentaires"],
      tags: ["paie", "finance"],
    },
    "tk-newsletter": {
      title: "Relire le brouillon de la newsletter de décembre",
      notes:
        "Vérifiez la section lancement et le nouveau témoignage avant l'envoi à la liste.",
      subtasks: ["Relire la section lancement", "Confirmer le témoignage"],
      tags: ["newsletter", "édition"],
    },
    "tk-pricing": {
      title: "Mettre à jour le texte de la page tarifs",
      notes:
        "Refléter la nouvelle offre équipe et retirer l'ancienne offre de base.",
      subtasks: ["Réécrire les descriptions", "Mettre à jour le tableau comparatif"],
      tags: ["site", "texte"],
    },
    "tk-venue": {
      title: "Réserver la salle de la soirée de lancement",
      notes:
        "Il faut une salle pour 60 personnes le 18. Demandez l'audiovisuel et la politique d'annulation.",
      subtasks: [],
      tags: ["événement", "salle"],
    },
    "tk-podcast": {
      title: "Répondre à l'invitation podcast",
      notes:
        "Ils veulent un enregistrement à distance de quarante minutes en janvier. Proposez la semaine du 12.",
      subtasks: [],
      tags: ["e-mail", "podcast"],
    },
    "tk-thankyou": {
      title: "Envoyer les remerciements du T4",
      notes: "Manuscrits pour les cinq principaux clients, e-mail pour les autres.",
      subtasks: ["Écrire les cinq cartes", "Envoyer la version e-mail"],
      tags: ["clients", "e-mail"],
    },
    "tk-inventory": {
      title: "Réapprovisionner le bureau",
      notes: "Papier, café et feutres de tableau blanc sont presque épuisés.",
      subtasks: [],
      tags: ["bureau", "fournitures"],
    },
    "tk-plan": {
      title: "Rédiger le plan du T1",
      notes:
        "Une page : objectifs, paris, et ce que nous ne ferons explicitement pas.",
      subtasks: [
        "Recueillir les avis de l'équipe",
        "Rédiger la section objectifs",
        "Ajouter la feuille de route",
        "Partager pour retours",
      ],
      tags: ["planification", "t1"],
    },
    "tk-report": {
      title: "Envoyer le rapport de performance mensuel",
      notes:
        "Mise à jour récurrente pour le canal de direction. Prenez les chiffres directement dans le tableau de bord.",
      subtasks: ["Exporter le tableau de bord", "Rédiger le résumé"],
      tags: ["rapport", "mensuel"],
    },
    "tk-holiday": {
      title: "Planifier le voyage des fêtes",
      notes:
        "Comparez trains et vols pour le 23 et réservez avant la hausse des prix.",
      subtasks: [],
      tags: ["voyage", "personnel"],
    },
    "tk-reading": {
      title: "Lire « L'art de l'attention »",
      notes: "Deux chapitres par semaine, notes dans le document de lecture.",
      subtasks: [],
      tags: ["lecture"],
    },
    "tk-ideas": {
      title: "Collecter des idées de contenu pour la semaine de lancement",
      notes: "Demandez à l'équipe des accroches, des clips et des citations clients.",
      subtasks: [],
      tags: ["idées", "lancement"],
    },
    "tk-done-recap": {
      title: "Partager le récap client de novembre",
      notes: "Le récap est parti vers tous les clients en forfait.",
      subtasks: ["Rassembler les faits marquants", "Envoyer le récap"],
      tags: ["client", "récap"],
    },
    "tk-done-invoices": {
      title: "Archiver les factures d'octobre",
      notes: "Tout est dans l'archive finance et rapproché.",
      subtasks: [],
      tags: ["finance", "archive"],
    },
    "tk-done-sync": {
      title: "Synchroniser le calendrier avec l'équipe",
      notes: "Les disponibilités partagées de décembre sont à jour.",
      subtasks: [],
      tags: ["calendrier", "équipe"],
    },
  },
};

export function getProjects(locale: Locale): Project[] {
  return projectsByLocale[locale];
}

export function getTasks(locale: Locale): Task[] {
  const copy = copyByLocale[locale];

  return taskSeeds.map((seed) => {
    const text = copy[seed.id];

    return {
      id: seed.id,
      title: text.title,
      notes: text.notes,
      projectId: seed.projectId,
      dueDate: seed.dueDate,
      dueTime: seed.dueTime,
      priority: seed.priority,
      done: seed.done,
      important: seed.important,
      subtasks: text.subtasks.map((title, index) => ({
        id: `${seed.id}-s${index + 1}`,
        title,
        done: seed.done,
      })),
      tags: text.tags,
      estimateMinutes: seed.estimateMinutes,
      repeat: seed.repeat,
      myDay: seed.myDay,
      createdAt: seed.createdAt,
      completedAt: seed.completedAt,
    };
  });
}

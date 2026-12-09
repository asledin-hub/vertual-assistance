import type { Locale } from "@/i18n/config";
import type { Email, EmailThreadMessage } from "@/lib/types";

type EmailSeed = Omit<
  Email,
  "subject" | "preview" | "time" | "body" | "summary" | "thread"
>;

type EmailCopy = Pick<
  Email,
  "subject" | "preview" | "time" | "body" | "summary"
> & {
  thread?: EmailThreadMessage[];
};

const seeds: EmailSeed[] = [
  {
    id: "em-1",
    sender: "Sarah Chen",
    senderEmail: "sarah@chenpartners.com",
    initials: "SC",
    tag: "Client",
    urgent: true,
    unread: true,
    tone: "violet",
    folder: "inbox",
    starred: true,
    attachments: [
      {
        id: "att-1",
        name: "Partnership-terms-v3.pdf",
        size: "2.4 MB",
      },
    ],
  },
  {
    id: "em-2",
    sender: "Marcus Webb",
    senderEmail: "marcus@vendorlane.com",
    initials: "MW",
    tag: "Finance",
    urgent: true,
    unread: true,
    tone: "amber",
    folder: "inbox",
    starred: false,
    attachments: [
      {
        id: "att-2",
        name: "Invoice-2043.pdf",
        size: "184 KB",
      },
    ],
  },
  {
    id: "em-3",
    sender: "Design Guild",
    senderEmail: "hello@designguild.co",
    initials: "DG",
    tag: "Team",
    urgent: false,
    unread: false,
    tone: "blue",
    folder: "inbox",
    starred: false,
    attachments: [
      {
        id: "att-3",
        name: "December-newsletter-draft.pdf",
        size: "6.1 MB",
      },
    ],
  },
  {
    id: "em-4",
    sender: "Lina Ortiz",
    senderEmail: "lina@ortiz.studio",
    initials: "LO",
    tag: "Personal",
    urgent: false,
    unread: true,
    tone: "mint",
    folder: "inbox",
    starred: false,
  },
  {
    id: "em-5",
    sender: "Notion",
    senderEmail: "team@notion.so",
    initials: "NO",
    tag: "Team",
    urgent: false,
    unread: false,
    tone: "slate",
    folder: "inbox",
    starred: false,
  },
  {
    id: "em-6",
    sender: "Daniel Park",
    senderEmail: "daniel@parklegal.com",
    initials: "DP",
    tag: "Client",
    urgent: true,
    unread: false,
    tone: "rose",
    folder: "inbox",
    starred: false,
    attachments: [
      {
        id: "att-4",
        name: "Renewal-agreement-final.pdf",
        size: "1.2 MB",
      },
    ],
  },
  {
    id: "em-7",
    sender: "Aisha Bello",
    senderEmail: "aisha@bellomedia.fm",
    initials: "AB",
    tag: "Personal",
    urgent: false,
    unread: false,
    tone: "violet",
    folder: "inbox",
    starred: false,
    attachments: [
      {
        id: "att-5",
        name: "Podcast-invite.ics",
        size: "12 KB",
      },
    ],
  },
  {
    id: "sent-1",
    sender: "Sarah Chen",
    senderEmail: "sarah@chenpartners.com",
    initials: "SC",
    tag: "Client",
    urgent: false,
    unread: false,
    tone: "violet",
    folder: "sent",
    starred: false,
  },
  {
    id: "sent-2",
    sender: "Marcus Webb",
    senderEmail: "marcus@vendorlane.com",
    initials: "MW",
    tag: "Finance",
    urgent: false,
    unread: false,
    tone: "amber",
    folder: "sent",
    starred: false,
  },
  {
    id: "draft-1",
    sender: "Lina Ortiz",
    senderEmail: "lina@ortiz.studio",
    initials: "LO",
    tag: "Personal",
    urgent: false,
    unread: false,
    tone: "mint",
    folder: "drafts",
    starred: false,
  },
  {
    id: "draft-2",
    sender: "Daniel Park",
    senderEmail: "daniel@parklegal.com",
    initials: "DP",
    tag: "Client",
    urgent: false,
    unread: false,
    tone: "rose",
    folder: "drafts",
    starred: false,
  },
  {
    id: "archive-1",
    sender: "Design Digest",
    senderEmail: "digest@designweekly.co",
    initials: "DD",
    tag: "Team",
    urgent: false,
    unread: false,
    tone: "slate",
    folder: "archive",
    starred: false,
  },
];

const copy: Record<Locale, Record<string, EmailCopy>> = {
  en: {
    "em-1": {
      subject: "Re: partnership proposal — final numbers",
      preview:
        "I've added the revised revenue split and flagged the two clauses we discussed.",
      time: "8:47 AM",
      body: [
        "Hi Alex,",
        "I've attached the revised proposal with the revenue split we discussed. The two clauses around exclusivity and renewal are highlighted in the margins — both are open to negotiation.",
        "If the numbers look right, I can have our legal team send the clean version this afternoon. Looking forward to wrapping this up.",
        "Best,\nSarah",
      ],
      summary: [
        "Sarah approved the revised revenue split and needs your sign-off on two clauses.",
        "Legal can send the clean contract today if the numbers work.",
      ],
    },
    "em-2": {
      subject: "Invoice #2043 is waiting on your approval",
      preview:
        "The vendor needs sign-off before 2:00 PM to keep the December discount.",
      time: "9:15 AM",
      body: [
        "Hi Alex,",
        "Vendor Lane sent over invoice #2043 for last month's design retainer. The amount matches the agreed rate, and the December discount is applied.",
        "They need sign-off before 2:00 PM today to keep the discount. I've attached the invoice for a quick review.",
        "Thanks,\nMarcus",
      ],
      summary: [
        "Invoice #2043 is correct and includes the December discount.",
        "Approval is needed before 2:00 PM today to keep the discount.",
      ],
    },
    "em-3": {
      subject: "December newsletter — first draft",
      preview:
        "The layout is ready for review; the copy still needs your intro paragraph.",
      time: "10:02 AM",
      body: [
        "Hello Alex,",
        "The December newsletter layout is ready for review. The visual direction follows last month's issue, with a warmer palette for the holiday section.",
        "We still need your short intro paragraph — two or three sentences about the year at Northwind Studio.",
        "Cheers,\nThe Design Guild",
      ],
      summary: [
        "The December newsletter layout is ready for your review.",
        "A short intro paragraph from you is the only missing piece.",
      ],
    },
    "em-4": {
      subject: "Coffee next week?",
      preview: "Thursday or Friday morning both work for me — your pick.",
      time: "11:20 AM",
      body: [
        "Hey Alex,",
        "It's been a while! Are you free for coffee next week? Thursday or Friday morning both work for me — your pick.",
        "There's a new place near the studio I've been meaning to try.",
        "Lina",
      ],
      summary: [
        "Lina is inviting you for coffee next week.",
        "Thursday or Friday morning are both open on her side.",
      ],
    },
    "em-5": {
      subject: "What's new in your workspace",
      preview: "Three small updates you might have missed this week.",
      time: "1:05 PM",
      body: [
        "Hi Alex,",
        "Here's what changed in Notion this week: faster page loading, a cleaner sidebar for databases, and new templates for weekly reviews.",
        "You can see the full changelog from the What's new menu.",
        "— The Notion team",
      ],
      summary: [
        "Three small Notion updates landed this week.",
        "No action needed — this is a product digest.",
      ],
    },
    "em-6": {
      subject: "Contract renewal — signature needed",
      preview: "Legal cleared the redlines. We only need your signature today.",
      time: "2:10 PM",
      body: [
        "Hi Alex,",
        "Legal cleared the redlines on the renewal agreement. The only change from your last version is the payment window, now 30 days instead of 45.",
        "We only need your signature today to keep the current start date. The final PDF is attached.",
        "Thanks,\nDaniel",
      ],
      summary: [
        "The renewal agreement is cleared and ready for signature.",
        "Only the payment window changed — 30 days instead of 45.",
      ],
      thread: [
        {
          from: "Daniel Park",
          time: "Yesterday, 4:12 PM",
          body: [
            "Sending the redlined renewal for your review. Legal flagged the payment window — everything else is unchanged.",
          ],
        },
      ],
    },
    "em-7": {
      subject: "Podcast recording confirmed",
      preview:
        "We're locked in for Tuesday at 4:00 PM — the calendar invite is attached.",
      time: "3:30 PM",
      body: [
        "Hi Alex,",
        "We're locked in for Tuesday at 4:00 PM. The studio is the same one we used last time, and the calendar invite is attached.",
        "We'll cover the founder story and the new studio projects. No prep needed — just bring your usual energy.",
        "Aisha",
      ],
      summary: [
        "The podcast recording is confirmed for Tuesday at 4:00 PM.",
        "No prep needed; the calendar invite is attached.",
      ],
    },
    "sent-1": {
      subject: "Re: partnership proposal — final numbers",
      preview:
        "Thanks Sarah — the split works for us. I've signed the two clauses and sent them back.",
      time: "Yesterday",
      body: [
        "Hi Sarah,",
        "Thanks for turning this around so quickly. The revised split works for us, and I've signed off on the exclusivity and renewal clauses.",
        "I've sent the signed pages back separately. Let's aim to announce the partnership next week.",
        "Best,\nAlex",
      ],
      summary: [],
    },
    "sent-2": {
      subject: "Invoice #2043 approved",
      preview:
        "Approved — please keep the December discount and process the payment this week.",
      time: "Mon",
      body: [
        "Hi Marcus,",
        "Invoice #2043 is approved. Please keep the December discount and process the payment this week.",
        "Thanks for flagging the deadline.",
        "Alex",
      ],
      summary: [],
    },
    "draft-1": {
      subject: "Re: Coffee next week?",
      preview: "Thursday morning works for me — how about 10:00 at the new place?",
      time: "Draft",
      body: [
        "Hey Lina,",
        "Thursday morning works for me — how about 10:00 at the new place?",
        "Alex",
      ],
      summary: [],
    },
    "draft-2": {
      subject: "Contract renewal — signed copy",
      preview: "Hi Daniel, attaching the signed renewal...",
      time: "Draft",
      body: [
        "Hi Daniel,",
        "Attaching the signed renewal. Thanks for getting legal to move so quickly.",
        "Alex",
      ],
      summary: [],
    },
    "archive-1": {
      subject: "The 12 best portfolio sites of the year",
      preview: "A calm collection of portfolios that let the work breathe.",
      time: "Last week",
      body: [
        "This week's digest is a short one: twelve portfolio sites with generous whitespace, clear type and no unnecessary motion.",
        "Worth a look for the Northwind refresh.",
      ],
      summary: [
        "A weekly design digest is ready to browse.",
        "No action needed — saved to Archive.",
      ],
    },
  },
  ar: {
    "em-1": {
      subject: "رد: عرض الشراكة — الأرقام النهائية",
      preview: "أضفت تقسيم الإيرادات المنقّح وحدّدت البندين اللذين ناقشناهما.",
      time: "8:47 ص",
      body: [
        "مرحبًا أليكس،",
        "أرفقت العرض المنقّح مع تقسيم الإيرادات الذي ناقشناه. البندان المتعلقان بالحصرية والتجديد مظللان في الهوامش — وكلاهما قابل للتفاوض.",
        "إذا كانت الأرقام مناسبة، يمكن لفريقنا القانوني إرسال النسخة النهائية بعد ظهر اليوم. أتطلع لإنجاز هذا الأمر.",
        "مع أطيب التحيات،\nسارة",
      ],
      summary: [
        "وافقت سارة على تقسيم الإيرادات المنقّح وتحتاج موافقتك على بندين.",
        "يمكن للفريق القانوني إرسال العقد النهائي اليوم إذا كانت الأرقام مناسبة.",
      ],
    },
    "em-2": {
      subject: "الفاتورة #2043 بانتظار موافقتك",
      preview:
        "يحتاج المورّد التوقيع قبل الساعة 2:00 م للحفاظ على خصم ديسمبر.",
      time: "9:15 ص",
      body: [
        "مرحبًا أليكس،",
        "أرسلت Vendor Lane الفاتورة #2043 مقابل الخدمة الشهرية للتصميم. المبلغ يطابق السعر المتفق عليه، وخصم ديسمبر مطبّق.",
        "يحتاجون الموافقة قبل الساعة 2:00 م اليوم للحفاظ على الخصم. أرفقت الفاتورة لمراجعة سريعة.",
        "شكرًا،\nماركوس",
      ],
      summary: [
        "الفاتورة #2043 صحيحة وتتضمن خصم ديسمبر.",
        "الموافقة مطلوبة قبل الساعة 2:00 م اليوم للحفاظ على الخصم.",
      ],
    },
    "em-3": {
      subject: "نشرة ديسمبر — المسودة الأولى",
      preview: "التصميم جاهز للمراجعة؛ وما زال النص يحتاج فقرتك التمهيدية.",
      time: "10:02 ص",
      body: [
        "مرحبًا أليكس،",
        "تصميم نشرة ديسمبر جاهز للمراجعة. الاتجاه البصري يتبع عدد الشهر الماضي، مع لوحة ألوان أكثر دفئًا لقسم العطلات.",
        "ما زلنا نحتاج فقرتك التمهيدية القصيرة — جملتان أو ثلاث عن العام في Northwind Studio.",
        "تحياتنا،\nDesign Guild",
      ],
      summary: [
        "تصميم نشرة ديسمبر جاهز لمراجعتك.",
        "فقرتك التمهيدية القصيرة هي الجزء الوحيد الناقص.",
      ],
    },
    "em-4": {
      subject: "قهوة الأسبوع القادم؟",
      preview: "الخميس أو الجمعة صباحًا يناسبانني — والاختيار لك.",
      time: "11:20 ص",
      body: [
        "أهلًا أليكس،",
        "مرّ وقت طويل! هل أنت متاح لقهوة الأسبوع القادم؟ الخميس أو الجمعة صباحًا يناسبانني — والاختيار لك.",
        "هناك مكان جديد قرب الاستوديو أرغب في تجربته.",
        "لينا",
      ],
      summary: [
        "لينا تدعوك لقهوة الأسبوع القادم.",
        "صباح الخميس أو الجمعة متاح لديها.",
      ],
    },
    "em-5": {
      subject: "ما الجديد في مساحة عملك",
      preview: "ثلاثة تحديثات صغيرة ربما فوّتها هذا الأسبوع.",
      time: "1:05 م",
      body: [
        "مرحبًا أليكس،",
        "إليك ما تغيّر في Notion هذا الأسبوع: تحميل أسرع للصفحات، وشريط جانبي أنظف لقواعد البيانات، وقوالب جديدة للمراجعات الأسبوعية.",
        "يمكنك رؤية سجل التغييرات الكامل من قائمة «ما الجديد».",
        "— فريق Notion",
      ],
      summary: [
        "وصلت ثلاثة تحديثات صغيرة إلى Notion هذا الأسبوع.",
        "لا حاجة لأي إجراء — هذا ملخّص منتج.",
      ],
    },
    "em-6": {
      subject: "تجديد العقد — التوقيع مطلوب",
      preview: "أنهى الفريق القانوني مراجعة التعديلات. نحتاج توقيعك اليوم فقط.",
      time: "2:10 م",
      body: [
        "مرحبًا أليكس،",
        "أنهى الفريق القانوني مراجعة التعديلات على اتفاقية التجديد. التغيير الوحيد عن نسختك الأخيرة هو مهلة الدفع، أصبحت 30 يومًا بدل 45.",
        "نحتاج توقيعك اليوم فقط للحفاظ على تاريخ البدء الحالي. ملف PDF النهائي مرفق.",
        "شكرًا،\nدانيال",
      ],
      summary: [
        "اتفاقية التجديد جاهزة وتمت مراجعتها للتوقيع.",
        "التغيير الوحيد هو مهلة الدفع — 30 يومًا بدل 45.",
      ],
      thread: [
        {
          from: "Daniel Park",
          time: "أمس، 4:12 م",
          body: [
            "أرسل اتفاقية التجديد المعدّلة لمراجعتك. أشار الفريق القانوني إلى مهلة الدفع — وكل ما عداها دون تغيير.",
          ],
        },
      ],
    },
    "em-7": {
      subject: "تأكيد تسجيل البودكاست",
      preview: "ثبّتنا الموعد يوم الثلاثاء الساعة 4:00 م — ودعوة التقويم مرفقة.",
      time: "3:30 م",
      body: [
        "مرحبًا أليكس،",
        "ثبّتنا الموعد يوم الثلاثاء الساعة 4:00 م. الاستوديو هو نفسه الذي استخدمناه آخر مرة، ودعوة التقويم مرفقة.",
        "سنتحدث عن قصة المؤسس ومشاريع الاستوديو الجديدة. لا حاجة للتحضير — فقط أحضر طاقتك المعتادة.",
        "عائشة",
      ],
      summary: [
        "تم تأكيد تسجيل البودكاست يوم الثلاثاء الساعة 4:00 م.",
        "لا حاجة للتحضير؛ دعوة التقويم مرفقة.",
      ],
    },
    "sent-1": {
      subject: "رد: عرض الشراكة — الأرقام النهائية",
      preview: "شكرًا سارة — التقسيم يناسبنا. وقّعت البندين وأعدتهما إليك.",
      time: "أمس",
      body: [
        "مرحبًا سارة،",
        "شكرًا على إنجاز هذا بسرعة. التقسيم المنقّح يناسبنا، وقد وافقت على بندي الحصرية والتجديد.",
        "أرسلت الصفحات الموقّعة بشكل منفصل. لنستهدف الإعلان عن الشراكة الأسبوع القادم.",
        "مع أطيب التحيات،\nأليكس",
      ],
      summary: [],
    },
    "sent-2": {
      subject: "تمت الموافقة على الفاتورة #2043",
      preview:
        "تمت الموافقة — يرجى الحفاظ على خصم ديسمبر ومعالجة الدفع هذا الأسبوع.",
      time: "الاثنين",
      body: [
        "مرحبًا ماركوس،",
        "تمت الموافقة على الفاتورة #2043. يرجى الحفاظ على خصم ديسمبر ومعالجة الدفع هذا الأسبوع.",
        "شكرًا لتنبيهي بالموعد النهائي.",
        "أليكس",
      ],
      summary: [],
    },
    "draft-1": {
      subject: "رد: قهوة الأسبوع القادم؟",
      preview: "صباح الخميس يناسبني — ما رأيك الساعة 10:00 في المكان الجديد؟",
      time: "مسودة",
      body: [
        "أهلًا لينا،",
        "صباح الخميس يناسبني — ما رأيك الساعة 10:00 في المكان الجديد؟",
        "أليكس",
      ],
      summary: [],
    },
    "draft-2": {
      subject: "تجديد العقد — نسخة موقّعة",
      preview: "مرحبًا دانيال، أرفق اتفاقية التجديد الموقّعة...",
      time: "مسودة",
      body: [
        "مرحبًا دانيال،",
        "أرفق اتفاقية التجديد الموقّعة. شكرًا لجعل الفريق القانوني يتحرك بهذه السرعة.",
        "أليكس",
      ],
      summary: [],
    },
    "archive-1": {
      subject: "أفضل 12 موقع بورتفوليو هذا العام",
      preview: "مجموعة هادئة من البورتفوليوهات التي تدع العمل يتنفس.",
      time: "الأسبوع الماضي",
      body: [
        "ملخّص هذا الأسبوع قصير: اثنا عشر موقع بورتفوليو بمساحات بيضاء سخية وخطوط واضحة وحركة بلا مبالغة.",
        "يستحق نظرة لتحديث Northwind.",
      ],
      summary: [
        "ملخّص تصميم أسبوعي جاهز للتصفح.",
        "لا حاجة لأي إجراء — محفوظ في الأرشيف.",
      ],
    },
  },
  fr: {
    "em-1": {
      subject: "Re : proposition de partenariat — chiffres finaux",
      preview:
        "J'ai ajouté la répartition des revenus révisée et signalé les deux clauses dont nous avons parlé.",
      time: "08:47",
      body: [
        "Bonjour Alex,",
        "J'ai joint la proposition révisée avec la répartition des revenus dont nous avons parlé. Les deux clauses sur l'exclusivité et le renouvellement sont surlignées dans les marges — les deux sont négociables.",
        "Si les chiffres vous conviennent, notre équipe juridique peut envoyer la version propre cet après-midi. J'ai hâte de finaliser cela.",
        "Bien à vous,\nSarah",
      ],
      summary: [
        "Sarah a validé la répartition révisée et attend votre accord sur deux clauses.",
        "Le juridique peut envoyer le contrat propre aujourd'hui si les chiffres conviennent.",
      ],
    },
    "em-2": {
      subject: "La facture n°2043 attend votre validation",
      preview:
        "Le fournisseur a besoin d'une validation avant 14h00 pour conserver la remise de décembre.",
      time: "09:15",
      body: [
        "Bonjour Alex,",
        "Vendor Lane a envoyé la facture n°2043 pour le forfait design du mois dernier. Le montant correspond au tarif convenu et la remise de décembre est appliquée.",
        "Ils ont besoin d'une validation avant 14h00 aujourd'hui pour conserver la remise. J'ai joint la facture pour une vérification rapide.",
        "Merci,\nMarcus",
      ],
      summary: [
        "La facture n°2043 est correcte et inclut la remise de décembre.",
        "Une validation est nécessaire avant 14h00 aujourd'hui.",
      ],
    },
    "em-3": {
      subject: "Newsletter de décembre — premier brouillon",
      preview:
        "La mise en page est prête à relire ; le texte attend encore votre paragraphe d'introduction.",
      time: "10:02",
      body: [
        "Bonjour Alex,",
        "La mise en page de la newsletter de décembre est prête à relire. La direction visuelle suit le numéro du mois dernier, avec une palette plus chaleureuse pour la section des fêtes.",
        "Il nous manque encore votre court paragraphe d'introduction — deux ou trois phrases sur l'année chez Northwind Studio.",
        "À bientôt,\nDesign Guild",
      ],
      summary: [
        "La mise en page de la newsletter de décembre est prête à relire.",
        "Il ne manque que votre court paragraphe d'introduction.",
      ],
    },
    "em-4": {
      subject: "Un café la semaine prochaine ?",
      preview: "Jeudi ou vendredi matin me conviennent — à vous de choisir.",
      time: "11:20",
      body: [
        "Salut Alex,",
        "Ça fait longtemps ! Tu es libre pour un café la semaine prochaine ? Jeudi ou vendredi matin me conviennent — à toi de choisir.",
        "Il y a un nouveau lieu près du studio que j'aimerais essayer.",
        "Lina",
      ],
      summary: [
        "Lina vous invite à prendre un café la semaine prochaine.",
        "Jeudi ou vendredi matin sont libres de son côté.",
      ],
    },
    "em-5": {
      subject: "Quoi de neuf dans votre espace",
      preview:
        "Trois petites mises à jour que vous avez peut-être manquées cette semaine.",
      time: "13:05",
      body: [
        "Bonjour Alex,",
        "Voici ce qui a changé dans Notion cette semaine : chargement des pages plus rapide, barre latérale plus claire pour les bases de données et nouveaux modèles pour les revues hebdomadaires.",
        "Vous pouvez consulter le journal complet depuis le menu Nouveautés.",
        "— L'équipe Notion",
      ],
      summary: [
        "Trois petites mises à jour Notion cette semaine.",
        "Aucune action requise — c'est un résumé produit.",
      ],
    },
    "em-6": {
      subject: "Renouvellement de contrat — signature requise",
      preview:
        "Le juridique a validé les corrections. Il ne manque que votre signature aujourd'hui.",
      time: "14:10",
      body: [
        "Bonjour Alex,",
        "Le juridique a validé les corrections de l'accord de renouvellement. Le seul changement par rapport à votre dernière version concerne le délai de paiement, désormais 30 jours au lieu de 45.",
        "Il ne manque que votre signature aujourd'hui pour conserver la date de début actuelle. Le PDF final est joint.",
        "Merci,\nDaniel",
      ],
      summary: [
        "L'accord de renouvellement est validé et prêt à signer.",
        "Seul le délai de paiement change — 30 jours au lieu de 45.",
      ],
      thread: [
        {
          from: "Daniel Park",
          time: "Hier, 16h12",
          body: [
            "Je vous envoie l'accord de renouvellement corrigé pour relecture. Le juridique a signalé le délai de paiement — le reste est inchangé.",
          ],
        },
      ],
    },
    "em-7": {
      subject: "Enregistrement du podcast confirmé",
      preview:
        "C'est calé pour mardi à 16h00 — l'invitation d'agenda est jointe.",
      time: "15:30",
      body: [
        "Bonjour Alex,",
        "C'est calé pour mardi à 16h00. Le studio est le même que la dernière fois et l'invitation d'agenda est jointe.",
        "Nous parlerons du parcours du fondateur et des nouveaux projets du studio. Aucune préparation nécessaire — venez avec votre énergie habituelle.",
        "Aisha",
      ],
      summary: [
        "L'enregistrement du podcast est confirmé pour mardi à 16h00.",
        "Aucune préparation nécessaire ; l'invitation d'agenda est jointe.",
      ],
    },
    "sent-1": {
      subject: "Re : proposition de partenariat — chiffres finaux",
      preview:
        "Merci Sarah — la répartition nous convient. J'ai signé les deux clauses et je vous les renvoie.",
      time: "Hier",
      body: [
        "Bonjour Sarah,",
        "Merci pour votre réactivité. La répartition révisée nous convient et j'ai validé les clauses d'exclusivité et de renouvellement.",
        "Je vous ai renvoyé les pages signées séparément. Visons l'annonce du partenariat la semaine prochaine.",
        "Bien à vous,\nAlex",
      ],
      summary: [],
    },
    "sent-2": {
      subject: "Facture n°2043 validée",
      preview:
        "Validée — merci de conserver la remise de décembre et de traiter le paiement cette semaine.",
      time: "Lun.",
      body: [
        "Bonjour Marcus,",
        "La facture n°2043 est validée. Merci de conserver la remise de décembre et de traiter le paiement cette semaine.",
        "Merci d'avoir signalé l'échéance.",
        "Alex",
      ],
      summary: [],
    },
    "draft-1": {
      subject: "Re : Un café la semaine prochaine ?",
      preview: "Jeudi matin me convient — disons 10h00 au nouveau lieu ?",
      time: "Brouillon",
      body: [
        "Salut Lina,",
        "Jeudi matin me convient — disons 10h00 au nouveau lieu ?",
        "Alex",
      ],
      summary: [],
    },
    "draft-2": {
      subject: "Renouvellement de contrat — copie signée",
      preview: "Bonjour Daniel, je joins l'accord de renouvellement signé...",
      time: "Brouillon",
      body: [
        "Bonjour Daniel,",
        "Je joins l'accord de renouvellement signé. Merci d'avoir fait avancer le juridique si vite.",
        "Alex",
      ],
      summary: [],
    },
    "archive-1": {
      subject: "Les 12 meilleurs portfolios de l'année",
      preview: "Une sélection calme de portfolios qui laissent le travail respirer.",
      time: "La semaine dernière",
      body: [
        "Le digest de cette semaine est court : douze sites de portfolio avec beaucoup d'espace, une typographie claire et aucune animation superflue.",
        "À regarder pour la refonte de Northwind.",
      ],
      summary: [
        "Un digest design hebdomadaire est prêt à parcourir.",
        "Aucune action requise — enregistré dans l'Archive.",
      ],
    },
  },
};

export function getEmails(locale: Locale): Email[] {
  return seeds.map((seed) => {
    const localized = copy[locale][seed.id];
    return { ...seed, ...localized };
  });
}

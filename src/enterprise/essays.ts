import type { Text } from "./locale";

/**
 * Editorial drafts. A draft is an argument under review: it is not a published issue,
 * a feasibility study or a record of client work, and it carries no figures or named parties.
 */
export interface EssaySection { id: string; h: Text; p: Text[] }
export interface Essay {
  slug: string;
  path: string;
  departments: Text;
  title: Text;
  dek: Text;
  standfirst: Text;
  pull: Text;
  sections: EssaySection[];
}

export const SCHOOL_ESSAY: Essay = {
  slug: "why-build-another-school",
  path: "/newsletter/why-build-another-school",
  departments: { en: "Institutions · Capital", ur: "ادارے · سرمایہ" },
  title: { en: "Why build another school?", ur: "ایک اور اسکول کیوں بنائیں؟" },
  dek: { en: "The economics of a better school", ur: "ایک بہتر اسکول کی معاشیات" },
  standfirst: {
    en: "Money that wants to improve education usually reaches for a new building. An existing school may already hold most of what a new one must spend years acquiring. This essay sets out the case for financing the improvement instead, and the conditions under which that case fails.",
    ur: "جو سرمایہ تعلیم کو بہتر بنانا چاہتا ہے وہ عموماً نئی عمارت کی طرف بڑھتا ہے۔ ایک موجودہ اسکول کے پاس پہلے سے وہ بیشتر چیزیں ہو سکتی ہیں جنہیں حاصل کرنے میں نئے اسکول کو برسوں لگتے ہیں۔ یہ مضمون اس کے بجائے بہتری پر سرمایہ لگانے کا مقدمہ پیش کرتا ہے، اور وہ حالات بھی جن میں یہ مقدمہ ناکام ہو جاتا ہے۔",
  },
  pull: {
    en: "The question is not whether a new school would be better. It is what the same money would accomplish in a school that already exists.",
    ur: "سوال یہ نہیں کہ نیا اسکول بہتر ہوگا یا نہیں۔ سوال یہ ہے کہ وہی پیسہ ایک پہلے سے موجود اسکول میں کیا کر دکھائے گا۔",
  },
  sections: [
    {
      id: "what-exists",
      h: { en: "What an existing school already has", ur: "موجودہ اسکول کے پاس پہلے سے کیا ہے" },
      p: [
        {
          en: "A new school begins with a site and a plan. Before it teaches anyone it must acquire land, put up a building, hire teachers who have not worked together, and persuade families to trust an institution with no history. Each of these takes money and time, and none of them is certain.",
          ur: "نیا اسکول ایک جگہ اور ایک منصوبے سے شروع ہوتا ہے۔ کسی کو پڑھانے سے پہلے اسے زمین لینی ہوتی ہے، عمارت کھڑی کرنی ہوتی ہے، ایسے اساتذہ رکھنے ہوتے ہیں جنہوں نے اکٹھے کام نہیں کیا، اور خاندانوں کو ایک ایسے ادارے پر اعتماد کے لیے قائل کرنا ہوتا ہے جس کی کوئی تاریخ نہیں۔ ان میں سے ہر کام پر پیسہ اور وقت لگتا ہے، اور کوئی بھی یقینی نہیں۔",
        },
        {
          en: "An existing school may already have learners in its classrooms, teachers on its payroll, rooms and grounds in use, and working relationships with parents, examining bodies and the neighbourhood around it. These are not listed on a balance sheet, but they are what a new school is trying to buy. Where they exist and are sound, the investor's money does not have to create them again.",
          ur: "ایک موجودہ اسکول کے پاس پہلے سے کلاسوں میں طلبہ، تنخواہ پر اساتذہ، استعمال میں کمرے اور میدان، اور والدین، امتحانی اداروں اور آس پاس کی آبادی سے چلتے ہوئے تعلقات ہو سکتے ہیں۔ یہ چیزیں کسی بیلنس شیٹ پر درج نہیں ہوتیں، مگر نیا اسکول انہی کو خریدنے کی کوشش کرتا ہے۔ جہاں یہ موجود اور مضبوط ہوں، وہاں سرمایہ کار کے پیسے کو انہیں دوبارہ بنانا نہیں پڑتا۔",
        },
      ],
    },
    {
      id: "two-routes",
      h: { en: "Two routes for the same money", ur: "ایک ہی پیسے کے دو راستے" },
      p: [
        {
          en: "The comparison is between a greenfield school and the modernisation of a school that is already operating. The greenfield route offers control: the investor chooses the site, the design and the staff. It also carries the whole cost of establishment and the whole risk that enrolment does not arrive.",
          ur: "موازنہ ایک بالکل نئے اسکول اور ایک پہلے سے چلتے ہوئے اسکول کی جدید کاری کے درمیان ہے۔ نئے اسکول کے راستے میں اختیار ملتا ہے: جگہ، ڈیزائن اور عملہ سرمایہ کار خود چنتا ہے۔ ساتھ ہی قیام کی پوری لاگت اور یہ پورا خطرہ بھی اسی کے ذمے ہوتا ہے کہ داخلے نہ آئیں۔",
        },
        {
          en: "The modernisation route spends on specific improvements and leaves the rest in place. It gives up control. The investor works with an owner, habits and constraints that were there before, and the result depends on changes the school itself must make. Which route is better is not a matter of principle. It depends on the particular school, and it should be worked out before either is chosen.",
          ur: "جدید کاری کا راستہ چند مخصوص بہتریوں پر خرچ کرتا ہے اور باقی سب کچھ اپنی جگہ رہنے دیتا ہے۔ اس میں اختیار چھوڑنا پڑتا ہے۔ سرمایہ کار ایک ایسے مالک، ایسی عادتوں اور ایسی پابندیوں کے ساتھ کام کرتا ہے جو پہلے سے موجود تھیں، اور نتیجہ ان تبدیلیوں پر منحصر ہوتا ہے جو اسکول کو خود کرنی ہیں۔ کون سا راستہ بہتر ہے، یہ اصول کا معاملہ نہیں۔ یہ اس خاص اسکول پر منحصر ہے، اور کسی ایک کو چننے سے پہلے اس کا حساب ہونا چاہیے۔",
        },
      ],
    },
    {
      id: "what-is-financed",
      h: { en: "What the investor would finance", ur: "سرمایہ کار کس چیز پر پیسہ لگائے گا" },
      p: [
        {
          en: "Not the school as a whole. The proposal is to finance targeted improvements, each chosen because it can be justified on its own: energy and cooling, where a school pays heavily for power or loses teaching days to heat; equipment and space for practical learning; and the development of teachers, where it would change what happens in the classroom.",
          ur: "پورے اسکول پر نہیں۔ تجویز یہ ہے کہ چنی ہوئی بہتریوں پر سرمایہ لگے، اور ہر ایک اس لیے چنی جائے کہ اس کا اپنا جواز ہو: توانائی اور ٹھنڈک، جہاں اسکول بجلی پر بھاری خرچ کرتا ہو یا گرمی کی وجہ سے پڑھائی کے دن ضائع ہوتے ہوں؛ عملی تعلیم کے لیے سامان اور جگہ؛ اور اساتذہ کی تربیت، جہاں اس سے کلاس کے اندر کچھ بدلے۔",
        },
        {
          en: "The qualification matters. An improvement that cannot show what it changes, in cost or in learning, does not belong in the arrangement merely because it is modern.",
          ur: "یہ شرط اہم ہے۔ جو بہتری یہ نہ دکھا سکے کہ وہ لاگت یا تعلیم میں کیا بدلتی ہے، وہ محض جدید ہونے کی بنا پر اس انتظام کا حصہ نہیں بنتی۔",
        },
      ],
    },
    {
      id: "what-the-school-brings",
      h: { en: "What the school brings", ur: "اسکول کیا لاتا ہے" },
      p: [
        {
          en: "The host school contributes what it already has: its learners, teachers, premises and standing. It also takes on reforms that can be verified. That may mean changes in how teaching is organised, how attendance and results are recorded, or how the new equipment is used and maintained.",
          ur: "میزبان اسکول وہ کچھ لاتا ہے جو اس کے پاس پہلے سے ہے: طلبہ، اساتذہ، عمارت اور ساکھ۔ وہ ایسی اصلاحات کی ذمہ داری بھی لیتا ہے جن کی تصدیق ہو سکے۔ اس کا مطلب پڑھائی کی تنظیم، حاضری اور نتائج کے ریکارڈ، یا نئے سامان کے استعمال اور دیکھ بھال میں تبدیلی ہو سکتا ہے۔",
        },
        {
          en: "Verifiable is the important word. A reform that cannot be observed and recorded cannot be tied to anything, and an arrangement that depends on goodwill alone will not survive the first disagreement.",
          ur: "اصل لفظ «قابلِ تصدیق» ہے۔ جس اصلاح کو دیکھا اور ریکارڈ نہ کیا جا سکے اسے کسی چیز سے جوڑا نہیں جا سکتا، اور جو انتظام صرف نیک نیتی پر کھڑا ہو وہ پہلے اختلاف پر ہی ٹوٹ جاتا ہے۔",
        },
      ],
    },
    {
      id: "recovery",
      h: { en: "How the money could come back", ur: "پیسہ واپس کیسے آ سکتا ہے" },
      p: [
        {
          en: "Two sources are proposed. The first is measured savings: if an energy improvement lowers what the school pays, part of that difference, measured against an agreed baseline, can be paid to the investor for an agreed period. The second is optional services, such as additional practical courses, each of which would have to be validated separately before anyone counts on it.",
          ur: "دو ذرائع تجویز ہیں۔ پہلا ناپی ہوئی بچت ہے: اگر توانائی کی بہتری سے اسکول کا خرچ کم ہو تو اس فرق کا ایک حصہ، طے شدہ بنیاد کے مقابلے میں ناپ کر، طے شدہ مدت تک سرمایہ کار کو ادا ہو سکتا ہے۔ دوسرا اختیاری خدمات ہیں، مثلاً اضافی عملی کورس، جن میں سے ہر ایک کی الگ سے توثیق ضروری ہے، اس سے پہلے کہ کوئی اس پر انحصار کرے۔",
        },
        {
          en: "Neither source is the ordinary school fee. A scheme that recovers its cost by charging families more has not improved the economics of the school. It has moved the bill.",
          ur: "ان میں سے کوئی ذریعہ اسکول کی معمول کی فیس نہیں۔ جو منصوبہ اپنی لاگت خاندانوں سے زیادہ وصول کر کے پوری کرے اس نے اسکول کی معاشیات بہتر نہیں کی۔ اس نے صرف بل کسی اور کے ذمے ڈال دیا۔",
        },
      ],
    },
    {
      id: "early-reform",
      h: { en: "Rewarding reform that comes early", ur: "جلد اصلاح کا صلہ" },
      p: [
        {
          en: "The arrangement can be written so that the school pays less as it reforms. When an agreed milestone is verified, the fee the school owes is reduced. The school that reforms sooner keeps more of its own savings.",
          ur: "انتظام ایسے لکھا جا سکتا ہے کہ اسکول جیسے جیسے اصلاح کرے، کم ادا کرے۔ جب کسی طے شدہ سنگِ میل کی تصدیق ہو جائے تو اسکول کے ذمے فیس گھٹ جائے۔ جو اسکول جلد اصلاح کرے وہ اپنی بچت کا زیادہ حصہ اپنے پاس رکھے۔",
        },
        {
          en: "This has a cost to the investor, and it should be stated. Lower receipts mean recovery may take somewhat longer. The argument for accepting that is that the investor's interest and the school's are then pointed the same way: the outcome that helps pupils is also the one the school is paid to reach.",
          ur: "اس کی سرمایہ کار کو ایک قیمت چکانی پڑتی ہے، اور اسے صاف کہنا چاہیے۔ کم وصولی کا مطلب ہے کہ رقم کی واپسی میں کچھ زیادہ وقت لگ سکتا ہے۔ اسے قبول کرنے کی دلیل یہ ہے کہ پھر سرمایہ کار اور اسکول کا مفاد ایک ہی سمت میں ہوتا ہے: جو نتیجہ طلبہ کے حق میں ہے، اسی تک پہنچنے کا صلہ اسکول کو ملتا ہے۔",
        },
      ],
    },
    {
      id: "delayed-reform",
      h: { en: "If reform is delayed", ur: "اگر اصلاح میں تاخیر ہو" },
      p: [
        {
          en: "If the milestones are not met, the reductions do not apply and the contractual receipts continue, but only for a finite period agreed at the start. They are not a penalty without end, and the school always knows the limit of what it can owe.",
          ur: "اگر سنگِ میل پورے نہ ہوں تو رعایتیں لاگو نہیں ہوتیں اور معاہدے کے مطابق وصولی جاری رہتی ہے، مگر صرف اس محدود مدت تک جو شروع میں طے ہوئی تھی۔ یہ کوئی نہ ختم ہونے والا جرمانہ نہیں، اور اسکول کو ہمیشہ معلوم ہوتا ہے کہ اس کی ذمہ داری کی حد کیا ہے۔",
        },
        {
          en: "Those receipts can support the next productive investment. That may be in another institution. It may equally be a further improvement in the same school, once it is ready for it.",
          ur: "یہ وصولیاں اگلی پیداواری سرمایہ کاری کا سہارا بن سکتی ہیں۔ وہ کسی دوسرے ادارے میں ہو سکتی ہے۔ اتنی ہی آسانی سے وہ اسی اسکول میں مزید بہتری بھی ہو سکتی ہے، جب وہ اس کے لیے تیار ہو۔",
        },
      ],
    },
    {
      id: "before-committing",
      h: { en: "What must be established first", ur: "پہلے کیا طے ہونا ضروری ہے" },
      p: [
        {
          en: "Neither outcome is guaranteed, and the argument above is a structure, not a result. Before anyone commits money to a particular school, several things have to be assessed. Whether families can afford the school as it is, and would still be able to after the change. The baseline: what the school spends and achieves now, measured well enough to show a difference later. Whether there is real demand for any optional service. Whether the agreement can be enforced in practice. Whether the school can carry out what it promises. What could go wrong, and who bears it. And whether pupils, teachers, parents, the owner and the investor are each better off than they would be without the arrangement.",
          ur: "دونوں میں سے کسی نتیجے کی ضمانت نہیں، اور اوپر کی دلیل ایک ڈھانچہ ہے، کوئی حاصل شدہ نتیجہ نہیں۔ کسی خاص اسکول میں پیسہ لگانے سے پہلے کئی باتوں کی جانچ ضروری ہے۔ کیا خاندان اسکول کا موجودہ خرچ اٹھا سکتے ہیں، اور تبدیلی کے بعد بھی اٹھا سکیں گے۔ بنیاد: اسکول اس وقت کیا خرچ کرتا اور کیا حاصل کرتا ہے، اتنی درستی سے ناپا ہوا کہ بعد میں فرق دکھائی دے۔ کیا کسی اختیاری خدمت کی حقیقی مانگ موجود ہے۔ کیا معاہدہ عملاً نافذ ہو سکتا ہے۔ کیا اسکول وہ کر سکتا ہے جس کا وہ وعدہ کرتا ہے۔ کیا غلط ہو سکتا ہے، اور اس کا بوجھ کون اٹھائے گا۔ اور کیا طلبہ، اساتذہ، والدین، مالک اور سرمایہ کار، ہر ایک اس انتظام کے بغیر کی حالت سے بہتر ہے۔",
        },
        {
          en: "If any of these fails, the honest conclusion may be to leave the school as it is, or to build the new one after all.",
          ur: "اگر ان میں سے کوئی بات پوری نہ اترے تو دیانت دارانہ نتیجہ یہ ہو سکتا ہے کہ اسکول کو جوں کا توں رہنے دیا جائے، یا آخرکار نیا ہی بنایا جائے۔",
        },
      ],
    },
  ],
};

import { IMAGES, type SiteImage } from "./assets";
import type { Text } from "./locale";
import type { Intent } from "./routes";

export type StoryKey = "opening" | "requirement" | "capability" | "salon" | "instruments" | "beauty" | "creative";
export interface Story {
  key: StoryKey;
  image: SiteImage;
  /** "performed" = work already done; "possible" = a commercial possibility. */
  standing: "performed" | "possible";
  kicker: Text;
  title: Text;
  line: Text;
  argument: Text;
  now: Text;
  needs: Text;
  intent: Intent;
  action: Text;
  /** Short phrase placed in the WhatsApp opening line: "I'd like to talk about …". */
  topic?: Text;
}
const s = (x: Story) => x;
export const STORIES: Record<StoryKey, Story> = {
  opening: s({
    key: "opening", image: IMAGES.salonCut, standing: "possible", intent: "requirement",
    kicker: { en: "Commercial consultancy", ur: "کاروباری مشاورت" },
    title: { en: "What would you like to accomplish?", ur: "آپ اپنے کاروبار میں کیا کرنا چاہتے ہیں؟" },
    line: { en: "Start a business, develop one you already run, or put your resources to better use.", ur: "نیا کاروبار شروع کریں، موجودہ کاروبار کو آگے بڑھائیں، یا اپنے وسائل سے بہتر کام لیں۔" },
    argument: { en: "A salon chair holds a whole economy: the stylist's skill, the instruments in her hand, the products on the shelf, the photographs that bring the next client in. Each is made or supplied by someone. Whatever you want to accomplish, the work is the same: determine what it takes, find and check the right source for each part, and coordinate them where that is worth the money.", ur: "سیلون کی ایک کرسی میں پوری معیشت سمٹی ہوتی ہے: اسٹائلسٹ کی مہارت، ہاتھ کے اوزار، شیلف کی مصنوعات، اور وہ تصاویر جو اگلا گاہک لاتی ہیں۔ ہر چیز کوئی بناتا یا فراہم کرتا ہے۔ آپ جو بھی کرنا چاہیں، کام ایک ہی ہے: طے کرنا کہ اس کے لیے کیا درکار ہے، ہر حصے کے لیے موزوں ذریعہ ڈھونڈنا اور پرکھنا، اور جہاں فائدہ ہو وہاں سب کو مربوط کرنا۔" },
    now: { en: "Founder-led work in salon marketing, photography and post-production.", ur: "سیلون مارکیٹنگ، فوٹوگرافی اور پوسٹ پروڈکشن میں بانی کی قیادت میں کام۔" },
    needs: { en: "An objective you can state, a suitable source for each thing it requires, and a scope and fee agreed before the work begins.", ur: "ایسا مقصد جو آپ بیان کر سکیں، اس کی ہر ضرورت کے لیے موزوں ذریعہ، اور کام شروع ہونے سے پہلے طے شدہ دائرہ کار اور فیس۔" },
    action: { en: "Tell us what you want to do", ur: "بتائیں آپ کیا کرنا چاہتے ہیں" },
  }),
  requirement: s({
    key: "requirement", image: IMAGES.scissorsStone, standing: "possible", intent: "requirement",
    kicker: { en: "Looking for resources", ur: "وسائل کی تلاش" },
    title: { en: "You need something done", ur: "آپ کو کوئی کام کروانا ہے" },
    line: { en: "A person for the job, a machine, a supplier, a system or more customers. Tell us the job. We determine what it takes, find and check the sources, and coordinate the work where that is warranted.", ur: "کام کے لیے کوئی ماہر، مشین، سپلائر، نظام یا مزید گاہک۔ کام بتائیں۔ ہم طے کرتے ہیں کہ کیا درکار ہے، ذرائع ڈھونڈتے اور پرکھتے ہیں، اور ضرورت ہو تو کام کو مربوط بھی کرتے ہیں۔" },
    argument: { en: "A professional wants a cutting shear balanced for her hand, finished to a standard she can sell under her own name. The demand is clear. The source is not. The work is to specify the product, find and qualify a maker, prove samples, and price it so both sides earn.", ur: "ایک پیشہ ور اپنے ہاتھ کے مطابق متوازن قینچی چاہتی ہے، اس معیار پر جو وہ اپنے نام سے بیچ سکے۔ مانگ واضح ہے، ذریعہ نہیں۔ کام یہ ہے کہ مصنوعات کی تفصیل طے ہو، بنانے والا تلاش یا تیار ہو، نمونے ثابت ہوں، اور قیمت ایسی ہو کہ دونوں فریق کمائیں۔" },
    now: { en: "Each need is taken on its own: a quote where the scope is known, a paid pre-feasibility study where it is not.", ur: "ہر ضرورت الگ سے لی جاتی ہے: دائرہ کار واضح ہو تو قیمت نامہ، نہ ہو تو معاوضے پر ابتدائی جائزہ۔" },
    needs: { en: "A defined specification, a qualified maker, accepted samples and a landed cost the buyer will pay.", ur: "واضح تفصیل، اہل بنانے والا، منظور شدہ نمونے، اور ایسی کل لاگت جو خریدار ادا کرے۔" },
    action: { en: "Tell us what you need", ur: "بتائیں آپ کو کیا چاہیے" },
  }),
  capability: s({
    key: "capability", image: IMAGES.bottlesDrawing, standing: "possible", intent: "capability",
    kicker: { en: "Putting resources to use", ur: "وسائل کا بہتر استعمال" },
    title: { en: "You have something to put to use", ur: "آپ کے پاس کام میں لانے کو کچھ ہے" },
    line: { en: "Skills, a workshop, equipment, premises or spare capacity. Tell us what you have and on what terms. We consider it when a job calls for it. Finding work or customers for you is a commissioned engagement with its own scope and fee.", ur: "ہنر، ورکشاپ، مشینری، جگہ یا فارغ گنجائش۔ بتائیں آپ کے پاس کیا ہے اور کن شرائط پر۔ جب کسی کام کو اس کی ضرورت ہو تو ہم اسے زیرِ غور لاتے ہیں۔ آپ کے لیے کام یا گاہک تلاش کرنا الگ سے طے شدہ کام ہے، جس کا اپنا دائرہ کار اور فیس ہوتی ہے۔" },
    argument: { en: "A workshop can blow glass, fill and finish to a fine standard, yet sells only to the buyers it already knows. The capability is real. The market is unaddressed. The work is to find who would pay more for it, and shape the product and the terms around them.", ur: "ایک ورکشاپ عمدہ معیار پر شیشہ، بھرائی اور فنشنگ کر سکتی ہے، مگر صرف پرانے خریداروں کو بیچتی ہے۔ صلاحیت حقیقی ہے، منڈی تک رسائی نہیں۔ کام یہ ہے کہ اس کے لیے زیادہ قیمت دینے والا تلاش ہو، اور مصنوعات اور شرائط ان کے مطابق ڈھلیں۔" },
    now: { en: "Resource owners can describe what they have, at what scale and on what terms. Telling us costs nothing and commits neither side.", ur: "وسائل کے مالک بتا سکتے ہیں کہ ان کے پاس کیا ہے، کس پیمانے پر اور کن شرائط پر۔ بتانے کی کوئی فیس نہیں اور اس سے کوئی فریق پابند نہیں ہوتا۔" },
    needs: { en: "Evidence of the capability, a buyer who values it, and terms that keep the owner's own business sound. No work, customers or funding are promised.", ur: "صلاحیت کا ثبوت، اس کی قدر کرنے والا خریدار، اور ایسی شرائط جو مالک کا اپنا کاروبار محفوظ رکھیں۔ کام، گاہکوں یا سرمائے کا کوئی وعدہ نہیں۔" },
    action: { en: "Tell us what you have", ur: "بتائیں آپ کے پاس کیا ہے" },
  }),
  salon: s({
    key: "salon", image: IMAGES.salonPortrait, standing: "performed", intent: "requirement",
    kicker: { en: "From work we have done", ur: "ہمارے کیے ہوئے کام سے" },
    title: { en: "Grow your clientele", ur: "اپنے گاہک بڑھائیں" },
    line: { en: "Commission client acquisition: whom to reach, through what, and at what cost per new client. For one salon the founder did this and built its website.", ur: "گاہکوں کے حصول کا کام کروائیں: کس تک پہنچنا ہے، کس ذریعے سے، اور ہر نئے گاہک پر کتنی لاگت۔ ایک سیلون کے لیے بانی نے یہی کام کیا اور اس کی ویب سائٹ بنائی۔" },
    argument: { en: "The founder ran digital client acquisition for a salon and built its website. That is the work that was done. What could follow is separate and would stand on its own economics: booking and operating systems, purchasing, or a product line led by the practitioners themselves.", ur: "بانی نے ایک سیلون کے لیے ڈیجیٹل طریقے سے گاہک حاصل کیے اور اس کی ویب سائٹ بنائی۔ یہی کام ہوا۔ آگے جو ہو سکتا ہے وہ الگ ہے اور اپنی معاشیات پر کھڑا ہوگا: بکنگ اور انتظامی نظام، خریداری، یا ماہرین کی اپنی مصنوعات۔" },
    now: { en: "Performed: client acquisition and website work.", ur: "مکمل: گاہکوں کا حصول اور ویب سائٹ۔" },
    needs: { en: "For anything further: a defined business requirement and a case that it pays.", ur: "مزید کسی کام کے لیے: واضح کاروباری ضرورت اور یہ ثبوت کہ یہ فائدہ مند ہے۔" },
    action: { en: "Talk about your clientele", ur: "اپنے گاہکوں پر بات کریں" },
    topic: { en: "getting more customers for my business", ur: "اپنے کاروبار کے لیے مزید گاہک حاصل کرنے" },
  }),
  instruments: s({
    key: "instruments", image: IMAGES.scissorSet, standing: "possible", intent: "requirement",
    kicker: { en: "A possible engagement", ur: "ایک ممکنہ کام" },
    title: { en: "Have your product made", ur: "اپنی مصنوع بنوائیں" },
    line: { en: "Commission the sourcing: a written specification, makers found and checked, samples, and a landed cost. The example is cosmetology instruments.", ur: "سورسنگ کا کام کروائیں: تحریری تفصیل، ڈھونڈے اور پرکھے ہوئے کاریگر، نمونے، اور پہنچ تک کی کل لاگت۔ مثال کاسمیٹولوجی کے اوزار ہیں۔" },
    argument: { en: "Sialkot already makes instruments for the world, mostly under other people's brands. A professional range sold under a salon's or a stylist's name changes who keeps the margin. Whether it is better than good OEM work is a question of numbers, answered case by case.", ur: "سیالکوٹ پہلے ہی دنیا کے لیے اوزار بناتا ہے، زیادہ تر دوسروں کے برانڈ پر۔ کسی سیلون یا اسٹائلسٹ کے نام سے بکنے والی پیشہ ورانہ رینج یہ بدلتی ہے کہ منافع کس کے پاس رہے۔ یہ اچھے OEM کام سے بہتر ہے یا نہیں، یہ ہر معاملے میں حساب سے طے ہوتا ہے۔" },
    now: { en: "An idea under consideration. No range, maker or buyer is committed.", ur: "زیرِ غور خیال۔ کوئی رینج، کاریگر یا خریدار طے نہیں۔" },
    needs: { en: "A named buyer, a qualified maker and margins better than the existing route.", ur: "نامزد خریدار، اہل کاریگر، اور موجودہ راستے سے بہتر منافع۔" },
    action: { en: "Talk about your product", ur: "اپنی مصنوع پر بات کریں" },
    topic: { en: "having a product made or sourced", ur: "کوئی مصنوع بنوانے یا منگوانے" },
  }),
  beauty: s({
    key: "beauty", image: IMAGES.amberBottles, standing: "possible", intent: "requirement",
    kicker: { en: "A possible engagement", ur: "ایک ممکنہ کام" },
    title: { en: "Bring a product idea to life", ur: "اپنے خیال کو مصنوع بنائیں" },
    line: { en: "Commission the development: formulation, the rules of your market, packaging, and a producer able to make it. The example is a salon's own product line.", ur: "تیاری کا کام کروائیں: فارمولا، آپ کی منڈی کے قواعد، پیکجنگ، اور ایسا پیداکنندہ جو اسے بنا سکے۔ مثال ایک سیلون کی اپنی مصنوعات ہیں۔" },
    argument: { en: "Practitioners know what works on a client's hair and skin. A product led by them, made by a capable producer, can earn a place on the shelf. It also has to meet the rules of the market it is sold in, before the first bottle is filled.", ur: "ماہرین جانتے ہیں کہ گاہک کے بالوں اور جلد پر کیا کام کرتا ہے۔ ان کی رہنمائی میں، کسی قابل پیداکنندہ کی بنائی مصنوعات شیلف پر جگہ بنا سکتی ہیں۔ پہلی بوتل بھرنے سے پہلے اسے متعلقہ منڈی کے قواعد پر بھی پورا اترنا ہوگا۔" },
    now: { en: "An idea under consideration. No formulation or supplier is committed.", ur: "زیرِ غور خیال۔ کوئی فارمولا یا فراہم کنندہ طے نہیں۔" },
    needs: { en: "Practitioner demand, a compliant formulation and a producer with the evidence to back it.", ur: "ماہرین کی مانگ، قواعد کے مطابق فارمولا، اور ثبوت رکھنے والا پیداکنندہ۔" },
    action: { en: "Talk about your idea", ur: "اپنے خیال پر بات کریں" },
    topic: { en: "turning a product idea into a product", ur: "اپنے خیال کو مصنوع کی شکل دینے" },
  }),
  creative: s({
    key: "creative", image: IMAGES.studioLight, standing: "possible", intent: "requirement",
    kicker: { en: "The founder's own field", ur: "بانی کا اپنا شعبہ" },
    title: { en: "Assemble your production team", ur: "اپنی پروڈکشن ٹیم تیار کریں" },
    line: { en: "Commission the crew or the finished result: photographer, editor, lighting and post-production, managed to images you accept.", ur: "عملہ طلب کریں یا مکمل نتیجہ: فوٹوگرافر، ایڈیٹر، لائٹنگ اور پوسٹ پروڈکشن، ان تصاویر تک جو آپ منظور کریں۔" },
    argument: { en: "Commission the outcome, not merely the crew. A shoot is judged by the images that are accepted and used. Dignitas can introduce a photographer directly, or take responsibility for the result and manage the production.", ur: "صرف عملہ نہیں، نتیجہ طلب کریں۔ شوٹ کا معیار وہ تصاویر ہیں جو منظور ہو کر استعمال ہوں۔ Dignitas فوٹوگرافر سے براہِ راست ملوا سکتا ہے، یا نتیجے کی ذمہ داری لے کر پروڈکشن خود سنبھال سکتا ہے۔" },
    now: { en: "Founder-led photography and post-production work.", ur: "بانی کی قیادت میں فوٹوگرافی اور پوسٹ پروڈکشن کا کام۔" },
    needs: { en: "A brief that defines what will be delivered and how it is accepted.", ur: "ایسا خلاصہ جو بتائے کہ کیا فراہم ہوگا اور کیسے منظور ہوگا۔" },
    action: { en: "Talk about your production", ur: "اپنی پروڈکشن پر بات کریں" },
    topic: { en: "photography, editing or a production crew", ur: "فوٹوگرافی، ایڈیٹنگ یا پروڈکشن ٹیم" },
  }),
};
export const POSSIBILITIES: StoryKey[] = ["salon", "instruments", "beauty", "creative"];

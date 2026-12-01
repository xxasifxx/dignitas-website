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
    title: { en: "Get the resources you need.", ur: "کاروبار کے لیے ضروری وسائل حاصل کریں۔" },
    line: { en: "The right people, equipment, technology and commercial partners for the job you want done.", ur: "جو کام آپ کروانا چاہتے ہیں، اس کے لیے موزوں لوگ، مشینری، ٹیکنالوجی اور کاروباری شراکت دار۔" },
    argument: { en: "A salon chair holds a whole economy: the stylist's skill, the instruments in her hand, the products on the shelf, the photographs that bring the next client in. Each is made or supplied by someone. When one of these is missing or weak, Dignitas helps find the right source for it, checks that it is suitable, and puts it to work where that is worth the money.", ur: "سیلون کی ایک کرسی میں پوری معیشت سمٹی ہوتی ہے: اسٹائلسٹ کی مہارت، ہاتھ کے اوزار، شیلف کی مصنوعات، اور وہ تصاویر جو اگلا گاہک لاتی ہیں۔ ہر چیز کوئی بناتا یا فراہم کرتا ہے۔ جب ان میں سے کوئی کڑی کمزور یا غائب ہو تو Dignitas اس کے لیے موزوں ذریعہ ڈھونڈنے، اسے پرکھنے اور جہاں فائدہ ہو وہاں کام پر لگانے میں مدد کرتا ہے۔" },
    now: { en: "Founder-led work in salon marketing, photography and post-production.", ur: "سیلون مارکیٹنگ، فوٹوگرافی اور پوسٹ پروڈکشن میں بانی کی قیادت میں کام۔" },
    needs: { en: "A real need, a suitable source for it, and a scope and fee agreed before the work begins.", ur: "حقیقی ضرورت، اس کے لیے موزوں ذریعہ، اور کام شروع ہونے سے پہلے طے شدہ دائرہ کار اور فیس۔" },
    action: { en: "Tell us what you need", ur: "بتائیں آپ کو کیا چاہیے" },
  }),
  requirement: s({
    key: "requirement", image: IMAGES.scissorsStone, standing: "possible", intent: "requirement",
    kicker: { en: "Looking for resources", ur: "وسائل کی تلاش" },
    title: { en: "You need something done", ur: "آپ کو کوئی کام کروانا ہے" },
    line: { en: "A person for the job, a machine, a supplier, a system or more customers. Tell us the job. We find and check what it takes, and coordinate the work where that is warranted.", ur: "کام کے لیے کوئی ماہر، مشین، سپلائر، نظام یا مزید گاہک۔ کام بتائیں۔ جو درکار ہو ہم ڈھونڈتے اور پرکھتے ہیں، اور ضرورت ہو تو کام کی نگرانی بھی کرتے ہیں۔" },
    argument: { en: "A professional wants a cutting shear balanced for her hand, finished to a standard she can sell under her own name. The demand is clear. The source is not. The work is to specify the product, find and qualify a maker, prove samples, and price it so both sides earn.", ur: "ایک پیشہ ور اپنے ہاتھ کے مطابق متوازن قینچی چاہتی ہے، اس معیار پر جو وہ اپنے نام سے بیچ سکے۔ مانگ واضح ہے، ذریعہ نہیں۔ کام یہ ہے کہ مصنوعات کی تفصیل طے ہو، بنانے والا تلاش یا تیار ہو، نمونے ثابت ہوں، اور قیمت ایسی ہو کہ دونوں فریق کمائیں۔" },
    now: { en: "Each need is taken on its own: a quote where the scope is known, a paid pre-feasibility study where it is not.", ur: "ہر ضرورت الگ سے لی جاتی ہے: دائرہ کار واضح ہو تو قیمت نامہ، نہ ہو تو معاوضے پر ابتدائی جائزہ۔" },
    needs: { en: "A defined specification, a qualified maker, accepted samples and a landed cost the buyer will pay.", ur: "واضح تفصیل، اہل بنانے والا، منظور شدہ نمونے، اور ایسی کل لاگت جو خریدار ادا کرے۔" },
    action: { en: "Tell us what you need", ur: "بتائیں آپ کو کیا چاہیے" },
  }),
  capability: s({
    key: "capability", image: IMAGES.bottlesDrawing, standing: "possible", intent: "capability",
    kicker: { en: "Looking for opportunities", ur: "مواقع کی تلاش" },
    title: { en: "You have something to offer", ur: "آپ کے پاس پیش کرنے کو کچھ ہے" },
    line: { en: "A skill, a workshop, equipment, premises or capital that could be put to better use. Tell us what you do and on what terms. We look for commercial work that fits.", ur: "ہنر، ورکشاپ، مشینری، جگہ یا سرمایہ جس کا بہتر استعمال ہو سکتا ہے۔ بتائیں آپ کیا کرتے ہیں اور کن شرائط پر۔ ہم اس کے مطابق کاروباری کام تلاش کرتے ہیں۔" },
    argument: { en: "A workshop can blow glass, fill and finish to a fine standard, yet sells only to the buyers it already knows. The capability is real. The market is unaddressed. The work is to find who would pay more for it, and shape the product and the terms around them.", ur: "ایک ورکشاپ عمدہ معیار پر شیشہ، بھرائی اور فنشنگ کر سکتی ہے، مگر صرف پرانے خریداروں کو بیچتی ہے۔ صلاحیت حقیقی ہے، منڈی تک رسائی نہیں۔ کام یہ ہے کہ اس کے لیے زیادہ قیمت دینے والا تلاش ہو، اور مصنوعات اور شرائط ان کے مطابق ڈھلیں۔" },
    now: { en: "Producers can describe what they make, at what scale and on what terms.", ur: "پیداکنندہ بتا سکتے ہیں کہ وہ کیا، کتنا اور کن شرائط پر بناتے ہیں۔" },
    needs: { en: "Evidence of the capability, a buyer who values it, and terms that keep the producer's own business sound. No volume of work is promised.", ur: "صلاحیت کا ثبوت، اس کی قدر کرنے والا خریدار، اور ایسی شرائط جو پیداکنندہ کا اپنا کاروبار محفوظ رکھیں۔ کام کی کسی مقدار کا وعدہ نہیں۔" },
    action: { en: "Tell us what you offer", ur: "بتائیں آپ کیا پیش کرتے ہیں" },
  }),
  salon: s({
    key: "salon", image: IMAGES.salonPortrait, standing: "performed", intent: "requirement",
    kicker: { en: "Work already done", ur: "مکمل شدہ کام" },
    title: { en: "Need more customers?", ur: "مزید گاہک چاہییں؟" },
    line: { en: "Commission market development. For one salon, the founder ran client acquisition and built its website.", ur: "مارکیٹ ڈیولپمنٹ کا کام دیں۔ ایک سیلون کے لیے بانی نے گاہک حاصل کیے اور اس کی ویب سائٹ بنائی۔" },
    argument: { en: "The founder ran digital client acquisition for a salon and built its website. That is the work that was done. What could follow is separate and would stand on its own economics: booking and operating systems, purchasing, or a product line led by the practitioners themselves.", ur: "بانی نے ایک سیلون کے لیے ڈیجیٹل طریقے سے گاہک حاصل کیے اور اس کی ویب سائٹ بنائی۔ یہی کام ہوا۔ آگے جو ہو سکتا ہے وہ الگ ہے اور اپنی معاشیات پر کھڑا ہوگا: بکنگ اور انتظامی نظام، خریداری، یا ماہرین کی اپنی مصنوعات۔" },
    now: { en: "Performed: client acquisition and website work.", ur: "مکمل: گاہکوں کا حصول اور ویب سائٹ۔" },
    needs: { en: "For anything further: a defined business requirement and a case that it pays.", ur: "مزید کسی کام کے لیے: واضح کاروباری ضرورت اور یہ ثبوت کہ یہ فائدہ مند ہے۔" },
    action: { en: "Talk to us about your business", ur: "اپنے کاروبار پر بات کریں" },
    topic: { en: "getting more customers for my business", ur: "اپنے کاروبار کے لیے مزید گاہک حاصل کرنے" },
  }),
  instruments: s({
    key: "instruments", image: IMAGES.scissorSet, standing: "possible", intent: "requirement",
    kicker: { en: "A possibility", ur: "ایک امکان" },
    title: { en: "Need a product made?", ur: "کوئی مصنوع بنوانی ہے؟" },
    line: { en: "Scope the sourcing: specification, suitable makers, samples and cost. The example here is cosmetology instruments.", ur: "سورسنگ کا دائرہ طے کریں: تفصیل، موزوں کاریگر، نمونے اور لاگت۔ یہاں مثال کاسمیٹولوجی کے اوزار ہیں۔" },
    argument: { en: "Sialkot already makes instruments for the world, mostly under other people's brands. A professional range sold under a salon's or a stylist's name changes who keeps the margin. Whether it is better than good OEM work is a question of numbers, answered case by case.", ur: "سیالکوٹ پہلے ہی دنیا کے لیے اوزار بناتا ہے، زیادہ تر دوسروں کے برانڈ پر۔ کسی سیلون یا اسٹائلسٹ کے نام سے بکنے والی پیشہ ورانہ رینج یہ بدلتی ہے کہ منافع کس کے پاس رہے۔ یہ اچھے OEM کام سے بہتر ہے یا نہیں، یہ ہر معاملے میں حساب سے طے ہوتا ہے۔" },
    now: { en: "An idea under consideration. No range, maker or buyer is committed.", ur: "زیرِ غور خیال۔ کوئی رینج، کاریگر یا خریدار طے نہیں۔" },
    needs: { en: "A named buyer, a qualified maker and margins better than the existing route.", ur: "نامزد خریدار، اہل کاریگر، اور موجودہ راستے سے بہتر منافع۔" },
    action: { en: "Talk to us about sourcing", ur: "سورسنگ پر بات کریں" },
    topic: { en: "having a product made or sourced", ur: "کوئی مصنوع بنوانے یا منگوانے" },
  }),
  beauty: s({
    key: "beauty", image: IMAGES.amberBottles, standing: "possible", intent: "requirement",
    kicker: { en: "A possibility", ur: "ایک امکان" },
    title: { en: "Need specialist expertise?", ur: "کسی ماہر کی ضرورت ہے؟" },
    line: { en: "Identify and coordinate the specialists a job needs. The example here is a beauty product: formulation, compliance and production.", ur: "کام کے لیے درکار ماہرین کی نشاندہی اور ان کے کام کی ہم آہنگی۔ یہاں مثال بیوٹی مصنوعات ہیں: فارمولا، قواعد کی پابندی اور پیداوار۔" },
    argument: { en: "Practitioners know what works on a client's hair and skin. A product led by them, made by a capable producer, can earn a place on the shelf. It also has to meet the rules of the market it is sold in, before the first bottle is filled.", ur: "ماہرین جانتے ہیں کہ گاہک کے بالوں اور جلد پر کیا کام کرتا ہے۔ ان کی رہنمائی میں، کسی قابل پیداکنندہ کی بنائی مصنوعات شیلف پر جگہ بنا سکتی ہیں۔ پہلی بوتل بھرنے سے پہلے اسے متعلقہ منڈی کے قواعد پر بھی پورا اترنا ہوگا۔" },
    now: { en: "An idea under consideration. No formulation or supplier is committed.", ur: "زیرِ غور خیال۔ کوئی فارمولا یا فراہم کنندہ طے نہیں۔" },
    needs: { en: "Practitioner demand, a compliant formulation and a producer with the evidence to back it.", ur: "ماہرین کی مانگ، قواعد کے مطابق فارمولا، اور ثبوت رکھنے والا پیداکنندہ۔" },
    action: { en: "Talk to us about your product", ur: "اپنی مصنوعات پر بات کریں" },
    topic: { en: "specialist help to develop a product", ur: "مصنوعات کی تیاری کے لیے ماہرانہ مدد" },
  }),
  creative: s({
    key: "creative", image: IMAGES.studioLight, standing: "possible", intent: "requirement",
    kicker: { en: "Where the work begins", ur: "جہاں سے کام شروع ہوتا ہے" },
    title: { en: "Need a photographer, editor or crew?", ur: "فوٹوگرافر، ایڈیٹر یا ٹیم چاہیے؟" },
    line: { en: "Find qualified people for the shoot, or have the whole production managed for the finished result.", ur: "شوٹ کے لیے اہل لوگ تلاش کریں، یا مکمل نتیجے کے لیے پوری پروڈکشن کا انتظام کروائیں۔" },
    argument: { en: "Commission the outcome, not merely the crew. A shoot is judged by the images that are accepted and used. Dignitas can introduce a photographer directly, or take responsibility for the result and manage the production.", ur: "صرف عملہ نہیں، نتیجہ طلب کریں۔ شوٹ کا معیار وہ تصاویر ہیں جو منظور ہو کر استعمال ہوں۔ Dignitas فوٹوگرافر سے براہِ راست ملوا سکتا ہے، یا نتیجے کی ذمہ داری لے کر پروڈکشن خود سنبھال سکتا ہے۔" },
    now: { en: "Founder-led photography and post-production work.", ur: "بانی کی قیادت میں فوٹوگرافی اور پوسٹ پروڈکشن کا کام۔" },
    needs: { en: "A brief that defines what will be delivered and how it is accepted.", ur: "ایسا خلاصہ جو بتائے کہ کیا فراہم ہوگا اور کیسے منظور ہوگا۔" },
    action: { en: "Talk to us about your shoot", ur: "اپنے شوٹ پر بات کریں" },
    topic: { en: "photography, editing or a production crew", ur: "فوٹوگرافی، ایڈیٹنگ یا پروڈکشن ٹیم" },
  }),
};
export const POSSIBILITIES: StoryKey[] = ["salon", "instruments", "beauty", "creative"];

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
}
const s = (x: Story) => x;
export const STORIES: Record<StoryKey, Story> = {
  opening: s({
    key: "opening", image: IMAGES.salonCut, standing: "possible", intent: "opportunity",
    kicker: { en: "Commercial undertakings", ur: "تجارتی منصوبے" },
    title: { en: "Where opportunity meets capability", ur: "جہاں موقع صلاحیت سے ملتا ہے" },
    line: { en: "Market needs, productive capability and professional skill, brought together where the combination is worth more.", ur: "منڈی کی ضرورت، پیداواری صلاحیت اور پیشہ ورانہ مہارت کو وہاں یکجا کرنا جہاں ان کا ملاپ زیادہ قیمتی ہو۔" },
    argument: { en: "A salon chair holds a whole economy: the stylist's skill, the instruments in her hand, the products on the shelf, the photographs that bring the next client in. Each is made or supplied by someone. Dignitas looks for the points where one of these links is missing or weak, and asks whether building it is worth the money.", ur: "سیلون کی ایک کرسی میں پوری معیشت سمٹی ہوتی ہے: اسٹائلسٹ کی مہارت، ہاتھ کے اوزار، شیلف کی مصنوعات، اور وہ تصاویر جو اگلا گاہک لاتی ہیں۔ ہر چیز کوئی بناتا یا فراہم کرتا ہے۔ Dignitas وہ کڑیاں ڈھونڈتا ہے جو کمزور یا غائب ہوں، اور دیکھتا ہے کہ انہیں بنانا قیمت کے لائق ہے یا نہیں۔" },
    now: { en: "Founder-led work in salon marketing, photography and post-production. Sialkot's instrument makers are close at hand.", ur: "سیلون مارکیٹنگ، فوٹوگرافی اور پوسٹ پروڈکشن میں بانی کی قیادت میں کام۔ سیالکوٹ کے اوزار ساز قریب ہیں۔" },
    needs: { en: "A buyer with a real need, a producer able to meet it, and economics that justify the arrangement.", ur: "حقیقی ضرورت والا خریدار، اسے پورا کرنے کے قابل پیداکنندہ، اور ایسی معاشیات جو انتظام کو درست ثابت کرے۔" },
    action: { en: "Discuss an opportunity", ur: "موقع پر بات کریں" },
  }),
  requirement: s({
    key: "requirement", image: IMAGES.scissorsStone, standing: "possible", intent: "requirement",
    kicker: { en: "Market before factory", ur: "کارخانے سے پہلے منڈی" },
    title: { en: "A requirement without a source", ur: "ضرورت، مگر ذریعہ نہیں" },
    line: { en: "When the market wants something no one yet makes well, Dignitas can originate, develop and scale the production.", ur: "جب منڈی کو کوئی ایسی چیز چاہیے جو ابھی کوئی اچھی طرح نہیں بناتا، تو Dignitas اس کی پیداوار شروع، تیار اور وسیع کر سکتا ہے۔" },
    argument: { en: "A professional wants a cutting shear balanced for her hand, finished to a standard she can sell under her own name. The demand is clear. The source is not. The work is to specify the product, find or form the maker, prove samples, and price it so both sides earn.", ur: "ایک پیشہ ور اپنے ہاتھ کے مطابق متوازن قینچی چاہتی ہے، اس معیار پر جو وہ اپنے نام سے بیچ سکے۔ مانگ واضح ہے، ذریعہ نہیں۔ کام یہ ہے کہ مصنوعات کی تفصیل طے ہو، بنانے والا تلاش یا تیار ہو، نمونے ثابت ہوں، اور قیمت ایسی ہو کہ دونوں فریق کمائیں۔" },
    now: { en: "Requirements are taken one at a time, by quotation or paid pre-feasibility.", ur: "ضرورتیں ایک ایک کر کے لی جاتی ہیں، قیمت نامے یا معاوضہ دار ابتدائی جائزے کے ذریعے۔" },
    needs: { en: "A defined specification, a qualified maker, accepted samples and a landed cost the buyer will pay.", ur: "واضح تفصیل، اہل بنانے والا، منظور شدہ نمونے، اور ایسی کل لاگت جو خریدار ادا کرے۔" },
    action: { en: "Commission work", ur: "کام کا آرڈر دیں" },
  }),
  capability: s({
    key: "capability", image: IMAGES.bottlesDrawing, standing: "possible", intent: "capability",
    kicker: { en: "Capability before market", ur: "منڈی سے پہلے صلاحیت" },
    title: { en: "A capability without a market", ur: "صلاحیت، مگر منڈی نہیں" },
    line: { en: "When a producer can make more than it sells, Dignitas can find the demand, shape the offer and win the first buyers.", ur: "جب کوئی پیداکنندہ جتنا بیچتا ہے اس سے زیادہ بنا سکتا ہے، تو Dignitas مانگ ڈھونڈ کر، پیشکش سنوار کر، پہلے خریدار حاصل کر سکتا ہے۔" },
    argument: { en: "A workshop can blow glass, fill and finish to a fine standard, yet sells only to the buyers it already knows. The capability is real. The market is unaddressed. The work is to find who would pay more for it, and shape the product and the terms around them.", ur: "ایک ورکشاپ عمدہ معیار پر شیشہ، بھرائی اور فنشنگ کر سکتی ہے، مگر صرف پرانے خریداروں کو بیچتی ہے۔ صلاحیت حقیقی ہے، منڈی تک رسائی نہیں۔ کام یہ ہے کہ اس کے لیے زیادہ قیمت دینے والا تلاش ہو، اور مصنوعات اور شرائط ان کے مطابق ڈھلیں۔" },
    now: { en: "Producers can describe what they make, at what scale and on what terms.", ur: "پیداکنندہ بتا سکتے ہیں کہ وہ کیا، کتنا اور کن شرائط پر بناتے ہیں۔" },
    needs: { en: "Evidence of the capability, a market that values it, and terms that keep the producer's own business sound.", ur: "صلاحیت کا ثبوت، اس کی قدر کرنے والی منڈی، اور ایسی شرائط جو پیداکنندہ کا اپنا کاروبار محفوظ رکھیں۔" },
    action: { en: "Offer a capability", ur: "صلاحیت پیش کریں" },
  }),
  salon: s({
    key: "salon", image: IMAGES.salonPortrait, standing: "performed", intent: "requirement",
    kicker: { en: "Work already done", ur: "مکمل شدہ کام" },
    title: { en: "Salon growth", ur: "سیلون کی ترقی" },
    line: { en: "Client acquisition and a website, built for a salon by the founder.", ur: "بانی کی جانب سے ایک سیلون کے لیے گاہکوں کا حصول اور ویب سائٹ۔" },
    argument: { en: "The founder ran digital client acquisition for a salon and built its website. That is the work that was done. What could follow is separate and would stand on its own economics: booking and operating systems, purchasing, or a product line led by the practitioners themselves.", ur: "بانی نے ایک سیلون کے لیے ڈیجیٹل طریقے سے گاہک حاصل کیے اور اس کی ویب سائٹ بنائی۔ یہی کام ہوا۔ آگے جو ہو سکتا ہے وہ الگ ہے اور اپنی معاشیات پر کھڑا ہوگا: بکنگ اور انتظامی نظام، خریداری، یا ماہرین کی اپنی مصنوعات۔" },
    now: { en: "Performed: client acquisition and website work.", ur: "مکمل: گاہکوں کا حصول اور ویب سائٹ۔" },
    needs: { en: "For anything further: a defined business requirement and a case that it pays.", ur: "مزید کسی کام کے لیے: واضح کاروباری ضرورت اور یہ ثبوت کہ یہ فائدہ مند ہے۔" },
    action: { en: "Define a business requirement", ur: "کاروباری ضرورت بیان کریں" },
  }),
  instruments: s({
    key: "instruments", image: IMAGES.scissorSet, standing: "possible", intent: "opportunity",
    kicker: { en: "A possibility", ur: "ایک امکان" },
    title: { en: "Cosmetology instruments", ur: "کاسمیٹولوجی کے اوزار" },
    line: { en: "Shears and tools for professionals, from Sialkot's makers to salons abroad.", ur: "پیشہ وروں کے لیے قینچیاں اور اوزار، سیالکوٹ کے کاریگروں سے بیرونِ ملک سیلونوں تک۔" },
    argument: { en: "Sialkot already makes instruments for the world, mostly under other people's brands. A professional range sold under a salon's or a stylist's name changes who keeps the margin. Whether it is better than good OEM work is a question of numbers, answered case by case.", ur: "سیالکوٹ پہلے ہی دنیا کے لیے اوزار بناتا ہے، زیادہ تر دوسروں کے برانڈ پر۔ کسی سیلون یا اسٹائلسٹ کے نام سے بکنے والی پیشہ ورانہ رینج یہ بدلتی ہے کہ منافع کس کے پاس رہے۔ یہ اچھے OEM کام سے بہتر ہے یا نہیں، یہ ہر معاملے میں حساب سے طے ہوتا ہے۔" },
    now: { en: "An idea under consideration. No range, maker or buyer is committed.", ur: "زیرِ غور خیال۔ کوئی رینج، کاریگر یا خریدار طے نہیں۔" },
    needs: { en: "A named buyer, a qualified maker and margins better than the existing route.", ur: "نامزد خریدار، اہل کاریگر، اور موجودہ راستے سے بہتر منافع۔" },
    action: { en: "Propose an opportunity", ur: "موقع تجویز کریں" },
  }),
  beauty: s({
    key: "beauty", image: IMAGES.amberBottles, standing: "possible", intent: "capability",
    kicker: { en: "A possibility", ur: "ایک امکان" },
    title: { en: "Professional beauty", ur: "پیشہ ورانہ بیوٹی" },
    line: { en: "Products developed with and for practitioners.", ur: "ماہرین کے ساتھ اور ان کے لیے تیار کردہ مصنوعات۔" },
    argument: { en: "Practitioners know what works on a client's hair and skin. A product led by them, made by a capable producer, can earn a place on the shelf. It also has to meet the rules of the market it is sold in, before the first bottle is filled.", ur: "ماہرین جانتے ہیں کہ گاہک کے بالوں اور جلد پر کیا کام کرتا ہے۔ ان کی رہنمائی میں، کسی قابل پیداکنندہ کی بنائی مصنوعات شیلف پر جگہ بنا سکتی ہیں۔ پہلی بوتل بھرنے سے پہلے اسے متعلقہ منڈی کے قواعد پر بھی پورا اترنا ہوگا۔" },
    now: { en: "An idea under consideration. No formulation or supplier is committed.", ur: "زیرِ غور خیال۔ کوئی فارمولا یا فراہم کنندہ طے نہیں۔" },
    needs: { en: "Practitioner demand, a compliant formulation and a producer with the evidence to back it.", ur: "ماہرین کی مانگ، قواعد کے مطابق فارمولا، اور ثبوت رکھنے والا پیداکنندہ۔" },
    action: { en: "Offer a capability", ur: "صلاحیت پیش کریں" },
  }),
  creative: s({
    key: "creative", image: IMAGES.studioLight, standing: "possible", intent: "requirement",
    kicker: { en: "Where the work begins", ur: "جہاں سے کام شروع ہوتا ہے" },
    title: { en: "Creative production", ur: "تخلیقی پروڈکشن" },
    line: { en: "Photography, content and post-production, commissioned for the finished result.", ur: "فوٹوگرافی، مواد اور پوسٹ پروڈکشن، مکمل نتیجے کے لیے۔" },
    argument: { en: "Commission the outcome, not merely the crew. A shoot is judged by the images that are accepted and used. Dignitas can introduce a photographer directly, or take responsibility for the result and manage the production.", ur: "صرف عملہ نہیں، نتیجہ طلب کریں۔ شوٹ کا معیار وہ تصاویر ہیں جو منظور ہو کر استعمال ہوں۔ Dignitas فوٹوگرافر سے براہِ راست ملوا سکتا ہے، یا نتیجے کی ذمہ داری لے کر پروڈکشن خود سنبھال سکتا ہے۔" },
    now: { en: "Founder-led photography and post-production work.", ur: "بانی کی قیادت میں فوٹوگرافی اور پوسٹ پروڈکشن کا کام۔" },
    needs: { en: "A brief that defines what will be delivered and how it is accepted.", ur: "ایسا خلاصہ جو بتائے کہ کیا فراہم ہوگا اور کیسے منظور ہوگا۔" },
    action: { en: "Commission work", ur: "کام کا آرڈر دیں" },
  }),
};
export const POSSIBILITIES: StoryKey[] = ["salon", "instruments", "beauty", "creative"];

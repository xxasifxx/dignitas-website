import type React from "react";
import { TalkLink } from "./Direct";
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Aperture, ArrowRight, BarChart3, Building2, Camera, Clapperboard, Cloud, Plane, Globe2, HardHat, Handshake,
  Layers, LayoutGrid, MapPin, Mountain, Plus, Equal, Sliders, Trophy, Users, Wand2, X, Film, Calendar,
  FileText, Database, CheckCircle2, Package, Store, Gem, MonitorPlay, Factory,
} from "lucide-react";
import { useLocale, type Text } from "./locale";
import { IMAGES } from "./assets";
import { LAYERS } from "./photoLayers";
import "./capability.css";

type Key = keyof typeof IMAGES;
type Item = { icon?: typeof Camera; h: Text; p: Text };
type Label = Item & { k: Key };
interface Config {
  id: string;
  nav: Text[];
  title: { en: string[]; ur: string[] };
  dek: Text;
  kicker: Text;
  layers: Key[];
  labels: Label[];
  labelSide: "right" | "above";
  bottom: Item[];
  cta: Text;
  intent: string;
  extra?: (t: (x: Text) => string) => React.ReactNode;
}

const L = (en: string, ur: string): Text => ({ en, ur });

const ph12Rows: { h: Text; v: Text[] }[] = [
  { h: L("Capital tied up", "رکا ہوا سرمایہ"), v: [L("Full", "مکمل"), L("None", "کوئی نہیں"), L("Full, recovered across work", "مکمل، مختلف کام سے واپس")] },
  { h: L("Availability", "دستیابی"), v: [L("Always on hand", "ہمیشہ موجود"), L("When booked", "بکنگ پر"), L("Scheduled", "طے شدہ")] },
  { h: L("Utilisation", "استعمال"), v: [L("Own work only", "صرف اپنا کام"), L("Per job", "ہر کام پر"), L("Across commissions", "مختلف کاموں میں")] },
  { h: L("Who earns from idle time", "فارغ وقت سے آمدن"), v: [L("No one", "کوئی نہیں"), L("The rental house", "کرایہ دار ادارہ"), L("The owner", "مالک")] },
];
const ph12Cols = [L("Own & operate", "خود مالک و استعمال"), L("Rent / access", "کرایہ / رسائی"), L("Commissioned", "مشترکہ کمیشن")];

const ph13Ladder: Item[] = [
  { icon: Camera, h: L("Junior", "جونیئر"), p: L("Developing competence under supervision.", "نگرانی میں مہارت کی تیاری۔") },
  { icon: Layers, h: L("Associate", "ایسوسی ایٹ"), p: L("Dependable independent execution within a defined scope.", "طے شدہ دائرے میں قابلِ اعتماد خود مختار کام۔") },
  { icon: Sliders, h: L("Senior", "سینئر"), p: L("Advanced technical and creative judgment.", "اعلیٰ تکنیکی اور تخلیقی فیصلہ۔") },
  { icon: Clapperboard, h: L("Lead", "لیڈ"), p: L("Responsibility for directing work and accepting outcomes.", "کام کی رہنمائی اور نتائج کی ذمہ داری۔") },
  { icon: Trophy, h: L("Master", "ماسٹر"), p: L("Organisational mastery, conferred by qualified Leads upon qualified Leads.", "ادارہ جاتی مہارت، جو اہل لیڈز اہل لیڈز کو دیتے ہیں۔") },
];

const ph14Steps: Item[] = [
  { icon: FileText, h: L("Scope & specification", "دائرہ اور تفصیل"), p: L("", "") },
  { icon: Database, h: L("Ingest & secure storage", "وصولی اور محفوظ ذخیرہ"), p: L("", "") },
  { icon: Film, h: L("Edit & assembly", "ایڈٹ اور ترتیب"), p: L("", "") },
  { icon: Aperture, h: L("Colour & finishing", "رنگ اور تکمیل"), p: L("", "") },
  { icon: CheckCircle2, h: L("Quality assurance", "معیار کی جانچ"), p: L("", "") },
  { icon: Package, h: L("Final delivery", "حتمی فراہمی"), p: L("", "") },
];
const ph14Services: Item[] = [
  { icon: MonitorPlay, h: L("Editorial & assembly", "ایڈیٹنگ اور ترتیب"), p: L("Storytelling, multi-camera editing and deliverables for any platform.", "کہانی، کئی کیمروں کی ایڈیٹنگ اور ہر پلیٹ فارم کے لیے فائلیں۔") },
  { icon: Sliders, h: L("Colour & look", "رنگ اور انداز"), p: L("Colour grading for a consistent visual identity.", "یکساں بصری شناخت کے لیے کلر گریڈنگ۔") },
  { icon: Layers, h: L("Retouch & finishing", "ریٹچ اور تکمیل"), p: L("Portrait retouching, clean-up and finished stills.", "پورٹریٹ ریٹچنگ، صفائی اور مکمل تصاویر۔") },
  { icon: Wand2, h: L("VFX & enhancement", "وی ایف ایکس اور بہتری"), p: L("Titles, set extension, object removal and visual enhancement.", "عنوانات، منظر کی توسیع، اشیا ہٹانا اور بصری بہتری۔") },
  { icon: Cloud, h: L("Secure workflow", "محفوظ طریقۂ کار"), p: L("Structured file handling, version control and confidential delivery.", "منظم فائلیں، ورژن کنٹرول اور رازدارانہ فراہمی۔") },
];

export const PHOTO_CONFIGS: Record<string, Config> = {
  "photo-bridal": {
    id: "ph10", nav: [L("Photography", "فوٹوگرافی"), L("Film", "فلم"), L("Production", "پروڈکشن"), L("Post", "پوسٹ")],
    title: { en: ["Buy the", "image you", "imagine."], ur: ["وہ تصویر", "حاصل کریں جو", "آپ سوچتے ہیں۔"] },
    dek: L("An occasion can be captured in many ways. You define the outcome. We assemble the creative team, production and post-production to deliver it.",
      "کسی موقع کو کئی طرح محفوظ کیا جا سکتا ہے۔ نتیجہ آپ طے کرتے ہیں۔ ہم اسے پورا کرنے کے لیے تخلیقی ٹیم، پروڈکشن اور پوسٹ پروڈکشن جمع کرتے ہیں۔"),
    kicker: L("You buy the outcome, not the crew.", "آپ نتیجہ خریدتے ہیں، عملہ نہیں۔"),
    layers: ["ph10_bridalHero", "ph10_documentary", "ph10_cinematic", "ph10_familyCoverage", "ph10_creativeDetail"],
    labelSide: "right",
    labels: [
      { k: "ph10_documentary", h: L("Documentary", "دستاویزی"), p: L("The genuine moments.", "حقیقی لمحات۔") },
      { k: "ph10_cinematic", h: L("Cinematic", "سنیمائی"), p: L("A directed film experience.", "ہدایت شدہ فلمی تجربہ۔") },
      { k: "ph10_familyCoverage", h: L("Family coverage", "خاندانی کوریج"), p: L("The people who matter.", "اہم لوگ۔") },
      { k: "ph10_creativeDetail", h: L("Creative detail", "تخلیقی تفصیل"), p: L("The beauty in the details.", "تفصیل کی خوبصورتی۔") },
    ],
    bottom: [
      { icon: Aperture, h: L("Define your vision", "اپنا تصور طے کریں"), p: L("", "") },
      { icon: Layers, h: L("Assemble the right team", "درست ٹیم جمع کریں"), p: L("", "") },
      { icon: Calendar, h: L("Produce with precision", "درستی سے تیار کریں"), p: L("", "") },
      { icon: Film, h: L("Finish to a studio standard", "اسٹوڈیو معیار پر تکمیل"), p: L("", "") },
    ],
    cta: L("Commission your production", "اپنی پروڈکشن کا آرڈر دیں"), intent: "requirement",
  },
  "photo-camera": {
    id: "ph11", nav: [L("Studios", "اسٹوڈیوز"), L("Resources", "وسائل"), L("Productions", "پروڈکشنز"), L("Collaborations", "اشتراک")],
    title: { en: ["Take on the", "commission you", "couldn't take on", "alone."], ur: ["وہ کام لیں", "جو آپ اکیلے", "نہیں لے", "سکتے تھے۔"] },
    dek: L("Accept larger, more ambitious work without permanently carrying the full cost of people, equipment and production infrastructure.",
      "لوگوں، آلات اور پروڈکشن ڈھانچے کا پورا مستقل خرچ اٹھائے بغیر بڑا اور زیادہ پُرعزم کام قبول کریں۔"),
    kicker: L("Keep your studio, your client and your creative authority.", "اپنا اسٹوڈیو، اپنا گاہک اور اپنا تخلیقی اختیار برقرار رکھیں۔"),
    layers: ["ph11_cameraAndProductionScene", "ph11_specialistPhotography", "ph11_cinematography", "ph11_aerialSpecialist", "ph11_lightingGrip", "ph11_postProduction"],
    labelSide: "right",
    labels: [
      { k: "ph11_specialistPhotography", h: L("Photography", "فوٹوگرافی"), p: L("Specialist photographers and portrait teams.", "ماہر فوٹوگرافر اور پورٹریٹ ٹیمیں۔") },
      { k: "ph11_cinematography", h: L("Cinematography", "سنیماٹوگرافی"), p: L("Cinematic coverage and multi-camera production.", "سنیمائی کوریج اور کئی کیمروں کی پروڈکشن۔") },
      { k: "ph11_aerialSpecialist", h: L("Aerial & specialist", "فضائی اور خصوصی"), p: L("Drone, gimbal and specialised capture.", "ڈرون، گمبل اور خصوصی عکس بندی۔") },
      { k: "ph11_lightingGrip", h: L("Lighting & grip", "روشنی اور گرِپ"), p: L("Lighting, rigging and stage support.", "روشنی، رِگنگ اور اسٹیج معاونت۔") },
      { k: "ph11_postProduction", h: L("Post-production", "پوسٹ پروڈکشن"), p: L("Editing, colour, sound and final delivery.", "ایڈیٹنگ، رنگ، آواز اور حتمی فراہمی۔") },
    ],
    bottom: [
      { icon: Store, h: L("Your studio", "آپ کا اسٹوڈیو"), p: L("Your brand, your clients, your creative direction.", "آپ کا برانڈ، آپ کے گاہک، آپ کی تخلیقی سمت۔") },
      { icon: Layers, h: L("Additional resources", "اضافی وسائل"), p: L("People, equipment and specialist support for this commission only.", "صرف اس کام کے لیے لوگ، آلات اور ماہر معاونت۔") },
      { icon: Film, h: L("A larger commission", "بڑا کام"), p: L("Greater creative scope and a larger engagement.", "زیادہ تخلیقی دائرہ اور بڑی ذمہ داری۔") },
    ],
    cta: L("Develop your production capacity", "اپنی پروڈکشن صلاحیت بڑھائیں"), intent: "capability",
    extra: (t) => (
      <div className="ph-chip">
        <h3>{t(L("Expandable production capacity", "قابلِ توسیع پروڈکشن صلاحیت"))}</h3>
        <ul>
          {[[Users, L("People", "لوگ"), L("on demand", "ضرورت پر")], [Camera, L("Equipment", "آلات"), L("when needed", "جب درکار ہوں")], [MapPin, L("Locations", "مقامات"), L("with access", "رسائی کے ساتھ")], [MonitorPlay, L("Post-production", "پوسٹ پروڈکشن"), L("integrated", "مربوط")]].map(([I, h, p]) => {
            const Icon = I as typeof Camera;
            return <li key={(h as Text).en}><Icon aria-hidden="true" /><b>{t(h as Text)}</b><span>{t(p as Text)}</span></li>;
          })}
        </ul>
      </div>
    ),
  },
  "photo-drone": {
    id: "ph12", nav: [L("Aerial & drone", "فضائی اور ڈرون"), L("Multi-industry", "کثیر صنعتی"), L("Asset utilisation", "اثاثے کا استعمال")],
    title: { en: ["Own less.", "Undertake", "more."], ur: ["کم کے مالک،", "زیادہ کام", "کریں۔"] },
    dek: L("Specialised equipment can become a productive asset: for your own commissions, for other creative teams and across several industries.",
      "خصوصی آلات ایک پیداواری اثاثہ بن سکتے ہیں: اپنے کام، دوسری تخلیقی ٹیموں اور کئی صنعتوں کے لیے۔"),
    kicker: L("Higher utilisation. More commissions.", "زیادہ استعمال۔ زیادہ کام۔"),
    layers: ["ph12_droneAndWeddingVenue", "ph12_industrialFacility", "ph12_realEstate", "ph12_sportingEvent", "ph12_destination", "ph12_weddingEvent"],
    labelSide: "right",
    labels: [
      { k: "ph12_industrialFacility", icon: Factory, h: L("Industrial", "صنعتی"), p: L("Facilities, operations and progress capture.", "تنصیبات، کارروائیاں اور پیش رفت کی عکس بندی۔") },
      { k: "ph12_realEstate", icon: Building2, h: L("Real estate", "جائیداد"), p: L("Developments, projects and sales.", "ترقیاتی منصوبے اور فروخت۔") },
      { k: "ph12_sportingEvent", icon: Trophy, h: L("Sports & events", "کھیل اور تقریبات"), p: L("Tournaments, festivals and live coverage.", "ٹورنامنٹ، میلے اور براہِ راست کوریج۔") },
      { k: "ph12_destination", icon: Mountain, h: L("Destination", "سیاحتی مقام"), p: L("Tourism, hospitality and brand campaigns.", "سیاحت، مہمان نوازی اور برانڈ مہمات۔") },
      { k: "ph12_weddingEvent", icon: Gem, h: L("Weddings & social", "شادیاں اور تقریبات"), p: L("Baraat, walima and large-scale celebrations.", "بارات، ولیمہ اور بڑی تقریبات۔") },
    ],
    bottom: [
      { icon: Plane, h: L("Equipment owners", "آلات کے مالک"), p: L("Put existing assets to work between your own jobs.", "اپنے کاموں کے درمیان موجود اثاثوں کو استعمال میں لائیں۔") },
      { icon: Aperture, h: L("Production companies", "پروڈکشن کمپنیاں"), p: L("Accept larger commissions without heavy investment.", "بھاری سرمایہ کاری کے بغیر بڑے کام لیں۔") },
      { icon: HardHat, h: L("Specialist operators", "ماہر آپریٹر"), p: L("Build a multi-industry practice.", "کثیر صنعتی پیشہ ورانہ کام بنائیں۔") },
    ],
    cta: L("Put your capabilities to work", "اپنی صلاحیتیں کام میں لائیں"), intent: "capability",
    extra: (t) => (
      <div className="ph-cmp">
        <table>
          <caption>{t(L("Asset utilisation: a practical comparison", "اثاثے کا استعمال: عملی تقابل"))}</caption>
          <thead><tr><td />{ph12Cols.map((c, i) => <th key={c.en} scope="col" className={i === 2 ? "is-hi" : ""}>{t(c)}</th>)}</tr></thead>
          <tbody>{ph12Rows.map((r) => <tr key={r.h.en}><th scope="row">{t(r.h)}</th>{r.v.map((v, i) => <td key={i} className={i === 2 ? "is-hi" : ""} data-col={t(ph12Cols[i])}>{t(v)}</td>)}</tr>)}</tbody>
        </table>
      </div>
    ),
  },
  "photo-lighting": {
    id: "ph13", nav: [L("Photography", "فوٹوگرافی"), L("Lighting", "روشنی"), L("Professional practice", "پیشہ ورانہ عمل"), L("Standards", "معیارات")],
    title: { en: ["Craftsmanship", "deserves a", "profession."], ur: ["ہنر مندی", "ایک پیشے کی", "حق دار ہے۔"] },
    dek: L("Great photography is more than equipment and technique. It is judgment, direction and the ability to shape how a moment is remembered.",
      "اچھی فوٹوگرافی آلات اور تکنیک سے بڑھ کر ہے۔ یہ فیصلہ، رہنمائی اور یہ صلاحیت ہے کہ کوئی لمحہ کیسے یاد رکھا جائے۔"),
    kicker: L("A clearer professional path for creative people.", "تخلیقی لوگوں کے لیے واضح پیشہ ورانہ راستہ۔"),
    layers: ["ph13_bridalHero", "ph13_softRomantic", "ph13_sculptural", "ph13_cinematic", "ph13_lightingOperator", "ph13_lightingStudyDark", "ph13_lightingStudyMid", "ph13_lightingStudyBright"],
    labelSide: "right",
    labels: [
      { k: "ph13_softRomantic", h: L("Soft & romantic", "نرم اور رومانوی"), p: L("Flattering, luminous and intimate.", "دلکش، روشن اور قریبی۔") },
      { k: "ph13_sculptural", h: L("Sculptural", "مجسمہ نما"), p: L("Depth, texture and character.", "گہرائی، بناوٹ اور کردار۔") },
      { k: "ph13_cinematic", h: L("Cinematic", "سنیمائی"), p: L("Dramatic, expressive and memorable.", "ڈرامائی، تاثراتی اور یادگار۔") },
    ],
    bottom: [
      { icon: Users, h: L("Recognition", "پہچان"), p: L("Value expertise at every level.", "ہر سطح پر مہارت کی قدر۔") },
      { icon: BarChart3, h: L("Opportunity", "موقع"), p: L("Access to varied commissions and greater responsibility.", "مختلف کاموں اور بڑی ذمہ داری تک رسائی۔") },
      { icon: Handshake, h: L("Collaboration", "اشتراک"), p: L("Work with studios, brands and other teams.", "اسٹوڈیوز، برانڈز اور دوسری ٹیموں کے ساتھ کام۔") },
      { icon: LayoutGrid, h: L("Standards", "معیارات"), p: L("A common framework for quality and trust.", "معیار اور اعتماد کا مشترکہ ڈھانچہ۔") },
    ],
    cta: L("Register professional interest", "پیشہ ورانہ دلچسپی درج کریں"), intent: "professional",
    extra: (t) => (
      <>
        <div className="ph-craft">
          <h3>{t(L("The craft behind the look", "انداز کے پیچھے ہنر"))}</h3>
          <dl>
            <div><dt>{t(L("Key light", "مرکزی روشنی"))}</dt><dd>{t(L("shape and focus", "شکل اور توجہ"))}</dd></div>
            <div><dt>{t(L("Fill light", "معاون روشنی"))}</dt><dd>{t(L("controls contrast", "تضاد پر قابو"))}</dd></div>
            <div><dt>{t(L("Rim light", "کنارے کی روشنی"))}</dt><dd>{t(L("separation and depth", "علیحدگی اور گہرائی"))}</dd></div>
          </dl>
          <p className="ph-craft-k">{t(L("Lighting decisions change the story.", "روشنی کے فیصلے کہانی بدل دیتے ہیں۔"))}</p>
        </div>
        <div className="ph-ladder">
          <h3>{t(L("A professional path for creative expertise", "تخلیقی مہارت کا پیشہ ورانہ راستہ"))}</h3>
          <ol>{ph13Ladder.map(({ icon: Icon, h, p }) => <li key={h.en}>{Icon && <Icon aria-hidden="true" />}<div><b>{t(h)}</b><span>{t(p)}</span></div></li>)}</ol>
          <p className="ph-note">{t(L("Proposed professional standards. No credentials are currently conferred by Dignitas.", "مجوزہ پیشہ ورانہ معیارات۔ Dignitas فی الحال کوئی سند جاری نہیں کرتا۔"))}</p>
        </div>
      </>
    ),
  },
  "photo-workstation": {
    id: "ph14", nav: [L("Post-production", "پوسٹ پروڈکشن"), L("Editing", "ایڈیٹنگ"), L("Colour", "رنگ"), L("VFX", "وی ایف ایکس"), L("Delivery", "فراہمی")],
    title: { en: ["The world is", "your production", "floor."], ur: ["دنیا آپ کی", "پروڈکشن", "گاہ ہے۔"] },
    dek: L("Capture anywhere. Create, enhance and deliver with a skilled post-production team in Pakistan, working for studios, brands and production companies elsewhere.",
      "کہیں بھی عکس بندی کریں۔ پاکستان میں ماہر پوسٹ پروڈکشن ٹیم کے ساتھ تخلیق، بہتری اور فراہمی کریں، جو دوسرے ملکوں کے اسٹوڈیوز، برانڈز اور پروڈکشن کمپنیوں کے لیے کام کرے۔"),
    kicker: L("A post-production partner that can scale with the work.", "پوسٹ پروڈکشن شراکت دار جو کام کے ساتھ بڑھ سکے۔"),
    layers: ["ph14_captureAndBridalHero", "ph14_editingWorkstation", "ph14_cameraOriginal", "ph14_selectAndCut", "ph14_retouch", "ph14_colourGrade", "ph14_finalDelivery"],
    labelSide: "above",
    labels: [
      { k: "ph14_cameraOriginal", h: L("Camera original", "اصل فوٹیج"), p: L("Raw / log", "را / لاگ") },
      { k: "ph14_selectAndCut", h: L("Select & cut", "انتخاب اور کٹ"), p: L("Best takes", "بہترین شاٹس") },
      { k: "ph14_retouch", h: L("Retouch", "ریٹچ"), p: L("Portrait & detail", "پورٹریٹ اور تفصیل") },
      { k: "ph14_colourGrade", h: L("Colour grade", "کلر گریڈ"), p: L("Cinematic look", "سنیمائی انداز") },
      { k: "ph14_finalDelivery", h: L("Final delivery", "حتمی فراہمی"), p: L("Film + photo collection", "فلم اور تصاویر") },
    ],
    bottom: [
      { icon: Globe2, h: L("For international studios", "بین الاقوامی اسٹوڈیوز کے لیے"), p: L("Extend capacity and meet deadlines at your quality standard.", "اپنے معیار پر صلاحیت بڑھائیں اور وقت پر کام مکمل کریں۔") },
      { icon: Users, h: L("For Pakistani creative talent", "پاکستانی تخلیقی ہنر کے لیے"), p: L("Work on international productions and build specialised expertise from here.", "یہیں سے بین الاقوامی پروڈکشنز پر کام اور خصوصی مہارت۔") },
      { icon: BarChart3, h: L("For growing brands", "بڑھتے برانڈز کے لیے"), p: L("Post-production through a flexible operating model.", "لچکدار طریقے سے پوسٹ پروڈکشن۔") },
    ],
    cta: L("Extend your studio beyond borders", "اپنے اسٹوڈیو کو سرحدوں سے آگے بڑھائیں"), intent: "requirement",
    extra: (t) => (
      <>
        <ul className="ph-services">{ph14Services.map(({ icon: Icon, h, p }) => <li key={h.en}>{Icon && <Icon aria-hidden="true" />}<div><b>{t(h)}</b><span>{t(p)}</span></div></li>)}</ul>
        <div className="ph-flow">
          <h3>{t(L("A structured post-production workflow", "منظم پوسٹ پروڈکشن طریقۂ کار"))}</h3>
          <ol>{ph14Steps.map(({ icon: Icon, h }) => <li key={h.en}>{Icon && <Icon aria-hidden="true" />}<span>{t(h)}</span></li>)}</ol>
        </div>
      </>
    ),
  },
};

export default function PhotoModal({ photo, onClose }: { photo: string; onClose: () => void }) {
  const { t, locale } = useLocale();
  const c = PHOTO_CONFIGS[photo];
  const box = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    closeBtn.current?.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); onClose(); }
    if (e.key === "Tab" && box.current) {
      const f = box.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };
  if (!c) return null;
  const pos = (k: Key): React.CSSProperties => { const [x, y, w] = LAYERS[k]; return { left: `${x}%`, top: `${y}%`, width: `${w}%` }; };
  const labelPos = (k: Key): React.CSSProperties => {
    const [x, y, w] = LAYERS[k];
    return c.labelSide === "right" ? { left: `${x + w + 0.6}%`, top: `${y + 1.2}%` } : { left: `${x}%`, top: `${y - 6.2}%`, width: `${w}%` };
  };
  const tid = `${c.id}-title`;
  return (
    <div ref={box} className={`cap ph ${c.id}`} role="dialog" aria-modal="true" aria-labelledby={tid} onKeyDown={onKey}>
      <div className="ph-stage">
        {c.layers.map((k, i) => (
          <img key={k} className={`ph-layer ${i === 0 ? "is-hero" : "is-inset"}`} style={pos(k)} src={IMAGES[k].src}
            alt={i === 0 ? IMAGES[k].subject : ""} aria-hidden={i === 0 ? undefined : true} />
        ))}
        <div className="ph-top">
          <p className="ph-crumb"><span className="ph-brand">Dignitas</span><span>{t(L("Creative production", "تخلیقی پروڈکشن"))}</span></p>
          <ul className="ph-nav" aria-hidden="true">{c.nav.map((n) => <li key={n.en}>{t(n)}</li>)}</ul>
          <button ref={closeBtn} type="button" className="ph-close" onClick={onClose} aria-label={t(L("Close", "بند کریں"))}><X aria-hidden="true" /></button>
        </div>
        <div className="ph-intro">
          <h2 id={tid}>{c.title[locale === "ur" ? "ur" : "en"].map((l) => <span key={l}>{l}</span>)}</h2>
          <p className="ph-dek">{t(c.dek)}</p>
          <p className="ph-kicker">{t(c.kicker)}</p>
        </div>
        <ul className={`ph-labels is-${c.labelSide}`}>
          {c.labels.map(({ k, icon: Icon, h, p }) => (
            <li key={k} style={labelPos(k)}>
              <img className="ph-label-img" src={IMAGES[k].src} alt={IMAGES[k].subject} loading="lazy" />
              <div>{Icon && <Icon aria-hidden="true" />}<h3>{t(h)}</h3>{p.en && <p>{t(p)}</p>}</div>
            </li>
          ))}
        </ul>
        {c.extra?.(t)}
        <div className="ph-foot">
          <ul className="ph-bottom">
            {c.bottom.map(({ icon: Icon, h, p }, i) => (
              <li key={h.en}>
                {c.id === "ph11" && i > 0 && (i === 1 ? <Plus className="ph-op" aria-hidden="true" /> : <Equal className="ph-op" aria-hidden="true" />)}
                {Icon && <Icon aria-hidden="true" />}<div><b>{t(h)}</b>{p.en && <span>{t(p)}</span>}</div>
              </li>
            ))}
          </ul>
          <TalkLink className="ph-cta" intent={c.intent} topic={{ en: "photography or production work", ur: "فوٹوگرافی یا پروڈکشن کے کام" }}>{t(c.cta)} <ArrowRight aria-hidden="true" className="flip-rtl" /></TalkLink>
        </div>
      </div>
    </div>
  );
}

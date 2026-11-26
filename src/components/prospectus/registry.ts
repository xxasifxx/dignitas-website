import type { ComponentType } from "react";
import type { Rail } from "./LiveRails";
import { ChapterTradition, ChapterLeadership, ChapterInstitution, ChapterCustomer } from "./Chapters";
import { ChapterBeyondExport } from "./chapters/WhySialkot";
import { ChapterPhotography, ChapterPhotographers, ChapterTechAsset } from "./chapters/Exists";
import { ChapterDiscovery, ChapterDevelopment, ChapterMerit, ChapterCapital, ChapterShared } from "./chapters/Decides";
import { ChapterAllocation } from "./chapters/Allocation";
import { ChapterStandard, ChapterLeaders, ChapterFounding, ChapterProgramme, ChapterProsperity } from "./chapters/Join";
import dryport from "@/assets/prosp-dryport.jpg";
import cad from "@/assets/prosp-cad.jpg";
import events from "@/assets/prosp-events.jpg";
import salon from "@/assets/prosp-salon.jpg";
import port from "@/assets/prosp-port.jpg";
import camera from "@/assets/prosp-camera.jpg";
import bag from "@/assets/prosp-nfc-bag.jpg";
import sketch from "@/assets/belt-1-sketch.jpg";
import production from "@/assets/belt-4-production.jpg";
import research from "@/assets/prosp-research.jpg";
import machinist from "@/assets/prosp-machinist.jpg";
import boardroom from "@/assets/prosp-boardroom.jpg";
import stitching from "@/assets/prosp-stitching.jpg";
import software from "@/assets/prosp-software.jpg";
import retail from "@/assets/prosp-retail.jpg";
import finished from "@/assets/belt-5-finished.jpg";
import materials from "@/assets/belt-2-materials.jpg";

/** The four questions the prospectus answers, in reading order. */
export const SECTIONS = [
  { id: "why-sialkot", label: "Why Sialkot", handoff: "So who builds the fourth institution, and how?" },
  { id: "exists", label: "What exists today", handoff: "Here is how new work is decided." },
  { id: "decides", label: "How it decides", handoff: "Who runs this, and who can join." },
  { id: "join", label: "What you would join", handoff: "" },
] as const;
export type SectionId = (typeof SECTIONS)[number]["id"];

/** One entry per chapter, in story order. Routes, index and navigation follow this list. */
export type ProspectusChapter = {
  slug: string;
  n: string;
  title: string;
  summary: string;
  img: string;
  section: SectionId;
  /** What the chapter does not claim, in plain words. */
  notClaimed: string;
  /** Live dignitas.pk systems this chapter points to. */
  live?: Rail[];
  Component: ComponentType;
};

export const CHAPTERS: ProspectusChapter[] = [
  { section: "why-sialkot", slug: "sialkot", n: "02", title: "Sialkot: a tradition of enterprise", summary: "The city built its own port, airport and airline.", img: dryport, notClaimed: "No endorsement from these institutions.", Component: ChapterTradition },
  { section: "why-sialkot", slug: "technology", n: "03", title: "From industrial strength to technological leadership", summary: "Drag from manufacturing to technology.", img: cad, notClaimed: "A proposed ambition, not current output.", Component: ChapterLeadership },
  { section: "why-sialkot", slug: "beyond-export", n: "12", title: "Beyond the export economy", summary: "Climb from making for others to owning.", img: port, notClaimed: "No existing relationships or market outcomes.", Component: ChapterBeyondExport },

  { section: "exists", slug: "institution", live: ["events","passport"], n: "04", title: "The making of a commercial institution", summary: "Six lines of work becoming one enterprise.", img: events, notClaimed: "The building shown is not existing premises.", Component: ChapterInstitution },
  { section: "exists", slug: "impressions-salon", live: ["passport"], n: "05", title: "A customer beyond a single discipline", summary: "One salon client, and the products it led to.", img: salon, notClaimed: "Ad measures are not verified sales.", Component: ChapterCustomer },
  { section: "exists", slug: "photography", live: ["events"], n: "08", title: "An education in photography", summary: "Pick a job and watch the crew assemble.", img: camera, notClaimed: "An operating model, not a booking guarantee.", Component: ChapterPhotography },
  { section: "exists", slug: "photographers", live: ["events"], n: "08·b", title: "For photographers and filmmakers", summary: "Fill the quiet months of your year.", img: stitching, notClaimed: "Work depends on bookings and qualification.", Component: ChapterPhotographers },
  { section: "exists", slug: "technology-asset", live: ["passport"], n: "10", title: "Technology as a productive asset", summary: "Tap the tag. Open the passport.", img: bag, notClaimed: "No deployed industrial system or certification.", Component: ChapterTechAsset },

  { section: "decides", slug: "discovery", n: "06", title: "The art of commercial discovery", summary: "Test the belt. Stop is allowed.", img: sketch, notClaimed: "Neither example is an awarded contract.", Component: ChapterDiscovery },
  { section: "decides", slug: "product-development", live: ["passport"], n: "07", title: "From an idea to a manufactured product", summary: "Drag the belt from sketch to box.", img: finished, notClaimed: "Certification and demand still to be validated.", Component: ChapterDevelopment },
  { section: "decides", slug: "merit", live: ["clearing"], n: "13", title: "Business on merit", summary: "Score blind. Then see who owns whom.", img: production, notClaimed: "Terms vary by engagement.", Component: ChapterMerit },
  { section: "decides", slug: "capital", live: ["clearing"], n: "14", title: "The architecture of commercial investment", summary: "Match each need to the right money.", img: research, notClaimed: "No funding commitments or returns.", Component: ChapterCapital },
  { section: "decides", slug: "shared-capabilities", n: "09", title: "The economics of shared capabilities", summary: "Two busy seasons, one lab.", img: materials, notClaimed: "No realized savings.", Component: ChapterShared },
  { section: "decides", slug: "allocation", live: ["clearing"], n: "—", title: "The allocation terminal", summary: "Your position on the shared ledger.", img: research, notClaimed: "Illustrative amounts. No live ledger yet.", Component: ChapterAllocation },

  { section: "join", slug: "professional-standard", n: "11", title: "A new standard of professional excellence", summary: "Climb Junior to Master in any trade.", img: machinist, notClaimed: "No external accreditation.", Component: ChapterStandard },
  { section: "join", slug: "leadership", n: "15", title: "Experienced leadership, expanded possibilities", summary: "Build alone, or within.", img: software, notClaimed: "No appointments implied.", Component: ChapterLeaders },
  { section: "join", slug: "founding", live: ["clearing"], n: "16", title: "The founding proposition", summary: "Who gives what, and who oversees whom.", img: boardroom, notClaimed: "No offer of shares or investment solicitation.", Component: ChapterFounding },
  { section: "join", slug: "programme", n: "17", title: "The commercial programme", summary: "Pick your area. See what to prepare.", img: retail, notClaimed: "Advance notice, not an invitation to bid.", Component: ChapterProgramme },
  { section: "join", slug: "prosperity", live: ["passport","events","clearing"], n: "18", title: "What prosperity makes possible", summary: "Where would you sit?", img: port, notClaimed: "Not a guarantee of results.", Component: ChapterProsperity },
];

/** Each chapter's own live page on dignitas.pk, where the idea operates today. */
export const CHAPTER_PAGES: Record<string, { to: string; label: string }> = {
  sialkot: { to: "/pakistan", label: "Dignitas in Pakistan" },
  technology: { to: "/manufacturers", label: "For manufacturers" },
  "beyond-export": { to: "/export", label: "Export services" },
  institution: { to: "/network", label: "The Dignitas network" },
  "impressions-salon": { to: "/get-customers", label: "Get customers" },
  photography: { to: "/services", label: "Production services" },
  photographers: { to: "/provide", label: "Work with Dignitas as a specialist" },
  "technology-asset": { to: "/store", label: "Product passport registry" },
  discovery: { to: "/find", label: "Find what you need" },
  "product-development": { to: "/custom", label: "Request a made-to-order product" },
  merit: { to: "/how-it-works/trust-standard", label: "The trust standard" },
  capital: { to: "/how-it-works/commitment-and-recourse", label: "Commitment and recourse" },
  "shared-capabilities": { to: "/how-it-works/shared-infrastructure", label: "Shared infrastructure" },
  "professional-standard": { to: "/operate", label: "Operate with Dignitas" },
  leadership: { to: "/how-it-works/network-governance", label: "Network governance" },
  founding: { to: "/founding", label: "Founding Dignitas, 2026" },
  programme: { to: "/build-with-dignitas", label: "Build with Dignitas" },
  allocation: { to: "/how-it-works/commitment-and-recourse", label: "How payments are held and released" },
  prosperity: { to: "/ventures", label: "Dignitas ventures" },
};

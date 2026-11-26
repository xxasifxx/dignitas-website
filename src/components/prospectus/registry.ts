import type { ComponentType } from "react";
import { ChapterTradition, ChapterLeadership, ChapterInstitution, ChapterCustomer } from "./Chapters";
import dryport from "@/assets/prosp-dryport.jpg";
import cad from "@/assets/prosp-cad.jpg";
import events from "@/assets/prosp-events.jpg";
import salon from "@/assets/prosp-salon.jpg";

/** One entry per prospectus chapter. Add new chapters here; routes, index and nav follow. */
export type ProspectusChapter = {
  slug: string;
  n: string;
  title: string;
  /** Label used in the chapter bar. */
  short: string;
  summary: string;
  img: string;
  Component: ComponentType;
};

export const CHAPTERS: ProspectusChapter[] = [
  { slug: "sialkot", short: "Sialkot", n: "02", title: "Sialkot: a tradition of enterprise", summary: "How the city built its own port, airport and airline.", img: dryport, Component: ChapterTradition },
  { slug: "technology", short: "Technology", n: "03", title: "From industrial strength to technological leadership", summary: "What Sialkot adds on top of manufacturing.", img: cad, Component: ChapterLeadership },
  { slug: "institution", short: "Institution", n: "04", title: "The making of a commercial institution", summary: "Six lines of work that became one enterprise.", img: events, Component: ChapterInstitution },
  { slug: "impressions-salon", short: "Impressions Salon", n: "05", title: "A customer beyond a single discipline", summary: "One salon client, and the products it led to.", img: salon, Component: ChapterCustomer },
];

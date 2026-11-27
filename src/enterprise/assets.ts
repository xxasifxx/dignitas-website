import hands from "@/assets/craftsman-hands.jpg";
import boardroom from "@/assets/prosp-boardroom.jpg";
import dryport from "@/assets/prosp-dryport.jpg";
import port from "@/assets/prosp-port.jpg";
import camera from "@/assets/prosp-camera.jpg";
import knit from "@/assets/belt-2-materials.jpg";
import shears from "@/assets/prosp-shears.jpg";
import software from "@/assets/prosp-software.jpg";
import belt1 from "@/assets/belt-1-sketch.jpg";
import belt2 from "@/assets/belt-2-materials.jpg";
import belt3 from "@/assets/belt-3-prototype.jpg";
import belt4 from "@/assets/belt-4-production.jpg";
import belt5 from "@/assets/belt-5-finished.jpg";
import machinist from "@/assets/prosp-machinist.jpg";
import studio from "@/assets/social-studio.jpg";
import salonCut from "@/assets/home/salon_cut.webp.asset.json";
import scissorsStone from "@/assets/home/scissors_stone.webp.asset.json";
import bottlesDrawing from "@/assets/home/bottles_drawing.webp.asset.json";
import salonPortrait from "@/assets/home/salon_portrait.webp.asset.json";
import scissorSet from "@/assets/home/scissor_set.webp.asset.json";
import amberBottles from "@/assets/home/amber_bottles.webp.asset.json";
import studioLight from "@/assets/home/studio_light.webp.asset.json";
/**
 * Provenance register for every image the public site shows. All current files
 * are AI-generated illustrations previously added to this repository. None
 * depicts Dignitas staff, premises, clients, suppliers or delivered work.
 */
export type Provenance = "generated-illustration";
export interface SiteImage {
  src: string;
  provenance: Provenance;
  subject: string;
  focus: string; // CSS object-position chosen for the crop
}
const img = (src: string, subject: string, focus = "50% 50%"): SiteImage => ({
  src,
  provenance: "generated-illustration",
  subject,
  focus,
});
export const IMAGES = {
  hands: img(hands, "Hands stitching a leather edge", "60% 45%"),
  boardroom: img(boardroom, "Three people reviewing papers at a table", "50% 60%"),
  dryport: img(dryport, "Container handling at dusk", "45% 55%"),
  port: img(port, "Container port at sunset", "60% 40%"),
  machinist: img(machinist, "Machinist at a milling machine", "55% 40%"),
  camera: img(camera, "Cinema camera and lights in a studio", "55% 50%"),
  knit: img(knit, "Knitted technical fabric", "40% 50%"),
  shears: img(shears, "Steel shears on leather", "50% 50%"),
  software: img(software, "Team reviewing a system diagram", "50% 40%"),
  studio: img(studio, "Product on a studio set with ring light", "50% 50%"),
  belt1: img(belt1, "Concept sketch of a lumbar support belt"),
  belt2: img(belt2, "Material selection"),
  belt3: img(belt3, "Sample stitching"),
  belt4: img(belt4, "Sewing production line", "50% 45%"),
  belt5: img(belt5, "Finished belt and packaging"),
  // Home photographs supplied by the founder, 27 Nov 2026 (generated imagery).
  salonCut: img(salonCut.url, "A stylist cutting a seated client's hair in a salon", "62% 30%"),
  scissorsStone: img(scissorsStone.url, "Hair-cutting scissors on dark stone", "50% 50%"),
  bottlesDrawing: img(bottlesDrawing.url, "Cosmetic bottles beside a technical drawing and magnolia", "60% 50%"),
  salonPortrait: img(salonPortrait.url, "Portrait of a salon client", "55% 35%"),
  scissorSet: img(scissorSet.url, "Set of cosmetology scissors on stone", "50% 50%"),
  amberBottles: img(amberBottles.url, "Amber salon product bottles and jars", "50% 55%"),
  studioLight: img(studioLight.url, "Photography studio with light and camera", "50% 50%"),
} satisfies Record<string, SiteImage>;
export const ILLUSTRATION_NOTE = {
  en: "Illustration · Not Dignitas premises, people or delivered work",
  ur: "تصویری خاکہ · یہ Dignitas کے مقامات، افراد یا مکمل شدہ کام نہیں",
};

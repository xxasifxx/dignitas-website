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
import u_mastheadDressForm from "@/assets/und/masthead-dress-form.png.asset.json";
import u_manufacturingSewing from "@/assets/und/manufacturing-sewing.png.asset.json";
import u_manufacturingJacketDrawing from "@/assets/und/manufacturing-jacket-drawing.png.asset.json";
import u_manufacturingFinishedBlazer from "@/assets/und/manufacturing-finished-blazer.png.asset.json";
import u_salonHairstyling from "@/assets/und/salon-hairstyling.png.asset.json";
import u_salonCosmetics from "@/assets/und/salon-cosmetics.png.asset.json";
import u_salonShears from "@/assets/und/salon-shears.png.asset.json";
import u_salonSchedulingTablet from "@/assets/und/salon-scheduling-tablet.png.asset.json";
import u_procurementStateHouse from "@/assets/und/procurement-state-house.png.asset.json";
import u_procurementWorkingDocument from "@/assets/und/procurement-working-document.png.asset.json";
import u_photographyBridalPortrait from "@/assets/und/photography-bridal-portrait.png.asset.json";
import u_photographyCinemaCamera from "@/assets/und/photography-cinema-camera.png.asset.json";
import u_photographyDrone from "@/assets/und/photography-drone.png.asset.json";
import u_photographyLighting from "@/assets/und/photography-lighting.png.asset.json";
import u_photographyEditingWorkstation from "@/assets/und/photography-editing-workstation.png.asset.json";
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
  u_mastheadDressForm: img(u_mastheadDressForm.url, "Navy draped dress form with measuring tape"),
  u_manufacturingSewing: img(u_manufacturingSewing.url, "Sewing machine, hand guiding navy cloth"),
  u_manufacturingJacketDrawing: img(u_manufacturingJacketDrawing.url, "Tailored jacket drawing with fabric swatches"),
  u_manufacturingFinishedBlazer: img(u_manufacturingFinishedBlazer.url, "Finished navy blazer on a mannequin"),
  u_salonHairstyling: img(u_salonHairstyling.url, "Stylist working on a client's hair"),
  u_salonCosmetics: img(u_salonCosmetics.url, "Salon cosmetics"),
  u_salonShears: img(u_salonShears.url, "Cosmetology shears"),
  u_salonSchedulingTablet: img(u_salonSchedulingTablet.url, "Salon scheduling on a tablet"),
  u_procurementStateHouse: img(u_procurementStateHouse.url, "New Jersey State House"),
  u_procurementWorkingDocument: img(u_procurementWorkingDocument.url, "Procurement working document"),
  u_photographyBridalPortrait: img(u_photographyBridalPortrait.url, "Bridal portrait"),
  u_photographyCinemaCamera: img(u_photographyCinemaCamera.url, "Cinema camera"),
  u_photographyDrone: img(u_photographyDrone.url, "Drone at a wedding venue"),
  u_photographyLighting: img(u_photographyLighting.url, "Studio lighting"),
  u_photographyEditingWorkstation: img(u_photographyEditingWorkstation.url, "Editing workstation"),
} satisfies Record<string, SiteImage>;
export const ILLUSTRATION_NOTE = {
  en: "Illustration · Not Dignitas premises, people or delivered work",
  ur: "تصویری خاکہ · یہ Dignitas کے مقامات، افراد یا مکمل شدہ کام نہیں",
};

// Layer positions measured against the assembled compositions in the supplied previews.
// [left%, top%, width%] of the stage; height follows each cut-out's own shape.
export const STAGE: Record<string, { aspect: number; layers: Record<string, [number, number, number]> }> = {
  cap: { aspect: 1.5000, layers: {
    capHero: [0.0, 0.0, 100.0], // 01-hero-sewing-operator
    capNeedle: [0.0, 71.97, 16.86], // 02-machine-needle
    capCutting: [17.71, 71.97, 14.45], // 03-cutting-cloth
    capFolded: [32.94, 71.97, 14.65], // 04-folded-cloth
    capSeam: [48.44, 71.97, 14.52], // 05-stitched-seam
    capSwatches: [63.67, 71.97, 14.0], // 06-material-swatches
  } },
  making: { aspect: 1.5000, layers: {
    artHero: [0.0, 0.0, 100.0], // 01-atelier-design-table
    artFabric: [1.76, 71.29, 15.36], // 02-fabric-texture
    artSeam: [17.77, 71.29, 14.97], // 03-seam-stitching
    artZip: [33.4, 71.29, 14.0], // 04-zipper
    artButton: [48.05, 71.29, 14.52], // 05-button-fastening
    artCuff: [63.22, 71.29, 14.78], // 06-ribbed-cuff
    artSleeve: [77.47, 72.46, 22.53], // 07-sleeve-pattern-and-compass
  } },
  models: { aspect: 1.5238, layers: {
    bizHero: [43.62, 0.0, 56.25], // 01-hero-navy-blazer
    bizContract: [1.43, 42.46, 28.91], // 02-contract-manufacturing
    bizWholesale: [26.82, 42.66, 27.08], // 03-wholesale-showroom
    bizRetail: [50.13, 42.66, 27.34], // 04-specialist-retail
    bizBrand: [73.83, 42.46, 26.17], // 05-branded-consumer
  } },
  salon: { aspect: 1.5208, layers: {
    salPortrait: [23.7, 0.0, 76.3], // 01-portrait-and-salon
    salProducts: [34.9, 67.92, 24.22], // 02-product-still-life
    salTexture: [20.18, 75.25, 15.1], // 03-burgundy-cosmetic-texture
    salCard: [58.85, 36.83, 21.09], // 04-appointment-card
    salFlowers: [0.0, 76.44, 22.79], // 05-foreground-flowers
  } },
  ins: { aspect: 1.5238, layers: {
    insHero: [26.69, 0.0, 72.66], // 01-hero-professional-shears
    insSet: [68.49, 26.39, 21.61], // 02-instrument-set
    insMaker: [86.98, 12.9, 13.02], // 03-workshop-craftsperson
    insDrawing: [0.0, 50.99, 31.51], // 04-shear-technical-drawing
    insStylist: [31.64, 73.81, 14.45], // 05-stylist-at-work
    insBlade: [47.01, 73.81, 13.8], // 06-blade-detail
    insGrind: [61.85, 73.81, 14.19], // 07-grinding-and-finishing
  } },
  prod: { aspect: 1.5238, layers: {
    proLine: [21.48, 0.0, 52.08], // 01-product-line-hero
    proIngr: [78.12, 0.0, 21.88], // 02-formulation-ingredients
    proNotes: [68.62, 24.8, 31.38], // 03-prototype-notes
    proPack: [0.0, 45.63, 31.25], // 04-packaging-and-materials
    proSwatch: [29.04, 87.1, 15.62], // 05-colour-swatches
    proCream: [39.58, 55.16, 17.97], // 06-cream-swatch
    proShelf: [46.09, 61.51, 24.22], // 07-salon-retail-shelf
  } },
  ops: { aspect: 1.5238, layers: {
    opsMirror: [26.56, 0.0, 33.07], // 01-salon-mirror-and-chair
    opsTablet: [14.58, 42.26, 38.54], // 02-scheduling-tablet
    opsDesk: [0.0, 71.03, 32.03], // 03-desk-perfume-and-fabric
    opsSeal: [66.67, 72.62, 33.33], // 04-wax-seal-and-stationery
  } },
  org: { aspect: 1.8113, layers: {
    orgHouse: [30.86, 0.0, 38.02], // 01-state-house-background
    orgDossier: [18.62, 22.17, 50.26], // 02-procurement-dossier
    orgPen: [2.86, 74.76, 24.61], // 03-foreground-pen
    orgMeters: [64.71, 0.0, 23.83], // 04-utility-meters
    orgInvoice: [66.54, 22.64, 22.01], // 05-utility-invoice
    orgDash: [64.84, 42.45, 23.83], // 06-enterprise-dashboard
    orgRacks: [65.23, 62.03, 23.31], // 07-server-racks
  } },
  pf: { aspect: 1.5238, layers: {
    pfHouse: [31.12, 0.0, 31.51], // 01-state-house-background-2
    pfDossier: [16.8, 27.58, 40.76], // 02-procurement-dossier-and-pen
    pfBespoke: [50.78, 6.55, 28.12], // 03-bespoke-software-development
    pfProduct: [49.74, 27.58, 29.17], // 04-established-enterprise-product
    pfPartner: [50.78, 48.21, 28.26], // 05-commercial-partnership
  } },
};

import type { CSSProperties } from "react";
/** Desktop position of a measured layer, as CSS variables the stage stylesheet reads. */
export const pos = (stage: string, key: string): CSSProperties | undefined => {
  const l = STAGE[stage]?.layers[key];
  return l ? ({ "--x": `${l[0]}%`, "--y": `${l[1]}%`, "--w": `${l[2]}%` } as CSSProperties) : undefined;
};
export const aspect = (stage: string): CSSProperties => ({ "--a": STAGE[stage].aspect } as CSSProperties);

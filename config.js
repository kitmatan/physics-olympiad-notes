// Everything that changes from release to release is in this file.
window.SITE = {
  // The GitHub repository that holds this page and the PDFs (as files of a release).
  repo: "kitmatan/physics-olympiad-notes",
  // Set to true once the release with the 16 PDFs is public.
  // Until then the page shows a draft notice and the download buttons are off.
  live: false,
  // The release is tagged "v" + version, e.g. v1.2.
  version: "1.2",
  dateEn: "December 2026",
  dateTh: "ธันวาคม 2569",
  year: "2026",
  // Leave licence as null to show the present terms: free to share, but not for sale.
  // To use a Creative Commons licence instead, for example:
  // licence: { name: "CC BY-NC 4.0", url: "https://creativecommons.org/licenses/by-nc/4.0/" },
  licence: null,
  aiModel: "Claude",
  feedback: "https://docs.google.com/spreadsheets/d/1AOggIV3_PPoTw9wPQUci1lS4cuLtED6yl-BxJR67j5g",
  // [pages, size in MB] of each PDF: the book, and its Problems and Solutions book
  files: {
    1: { stem: "PhysicsOlympiad_Vol1_Mechanics",
         book: { th: [947, 5.7], en: [840, 5.3] }, solutions: { th: [999, 5.9], en: [895, 5.7] } },
    2: { stem: "PhysicsOlympiad_Vol2_Electromagnetism_and_Optics",
         book: { th: [1047, 6.2], en: [930, 5.8] }, solutions: { th: [980, 5.8], en: [872, 5.5] } },
    3: { stem: "PhysicsOlympiad_Vol3_Thermodynamics_and_Statistical_Physics",
         book: { th: [607, 4.0], en: [525, 3.6] }, solutions: { th: [351, 2.3], en: [308, 2.1] } },
    4: { stem: "PhysicsOlympiad_Vol4_Modern_Physics",
         book: { th: [755, 5.1], en: [661, 4.7] }, solutions: { th: [474, 3.3], en: [419, 3.2] } }
  }
};

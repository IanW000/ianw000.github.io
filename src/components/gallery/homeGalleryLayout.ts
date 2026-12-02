import { mixedGalleryLayout, row, stack } from './mixedGalleryLayout';

// Ratios come from the occupied Wix boxes, including the occasional crop.
// Each band keeps one DOM order and uses the observed arrangement for its width.
const layouts = {
  compact: {
    tree: stack(row(0, 1, 2), row(3, 4), 5, row(6, 7),
      row(stack(row(8, 9), 10), stack(11, row(12, 13))), 14),
    ratios: [[300,399],[275,399],[309,399],[478,639],[426,639],[924,1043],
      [337,757],[567,757],[194,259],[182,259],[396,191],[508,292],[217,158],[271,158],[924,406]],
  },
  medium: {
    tree: stack(row(0, 1, 2), row(3, 4), row(5, 6, 7),
      row(stack(row(8, 9), 10), stack(11, 12)), 13, 14),
    ratios: [[385,513],[359,513],[396,513],[615,818],[545,818],[487,550],
      [240,550],[413,550],[311,415],[292,415],[623,301],[537,313],[537,403],[1180,688],[1180,521]],
  },
  large: {
    tree: stack(row(0, 1, 2), row(3, 4, 5), row(6, 7, 8),
      row(stack(row(9, 10), 11), stack(12, 13)), 14),
    ratios: [[439,584],[410,584],[451,584],[425,566],[377,566],[498,566],
      [298,670],[500,670],[502,670],[192,273],[564,273],[776,452],[544,408],[544,317],[1340,593]],
  },
  wide: {
    tree: stack(row(0, 1, 2), row(3, 4, 5), row(6, 7, 8, stack(9, 10)),
      row(stack(row(11, 12), 13), 14)),
    ratios: [[599,798],[565,798],[616,798],[580,773],[515,773],[685,773],
      [319,717],[538,717],[538,717],[365,520],[365,177],[314,183],[243,183],[577,336],[1223,539]],
  },
};

export function getHomeGalleryLayout() {
  return mixedGalleryLayout(layouts);
}

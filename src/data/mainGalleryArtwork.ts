import type { GallerySource } from '../components/gallery/galleryTypes';
import type { GalleryMeasurement } from '../components/gallery/measuredGalleryLayout';
import gr_c_01 from "../assets/home/dmsa-design-campaign.webp";
import gr_c_02 from "../assets/home/projjam-2021.webp";
import gr_c_03 from "../assets/home/dmsa-game-night-2.webp";
import gr_c_04 from "../assets/home/dmsa-game-night-1.webp";
import gr_c_05 from "../assets/home/commercial-poster-6.webp";
import gr_c_06 from "../assets/home/commercial-poster-1.webp";
import gr_c_07 from "../assets/milestone-5/gr-c-07.webp";
import gr_c_08 from "../assets/home/dmsa-workshop.webp";
import gr_c_09 from "../assets/milestone-5/gr-c-09.webp";
import gr_c_10 from "../assets/home/dmsa-workshop-poster.webp";
import gr_c_11 from "../assets/home/commercial-poster-2.webp";
import gr_c_12 from "../assets/milestone-5/gr-c-12.webp";
import gr_c_13 from "../assets/milestone-5/gr-c-13.webp";
import gr_c_14 from "../assets/home/dmsa-logo-2021.webp";
import gr_c_15 from "../assets/home/business-brand-brochure-1.webp";
import gr_c_16 from "../assets/home/business-brand-brochure-3.webp";
import gr_c_17 from "../assets/home/business-brand-brochure-2.webp";
import gr_c_18 from "../assets/milestone-5/gr-c-18.webp";
import gr_c_19 from "../assets/home/business-brochure-1.webp";
import gr_s_01 from "../assets/milestone-5/gr-s-01.webp";
import gr_s_03 from "../assets/milestone-5/gr-s-03.webp";
import gr_s_05 from "../assets/home/creative-resume-2018.webp";
import gr_s_06 from "../assets/milestone-5/gr-s-06.webp";
import gr_s_07 from "../assets/gallery-check/mobile-app-wireframe.webp";
import gr_s_08 from "../assets/milestone-5/gr-s-08.webp";
import gr_s_09 from "../assets/gallery-check/mobile-app-mockup.webp";
import gr_s_10 from "../assets/milestone-5/gr-s-10.webp";
import gr_s_11 from "../assets/milestone-5/gr-s-11.webp";
import gr_s_12 from "../assets/milestone-5/gr-s-12.webp";
import gr_s_13 from "../assets/milestone-5/gr-s-13.webp";
import gr_s_14 from "../assets/milestone-5/gr-s-14.webp";
import gr_s_15 from "../assets/milestone-5/gr-s-15.webp";
import gr_s_16 from "../assets/milestone-5/gr-s-16.webp";
import gr_s_17 from "../assets/milestone-5/gr-s-17.webp";
import gr_s_18 from "../assets/milestone-5/gr-s-18.webp";
import gr_s_19 from "../assets/milestone-5/gr-s-19.webp";
import gr_s_20 from "../assets/milestone-5/gr-s-20.webp";
import gr_s_21 from "../assets/milestone-5/gr-s-21.webp";
import gr_s_22 from "../assets/milestone-5/gr-s-22.webp";
import gr_s_23 from "../assets/milestone-5/gr-s-23.webp";
import gr_s_24 from "../assets/milestone-5/gr-s-24.webp";
import gr_s_25 from "../assets/milestone-5/gr-s-25.webp";
import gr_s_26 from "../assets/milestone-5/gr-s-26.webp";
import gr_s_27 from "../assets/gallery-check/railway-photograph.webp";
import gr_s_28 from "../assets/milestone-5/gr-s-28.webp";
import gr_s_29 from "../assets/milestone-5/gr-s-29.webp";
import gr_s_30 from "../assets/milestone-5/gr-s-30.webp";
import gr_s_31 from "../assets/milestone-5/gr-s-31.webp";
import gr_a_01 from "../assets/milestone-5/gr-a-01.webp";
import gr_a_03 from "../assets/milestone-5/gr-a-03.webp";
import gr_a_05 from "../assets/milestone-5/gr-a-05.webp";
import gr_a_07 from "../assets/gallery-check/procedural-modern-art.webp";
import gr_w_01 from "../assets/milestone-5/gr-w-01.webp";
import gr_w_02 from "../assets/gallery-check/caridrop.webp";
import ux_m_01 from "../assets/gallery-check/ui-wireframe-overview.webp";
import ux_m_03 from "../assets/milestone-5/ux-m-03.webp";
import ux_g_01 from "../assets/milestone-5/ux-g-01.webp";
import ux_g_03 from "../assets/milestone-5/ux-g-03.webp";
import ux_g_05 from "../assets/milestone-5/ux-g-05.webp";
import ux_g_06 from "../assets/milestone-5/ux-g-06.webp";
import ux_g_07 from "../assets/milestone-5/ux-g-07.webp";
import ux_g_08 from "../assets/milestone-5/ux-g-08.webp";
import ux_g_09 from "../assets/milestone-5/ux-g-09.webp";
import ux_g_10 from "../assets/milestone-5/ux-g-10.webp";
import ux_g_11 from "../assets/milestone-5/ux-g-11.webp";
import ux_g_12 from "../assets/milestone-5/ux-g-12.webp";
import ux_g_13 from "../assets/milestone-5/ux-g-13.webp";
import ux_g_14 from "../assets/milestone-5/ux-g-14.webp";
import ux_g_15 from "../assets/milestone-5/ux-g-15.webp";
import ux_g_16 from "../assets/milestone-5/ux-g-16.webp";
import ux_g_17 from "../assets/milestone-5/ux-g-17.webp";
import ux_g_18 from "../assets/milestone-5/ux-g-18.webp";

export const commercial = [
  { id: "gr-c-01", title: "DMSA Design Campaign Poster1.png", alt: "DMSA Design Campaign Poster1.png", image: gr_c_01 },
  { id: "gr-c-02", title: "Projjam 2021.png", alt: "Projjam 2021.png", image: gr_c_02 },
  { id: "gr-c-03", title: "DMSA Game Night Event Poster2.png", alt: "DMSA Game Night Event Poster2.png", image: gr_c_03 },
  { id: "gr-c-04", title: "DMSA Game Night Event Poster1.png", alt: "DMSA Game Night Event Poster1.png", image: gr_c_04 },
  { id: "gr-c-05", title: "Commercial Poster6.png", alt: "Commercial Poster6.png", image: gr_c_05 },
  { id: "gr-c-06", title: "Commercial Poster1.png", alt: "Commercial Poster1.png", image: gr_c_06 },
  { id: "gr-c-07", title: "DMSA Design Campaign Poster2.png", alt: "DMSA Design Campaign Poster2.png", image: gr_c_07 },
  { id: "gr-c-08", title: "dmsa workshop.png", alt: "dmsa workshop.png", image: gr_c_08 },
  { id: "gr-c-09", title: "Mad Minutes Poster", alt: "Mad Minutes Poster", image: gr_c_09 },
  { id: "gr-c-10", title: "DMSA Workshop Poster.jpg", alt: "DMSA Workshop Poster.jpg", image: gr_c_10 },
  { id: "gr-c-11", title: "Commercial Poster2.png", alt: "Commercial Poster2.png", image: gr_c_11 },
  { id: "gr-c-12", title: "Commercial Poster4.png", alt: "Commercial Poster4.png", image: gr_c_12 },
  { id: "gr-c-13", title: "Commercial Poster5.png", alt: "Commercial Poster5.png", image: gr_c_13 },
  { id: "gr-c-14", title: "DMSA Logo_edited.png", alt: "DMSA Logo_edited.png", image: gr_c_14, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-c-15", title: "Business Brand Brochure1.png", alt: "Business Brand Brochure1.png", image: gr_c_15, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-c-16", title: "Business Brand Brochure3.png", alt: "Business Brand Brochure3.png", image: gr_c_16, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-c-17", title: "Business Brand Brochure2.png", alt: "Business Brand Brochure2.png", image: gr_c_17, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-c-18", title: "Business Brochure2.png", alt: "Business Brochure2.png", image: gr_c_18, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-c-19", title: "Business Brochure1.png", alt: "Business Brochure1.png", image: gr_c_19, displayFormat: 'png', displayLongEdge: 2560 },
] satisfies readonly GallerySource[];

export const commercialGeometry = [
  { width: 944, boxes: [
    [0,0,307,408],
    [327,0,282,408],
    [629,0,315,408],
    [0,428.3,555,830],
    [575,428.3,369,830],
    [0,1278,303,405],
    [323,1278,298,405],
    [641,1278,303,405],
    [0,1702.5,410,581],
    [430,1702.5,514,581],
    [0,2303.7,431,574],
    [451,2303.7,236,316],
    [707,2303.7,237,316],
    [451,2639.7,493,238],
    [0,2898.1,944,553],
    [0,3471.1,403,304],
    [423,3471.1,521,304],
    [0,3794.7,944,666],
    [0,4480.9,944,415],
  ] },
  { width: 1200, boxes: [
    [0,0,392,522],
    [412,0,365,522],
    [797,0,403,522],
    [0,542.1,417,625],
    [437,542.1,278,625],
    [735,542.1,465,625],
    [0,1187.2,396,527],
    [416,1187.2,391,527],
    [827,1187.2,373,527],
    [0,1734.4,639,722],
    [659,1734.4,541,722],
    [0,2476.1,251,336],
    [271,2476.1,252,336],
    [0,2832.1,523,253],
    [543,2476.1,657,381],
    [543,2877.1,281,208],
    [844,2877.1,356,208],
    [0,3104.9,626,442],
    [0,3566.9,626,278],
  ] },
  { width: 1360, boxes: [
    [0,0,446,593],
    [466,0,416,593],
    [902,0,458,593],
    [0,613.2,474,710],
    [494,613.2,315,710],
    [829,613.2,531,710],
    [0,1342.9,450,599],
    [470,1342.9,446,599],
    [936,1342.9,424,599],
    [0,1961.8,726,819],
    [746,1961.8,614,819],
    [0,2800.9,287,383],
    [307,2800.9,288,383],
    [0,3203.9,595,288],
    [615,2800.9,745,434],
    [615,3254.9,318,237],
    [953,3254.9,407,237],
    [0,3512.1,626,442],
    [0,3974.1,626,278],
  ] },
  { width: 1840, boxes: [
    [0,0,606,806],
    [626,0,571,806],
    [1217,0,623,806],
    [0,826.5,351,526],
    [371,826.5,234,526],
    [625,826.5,395,526],
    [1040,826.5,385,526],
    [1445,826.5,395,526],
    [0,1372.7,544,768],
    [564,1372.7,680,768],
    [1264,1372.7,576,768],
    [0,2160.7,273,364],
    [293,2160.7,273,364],
    [0,2544.7,566,274],
    [586,2160.7,479,279],
    [586,2459.7,479,359],
    [1085,2160.7,755,438],
    [1085,2618.7,286,200],
    [1391,2618.7,449,200],
  ] },
] satisfies readonly GalleryMeasurement[];

export const graphicSide = [
  { id: "gr-s-01", title: "Font Transforming Art1", alt: "Font Transforming Art1", image: gr_s_01, playback: {"kind":"mp4","src":"/videos/milestone-5/gr-s-02.mp4","width":1920,"height":1080} },
  { id: "gr-s-03", title: "Font Transforming Art2", alt: "Font Transforming Art2", image: gr_s_03, playback: {"kind":"mp4","src":"/videos/milestone-5/gr-s-04.mp4","width":1920,"height":1080} },
  { id: "gr-s-05", title: "Creative Resume 2018.png", alt: "Creative Resume 2018.png", image: gr_s_05, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-s-06", title: "AI-Low Poly Art", alt: "AI-Low Poly Art.png", image: gr_s_06 },
  { id: "gr-s-07", title: "Mobile App Wireframe1", alt: "Mobile App Wireframe.png", image: gr_s_07, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-s-08", title: "Mobile App Wireframe2", alt: "Mobile App Wireframe2.png", image: gr_s_08, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-s-09", title: "Mobile App Wireframe3", alt: "Mobile App Wireframe3.png", image: gr_s_09, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-s-10", title: "Mobile App Wireframe4", alt: "Mobile App Wireframe4.png", image: gr_s_10, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-s-11", title: "Mobile App Wireframe5", alt: "Mobile App Wireframe5.png", image: gr_s_11, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-s-12", title: "Mobile App Wireframe6", alt: "Mobile App Wireframe6.png", image: gr_s_12, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-s-13", title: "Mobile App Wireframe7", alt: "Mobile App Wireframe7.png", image: gr_s_13, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-s-14", title: "Mobile App Wireframe8", alt: "Mobile App Wireframe8.png", image: gr_s_14, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-s-15", title: "Mobile App Wireframe9", alt: "Mobile App Wireframe9.png", image: gr_s_15, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-s-16", title: "Mobile App Wireframe10", alt: "Mobile App Wireframe10.png", image: gr_s_16, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-s-17", title: "Mobile App Wireframe11", alt: "Mobile App Wireframe11.png", image: gr_s_17, displayFormat: 'png', displayLongEdge: 2560 },
  { id: "gr-s-18", title: "Personal Brand1", alt: "Personal Brand1.png", image: gr_s_18 },
  { id: "gr-s-19", title: "Personal Brand2", alt: "Personal Brand2.jpg", image: gr_s_19 },
  { id: "gr-s-20", title: "Personal Brand3", alt: "Personal Brand3.png", image: gr_s_20 },
  { id: "gr-s-21", title: "Personal Brand4", alt: "Personal Brand4.jpg", image: gr_s_21 },
  { id: "gr-s-22", title: "2D Shooting Game Mockup1", alt: "Indie Game Mockup1.png", image: gr_s_22 },
  { id: "gr-s-23", title: "2D Shooting Game Mockup2", alt: "Indie Game Mockup2.png", image: gr_s_23 },
  { id: "gr-s-24", title: "2D Shooting Game Mockup3", alt: "Indie Game Mockup3.png", image: gr_s_24 },
  { id: "gr-s-25", title: "Photography1", alt: "photographing1.jpg", image: gr_s_25 },
  { id: "gr-s-26", title: "Photography2", alt: "photographing2.jpg", image: gr_s_26 },
  { id: "gr-s-27", title: "Photography3", alt: "photographing3.jpg", image: gr_s_27 },
  { id: "gr-s-28", title: "line1 after effect.jpg", alt: "line1 after effect.jpg", image: gr_s_28 },
  { id: "gr-s-29", title: "color2.jpg", alt: "color2.jpg", image: gr_s_29 },
  { id: "gr-s-30", title: "IMGP4073.JPG", alt: "IMGP4073.JPG", image: gr_s_30 },
  { id: "gr-s-31", title: "IMGP4233.JPG", alt: "IMGP4233.JPG", image: gr_s_31 },
] satisfies readonly GallerySource[];

export const graphicSideGeometry = [
  { width: 924, boxes: [
    [0,0,465,262],
    [0,282,465,261],
    [485,0,204,285],
    [709,0,215,285],
    [485,305,439,238],
    [0,562.6,382,254],
    [0,836.6,382,255],
    [402,562.6,522,344],
    [402,926.6,254,165],
    [676,926.6,248,165],
    [0,1111.7,924,619],
    [0,1750.7,450,340],
    [470,1750.7,454,340],
    [0,2110.4,221,148],
    [241,2110.4,263,148],
    [0,2278.4,504,378],
    [524,2110.4,400,263],
    [524,2393.4,400,263],
    [0,2676.1,402,269],
    [0,2965.1,402,304],
    [422,2676.1,502,399],
    [422,3095.1,221,174],
    [663,3095.1,261,174],
    [0,3289,596,397],
    [0,3706,176,267],
    [196,3706,400,267],
    [616,3289,308,461],
    [616,3770,308,203],
    [0,3993.2,924,611],
  ] },
  { width: 1180, boxes: [
    [0,0,600,337],
    [0,357,600,338],
    [620,0,261,370],
    [901,0,279,370],
    [620,390,560,305],
    [0,715.2,493,329],
    [0,1064.2,493,329],
    [513,715.2,667,443],
    [513,1178.2,325,215],
    [858,1178.2,322,215],
    [0,1413.2,582,388],
    [0,1821.2,281,211],
    [301,1821.2,281,211],
    [602,1413.2,257,169],
    [879,1413.2,301,169],
    [602,1602.2,578,430],
    [0,2052.4,344,230],
    [364,2052.4,344,230],
    [0,2302.4,708,472],
    [728,2052.4,452,341],
    [728,2413.4,452,361],
    [0,2794.7,501,401],
    [0,3215.7,501,334],
    [521,2794.7,659,439],
    [521,3253.7,196,296],
    [737,3253.7,443,296],
    [0,3569.7,193,289],
    [213,3569.7,437,289],
    [0,3878.7,650,431],
  ] },
  { width: 1340, boxes: [
    [0,0,685,386],
    [0,406,685,385],
    [705,0,296,423],
    [1021,0,319,423],
    [705,443,635,348],
    [0,810.5,563,376],
    [0,1206.5,563,375],
    [583,810.5,757,505],
    [583,1335.5,368,246],
    [971,1335.5,369,246],
    [0,1601.6,664,442],
    [0,2063.6,322,242],
    [342,2063.6,322,242],
    [684,1601.6,292,193],
    [996,1601.6,344,193],
    [684,1814.6,656,491],
    [0,2326,393,263],
    [413,2326,394,263],
    [0,2609,807,538],
    [827,2326,513,389],
    [827,2735,513,412],
    [0,3167.4,433,347],
    [0,3534.4,433,289],
    [453,3167.4,571,381],
    [453,3568.4,169,255],
    [642,3568.4,382,255],
    [1044,3167.4,296,441],
    [1044,3628.4,296,195],
    [0,3843.1,1340,889],
  ] },
  { width: 1820, boxes: [
    [0,0,579,326],
    [0,346,579,326],
    [599,0,251,357],
    [870,0,269,357],
    [599,377,540,295],
    [1159,0,661,439],
    [1159,459,322,213],
    [1501,459,319,213],
    [0,691.7,498,332],
    [0,1043.7,498,332],
    [518,691.7,645,430],
    [518,1141.7,313,234],
    [851,1141.7,312,234],
    [1183,691.7,283,187],
    [1486,691.7,334,187],
    [1183,898.7,637,477],
    [0,1395.6,687,459],
    [0,1874.6,333,223],
    [353,1874.6,334,223],
    [707,1395.6,288,218],
    [1015,1395.6,272,218],
    [707,1633.6,580,464],
    [1307,1395.6,513,341],
    [1307,1756.6,513,341],
    [0,2117.1,331,500],
    [0,2637.1,331,220],
    [351,2117.1,333,500],
    [351,2637.1,333,220],
    [704,2117.1,1116,740],
  ] },
] satisfies readonly GalleryMeasurement[];

export const animation = [
  { id: "gr-a-01", title: "[Day'DREAm] 3D Animation created by Maya", alt: "[Day'DREAm] 3D Animation created by Maya", image: gr_a_01, playback: {"kind":"youtube","id":"7DVVuTpVoNA","width":1920,"height":1080} },
  { id: "gr-a-03", title: "[Maxverse] Procedural 3D Art created by Max Cycling 74", alt: "[Maxverse] Procedural 3D Art created by Max Cycling 74", image: gr_a_03, playback: {"kind":"youtube","id":"VEuda9mUihQ","start":48,"width":1920,"height":1080} },
  { id: "gr-a-05", title: "[Megalovania]Procedural 3D Art created by Max Cycling 74", alt: "[Megalovania]Procedural 3D Art created by Max Cycling 74", image: gr_a_05, playback: {"kind":"youtube","id":"f89uDmCZOBY","width":1920,"height":1080} },
  { id: "gr-a-07", title: "[Surviving]Procedural 3D Art created by Max", alt: "[Surviving]Procedural 3D Art created by Max", image: gr_a_07, playback: {"kind":"youtube","id":"Pe-1NXfmNVI","width":1920,"height":1080} },
] satisfies readonly GallerySource[];

export const webDesign = [
  { id: "gr-w-01", title: "MetaMental", alt: "MetaMental", image: gr_w_01, description: "Both MetaMental and CairDrop were nonexistent futuristic ideas and concepts that I created products and brands and built a website for them. They were both group\nprojects I did for school work that I played the role of as a web designer in the group." },
  { id: "gr-w-02", title: "Caridrop", alt: "Caridrop.png", image: gr_w_02, description: "Both MetaMental and CairDrop were nonexistent futuristic ideas and concepts that I created products and brands and built a website for them. They were both group\nprojects I did for school work that I played the role of as a web designer in the group." },
] satisfies readonly GallerySource[];

export const mobileApp = [
  { id: "ux-m-01", title: "EasyLife", alt: "EasyLife", image: ux_m_01, description: "This project is the UI/UX of a furniture customizing mobile app called EasyLife which I created via Adobe XD in 2018. Within this app, customers can create \nlifelike pictures of furniture in their home by using the latest Augmented Reality technology, the app also can help them to buy/customize the furniture/wall, and even create a unique furniture. This is a 5 min presentation video for showcasing app interactive prototypes. ", displayFormat: 'png', displayLongEdge: 2880, playback: {"kind":"mp4","src":"/videos/milestone-5/ux-m-02.mp4","width":702,"height":1522} },
  { id: "ux-m-03", title: "Best Taste", alt: "Best Taste", image: ux_m_03, description: "This project is the UI/UX of a recipe mobile app called Best Taste which I created via Adobe XD in 2018. Best Taste can not only help users search for the recipe but also calculate the nutrition facts of meals in order to empower users to cook & eat healthily. It offers a scheduling feature that could help users to plan nutrition facts table\ndaily intake. Also, the app build a large user community where everyone can share their own recipe inspiration onto Best Taste while user can also post blogs as well as send messages to each others.\n\nThis is a 3 min presentation video for showcasing app interactive prototypes.", displayFormat: 'png', displayLongEdge: 2880, playback: {"kind":"mp4","src":"/videos/milestone-5/ux-m-04.mp4","width":702,"height":1522} },
] satisfies readonly GallerySource[];

export const mobileAppGeometry = [
  { width: 944, boxes: [
    [0,0,452,425],
    [492,0,452,425],
  ] },
  { width: 1200, boxes: [
    [0,0,580,521],
    [620,0,580,521],
  ] },
  { width: 1360, boxes: [
    [0,0,660,581],
    [700,0,660,581],
  ] },
  { width: 1840, boxes: [
    [0,0,705,614.75],
    [745,0,705,614.75],
  ] },
] satisfies readonly GalleryMeasurement[];

export const gameUI = [
  { id: "ux-g-01", title: "Neon Flash 3rd Demo - Main Menu", alt: "Neon Flash 3rd Demo - Main Menu", image: ux_g_01, displayFormat: 'png', displayLongEdge: 2880, playback: {"kind":"youtube","id":"Wn5V3RLolu0","width":1920,"height":1080} },
  { id: "ux-g-03", title: "Neon Flash UI Closeup.mp4", alt: "Neon Flash UI Closeup.mp4", image: ux_g_03, displayFormat: 'png', displayLongEdge: 2880, playback: {"kind":"mp4","src":"/videos/milestone-5/ux-g-04.mp4","width":954,"height":422} },
  { id: "ux-g-05", title: "DreadArmilla Screenshot1 Main Menu.png", alt: "DreadArmilla Screenshot1 Main Menu.png", image: ux_g_05, displayFormat: 'png', displayLongEdge: 2880 },
  { id: "ux-g-06", title: "DreadArmilla Screenshot3 Sound Page.png", alt: "DreadArmilla Screenshot3 Sound Page.png", image: ux_g_06, displayFormat: 'png', displayLongEdge: 2880 },
  { id: "ux-g-07", title: "DreadArmilla Preview5.png", alt: "DreadArmilla Preview5.png", image: ux_g_07, displayFormat: 'png', displayLongEdge: 2880 },
  { id: "ux-g-08", title: "DreadArmilla Preview3.png", alt: "DreadArmilla Preview3.png", image: ux_g_08, displayFormat: 'png', displayLongEdge: 2880 },
  { id: "ux-g-09", title: "DreadArmilla Screenshot11 Battle UI4.png", alt: "DreadArmilla Screenshot11 Battle UI4.png", image: ux_g_09, displayFormat: 'png', displayLongEdge: 2880 },
  { id: "ux-g-10", title: "Neon Break Screenshot1 Main Menu.png", alt: "Neon Break Screenshot1 Main Menu.png", image: ux_g_10, displayFormat: 'png', displayLongEdge: 2880 },
  { id: "ux-g-11", title: "Neon Break Screenshot3 Sound Page.png", alt: "Neon Break Screenshot3 Sound Page.png", image: ux_g_11, displayFormat: 'png', displayLongEdge: 2880 },
  { id: "ux-g-12", title: "Neon Break Screenshot4 Controls Page.png", alt: "Neon Break Screenshot4 Controls Page.png", image: ux_g_12, displayFormat: 'png', displayLongEdge: 2880 },
  { id: "ux-g-13", title: "Neon Break Screenshot6 Battle UI.png", alt: "Neon Break Screenshot6 Battle UI.png", image: ux_g_13, displayFormat: 'png', displayLongEdge: 2880 },
  { id: "ux-g-14", title: "Dummy Insomnia Screenshot1 Main Menu.png", alt: "Dummy Insomnia Screenshot1 Main Menu.png", image: ux_g_14, displayFormat: 'png', displayLongEdge: 2880 },
  { id: "ux-g-15", title: "Dummy Insomnia Screenshot4 Pause Menu.png", alt: "Dummy Insomnia Screenshot4 Pause Menu.png", image: ux_g_15, displayFormat: 'png', displayLongEdge: 2880 },
  { id: "ux-g-16", title: "Toy Mania Screenshot 1 Main Menu.png", alt: "Toy Mania Screenshot 1 Main Menu.png", image: ux_g_16, displayFormat: 'png', displayLongEdge: 2880 },
  { id: "ux-g-17", title: "Toy Mania Screenshot 6 Level1 Item Menu(Open).png", alt: "Toy Mania Screenshot 6 Level1 Item Menu(Open).png", image: ux_g_17, displayFormat: 'png', displayLongEdge: 2880 },
  { id: "ux-g-18", title: "Toy Mania Screenshot 7 Level1 Item Placing.png", alt: "Toy Mania Screenshot 7 Level1 Item Placing.png", image: ux_g_18, displayFormat: 'png', displayLongEdge: 2880 },
] satisfies readonly GallerySource[];

export const gameUIGeometry = [
  { width: 944, boxes: [
    [0,0,405,229],
    [425,0,519,229],
    [0,249,944,592],
    [0,861.2,389,244],
    [0,1125.2,389,243],
    [409,861.2,535,329],
    [409,1210.2,262,158],
    [691,1210.2,253,158],
    [0,1388,944,592],
    [0,2000,460,290],
    [480,2000,464,290],
    [0,2310,460,290],
    [480,2310,464,290],
    [0,2620,944,592],
    [0,3231.9,944,589],
    [0,3840.4,944,589],
  ] },
  { width: 1200, boxes: [
    [0,0,297,167],
    [317,0,377,167],
    [0,187,694,434],
    [714,0,486,301],
    [714,321,486,300],
    [0,640.9,501,314],
    [0,974.9,501,313],
    [521,640.9,679,422],
    [521,1082.9,331,205],
    [872,1082.9,328,205],
    [0,1307.6,586,366],
    [0,1693.6,283,177],
    [303,1693.6,283,177],
    [606,1307.6,291,177],
    [917,1307.6,283,177],
    [606,1504.6,594,366],
  ] },
  { width: 1360, boxes: [
    [0,0,340,191],
    [360,0,431,191],
    [0,211,791,494],
    [811,0,549,343],
    [811,363,549,342],
    [0,725,571,357],
    [0,1102,571,357],
    [591,725,769,480],
    [591,1225,375,234],
    [986,1225,374,234],
    [0,1479.1,668,418],
    [0,1917.1,324,202],
    [344,1917.1,324,202],
    [688,1479.1,328,202],
    [1036,1479.1,324,202],
    [688,1701.1,672,418],
  ] },
  { width: 1840, boxes: [
    [0,0,363,204],
    [383,0,462,204],
    [0,224,845,528],
    [865,0,585,366],
    [865,386,585,366],
    [0,772.2,611,381],
    [0,1173.2,611,382],
    [631,772.2,819,513],
    [631,1305.2,399,250],
    [1050,1305.2,400,250],
    [0,1575.6,714,446],
    [0,2041.6,347,217],
    [367,2041.6,347,217],
    [734,1575.6,349,217],
    [1103,1575.6,347,217],
    [734,1812.6,716,446],
  ] },
] satisfies readonly GalleryMeasurement[];

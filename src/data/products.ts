// ─── 4-angle imports ─────────────────────────────────────────────────────────
import deity1 from "@/assets/products/deity_1.jpg";
import deity2 from "@/assets/products/deity_2.jpg";
import deity3 from "@/assets/products/deity_3.jpg";
import deity4 from "@/assets/products/deity_4.jpg";

import d_monogram1 from "@/assets/products/d_monogram_1.jpg";
import d_monogram2 from "@/assets/products/d_monogram_2.jpg";
import d_monogram3 from "@/assets/products/d_monogram_3.jpg";
import d_monogram4 from "@/assets/products/d_monogram_4.jpg";

import dipendra1 from "@/assets/products/dipendra_1.jpg";
import dipendra2 from "@/assets/products/dipendra_2.jpg";
import dipendra3 from "@/assets/products/dipendra_3.jpg";
import dipendra4 from "@/assets/products/dipendra_4.jpg";

import floral_geometric1 from "@/assets/products/floral_geometric_1.jpg";
import floral_geometric2 from "@/assets/products/floral_geometric_2.jpg";
import floral_geometric3 from "@/assets/products/floral_geometric_3.jpg";
import floral_geometric4 from "@/assets/products/floral_geometric_4.jpg";

import paisley_pattern1 from "@/assets/products/paisley_pattern_1.jpg";
import paisley_pattern2 from "@/assets/products/paisley_pattern_2.jpg";
import paisley_pattern3 from "@/assets/products/paisley_pattern_3.jpg";
import paisley_pattern4 from "@/assets/products/paisley_pattern_4.jpg";

import vs1 from "@/assets/products/vs_1.jpg";
import vs2 from "@/assets/products/vs_2.jpg";
import vs3 from "@/assets/products/vs_3.jpg";
import vs4 from "@/assets/products/vs_4.jpg";

import eagle1 from "@/assets/products/eagle_1.jpg";
import eagle2 from "@/assets/products/eagle_2.jpg";
import eagle3 from "@/assets/products/eagle_3.jpg";
import eagle4 from "@/assets/products/eagle_4.jpg";

import king1 from "@/assets/products/king_1.jpg";
import king2 from "@/assets/products/king_2.jpg";
import king3 from "@/assets/products/king_3.jpg";
import king4 from "@/assets/products/king_4.jpg";

import mahadev1 from "@/assets/products/mahadev_1.jpg";
import mahadev2 from "@/assets/products/mahadev_2.jpg";
import mahadev3 from "@/assets/products/mahadev_3.jpg";
import mahadev4 from "@/assets/products/mahadev_4.jpg";

import trishul1 from "@/assets/products/trishul_1.jpg";
import trishul2 from "@/assets/products/trishul_2.jpg";
import trishul3 from "@/assets/products/trishul_3.jpg";
import trishul4 from "@/assets/products/trishul_4.jpg";

import as_monogram1 from "@/assets/products/as_monogram_1.jpg";
import as_monogram2 from "@/assets/products/as_monogram_2.jpg";
import as_monogram3 from "@/assets/products/as_monogram_3.jpg";
import as_monogram4 from "@/assets/products/as_monogram_4.jpg";

import prod12_1 from "@/assets/products/prod12_1.jpg";
import prod12_2 from "@/assets/products/prod12_2.jpg";
import prod12_3 from "@/assets/products/prod12_3.jpg";
import prod12_4 from "@/assets/products/prod12_4.jpg";
import prod13_1 from "@/assets/products/prod13_1.jpg";
import prod13_2 from "@/assets/products/prod13_2.jpg";
import prod13_3 from "@/assets/products/prod13_3.jpg";
import prod13_4 from "@/assets/products/prod13_4.jpg";
import prod14_1 from "@/assets/products/prod14_1.jpg";
import prod14_2 from "@/assets/products/prod14_2.jpg";
import prod14_3 from "@/assets/products/prod14_3.jpg";
import prod14_4 from "@/assets/products/prod14_4.jpg";
import prod15_1 from "@/assets/products/prod15_1.jpg";
import prod15_2 from "@/assets/products/prod15_2.jpg";
import prod15_3 from "@/assets/products/prod15_3.jpg";
import prod15_4 from "@/assets/products/prod15_4.jpg";
import prod16_1 from "@/assets/products/prod16_1.jpg";
import prod16_2 from "@/assets/products/prod16_2.jpg";
import prod16_3 from "@/assets/products/prod16_3.jpg";
import prod16_4 from "@/assets/products/prod16_4.jpg";
import prod17_1 from "@/assets/products/prod17_1.jpg";
import prod17_2 from "@/assets/products/prod17_2.jpg";
import prod17_3 from "@/assets/products/prod17_3.jpg";
import prod17_4 from "@/assets/products/prod17_4.jpg";
import prod18_1 from "@/assets/products/prod18_1.jpg";
import prod18_2 from "@/assets/products/prod18_2.jpg";
import prod18_3 from "@/assets/products/prod18_3.jpg";
import prod18_4 from "@/assets/products/prod18_4.jpg";
import prod19_1 from "@/assets/products/prod19_1.jpg";
import prod19_2 from "@/assets/products/prod19_2.jpg";
import prod19_3 from "@/assets/products/prod19_3.jpg";
import prod19_4 from "@/assets/products/prod19_4.jpg";
import prod20_1 from "@/assets/products/prod20_1.jpg";
import prod21_1 from "@/assets/products/prod21_1.jpg";
import prod21_2 from "@/assets/products/prod21_2.jpg";
import prod21_3 from "@/assets/products/prod21_3.jpg";
import prod21_4 from "@/assets/products/prod21_4.jpg";
import prod22_1 from "@/assets/products/prod22_1.jpg";
import prod22_2 from "@/assets/products/prod22_2.jpg";
import prod22_3 from "@/assets/products/prod22_3.jpg";
import prod22_4 from "@/assets/products/prod22_4.jpg";
import prod23_1 from "@/assets/products/prod23_1.jpg";
import prod23_2 from "@/assets/products/prod23_2.jpg";
import prod23_3 from "@/assets/products/prod23_3.jpg";
import prod23_4 from "@/assets/products/prod23_4.jpg";


export type Category = "Deities" | "Spirit Animals" | "Monograms" | "Patterns" | "Embroidery";

export type Product = {
  id: string;
  name: string;
  device: string;
  category: Category;
  price: string;
  img: string;
  images: string[  {
    id: "AS-12",
    name: "17 pro max",
    device: "iPhone 17 Pro Max",
    category: "Embroidery",
    price: "₹5,999",
    img: prod12_1,
    images: [prod12_1, prod12_2, prod12_3, prod12_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-13",
    name: "Ip 17",
    device: "iPhone 17",
    category: "Embroidery",
    price: "₹5,999",
    img: prod13_1,
    images: [prod13_1, prod13_2, prod13_3, prod13_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-14",
    name: "Jai Ho Prabhu",
    device: "iPhone 16 Pro Max",
    category: "Deities",
    price: "₹5,999",
    img: prod14_1,
    images: [prod14_1, prod14_2, prod14_3, prod14_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-15",
    name: "A",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: prod15_1,
    images: [prod15_1, prod15_2, prod15_3, prod15_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-16",
    name: "P",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: prod16_1,
    images: [prod16_1, prod16_2, prod16_3, prod16_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-17",
    name: "R",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: prod17_1,
    images: [prod17_1, prod17_2, prod17_3, prod17_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-18",
    name: "महादेव",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: prod18_1,
    images: [prod18_1, prod18_2, prod18_3, prod18_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-19",
    name: "सांवरिया सेठ",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: prod19_1,
    images: [prod19_1, prod19_2, prod19_3, prod19_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-20",
    name: "17 pro max lion",
    device: "iPhone 17 Pro Max",
    category: "Spirit Animals",
    price: "₹5,999",
    img: prod20_1,
    images: [prod20_1],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-21",
    name: "Elephant",
    device: "iPhone 16 Pro Max",
    category: "Spirit Animals",
    price: "₹5,999",
    img: prod21_1,
    images: [prod21_1, prod21_2, prod21_3, prod21_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-22",
    name: "Lion",
    device: "iPhone 17",
    category: "Spirit Animals",
    price: "₹5,999",
    img: prod22_1,
    images: [prod22_1, prod22_2, prod22_3, prod22_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-23",
    name: "S26 elephant",
    device: "Galaxy S26",
    category: "Spirit Animals",
    price: "₹5,999",
    img: prod23_1,
    images: [prod23_1, prod23_2, prod23_3, prod23_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },


];
  blurb: string;
};

export const products: Product[] = [
  {
    id: "AS-01",
    name: "Deity",
    device: "iPhone 16 Pro Max",
    category: "Deities",
    price: "₹5,999",
    img: deity1,
    images: [deity1, deity2, deity3, deity4],
    blurb: "A sacred deity motif, hand-chased in 925 sterling silver.",
  },
  {
    id: "AS-02",
    name: "D Monogram",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: d_monogram1,
    images: [d_monogram1, d_monogram2, d_monogram3, d_monogram4],
    blurb: "Personalised letter D, engraved with artisan precision in sterling silver.",
  },
  {
    id: "AS-03",
    name: "Dipendra",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: dipendra1,
    images: [dipendra1, dipendra2, dipendra3, dipendra4],
    blurb: "Custom name engraving — a timeless personal statement in silver.",
  },
  {
    id: "AS-04",
    name: "Floral Geometric",
    device: "iPhone 16 Pro Max",
    category: "Patterns",
    price: "₹5,999",
    img: floral_geometric1,
    images: [floral_geometric1, floral_geometric2, floral_geometric3, floral_geometric4],
    blurb: "Intricate floral and geometric motifs interwoven by hand in 925 silver.",
  },
  {
    id: "AS-05",
    name: "Paisley Pattern",
    device: "iPhone 16 Pro Max",
    category: "Patterns",
    price: "₹5,999",
    img: paisley_pattern1,
    images: [paisley_pattern1, paisley_pattern2, paisley_pattern3, paisley_pattern4],
    blurb: "Classic paisley pattern — India's most beloved motif, rendered in silver.",
  },
  {
    id: "AS-06",
    name: "VS Monogram",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: vs1,
    images: [vs1, vs2, vs3, vs4],
    blurb: "Dual-letter monogram VS, crafted with elegant serif letterforms.",
  },
  {
    id: "AS-07",
    name: "Eagle",
    device: "iPhone 16 Pro Max",
    category: "Spirit Animals",
    price: "₹5,999",
    img: eagle1,
    images: [eagle1, eagle2, eagle3, eagle4],
    blurb: "The eagle in flight — raw power chased in high-relief sterling silver.",
  },
  {
    id: "AS-08",
    name: "King",
    device: "iPhone 16 Pro Max",
    category: "Spirit Animals",
    price: "₹5,999",
    img: king1,
    images: [king1, king2, king3, king4],
    blurb: "The lion king — mane repoussé by hand, a symbol of strength and courage.",
  },
  {
    id: "AS-09",
    name: "Mahadev",
    device: "iPhone 16 Pro Max",
    category: "Deities",
    price: "₹5,999",
    img: mahadev1,
    images: [mahadev1, mahadev2, mahadev3, mahadev4],
    blurb: "Mahadev in divine form — the trishul and damaru, chased in 925 silver.",
  },
  {
    id: "AS-10",
    name: "Trishul",
    device: "iPhone 16 Pro Max",
    category: "Deities",
    price: "₹5,999",
    img: trishul1,
    images: [trishul1, trishul2, trishul3, trishul4],
    blurb: "Shiva's Trishul — the divine trident, hand-engraved in sterling silver.",
  },
  {
    id: "AS-11",
    name: "AS Monogram",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: as_monogram1,
    images: [as_monogram1, as_monogram2, as_monogram3, as_monogram4],
    blurb: "The Amrit Silver signature monogram — AS in flowing script, hand-cut.",
  },
  {
    id: "AS-12",
    name: "17 pro max",
    device: "iPhone 17 Pro Max",
    category: "Embroidery",
    price: "₹5,999",
    img: prod12_1,
    images: [prod12_1, prod12_2, prod12_3, prod12_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-13",
    name: "Ip 17",
    device: "iPhone 17",
    category: "Embroidery",
    price: "₹5,999",
    img: prod13_1,
    images: [prod13_1, prod13_2, prod13_3, prod13_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-14",
    name: "Jai Ho Prabhu",
    device: "iPhone 16 Pro Max",
    category: "Deities",
    price: "₹5,999",
    img: prod14_1,
    images: [prod14_1, prod14_2, prod14_3, prod14_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-15",
    name: "A",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: prod15_1,
    images: [prod15_1, prod15_2, prod15_3, prod15_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-16",
    name: "P",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: prod16_1,
    images: [prod16_1, prod16_2, prod16_3, prod16_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-17",
    name: "R",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: prod17_1,
    images: [prod17_1, prod17_2, prod17_3, prod17_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-18",
    name: "महादेव",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: prod18_1,
    images: [prod18_1, prod18_2, prod18_3, prod18_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-19",
    name: "सांवरिया सेठ",
    device: "iPhone 16 Pro Max",
    category: "Monograms",
    price: "₹5,999",
    img: prod19_1,
    images: [prod19_1, prod19_2, prod19_3, prod19_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-20",
    name: "17 pro max lion",
    device: "iPhone 17 Pro Max",
    category: "Spirit Animals",
    price: "₹5,999",
    img: prod20_1,
    images: [prod20_1],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-21",
    name: "Elephant",
    device: "iPhone 16 Pro Max",
    category: "Spirit Animals",
    price: "₹5,999",
    img: prod21_1,
    images: [prod21_1, prod21_2, prod21_3, prod21_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-22",
    name: "Lion",
    device: "iPhone 17",
    category: "Spirit Animals",
    price: "₹5,999",
    img: prod22_1,
    images: [prod22_1, prod22_2, prod22_3, prod22_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },
  {
    id: "AS-23",
    name: "S26 elephant",
    device: "Galaxy S26",
    category: "Spirit Animals",
    price: "₹5,999",
    img: prod23_1,
    images: [prod23_1, prod23_2, prod23_3, prod23_4],
    blurb: "A handcrafted 925 silver cover tailored for your device.",
  },


];


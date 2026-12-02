// Coordinates are approximate (within a few hundred metres) and only used to
// pick the nearest forecast cell and place the pin on the map.

export type BeachType = "sandy" | "pebble" | "mixed";

export type RegionId = "north" | "durres" | "vlore" | "riviera" | "sarande" | "lakes";

export type Region = { id: RegionId; name: string; blurb: string };

export type Beach = {
  slug: string;
  name: string;
  locality: string;
  region: RegionId;
  type: BeachType;
  lat: number;
  lon: number;
  description: string;
  access?: string;
  top?: boolean;
  /** Lake beaches have no marine forecast: only air and wind are shown. */
  lake?: boolean;
};

export const REGIONS: Region[] = [
  { id: "riviera", name: "Albanian Riviera", blurb: "Dhërmi to Borsh: clear water, white pebbles and mountain backdrops." },
  { id: "sarande", name: "Sarandë & Ksamil", blurb: "The far south, facing Corfu, with the warmest water in the country." },
  { id: "vlore", name: "Vlorë & Karaburun", blurb: "Where the Adriatic meets the Ionian, with boat-only coves on the peninsula." },
  { id: "durres", name: "Durrës & Central Coast", blurb: "Long sandy beaches an hour from Tirana." },
  { id: "north", name: "Shëngjin & the North", blurb: "Wide shallow beaches near Lezhë and Shkodër." },
  { id: "lakes", name: "Lakes", blurb: "Lake Ohrid's shore, for when the sea is too rough." },
];

export const BEACHES: Beach[] = [
  // North
  { slug: "velipoje", name: "Velipojë Beach", locality: "Velipojë", region: "north", type: "sandy", lat: 41.8628, lon: 19.4122, description: "A long, shallow sandy beach near the Montenegrin border, backed by the Buna river delta and its lagoons." },
  { slug: "shengjin", name: "Shëngjin Beach", locality: "Shëngjin", region: "north", type: "sandy", lat: 41.8005, lon: 19.5905, description: "The main beach of the north: fine sand, a promenade and plenty of beach bars, with gently sloping water.", top: true },
  { slug: "rana-e-hedhun", name: "Rana e Hedhun", locality: "Shëngjin", region: "north", type: "sandy", lat: 41.8237, lon: 19.5838, description: "A quieter beach below a striking sand dune just north of Shëngjin." },
  { slug: "tale", name: "Tale Beach", locality: "Lezhë", region: "north", type: "sandy", lat: 41.7385, lon: 19.5703, description: "A wild sandy stretch near the mouth of the Drin, popular with families from Lezhë." },

  // Durrës and central coast
  { slug: "lalzi-bay", name: "Lalzi Bay", locality: "Sukth", region: "durres", type: "sandy", lat: 41.4700, lon: 19.4800, description: "A wide bay of fine sand lined with pine forest and resorts, calmer and cleaner than central Durrës." },
  { slug: "durres-plazh", name: "Durrës Plazh", locality: "Durrës", region: "durres", type: "sandy", lat: 41.2950, lon: 19.5150, description: "The city beach of Durrës: busy, lively and right in front of hotels and restaurants." },
  { slug: "mali-i-robit", name: "Mali i Robit", locality: "Durrës", region: "durres", type: "sandy", lat: 41.2580, lon: 19.5080, description: "A long sandy beach between Durrës and Golem with shallow water for children." },
  { slug: "golem", name: "Golem Beach", locality: "Golem", region: "durres", type: "sandy", lat: 41.2440, lon: 19.5180, description: "One of the busiest summer beaches in Albania, with shallow water that stays warm early in the season.", top: true },
  { slug: "qerret", name: "Qerret", locality: "Kavajë", region: "durres", type: "mixed", lat: 41.2186, lon: 19.4930, description: "Sand broken up by low cliffs and rock shelves at Kavajë Rock, with a few small coves." },
  { slug: "spille", name: "Spille Beach", locality: "Kavajë", region: "durres", type: "sandy", lat: 41.1370, lon: 19.4610, description: "A quiet, undeveloped sandy beach south of Kavajë." },
  { slug: "divjake", name: "Divjakë Beach", locality: "Divjakë", region: "durres", type: "sandy", lat: 40.9970, lon: 19.4750, description: "Inside the Divjakë-Karavasta National Park, next to the lagoon and its pelicans." },

  // Vlorë and Karaburun
  { slug: "seman", name: "Seman Beach", locality: "Fier", region: "vlore", type: "sandy", lat: 40.8017, lon: 19.3850, description: "A long, open sandy beach near Fier, rarely crowded." },
  { slug: "zvernec", name: "Zvërnec Beach", locality: "Narta", region: "vlore", type: "sandy", lat: 40.5135, lon: 19.4045, description: "Sandy beach by the Narta lagoon, near the island monastery of Zvërnec." },
  { slug: "lungomare-vlore", name: "Lungomare", locality: "Vlorë", region: "vlore", type: "mixed", lat: 40.4480, lon: 19.4880, description: "Vlorë's seafront promenade with small beaches, cafés and easy access from the city." },
  { slug: "radhime", name: "Radhimë Beach", locality: "Radhimë", region: "vlore", type: "pebble", lat: 40.3870, lon: 19.4820, description: "Clear water and small pebble beaches on the road from Vlorë to Orikum." },
  { slug: "orikum", name: "Orikum Beach", locality: "Orikum", region: "vlore", type: "mixed", lat: 40.3270, lon: 19.4700, description: "A sheltered bay facing the Karaburun peninsula, usually calm when the open sea is rough." },
  { slug: "dafina-bay", name: "Dafina Bay", locality: "Karaburun", region: "vlore", type: "pebble", lat: 40.3750, lon: 19.3700, description: "A secluded pebble bay on the Karaburun peninsula, inside the marine park.", access: "Boat only, from Vlorë, Radhimë or Orikum." },
  { slug: "grama-bay", name: "Grama Bay", locality: "Karaburun", region: "vlore", type: "pebble", lat: 40.2130, lon: 19.4720, description: "A tiny white-pebble cove below cliffs carved with ancient inscriptions.", access: "Boat only, from Orikum or Palasë.", top: true },

  // Riviera
  { slug: "palase", name: "Palasë Beach", locality: "Palasë", region: "riviera", type: "pebble", lat: 40.1580, lon: 19.5890, description: "The first beach after the Llogara pass: long, white pebbles and very clear water." },
  { slug: "drymades", name: "Drymades", locality: "Dhërmi", region: "riviera", type: "mixed", lat: 40.1480, lon: 19.6090, description: "A long sand-and-pebble beach under olive groves, between Palasë and Dhërmi." },
  { slug: "dhermi", name: "Dhërmi Beach", locality: "Dhërmi", region: "riviera", type: "pebble", lat: 40.1370, lon: 19.6300, description: "The Riviera's best-known beach: turquoise water, white pebbles and beach clubs.", top: true },
  { slug: "gjipe", name: "Gjipe Beach", locality: "Vuno", region: "riviera", type: "mixed", lat: 40.1287, lon: 19.6683, description: "A beach at the mouth of a canyon, with no road to the sand.", access: "About a 30-minute walk from the parking above, or by boat.", top: true },
  { slug: "jale", name: "Jale Beach", locality: "Vuno", region: "riviera", type: "pebble", lat: 40.1106, lon: 19.7108, description: "A small, lively bay near the village of Vuno." },
  { slug: "livadh", name: "Livadh Beach", locality: "Himarë", region: "riviera", type: "pebble", lat: 40.1090, lon: 19.7330, description: "A long pebble beach just north of Himarë, with campsites and beach bars." },
  { slug: "himare", name: "Himarë Beach", locality: "Himarë", region: "riviera", type: "pebble", lat: 40.1000, lon: 19.7460, description: "The town beach of Himarë, in front of the promenade." },
  { slug: "potami", name: "Potami Beach", locality: "Himarë", region: "riviera", type: "pebble", lat: 40.0955, lon: 19.7525, description: "A pebble beach just south of Himarë town, a short walk from the centre." },
  { slug: "llamani", name: "Llamani Beach", locality: "Himarë", region: "riviera", type: "pebble", lat: 40.0850, lon: 19.7640, description: "A small cove south of Himarë, quieter than the town beaches." },
  { slug: "filikuri", name: "Filikuri Beach", locality: "Himarë", region: "riviera", type: "pebble", lat: 40.0800, lon: 19.7750, description: "A secluded cove with very clear water.", access: "Steep path down from the road, or by boat from Himarë." },
  { slug: "porto-palermo", name: "Porto Palermo", locality: "Himarë", region: "riviera", type: "pebble", lat: 40.0600, lon: 19.7920, description: "A sheltered bay next to Ali Pasha's castle, good when the open sea is choppy." },
  { slug: "borsh", name: "Borsh Beach", locality: "Borsh", region: "riviera", type: "pebble", lat: 40.0400, lon: 19.8530, description: "The longest beach on the Ionian coast: about 7 km of pebbles below olive terraces." },
  { slug: "lukove", name: "Lukovë Beach", locality: "Lukovë", region: "riviera", type: "pebble", lat: 40.0000, lon: 19.9050, description: "A quiet pebble beach below the village of Lukovë." },
  { slug: "bunec", name: "Bunec Beach", locality: "Lukovë", region: "riviera", type: "pebble", lat: 39.9860, lon: 19.9250, description: "A small, peaceful beach at the end of a winding road." },
  { slug: "kakome", name: "Kakome Bay", locality: "Nivicë", region: "riviera", type: "mixed", lat: 39.9156, lon: 19.9650, description: "A remote bay with turquoise water, reached by a rough track or by boat from Sarandë.", access: "Rough track from the main road, or by boat." },
  { slug: "kroreza", name: "Krorëza Beach", locality: "Nivicë", region: "riviera", type: "sandy", lat: 39.9220, lon: 19.9580, description: "A small sandy cove next to Kakome, among the most photographed beaches in the country.", access: "Short walk from Kakome or by boat." },

  // Sarandë and Ksamil
  { slug: "sarande", name: "Sarandë Promenade", locality: "Sarandë", region: "sarande", type: "pebble", lat: 39.8740, lon: 20.0060, description: "Small beaches along Sarandë's seafront, steps from cafés and the ferry to Corfu." },
  { slug: "pulebardha", name: "Pulëbardha Beach", locality: "Sarandë", region: "sarande", type: "pebble", lat: 39.8430, lon: 20.0040, description: "A clear-water bay between Sarandë and Ksamil, reached down a short road." },
  { slug: "pasqyra", name: "Pasqyra (Mirror) Beach", locality: "Ksamil", region: "sarande", type: "pebble", lat: 39.8260, lon: 20.0080, description: "Bright white pebbles and very clear water, named for its mirror-like sea." },
  { slug: "ksamil", name: "Ksamil Beach", locality: "Ksamil", region: "sarande", type: "mixed", lat: 39.7685, lon: 20.0005, description: "Shallow turquoise water and small islands you can swim or paddle to. Very busy in July and August.", top: true },
  { slug: "ksamil-islands", name: "Ksamil Islands", locality: "Ksamil", region: "sarande", type: "sandy", lat: 39.7630, lon: 19.9950, description: "Four small islands just offshore with tiny sandy beaches.", access: "Swim, paddle or take a water taxi from Ksamil." },

  // Lakes
  { slug: "pogradec", name: "Pogradec Lakefront", locality: "Pogradec", region: "lakes", type: "mixed", lat: 40.9010, lon: 20.6530, description: "Beaches along Lake Ohrid's southern shore, with cool, very clear water.", lake: true },
  { slug: "lin", name: "Lin Beach", locality: "Lin", region: "lakes", type: "pebble", lat: 41.0630, lon: 20.6370, description: "Small pebble beaches by the fishing village of Lin on Lake Ohrid.", lake: true },
];

export function beachBySlug(slug: string): Beach | undefined {
  return BEACHES.find((b) => b.slug === slug);
}

export function regionById(id: RegionId): Region {
  return REGIONS.find((r) => r.id === id)!;
}

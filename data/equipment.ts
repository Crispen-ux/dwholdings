import type { Equipment, EquipmentCategory } from "@/types";

export const categoryLabels: Record<EquipmentCategory, string> = {
  electrical: "Electrical Systems",
  lighting: "Lighting",
  components: "Components",
  accessories: "Accessories",
  supplies: "Supplies & Consumables",
};

export const categories: EquipmentCategory[] = [
  "electrical",
  "lighting",
  "components",
  "accessories",
  "supplies",
];

/**
 * DWH catalogue — the range set out in the Electric Consumables
 * "2026 Product Overview": terminals, lugs, cable glands, heat-shrink,
 * braided sleeving, sealed connectors (Deutsch, Delphi, Superseal),
 * power and hand tools, test instruments and cable.
 *
 * The 2026 range carries no lighting SKUs — lighting remains a DWH
 * service quoted per project.
 */
export const equipment: Equipment[] = [
  {
    id: "eq-001",
    name: "Industrial Plugs and Sockets",
    category: "electrical",
    description:
      "IP44- and IP67-rated Gen 2 range for arduous applications where portable electrical equipment is used — heating machinery, welding, emergency generator supplies, IT installations, quarrying, mining, water purification and portable site and stage lighting.",
    specs: { Rating: "IP44 / IP67", Range: "Gen 2", Supply: "Portable equipment", Applications: "Site, stage & plant" },
    dailyRate: 260,
    available: true,
    quantityAvailable: 140,
    compatiblePackages: ["basic-power", "standard-power", "premium-power"],
  },
  {
    id: "eq-002",
    name: "Fuse Kits — Mini / Auto / Maxi Blade + Puller",
    category: "electrical",
    description:
      "Assortment of mini, standard (auto) and maxi blade fuses in a durable plastic case with 12 compartments. Each fuse is colour-coded and clearly rated for quick identification and safe installation, and a red fuse puller is included for fast replacement.",
    specs: { Types: "Mini / Auto / Maxi", Compartments: "12", Includes: "Fuse puller", Casing: "Hard plastic" },
    dailyRate: 120,
    available: true,
    quantityAvailable: 95,
    compatiblePackages: ["basic-power", "standard-power"],
  },
  {
    id: "eq-003",
    name: "UNI-T Test Instruments",
    category: "electrical",
    description:
      "Digital multimeters, digital clamp meters, voltage testers, plug testers and environmental meters from Uni-Trend SA — suitable for electricians, laboratories, educational institutions, construction and the DIY market.",
    specs: { Meters: "Multimeter & clamp", Testers: "Voltage / plug", Environmental: "Yes", Supply: "UNI-T (Uni-Trend SA)" },
    dailyRate: 420,
    available: true,
    quantityAvailable: 60,
    compatiblePackages: ["standard-power", "premium-power"],
  },
  {
    id: "eq-004",
    name: "Terminals and Splice",
    category: "components",
    description:
      "Interconnection and termination devices that offer a single, easy-to-use method of producing high-quality wire splicing, soldering, crimping and sealing.",
    specs: { Types: "Ring, fork, spade, butt", Method: "Splice / solder / crimp", Finish: "Insulated", Colours: "Red / blue / yellow" },
    dailyRate: 165,
    available: true,
    quantityAvailable: 380,
    compatiblePackages: ["basic-power", "standard-power"],
  },
  {
    id: "eq-005",
    name: "Cable Lugs and Ferrules",
    category: "components",
    description:
      "Connecting devices used primarily for terminating and joining cable and wire conductors in electrical installations and equipment.",
    specs: { Types: "Lugs & ferrules", Application: "Terminate & join", Sizes: "Assorted", Pack: "Assorted" },
    dailyRate: 150,
    available: true,
    quantityAvailable: 340,
    compatiblePackages: ["basic-power", "standard-power"],
  },
  {
    id: "eq-006",
    name: "Electrical Terminals Kits",
    category: "components",
    description:
      "Comprehensive selection of insulated terminals for secure and reliable wire connections. Red, blue and yellow terminals cover multiple sizes and applications, and the convenient storage box keeps everything organised — for professional technicians and DIY use alike.",
    specs: { Contents: "Ring, fork, spade, butt", Colours: "Red / blue / yellow", Identification: "Colour-coded", Storage: "Organised box" },
    dailyRate: 310,
    available: true,
    quantityAvailable: 120,
    compatiblePackages: ["basic-power", "standard-power", "premium-power"],
  },
  {
    id: "eq-007",
    name: "Conduit Sleeves",
    category: "components",
    description:
      "Fire-resistant sleeves that fit tightly around electrical conduits passing through walls, floors and ceilings. They protrude from the wall on both sides, protecting the entire length of the conduit inside the wall.",
    specs: { Type: "Fire-resistant", Fit: "Tight around conduit", Position: "Walls, floors, ceilings", Colour: "Black" },
    dailyRate: 95,
    available: true,
    quantityAvailable: 460,
    compatiblePackages: ["basic-power", "standard-power"],
  },
  {
    id: "eq-008",
    name: "Delphi Connectors",
    category: "components",
    description:
      "Delphi (also known as Aptiv) connectors — high-performance automotive and industrial connectors designed for secure, sealed and reliable electrical connections where vibration, moisture and temperature extremes demand durable connection systems.",
    specs: { "Also known as": "Aptiv", Sealing: "Sealed", Use: "Vehicles & machinery", Type: "Automotive / industrial" },
    dailyRate: 385,
    available: true,
    quantityAvailable: 210,
    compatiblePackages: ["standard-power", "premium-power"],
  },
  {
    id: "eq-009",
    name: "AMP Superseal 1.5 Series",
    category: "components",
    description:
      "A compact, sealed connector system designed for high-performance automotive and industrial applications — ideal where reliable, waterproof connections are required in harsh environments.",
    specs: { Series: "1.5", Sealing: "Waterproof", Profile: "Compact", Environment: "Harsh" },
    dailyRate: 355,
    available: true,
    quantityAvailable: 190,
    compatiblePackages: ["standard-power", "premium-power"],
  },
  {
    id: "eq-010",
    name: "Deutsch Connector Series",
    category: "components",
    description:
      "Engineered for maximum reliability in harsh environments — the standard choice for automotive, industrial and heavy-duty applications. Designed to withstand moisture, dirt, vibration and extreme temperatures for secure, long-lasting connections.",
    specs: { Configurations: "DT, DTP, DTM, HD", Seals: "Environmental", Contacts: "Crimp or solder", Sectors: "Mining, agriculture, transport" },
    dailyRate: 540,
    available: true,
    quantityAvailable: 160,
    compatiblePackages: ["standard-power", "premium-power"],
  },
  {
    id: "eq-011",
    name: "Deutsch DT Series Connector Kit",
    category: "components",
    description:
      "Comprehensive selection of high-quality connectors for harsh environmental conditions — thermoplastic housings with silicone seals, wedge locks, pins and sockets, all organised for quick access and efficient assembly, with options from 2 to 12 cavities.",
    specs: { Cavities: "2–12", Housings: "Plug & receptacle", Includes: "Wedge locks, pins, sockets", Seals: "Silicone" },
    dailyRate: 1480,
    available: true,
    quantityAvailable: 45,
    compatiblePackages: ["premium-power"],
  },
  {
    id: "eq-012",
    name: "Cable Ties (Nylon 6.6)",
    category: "accessories",
    description:
      "Fasteners used for holding items together, most commonly electrical cables or wires. Made from nylon grade 6.6 and available in a range of sizes from small to large, functioning like straps to keep cables tidy.",
    specs: { Material: "Nylon 6.6", Sizes: "Small to large", Function: "Bundle & secure", Colours: "Assorted" },
    dailyRate: 85,
    available: true,
    quantityAvailable: 720,
    compatiblePackages: [],
  },
  {
    id: "eq-013",
    name: "Stainless Steel Cable Ties",
    category: "accessories",
    description:
      "Stainless steel cable ties designed to withstand the harshest and most extreme environments, including exposure to extreme heat, corrosion and weathering.",
    specs: { Material: "Stainless steel", Resistance: "Heat / corrosion", Environment: "Extreme", Duty: "Heavy duty" },
    dailyRate: 145,
    available: true,
    quantityAvailable: 480,
    compatiblePackages: [],
  },
  {
    id: "eq-014",
    name: "Electrical Tape",
    category: "accessories",
    description:
      "Pressure-sensitive insulating tape used to insulate electrical wires and other materials that conduct electricity. PVC (vinyl) is the most popular finish — it stretches well and gives an effective, long-lasting insulation.",
    specs: { Type: "Pressure-sensitive", Material: "PVC (vinyl)", Function: "Insulation", Colours: "Assorted" },
    dailyRate: 110,
    available: true,
    quantityAvailable: 560,
    compatiblePackages: [],
  },
  {
    id: "eq-015",
    name: "Braided Sleeving",
    category: "accessories",
    description:
      "Mainly used for bundling and protecting cables. Standard wrap-around sleeves can be applied and removed with a single handle; other applications require braided cable sleeves with special material and properties.",
    specs: { Type: "Wrap-around", Function: "Bundle & protect", Application: "Cable management", Variants: "Special materials" },
    dailyRate: 135,
    available: true,
    quantityAvailable: 300,
    compatiblePackages: ["basic-power", "standard-power"],
  },
  {
    id: "eq-016",
    name: "Heatshrink Tubing",
    category: "accessories",
    description:
      "Shrinkable plastic tube used to insulate wires, providing abrasion resistance and environmental protection for stranded and solid wire conductors, connections, joints and terminals in electrical wiring.",
    specs: { Type: "Shrinkable tube", Function: "Insulate & protect", Use: "Conductors, joints, terminals", Colours: "Assorted" },
    dailyRate: 155,
    available: true,
    quantityAvailable: 340,
    compatiblePackages: ["basic-power", "standard-power"],
  },
  {
    id: "eq-017",
    name: "Heat Shrink Tubing Kits",
    category: "accessories",
    description:
      "Complete range of tubing for insulating, protecting and sealing electrical connections. Made from durable polyolefin that shrinks quickly and evenly under heat — choose the black kit for standard applications or the colour kit for easy circuit identification.",
    specs: { Material: "Polyolefin", Options: "Black or colour", Benefits: "Insulation & strain relief", Storage: "Organised box" },
    dailyRate: 335,
    available: true,
    quantityAvailable: 110,
    compatiblePackages: ["standard-power", "premium-power"],
  },
  {
    id: "eq-018",
    name: "Hand Tools",
    category: "accessories",
    description:
      "Wrenches, pliers, cutters, files, striking tools, screwdrivers, vises, clamps, snips and knives — the everyday hand tools for installation, maintenance and repair work.",
    specs: { Includes: "Pliers, cutters, drivers", Range: "Wrenches, vises, clamps", Use: "Install & maintain", Selection: "Assorted" },
    dailyRate: 760,
    available: true,
    quantityAvailable: 75,
    compatiblePackages: [],
  },
  {
    id: "eq-019",
    name: "Power Tools",
    category: "accessories",
    description:
      "Reliable performance for both professional and industrial applications. Designed for durability and ease of use, these tools increase productivity across a wide variety of tasks, from drilling and cutting to grinding and fastening.",
    specs: { Applications: "Drill, cut, grind, fasten", Use: "Professional & industrial", Duty: "Heavy", Selection: "Assorted" },
    dailyRate: 1240,
    available: true,
    quantityAvailable: 55,
    compatiblePackages: [],
  },
  {
    id: "eq-020",
    name: "Deutsch Crimping Tool Kit",
    category: "accessories",
    description:
      "All-in-one Deutsch crimping tool kit for technical professionals building or maintaining harnesses, on-site or in the workshop — every tool needed to crimp, strip and extract Deutsch connectors, all in one durable case.",
    specs: { Functions: "Crimp / strip / extract", For: "Deutsch connectors", Case: "Durable hard shell", Guarantee: "Premium quality" },
    dailyRate: 1620,
    available: true,
    quantityAvailable: 40,
    compatiblePackages: ["standard-power", "premium-power"],
  },
  {
    id: "eq-021",
    name: "Field Crimping Tool Kit",
    category: "accessories",
    description:
      "All-in-one crimping solution built for serious adventurers and outdoor technicians. Everything needed in one durable, compact case — whether you're upgrading your rig or repairing on the go.",
    specs: { Includes: "Crimpers, terminals, connectors", Case: "Compact hard shell", Use: "Field repairs & upgrades", Guarantee: "Premium quality" },
    dailyRate: 1380,
    available: true,
    quantityAvailable: 35,
    compatiblePackages: [],
  },
  {
    id: "eq-022",
    name: "Cable Glands",
    category: "supplies",
    description:
      "Mechanical cable entry devices used with cable and wiring for electrical, instrumentation and control, and automation systems — including lighting, power, data and telecoms. They act as a sealing and terminating device to protect electrical equipment and enclosures.",
    specs: { Function: "Seal & terminate", Systems: "Power, data, telecoms", Protects: "Equipment & enclosures", Sizes: "Assorted" },
    dailyRate: 325,
    available: true,
    quantityAvailable: 420,
    compatiblePackages: ["basic-power", "standard-power", "premium-power"],
  },
  {
    id: "eq-023",
    name: "Automotive Wire",
    category: "supplies",
    description:
      "Flexible wire with stranded conductors for use on low-voltage automotive systems. Automotive wire supplied by DWH uses copper conductors because of their optimal durability and current capacity.",
    specs: { Conductor: "Copper, stranded", System: "Low-voltage automotive", Insulation: "Flexible PVC", Colours: "Assorted" },
    dailyRate: 470,
    available: true,
    quantityAvailable: 260,
    compatiblePackages: [],
  },
  {
    id: "eq-024",
    name: "Battery Cable",
    category: "supplies",
    description:
      "Automotive cable with a rigid single-conductor wire made of heavy-gauge copper, typically insulated with PVC or XLPE and used to safely link electrical automotive parts with the vehicle's battery.",
    specs: { Conductor: "Heavy-gauge copper", Insulation: "PVC / XLPE", Type: "Single conductor", Use: "Battery connections" },
    dailyRate: 680,
    available: true,
    quantityAvailable: 180,
    compatiblePackages: [],
  },
  {
    id: "eq-025",
    name: "Mining Cables",
    category: "supplies",
    description:
      "Mining cables intended for long-term performance in extremely harsh environments while providing the greatest levels of safety and productivity — with excellent flexibility, torsion and drag resistance, plus exceptional abrasion and flame resistance.",
    specs: { Use: "Mining applications", Resistance: "Abrasion & flame", Performance: "Torsion & drag", Duty: "Long-term / harsh" },
    dailyRate: 2380,
    available: true,
    quantityAvailable: 90,
    compatiblePackages: ["standard-power", "premium-power"],
  },
];

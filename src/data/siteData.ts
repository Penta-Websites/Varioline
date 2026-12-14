const BASE = import.meta.env.BASE_URL || "/";
const asset = (p: string) => `${BASE}${p.replace(/^\//, "")}`;

export const ASSETS = {
  logoLight: asset("assets/aistudio/varioline-Logo_a63cb735.png"),
  logoFooter: asset("assets/aistudio/varioline-Logo_a63cb735.png"),
  heroVideo: "https://variolineintercool.com/wp-content/uploads/2019/02/cover-video.mp4",
  // Generated high-resolution editorial imagery (Phase 1)
  heroSupermarket: asset("src/assets/images/hero_supermarket_refrigeration_1797170707741.jpg"),
  heroManufacturing: asset("src/assets/images/hero_manufacturing_facility_1797170667425.jpg"),
  heroHospitality: asset("src/assets/images/hero_commercial_hospitality_1797170663440.jpg"),
  aboutLab: asset("src/assets/images/about_precision_engineering_1797170670932.jpg"),
  sustainabilityFacility: asset("src/assets/images/sustainability_eco_cooling_1797170662301.jpg"),
  servicesTechnician: asset("src/assets/images/services_vserve_technician_1797170664497.jpg"),
  // Verified corporate assets from variolineintercool.com
  officialAboutHero: "https://variolineintercool.com/wp-content/uploads/2020/06/var-img-n2.jpg",
  officialGlobalMap: "https://variolineintercool.com/wp-content/uploads/2020/05/maps.png",
  officialSustainabilityBanner: "https://variolineintercool.com/wp-content/uploads/2019/11/main-img-s-1.jpg",
};

export const HERO_SLIDES = [
  {
    id: "commercial-retail",
    kicker: "Commercial Refrigeration Engineering",
    headline: "Engineering Cooling. Powering Possibilities.",
    subheadline:
      "Advanced refrigeration solutions designed for performance, reliability, and a sustainable future.",
    image: ASSETS.heroSupermarket,
    alt: "Modern retail supermarket aisle equipped with commercial glass-door coolers",
  },
  {
    id: "industrial-manufacturing",
    kicker: "600,000 sq. ft. Precision Manufacturing",
    headline: "Built for Endurance. Engineered for Lowest TCO.",
    subheadline:
      "Manufacturing commercial and household refrigeration equipment since 1995, serving global food and beverage leaders across 15 countries.",
    image: ASSETS.heroManufacturing,
    alt: "Industrial refrigeration manufacturing facility assembly line and quality inspection",
  },
  {
    id: "hospitality-foodservice",
    kicker: "Food Service & Beverage Display Systems",
    headline: "Precision Temperature Control Across Every Format.",
    subheadline:
      "From compact counter-top coolers and back bar chillers to high-capacity conservators, meat chillers, and stainless steel food service cabinets.",
    image: ASSETS.heroHospitality,
    alt: "Contemporary hospitality bar with under-counter back bar coolers and glass display chillers",
  },
];

export interface CategoryMeta {
  slug: string;
  name: string;
  line: "commercial" | "household";
  count: number;
  description: string;
  image: string;
}

export const PRODUCT_CATEGORIES: CategoryMeta[] = [
  // Commercial (8 categories — 73 models)
  {
    slug: "counter-tops",
    name: "Counter Tops",
    line: "commercial",
    count: 3,
    description:
      "Embedded with strong technology and high quality, Varioline Intercool offers compact counter-top coolers engineered for point-of-sale visibility.",
    image: "https://variolineintercool.com/wp-content/uploads/2019/02/countertop-n.png",
  },
  {
    slug: "back-bar-coolers",
    name: "Back Bar Coolers",
    line: "commercial",
    count: 5,
    description:
      "Varioline Back Bar Coolers provide optimal chilled beverage display and under-counter performance for hospitality and commercial use.",
    image: "https://variolineintercool.com/wp-content/uploads/2019/01/UCC-250.png",
  },
  {
    slug: "coolers",
    name: "Coolers",
    line: "commercial",
    count: 21,
    description:
      "Varioline coolers are engineered with proven cooling technology and modern merchandising designs across single, double, and triple-door capacities.",
    image: "https://variolineintercool.com/wp-content/uploads/2021/06/SVC-1000-SY-BLACK-f.jpg",
  },
  {
    slug: "conservators",
    name: "Conservators",
    line: "commercial",
    count: 16,
    description:
      "Varioline Intercool never compromises on quality and technology—built for reliable sub-zero storage and high-visibility frozen display.",
    image: "https://variolineintercool.com/wp-content/uploads/2021/05/PPG-22F-2.jpg",
  },
  {
    slug: "meat-chillers",
    name: "Meat Chillers",
    line: "commercial",
    count: 4,
    description:
      "Purpose-built horizontal and vertical meat chillers delivering stable sub-zero preservation and hygienic stainless steel interiors.",
    image: "https://variolineintercool.com/wp-content/uploads/2020/06/HMC-2400-n.png",
  },
  {
    slug: "milk-chillers",
    name: "Milk Chillers",
    line: "commercial",
    count: 2,
    description:
      "Stainless steel dairy cooling tanks engineered for rapid milk chilling and reliable cold-chain preservation.",
    image: "https://variolineintercool.com/wp-content/uploads/2020/06/MLK-500LC-n.png",
  },
  {
    slug: "food-services",
    name: "Food Services",
    line: "commercial",
    count: 18,
    description:
      "Heavy-duty stainless steel refrigerators, freezers, saladettes, and display cabinets engineered for commercial kitchens and food preservation.",
    image: "https://variolineintercool.com/wp-content/uploads/2019/01/SKF-1500-Black-1.png",
  },
  {
    slug: "miscellaneous",
    name: "Miscellaneous",
    line: "commercial",
    count: 4,
    description:
      "Specialized commercial cooling and dispensing units tailored for dedicated retail and hospitality formats.",
    image: "https://variolineintercool.com/wp-content/uploads/2020/06/coco-50-lt-left-n.png",
  },
  // Household (3 categories — 15 models)
  {
    slug: "refrigerators",
    name: "Refrigerators",
    line: "household",
    count: 2,
    description:
      "Dependable residential refrigerators combining durable insulation, clean finishes, and efficient everyday cooling.",
    image: "https://variolineintercool.com/wp-content/uploads/2020/06/ff2MSS527G-300x300-1.jpg",
  },
  {
    slug: "chest-freezers",
    name: "Chest Freezers",
    line: "household",
    count: 10,
    description:
      "Available in multiple sizes and door configurations, Varioline chest freezers are engineered for energy efficiency and cost-effective preservation.",
    image: "https://variolineintercool.com/wp-content/uploads/2019/02/freezer-n.png",
  },
  {
    slug: "water-dispenser",
    name: "Water Dispensers",
    line: "household",
    count: 3,
    description:
      "Purified water within your reach. Varioline water dispensers are manufactured with reliable hot and cold cooling performance.",
    image: "https://variolineintercool.com/wp-content/uploads/2019/02/dispenser-n.png",
  },
];

// Verified facts directly from variolineintercool.com homepage
export const VERIFIED_FACTS = [
  { label: "Manufacturing", value: "Since 1995" },
  { label: "Production Capacity", value: "22,000 Units / Annum" },
  { label: "Workforce", value: "700+ Employees" },
  { label: "Manufacturing Unit", value: "600,000 sq. ft." },
  { label: "Local Market Share", value: "Over 80%" },
  { label: "Global Exports", value: "15 Countries" },
  { label: "Installed Base", value: "150,000+ Coolers" },
  { label: "Active Field Servicing", value: "50,000+ Coolers" },
];

export const WHY_VARIOLINE = [
  {
    index: "01",
    title: "Quality Products",
    description:
      "Varioline never compromises on quality, manufacturing commercial and household cooling equipment verified against international compliance standards.",
  },
  {
    index: "02",
    title: "Lowest Total Cost of Ownership",
    description:
      "Guided by our corporate mission, every unit is engineered to minimize energy consumption, maintenance overhead, and full life-cycle operating cost.",
  },
  {
    index: "03",
    title: "Efficient Manufacturing Capability",
    description:
      "Backed by our 600,000 sq. ft. facility, more than 700 employees, and annual production capacity of 22,000 units since 1995.",
  },
  {
    index: "04",
    title: "Continuous Research & Development",
    description:
      "Continuous focus on researching emerging refrigeration components and introducing new product innovations every year.",
  },
  {
    index: "05",
    title: "Environmentally Friendly Components",
    description:
      "Partnering with leading global component manufacturers to integrate eco-friendly refrigerants and cyclopentane blowing agents.",
  },
  {
    index: "06",
    title: "Energy-Efficient Solutions & Attractive Designs",
    description:
      "Combining energy management devices, LED lighting, and high-efficiency glass doors with retail-ready industrial aesthetics.",
  },
];

export const CORE_VALUES = [
  {
    index: "01",
    title: "Excellence",
    description:
      "Delivering reliable refrigeration products and services engineered to consistent industrial quality standards.",
  },
  {
    index: "02",
    title: "Innovation",
    description:
      "Continuous research into energy-efficient components, environmentally responsible materials, and new product designs every year.",
  },
  {
    index: "03",
    title: "Leadership",
    description:
      "Pioneering commercial refrigeration manufacturing in Pakistan while expanding across 15 export markets.",
  },
  {
    index: "04",
    title: "Service",
    description:
      "Supporting more than 50,000 coolers in the field through VSERVE with disciplined HSE compliance and original spare parts.",
  },
];

export const CERTIFICATIONS = {
  company: [
    {
      name: "ISO 9001 · ISO 14001 · ISO 45001",
      issuer: "LRQA / UKAS Management Systems",
      image: "https://variolineintercool.com/wp-content/uploads/2020/11/c1-n1.png",
    },
    {
      name: "ISO 13485:2016",
      issuer: "Partners Certificate Assurance / IAS Accredited",
      image: "https://variolineintercool.com/wp-content/uploads/2020/11/c2-n1.png",
    },
    {
      name: "Sedex",
      issuer: "Enabling Responsible Supply Chains",
      image: "https://variolineintercool.com/wp-content/uploads/2020/11/c3-n1.png",
    },
  ],
  product: [
    {
      name: "CE",
      issuer: "European Conformity",
      image: "https://variolineintercool.com/wp-content/uploads/2019/12/c4-n.png",
    },
    {
      name: "NOM",
      issuer: "Norma Oficial Mexicana",
      image: "https://variolineintercool.com/wp-content/uploads/2019/12/c5-n.png",
    },
    {
      name: "SABS",
      issuer: "South African Bureau of Standards",
      image: "https://variolineintercool.com/wp-content/uploads/2019/12/c6-n.png",
    },
    {
      name: "SASO",
      issuer: "Saudi Standards, Metrology and Quality Organization",
      image: "https://variolineintercool.com/wp-content/uploads/2019/12/c7-n.png",
    },
  ],
};

// All 24 genuine official client brand logos preserved from variolineintercool.com
export const CLIENT_LOGOS = [
  { name: "Coca-Cola", image: "https://variolineintercool.com/wp-content/uploads/2019/02/coca.jpg" },
  { name: "Pepsi", image: "https://variolineintercool.com/wp-content/uploads/2019/02/pepsi-1.jpg" },
  { name: "Nestlé", image: "https://variolineintercool.com/wp-content/uploads/2019/02/Nestle.jpg" },
  { name: "Unilever", image: "https://variolineintercool.com/wp-content/uploads/2019/02/unilever.jpg" },
  { name: "Mondelēz", image: "https://variolineintercool.com/wp-content/uploads/2019/02/mondelz.jpg" },
  { name: "Compina", image: "https://variolineintercool.com/wp-content/uploads/2019/02/compina-1.jpg" },
  { name: "SAB", image: "https://variolineintercool.com/wp-content/uploads/2019/02/sab.jpg" },
  { name: "Danone", image: "https://variolineintercool.com/wp-content/uploads/2019/02/danone.jpg" },
  { name: "Sabroso", image: "https://variolineintercool.com/wp-content/uploads/2019/02/sabroso.jpg" },
  { name: "Hype", image: "https://variolineintercool.com/wp-content/uploads/2019/02/hype.jpg" },
  { name: "BIG", image: "https://variolineintercool.com/wp-content/uploads/2019/02/big.jpg" },
  { name: "Menu", image: "https://variolineintercool.com/wp-content/uploads/2019/02/menu.jpg" },
  { name: "Mon", image: "https://variolineintercool.com/wp-content/uploads/2019/02/mon.jpg" },
  { name: "Brassiere", image: "https://variolineintercool.com/wp-content/uploads/2019/02/brassiere.jpg" },
  { name: "Dawn", image: "https://variolineintercool.com/wp-content/uploads/2019/02/dawn.jpg" },
  { name: "PK", image: "https://variolineintercool.com/wp-content/uploads/2019/02/pk.jpg" },
  { name: "Gloria Jean's", image: "https://variolineintercool.com/wp-content/uploads/2019/02/gloria.jpg" },
  { name: "Häagen-Dazs", image: "https://variolineintercool.com/wp-content/uploads/2019/02/hagen.jpg" },
  { name: "Euro", image: "https://variolineintercool.com/wp-content/uploads/2019/02/euro.jpg" },
  { name: "Nimco", image: "https://variolineintercool.com/wp-content/uploads/2019/02/nimco.jpg" },
  { name: "John Keells Group", image: "https://variolineintercool.com/wp-content/uploads/2020/05/Untitled-1.png" },
  { name: "SPAR", image: "https://variolineintercool.com/wp-content/uploads/2020/05/Untitled-1-1.png" },
  { name: "Mountain Energy", image: "https://variolineintercool.com/wp-content/uploads/2020/05/mounatain-energy.png" },
  { name: "KFC", image: "https://variolineintercool.com/wp-content/uploads/2022/01/kfc.jpg" },
  { name: "PF", image: "https://variolineintercool.com/wp-content/uploads/2022/01/pf.jpg" },
];

export const SERVICES_LIST = [
  {
    index: "01",
    slug: "customer-care-training",
    title: "Customer Care Training Program",
    summary: "Focus on customer service attitudes, behaviours, and skills.",
    details:
      "Structured training programs designed to strengthen frontline service attitudes, technical responsiveness, and customer handling practices across commercial refrigeration operations.",
  },
  {
    index: "02",
    slug: "placement-installation",
    title: "Product Placement and Installation",
    summary: "Extensive services for product placement and installation.",
    details:
      "End-to-end field deployment covering site readiness verification, safe equipment positioning, electrical inspection, commissioning, and operational handover.",
  },
  {
    index: "03",
    slug: "preventive-maintenance",
    title: "Preventive Maintenance",
    summary: "Preventive maintenance to eliminate the likelihood of product failure.",
    details:
      "Scheduled periodic servicing, condenser cleaning, gasket checks, thermal calibration, and electrical safety inspections designed to maximize equipment uptime.",
  },
  {
    index: "04",
    slug: "corrective-maintenance",
    title: "Corrective Maintenance",
    summary: "Product maintenance for unexpected breakdowns.",
    details:
      "Rapid-response diagnostic and repair support using original spare parts to restore refrigeration units quickly and protect chilled or frozen inventory.",
  },
  {
    index: "05",
    slug: "refurbishment",
    title: "Refurbishment",
    summary: "Extensive cleaning, equipping, or retrofitting of products.",
    details:
      "Comprehensive mechanical reconditioning, deep hygienic cleaning, cabinet re-equipping, and component retrofitting to extend commercial asset lifecycles.",
  },
  {
    index: "06",
    slug: "disposal",
    title: "Disposal",
    summary: "Orderly placement and distribution of worn-out appliances.",
    details:
      "Environmentally responsible decommissioning, safe handling, and orderly retirement of end-of-life refrigeration appliances in compliance with HSE regulations.",
  },
];

export const VSERVE_EXPECTATIONS = [
  "A one-stop-solution for all your ICM in the field (including third-party equipment)",
  "Manufacturer's experience",
  "Supply and use of original spare parts",
  "Enhanced economies of scale and scope",
  "A committed long-term partner",
];

export const VSERVE_BENEFITS = [
  "Increase Sales and Profits",
  "Increase Return on Investment",
  "Reduce Operating Costs",
  "Enhance Brand Image Awareness and Operational Availability",
  "Ensure Quality and Efficiency",
];

export const SUSTAINABILITY_TECHNOLOGIES = [
  {
    title: "Energy Management Device",
    description:
      "Intelligent power and duty-cycle control engineered to optimize compressor operation and reduce unnecessary energy draw during low-traffic retail hours.",
  },
  {
    title: "Electronic Motors",
    description:
      "High-efficiency electronic fan motors delivering reliable airflow with lower heat dissipation and reduced electrical consumption.",
  },
  {
    title: "Low Maintenance Condenser",
    description:
      "Engineered condenser geometry minimizing dust accumulation to maintain thermal exchange efficiency and reduce field maintenance frequency.",
  },
  {
    title: "High Efficiency Glass Doors",
    description:
      "Insulated multi-pane glass door assemblies reducing thermal ingress while maximizing clear product merchandising visibility.",
  },
  {
    title: "High Performance Compressor",
    description:
      "Commercial-grade compressors matched to cooling load requirements for consistent pull-down and reduced lifecycle energy cost.",
  },
  {
    title: "LED Lighting",
    description:
      "Long-life, low-heat internal LED illumination delivering crisp product visibility while lowering cabinet heat load.",
  },
  {
    title: "Environment Friendly Refrigerants",
    description:
      "Integration of ecological refrigerant gases engineered to lower global warming potential and environmental footprint.",
  },
  {
    title: "Eco-Friendly Cyclopentane Blowing Agent",
    description:
      "CFC-free cyclopentane foam insulation providing high thermal retention with minimal ozone and climate impact.",
  },
];

export const OFFICIAL_DOCUMENTS = {
  sustainabilityBrochure: {
    title: "Sustainability Overview Brochure (PDF)",
    url: "https://variolineintercool.com/wp-content/uploads/2019/12/sustainibility.pdf",
  },
  sustainabilityPolicy: {
    title: "Policy on Sustainability and Environment (PDF)",
    url: "https://variolineintercool.com/wp-content/uploads/2020/09/Policy-on-Sustainability-and-Environment.pdf",
  },
  businessEthicsPolicy: {
    title: "Business Ethics Policy (Anti-Bribery & Corruption)",
    url: "https://variolineintercool.com/wp-content/uploads/2020/09/Anti-Bribery-Corruption-Policy.pdf",
  },
  howToInvoiceUs: {
    title: "How to Invoice Us",
    url: "https://variolineintercool.com/wp-content/uploads/2020/09/How-to-invoice-us.pdf",
  },
};

export const CONTACT_INFO = {
  headOffice: {
    title: "Head Office & Factory",
    address: "3-KM Kahna Kacha Road, Kahna, Lahore, Pakistan",
    phone: "+92-42-35978245",
    email: "info@variolineintercool.com",
  },
  helpline: "+92-311-54-99-999",
  salesOffices: [
    {
      city: "Lahore",
      address: "120-Temple Road, Abid Market",
      helpline: "+92-311-54-99-999",
    },
    {
      city: "Rawalpindi",
      address: "Varioline House, Faisal Colony, Main Airport Link Road",
      helpline: "+92-311-54-99-999",
    },
    {
      city: "Faisalabad",
      address: "P-70/A, East Canal Road, Near Caltex Pump",
      helpline: "+92-311-54-99-999",
    },
    {
      city: "Karachi",
      address: "Plot No 5/SB – 5 Abdullah Haroon Road",
      helpline: "+92-311-54-99-999",
    },
  ],
  socials: {
    facebook: "https://www.facebook.com/variolineintercool",
    linkedin: "https://www.linkedin.com/company/varioline-intercool-pakistan-pvt-ltd./",
  },
};

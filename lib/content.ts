// All site copy and data lives here. Edit this file to change text, links or images.

export type Img = { src: string; w: number; h: number; alt: string; caption?: string; /** Span the full gallery width. */ wide?: boolean };

export type Logo = {
  src: string;
  alt: string;
  w: number;
  h: number;
  /** 'dark' renders the logo black (white on dark panels); 'grey' keeps a crest-style mark in greyscale. */
  tone: 'dark' | 'grey';
};

export type Lockup = {
  lead?: string;
  logo: Logo;
  /** Event name set beside the logo, e.g. "BE GradEx 2026". */
  name?: string;
  nameFont?: 'hanken' | 'schibsted';
  detail?: string;
};

export type Section = { label: string; body: string[] };

export type Step = { n: string; title: string; body: string };

export type Project = {
  n: string;
  slug: string;
  title: string;
  /** Title split over two lines on the home page. */
  lines: [string, string?];
  kind: string;
  shortKind: string;
  year: string;
  /** Statement on the home page panel. */
  line: string;
  tools: string;
  context: string;
  lockup?: Lockup;
  note?: string;
  variant: 'image' | 'framework' | 'statement';
  side?: 'L' | 'R';
  panel?: Img & { focus?: string };
  figCaption: string;
  extras?: Img[];
  tile: { src?: string; bg: string; fg: string; line?: string };
  page: {
    lead: string;
    facts: [string, string][];
    hero?: Img;
    sections: Section[];
    gallery?: Img[];
    video?: { src: string; caption: string; w: number; h: number };
    quote?: string;
    /** A row of small studies, shown after the opening sections. */
    studies?: { label: string; items: Img[] };
    /** An interactive model of the project's logic, shown after the hero. */
    live?: { kind: 'congestion'; caption: string };
  };
};

export const LINKS = {
  github: 'https://github.com/JamesPetry',
  linkedin: 'https://www.linkedin.com/in/james-petry-4180973a3/',
  email: 'hello@jamesmarlin.au',
};

export const SITE = {
  name: 'James Petry',
  title: 'James Petry — Computational Designer',
  description:
    'James Petry, computational designer in Sydney. Agentic design tools, urban data and parametric systems built inside architectural practice.',
  // Set this to the real domain once the site is deployed.
  url: 'https://jamesmarlin.au',
};

export const LOGOS = {
  unsw: { src: '/logos/unsw-small.png', alt: 'UNSW Sydney', w: 66, h: 28, tone: 'grey' },
  dezeen: { src: '/logos/dezeen-crop.svg', alt: 'Dezeen', w: 54, h: 28, tone: 'dark' },
  hdr: { src: '/logos/hdr.svg', alt: 'HDR', w: 46, h: 25, tone: 'dark' },
  cox: { src: '/logos/cox-architecture.svg', alt: 'COX Architecture', w: 66, h: 17, tone: 'dark' },
  ptw: { src: '/logos/ptw-architects.svg', alt: 'PTW Architects', w: 51, h: 22, tone: 'dark' },
} satisfies Record<string, Logo>;

export const PROJECTS: Project[] = [
  {
    n: '01',
    slug: 'negotiating-design-agency',
    title: 'Negotiating Design Agency',
    lines: ['Negotiating', 'Design Agency'],
    kind: 'Graduate project — Agentic tooling',
    shortKind: 'Agentic tooling',
    year: '2026',
    line: 'An agentic tool framework developed in industry with practitioners from diverging workflows. It applies shared mental model theory to explore practitioner agency as complex workflows become further automated.',
    tools: 'Grasshopper, Rhino, BIM, LLM orchestration, Python, React',
    context: 'Graduate project',
    lockup: { logo: LOGOS.unsw, name: 'BE GradEx 2026', nameFont: 'schibsted', detail: 'Computational Design Award, winner' },
    variant: 'framework',
    figCaption: 'Framework v1 — the practitioner and the system build one shared model of the workflow',
    tile: { src: '/images/negotiating-design-agency/framework.png', bg: '#0F0F0F', fg: '#F4F4F2' },
    page: {
      lead: 'An agentic tool framework developed in industry with practitioners from diverging workflows. It applies shared mental model theory to explore practitioner agency as complex workflows become further automated.',
      facts: [
        ['Year', '2026'],
        ['Type', 'Graduate project, action design research'],
        ['Setting', 'A large multidisciplinary AEC firm, Sydney'],
        ['Tools', 'Grasshopper, Rhino, BIM, LLM orchestration, Python, React'],
        ['Recognition', 'UNSW BE GradEx 2026, Computational Design Award, winner · Graded HD · Presented at PTW Architects'],
      ],
      sections: [
        {
          label: 'The question',
          body: [
            'Every practice runs on workflows no commercial tool quite fits. Vibe coding puts tool-building within reach of practitioners, but a first prompt treated as a one-shot spec stops the moment the output drifts.',
            'Architecture can’t afford that: work leaves the office signed, against firm conventions and a record. So the question became how a practitioner and an agentic system build a shared picture of a workflow while the tool is being made.',
          ],
        },
        {
          label: 'The work',
          body: [
            'Three practitioners, three tools, built inside a large multidisciplinary AEC firm through cycles of build, intervene and evaluate: a conceptual façade generator in Grasshopper, a tool that turns tender documents into a project schedule, and an automated issue-and-archive tool for the model record.',
          ],
        },
      ],
    },
  },
  {
    n: '02',
    slug: 'congestion-intelligence',
    title: 'Congestion Intelligence',
    lines: ['Congestion', 'Intelligence'],
    kind: 'Urban data — Network analysis',
    shortKind: 'Urban data',
    year: '2026',
    line: 'A network-analysis tool that reads a city’s roads as a graph, locates where congestion forms, and validates each proposed intervention in traffic simulation before anything is built.',
    tools: 'Python, OSM, TomTom, SUMO',
    context: 'Urban Data studio',
    lockup: { lead: 'Featured in', logo: LOGOS.dezeen },
    variant: 'image',
    side: 'L',
    panel: { src: '/images/congestion-intelligence/panel.jpg', w: 1800, h: 1235, alt: 'Congestion Intelligence dashboard on a monitor' },
    figCaption: 'The monitoring dashboard',
    tile: { src: '/images/congestion-intelligence/panel.jpg', bg: '#F2F2F0', fg: '#141414' },
    page: {
      lead: 'A network-analysis tool that reads a city’s roads as a graph, locates where congestion forms, and validates each proposed intervention in traffic simulation before anything is built.',
      facts: [
        ['Year', '2026'],
        ['Role', 'Solo: proposal, data pipeline, machine learning, interface'],
        ['Context', 'UNSW Urban Data studio'],
        ['Tools', 'Python, OpenStreetMap, TomTom Traffic Flow, SUMO, graph analysis, machine learning'],
        ['Recognition', 'Featured in Dezeen'],
      ],
      live: {
        kind: 'congestion',
        caption: 'Fig. 02.0 — Live model: a simplified version of the tool’s logic. Streets slow as they near capacity. Widen a red street, or build a new crossing over the river, and watch traffic re-route.',
      },
      hero: { src: '/images/congestion-intelligence/dashboard.jpg', w: 1920, h: 1317, alt: 'The Congestion Intelligence dashboard on a monitor, with a study area over Hurstville, Penshurst and Mortdale in Sydney', caption: 'The dashboard, with a study area over Hurstville, Penshurst and Mortdale' },
      sections: [
        {
          label: 'The problem',
          body: [
            'Road networks designed decades ago now carry far more people than they were built for. Congestion Intelligence stops treating roads as fixed infrastructure and reads how traffic actually behaves, to find where the network can be improved.',
          ],
        },
        {
          label: 'The method',
          body: [
            'The road network becomes a weighted, directed graph: intersections are nodes, road segments are edges, and each edge carries volume, capacity and speed. Machine learning finds the bottlenecks.',
            'The system then proposes interventions, from signal retiming and turn restrictions to new links and one-way conversions, and tests each one in SUMO traffic simulation, before and after.',
          ],
        },
        {
          label: 'The tool',
          body: [
            'Draw a study area, run the pipeline, and the dashboard returns a congestion map, a ranked list of interventions and a written planning brief. Every saved scenario feeds a learning model, so the next round of recommendations is ranked on what has worked before.',
          ],
        },
      ],
    },
  },
  {
    n: '03',
    slug: 'product-aware',
    title: 'Product Aware',
    lines: ['Product', 'Aware'],
    kind: 'Practice tool — Semantic search',
    shortKind: 'Practice tool',
    year: '2025',
    line: 'A search platform for an architectural practice’s product library, organised around how designers describe material, finish and colour, with palettes and 3D previews generated directly from the results.',
    tools: 'Python, Next.js, hybrid search, Meshy',
    context: 'Industry partner project',
    lockup: { lead: 'Built for', logo: { ...LOGOS.cox, w: 79, h: 20 } },
    variant: 'image',
    side: 'R',
    panel: { src: '/images/product-aware/panel.jpg', w: 1800, h: 1350, alt: 'Product Aware search interface on a laptop' },
    figCaption: 'Search and palette view',
    tile: { src: '/images/product-aware/panel.jpg', bg: '#F2F2F0', fg: '#141414' },
    page: {
      lead: 'A search platform for an architectural practice’s product library, organised around how designers describe material, finish and colour, with palettes and 3D previews generated directly from the results.',
      facts: [
        ['Year', '2025'],
        ['Duration', '4 months'],
        ['Partner', 'COX Architecture, through UNSW'],
        ['Role', 'Schema refactor, semantic and hybrid search, image-to-3D generation, data visualisation, interface'],
        ['Tools', 'Python, Next.js, hybrid search, Meshy AI API'],
      ],
      hero: { src: '/images/product-aware/laptop-search.jpg', w: 2400, h: 1800, alt: 'Product Aware search results on a laptop', caption: 'Search results' },
      sections: [
        {
          label: 'The brief',
          body: [
            'Through UNSW, I evaluated COX Architecture’s existing product database, then redesigned it around the way designers actually describe what they need.',
          ],
        },
        {
          label: 'Search',
          body: [
            'Semantic search lets a designer describe a product in plain language and get context-aware results back. Hybrid search recommends close alternatives for quick comparison, and structured product cards bring sustainability data and specifications forward.',
          ],
        },
        {
          label: 'Palette and 3D',
          body: [
            'The palette builder pulls colours straight from product images, so designers can assemble multi-product palettes and export them as PDFs with swatches and values. Product images can also become 3D models on demand through the Meshy AI API.',
          ],
        },
        {
          label: 'Under the hood',
          body: [
            'I refactored the product schema, built the search and the data visualisation, and delivered a working web dashboard on the reformatted backend.',
          ],
        },
      ],
      gallery: [
        { src: '/images/product-aware/laptop-product.jpg', w: 2400, h: 1800, alt: 'A Product Aware product page with a 3D model preview', caption: 'Product page with 3D preview' },
        { src: '/images/product-aware/tablet-desk.jpg', w: 2400, h: 1800, alt: 'Product Aware on a tablet', caption: 'Search on tablet' },
        { src: '/images/product-aware/tablet-dark.jpg', w: 2400, h: 1800, alt: 'Product Aware results on a tablet', caption: 'Results grid' },
        { src: '/images/product-aware/palette.png', w: 1212, h: 1800, alt: 'An exported Product Aware colour palette with swatches and values', caption: 'Exported palette' },
      ],
    },
  },
  {
    n: '04',
    slug: 'urban-envelope',
    title: 'Urban Envelope',
    lines: ['Urban', 'Envelope'],
    kind: 'Parametric urbanism',
    shortKind: 'Parametric urbanism',
    year: '2026',
    line: 'A parametric urban-design workflow that generates streets, parcels and massing in a single pass, then evaluates access and visibility before any building is resolved.',
    tools: 'Grasshopper, DeCodingSpaces, Three.js',
    context: 'Dijkstra paths, ray-traced visibility',
    note: 'Grasshopper + web',
    variant: 'image',
    side: 'L',
    panel: { src: '/images/urban-envelope/panel.jpg', w: 1800, h: 1350, alt: 'Urban envelope planner interface on a laptop' },
    figCaption: 'The planner interface',
    tile: { src: '/images/urban-envelope/panel.jpg', bg: '#F2F2F0', fg: '#141414' },
    page: {
      lead: 'A parametric urban-design workflow that generates streets, parcels and massing in a single pass, then evaluates access and visibility before any building is resolved.',
      facts: [
        ['Year', '2026'],
        ['Duration', '3 months'],
        ['Tools', 'Grasshopper, Rhino, DeCodingSpaces, OpenStreetMap, Three.js'],
        ['Analysis', 'Dijkstra pathfinding, ray-traced visibility, isovists'],
      ],
      hero: { src: '/images/urban-envelope/planner.jpg', w: 2400, h: 1800, alt: 'The urban envelope planner: controls, a map and 3D massing', caption: 'The planner' },
      sections: [
        {
          label: 'The system',
          body: [
            'A fully parametric pipeline that generates a piece of city in one pass: OpenStreetMap boundaries, street network, parcel subdivision and building massing, built in Grasshopper with the DeCodingSpaces toolkit.',
          ],
        },
        {
          label: 'The analysis',
          body: [
            'Every scenario is tested before anything is drawn. Dijkstra pathfinding finds the shortest routes through the network, and ray tracing from points along each path reads how visible the surrounding buildings are. Centrality, path efficiency, height distribution and park-to-GFA ratio are measured every time.',
          ],
        },
        {
          label: 'The interface',
          body: [
            'A custom web dashboard talks to the Grasshopper script through JSON. Sliders and toggles drive the model live, a Three.js viewer shows the result in 3D, and a results page charts the metrics with heatmaps.',
          ],
        },
      ],
      gallery: [
        { src: '/images/urban-envelope/results.jpg', w: 2400, h: 1800, alt: 'The results dashboard with charts and a visibility heatmap', caption: 'Results dashboard' },
      ],
    },
  },
  {
    n: '05',
    slug: 'feltform',
    title: 'FeltForm',
    lines: ['FeltForm'],
    kind: 'Material systems — Acoustics',
    shortKind: 'Material systems',
    year: '2026',
    line: 'Acoustic panels folded from recycled PET felt, with the geometry of every fold calibrated through acoustic simulation.',
    tools: 'Grasshopper, Pachyderm, Python',
    context: 'Recycled PET felt',
    note: 'CODE3100',
    variant: 'image',
    side: 'R',
    panel: { src: '/images/feltform/panel.jpg', w: 1800, h: 816, alt: 'Acoustic simulation of a folded felt panel' },
    figCaption: 'Acoustic pressure field',
    tile: { src: '/images/feltform/panel.jpg', bg: '#F2F2F0', fg: '#141414' },
    page: {
      lead: 'Acoustic panels folded from recycled PET felt, with the geometry of every fold calibrated through acoustic simulation.',
      facts: [
        ['Year', '2026'],
        ['Course', 'UNSW CODE3100, conceptual design'],
        ['Material', 'Recycled PET felt, laser-scored to fold'],
        ['Tools', 'Grasshopper, Rhino, Pachyderm, Python, Figma'],
      ],
      video: { src: '/video/feltform-acoustic-loop.mp4', w: 1600, h: 726, caption: 'Pachyderm simulation: sound particles leave the source (red) and lose energy as they cross the room. The listener is the blue sphere.' },
      sections: [
        {
          label: 'The brief',
          body: [
            'Quiet a shared space without losing its light. Separate exhibition from presentation, keep every section under 60 kg and within 1.95 × 1.2 m, and have it stand on its own or brace against the concrete columns.',
          ],
        },
        {
          label: 'The system',
          body: [
            'Recycled PET felt, laser-scored so it folds into self-supporting forms. Each panel is both structure and absorber: creased edges fold together, and the negative space between them forms a waffle-like, sound-dampening structure.',
            'In Grasshopper the form runs surface, division, graph-driven extrusion, hollowing.',
          ],
        },
        {
          label: 'The testing',
          body: [
            'Every iteration went through Pachyderm acoustic simulation. One balanced reverberation against speech clarity; another cut reverberation the most by placing absorption where it counted.',
          ],
        },
      ],
      gallery: [
        { src: '/images/feltform/acoustic-01.jpg', w: 2560, h: 1160, alt: 'Acoustic simulation, start', caption: 'Simulation, start' },
        { src: '/images/feltform/acoustic-02.jpg', w: 2560, h: 1160, alt: 'Acoustic simulation, middle', caption: 'Simulation, middle' },
        { src: '/images/feltform/acoustic-03.jpg', w: 2560, h: 1160, alt: 'Acoustic simulation, end', caption: 'Simulation, end' },
      ],
    },
  },
  {
    n: '06',
    slug: 'agora-garden',
    title: 'Agora Garden',
    lines: ['Agora', 'Garden'],
    kind: 'Parametric redesign — Solar analysis',
    shortKind: 'Parametric redesign',
    year: '2024',
    line: 'A parametric reconstruction of Vincent Callebaut’s Agora Garden tower in Taipei, used to locate where photovoltaics perform best: along the outer roof edge of each floor.',
    tools: 'Grasshopper, Rhino, Ladybug',
    context: 'Panels perform best on each floor’s outer roof edge',
    note: 'After Vincent Callebaut',
    variant: 'image',
    side: 'L',
    panel: { src: '/images/agora-garden/panel.jpg', w: 1200, h: 2133, alt: 'Render of a white curving residential tower with planted balconies', focus: '50% 30%' },
    figCaption: 'The rebuilt tower',
    extras: [
      { src: '/images/agora-garden/radiation-floors.png', w: 783, h: 626, alt: 'Annual solar radiation on each floor slab of the tower, highest along the outer roof edges', caption: 'Radiation by floor' },
      { src: '/images/agora-garden/radiation-plan.png', w: 753, h: 634, alt: 'Annual solar radiation on the tower in plan, Taipei weather data', caption: 'Radiation in plan, Taipei' },
    ],
    tile: { src: '/images/agora-garden/panel.jpg', bg: '#F2F2F0', fg: '#141414' },
    page: {
      lead: 'A parametric reconstruction of Vincent Callebaut’s Agora Garden tower in Taipei, used to locate where photovoltaics perform best: along the outer roof edge of each floor.',
      facts: [
        ['Year', '2024'],
        ['Brief', 'Rebuild a landmark tower parametrically, then test it with environmental analysis'],
        ['After', 'Agora Garden, Taipei, by Vincent Callebaut Architectures'],
        ['Tools', 'Grasshopper, Rhino, Ladybug'],
      ],
      hero: { src: '/images/agora-garden/tower.jpg', w: 1350, h: 2400, alt: 'Render of the rebuilt tower: a white curving residential tower with planted balconies', caption: 'The rebuilt tower' },
      sections: [
        {
          label: 'The model',
          body: [
            'Vincent Callebaut’s Agora Garden in Taipei, rebuilt from scratch in Grasshopper: its twisting stacked floors, planted terraces and triangulated core.',
            'Every floor plate is driven by parameters rather than drawn, so the same definition can be pushed into variations, such as a tighter twist, without remodelling the tower.',
          ],
        },
        {
          label: 'The analysis',
          body: [
            'A Ladybug radiation study on a full year of Taipei weather data tested where photovoltaic panels would perform best. The outer roof edge of each floor received the most usable radiation, which points to panels that follow the tower’s stepped terrace edges rather than a single rooftop array.',
          ],
        },
      ],
      gallery: [
        { src: '/images/agora-garden/crown.jpg', w: 1920, h: 1080, alt: 'The tower’s crown: a triangulated steel core rising above stepped, planted terraces', caption: 'The crown and planted terraces' },
        { src: '/images/agora-garden/radiation-floors.png', w: 783, h: 626, alt: 'Annual solar radiation on each floor slab, highest along the outer roof edges', caption: 'Radiation by floor, kWh/m²' },
        { src: '/images/agora-garden/radiation-plan.png', w: 753, h: 634, alt: 'Annual solar radiation on the tower in plan', caption: 'Radiation in plan, Taipei, full year' },
        { src: '/images/agora-garden/dusk.jpg', w: 1440, h: 1800, alt: 'The rebuilt tower at dusk against a dark blue sky', caption: 'At dusk' },
        { src: '/images/agora-garden/crown-haze.jpg', w: 864, h: 1080, alt: 'Looking up at the curved terraces and diagrid of the upper floors', caption: 'Terraces and diagrid' },
      ],
      studies: {
        label: 'The parametric model',
        items: [
          { src: '/images/agora-garden/study-massing.jpg', w: 1377, h: 814, alt: 'White massing model of the tower’s stacked, rotating floor plates', caption: 'Massing' },
          { src: '/images/agora-garden/study-structure.jpg', w: 1377, h: 814, alt: 'Wireframe of the floor-plate structure in green', caption: 'Floor-plate structure' },
          { src: '/images/agora-garden/study-twist.jpg', w: 1377, h: 814, alt: 'A variation of the tower with a much tighter twist', caption: 'Variation: tighter twist' },
          { src: '/images/agora-garden/study-twist-structure.jpg', w: 1377, h: 814, alt: 'Wireframe of the twisted variation in red', caption: 'Variation, structure' },
        ],
      },
    },
  },
  {
    n: '07',
    slug: 'vertimoss',
    title: 'VertiMoss',
    lines: ['VertiMoss'],
    kind: 'Fabrication — Habitat',
    shortKind: 'Fabrication',
    year: '2024',
    line: 'A 3D-printed lattice that shelters the critically endangered Southern Corroboree Frog while re-establishing the moss its bog habitat depends on.',
    tools: 'Grasshopper, Voronoi lattice, wood-PLA',
    context: 'Habitat protection and restoration',
    note: '3D printed',
    variant: 'image',
    side: 'R',
    panel: { src: '/images/vertimoss/panel.jpg', w: 1600, h: 1600, alt: 'VertiMoss lattice habitat module' },
    figCaption: 'Lattice module',
    tile: { src: '/images/vertimoss/panel.jpg', bg: '#F2F2F0', fg: '#141414' },
    page: {
      lead: 'A 3D-printed lattice that shelters the critically endangered Southern Corroboree Frog while re-establishing the moss its bog habitat depends on.',
      facts: [
        ['Year', '2024'],
        ['Duration', '6 weeks'],
        ['Material', 'Biodegradable wood-PLA'],
        ['Tools', 'Grasshopper, Voronoi lattice, 3D printing'],
      ],
      hero: { src: '/images/vertimoss/moss-lattice.jpg', w: 1920, h: 1920, alt: 'A VertiMoss module covered in moss', caption: 'Module with moss established' },
      sections: [
        {
          label: 'The species',
          body: [
            'The Southern Corroboree Frog is critically endangered, and the alpine sphagnum moss bogs it depends on are in decline.',
          ],
        },
        {
          label: 'The habitat',
          body: [
            'VertiMoss is a parametric, 3D-printable habitat module. A customisable Voronoi lattice forms natural hollows and textured surfaces that hold moisture, grow sphagnum moss and give the frogs sheltered refuges from heat and predators.',
            'The lattice’s topology follows a sphagnum bog’s hills and hollows, so it holds peat and soil against erosion while the Voronoi pattern keeps it structurally sound. Sphagnum holds up to twenty times its weight in water; the perforated, textured print gives it something to anchor to, keeping the microclimate inside stable and humid.',
          ],
        },
        {
          label: 'Deployment',
          body: [
            'Printed in biodegradable wood-PLA, each module blends into the landscape and supports moss growth over the long term. It is low-cost and quick to make, so modules can be laid out across terrain to grow bog networks back and support the species’ recovery.',
            'Once placed, a module needs no maintenance, so the bog around it is left undisturbed. Printing leaves no offcuts, and the material is plant-derived.',
          ],
        },
      ],
      gallery: [
        { src: '/images/vertimoss/moss-top.jpg', w: 1920, h: 1920, alt: 'A VertiMoss module from above, with moss growing along the lattice', caption: 'From above' },
        { src: '/images/vertimoss/in-landscape.jpg', w: 1920, h: 1920, alt: 'A VertiMoss module placed in rocky alpine terrain', caption: 'In the landscape' },
        { src: '/images/vertimoss/lattice-bare.jpg', w: 1920, h: 1920, alt: 'The bare printed lattice before moss growth', caption: 'The printed lattice' },
        { src: '/images/vertimoss/lattice-detail.jpg', w: 1920, h: 1920, alt: 'Close-up of the textured lattice surface', caption: 'Surface detail' },
        { src: '/images/vertimoss/lattice-side.jpg', w: 1920, h: 1920, alt: 'The bare lattice from a low angle, showing the perforated surface of each strut', caption: 'Perforated struts, from low' },
        { src: '/images/vertimoss/moss-dark.jpg', w: 1920, h: 1920, alt: 'Render of a module fully covered in moss', caption: 'Moss established across the lattice' },
        { src: '/images/vertimoss/booklet.jpg', w: 2400, h: 1600, alt: 'The 3D-printed lattice module resting on the printed VertiMoss Habitat project booklet', caption: 'The printed module and project booklet', wide: true },
        { src: '/images/vertimoss/booklet-features.jpg', w: 1200, h: 1800, alt: 'Booklet spread titled Features: water retention, human interaction, frog interaction, mimics natural terrain, increased biodiversity, eco-friendly materials', caption: 'Booklet: features' },
        { src: '/images/vertimoss/booklet-drawings.jpg', w: 1200, h: 1800, alt: 'Booklet spreads with technical drawings of the lattice and the features page', caption: 'Booklet: technical drawings' },
      ],
    },
  },
  {
    n: '08',
    slug: 'shifting-horizons',
    title: 'Shifting Horizons',
    lines: ['Shifting', 'Horizons'],
    kind: 'Speculative urbanism',
    shortKind: 'Speculative urbanism',
    year: '2023',
    line: 'A speculative megacity conceived as impermanent, and the question beneath it: who verifies the work of the machines that build it?',
    tools: 'Speculative fiction, worldbuilding',
    context: 'Agentic conceptual city design',
    lockup: { logo: LOGOS.unsw, name: 'Luminocity 2023', nameFont: 'schibsted' },
    variant: 'statement',
    figCaption: 'Luminocity 2023',
    tile: { bg: '#E9E9E6', fg: '#141414', line: 'A city built to be impermanent' },
    page: {
      lead: 'A speculative megacity conceived as impermanent, and the question beneath it: who verifies the work of the machines that build it?',
      facts: [
        ['Year', '2023'],
        ['Type', 'Speculative fiction and worldbuilding'],
        ['Exhibited', 'UNSW Luminocity 2023'],
        ['Grade', 'HD'],
      ],
      quote: 'How can we ensure an unwavering commitment to safety standards if physical human inspection is absent?',
      sections: [
        {
          label: 'The city',
          body: [
            'The Circle is a near-future megacity, built entirely within a circle and designed around impermanent architecture. Every section is autonomous and can swap places as demand changes, so a residential district can become a commercial one.',
          ],
        },
        {
          label: 'The story',
          body: [
            'Hugo, an architect hired to work alongside the procedural 3D-printing construction team, watches the city built by drones, conveyor belts and generative AI, with robotic scans of each site before engineers are allowed in. Through him the project weighs efficiency against waste, and asks who is left to check the work.',
          ],
        },
        {
          label: 'Why it matters',
          body: [
            'In 2023, conceptual megacities were circulating across social media and the news, and The Line had begun construction. Shifting Horizons asked what AI-built cities could hold for the people who live in them.',
            'The same question, when a human should check what an automated system produces, became the centre of Negotiating Design Agency three years later.',
          ],
        },
      ],
    },
  },
];

export const FRAMEWORK_STEPS: Step[] = [
  { n: '00', title: 'Fix the output', body: 'Reworking results by hand once they arrive.' },
  { n: '01', title: 'Steer the process', body: 'Adjusting an editable step, like sliders exposing the values the model chose.' },
  { n: '02', title: 'State intent first', body: 'Answering fixed scope questions before anything is generated.' },
];

export const FRAMEWORK_STAGES: Step[] = [
  { n: '01', title: 'Propose', body: 'A model turns the practitioner’s request into a candidate.' },
  { n: '02', title: 'Resolve', body: 'The practitioner corrects it on an editable step, before anything downstream uses it.' },
  { n: '03', title: 'Check', body: 'The corrected version is validated against the schema and against what was asked for.' },
  { n: '04', title: 'Commit', body: 'A deterministic step turns the checked result into the deliverable.' },
];

export const ABOUT = {
  statement:
    'I build computational tools inside architectural practice, for the workflows no commercial software quite fits, and make them something a practitioner can trust.',
  // Replace with your own words. Leave empty ('') to hide the "Now" row.
  now: 'Your current status goes here: what you’re working on now, and what you’re open to next.',
  nowIsPlaceholder: true,
  toolkit: 'Grasshopper, Rhino, Python, Next.js, Three.js, SUMO, Ladybug, Pachyderm',
  portrait: { src: '/images/about/portrait.jpg', w: 960, h: 1200, alt: 'James Petry in graduation gown and cap, in front of an ivy wall', caption: 'Graduation, UNSW Sydney' },
  atWork: { src: '/images/about/at-work.jpg', w: 900, h: 1200, alt: 'James Petry presenting “Vibe Coding in the AEC Industry: a 10-week journey” at HDR', caption: 'Presenting at HDR' },
};

export const RECORD: { logo: Logo; what: string; project: string; year: string; href?: string }[] = [
  { logo: LOGOS.unsw, what: 'BDes Computational Design, with Distinction', project: 'Degree', year: '2026' },
  { logo: LOGOS.unsw, what: 'Computational Design Award, winner', project: 'BE GradEx 2026', year: '2026', href: '/work/negotiating-design-agency' },
  { logo: LOGOS.dezeen, what: 'Featured', project: 'Congestion Intelligence', year: '2026', href: '/work/congestion-intelligence' },
  { logo: LOGOS.ptw, what: 'Presented the framework', project: 'Negotiating Design Agency', year: '2026', href: '/work/negotiating-design-agency' },
  { logo: LOGOS.hdr, what: 'Worked with', project: 'Graduate project', year: '2026' },
  { logo: LOGOS.cox, what: 'Built for', project: 'Product Aware', year: '2025', href: '/work/product-aware' },
  { logo: LOGOS.unsw, what: 'Exhibited at Luminocity', project: 'Shifting Horizons', year: '2023', href: '/work/shifting-horizons' },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);

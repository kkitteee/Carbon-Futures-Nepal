import { 
  ServiceArea, 
  OperatingPillar, 
  LifecycleStep, 
  TeamMember, 
  InsightArticle 
} from '../types';

export const COMPANY_INFO = {
  name: 'Nepal Carbon Futures Pvt. Ltd.',
  shortName: 'Nepal Carbon Futures',
  logo: '/logo.png',
  est: '2025',
  location: 'Buddhanagar, Kathmandu, Nepal',
  email: 'info@nepalcarbonfutures.com',
  phone: '+977 1 4782910',
  tagline: 'High-integrity carbon projects for a low-carbon, climate-resilient Nepal',
  heroSubhead: 'High-integrity carbon projects for a low-carbon, climate-resilient Nepal — built with governments, communities, and financial institutions.',
};

export const FOUNDER_DATA: TeamMember = {
  name: 'Bikash Adhikari',
  title: 'Lead, Nepal Carbon Futures',
  initials: 'BA',
  image: '/public/bikash-adhikari.png',
  experience: '15+ Years in Renewable Energy, Climate Change & Sustainable Development',
  bio: "Bikash has been working in Nepal's clean energy and climate work for the last 15 years, from biogas research to national programs to finally establishing his own businesses. He is a graduate of the Asian Institute of Technology, with a Master's in Energy Management. In the process, he has worked with various agencies such as HomeBiogas and the Alternative Energy Promotion Center in a wide range of areas, from access to rural energy to sustainable development planning. Through everything, there is a consistent emphasis on making climate finance and policy into projects that are built. He now applies his expertise to his work at Nepal Carbon Futures.",
  expertise: [],
  timeline: [
    {
      period: '2023 – Present',
      role: 'Managing Director',
      organization: 'Center for Quality Practices and Research',
      description: 'Directing research, standard compliance, and institutional capacity frameworks for climate and sustainable development initiatives across Nepal.'
    },
    {
      period: '2019 – 2022',
      role: 'Country Director',
      organization: 'HomeBiogas Nepal',
      description: 'Spearheaded national operations and commercial rollouts of innovative household and commercial biogas digesters, converting organic waste to clean domestic energy.'
    },
    {
      period: '2018 – 2019',
      role: 'Managing Director',
      organization: 'Sustainable and Resilient Ideas',
      description: 'Advised local governments and private enterprises on climate-resilient infrastructure, low-emission strategies, and renewable project modeling.'
    },
    {
      period: '2015 – 2017',
      role: 'Consultant',
      organization: 'AEPC / National Rural & Renewable Energy Programme (NRREP)',
      description: 'Contributed technical advisory for alternative energy expansion, monitoring protocols, and rural energy subsidies under the Alternative Energy Promotion Centre.'
    },
    {
      period: 'Career Inception',
      role: 'R&D Specialist & Technical Lead',
      organization: 'Nepal Biogas Promotion Association (NBPA)',
      description: 'Conducted grassroots research and development in anaerobic digestion and household biomass optimization, establishing the technical foundation for Nepal’s clean cooking transition.'
    }
  ]
};

export const SERVICE_AREAS: ServiceArea[] = [
  {
    id: 'climate-impact',
    title: 'Climate Impact & Decarbonization',
    shortDesc: 'Quantifiable emissions reductions and removals tailored to institutional supply chains and national targets.',
    fullDesc: 'We create and execute projects that tackle, prevent or eliminate GHGs consistent with global climate objectives. We support our clients and partners in decarbonising their value chains by the implementation of verified, high-quality carbon projects, including nature-based approaches. Each project is tailored to be quantified against well-established international standards, allowing for additionality and long-term climate benefits.',
    iconName: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Lush mountain landscape representing carbon capture and climate resilience in Nepal',
    keyAspects: [
      'Supply chain emissions accounting and baseline modeling',
      'High-integrity Article 6 & voluntary market project origination',
      'Digital MRV (Measurement, Reporting, and Verification) protocols',
      'Cross-sectoral decarbonization roadmap development'
    ],
    coBenefits: [
      'Preservation of delicate Himalayan ecological zones',
      'Enhanced resilience against climate hazards and flash floods',
      'Transparent reporting for global compliance and institutional investors'
    ],
    sdgs: [
      { number: 13, label: 'Climate Action' },
      { number: 9, label: 'Industry & Innovation' },
      { number: 17, label: 'Partnerships for the Goals' }
    ],
    methodologies: ['International Carbon Standards', 'Article 6.2/6.4 Mechanisms']
  },
  {
    id: 'clean-energy',
    title: 'Clean & Waste-to-Energy Solutions',
    shortDesc: 'Converting organic biomass and municipal waste into clean energy, reducing methane and displacing fossil fuels.',
    fullDesc: 'We develop and realize clean energy and waste-to-energy solutions that convert organic waste into renewable energy. In rural and peri-urban areas of Nepal, where biomass and agricultural waste are plentiful but rarely handled, these systems serve multiple purposes: they eliminate the harmful pollution and intense emissions from open burning or decomposition, and provide communities and small businesses with a dependable, sustainable source of energy, as well as a valuable organic bioslurry rich in nutrients.',
    iconName: 'Zap',
    image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Clean energy technology and sustainable rural power solutions',
    keyAspects: [
      'Commercial and household anaerobic biogas digester networks',
      'Agricultural residue-to-fuel conversion and biochar production',
      'Methane avoidance in municipal and agro-processing facilities',
      'Displacement of imported LPG, diesel generators, and firewood'
    ],
    coBenefits: [
      'Elimination of indoor air pollution from traditional open hearths',
      'Generation of high-potency bio-fertilizer replacing synthetic chemicals',
      'Local technical jobs in system construction, operations, and maintenance'
    ],
    sdgs: [
      { number: 7, label: 'Affordable & Clean Energy' },
      { number: 11, label: 'Sustainable Cities & Communities' },
      { number: 12, label: 'Responsible Consumption & Production' }
    ],
    methodologies: ['AMS-III.D (Methane Recovery)', 'AMS-I.E (Thermal Energy for Users)']
  },
  {
    id: 'regenerative-agriculture',
    title: 'Regenerative Agriculture',
    shortDesc: 'Restoring soil organic carbon, crop yields, and farmer prosperity across the Terai and mid-hill terrains.',
    fullDesc: 'We partner with farmers to implement soil regeneration principles, such as crop rotation, no tillage, organic inputs, biochar soil enhancement, and agroforestry methods that work for small-scale farmers in hill and Terai farming systems in Nepal. This means two things: better soil fertility, water retention, and biodiversity in the long term; and more robust and sustainable livelihoods for the farmers we support.',
    iconName: 'Sprout',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Terraced agriculture and green farming fields in Nepal',
    keyAspects: [
      'Soil Organic Carbon (SOC) sequestration through cover cropping',
      'Integration of biochar and organic bio-slurry as soil amendments',
      'Agroforestry intercropping with native fruit, nut, and timber trees',
      'Reduced chemical fertilizer dependency and improved water infiltration'
    ],
    coBenefits: [
      'Resistance against seasonal droughts and soil erosion on hillsides',
      'Diversified farmer income through agroforestry cash crops',
      'Direct carbon credit revenue sharing channeled to farmer cooperatives'
    ],
    sdgs: [
      { number: 2, label: 'Zero Hunger' },
      { number: 15, label: 'Life on Land' },
      { number: 8, label: 'Decent Work & Economic Growth' }
    ],
    methodologies: ['VM0042 (Agricultural Land Management)', 'Soil Organic Carbon Frameworks']
  },
  {
    id: 'reforestation',
    title: 'Reforestation & Landscape Restoration',
    shortDesc: 'Restoring native ecosystems, stabilizing degraded watersheds, and creating durable community forest carbon sinks.',
    fullDesc: "We back reforestation on a large scale, especially of degraded forest land, most of which is also used for the long-term storage of carbon, for biodiversity, and as a protection of downstream communities' water supplies. Also, reforestation is where the community benefits the most, as jobs are created in the planting and upkeep of forests, and forest stewardship is maintained through long-term arrangements.",
    iconName: 'Trees',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Lush forested hills and community forestry landscapes in Nepal',
    keyAspects: [
      'Native multi-species afforestation and reforestation (ARR)',
      'Community Forest User Group (CFUG) co-management frameworks',
      'Watershed buffer zone enrichment and landslide mitigation',
      'Satellite and drone-based continuous canopy monitoring'
    ],
    coBenefits: [
      'Protection of endangered Himalayan flora and fauna corridors',
      'Secured water tables and clean water supplies for downstream villages',
      'Sustainable non-timber forest products (NTFPs) and local employment'
    ],
    sdgs: [
      { number: 15, label: 'Life on Land' },
      { number: 6, label: 'Clean Water & Sanitation' },
      { number: 1, label: 'No Poverty' }
    ],
    methodologies: ['VM0007 (REDD+ Methodology Framework)', 'AR-ACM0003 (Afforestation and Reforestation)']
  }
];

export const OPERATING_PILLARS: OperatingPillar[] = [
  {
    id: 'transparency',
    title: 'Transparency & Accountability',
    subtitle: 'First in Everything We Do',
    description: 'Transparency and accountability come first, in everything we do. It doesn’t matter which part of our work you’re involved in, you’ll always be able to see how a project is going, how money is being used, and how the results are checked and verified.',
    iconName: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Verified field monitoring and transparent reporting in Nepal',
    bulletPoints: [
      'Visible project tracking and milestone verification',
      'Transparent accounting of all mobilized capital and expenditures',
      'Open results checking and robust independent verification'
    ]
  },
  {
    id: 'strategic-partnerships',
    title: 'Strategic Partnerships',
    subtitle: 'Cross-Sector Growth',
    description: 'We team up with companies, government bodies, NGOs, and financial institutions to help climate projects grow and reach further.',
    iconName: 'Globe2',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Cross-sector strategic climate partnership session in Nepal',
    bulletPoints: [
      'Teaming up with forward-thinking enterprises and NGOs',
      'Coordinating with government bodies and financial institutions',
      'Expanding project reach and accelerating national climate impact'
    ]
  },
  {
    id: 'ppp',
    title: 'Public-Private Partnerships (PPP)',
    subtitle: 'Equitable Collaboration',
    description: 'We bring government and private partners together on the same project, so the work and the benefits are shared fairly between them.',
    iconName: 'Handshake',
    image: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Public-private partnership consultation with local stakeholders in Nepal',
    bulletPoints: [
      'Uniting government authorities with private sector investors',
      'Structured distribution of responsibilities and risk-sharing',
      'Fair, transparent benefit-sharing with local communities'
    ]
  },
  {
    id: 'capacity-building',
    title: 'Capacity Building',
    subtitle: 'Local Technical Capability',
    description: 'We train local people and local organizations so they can run and maintain a project on their own, long after we’ve stepped back.',
    iconName: 'GraduationCap',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Local capacity building and participatory agroforestry training in Nepal',
    bulletPoints: [
      'Hands-on technical training for community forest users and farmers',
      'Equipping local groups to manage day-to-day operations',
      'Long-term operational independence and community empowerment'
    ]
  },
  {
    id: 'sustainability',
    title: 'Long-Term Sustainability',
    subtitle: 'Durable Local Institutions',
    description: 'We help build local ownership and stronger local institutions, so a project’s impact keeps going well after it’s finished.',
    iconName: 'Sprout',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Protected community forests and sustainable mountain ecology in Nepal',
    bulletPoints: [
      'Fostering genuine local ownership and community pride',
      'Strengthening grassroot governance and local institutions',
      'Ensuring climate and economic benefits endure for generations'
    ]
  },
  {
    id: 'climate-finance',
    title: 'Climate Finance Mobilization',
    subtitle: 'Actionable Ground Funding',
    description: 'We help bring in funding from investors, carbon markets, and development partners to pay for real work on the ground.',
    iconName: 'TrendingUp',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    imageAlt: 'Himalayan mountain ridges and ecological corridors receiving climate finance',
    bulletPoints: [
      'Connecting projects directly with global carbon markets and investors',
      'Securing catalytic capital from development finance partners',
      'Channeling funds directly into tangible on-the-ground action'
    ]
  }
];

export const PROJECT_LIFECYCLE: LifecycleStep[] = [
  {
    step: 1,
    phase: 'Phase 01',
    title: 'Feasibility & Baseline Assessment',
    description: 'Rigorous geographic, social, and technical scoping. We evaluate land tenure, historical biomass data, emissions baseline, and local community consent.',
    deliverables: ['Pre-feasibility study', 'Baseline carbon modeling', 'Stakeholder risk analysis'],
    standards: 'IPCC Tier 2/3 Guidelines'
  },
  {
    step: 2,
    phase: 'Phase 02',
    title: 'Stakeholder Consultation & FPIC',
    description: 'Conducting Free, Prior, and Informed Consent (FPIC) with local communities, women’s cooperatives, and municipal governments to guarantee shared ownership.',
    deliverables: ['FPIC documentation', 'Benefit-sharing charter', 'Municipal MoU'],
    standards: 'CCB Standards & Social Safeguards'
  },
  {
    step: 3,
    phase: 'Phase 03',
    title: 'PDD Formulation & Standard Selection',
    description: 'Drafting the comprehensive Project Design Document (PDD) aligned with recognized carbon standards and Article 6 methodologies.',
    deliverables: ['Detailed Project Design Document', 'Monitoring Plan', 'Additionality Matrix'],
    standards: 'UNFCCC & International Standards'
  },
  {
    step: 4,
    phase: 'Phase 04',
    title: 'Validation & Official Registration',
    description: 'Engaging accredited independent Validation & Verification Bodies (VVBs) for field audits, public commentary, and registry formalization.',
    deliverables: ['VVB Validation Report', 'National DNA Approval', 'Official Registry Listing'],
    standards: 'ISO 14064-2 & National DNA'
  },
  {
    step: 5,
    phase: 'Phase 05',
    title: 'Implementation & Digital MRV',
    description: 'Deploying technology, distributing clean energy assets or seedlings, and executing ongoing digital Measurement, Reporting, and Verification.',
    deliverables: ['Annual Monitoring Reports', 'Remote Sensing Imagery', 'Community Field Logs'],
    standards: 'dMRV IoT & Satellite Audits'
  },
  {
    step: 6,
    phase: 'Phase 06',
    title: 'Credit Issuance & Equitable Distribution',
    description: 'Final issuance of carbon credits and execution of automated, transparent benefit-sharing payouts to local communities and project partners.',
    deliverables: ['Issued Verifiable Credits', 'Community Payout Audits', 'Annual Impact Statement'],
    standards: 'Accredited International Registries'
  }
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'understanding-carbon-markets-nepal',
    title: 'High-Integrity Nature-Based Solutions: Unlocking Nepal’s Carbon Potential',
    slug: 'understanding-carbon-markets-nepal',
    category: 'Carbon Markets',
    author: 'Bikash Adhikari',
    authorRole: 'Lead, Nepal Carbon Futures',
    date: 'May 2025',
    readTime: '6 min read',
    featuredImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    summary: 'How Nepal can move beyond speculative credits to build globally recognized, high-integrity carbon removal projects across its unique topography.',
    tags: ['Carbon Markets', 'Nature-Based Solutions', 'Nepal Terai & Hills', 'Integrity'],
    content: [
      'Nepal sits at an extraordinary ecological crossroads. Stretching from the sub-tropical Terai plains at barely 60 meters above sea level to the highest peaks of the Himalayas, our nation contains some of the world’s most biologically productive and carbon-dense landscapes. Yet, for decades, much of this natural endowment has remained disconnected from high-integrity international climate finance.',
      'As international voluntary and compliance markets undergo a necessary flight to quality—demanding rigorous additionality, real permanence, and robust community safeguards—Nepal has a historic opportunity. The era of low-cost, unverified avoidance claims is ending. Buyers, sovereign governments, and institutional funds are paying premium values for tangible, measurable carbon removals.',
      'At Nepal Carbon Futures, we believe the foundation of high-integrity projects rests on three non-negotiables: precise digital MRV grounded in empirical ground-truthing, deep public-private partnership with local Community Forest User Groups (CFUGs), and an uncompromising commitment to transparent benefit distribution.',
      'By establishing institutional frameworks that combine community ownership with international standard alignment and Article 6, Nepal can build a resilient green economy that funds forest stewardship and regenerative farming for generations to come.'
    ]
  },
  {
    id: 'article-6-and-nepal-ndc',
    title: 'Article 6 & Nepal’s NDC: How Public-Private Partnerships Bridge the Climate Gap',
    slug: 'article-6-and-nepal-ndc',
    category: 'Policy & NDCs',
    author: 'Nepal Carbon Futures Research',
    authorRole: 'Policy & Climate Finance Division',
    date: 'April 2025',
    readTime: '8 min read',
    featuredImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    summary: 'Analyzing the implementation pathways for Internationally Transferred Mitigation Outcomes (ITMOs) under Paris Agreement Article 6 in Nepal.',
    tags: ['Article 6.2', 'NDCs', 'Public-Private Partnership', 'Climate Policy'],
    content: [
      'Nepal’s Second Nationally Determined Contribution (NDC) outlines ambitious decarbonization targets across forestry, energy, transport, and agriculture. However, achieving net-zero emissions by 2045 requires an estimated $46 billion in climate investments—capital that domestic public budgets cannot provide alone.',
      'This is where Article 6 of the Paris Agreement becomes pivotal. Through bilateral Article 6.2 agreements and the Article 6.4 crediting mechanism, Nepal can authorize Internationally Transferred Mitigation Outcomes (ITMOs), enabling international governments and entities to co-finance capital-intensive green infrastructure in exchange for high-integrity credits.',
      'However, navigating corresponding adjustments and ensuring projects genuinely go beyond unconditional NDC baselines requires technical expertise and strong institutional coordination. A purely public approach moves too slowly; a purely private approach risks failing community safeguards.',
      'Public-Private Partnerships (PPPs) offer the pragmatic middle path. By aligning municipal governments with agile project developers and international standards, Nepal can de-risk climate capital and accelerate nationwide energy transitions.'
    ]
  },
  {
    id: 'biogas-and-waste-to-energy',
    title: 'From Organic Waste to Clean Energy: Transforming Rural Livelihoods through Biogas',
    slug: 'biogas-and-waste-to-energy',
    category: 'Clean Energy',
    author: 'Bikash Adhikari',
    authorRole: 'Lead, Nepal Carbon Futures',
    date: 'March 2025',
    readTime: '5 min read',
    featuredImage: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    summary: 'Drawing from 15+ years of rural energy experience, an analysis of how anaerobic digestion solves clean cooking and waste management simultaneously.',
    tags: ['Biogas', 'Waste-to-Energy', 'Clean Cooking', 'Methane Avoidance'],
    content: [
      'In rural and peri-urban Nepal, hundreds of thousands of tons of organic biomass and livestock waste are either left to decompose in open pits—emitting potent methane into the atmosphere—or burned in traditional cookstoves that generate dangerous indoor particulate pollution.',
      'Modern anaerobic digestion changes this equation completely. By capturing organic waste in hermetically sealed biodigesters, we prevent fugitive methane emissions while producing clean, pressurized biogas for cooking and electricity generation.',
      'The secondary output—nutrient-dense bio-slurry—serves as an organic, mineral-rich alternative to imported synthetic fertilizers. In our field deployments, smallholder farmers utilizing bio-slurry reported up to 25% increases in vegetable yields and substantial reductions in annual farming expenses.',
      'When carbon finance is introduced to subsidize the upfront equipment costs, household biogas becomes accessible to low-income families, yielding immediate health, environmental, and financial dividends.'
    ]
  },
  {
    id: 'why-we-founded-nepal-carbon-futures',
    title: 'Why We Founded Nepal Carbon Futures: Bridging Communities, Science, and Global Markets',
    slug: 'why-we-founded-nepal-carbon-futures',
    category: 'Founding Vision',
    author: 'Bikash Adhikari',
    authorRole: 'Lead, Nepal Carbon Futures',
    date: 'February 2025',
    readTime: '5 min read',
    featuredImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    summary: 'A personal perspective on why high-integrity climate solutions in Nepal must start from trusted relationships on the ground.',
    tags: ['Founding Story', 'Vision', 'Leadership', 'Kathmandu'],
    content: [
      'Throughout my 15 years working across Nepal’s renewable energy and sustainable development sectors, I witnessed a recurring gap. On one hand, global markets and climate funds are searching for genuine, permanent nature-based and waste-to-energy solutions. On the other hand, grassroots Nepali communities and local enterprises have the land, biomass, and dedication, but lack the specialized project design, certification frameworks, and bridge capital to participate.',
      'Nepal Carbon Futures was founded in 2025 to close that exact gap. We are not a distant brokerage; we are an on-the-ground project developer operating from Kathmandu with roots in the fields, forests, and research institutions of this country.',
      'We believe that the only carbon projects worth building are those where the community who protects the forest or manages the soil is an equal partner in the value created. That is the standard we hold ourselves to, and the invitation we extend to our partners worldwide.'
    ]
  }
];

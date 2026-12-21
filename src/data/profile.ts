import deckhandPhoto from '../assets/optimized/Deckhandphoto-1600.webp'
import captainInTrainingPhoto from '../assets/optimized/CaptianinTraining-1600.webp'
import sayvilleFerryEmpressPhoto from '../assets/optimized/SayvilleFerryServiceFireIslandEmpress-1600.webp'
import coastlineFreightSeahorsePhoto from '../assets/optimized/CoastlinefreightFireIsalndSeahorse-1600.webp'
import coastlineFreightHelmPhoto from '../assets/optimized/CoastlineFreightTomWeikathelmofFireIslandSehorse-1600.webp'
import callOfDoodyPhoto from '../assets/optimized/CallofDoodyPumpingoutBoat-1600.webp'
import cubesatReflowPhoto from '../assets/optimized/CubesatReflowSolderedOresatbaord-1600.webp'
import cubesatSmdPastePhoto from '../assets/optimized/CubesatPlacingSMDonSolderpasteonOresatBoard-1600.webp'
import cubesatGroupPhoto from '../assets/optimized/CubesatGroupphotoatShowcase-1600.webp'
import cubesatFramePhoto from '../assets/optimized/Cubesat3DprintedFrame-1600.webp'
import fpvAssemblingPhoto from '../assets/optimized/FPVDroneassemblingelectronicstoframe-1600.webp'
import fpvBetaflightPhoto from '../assets/optimized/FPVDroneInstallingbetaflightfirmware-1600.webp'
import fpvAntennaTrackerFrontPhoto from '../assets/optimized/FPVAntennaTrackerFrontIso-1600.webp'
import fpvAntennaTrackerBackPhoto from '../assets/optimized/FPVAntennaTrackerBackIso-1600.webp'
import fpvAntennaTrackerSidePhoto from '../assets/optimized/FPVAntennaTrackerSideView-1600.webp'
import antennaTrackerPcbRenderPhoto from '../assets/optimized/AntennaTrackerPCBRender-1600.webp'
import antennaTrackerPcbLayoutPhoto from '../assets/optimized/AntennaTrackerPCBLayout-1600.webp'
import antennaTrackerSchematicPhoto from '../assets/optimized/AntennaTrackerSchematic-1600.webp'
import aresCfdPhoto from '../assets/optimized/ARESUAVCFDModel-1600.webp'
import aresStructurePhoto from '../assets/optimized/ARESUAVBuiltStructure-1600.webp'
import aresExplodedViewPhoto from '../assets/optimized/ARESUAVexplodedviewofStructure-1600.webp'
import saeMovingPlanePhoto from '../assets/optimized/SAEAeroMovingPlaneCompetitionday-1600.webp'
import saeGroupPhoto from '../assets/optimized/SAEAeroGroupPicturecompetitionday-1600.webp'
import saeFullGroupPhoto from '../assets/optimized/SAEAeroFullGroupphotoAfterFlight-1600.webp'
import locIrisDryfitAssemblyPhoto from '../assets/optimized/LocIrisDryfitAssembly-1600.webp'
import locIrisFinFiberglassingPhoto from '../assets/optimized/LocIrisFinFiberglassing-1600.webp'
import locIrisMotorMountAssemblyPhoto from '../assets/optimized/LocIrisMotorMountAssemblyPostEpoxy-1600.webp'
import locIrisLaunchPadPhoto from '../assets/optimized/LocIrisLaunchPad-1600.webp'
import locIrisLaunchVideoPoster from '../assets/optimized/LocIrisLaunchVideoPoster-1600.webp'
import locIrisRecoveryPhoto from '../assets/optimized/LocIrisRecovery-1600.webp'
import robotArmCADPhoto from '../assets/optimized/RobotArmCADModel-1600.webp'
import robotArmBuildPhoto from '../assets/optimized/RobotArm-1600.webp'
import robotArmControlPhoto from '../assets/optimized/RobotArmDuetBoardwithRaspberryPi-1600.webp'
import portfolioCoverPhoto from '../assets/optimized/PortfolioWebsiteCoverpage-1600.webp'
import portfolioProjectsPhoto from '../assets/optimized/PortfolioWebsiteProjects-1600.webp'
import portfolioMobilePhoto from '../assets/optimized/PortfolioWebsiteMobile-1600.webp'
import portfolioBackendPhoto from '../assets/optimized/PortfolioWebsiteSampleBackendscreenshotwithcodex-1600.webp'
import menziMuckOverviewDrawingPhoto from '../assets/optimized/MenziMuckoverviewDrawing-1600.webp'
import menziMuckClawDrawingPhoto from '../assets/optimized/MenziMuckClawDrawing-1600.webp'
import gimbalFrontIsoPhoto from '../assets/optimized/Gimbal_Front_Iso-1600.webp'
import gimbalBackIsoPhoto from '../assets/optimized/Gimbal_Back_Iso-1600.webp'
import gimbalFrontSquarePhoto from '../assets/optimized/Gimbal_Front_Square-1600.webp'
import cadHandoffHomepagePhoto from '../assets/optimized/CAD-Handoff_Homepage-1600.webp'
import cadHandoffTreePhoto from '../assets/optimized/Example_Tree-1600.webp'
import ipsTunnelModelPhoto from '../assets/optimized/Tunnel_Model-1600.webp'
import ipsTunnelAnalysisPhoto from '../assets/optimized/Tunnel_Analysis-1600.webp'
import ipsConceptAssemblyPhoto from '../assets/optimized/IPSConceptAssembly-1600.webp'
import ipsConcept4IsoPhoto from '../assets/optimized/IPSConcept4Iso-1600.webp'
import ipsConcept4TunnelFrontPhoto from '../assets/optimized/IPSConcept4TunnelFront-1600.webp'
import ipsConcept4TunnelTopPhoto from '../assets/optimized/IPSConcept4TunnelTop-1600.webp'
import ipsConcept4TunnelDetailPhoto from '../assets/optimized/IPSConcept4TunnelDetail-1600.webp'
import ipsConcept4PayloadCradlePhoto from '../assets/optimized/IPSConcept4PayloadCradle-1600.webp'
import ipsConcept3TunnelFrontPhoto from '../assets/optimized/IPSConcept3TunnelFront-1600.webp'
import ipsConcept3SidePhoto from '../assets/optimized/IPSConcept3Side-1600.webp'
import ipsConcept3TunnelIsoPhoto from '../assets/optimized/IPSConcept3TunnelIso-1600.webp'
import ipsTunnelFloorFEAPhoto from '../assets/optimized/IPSTunnelFloorFEA-1600.webp'
import ipsInitialConceptSketchPhoto from '../assets/optimized/IPSInitialConceptSketch-1600.webp'

export type ProjectCategory =
  | 'Defense'
  | 'UAS'
  | 'RF Design'
  | 'Mechatronics'
  | 'Manufacturing'
  | 'Computer Vision'
  | 'Software'
  | 'Mechanical Design'

export interface Person {
  name: string
  badge: string
  secondaryBadge: string
  summary: string
  citizenship: string
  location: string
}

export interface LinkItem {
  label: string
  href: string
  value: string
}

export interface SkillGroup {
  title: string
  icon: string
  items: string[]
}

export interface ExperienceItem {
  company: string
  companyUrl?: string
  image?: string
  imageAlt?: string
  role: string
  location: string
  type: string
  dates: string
  bullets: string[]
  gallery?: Array<{ src: string; alt: string }>
}

export interface ProjectItem {
  slug: string
  title: string
  role: string
  organization: string
  dates: string
  cardDates?: string
  description: string
  overview: string
  bullets: string[]
  fullDetails: string[]
  categories: ProjectCategory[]
  tags: string[]
  visual: string
  stepPreviewPlaceholder?: boolean
  modelPath?: string
  modelCaption?: string
  previousModels?: Array<{
    path: string
    caption: string
    rotationDegrees?: number
    rotationXDegrees?: number
    viewAxisRotationDegrees?: number
    cameraPosition?: [number, number, number]
  }>
  bomPdf?: {
    path: string
    title: string
    description: string
  }
  modelRotationDegrees?: number
  modelRotationXDegrees?: number
  modelViewAxisRotationDegrees?: number
  modelCameraPosition?: [number, number, number]
  modelUpAxis?: 'y' | 'z'
  coverImage?: string
  coverCompanion?: { src: string; alt: string; caption?: string }
  coverAlt?: string
  coverPosition?: string
  coverFit?: 'cover' | 'contain'
  coverScale?: number
  media?: Array<{ src: string; alt: string; caption: string; layout?: 'portrait' | 'landscape'; thumbnailFit?: 'cover' | 'contain'; thumbnailScale?: number; videoSrc?: string }>
  mediaPlaceholders?: string[]
  subtitle?: string
  links?: Array<{ label: string; href: string; variant?: 'primary' | 'secondary' }>
  status?: string
  statusTone?: 'complete'
  roadmap?: {
    nav: string
    eyebrow: string
    title: string
    intro: string
    items: Array<{ title: string; description: string }>
  }
  walkthrough?: Record<string, { title: string; text: string }>
  engineeringCaseStudy?: {
    sponsor: string
    teamSize: string
    budget: string
    phase: string
    challenge: string
    requirements: Array<{ title: string; description: string }>
    process: Array<{ title: string; description: string }>
    currentStep?: number
    concept: {
      summary: string
      elements: Array<{ title: string; description: string }>
    }
    tools: string[]
    currentStatus: string
    nextSteps: string[]
    finalDeliverables: string[]
    disclaimer: string
  }
  technicalCaseStudy?: {
    objective: string
    currentStatus?: string
    specifications: Array<{ label: string; value: string }>
    architecture: Array<{ title: string; description: string }>
    designSections: Array<{ title: string; items: string[] }>
    challenges: Array<{ challenge: string; response: string }>
    results: string[]
    tools: string[]
  }
  story?: {
    problem: string
    solution: string
    workflow: Array<{ title: string; description: string; tone: 'primary' | 'active' | 'merged' }>
    featureGroups: Array<{ title: string; items: string[] }>
    architecture: Array<{ title: string; description: string }>
    dataAndStorage: string[]
    security: string[]
    challenges: Array<{ challenge: string; solution: string }>
    lessons: string[]
    futureImprovements: string[]
  }
}

export interface EducationItem {
  school: string
  degree: string
  minor: string
  location: string
  dates: string
  activities: string[]
  highlights: string[]
}

export interface Credential {
  title: string
  issuer: string
  issued: string
  expires?: string
  credentialId?: string
  url?: string
}

export interface Award {
  title: string
  issuer: string
  date: string
}

export const person: Person = {
  name: 'Thomas Weik',
  badge: 'Mechanical Engineer',
  secondaryBadge: '',
  summary: '',
  citizenship: 'US Citizen',
  location: 'Space Coast, Florida & Long Island, New York'
}

export const links: LinkItem[] = [
  {
    label: 'Email',
    href: 'mailto:tweik224@gmail.com',
    value: 'tweik224@gmail.com'
  },
  {
    label: 'Phone',
    href: 'tel:+16319015784',
    value: '(631) 901-5784'
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/thomas-weik/',
    value: 'www.linkedin/in/Thomas-weik'
  }
]

export const about = {
  short:
    'Mechanical Engineering student focused on UAV systems, mechatronics, embedded hardware integration, and CAD-driven prototyping. Graduating Spring 2027.',
  long: [
    'Mechanical engineering student at Florida Institute of Technology with a Nanotechnology minor, focused on applying coursework in mechanics, controls, and systems design to hands-on engineering projects.',
    'My work spans UAV integration, embedded hardware, CAD modeling, fabrication, and testing, with a strong interest in building reliable systems from concept through prototype.'
  ]
}

export const siteContent = {
  skillsDescription:
    'Tools and methods I use for design, integration, testing, and getting hardware working.',
  experienceDescription:
    'Operational roles that sharpen systems thinking, decision-making, and accountability.',
  projectsDescription:
    'Hands-on engineering projects focused on integration, testing, and getting systems to work.',
  educationDescription: 'Academic foundation, certifications, and awards.',
  contactDescription:
    'Interested in collaborating or discussing opportunities? Feel free to reach out through any of these channels.',
  contactAvailability:
    'Available for internships, research collaborations, and engineering project opportunities.',
  focusAreas: ['UAS Systems Integration', 'Embedded Systems', 'Mechanical Design', 'Mechatronics']
}

export const skills: SkillGroup[] = [
  {
    title: 'CAD & Design',
    icon: 'cd',
    items: ['SolidWorks', 'Fusion 360', 'Creo Parametric', 'Onshape', 'Jama', 'GD&T', 'FEA', 'Lightburn']
  },
  {
    title: 'Microscopy & Characterization',
    icon: 'mc',
    items: [
      'Scanning Tunneling Microscopy',
      'Atomic Force Microscopy',
      'Scanning Electron Microscopy',
      'Transmission Electron Microscopy',
      'Energy-Dispersive X-ray Spectroscopy (EDAX)',
      'Confocal Microscopy'
    ]
  },
  {
    title: 'Programming & Controls',
    icon: 'pc',
    items: [
      'MATLAB',
      'Simulink',
      'Arduino IDE',
      'Betaflight',
      'iNav',
      'LabVIEW',
      'Basic Python',
      'Bash'
    ]
  },
  {
    title: 'Hardware & Tools',
    icon: 'ht',
    items: [
      '3D printing slicers',
      'Laser cutting',
      'Soldering',
      'Reflow soldering',
      'Water jet',
      'Power tools',
      'Forklift',
      'Multimeter'
    ]
  },
  {
    title: 'Productivity & PM',
    icon: 'pm',
    items: [
      'Microsoft Excel',
      'Microsoft Word',
      'Microsoft Teams',
      'PowerPoint',
      'Google Workspace',
      'JIRA',
      'GitHub',
      'Six Sigma White Belt'
    ]
  },
  {
    title: 'Collaboration',
    icon: 'pm',
    items: ['Leadership', 'Communication', 'Public speaking', 'Team coordination', 'Project management']
  }
]

export const experience: ExperienceItem[] = [
  {
    company: 'Sayville Ferry Service Inc',
    companyUrl: 'https://sayvilleferry.com',
    role: 'Senior Deckhand',
    image: sayvilleFerryEmpressPhoto,
    imageAlt: 'Sayville Ferry Service vessel Fire Island Empress',
    location: 'United States',
    type: 'On-site, Seasonal',
    dates: 'Aug 2024 - Present',
    bullets: [
      'Logged 30+ helm hours running full trips with docking, undocking, radio calls, and tight channel maneuvering.',
      'Completed instrument-only bay runs using radar and GPS to validate navigation and situational awareness.',
      'Operated and verified bilge, fire, and lifesaving systems and kept procedures current.',
      'Trained new deckhands and acted as second-in-command on passenger ferries.'
    ]
  },
  {
    company: 'Sayville Ferry Service Inc',
    companyUrl: 'https://sayvilleferry.com',
    role: 'Deckhand',
    image: deckhandPhoto,
    imageAlt: 'Deckhand role photo',
    location: 'Sayville, NY',
    type: 'On-site, Seasonal',
    dates: 'May 2021 - Aug 2024',
    bullets: [
      'Managed freight logistics and coordinated safe docking at each port.',
      'Applied TSA maritime security procedures during day-to-day operations.',
      'Maintained detailed trip logs for accurate operational tracking.'
    ]
  },
  {
    company: 'Coastline Freight (Fire Island Seahorse)',
    companyUrl: 'https://coastlinefreight.com',
    role: 'Captain in Training',
    image: captainInTrainingPhoto,
    imageAlt: 'Captain in training role photo',
    location: 'Sayville, NY',
    type: 'On-site, Seasonal',
    dates: 'May 2025 - Aug 2026',
    gallery: [
      {
        src: coastlineFreightSeahorsePhoto,
        alt: 'Fire Island Seahorse freight vessel'
      }
    ],
    bullets: [
      'Trained at the helm of a 70-ft freight vessel, practicing navigation, vessel handling, and real-time decision-making.',
      'Managed trim strategy and weight distribution to improve stability and unloading efficiency.',
      'Executed precision docking in tight, high-traffic harbors under variable weather and tides.',
      'Handled lines across docking configurations and supported routine maintenance and safety checks.',
      'Monitored thrust/torque effects and vessel stability during operations.'
    ]
  },
  {
    company: 'Call of Doody',
    companyUrl: 'https://callofdoody.us',
    role: 'Captain',
    image: callOfDoodyPhoto,
    imageAlt: 'Call of Doody pump-out boat',
    location: 'Lindenhurst, NY',
    type: 'On-site, Seasonal',
    dates: 'Jun 2024 - Aug 2025',
    bullets: [
      'Operated a pump-out boat and coordinated customer interactions and scheduling.',
      'Improved close-quarters docking across varied marina conditions.',
      'Practiced wind-handling techniques using flat-bottom vessels.'
    ]
  },
  {
    company: 'Coastline Freight',
    companyUrl: 'https://coastlinefreight.com',
    role: 'Lot Maintenance',
    image: coastlineFreightHelmPhoto,
    imageAlt: 'At the helm of the Fire Island Seahorse freight vessel',
    location: 'Sayville, NY',
    type: 'On-site, Seasonal',
    dates: 'Jun 2019 - May 2025',
    bullets: ['Handled self-paced lot upkeep and facility support tasks.']
  },
]

export const leadership: ExperienceItem[] = [
  {
    company: 'Tau Kappa Epsilon - Omicron Nu Chapter',
    companyUrl: 'https://tkeon.org',
    role: 'Prytanis (President)',
    location: 'Melbourne, FL',
    type: 'On-site',
    dates: 'Nov 2024 - Nov 2025',
    bullets: [
      'Led the chapter to its first-ever Top TKE Chapter award, the highest national award a chapter can receive.',
      'Led a 44+ member organization while coordinating 7 executives and 8 committees.',
      'Raised $12,000+ total including $11,000 for St. Jude, the highest chapter fundraising ever and second-highest in Florida Tech Greek Life history.',
      'Earned 6 National Excellence Awards and 1 Honorable Mention.',
      'Planned and hosted the chapter 50th Anniversary event with 80+ alumni attendees.',
      'Managed a $30,000 budget and coordinated financial planning with the executive board.',
      'Worked with the treasurer to more than double savings and implement anti-debt measures.',
      'Reallocated budget to subsidize over 50% member attendance at the Atlanta Regional Leadership Conference.',
      'Implemented a proposal system for executive and committee ideas and collaborated with alumni to structure meetings for real-world readiness.',
      'Met bi-weekly with Scholarship Chairman and Greek Life director to monitor and improve academic outcomes.'
    ]
  },
  {
    company: 'Tau Kappa Epsilon - Omicron Nu Chapter',
    companyUrl: 'https://tkeon.org',
    role: 'Public Relations Chairman',
    location: 'Melbourne, FL',
    type: 'On-site',
    dates: 'May 2024 - Nov 2024',
    bullets: [
      'Designed flyers, managed social media content, and planned/edited recruitment and philanthropy videos.',
      'Led digital branding that earned the Florida Tech Greek Life Best Online Presence award during my term.',
      'Primary tools: Adobe Photoshop and Adobe Premiere Pro.'
    ]
  },
  {
    company: 'Tau Kappa Epsilon - Omicron Nu Chapter',
    companyUrl: 'https://tkeon.org',
    role: 'Pylortes (Sergeant at Arms / Risk Manager)',
    location: 'Melbourne, FL',
    type: 'On-site',
    dates: 'Nov 2023 - Nov 2024',
    bullets: [
      'Served as Chief Risk Officer and developed chapter alcohol-awareness programming.',
      'Created a 30-page emergency response plan and organized AED/CPR certification.',
      'Procured breathalyzer and Narcan resources as preventative safety measures.',
      'Built a new organization system for the chapter room.'
    ]
  },
  {
    company: 'Tau Kappa Epsilon - Omicron Nu Chapter',
    companyUrl: 'https://tkeon.org',
    role: 'Member',
    location: 'Melbourne, FL',
    type: 'On-site',
    dates: 'Oct 2023 - Nov 2023',
    bullets: ['Participated in chapter operations and development programming.']
  },
  {
    company: 'Lindenhurst Knights of Columbus #794 - OLPH',
    companyUrl: 'https://kofc794.org',
    role: 'Member',
    location: 'United States',
    type: 'Membership',
    dates: 'Nov 2025 - Present',
    bullets: ['Active member.']
  },
  {
    company: 'Gamma Sigma Alpha Honor Society',
    companyUrl: 'https://gammasigmaalpha.org',
    role: 'Member',
    location: 'United States',
    type: 'Membership',
    dates: 'Present',
    bullets: ['Active member.']
  },
  {
    company: 'Order of Omega Honor Society',
    companyUrl: 'https://orderofomega.org',
    role: 'Member',
    location: 'United States',
    type: 'Membership',
    dates: 'Present',
    bullets: ['Active member.']
  }
]

export const projects: ProjectItem[] = [
  {
    slug: 'inverted-payload-system',
    walkthrough: {
      'intro': { title: 'Start here', text: 'This is the Lockheed Martin and U.S. Navy senior design project. The model above is Concept 4, the final concept I designed after the team compared three subteam proposals. Drag it to look around, then scroll and I’ll walk you through how we got there.' },
      'contributions': { title: 'My role', text: 'I was the CAD and BOM lead. The CAD on this page, from my subteam’s Versions 1 and 2 to the final Concept 4 and its cube holder, is my modeling, and I wrote both bills of materials.' },
      'challenge': { title: 'Why this is hard', text: 'The payloads are 20-pound cubes going into overhead interfaces, inside a low-visibility tunnel with keep-out zones and a sloped floor. Nothing can be electrical or magnetic, so every motion has to come from a mechanism the operator drives by hand.' },
      'requirements': { title: 'What drove the design', text: 'These requirements shaped every concept: no single-point failures, modules under 20 pounds that can be carried in and assembled in the tunnel, and 1.5 yield / 2.0 ultimate safety factors. The design basis also references MIL-STD-1472H for human factors.' },
      'process': { title: 'Why Concept 4 won', text: 'Concept 4 came out on top for three reasons. It runs on a straight rail, a commercial part that is easy to manufacture, where another team’s concept needed a curved rail. I redesigned its cart around mostly off-the-shelf parts, which the customer prefers, with the few custom brackets designed for manufacturing. And it has almost no tipping moment, a problem every concept team struggled with.' },
      'concept': { title: 'Why the arm didn’t carry forward', text: 'Most of the team preferred a rail-based system: simpler, with less risk of tipping or of overloading the roller bearings and aluminum tubes. The operator works directly under the cube, so we didn’t want the design’s two biggest weaknesses to be failures that could hurt that person.' },
      'status': { title: 'Where we are now', text: 'We completed the PDR and presented it to the school and our customers. We are now purchasing components, and assembly of the test tunnel and Concept 4 starts at the beginning of the spring 2027 semester. Nothing has been built or tested yet, so nothing here is presented as validated.' },
      'gallery': { title: 'In the gallery', text: 'The renders show Concept 4 in the tunnel from the front, from the top, and up close at the installation point, plus the cube holder I designed, with its hinged clamp arms. The Concept Design Team #3 renders and the initial concept sketch are in here too.' },
      'earlier-model-0': { title: 'Version 2: trading springs for telescoping', text: 'Version 2 replaced the strong springs with a telescoping aluminum arm, extended by a face worm winch. It gave a similar range of motion without stored spring energy above the operator, with an X-Y stage, turntable, and scissor lift at the tip for final alignment.' },
      'earlier-model-1': { title: 'Version 1: the snap-back problem', text: 'Version 1 relied on springs to support the arm. We couldn’t find a spring setup that kept the arm from snapping back once the cube was installed at the ceiling and the load was released. After trying several configurations, we moved to the telescoping arm in Version 2.' }
    },
    title: 'Lockheed Martin Inverted Payload System',
    subtitle: 'Mechanical payload installation system for a confined tunnel environment',
    role: 'CAD & BOM Lead',
    organization: 'Florida Institute of Technology',
    dates: '2026–2027',
    cardDates: '2026–2027 · In Development',
    status: 'PDR Complete · Purchasing Components',
    description:
      'Designed Concept 4, the team’s final concept selected at the Preliminary Design Review, including its payload cube holder, and authored its detailed bill of materials. Components are now being purchased for assembly in spring 2027.',
    overview:
      'A senior design project sponsored by Lockheed Martin and the U.S. Navy. Our 12-student team is developing a fully mechanical device that installs and removes three 20-pound payload cubes at overhead interfaces inside a confined tunnel. I designed my subteam’s Versions 1 and 2, then designed Concept 4, the combined concept the team selected at the Preliminary Design Review, including its payload cube holder, and authored its detailed bill of materials. We have presented the PDR to the school and our customers and are now purchasing components; assembly of the test tunnel and Concept 4 begins at the start of the spring 2027 semester.',
    bullets: [
      'Designed Concept 4, the team’s final concept selected at the Preliminary Design Review, combining the strongest elements of all three subteam concepts.',
      'Designed the payload cube holder, the cradle with hinged clamp arms that carries each cube up to its overhead interface.',
      'Redesigned Concept 4’s lifting cart around mostly commercial off-the-shelf parts, as the customer preferred, with the remaining custom brackets designed for manufacturing.',
      'Authored the detailed bill of materials for Concept 4.',
      'Designed Concept Design Team #3 Versions 1 and 2, from the aluminum extrusion base to the telescoping arm and final positioning stage, including their CAD assemblies and working bill of materials.'
    ],
    fullDetails: [
      'The system must maintain positive control of one 6-inch, 20-pound cube while technicians complete a multi-bolt ceiling interface.',
      'The Version 2 concept uses an aluminum extrusion base and a screw jack to raise an aluminum-tube telescoping arm. Torsion spring loaded rollers support the telescoping motion, which the operator controls with a face worm winch.',
      'An X-Y linear rail stage, turntable bearing, and scissor lift provide fine positioning at the payload installation point.',
      'For the Preliminary Design Review, the team scored the concepts against weighted criteria for mechanical reliability, traversal, lift, alignment, and controls. Concept 4, the final concept I designed, carries a rail-guided lifting cart along a straight path on aluminum wedge supports, with fine adjustment adopted from Concept #3.',
      'Versions 1 and 2 were Concept Design Team #3’s proposals. Neither they nor Concept 4 has been fabricated or experimentally validated.'
    ],
    categories: ['Defense', 'Mechanical Design', 'Manufacturing'],
    tags: ['Mechanical Design', 'Fusion', 'Creo', 'Systems Engineering', 'Concept Development', 'Risk Analysis', 'Bill of Materials', 'DFM/DFA'],
    visual: 'from-forest-surface via-forest-raised to-forest-base',
    stepPreviewPlaceholder: true,
    modelPath: 'models/inverted-payload-system-concept-4.glb?v=20261116-colors4',
    modelCaption: 'Concept 4 · Final concept',
    modelCameraPosition: [1.0, -0.45, 0.55],
    previousModels: [
      {
        path: 'models/inverted-payload-system-v2.glb',
        caption: 'Concept Design Team #3 Version 2',
        cameraPosition: [1.15, -0.8, 0.6]
      },
      {
        path: 'models/inverted-payload-system.glb',
        caption: 'Concept Design Team #3 Version 1',
        rotationDegrees: 90,
        rotationXDegrees: 180,
        viewAxisRotationDegrees: 90
      }
    ],
    coverImage: ipsTunnelModelPhoto,
    coverAlt: 'Simplified tunnel-envelope model showing payload approach and overhead installation directions',
    coverFit: 'contain',
    media: [
      {
        src: ipsConceptAssemblyPhoto,
        alt: 'Render of the concept design team assembly created for IPS, with its curated bill of materials',
        caption: 'Concept design team assembly and curated bill of materials',
        layout: 'landscape'
      },
      {
        src: ipsTunnelFloorFEAPhoto,
        alt: 'ANSYS static structural total-deformation plot of the tunnel floor',
        caption: 'ANSYS floor-deformation analysis for the tunnel',
        layout: 'landscape'
      },
      {
        src: ipsInitialConceptSketchPhoto,
        alt: 'Initial hand-drawn concept sketch of the payload support arm and lead-screw lift',
        caption: 'Initial concept sketch exploring the first stages of the device',
        layout: 'landscape'
      },
      {
        src: ipsTunnelModelPhoto,
        alt: 'Simplified tunnel-envelope model showing payload approach and overhead installation directions',
        caption: 'Tunnel-envelope reference model used to communicate the confined installation problem',
        layout: 'landscape'
      },
      {
        src: ipsTunnelAnalysisPhoto,
        alt: 'Preliminary static structural analysis visualization of the tunnel-envelope reference model',
        caption: 'Preliminary tunnel-envelope analysis reference; not final IPS design validation',
        layout: 'landscape'
      },
      {
        src: ipsConcept4IsoPhoto,
        alt: 'Fusion render of the Concept 4 final concept: rail on wedge supports carrying a scissor-jack cart with a positioning stage and payload cradle',
        caption: 'Concept 4 final concept: rail, wedge supports, lifting cart, and payload cradle',
        layout: 'landscape',
        thumbnailFit: 'contain'
      },
      {
        src: ipsConcept4TunnelFrontPhoto,
        alt: 'Front Fusion render of Concept 4 inside the tunnel envelope model',
        caption: 'Concept 4 inside the tunnel envelope, front view',
        layout: 'landscape',
        thumbnailFit: 'contain'
      },
      {
        src: ipsConcept4TunnelTopPhoto,
        alt: 'Top Fusion render of Concept 4 rail path inside the tunnel envelope model',
        caption: 'Concept 4 rail path through the tunnel, top view',
        layout: 'landscape',
        thumbnailFit: 'contain'
      },
      {
        src: ipsConcept4TunnelDetailPhoto,
        alt: 'Close-up Fusion render of the Concept 4 scissor jack, positioning stage, and payload cube in the tunnel',
        caption: 'Concept 4 lift, positioning stage, and payload at the installation point',
        layout: 'landscape',
        thumbnailFit: 'contain'
      },
      {
        src: ipsConcept4PayloadCradlePhoto,
        alt: 'Fusion render of the Concept 4 payload cradle with hinged clamp arms and an indexing plunger',
        caption: 'Concept 4 cube holder with hinged clamp arms, which I designed',
        layout: 'landscape',
        thumbnailFit: 'contain'
      },
      {
        src: ipsConcept3TunnelFrontPhoto,
        alt: 'Front Fusion render of Concept Design Team #3 inside the tunnel envelope model',
        caption: 'Concept Design Team #3 inside the tunnel envelope, front view',
        layout: 'landscape',
        thumbnailFit: 'contain'
      },
      {
        src: ipsConcept3SidePhoto,
        alt: 'Side Fusion render of the Concept Design Team #3 extrusion base, jack, and telescoping arm',
        caption: 'Concept Design Team #3 base, jack, and telescoping arm, side view',
        layout: 'landscape',
        thumbnailFit: 'contain'
      },
      {
        src: ipsConcept3TunnelIsoPhoto,
        alt: 'Isometric Fusion render of Concept Design Team #3 inside the tunnel envelope model',
        caption: 'Concept Design Team #3 inside the tunnel envelope, isometric view',
        layout: 'landscape',
        thumbnailFit: 'contain'
      }
    ],
    engineeringCaseStudy: {
      sponsor: 'Lockheed Martin + United States Navy',
      teamSize: '12 engineering students',
      budget: '$10,000',
      phase: 'PDR complete · Procurement',
      challenge:
        'The team must enable controlled overhead installation and removal without allowing a payload to contact the floor. The system must fit entirely inside a low-visibility tunnel with a sloped, low-friction floor, keep-out zones, limited tooling clearance, and no allowance for electrical or magnetic components or permanent tunnel modifications.',
      requirements: [
        {
          title: 'Payload control',
          description: 'Handle one 6-inch, 20-pound cube at a time, prevent floor contact or drops, and install or remove all three cubes in any sequence.'
        },
        {
          title: 'Operating envelope',
          description: 'Operate fully inside the tunnel, avoid designated keep-out zones, and preserve access for multi-bolt installation tooling.'
        },
        {
          title: 'Fully mechanical operation',
          description: 'Use no electrical or magnetic components and require no more than two operators, with one-person operation as an objective.'
        },
        {
          title: 'Safe assembly',
          description: 'Avoid permanent tunnel changes, retain removable fasteners, lock permanent fasteners, and prevent inadvertent disconnection or single-point failures.'
        },
        {
          title: 'Serviceability',
          description: 'Prefer commercial components and divide systems over 20 pounds into sub-20-pound modules that can be assembled in the tunnel.'
        },
        {
          title: 'Design basis',
          description: 'Target a 25-year service life, consider MIL-STD-1472H and MIL-STD-3034A, and use 1.5 yield and 2.0 ultimate factors of safety with nonnegative margins.'
        }
      ],
      process: [
        {
          title: 'Problem definition',
          description: 'Define the overhead installation task, payload interfaces, keep-out zones, and the fully mechanical boundary.'
        },
        {
          title: 'Requirements & risk',
          description: 'Turn customer needs into measurable requirements, each with a planned verification method.'
        },
        {
          title: 'Mechanism research',
          description: 'Compare lift, guide, indexing, locking, and leveling approaches against the tunnel constraints.'
        },
        {
          title: 'Concept selection & PDR',
          description: 'Score subteam concepts in weighted decision matrices, select Concept 4, and present the PDR to the school and customers.'
        },
        {
          title: 'Procurement',
          description: 'Purchase Concept 4 components from the detailed bill of materials while finishing drawings and analysis.'
        },
        {
          title: 'Build & verify',
          description: 'Assemble the test tunnel and Concept 4 starting in spring 2027, then test against the approved verification methods.'
        }
      ],
      currentStep: 4,
      concept: {
        summary:
          'My subteam’s Version 2 proposal, which I designed in CAD with its working bill of materials. A screw jack raises a telescoping aluminum arm, and a manual X-Y stage, turntable, and scissor lift give final alignment. The full team chose a simpler rail-based system instead, removing the arm’s tipping and overload risks from above the operator.',
        elements: [
          {
            title: 'Aluminum extrusion base',
            description: 'A modular frame supports the lift and arm within the constrained tunnel envelope.'
          },
          {
            title: 'Screw jack lift',
            description: 'A screw jack raises the telescoping arm to the required working height.'
          },
          {
            title: 'Telescoping arm',
            description: 'Aluminum tubing and torsion spring loaded rollers guide the arm as it extends.'
          },
          {
            title: 'Operator winch',
            description: 'The operator uses a face worm winch to control telescoping reach.'
          },
          {
            title: 'Final positioning',
            description: 'X-Y linear rails, a turntable bearing, and a scissor lift allow fine alignment for installation.'
          }
        ]
      },
      tools: [
        'Autodesk Fusion',
        'Creo Parametric',
        'Bill of Materials',
        'Decision Matrices',
        'Requirements Decomposition',
        'Verification Planning',
        'Risk Assessment',
        'Mechanism Selection',
        'DFM/DFA'
      ],
      currentStatus:
        'We completed the Preliminary Design Review and presented it to the school and our customers. Components for Concept 4 are now being purchased. Nothing has been assembled or tested yet, so no structural or performance results are claimed.',
      nextSteps: [
        'Finish purchasing Concept 4 components from the detailed bill of materials',
        'Begin assembling the test tunnel and Concept 4 at the start of the spring 2027 semester',
        'Hand calculations, FEA, and tolerance studies against the 1.5 yield and 2.0 ultimate safety factors',
        'Test the system against the approved verification methods'
      ],
      finalDeliverables: [],
      disclaimer:
        'Versions 1 and 2 are subteam proposals. Concept 4 details may change during assembly and testing.'
    }
  },
  {
    slug: 'cad-handoff',
    walkthrough: {
      'intro': { title: 'Start here', text: 'A tool I built for our senior design team: version control for CAD files, which can’t be merged the way code can.' },
      'problem': { title: 'The real problem', text: 'Our team passes large assemblies between people and CAD programs. Without a system, nobody is sure which file is the approved one or where a change started.' },
      'workflow': { title: 'Git, in mechanical terms', text: 'The idea borrows from Git but uses terms mechanical engineers already know: a primary model, branches for parallel work, and promotion once a revision is reviewed.' },
      'features': { title: 'What it does', text: 'The tabs cover revision control, navigation, team workflow, and file handling. The version tree in the gallery shows these features together.' },
      'architecture': { title: 'How it’s built', text: 'The front end is static on GitHub Pages; Supabase provides login, the database, and private file storage. Files can only be downloaded through short-lived signed links.' },
      'challenges': { title: 'The key decision', text: '“Merge” means promoting a reviewed file, not combining geometry. A database constraint guarantees there is only ever one approved model per project.' },
      'lessons': { title: 'What I took away', text: 'The biggest lesson: enforce the important rules in the database, not just in the interface.' },
      'gallery': { title: 'In the gallery', text: 'The project screen and the version tree, with branch origins, iterations, and promotions.' }
    },
    title: 'CAD Handoff',
    subtitle: 'A visual version-control and file-handoff system for collaborative CAD development',
    role: 'Full-Stack Developer & Systems Designer',
    organization: 'LMCO–Navy Senior Design Project',
    dates: 'Senior Design Project',
    description:
      'Built a collaborative platform that helps engineering teams trace CAD revisions, review parallel work, and maintain one approved primary model.',
    overview:
      'CAD Handoff applies software version-control concepts to large binary CAD files while presenting design history in language and visuals familiar to mechanical engineers. It was created to support the LMCO–Navy Senior Design workflow; it is not an official Lockheed Martin deployment.',
    bullets: [
      'Designed a visual primary-and-branch workflow that records where revisions began, who owns each branch, and which version was promoted.',
      'Implemented private CAD storage with temporary signed downloads, anonymous Supabase sessions, and row-level access policies.',
      'Preserved traceability during offline archiving by retaining version metadata after eligible storage objects are exported and removed.',
      'Used atomic PostgreSQL functions and a partial unique index to enforce one current primary package per project.'
    ],
    fullDetails: [
      'Supports ZIP, PRT, ASM, STEP, and STP packages with numbered, non-destructive version history.',
      'Allows branches to originate from the current primary model, an earlier primary revision, or a version on another branch.',
      'Treats a merge as promotion of the latest branch package to the primary path; it does not geometrically merge CAD files.',
      'Uses a statically exported Next.js frontend on GitHub Pages with Supabase providing authentication, database, and private file storage services.'
    ],
    categories: ['Software', 'Mechanical Design'],
    tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Row Level Security', 'GitHub Actions'],
    visual: 'from-forest-surface via-forest-raised to-forest-base',
    coverImage: cadHandoffHomepagePhoto,
    coverAlt: 'CAD Handoff project selection screen with storage status and project tiles',
    coverPosition: 'object-top',
    media: [
      {
        src: cadHandoffHomepagePhoto,
        alt: 'CAD Handoff project selection screen with storage status and project tiles',
        caption: 'Project paths, storage status, and guided onboarding'
      },
      {
        src: cadHandoffTreePhoto,
        alt: 'CAD Handoff visual version tree showing primary, active, and merged branches',
        caption: 'Version tree showing branch origins, iterations, archived packages, and promotions'
      }
    ],
    story: {
      problem:
        'Mechanical teams often exchange large binary assemblies across different CAD tools. Unlike source code, those files cannot be meaningfully line-merged, so parallel revisions can make it difficult to identify the approved model, understand where a change began, or reconstruct why a revision was selected.',
      solution:
        'I designed a project-and-branch model that keeps every upload as a numbered package. A visual tree makes each branch origin, iteration, owner, CAD tool, and promotion visible. When a team accepts a revision, the application promotes that package to the primary path instead of attempting a geometric file merge.',
      workflow: [
        {
          title: 'Start from primary',
          description: 'Choose the current approved package or an earlier recorded version as the revision baseline.',
          tone: 'primary'
        },
        {
          title: 'Develop on a branch',
          description: 'Record the contributor, CAD software, exact source package, and each uploaded iteration.',
          tone: 'active'
        },
        {
          title: 'Review the package',
          description: 'Team members use temporary signed links to download private files and review the revision.',
          tone: 'active'
        },
        {
          title: 'Promote to primary',
          description: 'The branch owner promotes the agreed latest version, preserving the complete path and history.',
          tone: 'merged'
        }
      ],
      featureGroups: [
        {
          title: 'Revision control',
          items: [
            'Numbered, non-destructive version history',
            'Branching from primary or branch versions',
            'Atomic Add to Primary workflow',
            'Current-primary highlighting'
          ]
        },
        {
          title: 'Visual navigation',
          items: [
            'Horizontal version tree with origin and merge connectors',
            'Primary-only view and Go to current navigation',
            'Branch collapse and expand-all controls',
            'Zoom controls for large histories'
          ]
        },
        {
          title: 'Team workflow',
          items: [
            'Project and branch ownership',
            'Per-project and per-branch CAD labels',
            'Guided example project for onboarding',
            'Confirmed deletion and readable error states'
          ]
        },
        {
          title: 'File lifecycle',
          items: [
            'Private ZIP, PRT, ASM, STEP, and STP uploads',
            'Temporary signed download URLs',
            'Storage-capacity warnings',
            'Client-side ZIP exports up to approximately 250 MB'
          ]
        }
      ],
      architecture: [
        {
          title: 'User browser',
          description: 'Responsive engineering interface and client-side archive creation'
        },
        {
          title: 'Next.js + React',
          description: 'Statically exported TypeScript frontend hosted with GitHub Pages'
        },
        {
          title: 'Supabase Authentication',
          description: 'Anonymous sessions with the entered username stored as user metadata'
        },
        {
          title: 'PostgreSQL + RLS',
          description: 'Project, branch, package, ownership, origin, promotion, and archive records'
        },
        {
          title: 'Private Supabase Storage',
          description: 'CAD packages remain private and are downloaded through temporary signed URLs'
        }
      ],
      dataAndStorage: [
        'Every branch records the exact package version it started from, so alternate concepts stay traceable.',
        'A partial unique index and atomic PostgreSQL functions guarantee exactly one current primary package per project.',
        'Older packages can be exported to an offline ZIP; their files leave online storage only after a successful export, and their history stays visible.'
      ],
      security: [
        'Anonymous Supabase sessions with row-level security policies on projects, branches, packages, and stored files.',
        'Project creators manage their projects; branch owners manage their branches and promote their latest version.',
        'A username-based admin mode supports demos. It is a prototype convenience, not production identity verification.'
      ],
      challenges: [
        {
          challenge: 'Binary CAD files cannot be merged like source code.',
          solution: 'Defined merge as an explicit promotion of a reviewed package while retaining the prior primary and branch history.'
        },
        {
          challenge: 'One model must remain authoritative.',
          solution: 'Combined an atomic promotion function with a database constraint that enforces one current primary package.'
        },
        {
          challenge: 'Private files still need convenient review access.',
          solution: 'Kept the bucket private and generated short-lived signed URLs only when an authorized user requests a download.'
        },
        {
          challenge: 'Limited storage should not erase design history.',
          solution: 'Separated file availability from historical metadata so offline packages remain visible and traceable after export.'
        }
      ],
      lessons: [
        'Modeling provenance explicitly matters as much as storing the files.',
        'Database constraints and atomic functions give stronger guarantees than interface logic alone.',
        'Mechanical teams need familiar terms and visible relationships more than software jargon.'
      ],
      futureImprovements: [
        'Verified accounts or university single sign-on',
        'Comments, review states, and formal approval checkpoints',
        'Checksums and CAD metadata extraction',
        'Automated tests for access policies and promotion behavior'
      ]
    }
  },
  {
    slug: 'sae-aero-design',
    walkthrough: {
      'intro': { title: 'Start here', text: 'I was on the Structures subteam for SAE Aero Design. The 3D model above is the aircraft; drag it to look around.' },
      'work': { title: 'Hands-on work', text: 'Most of my work was in the shop: laser-cut tail parts, carbon-fiber rods cut to spec, servo testing, and wiring harnesses, plus checking late design changes against the competition rules.' },
      'gallery': { title: 'Competition day', text: 'The aircraft and the team on competition day.' }
    },
    title: 'SAE Aero Design',
    role: 'Structures Subteam Member',
    organization: 'SAE Aero Design',
    dates: 'Competition Season',
    description:
      'Structural design support and hands-on fabrication for a competition aircraft, with a focus on compliance and build quality.',
    overview:
      'On the Structures Subteam, I helped drive CAD decisions and built hardware that stayed compliant, manufacturable, and test-ready.',
    bullets: [
      'Collaborated on structural CAD design to satisfy competition requirements and keep geometry manufacturable.',
      'Led hands-on assembly and fabrication, including servo testing, harness routing, carbon-fiber rod cutting, and CO2 laser-cut tail components.',
      'Validated design changes against competition rules to keep late-stage modifications compliant.'
    ],
    fullDetails: [],
    categories: ['UAS', 'Mechanical Design', 'Manufacturing'],
    tags: ['Laser Cutting', 'Mechanical Assembly', 'Teamwork', 'CAD', 'Wiring Harnesses', 'Servo Testing'],
    visual: 'from-forest-surface via-forest-raised to-forest-base',
    modelPath: 'models/sae-aero-design.glb',
    modelRotationDegrees: 90,
    coverImage: saeFullGroupPhoto,
    coverAlt: 'Full SAE Aero Design group photo after flight',
    coverFit: 'contain',
    media: [
      {
        src: saeMovingPlanePhoto,
        alt: 'SAE Aero Design aircraft in motion on competition day',
        caption: 'SAE Aero Design aircraft in motion on competition day'
      },
      {
        src: saeGroupPhoto,
        alt: 'SAE Aero Design group photo on competition day',
        caption: 'SAE Aero Design team on competition day'
      },
      {
        src: saeFullGroupPhoto,
        alt: 'Full SAE Aero Design group photo after flight',
        caption: 'Full team photo after flight'
      }
    ]
  },
  {
    slug: 'ares-muav-endurance-uav',
    walkthrough: {
      'intro': { title: 'Start here', text: 'ARES is building an endurance UAV that flies in both manual and autonomous modes. I worked on build and avionics integration.' },
      'work': { title: 'Getting it test-ready', text: 'Before an aircraft can fly itself, every control surface has to move the right way on the right channel. I installed the servo linkages and verified wiring and channel mapping during bring-up.' },
      'gallery': { title: 'In the gallery', text: 'The CFD model, the built structure, and the exploded view of the airframe.' }
    },
    title: 'ARES MUAV Endurance UAV',
    role: 'Build & Integration Team Member',
    organization: 'Florida Institute of Technology',
    dates: 'Aug 2025 - Present',
    description:
      'Build and avionics integration support for an endurance UAV in manual and autonomous modes.',
    overview:
      'Focused on servo/mechanical integration and avionics bring-up to make the platform test-ready.',
    bullets: [
      'Assembled servo systems, routed and tuned control-surface linkages, and wired servos to the flight controller and RC receiver.',
      'Supported bring-up testing by verifying servo function, continuity, and channel mapping during initial avionics tests.',
      'Assisted integration reviews to confirm avionics and mechanical hardware were test-ready before field validation.'
    ],
    fullDetails: [],
    categories: ['UAS', 'Mechatronics'],
    tags: ['Avionics Integration', 'RC Systems', 'Servos', 'Flight Controller'],
    visual: 'from-forest-surface via-forest-raised to-forest-base',
    coverImage: aresExplodedViewPhoto,
    coverAlt: 'ARES MUAV exploded view of structure',
    coverPosition: 'object-[center_40%]',
    media: [
      {
        src: aresCfdPhoto,
        alt: 'ARES MUAV CFD model',
        caption: 'CFD model of the ARES MUAV airframe'
      },
      {
        src: aresStructurePhoto,
        alt: 'ARES MUAV built structure',
        caption: 'Built ARES MUAV structure'
      },
      {
        src: aresExplodedViewPhoto,
        alt: 'ARES MUAV exploded view of structure',
        caption: 'Exploded view of the ARES MUAV structure'
      }
    ]
  },
  {
    slug: 'fpv-drone-build',
    walkthrough: {
      'intro': { title: 'Start here', text: 'This is the drone the antenna tracker is built for: a 5-inch, 6S quad I specified, built, configured, and flew.' },
      'goal': { title: 'The target', text: 'The design target was about seven minutes of flight on a 1550 mAh 6S pack. That is a target I built toward, not a number I measured.' },
      'specs': { title: 'Parts that agree', text: 'Every component here had to agree on voltage, connectors, and protocol. Choosing parts that work together was the first engineering problem, before any soldering.' },
      'architecture': { title: 'Four systems, one battery', text: 'Power, propulsion, pilot control over ExpressLRS, and analog video all share one battery. Most of the integration work was making them coexist in a 5-inch frame.' },
      'design': { title: 'In order', text: 'I worked through it in order: choose parts, assemble and solder, then configure and verify. Motor order and direction were confirmed before the propellers went on.' },
      'challenges': { title: 'The riskiest moment', text: 'The highest-risk moment is the first battery connection. I ran continuity and short-circuit checks first, then brought each subsystem up one at a time.' },
      'results': { title: 'Result', text: 'It flies, with reliable ExpressLRS control and analog video, and its arming, failsafe, and flight modes are verified in Betaflight.' },
      'gallery': { title: 'In the gallery', text: 'The electronics stack going onto the frame, and the Betaflight setup.' }
    },
    title: '5-Inch FPV Drone Build',
    role: 'Builder & Flight Systems Integrator',
    organization: 'Independent Personal Project',
    dates: '2026',
    description:
      'Specified, assembled, configured, and flight-tested a custom 5-inch 6S FPV quadcopter integrating propulsion, power electronics, ELRS control, analog video, and Betaflight.',
    overview:
      'I developed a custom 5-inch FPV quadcopter by selecting compatible components and integrating its mechanical, propulsion, electrical, radio-control, video, and flight-control systems.',
    bullets: [
      'Established system requirements and selected mutually compatible propulsion, control, radio, video, and power components.',
      'Assembled, soldered, configured, tested, and troubleshot the complete aircraft and its subsystems.'
    ],
    fullDetails: [
      'Integrated the airframe, propulsion system, flight controller, ELRS receiver, analog video system, and 6S power architecture.',
      'Configured Betaflight, radio endpoints, arming logic, flight modes, motor direction, and failsafe behavior.',
      'Completed continuity checks, subsystem verification, progressive ground testing, and flight testing.'
    ],
    categories: ['UAS', 'Mechatronics'],
    tags: ['FPV', 'Betaflight', 'ExpressLRS', 'Analog Video', 'Flight Testing', 'Soldering', 'Power Systems', 'LiPo Safety'],
    visual: 'from-forest-surface via-forest-raised to-forest-base',
    coverImage: fpvAssemblingPhoto,
    coverAlt: 'Assembling FPV drone electronics onto the frame',
    coverPosition: 'object-[center_80%]',
    technicalCaseStudy: {
      objective:
        'Build a responsive 5-inch 6S FPV quadcopter by selecting compatible hardware and integrating its propulsion, power, radio, video, and flight-control systems. About seven minutes of flight time was a design target, not a measured result.',
      specifications: [
        { label: 'Configuration', value: '5-inch quadcopter' },
        { label: 'Power system', value: '6S LiPo · 1550 mAh · 22.2 V · 34.41 Wh' },
        { label: 'Propulsion', value: 'Four 2207-class, approximately 1750 KV brushless motors' },
        { label: 'Motor control', value: 'Four-in-one ESC with five-inch propellers' },
        { label: 'Flight control', value: 'F7-class flight controller configured with Betaflight' },
        { label: 'Control link', value: 'ExpressLRS receiver + RadioMaster Pocket ELRS transmitter' },
        { label: 'Video system', value: 'Analog FPV camera + 5.8 GHz VTX + Fat Shark ECHO goggles' },
        { label: 'Integration', value: 'Custom power, motor, receiver, camera, and VTX wiring' }
      ],
      architecture: [
        {
          title: '6S power system',
          description: 'The LiPo battery supplies the four-in-one ESC and regulated aircraft electronics through the integrated power architecture.'
        },
        {
          title: 'Propulsion',
          description: 'The ESC drives four brushless motors; Betaflight commands motor output through the F7-class flight controller.'
        },
        {
          title: 'Pilot control',
          description: 'The RadioMaster transmitter communicates through ExpressLRS to the receiver and flight controller.'
        },
        {
          title: 'FPV video',
          description: 'The analog camera feeds a 5.8 GHz video transmitter viewed through Fat Shark ECHO goggles.'
        }
      ],
      designSections: [
        {
          title: 'System definition & component selection',
          items: [
            'Established requirements for battery voltage, control protocol, video transmission, flight style, flight-time target, and impact resistance.',
            'Evaluated motor KV, propeller size, ESC current capability, connector compatibility, weight, and expected current demand.',
            'Selected mutually compatible propulsion, flight-control, radio, video, and power components.'
          ]
        },
        {
          title: 'Assembly & electrical integration',
          items: [
            'Assembled the quadcopter and packaged the flight controller, ESC, receiver, VTX, camera, antennas, and wiring inside the compact frame.',
            'Soldered and routed power, motor, receiver, camera, and video-transmitter connections.',
            'Performed continuity and short-circuit checks before applying battery power and protected sensitive electronics during bring-up.'
          ]
        },
        {
          title: 'Configuration & verification',
          items: [
            'Configured Betaflight, receiver channels, radio endpoints, arming logic, flight modes, motor direction, and failsafe behavior.',
            'Set up the ExpressLRS receiver and RadioMaster transmitter and verified the analog video path.',
            'Confirmed motor order and direction before propeller installation, then completed progressive ground and flight tests.'
          ]
        }
      ],
      challenges: [
        {
          challenge: 'Safe initial power-up',
          response: 'Used continuity and short-circuit checks before connecting the LiPo, then brought subsystems online progressively.'
        },
        {
          challenge: 'Multiple voltage domains and compact packaging',
          response: 'Verified component compatibility and carefully routed power and signal wiring around the stacked electronics.'
        },
        {
          challenge: 'RF and analog-video reliability',
          response: 'Troubleshot radio and video performance while refining antenna placement and retention.'
        },
        {
          challenge: 'Battery health and changing flight performance',
          response: 'Monitored LiPo cell voltage, set safe landing limits, and investigated changes in power output during use.'
        }
      ],
      results: [
        'Integrated the propulsion, control, video, radio, and power systems into an operational FPV quadcopter.',
        'Completed pre-power continuity checks, subsystem verification, and progressive ground and flight testing.',
        'Established reliable ExpressLRS control and analog FPV video.',
        'Configured and verified the aircraft’s arming, failsafe, and flight-mode behavior in Betaflight.'
      ],
      tools: [
        'Betaflight',
        'ExpressLRS',
        'Analog FPV Video',
        'Soldering',
        'Power Systems',
        'Brushless Motors',
        'LiPo Safety',
        'Flight Testing',
        'Troubleshooting'
      ]
    },
    media: [
      {
        src: fpvAssemblingPhoto,
        alt: 'Assembling FPV drone electronics onto the frame',
        caption: 'Assembling the electronics stack onto the frame'
      },
      {
        src: fpvBetaflightPhoto,
        alt: 'Installing Betaflight firmware on the FPV drone',
        caption: 'Installing Betaflight firmware and configuring the build'
      }
    ]
  },
  {
    slug: 'fpv-antenna-tracker',
    walkthrough: {
      'intro': { title: 'Start here', text: 'This ground station turns a directional antenna toward my FPV drone using only signal strength. The model above is the Fusion assembly; next to the Fusion render is the custom circuit board I designed for it.' },
      'goal': { title: 'Why signal strength, not GPS', text: 'Many trackers read the drone’s GPS over telemetry. Mine sweeps the antenna and points where the received signal is strongest, so it works with a plain analog video link and needs nothing extra on the drone.' },
      'specs': { title: 'Numbers to notice', text: 'The 3:1 belt reduction turns each 1.8° motor step into 0.6° at the antenna. The last row is the custom PCB, which the Design work tabs cover in detail.' },
      'architecture': { title: 'Follow the signal', text: 'Read it top to bottom: the antenna receives video, the RX5808 reports signal strength, my carrier board routes it to the Arduino, and the Arduino tells the stepper where to point.' },
      'design': { title: 'Start with the PCB tabs', text: 'The first two tabs are the board. I took a working breadboard circuit to a KiCad schematic and layout, then checked it line by line against the wiring list. That review caught swapped motor and control connections that would have meant a second board.' },
      'challenges': { title: 'Load and noise', text: 'The antenna sits on its own shaft and bearings so the motor never carries its bending load. On the board, I shortened the analog signal-strength trace from 59 to 36 mm to keep it away from noisy digital lines.' },
      'results': { title: 'Where it stands', text: 'Designed, not yet proven. The board passes all of KiCad’s checks but hasn’t been fabricated, and no tracking has been measured. Bench testing with a stationary transmitter comes first.' },
      'gallery': { title: 'In the gallery', text: 'The last three images are the PCB: the KiCad 3D render, the two-layer layout with its ground pour, and the schematic.' }
    },
    title: 'FPV Antenna Tracking Ground Station',
    subtitle: 'Single-axis RSSI-based pointing for an analog 5.8 GHz FPV link',
    role: 'Mechanical & Controls Designer',
    organization: 'Independent Personal Project',
    dates: 'October 2026 - Present',
    cardDates: '2026 - Present',
    status: 'In Development · Assembly & Programming',
    description:
      'Building a single-axis ground station with full 360° azimuth travel that sweeps a directional 5.8 GHz antenna, measures receiver signal strength, and points toward the strongest reception, controlled by a custom carrier PCB I designed in KiCad.',
    overview:
      'An extension of my FPV drone system: a motorized ground antenna that sweeps a directional 5.8 GHz patch, measures received signal strength, and points toward the strongest signal. I designed the belt-driven mechanism in Fusion and a custom two-layer carrier PCB in KiCad to replace the breadboard prototype. All components have arrived; I am assembling the hardware, then programming the tracking firmware. The antenna in the CAD model is a placeholder, and no tracking performance has been measured yet.',
    bullets: [
      'Developing the azimuth mechanism in Autodesk Fusion around a NEMA 17 motor, 20-tooth and 60-tooth GT2 pulleys, and a separately supported 8 mm output shaft.',
      'Defining a home-and-scan control sequence that records relative RSSI against commanded angle, refines around the best signal, and returns to that direction.',
      'Planning full 360° azimuth travel with a home reference; motion control and cable routing remain to be finalized.',
      'Designed a two-layer, 54 × 73 mm carrier PCB in KiCad that connects an Arduino Nano, a TB6612 stepper driver, the RX5808 receiver, a home switch, video out, and the 12 V and 5 V power rails.'
    ],
    fullDetails: [
      'The proposed 3:1 timing-belt reduction isolates antenna weight and overturning moment from the motor shaft through two spaced output bearings.',
      'The receiver is planned near the rotating patch antenna to keep the RF coax short; routing power, control, RSSI, and composite video through the full-rotation joint remains under design.',
      'Validation will begin with a stationary transmitter and bench power, then compare pointing repeatability, backlash, scan time, reacquisition, and reception versus angle. No physical test results are claimed yet.'
    ],
    categories: ['RF Design', 'Mechatronics', 'UAS', 'Mechanical Design'],
    tags: ['Autodesk Fusion', 'KiCad', 'PCB Design', 'Antenna Tracking', 'RSSI', '5.8 GHz FPV', 'Arduino', 'GT2 Belt Drive', 'Mechanical Design', 'Controls'],
    visual: 'from-forest-surface via-forest-raised to-forest-base',
    modelPath: 'models/fpv-antenna-tracker.glb?v=20261029-appearances',
    modelCameraPosition: [1.6, -1.2, 0.85],
    coverImage: fpvAntennaTrackerFrontPhoto,
    coverAlt: 'Fusion render of the FPV antenna tracker concept from the front isometric view',
    coverFit: 'contain',
    coverScale: 1.4,
    coverCompanion: {
      src: antennaTrackerPcbRenderPhoto,
      alt: 'KiCad 3D render of the custom antenna tracker carrier PCB',
      caption: 'Custom carrier PCB · KiCad render'
    },
    technicalCaseStudy: {
      objective:
        'Develop a one-axis ground station with full 360° azimuth travel that points a directional antenna toward the strongest received analog FPV signal, without GPS or drone telemetry.',
      currentStatus:
        'All components have arrived and Version 1 is being assembled. The carrier PCB is fully routed and passes KiCad’s electrical and design rules checks; fabrication, assembly, and bench testing come next, followed by the tracking firmware. No tracking results have been measured yet.',
      specifications: [
        { label: 'Tracking method', value: 'RSSI-based azimuth sweep and refinement; no GPS' },
        { label: 'Video link', value: 'Analog 5.8 GHz FPV with an RHCP directional patch' },
        { label: 'Drive', value: 'NEMA 17 stepper, 20T to 60T GT2 belt (3:1), 0.6° per full step' },
        { label: 'Output support', value: 'Separate 8 mm shaft on two spaced 608ZZ bearings' },
        { label: 'Controller', value: 'Arduino Nano on the carrier PCB' },
        { label: 'Motor driver', value: 'Adafruit TB6612 breakout, 12 V, 0.35 A per coil' },
        { label: 'Receiver', value: 'RX5808; RSSI on an analog input, three level-shifted channel lines' },
        { label: 'Carrier PCB', value: 'KiCad, 2-layer, 54 × 73 mm, through-hole, 24 nets, 0 DRC/ERC errors' }
      ],
      architecture: [
        {
          title: 'Directional antenna',
          description: 'A rotating RHCP patch receives the drone’s 5.8 GHz video.'
        },
        {
          title: 'Receiver + RSSI',
          description: 'The RX5808 outputs signal strength to the controller and video to the goggles.'
        },
        {
          title: 'Carrier PCB',
          description: 'Ties the Nano, driver, receiver, home switch, and power rails together.'
        },
        {
          title: 'Arduino control',
          description: 'Homes, sweeps, refines near the strongest reading, and commands the best angle.'
        },
        {
          title: 'Belt-driven azimuth',
          description: 'A stepper turns the bearing-supported output through a 3:1 GT2 reduction.'
        }
      ],
      designSections: [
        {
          title: 'Carrier PCB',
          items: [
            'Moved the working breadboard circuit into a KiCad schematic, then laid out a two-layer board.',
            'The Arduino Nano and Adafruit TB6612 breakout plug into sockets, so the board is hand-solderable and modules can be swapped.',
            'Resistor dividers (2.2 kΩ series, 4.4 kΩ to ground) drop the three RX5808 channel lines from 5 V to 3.33 V.',
            '12 V feeds the motor driver and an external XL4015 buck; its 5 V output powers the logic and receiver, with 100 µF and 100 nF decoupling on each rail.',
            'Net classes set 0.8 mm power and motor traces and 0.2 to 0.3 mm signals, over a bottom-layer ground pour.'
          ]
        },
        {
          title: 'Design review fixes',
          items: [
            'Traced the netlist against the breadboard wiring list and caught the Nano’s control lines wired to the driver’s motor outputs.',
            'Corrected decoupling capacitors drawn in series so each sits in parallel across its rail.',
            'Moved early 0.2 mm power traces off the ground-pour layer and widened them to 0.8 mm.',
            'Shortened the analog RSSI trace from 59 mm to 36 mm and moved video to the opposite layer.',
            'Rotated the stepper terminal and the Nano so wires and the USB port face clear board edges.'
          ]
        },
        {
          title: 'Mechanism',
          items: [
            'Fusion assembly of the base, motor mount, output shaft, and rotating antenna bracket.',
            'A 20T to 60T GT2 belt reduction gives 0.6° per full motor step; belt length and tensioning are still open.',
            'Cable routing for full 360° travel is still under review.'
          ]
        },
        {
          title: 'Verification plan',
          items: [
            'Start with a stationary transmitter and bench power before moving-target tracking.',
            'Measure homing repeatability, backlash, scan time, reacquisition time, and reception versus angle.',
            'Compare commanded and measured angle, since the baseline design has no encoder.'
          ]
        },
        {
          title: 'PCB revision 2.0',
          items: [
            'Mount the buck converter on the board, removing two connectors and four wires.',
            'Add a fuse and reverse-polarity protection on the 12 V input.',
            'Add silkscreen labels for connector polarity and pin functions.',
            'Populate a second receiver for two-antenna differential tracking.'
          ]
        }
      ],
      challenges: [
        {
          challenge: 'Antenna load on the motor',
          response: 'A separate shaft on two spaced bearings carries the rotating assembly, so the stepper shaft does not take its full moment.'
        },
        {
          challenge: 'RF signal versus full rotation',
          response: 'The receiver rides on the rotating side to keep the RF coax short; routing the other connections through 360° is still being finalized.'
        },
        {
          challenge: 'Analog RSSI next to video and digital lines',
          response: 'On the PCB, video moved to the opposite layer and the RSSI trace was shortened from 59 mm to 36 mm, away from the Nano’s digital pins.'
        },
        {
          challenge: 'Uncertain signal bearing',
          response: 'Bench tests will check whether the strongest RSSI reading corresponds to useful pointing, including reflections and close-range saturation.'
        }
      ],
      results: [
        'Fusion concept assembly with a 3:1 GT2 belt drive and a separately supported output shaft.',
        'Custom carrier PCB fully routed with zero ERC and DRC violations; not yet fabricated or tested.',
        'All components received; Version 1 assembly is underway.',
        'Staged bench-test plan defined; no tracking results have been measured yet.'
      ],
      tools: ['KiCad', 'Schematic Capture', 'PCB Layout', 'Design Rules (DRC/ERC)', 'Power Distribution', 'Level Shifting', 'Autodesk Fusion', 'Mechanical Design', 'Arduino Nano', 'RF Integration']
    },
    media: [
      {
        src: fpvAntennaTrackerFrontPhoto,
        alt: 'Front isometric Fusion render of the FPV antenna tracker concept',
        caption: 'Front isometric Fusion concept; the antenna model is a placeholder for the selected RHCP patch',
        layout: 'landscape',
        thumbnailScale: 1.6
      },
      {
        src: fpvAntennaTrackerBackPhoto,
        alt: 'Back isometric Fusion render of the FPV antenna tracker concept',
        caption: 'Back isometric view of the rotating platform and electronics layout; antenna geometry is provisional',
        layout: 'landscape',
        thumbnailScale: 1.6
      },
      {
        src: fpvAntennaTrackerSidePhoto,
        alt: 'Side Fusion render of the FPV antenna tracker concept',
        caption: 'Side view of the belt-drive and antenna mount concept',
        layout: 'landscape',
        thumbnailScale: 1.6
      },
      {
        src: antennaTrackerPcbRenderPhoto,
        alt: 'KiCad 3D render of the antenna tracker carrier PCB with screw terminals, header sockets, resistors, and capacitors',
        caption: 'KiCad 3D render of the carrier PCB; designed, not yet fabricated',
        layout: 'landscape',
        thumbnailFit: 'contain'
      },
      {
        src: antennaTrackerPcbLayoutPhoto,
        alt: 'Two-layer board layout of the antenna tracker carrier PCB showing top and bottom copper, ground pour, and silkscreen',
        caption: 'Two-layer board layout, 54 × 73 mm, with bottom ground pour',
        layout: 'portrait'
      },
      {
        src: antennaTrackerSchematicPhoto,
        alt: 'KiCad schematic of the antenna tracker carrier board with the Arduino Nano, TB6612 driver sockets, RX5808 connector, and resistor dividers',
        caption: 'Carrier board schematic: Nano, TB6612 sockets, RX5808 connector, and level-shifting dividers',
        layout: 'landscape',
        thumbnailFit: 'contain'
      }
    ]
  },
  {
    slug: 'cubesat-development',
    walkthrough: {
      'intro': { title: 'Start here', text: 'I lead embedded systems for our CubeSat team. This page covers building and bringing up the flight computer.' },
      'work': { title: 'From bare board to boot', text: 'I hand-assembled the board, reflowing fine-pitch parts and inspecting them under a microscope, then configured the bootloaders and validated the first AM335x startup.' },
      'gallery': { title: 'In the gallery', text: 'Parts going onto solder paste, the reflowed board, the printed frame, and the team at the showcase.' }
    },
    title: 'CubeSat Development',
    role: 'Embedded Systems Lead',
    organization: 'Florida Institute of Technology',
    dates: 'Aug 2025 - Present',
    description:
      'Flight-computer assembly and embedded bring-up for a CubeSat, from PCB build through processor configuration.',
    overview:
      'I built and validated the CubeSat flight computer, handling PCB assembly, processor bring-up, and early embedded setup for mission readiness.',
    bullets: [
      'Hand-assembled and reflow-soldered the flight-computer PCB, managing paste and flux and checking fine-pitch alignment under a microscope.',
      'Integrated the Octavo OSD3358-SM-RED system-in-package and configured the bootloaders and boot pathways.',
      'Validated initial AM335x bring-up with open-source tools and structured debugging checkpoints.'
    ],
    fullDetails: [],
    categories: ['Software', 'Mechatronics', 'Defense'],
    tags: ['Embedded Linux', 'PCB Assembly', 'Reflow Soldering', 'AM335x', 'GitHub'],
    visual: 'from-forest-surface via-forest-raised to-forest-base',
    coverImage: cubesatReflowPhoto,
    coverAlt: 'Reflow-soldered CubeSat flight computer PCB',
    media: [
      {
        src: cubesatReflowPhoto,
        alt: 'Reflow-soldered CubeSat flight computer PCB',
        caption: 'Reflow-soldered CubeSat flight computer PCB'
      },
      {
        src: cubesatSmdPastePhoto,
        alt: 'Placing SMD components onto solder paste on the Oresat board',
        caption: 'Placing SMD components onto solder paste on the Oresat board'
      },
      {
        src: cubesatFramePhoto,
        alt: '3D-printed CubeSat frame',
        caption: '3D-printed CubeSat frame'
      },
      {
        src: cubesatGroupPhoto,
        alt: 'CubeSat team photo at showcase',
        caption: 'CubeSat team photo at the project showcase'
      }
    ]
  },
  {
    slug: 'loc-iris-model-rocket',
    walkthrough: {
      'intro': { title: 'Start here', text: 'My NAR Level 1 high-power certification rocket, built over 2026 and flown on November 14.' },
      'work': { title: 'Recovery is the detail', text: 'A chute release kept the parachute packed until 600 ft so the rocket wouldn’t drift far. The parachute opened as planned and the rocket was recovered, completing the certification.' },
      'gallery': { title: 'In the gallery', text: 'Start with the launch video, then the recovery and the build: fin fiberglassing, dry fit, and the motor mount.' }
    },
    title: 'Loc Iris Model Rocket',
    role: 'Builder',
    organization: 'Personal Project',
    dates: 'Mar 2026 - Nov 2026',
    cardDates: 'Mar 2026 - Nov 2026',
    status: 'NAR Level 1 Certified · Successful Recovery',
    statusTone: 'complete',
    description:
      'Built and launched a Loc Iris high-power model rocket to earn NAR Level 1 high-power rocketry certification, flying an H135 motor with a Jolly Logic Chute Release for low-altitude parachute deployment.',
    overview:
      'After building the rocket with fiberglass-reinforced fins, I launched it on November 14, 2026, at the Palm Bay compound launch site on an H135 motor. A Jolly Logic Chute Release kept the parachute closed until the rocket descended to 600 ft to reduce drift. The parachute opened as planned, the recovery was smooth, and the rocket was recovered, completing my NAR Level 1 high-power rocketry certification.',
    bullets: [],
    fullDetails: [
      'Applied fiberglass reinforcement to the fins to improve strength and flight durability.',
      'Flew the rocket on an H135 motor at the Palm Bay compound launch site on November 14, 2026.',
      'Integrated a Jolly Logic Chute Release so the parachute stayed bundled after ejection and opened at 600 ft, limiting drift during descent.',
      'Pre-flight simulation estimated a maximum speed of Mach 0.46 and an apogee of 2,446 ft. These are simulated values, not flight-measured data.',
      'The parachute opened, the descent was smooth, and the rocket was recovered, completing NAR Level 1 high-power rocketry certification.'
    ],
    categories: ['Mechanical Design', 'Manufacturing'],
    tags: ['Model Rocketry', 'High-Power Rocketry', 'NAR Level 1', 'H135 Motor', 'Jolly Logic Chute Release', 'Flight Simulation', 'Fiberglassing', 'Assembly'],
    visual: 'from-forest-surface via-forest-raised to-forest-base',
    coverImage: locIrisLaunchPadPhoto,
    coverAlt: 'Thomas Weik standing beside the Loc Iris rocket on the launch pad',
    coverPosition: 'object-[center_55%]',
    media: [
      {
        src: locIrisLaunchPadPhoto,
        alt: 'Thomas Weik standing beside the Loc Iris rocket on the launch pad',
        caption: 'On the pad before launch at the Palm Bay compound',
        layout: 'portrait'
      },
      {
        src: locIrisLaunchVideoPoster,
        videoSrc: 'videos/loc-iris-launch.mp4',
        alt: 'Video of the Loc Iris rocket launching on an H135 motor',
        caption: 'Launch video: H135 motor',
        layout: 'portrait'
      },
      {
        src: locIrisRecoveryPhoto,
        alt: 'Loc Iris rocket and yellow parachute recovered in a grass field',
        caption: 'Recovered after a smooth 600 ft chute release',
        layout: 'portrait'
      },
      {
        src: locIrisFinFiberglassingPhoto,
        alt: 'Fiberglassing the fins on the Loc Iris model rocket',
        caption: 'Fiberglass reinforcement on the fins',
        layout: 'landscape'
      },
      {
        src: locIrisDryfitAssemblyPhoto,
        alt: 'Dry fit assembly of the Loc Iris rocket',
        caption: 'Dry fit assembly of the rocket',
        layout: 'portrait'
      },
      {
        src: locIrisMotorMountAssemblyPhoto,
        alt: 'Motor mount assembly of the Loc Iris rocket post epoxy',
        caption: 'Motor mount assembly after epoxy',
        layout: 'landscape'
      }
    ]
  },
  {
    slug: 'robotic-arm-vision-pick',
    walkthrough: {
      'intro': { title: 'Start here', text: 'A two-person project: a 3D-printed arm that uses a wrist camera to find AprilTags and pick up objects. Version 1 is complete, and we are now designing Version 2. Drag the model above to see the joints.' },
      'work': { title: 'Vision to motion', text: 'I co-designed the arm in Onshape, printed every part, and connected the Raspberry Pi vision code to a Duet3D controller that drives the joint stepper motors.' },
      'roadmap': { title: 'Why there is a Version 2', text: 'Version 1 taught us that the arm was too heavy for its motors. The joints ran close to the steppers’ holding torque, so the arm’s own weight pulled them slightly off position and made it imprecise. Version 2 puts a 3D-printed cycloidal gearbox at each joint to multiply motor torque, drives the motors from boards we are designing ourselves, and adds a softer gripper with force sensing.' },
      'gallery': { title: 'In the gallery', text: 'The Version 1 CAD model, the arm during assembly, and its control electronics.' }
    },
    title: 'Robotic Arm Vision Pick-and-Place',
    role: 'Co-Designer & Systems Integrator',
    organization: 'Personal Project',
    dates: 'Mar 2026 - Present',
    cardDates: '2026 - Present',
    status: 'Version 1 Complete · Version 2 In Design',
    statusTone: 'complete',
    description:
      'Designed and built a 3D-printed robotic arm with AprilTag vision guidance for pick-and-place. Version 1 is complete; Version 2 adds 3D-printed cycloidal gearboxes, custom motor-driver PCBs, and a force-sensing gripper.',
    overview:
      'In a two-person team, I co-designed the arm in Onshape, animated the assembly motion, and integrated the vision and control stack for AprilTag-guided pickup. Version 1 is complete, but the arm turned out to be too heavy for its joint motors: operating near their holding torque, the steppers deflected under load and the arm lost precision. Version 2 adds direct-driven, 3D-printed cycloidal gearboxes to multiply joint torque, custom motor-driver PCBs, and a gripper printed in flexible filament with force sensors for a more secure grip. Because of other ongoing projects, a completion date for Version 2 is not yet set.',
    bullets: [
      'Modeled the arm in Onshape, animated joint motion in the assembly, and 3D-printed all components for final assembly.',
      'Integrated a wrist-mounted camera and AprilTag recognition on a Raspberry Pi to detect targets.',
      'Wired the robot and developed software to coordinate the Raspberry Pi vision pipeline with a Duet3D motion controller.'
    ],
    fullDetails: [
      'Validated joint ranges and motion sequencing through Onshape assembly animations before printing.',
      'Testing Version 1 showed the arm’s weight loaded the joint steppers close to their holding torque, letting the joints deflect off their commanded positions.',
    ],
    roadmap: {
      nav: 'Version 2',
      eyebrow: 'Next version',
      title: 'Version 2: more torque and a better grip',
      intro: 'Version 1 is complete, but its joint motors were working near their holding torque, so the arm’s weight could deflect the joints and cost precision. Version 2 is in design to give the joints far more torque margin and to grip objects more effectively. A completion date is not yet set because of other ongoing projects.',
      items: [
        {
          title: 'Cycloidal gearboxes',
          description: 'Direct-driven, 3D-printed cycloidal gearboxes add a high-ratio, low-backlash reduction at each joint, multiplying motor torque so the arm’s weight no longer pushes the motors near their limit.'
        },
        {
          title: 'Custom motor-driver PCBs',
          description: 'Custom-designed motor-driver boards to run the joint motors.'
        },
        {
          title: 'Compliant gripper',
          description: 'A gripper printed in flexible filament so the fingers can conform to the object being picked up.'
        },
        {
          title: 'Force sensing',
          description: 'Force sensors in the gripper so the arm can grab objects more effectively.'
        }
      ]
    },
    categories: ['Mechatronics', 'Computer Vision', 'Mechanical Design', 'Software'],
    tags: ['Onshape', '3D Printing', 'Raspberry Pi', 'AprilTag', 'Duet3D', 'Motion Control', 'Cycloidal Gearboxes', 'PCB Design'],
    visual: 'from-forest-surface via-forest-raised to-forest-base',
    modelPath: 'models/robotic-arm-vision-pick.glb',
    coverImage: robotArmCADPhoto,
    coverAlt: 'Robot arm CAD model',
    coverFit: 'contain',
    media: [
      {
        src: robotArmCADPhoto,
        alt: 'Robot arm CAD model',
        caption: 'Version 1 CAD model of the robotic arm',
        layout: 'landscape'
      },
      {
        src: robotArmBuildPhoto,
        alt: 'Robot arm assembled build',
        caption: 'Version 1 during assembly',
        layout: 'landscape'
      },
      {
        src: robotArmControlPhoto,
        alt: 'Duet board with Raspberry Pi for the robot arm',
        caption: 'Raspberry Pi connected to the Duet board in its housing',
        layout: 'landscape'
      }
    ]
  },
  {
    slug: '3-axis-camera-tracking-gimbal',
    walkthrough: {
      'intro': { title: 'Start here', text: 'A three-axis camera gimbal that stabilizes with an IMU and tracks a target with computer vision. Pan and tilt are built and tested; roll is next.' },
      'goal': { title: 'The constraint', text: 'Everything was shaped by cheap micro servos with very little torque. The mechanism had to carry the loads so the servos didn’t have to.' },
      'specs': { title: 'Two computers', text: 'Control is split: an Orange Pi runs the vision, and an Arduino runs the servos and IMU, linked over USB serial.' },
      'architecture': { title: 'Follow the data', text: 'The camera image becomes a pointing error on the Orange Pi, travels over serial to the Arduino, is combined with the IMU’s orientation, and becomes a servo command.' },
      'design': { title: 'Five prototypes in two weeks', text: 'Each build showed where the frame flexed or bound, and that went straight into the next CAD revision.' },
      'challenges': { title: 'A power problem, not a code problem', text: 'The servo jitter came from voltage drop and noise in the breadboard wiring. Powering the servos directly from the buck converter reduced it.' },
      'results': { title: 'Where it stands', text: 'Two-axis stabilization works in a hardware proof test. Full tracking integration, final tuning, and the roll axis are still in progress.' },
      'gallery': { title: 'In the gallery', text: 'Renders of the current design from the front and back.' }
    },
    title: '3-Axis Tracking and Stabilization Gimbal',
    role: 'Mechanical & Controls Designer',
    organization: 'Independent Personal Project',
    dates: 'May 2026 - Present',
    cardDates: '2026 - Present',
    status: 'In Development · Controls Programming & Tuning',
    description:
      'Designed, printed, and troubleshot five camera-gimbal prototypes in two weeks, rapidly refining the mechanics before integrating stabilization and computer-vision tracking.',
    overview:
      'This personal project integrates mechanical design, embedded controls, and computer vision into a compact pan, tilt, and roll camera platform. Pan-and-tilt stabilization has been built and demonstrated; roll integration and final control tuning remain in progress.',
    bullets: [
      'Designed a custom 3-axis pan, tilt, and roll mechanism around compact servo actuators and bearing-supported rotating joints.',
      'Completed five design, print, and troubleshooting iterations in two weeks, using hands-on build and motion-test findings to guide each revision.',
      'Integrated BNO055 orientation feedback for real-time yaw, pitch, and roll stabilization.',
      'Developed OpenCV-based vision tracking to detect a target and generate pan/tilt corrections from camera position error.',
      'Implemented serial communication between an Orange Pi vision computer and Arduino-based servo controller.',
      'Iteratively refined the mechanical structure and actuator interfaces to reduce loading, improve stiffness, and minimize servo jitter.'
    ],
    fullDetails: [
      'Created the gimbal structure in Onshape and manufactured iterative prototypes using FDM 3D printing, refining geometry for stiffness, compact packaging, bearing support, servo mounting, and reduced rotational inertia.',
      'Engineered the mechanical architecture around the torque limitations of low-cost micro servos, using bearing-supported axes, controlled load paths, reduced moment arms, and lightweight structures to minimize radial loading and actuator torque requirements.',
      'Developed a compact mechanical interface between servo outputs and bearing-supported gimbal axes, allowing structural loads to be carried by the frame and bearings rather than relying entirely on the servo output shafts.',
      'Integrated a BNO055 9-DOF IMU over I2C and established the physical-to-sensor axis mapping required to convert measured orientation into yaw, pitch, and roll compensation commands.',
      'Built an embedded control architecture using an Arduino Uno for servo actuation and an Orange Pi 4 Pro for OpenCV image processing, connected through serial communication.',
      'Implemented camera-based target detection and proportional position correction using image-space error relative to the center of the video frame.'
    ],
    categories: ['Mechatronics', 'Computer Vision', 'Mechanical Design', 'Software'],
    tags: ['Onshape', 'OpenCV', 'Arduino', 'Orange Pi', 'BNO055', 'Controls', 'FDM Printing', 'Prototyping'],
    visual: 'from-forest-surface via-forest-raised to-forest-base',
    modelPath: 'models/three-axis-gimbal.glb',
    coverImage: gimbalFrontIsoPhoto,
    coverAlt: 'Custom three-axis camera gimbal with pan, tilt, and roll stabilization hardware',
    coverFit: 'contain',
    technicalCaseStudy: {
      objective:
        'Build a compact three-axis camera platform that stabilizes a camera and tracks a visible target, working within the torque and precision limits of low-cost hobby servos.',
      currentStatus:
        'Pan and tilt have been physically built and tested in a stabilization proof test. The vision and serial-control architecture is established. Current work focuses on programming and tuning the stabilization and tracking controls; final smoothing, full tracking integration, and the roll axis remain in progress.',
      specifications: [
        { label: 'Motion architecture', value: 'Pan, tilt, and roll; pan and tilt currently built' },
        { label: 'Real-time controller', value: 'Arduino Uno for BNO055 processing and servo commands' },
        { label: 'Vision computer', value: 'Orange Pi 4 Pro, 6 GB' },
        { label: 'Orientation sensor', value: 'BNO055 9-DOF absolute orientation IMU' },
        { label: 'Actuation', value: 'Three low-cost MS18-class micro servos' },
        { label: 'Camera', value: 'Logitech C270 USB webcam' },
        { label: 'Servo power', value: 'XL4015 buck converter' },
        { label: 'Communication', value: 'USB serial between Orange Pi and Arduino' }
      ],
      architecture: [
        {
          title: 'Camera + OpenCV',
          description: 'The Orange Pi processes the camera image, detects a green target, and calculates image-space pointing corrections.'
        },
        {
          title: 'USB serial link',
          description: 'Desired pointing corrections move from the Orange Pi vision process to the Arduino controller.'
        },
        {
          title: 'Arduino + BNO055',
          description: 'The Arduino reads orientation feedback, applies axis mapping, and generates conservative servo commands.'
        },
        {
          title: 'Servo-driven gimbal',
          description: 'Bearing-supported pan, tilt, and planned roll axes position the camera while limiting direct structural load on servo shafts.'
        }
      ],
      designSections: [
        {
          title: 'Mechanical design & prototyping',
          items: [
            'Modeled the gimbal, servo mounts, rotating frames, and bearing interfaces in Onshape.',
            'Designed, printed, and troubleshot five iterations in two weeks, feeding fit, stiffness, and motion findings back into CAD.',
            'Bearing-supported joints carry the structural load so the servo shafts do not.',
            'Shortened moment arms and removed printed mass to cut servo torque demand and wobble.'
          ]
        },
        {
          title: 'Electrical & computing',
          items: [
            'Integrated an Arduino Uno, Orange Pi 4 Pro, BNO055 IMU, three micro servos, a USB webcam, and an XL4015 regulator.',
            'Moved servo power off the breadboard to the buck converter after testing showed lower jitter.',
            'Linked the Linux vision computer and the Arduino over USB serial.'
          ]
        },
        {
          title: 'Software & controls',
          items: [
            'Python and OpenCV detect a green target and compute proportional pan and tilt corrections from its offset to frame center.',
            'Arduino firmware reads BNO055 orientation, maps it to the pan, tilt, and roll axes, and corrects reversed axes.',
            'Conservative software travel limits keep the mechanism off its physical stops.'
          ]
        }
      ],
      challenges: [
        {
          challenge: 'Servo jitter and unstable power delivery',
          response: 'Traced jitter to voltage drop, distribution losses, and noise; powering the servos directly from the buck converter performed better than breadboard routing.'
        },
        {
          challenge: 'Excessive actuator loading',
          response: 'Reduced moment arms, removed unnecessary mass, and moved structural loads onto bearings and shafts.'
        },
        {
          challenge: 'IMU axis and direction errors',
          response: 'Validated the sensor-to-mechanism mapping and corrected reversed yaw and pitch behavior in firmware.'
        },
        {
          challenge: 'Controller communication',
          response: 'Troubleshot Arduino pins, USB serial behavior, and Linux serial-driver conflicts to establish the split-compute architecture.'
        }
      ],
      results: [
        'Demonstrated BNO055-based pan-and-tilt stabilization in a hardware proof test.',
        'Demonstrated independent pan and tilt servo motion within conservative software limits.',
        'Established the computer-vision and serial-control architecture with green-target detection.',
        'Improved stiffness and reduced servo loading across five printed design revisions.'
      ],
      tools: ['Onshape', 'FDM Printing', 'Rapid Prototyping', 'Arduino', 'Orange Pi', 'BNO055 IMU', 'Python', 'OpenCV', 'Serial Communication', 'Controls']
    },
    media: [
      {
        src: gimbalFrontIsoPhoto,
        alt: 'Front isometric view of the custom three-axis camera gimbal',
        caption: 'Front isometric view of the gimbal',
        layout: 'landscape',
        thumbnailFit: 'contain'
      },
      {
        src: gimbalBackIsoPhoto,
        alt: 'Back isometric view of the custom three-axis camera gimbal',
        caption: 'Back isometric view of the gimbal',
        layout: 'landscape',
        thumbnailFit: 'contain'
      },
      {
        src: gimbalFrontSquarePhoto,
        alt: 'Front square view of the custom three-axis camera gimbal',
        caption: 'Front square view of the gimbal',
        layout: 'landscape',
        thumbnailFit: 'contain'
      }
    ]
  },
  {
    slug: 'portfolio-website',
    walkthrough: {
      'intro': { title: 'Start here', text: 'You’re looking at it. I built this site to show CAD work as interactive 3D models instead of screenshots.' },
      'work': { title: 'Under the hood', text: 'The 3D viewers come from a script that converts STEP exports into web models. Images are resized automatically, and every push deploys through GitHub Actions.' },
      'gallery': { title: 'In the gallery', text: 'Desktop and mobile screenshots, and the development setup.' }
    },
    title: 'Portfolio Website',
    role: 'Designer & Developer',
    organization: 'Personal Project',
    dates: '2026',
    description:
      'Built and deployed a responsive engineering portfolio with interactive 3D CAD viewers and structured React content.',
    overview:
      'I designed and implemented this portfolio as a single-page React app focused on clear technical communication across desktop and mobile.',
    bullets: [
      'Developed the site using React, Vite, and Tailwind CSS with reusable components for easy updates.',
      'Added interactive 3D model viewers so visitors can inspect CAD projects directly in the browser.',
      'Optimized navigation, layouts, images, and viewer interactions for mobile screens.',
      'Used Codex to iterate quickly and deployed the site through GitHub.'
    ],
    fullDetails: [
      'Converts STEP exports from CAD into compressed GLB models with a Node script so full assemblies load in the browser.',
      'An image script generates responsive WebP sizes for every photo to keep pages fast on mobile.',
      'Deploys automatically to GitHub Pages through GitHub Actions on every push.'
    ],
    categories: ['Software'],
    tags: ['React', 'Vite', 'Tailwind CSS', '3D CAD Viewer', 'Responsive Design', 'Visual Studio Code', 'Codex', 'GitHub'],
    visual: 'from-forest-surface via-forest-raised to-forest-base',
    coverImage: portfolioCoverPhoto,
    coverAlt: 'Current desktop homepage of the portfolio website',
    coverPosition: 'object-top',
    media: [
      {
        src: portfolioCoverPhoto,
        alt: 'Current desktop homepage of the portfolio website',
        caption: 'Desktop portfolio homepage',
        thumbnailFit: 'contain'
      },
      {
        src: portfolioProjectsPhoto,
        alt: 'Portfolio projects page showing an interactive 3D CAD model preview',
        caption: 'Projects page with an interactive 3D CAD viewer',
        thumbnailFit: 'contain'
      },
      {
        src: portfolioBackendPhoto,
        alt: 'Portfolio website backend screenshot with Codex',
        caption: 'Building the portfolio with Codex support'
      },
      {
        src: portfolioMobilePhoto,
        alt: 'Mobile portfolio homepage with the responsive navigation menu expanded',
        caption: 'Mobile navigation and responsive homepage',
        layout: 'portrait'
      }
    ]
  },
  {
    slug: 'menzi-muck-m220x-reverse-engineering',
    walkthrough: {
      'intro': { title: 'Start here', text: 'A course project: reverse-engineering the Menzi Muck M220x walking excavator in Creo.' },
      'work': { title: 'No source CAD', text: 'There was only documentation. I derived dimensions from it, kept one consistent set of scale assumptions, and constrained the joints so the model moves like the real machine.' },
      'gallery': { title: 'In the gallery', text: 'Assembly drawings of the full machine and the claw subsystem.' }
    },
    title: 'Menzi Muck M220x Reverse Engineering',
    role: 'CAD Modeling & Documentation',
    organization: 'Academic Project',
    dates: 'Course Project',
    description:
      'Reverse-engineered a scale CAD model of the Menzi Muck M220x in Creo Parametric using technical documentation and subsystem references.',
    overview:
      'Used Creo Parametric to derive geometry, motion behavior, and subsystem relationships for a complete scaled CAD model.',
    bullets: [
      'Translated published specifications into subsystem models with consistent dimensional assumptions.',
      'Mapped mechanical interfaces and kinematic constraints so the model articulates like the real machine.',
      'Created assembly drawings to communicate component relationships and support design review.'
    ],
    fullDetails: [],
    categories: ['Mechanical Design', 'Manufacturing'],
    tags: ['Reverse Engineering', 'Creo Parametric', 'Assembly Drawings', 'Mechanical Interfaces', 'Motion Constraints'],
    visual: 'from-forest-surface via-forest-raised to-forest-base',
    coverImage: menziMuckOverviewDrawingPhoto,
    coverAlt: 'Menzi Muck overview drawing',
    coverFit: 'contain',
    media: [
      {
        src: menziMuckOverviewDrawingPhoto,
        alt: 'Menzi Muck overview drawing',
        caption: 'Overview drawing of the Menzi Muck M220x',
        layout: 'landscape'
      },
      {
        src: menziMuckClawDrawingPhoto,
        alt: 'Menzi Muck claw drawing',
        caption: 'Claw subsystem drawing for the Menzi Muck M220x',
        layout: 'landscape'
      }
    ]
  }
]

export const education: EducationItem[] = [
  {
    school: 'Florida Institute of Technology',
    degree: 'B.S. Mechanical Engineering',
    minor: 'Nanotechnology',
    location: 'Melbourne, Florida',
    dates: 'Aug 2023 - May 2027 (Expected)',
    activities: [
      'Tau Kappa Epsilon',
      'AIAA',
      'ARES',
      'Motorsports Club',
      'Council of Presidents',
      "Dean's List",
      'Gamma Sigma Alpha Honor Society',
      'Order of Omega Honor Society'
    ],
    highlights: [
      "Dean's List Scholar",
      'Member: AIAA, ARES, Gamma Sigma Alpha Honor Society, Order of Omega Honor Society'
    ]
  }
]

export const coursework: string[] = [
  'Control Systems',
  'Design Machine Elements',
  'Design Methodologies',
  'Dynamics',
  'Electric and Electronic Circuits',
  'Engineering Thermodynamics I',
  'Engineering Thermodynamics II',
  'Fluid Mechanics',
  'Fluid Mechanics Laboratory',
  'Heat Transfer',
  'Mechanics of Materials',
  'Modeling Dynamic Systems',
  'Materials Science and Engineering',
  'Nano-Science/Technology Laboratory',
  'Intro to Partial Differential Equations and Applications',
  'Intro to Software Development with C++',
  'Solids Modeling',
  'Scientific and Technical Communication'
]

export const certifications: Credential[] = [
  {
    title: 'PTC Creo Qualified Role: Design Engineer I',
    issuer: 'PTC',
    issued: 'Dec 2026',
    url: 'https://www.credly.com/badges/11489245-8a72-4ea2-90ac-b6640ab47bd9/public_url'
  },
  {
    title: 'PTC Certified: Creo Product Proficiency',
    issuer: 'PTC',
    issued: 'Dec 2026',
    url: 'https://www.credly.com/badges/05f6ceb9-99f6-4b2c-ba60-a5c9d6d509a1/public_url'
  },
  {
    title: 'NAR Level 1 High-Power Rocketry Certification',
    issuer: 'National Association of Rocketry',
    issued: 'Nov 2026'
  },
  {
    title: 'Lean Six Sigma White Belt',
    issuer: 'Council for Six Sigma Certification',
    issued: 'Oct 2025'
  },
  {
    title: 'Commercial Assistance Towing Endorsement',
    issuer: 'U.S. Coast Guard',
    issued: 'Jul 2025'
  },
  {
    title: 'Master of 100 GRT Inland License',
    issuer: 'U.S. Coast Guard',
    issued: 'Jul 2025',
    expires: 'Jul 2030'
  },
  {
    title: 'TWIC',
    issuer: 'TSA',
    issued: 'Feb 2023'
  },
  {
    title: 'Forklift Certification',
    issuer: 'Liftoff Certifications',
    issued: 'Jan 2025',
    expires: 'Jan 2028',
    credentialId: '450111247'
  },
  {
    title: 'Stop the Bleed',
    issuer: 'American College of Surgeons',
    issued: 'Feb 2024',
    expires: 'Feb 2026'
  },
  {
    title: 'CPR & AED',
    issuer: 'HSI',
    issued: 'Feb 2024',
    expires: 'Feb 2026',
    credentialId: '5584174'
  }
]

export const awards: Award[] = [
  {
    title: 'Fraternity Man of the Year',
    issuer: 'Florida Tech Office of Greek Life',
    date: 'Dec 2025'
  },
  {
    title: '2025 Gamma Sigma Alpha Academic Scholarship',
    issuer: 'Gamma Sigma Alpha',
    date: 'Aug 2025'
  },
  {
    title: 'TKE Omicron Nu Chapter Scholarship',
    issuer: 'Tau Kappa Epsilon',
    date: 'Apr 2025'
  },
  {
    title: 'Fraternal Order of Police Scholarship',
    issuer: 'Fraternal Order of Police',
    date: 'Jun 2023'
  },
  {
    title: 'VFW Post #433 Scholarship',
    issuer: 'VFW Post #433',
    date: 'Jun 2023'
  },
  {
    title: 'Eagle Scout',
    issuer: 'Boy Scouts of America',
    date: 'Dec 2022'
  }
]

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'UAS',
  'RF Design',
  'Mechatronics',
  'Manufacturing',
  'Computer Vision',
  'Software',
  'Mechanical Design'
]

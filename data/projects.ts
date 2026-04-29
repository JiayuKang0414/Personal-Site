export type ProjectSize =
  | "feature"
  | "wide"
  | "tall"
  | "square"
  | "compact"
  | "petite";

export type ProjectTone = "light" | "dark";

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  label: string;
  meta: string;
  year: string;
  category: string;
  size: ProjectSize;
  tone: ProjectTone;
  summary: string;
  context: string;
  challenge: string;
  solution: string;
  timeline: string;
  team?: string;
  role?: string;
  tools: string[];
  researchMethods: string[];
  legacyPath: string;
  coverImage: string;
  gallery: ProjectImage[];
};

export const projects: Project[] = [
  {
    slug: "make-friends-at-su",
    title: "Make Friends at SU",
    label: "Featured",
    meta: "Service Design / 2020",
    year: "2020",
    category: "Student Experience",
    size: "feature",
    tone: "light",
    summary:
      "A research-led campus app concept that helps Syracuse students discover activities, find common ground, and build social connections beyond the classroom.",
    context:
      "The project began with a simple but urgent question: why do so many students still feel isolated even when a university offers events, clubs, and support services? Through interviews, surveys, and observation, the team found a gap between what campus provides and what students actually experience.",
    challenge:
      "Students struggled to meet new people outside their existing circles, many had limited awareness of campus resources, and existing events rarely created meaningful opportunities for strangers to connect.",
    solution:
      "We designed a service that combines campus event discovery with interest-based matching, helping students find activities they genuinely want to attend and meet others who want to participate too.",
    timeline: "2 months",
    team: "Jiayu Kang, Shane",
    role:
      "Team lead across UX strategy, interaction design, user research, and user testing.",
    tools: [
      "Sketch",
      "Photoshop",
      "InVision",
      "Lucidchart",
      "Flipaclip",
      "Whiteboard",
      "Illustration"
    ],
    researchMethods: [
      "Qualitative and quantitative analysis",
      "User interviews",
      "Observation",
      "Immersive research",
      "Persona creation",
      "User journey mapping",
      "Wireframing",
      "Clickable prototyping"
    ],
    legacyPath: "make friends at SU.html",
    coverImage: "/legacy-projects/make-friends-at-su/makefriendsatsu.jpg",
    gallery: [
      {
        src: "/legacy-projects/make-friends-at-su/survey11.png",
        alt: "System concept diagram for Make Friends at SU",
        caption: "The core concept pairs students through shared activities instead of forcing connection through generic social features."
      },
      {
        src: "/legacy-projects/make-friends-at-su/survey18.png",
        alt: "Home page screens for the Make Friends at SU app",
        caption: "The app reframes campus life as a browsable, welcoming set of opportunities rather than a scattered stream of emails."
      },
      {
        src: "/legacy-projects/make-friends-at-su/survey16.png",
        alt: "Matching page interface for Make Friends at SU",
        caption: "Matching tools let students shape who they meet and when, making the experience feel safer and more intentional."
      }
    ]
  },
  {
    slug: "green-lakes",
    title: "Green Lakes State Park AR Brochure",
    label: "AR",
    meta: "Immersive Experience / 2020",
    year: "2020",
    category: "Augmented Reality",
    size: "compact",
    tone: "dark",
    summary:
      "A printed brochure transformed into an augmented park portal, blending storytelling, video, and interactive content to promote Green Lakes State Park in a more memorable way.",
    context:
      "Green Lakes is one of the most beautiful parks near Syracuse, yet interviews suggested many local students barely knew it existed. The project explored how promotion could become more experiential rather than informational.",
    challenge:
      "Traditional brochures communicate facts, but they rarely capture atmosphere, scale, or the emotional appeal of a destination. The park needed a more vivid introduction.",
    solution:
      "I designed an AR brochure that combines QR-triggered experiences, 3D content, and filmed footage so the printed artifact becomes a gateway into the park rather than a flat piece of marketing.",
    timeline: "1 month",
    role:
      "Led UX design, AR concept development, research, prototyping, and supporting video production.",
    tools: ["8th Wall", "Drone", "Photoshop", "Notecards", "Post-its"],
    researchMethods: [
      "User interviews",
      "User journey mapping",
      "User flow",
      "Wireframing",
      "Paper prototyping",
      "High-fidelity prototyping"
    ],
    legacyPath: "greenlake.html",
    coverImage: "/legacy-projects/green-lakes/greenlake.jpg",
    gallery: [
      {
        src: "/legacy-projects/green-lakes/coverpage2.png",
        alt: "Green Lakes brochure cover design",
        caption: "The brochure was conceived as a portable park interface rather than a conventional handout."
      },
      {
        src: "/legacy-projects/green-lakes/centerpage.png",
        alt: "Green Lakes AR interaction instructions",
        caption: "Simple onboarding around the QR interaction made the AR layer easier for first-time visitors to understand."
      },
      {
        src: "/legacy-projects/green-lakes/green lake center page copy.jpg",
        alt: "Interior brochure layout for Green Lakes State Park AR project",
        caption: "The interior spread balances scenic storytelling with a clear invitation to interact."
      }
    ]
  },
  {
    slug: "strong-museum",
    title: "Strong Museum: Nostalgia Arcade",
    label: "360 Video",
    meta: "Cultural Storytelling / 2020",
    year: "2020",
    category: "Immersive Media",
    size: "compact",
    tone: "dark",
    summary:
      "A 360-degree storytelling project that documents a nostalgic arcade environment and reintroduces its atmosphere, memory, and social energy to a wider audience.",
    context:
      "As cities modernize, small spaces charged with cultural memory often disappear or lose visibility. The nostalgia arcade at the Strong Museum felt like one of those places worth preserving through experience, not just documentation.",
    challenge:
      "How do you communicate the emotional texture of a place built on memory, sound, movement, and intergenerational exchange without reducing it to static images?",
    solution:
      "I used 360-degree video to create a more embodied point of view, allowing visitors to experience the space spatially and emotionally rather than as a detached record.",
    timeline: "2 weeks",
    role: "Led research, immersive storytelling, video planning, and experience design.",
    tools: [
      "Insta360 Studio",
      "Insta360 Camera",
      "Photoshop",
      "Premiere",
      "Whiteboard"
    ],
    researchMethods: [
      "Observation",
      "User interviews",
      "Persona creation",
      "User journey mapping",
      "User flow",
      "User feedback"
    ],
    legacyPath: "strong museum.html",
    coverImage: "/legacy-projects/strong-museum/strongmuseum.jpg",
    gallery: [
      {
        src: "/legacy-projects/strong-museum/gamearcade.jpg",
        alt: "Arcade environment featured in the Strong Museum project",
        caption: "The project focused on preserving the social atmosphere and visual density of the arcade itself."
      },
      {
        src: "/legacy-projects/strong-museum/360strong.jpg",
        alt: "Preview image for the Strong Museum 360 experience",
        caption: "360 capture offered a way to communicate energy, nostalgia, and orientation all at once."
      }
    ]
  },
  {
    slug: "inclusive-capsule",
    title: "DOT Inclusive Design Challenge",
    label: "Competition",
    meta: "Mobility Futures / 2020",
    year: "2020",
    category: "Inclusive Design",
    size: "wide",
    tone: "light",
    summary:
      "A future mobility concept exploring how wearable interfaces, eye tracking, and gesture control could make autonomous travel more inclusive, adaptive, and empowering.",
    context:
      "Developed in response to the U.S. Department of Transportation Inclusive Design Challenge, the project focused on how disabled passengers might enter, interact with, and travel through autonomous vehicles in more dignified ways.",
    challenge:
      "Future transportation systems cannot simply retrofit accessibility into old models. They need to rethink entry, control, communication, and comfort from the perspective of a much wider range of users.",
    solution:
      "Our proposal framed on-board VR glasses as a first-layer interface that extends the user into the vehicle, enabling multiple interaction modes while turning the ride into a flexible personal hub.",
    timeline: "Competition project",
    team:
      "Team Orange, including Syracuse design students, bio-engineering collaborators, and disability experts.",
    role:
      "Focused on concept development, inclusive experience design, and future-scenario prototyping.",
    tools: ["VR prototyping", "Gesture interaction", "Eye tracking", "Storyboarding"],
    researchMethods: [
      "User-centered research",
      "Disability-focused contextual inquiry",
      "Scenario design",
      "Concept prototyping"
    ],
    legacyPath: "Inclusive Capsule.html",
    coverImage: "/legacy-projects/inclusive-capsule/InclusiveCapsulecover.jpg",
    gallery: [
      {
        src: "/legacy-projects/inclusive-capsule/leoipad.jpg",
        alt: "Existing communication interface used by the research participant Leo",
        caption: "Real assistive workflows informed how the team thought about control, communication, and continuity."
      },
      {
        src: "/legacy-projects/inclusive-capsule/inclusive2.png",
        alt: "On-board VR glasses concept rendering",
        caption: "The wearable interface becomes an adaptive layer between passenger, vehicle, and surrounding context."
      },
      {
        src: "/legacy-projects/inclusive-capsule/inclusive5.jpg",
        alt: "Vehicle interior scenario for the inclusive mobility concept",
        caption: "The vehicle is imagined as more than transportation: a mobile space for work, communication, and personal agency."
      }
    ]
  },
  {
    slug: "360-talk",
    title: "360 TALK",
    label: "Concept",
    meta: "XR Communication / 2020",
    year: "2020",
    category: "Future Interface",
    size: "compact",
    tone: "dark",
    summary:
      "A speculative communication platform designed around 360-degree video sharing, wearable AR interfaces, and richer forms of remote presence.",
    context:
      "The project asks what happens when communication moves beyond flat screens and typed messages into more spatial, embodied forms of exchange.",
    challenge:
      "Existing social platforms support 360 media as content, but not as a native conversational channel. They do not make immersive communication feel immediate, portable, or relational.",
    solution:
      "I designed an AR-first platform with chat, contacts, and community layers built around capturing, sending, and viewing 360-degree video as easily as text or voice.",
    timeline: "Concept exploration",
    role: "Led product concepting, interface design, storytelling, and prototyping.",
    tools: ["Interface design", "XR concepting", "Prototyping"],
    researchMethods: [
      "Trend analysis",
      "Concept framing",
      "Interface prototyping",
      "Future-casting"
    ],
    legacyPath: "360 talk.html",
    coverImage: "/legacy-projects/360-talk/360talkcover.jpg",
    gallery: [
      {
        src: "/legacy-projects/360-talk/360talk1.png",
        alt: "Welcome page for 360 TALK",
        caption: "The experience starts by framing 360 video as a native mode of communication rather than a novelty format."
      },
      {
        src: "/legacy-projects/360-talk/360talk3.png",
        alt: "AR interface view of the 360 TALK concept",
        caption: "The AR interface keeps the system present but spatially lightweight in the user's environment."
      },
      {
        src: "/legacy-projects/360-talk/360talk7.png",
        alt: "Community video page from the 360 TALK concept",
        caption: "A community layer extends the product from direct messaging into immersive storytelling and discovery."
      }
    ]
  },
  {
    slug: "urreal",
    title: "URreal",
    label: "Thesis",
    meta: "Relationship Design / 2020",
    year: "2020",
    category: "Research Thesis",
    size: "wide",
    tone: "light",
    summary:
      "A thesis investigating how digital platforms can better support intimacy, self-disclosure, and care in long-distance romantic relationships.",
    context:
      "Long-distance relationships depend heavily on mediated communication, yet many digital tools still flatten the nonverbal and emotional cues that make care, responsiveness, and closeness possible.",
    challenge:
      "Partners can exchange messages constantly and still miss tone, need, vulnerability, or support. The question was not only how people communicate, but what kinds of communication actually sustain closeness.",
    solution:
      "Through survey research and comparative analysis, the project identified which communication modes are most supportive and where current platforms still fail to carry emotional nuance.",
    timeline: "Thesis research project",
    role: "Led research design, synthesis, and concept development.",
    tools: ["Survey design", "Data analysis", "Comparative analysis", "Concept development"],
    researchMethods: [
      "Online survey",
      "Secondary research",
      "Behavior analysis",
      "Feature comparison"
    ],
    legacyPath: "URreal.html",
    coverImage: "/legacy-projects/urreal/URrealcover.jpg",
    gallery: [
      {
        src: "/legacy-projects/urreal/URreal1.jpg",
        alt: "URreal survey finding visualization",
        caption: "The research compared which communication tools people rely on most in long-distance relationships."
      },
      {
        src: "/legacy-projects/urreal/URreal3.png",
        alt: "URreal chart about communication behavior",
        caption: "One recurring pattern was light, continuous texting combined with more emotionally rich video calls later in the day."
      },
      {
        src: "/legacy-projects/urreal/URreal10.png",
        alt: "Additional research visualization from URreal",
        caption: "The thesis examined how platform features shape both self-disclosure and care."
      }
    ]
  },
  {
    slug: "make-a-choice",
    title: "Make A Choice",
    label: "Campaign",
    meta: "Social Impact / 2020",
    year: "2020",
    category: "Awareness Campaign",
    size: "compact",
    tone: "dark",
    summary:
      "A visual campaign about marine plastic pollution designed to make environmental urgency feel immediate, emotional, and impossible to ignore.",
    context:
      "Although marine pollution is widely discussed, many people still experience it as distant, abstract, and unrelated to everyday life.",
    challenge:
      "Awareness alone was not enough. The campaign needed to move audiences from passive recognition to emotional engagement and personal responsibility.",
    solution:
      "I developed a campaign system built on sharp visual contrast between beauty and damage, using posters and collateral to evoke both care for the ocean and anger about pollution.",
    timeline: "45 days",
    role: "Led research, campaign strategy, and visual design.",
    tools: ["Sketch", "Photoshop", "Whiteboard", "Illustration"],
    researchMethods: [
      "Comparative analysis",
      "Competitive analysis",
      "User research",
      "Persona creation",
      "Paper prototyping"
    ],
    legacyPath: "make a choice.html",
    coverImage: "/legacy-projects/make-a-choice/makeachoice.jpg",
    gallery: [
      {
        src: "/legacy-projects/make-a-choice/competition3.png",
        alt: "Competitive analysis image from the marine pollution campaign",
        caption: "The research phase looked closely at how existing campaigns visualize pollution and emotional stakes."
      },
      {
        src: "/legacy-projects/make-a-choice/pollution7.jpg",
        alt: "Poster design from the final marine pollution campaign",
        caption: "Later versions strengthened the contrast between what the ocean could be and what it is becoming."
      },
      {
        src: "/legacy-projects/make-a-choice/pollution4.jpg",
        alt: "Campaign collateral for the marine pollution project",
        caption: "The project extended beyond posters into supporting materials that could live in everyday circulation."
      }
    ]
  },
  {
    slug: "bird-library",
    title: "Bird Library Services Improvement",
    label: "Accessibility",
    meta: "Campus Service Design / 2020",
    year: "2020",
    category: "Accessibility",
    size: "petite",
    tone: "light",
    summary:
      "A campus accessibility project focused on improving how disabled students navigate, communicate, and borrow materials inside Bird Library.",
    context:
      "As the number of registered disabled students continued to grow, the project explored where everyday library services still created unnecessary friction and exclusion.",
    challenge:
      "Students encountered barriers in wayfinding, communication, access to materials, and independent borrowing, while staff were often forced to fill systemic gaps with ad hoc support.",
    solution:
      "The team proposed a more distributed service model informed by staff interviews, immersive research, and accessibility precedents, with a focus on reducing friction in the borrowing journey.",
    timeline: "2 months",
    team:
      "Jiayu Kang, Faezeh Tabatabaeimanesh, Zihang Diao, Tianyou Hui",
    role:
      "Worked across UX and interaction design, research, testing, webpage design, and poster design.",
    tools: ["Sketch", "Photoshop", "InVision", "Lucidchart", "Whiteboard"],
    researchMethods: [
      "User interviews",
      "Immersive research",
      "Observation",
      "Case study analysis",
      "Persona creation",
      "Journey mapping"
    ],
    legacyPath: "Bird Library Services Improvement.html",
    coverImage:
      "/legacy-projects/bird-library/Bird Library Services Improvement.jpg",
    gallery: [
      {
        src: "/legacy-projects/bird-library/helpdesk.png",
        alt: "Interview notes from Bird Library help desk staff",
        caption: "Staff interviews made the service gaps visible in concrete, operational terms."
      },
      {
        src: "/legacy-projects/bird-library/immersive experience1.png",
        alt: "Immersive research documentation in Bird Library",
        caption: "Simulating the borrowing process exposed barriers that were easy to overlook from a distance."
      },
      {
        src: "/legacy-projects/bird-library/ideation.png",
        alt: "Ideation artifacts from the Bird Library accessibility project",
        caption: "Early concept work translated research insights into more inclusive service directions."
      }
    ]
  },
  {
    slug: "poster-project",
    title: "Poster Project Website Redesign",
    label: "Web",
    meta: "UX Redesign / 2020",
    year: "2020",
    category: "Website Redesign",
    size: "petite",
    tone: "light",
    summary:
      "A redesign of The Syracuse Poster Project website that rebalanced hierarchy, elevated the artwork, and proposed new ways for visitors to engage with the archive.",
    context:
      "The original website felt visually dated and structurally diffuse, making it harder for visitors to focus on the posters themselves or understand why the project mattered.",
    challenge:
      "The redesign needed to clarify priorities, create stronger visual hierarchy, and make the site feel more current without losing the spirit of the poster program.",
    solution:
      "We streamlined the structure, gave the posters more visual authority on the page, and introduced a weekly voting concept to encourage participation and repeat visits.",
    timeline: "1 month",
    team: "Jiayu Kang and two classmates",
    role:
      "Served as team lead across UX strategy, interaction design, research, testing, and webpage design.",
    tools: [
      "Sketch",
      "Photoshop",
      "InVision",
      "Lucidchart",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    researchMethods: [
      "User research",
      "Persona creation",
      "User journey mapping",
      "User flow",
      "Wireframing",
      "Clickable prototyping"
    ],
    legacyPath: "posterproject.html",
    coverImage: "/legacy-projects/poster-project/posterproject.jpg",
    gallery: [
      {
        src: "/legacy-projects/poster-project/posterproject1.png",
        alt: "Original website reference for the Poster Project redesign",
        caption: "The redesign process started by re-evaluating the structure and visual assumptions of the original site."
      }
    ]
  }
];

export const projectIndexItems = projects.map((project) => ({
  slug: project.slug,
  title: project.title,
  meta: project.category
}));

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

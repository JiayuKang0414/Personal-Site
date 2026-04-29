export type ProjectStoryMedia = {
  type: "image" | "video" | "embed";
  src: string;
  alt?: string;
  title?: string;
  caption?: string;
  poster?: string;
};

export type ProjectStorySection = {
  title: string;
  paragraphs: string[];
  media?: ProjectStoryMedia[];
};

const projectStories: Record<string, ProjectStorySection[]> = {
  "make-friends-at-su": [
    {
      title: "Discovery and Research",
      paragraphs: [
        "We started by looking at what Syracuse University already offered to support students who felt isolated. Existing services such as individual therapy counseling, student organizations, student association events, and healing-through-the-arts workshops were all valuable, but the persistence of loneliness on campus suggested a gap between what was available and what students were actually using.",
        "To understand that gap, we ran semi-structured surveys and one-on-one interviews with students in the library, at bus stops, and in the gym. We also created a self-service survey station so students who felt uncomfortable talking about loneliness directly could still contribute privately."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/survey1.jpg",
          alt: "Interview and survey materials for Make Friends at SU",
          caption: "Interviews and distributed surveys helped the team understand how students were actually trying to form relationships on campus."
        },
        {
          type: "image",
          src: "/legacy-site-images/survey4.jpg",
          alt: "Self-service survey station for the Make Friends at SU project",
          caption: "The anonymous drop-box format made it easier for students to share experiences around loneliness."
        },
        {
          type: "video",
          src: "/legacy-site-images/makefriends.mp4",
          poster: "/legacy-site-images/makefriends-pic.jpg",
          caption: "The original project video documented the app concept and full feature set in under three minutes."
        }
      ]
    },
    {
      title: "What the Data Revealed",
      paragraphs: [
        "The survey analysis showed that both lonely and non-lonely students often relied on the same narrow path for making friends: classroom interaction. That meant a student's social life depended heavily on whether they happened to click with classmates, leaving little support for meeting people outside those circles.",
        "We then interviewed staff at the Barnes Center and observed student behavior in spaces such as fitness areas, play rooms, and campus events like the international festival. These places were full of activity, but they rarely created meaningful bridges between strangers. The same pattern kept surfacing: campus was rich in resources, yet poor at helping students transform shared interests into real connection."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/survey6.jpg",
          alt: "Word cloud about how students form connections at SU",
          caption: "Students most often described class as the place where they met people, which exposed a narrow social pathway."
        },
        {
          type: "image",
          src: "/legacy-site-images/survey8a.jpg",
          alt: "Chart about participation in Syracuse University services",
          caption: "Athletic and fitness spaces were popular, but popularity did not automatically lead to social connection."
        },
        {
          type: "image",
          src: "/legacy-site-images/survey10.jpg",
          alt: "Immersive research at an international festival on campus",
          caption: "Even vibrant campus events did not provide enough structured opportunity for strangers to actually connect."
        }
      ]
    },
    {
      title: "Prototyping the Matching System",
      paragraphs: [
        "Based on the research, we designed an app that introduced students to campus services and events, then paired them with other students who wanted to join the same activity. The concept was less about generic social networking and more about creating the right encounter at the right time and place.",
        "The system included a home page for browsing events, filter controls for finding a suitable match, a limited-time chat feature to encourage real-world follow-through instead of endless online messaging, and a random pair mode to add surprise and playfulness to campus life.",
        "Safety was built into the concept from the beginning. Activities were limited to Syracuse University spaces and events, and registration required a Syracuse University student ID so the system remained campus-specific."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/survey11.png",
          alt: "Concept system diagram for Make Friends at SU",
          caption: "The core service concept linked campus events, matching, and participation into one system."
        },
        {
          type: "image",
          src: "/legacy-site-images/survey18.png",
          alt: "Make Friends at SU home page prototype",
          caption: "The home page made campus opportunities feel browsable and welcoming rather than scattered across email and websites."
        },
        {
          type: "image",
          src: "/legacy-site-images/survey16.png",
          alt: "Matching page prototype from Make Friends at SU",
          caption: "The matching workflow let students filter by major, age, gender, and meeting time."
        },
        {
          type: "image",
          src: "/legacy-site-images/survey17.png",
          alt: "Chat page prototype from Make Friends at SU",
          caption: "The chat feature was intentionally time-bound so the service encouraged offline connection instead of replacing it."
        }
      ]
    },
    {
      title: "Testing and Conclusion",
      paragraphs: [
        "We asked ten people to test the app concept. They consistently described it as useful and easy to use, and several pointed out that they had not realized how many campus events were actually happening until they saw them gathered inside one interface.",
        "The final insight was that the project was not simply another campus social app. It functioned as an adhesive between students and students, and between students and campus resources. Because the problem of loneliness exists well beyond Syracuse, we saw the concept as something that could be adapted for other institutions too."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/survey20.png",
          alt: "Schedule and planning view from the Make Friends at SU app",
          caption: "The schedule view helped students keep track of activities, locations, times, and the people they had matched with."
        },
        {
          type: "image",
          src: "/legacy-site-images/survey21.jpg",
          alt: "Promotional poster for Make Friends at SU",
          caption: "The project also imagined a campus poster strategy to introduce the service in high-traffic spaces."
        }
      ]
    }
  ],
  "green-lakes": [
    {
      title: "A Brochure as a Park Portal",
      paragraphs: [
        "The project began from a simple observation: Green Lakes State Park is beautiful, but many Syracuse students had barely heard of it. Traditional brochures could communicate facts, yet they failed to convey atmosphere, scale, and the feeling of actually being there.",
        "The design response was to transform a brochure into an augmented reality portal. Instead of a flat handout, the brochure became a trigger for richer content such as videos, spatial orientation, and 3D media."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/coverpage2.png",
          alt: "Green Lakes AR brochure cover",
          caption: "The printed brochure was designed as the entry point to the augmented experience."
        },
        {
          type: "video",
          src: "/legacy-site-images/wechat%2015%20seconds.mp4",
          poster: "/legacy-site-images/wechat%2015%20seconds%20low.gif",
          caption: "A quick AR preview showed how the brochure could reveal richer digital content through mobile scanning."
        }
      ]
    },
    {
      title: "Challenge, Process, and Promotional Strategy",
      paragraphs: [
        "Interviews suggested that many students had not even heard of the park, which reframed the challenge as one of discovery and emotional introduction. The project needed to promote the park without relying on the limits of conventional tourism brochures.",
        "The process combined user research, journey mapping, wireframing, paper prototyping, and video-making. Drone footage was used so the park could be introduced not only through text but through motion, scale, and visual atmosphere."
      ],
      media: [
        {
          type: "video",
          src: "/legacy-site-images/AR%20Video%202.mp4",
          poster: "/legacy-projects/green-lakes/greenlake.jpg",
          caption: "The AR introductory video explained how the brochure could lead into a deeper park experience."
        },
        {
          type: "embed",
          src: "https://www.youtube.com/embed/d9ncQAyneNA",
          title: "Green Lakes park video",
          caption: "The filmed park video helped communicate the beauty of the landscape more vividly than print alone."
        }
      ]
    },
    {
      title: "Onboarding the AR Experience",
      paragraphs: [
        "One important detail was making the AR layer easy for first-time users to understand. The brochure included explicit instructions near the QR triggers, along with clear outlines in the areas where AR content could be activated.",
        "That decision was less about novelty and more about usability. The project treated AR as a public-facing communication tool, which meant the onboarding had to be simple enough for casual visitors."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/centerpage.png",
          alt: "Green Lakes brochure center spread with operation instructions",
          caption: "The center spread explained where to scan and what kinds of content users could expect to unlock."
        }
      ]
    }
  ],
  "strong-museum": [
    {
      title: "Preserving Atmosphere Through 360 Storytelling",
      paragraphs: [
        "The project focused on the Nostalgia Arcade inside the Strong Museum, a place dense with old game consoles, intergenerational interaction, and memories tied to city life. As urban development replaces older spaces, places like this become harder to preserve through ordinary documentation alone.",
        "The central question became: how can a broader public feel interested in a place like this, rather than simply reading about it? The answer was to use 360-degree media to communicate spatial memory, movement, and atmosphere."
      ],
      media: [
        {
          type: "embed",
          src: "https://momento360.com/e/u/cdcc9e8c03064a089f030b719296d7d1?utm_campaign=embed&utm_source=other&heading=752.1063198501479&pitch=-11.654080379216895&field-of-view=100",
          title: "Strong Museum opening 360 embed",
          caption: "The opening embed placed visitors directly inside the arcade environment."
        }
      ]
    },
    {
      title: "Observation and Research",
      paragraphs: [
        "Observation showed the arcade as a social bridge between generations. Adults re-encountered their childhood, children encountered their parents' cultural memory, and the environment itself became a meeting point between past and present.",
        "Staff reinforced that reading. One of the most striking insights from interviews was that adults often behaved like children again inside the space, which suggested that nostalgia could be understood not as static memory but as active, shared experience."
      ],
      media: [
        {
          type: "embed",
          src: "https://momento360.com/e/u/4341e797f5c746d287d00883bd388b7f?utm_campaign=embed&utm_source=other&heading=0&pitch=0&field-of-view=75",
          title: "Observation embed 1",
          caption: "Observation across different views helped identify the emotional and social qualities of the space."
        },
        {
          type: "embed",
          src: "https://momento360.com/e/u/c4bf6e094944429fb5a754b8bece59eb?utm_campaign=embed&utm_source=other&heading=0&pitch=0&field-of-view=75",
          title: "Observation embed 2",
          caption: "Different 360 viewpoints revealed how memory, play, and spatial density worked together."
        },
        {
          type: "embed",
          src: "https://momento360.com/e/u/4d82c75e96f94e258c519c590b14f776?utm_campaign=embed&utm_source=other&heading=0&pitch=0&field-of-view=75",
          title: "Observation embed 3",
          caption: "The project treated the arcade as a place that could be experienced, not just shown."
        }
      ]
    },
    {
      title: "Prototype and Final Video",
      paragraphs: [
        "I selected five camera viewpoints to create a more comprehensive reading of the arcade. During filming, the 360 camera itself became a visible object in the environment, which affected how people reacted, but that also highlighted the public curiosity around immersive media.",
        "After rendering, the video was tested with viewers who described it as a compelling and immersive experience. Based on that feedback, I added more introduction text to make the final story easier to follow."
      ],
      media: [
        {
          type: "embed",
          src: "https://player.vimeo.com/video/409981687",
          title: "Strong Museum final video",
          caption: "The final 360 video translated the arcade into a more accessible and emotionally vivid public artifact."
        }
      ]
    }
  ],
  "make-a-choice": [
    {
      title: "Framing Marine Plastic Pollution as an Emotional Problem",
      paragraphs: [
        "The project began from the disconnect between the scale of marine plastic pollution and the public's emotional response to it. Although the issue is widely discussed, many people still experience it as distant from their own lives.",
        "The campaign goal was therefore not only to inform people, but to evoke love for the ocean and anger toward pollution strongly enough to inspire action."
      ],
      media: [
        {
          type: "video",
          src: "/legacy-site-images/ocean%20wave.mp4",
          poster: "/legacy-site-images/oceanwave.gif",
          caption: "The ocean imagery established the emotional register that the campaign wanted to protect."
        }
      ]
    },
    {
      title: "Discovery, Competition Review, and Target Group",
      paragraphs: [
        "I reviewed existing marine plastic campaigns to understand how they visualized urgency and where they fell short. This included looking at public initiatives such as Beach Cleans and Plastic Free Communities, as well as abstract visual treatments of ocean pollution.",
        "The project then focused on three main audiences: teenagers, college students, and staff in large corporations. Teenagers and college students were important because their values are still forming, while large-company staff could influence broader systems through access to resources and decision-making."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/competition3.png",
          alt: "Competitive and visual analysis for the marine pollution campaign",
          caption: "The early research phase compared different campaign formats and visual strategies."
        },
        {
          type: "image",
          src: "/legacy-site-images/target%20group.png",
          alt: "Target group chart for Make A Choice",
          caption: "The project defined different audience groups in order to tailor the campaign's emotional and educational tone."
        }
      ]
    },
    {
      title: "First Edition and Redesign",
      paragraphs: [
        "The first design direction imagined two giant posters displayed on opposite sides of a corridor: one showing the beauty of the ocean and the other revealing the ugliness of plastic pollution. The goal was to create a strong emotional contrast that audiences would feel physically as they moved through the space.",
        "After receiving feedback from classmates and professors, I refined the posters and extended the campaign into a broader collateral system that included cups, bottles, bags, canvas bags, T-shirts, leaflets, and flyers."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/pollution3.jpg",
          alt: "First edition corridor poster display",
          caption: "The initial spatial concept used large-scale contrast to make the issue feel physically immediate."
        },
        {
          type: "image",
          src: "/legacy-site-images/pollution7.jpg",
          alt: "Refined poster 1 for the marine pollution campaign",
          caption: "Later iterations sharpened the contrast between possibility and damage."
        },
        {
          type: "image",
          src: "/legacy-site-images/pollution4.jpg",
          alt: "Campaign merchandise and collateral for Make A Choice",
          caption: "The campaign expanded beyond posters into everyday objects and printed materials."
        },
        {
          type: "image",
          src: "/legacy-site-images/pollution6.gif",
          alt: "Leaflet prototype for the marine pollution campaign",
          caption: "The leaflet carried the same contrast-driven visual language into a more portable format."
        }
      ]
    },
    {
      title: "Prototype Installation and Conclusion",
      paragraphs: [
        "In the final prototype, real plastic garbage was integrated into one side of the poster installation so that audiences would encounter actual waste alongside the designed message. A table was also placed next to the work so visitors could write down their thoughts.",
        "The conclusion of the project was that environmental communication becomes more powerful when people are prompted to reconsider their relationship with the ocean itself. The campaign tried to make that relationship feel close, complicated, and personal."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/pollution123.jpg",
          alt: "Final prototype installation for Make A Choice",
          caption: "The installation paired visual communication with physical evidence to encourage deeper reflection."
        }
      ]
    }
  ],
  "bird-library": [
    {
      title: "Problem Definition and Staff Interviews",
      paragraphs: [
        "The project started from disability services data showing a growing number of registered disabled students and staff at Syracuse University. The team wanted to design an intervention that would help disabled students navigate campus life, beginning with the library experience.",
        "Interviews with library help desk staff revealed recurring obstacles: difficult communication for deaf students, the lack of clear guidance for blind students trying to locate the desk, the scarcity of accessible audio materials, and the difficulty of borrowing books independently."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/helpdesk.png",
          alt: "Help desk interview artifact for Bird Library Services Improvement",
          caption: "Staff interviews made service friction concrete and exposed where the existing support model was breaking down."
        }
      ]
    },
    {
      title: "Immersive Research and Accessibility Pain Points",
      paragraphs: [
        "To understand these barriers more directly, we simulated the experience of being physically disabled while trying to borrow a book from the third floor of Bird Library. This immersive exercise highlighted obstacles such as narrow aisles, confusing shelf organization, inaccessible books, and the limited availability of staff support on upper floors.",
        "That experience shifted one key assumption in the project: support did not necessarily have to come only from librarians. Other students could become part of a more distributed help system."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/immersive%20experience1.png",
          alt: "Immersive research storyboard for Bird Library",
          caption: "The staged borrowing journey made the physical and navigational barriers visible."
        },
        {
          type: "image",
          src: "/legacy-site-images/immersive%20experience2.png",
          alt: "Immersive research image 2 for Bird Library",
          caption: "The exercise exposed how many small barriers combined into a difficult borrowing process."
        },
        {
          type: "image",
          src: "/legacy-site-images/immersive%20experience3.png",
          alt: "Immersive research image 3 for Bird Library",
          caption: "Navigation, reach, and access became the central friction points."
        }
      ]
    },
    {
      title: "Case Studies, Expert Input, and Concept Development",
      paragraphs: [
        "The team then studied precedents such as the North Carolina Library for the Blind and Physically Handicapped to understand how accessibility services could be expanded through formats, devices, and circulation systems.",
        "Further interviews and surveys, including feedback from Edward Zaremba and a broader questionnaire for Syracuse students, helped refine the direction toward a communication and assistance system that could support requests, responses, and peer help inside the library."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/casestudy1.png",
          alt: "Accessibility case study board for Bird Library project",
          caption: "Case study analysis broadened the team’s view of what an inclusive library service could offer."
        },
        {
          type: "image",
          src: "/legacy-site-images/Edward%20Zaremba.png",
          alt: "Edward Zaremba interview image",
          caption: "Expert feedback pushed the concept toward better moderation, motivation, and compatibility with students' own devices."
        },
        {
          type: "image",
          src: "/legacy-site-images/questionnaire4.png",
          alt: "Bird Library questionnaire result",
          caption: "Questionnaire responses helped validate the need for a more visible and responsive support system."
        }
      ]
    },
    {
      title: "Prototyping, Testing, and Iteration",
      paragraphs: [
        "The resulting concept was a touch-screen communication board through which students could post requests and other people could choose to help. The prototype turned assistance into a visible campus service instead of a hidden, improvised interaction.",
        "Nineteen people participated in the testing phase. Their feedback led to specific improvements such as making requests more button-driven, allowing users to set time themselves, showing the number of people needed, and using SU IDs for sending and taking requests. Based on that feedback, the team also added a web interface and an email notification function."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/prototyping.png",
          alt: "Bird Library communication board prototype",
          caption: "The prototype reframed help requests as a shared service visible to the broader student body."
        },
        {
          type: "image",
          src: "/legacy-site-images/testing.png",
          alt: "Testing session for the Bird Library project",
          caption: "Testing in the actual library environment generated concrete feedback from students."
        },
        {
          type: "image",
          src: "/legacy-site-images/feedback1.png",
          alt: "Bird Library interface revision based on feedback",
          caption: "The interface evolved through testing rather than staying fixed after the first prototype."
        }
      ]
    },
    {
      title: "Conclusion",
      paragraphs: [
        "The final concept was shaped by extensive interviews, questionnaires, immersive research, case-study review, and repeated testing. Rather than solving accessibility through one isolated feature, it aimed to build a stronger support system between students, staff, and campus services.",
        "The project concluded that a communication board could improve not only access to library resources, but also the sense that disabled students and faculty were fully included in campus life."
      ]
    }
  ],
  "poster-project": [
    {
      title: "Redesigning the Poster Project Website",
      paragraphs: [
        "The Syracuse Poster Project, founded in 2001, brings together community poets and artists to create an annual series of illustrated poetry posters. The existing website felt dated and structurally diffuse, which made it harder for visitors to understand the value of the posters and the program itself.",
        "The redesign process therefore focused on rethinking site structure, clarifying priorities, and identifying what users most wanted to find when visiting the archive."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/posterproject1.png",
          alt: "Original Syracuse Poster Project website",
          caption: "The redesign started by closely evaluating the original website's structure and visual hierarchy."
        }
      ]
    },
    {
      title: "Process and Redesigned Direction",
      paragraphs: [
        "Over the course of one month, our team used user research, persona creation, journey mapping, user flow analysis, wireframing, prototyping, and webpage design to rebuild the site experience.",
        "The redesigned concept gave the posters greater visual authority, reduced unnecessary interface elements, and introduced a new page called The Best Poster Weekly to encourage participation, voting, and return visits."
      ],
      media: [
        {
          type: "embed",
          src: "https://www.youtube.com/embed/TCjegSLSQis",
          title: "Poster Project redesign video",
          caption: "The redesign video presented the new information hierarchy and interaction direction for the site."
        }
      ]
    },
    {
      title: "Conclusion",
      paragraphs: [
        "The redesigned website reprioritized the overall structure and treated the posters themselves as the visual anchor of the experience. That shift made the site feel more current while also supporting the archive's role as a cultural program.",
        "A longer-term ambition behind the redesign was to create a stronger sense of community around the project, so visitors would feel that poster collecting and engagement were shared activities rather than isolated browsing behavior."
      ]
    }
  ],
  "inclusive-capsule": [
    {
      title: "Competition Context and Team Direction",
      paragraphs: [
        "The U.S. Department of Transportation Inclusive Design Challenge focused on design solutions that could enable people with physical, sensory, and cognitive disabilities to use automated vehicles for jobs, healthcare, and other critical destinations.",
        "Team Orange brought together Syracuse design students, bio-engineering collaborators, and disability experts. The project direction focused on the moments when a person with a disability enters, interacts with, rides in, and exits an automated vehicle."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/inclusive1.png",
          alt: "Inclusive Capsule opening visual",
          caption: "The project framed autonomous mobility as an inclusive system involving vehicle entry, interface layers, and the surrounding environment."
        },
        {
          type: "embed",
          src: "https://www.youtube.com/embed/ZfQHwoCaLzM",
          title: "On-board VR glasses concept video",
          caption: "The original video introduced the features of the on-board VR glasses concept."
        }
      ]
    },
    {
      title: "Research with Leo and Accessible Mobility Needs",
      paragraphs: [
        "The research centered on the needs of a 12-year-old boy named Leo and his family in Syracuse. Leo has cerebral palsy, uses a power wheelchair, and communicates through a touch-screen interface called LAMP Words mounted to his wheelchair.",
        "His family's modified minivan currently uses a side ramp and side-facing orientation. This made vehicle entry, positioning, communication, and control important design opportunities rather than isolated technical problems."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/leoipad.jpg",
          alt: "Leo's existing iPad communication interface",
          caption: "Leo's existing communication setup helped ground the concept in a real assistive workflow."
        }
      ]
    },
    {
      title: "On-Board VR Glasses",
      paragraphs: [
        "The concept explored how an automated vehicle could become more than transportation. With autonomous driving, the car could become a mobile office, personal hub, remote conference space, private theater, or game center.",
        "The proposed on-board VR glasses included eye tracking, head tracking, and gesture control. This allowed multiple interaction modes so passengers with different abilities could control the vehicle and the surrounding interface in a way that suited them."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/inclusive2.png",
          alt: "On-board VR glasses concept interface",
          caption: "The glasses act as the first layer of interface between the passenger, vehicle, wheelchair, and surrounding environment."
        },
        {
          type: "image",
          src: "/legacy-site-images/inclusive4.jpg",
          alt: "Inclusive Capsule gesture and eye tracking scenario",
          caption: "Eye tracking, head tracking, and gesture control were imagined as flexible interaction paths for different users."
        },
        {
          type: "image",
          src: "/legacy-site-images/inclusive5.jpg",
          alt: "Inclusive Capsule vehicle interior scenario",
          caption: "The vehicle interior becomes a mobile hub where remote work, entertainment, and communication can happen before arrival."
        }
      ]
    },
    {
      title: "Journey to the Destination",
      paragraphs: [
        "The project also explored how everyday travel could be transformed through VR and mixed reality. A routine trip to a destination could become a dream-like journey where the ordinary becomes more imaginative and expansive.",
        "The final vision was to connect wheelchair, vehicle, and interaction system into a more inclusive whole, instead of treating each part as separate and independent."
      ],
      media: [
        {
          type: "embed",
          src: "https://www.youtube.com/embed/U3mRo-8NMyk",
          title: "Journey to the Destination 360 video",
          caption: "The 360-degree video imagined a more dream-like travel experience enabled by immersive media."
        }
      ]
    }
  ],
  "360-talk": [
    {
      title: "A Platform for 360-Video Communication",
      paragraphs: [
        "360 TALK was designed as a social platform for sending 360-degree video as easily as sending a text message. The project imagines 360 video not only as media to upload, but as a native communication channel between people.",
        "With AR or MR glasses, the platform could make remote communication more spatial and embodied. The project slogan, 'We See, We feel, We connect,' reflects the idea that body language, surroundings, and first-person perspective can strengthen connection."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/360talkbackground.png",
          alt: "360 TALK background visual",
          caption: "The platform was designed around a glasses-based interface for immersive social communication."
        },
        {
          type: "embed",
          src: "https://www.youtube.com/embed/VOczEHKyIEc",
          title: "360 TALK introduction video",
          caption: "The original one-minute video introduced the main features of the app concept."
        }
      ]
    },
    {
      title: "Background, Problem, and Opportunity",
      paragraphs: [
        "The project begins from the long history of communication channels, from physical signals and letters to telegraph, phone, email, text, and video chat. Each format changes what kinds of connection are possible.",
        "The argument behind 360 TALK is that flat video calls miss important nonverbal information such as body language, surrounding context, and spatial orientation. YouTube and Facebook support 360-degree video as uploadable content, but they do not support direct 360-degree communication between users."
      ]
    },
    {
      title: "Interface Concept",
      paragraphs: [
        "The concept includes both VR and AR interface modes. VR supports more immersive, focused use, while AR keeps the interface present but lightweight enough to use while still seeing the surrounding environment.",
        "The bottom navigation lets users move between Chat, Contacts, and Community. Users can send 360-degree videos to friends, manage contacts, browse a community center, view a community video page, and maintain a personal center for uploaded video, text, and stories."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/360talk1.png",
          alt: "360 TALK welcome page",
          caption: "The welcome page introduces the product as a new mode of spatial communication."
        },
        {
          type: "image",
          src: "/legacy-site-images/360talk2.png",
          alt: "360 TALK VR interface",
          caption: "The VR mode supports more immersive and focused use cases."
        },
        {
          type: "image",
          src: "/legacy-site-images/360talk3.png",
          alt: "360 TALK AR interface",
          caption: "The AR mode lets users keep the interface around them while still seeing their environment."
        },
        {
          type: "image",
          src: "/legacy-site-images/360talk4.png",
          alt: "360 TALK chat page",
          caption: "The chat page adapts familiar messaging behavior to 360-degree video exchange."
        }
      ]
    },
    {
      title: "Community, Personal Center, and Future Potential",
      paragraphs: [
        "The Community section allows people to browse 360-degree stories, send friend requests to publishers, and save favorite videos. The Personal Center gives users a place to upload video, text, and other material for friends to see.",
        "The project concludes that 360-degree video combined with wearable technology is a strong near-future direction. Even if the hardware is still emerging, the concept argues that designers should plan ahead for richer, more spatial communication formats."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/360talk6.png",
          alt: "360 TALK community center",
          caption: "The community center extends the platform beyond messaging into public discovery."
        },
        {
          type: "image",
          src: "/legacy-site-images/360talk7.png",
          alt: "360 TALK community video page",
          caption: "Community video pages let people browse and connect through immersive stories."
        },
        {
          type: "image",
          src: "/legacy-site-images/360talk8.png",
          alt: "360 TALK personal center",
          caption: "The personal center collects uploaded 360 video, text, and personal updates."
        }
      ]
    }
  ],
  "urreal": [
    {
      title: "Research Context",
      paragraphs: [
        "URreal explores how online platforms can better support long-distance romantic relationships. Long-distance relationships are increasingly common because of education, work, family care, and other life circumstances, yet physical separation still creates major challenges around communication, intimacy, time zones, and care.",
        "The thesis became especially relevant during Covid-19, when many people were separated from partners, family, and friends and had to rely more heavily on mediated communication."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/URrealcover.jpg",
          alt: "URreal cover visual",
          caption: "The project frames mediated intimacy as both a communication problem and an experience design challenge."
        },
        {
          type: "embed",
          src: "https://www.youtube.com/embed/IpT02nkvZFM",
          title: "URreal process introduction",
          caption: "The original video introduced the research process and overall project direction."
        }
      ]
    },
    {
      title: "Self-Disclosure, Care, and Online Communication",
      paragraphs: [
        "The research focused on two major relationship factors: self-disclosure and care. Strong intimate relationships depend on both the depth and breadth of self-disclosure, as well as a partner's ability to respond with attention, validation, understanding, and support.",
        "Online communication often removes nonverbal cues such as facial expression, body language, touch, tone, and physical distance. This makes it harder to understand what a partner needs, especially when support is requested indirectly through subtle verbal or nonverbal signals."
      ]
    },
    {
      title: "Survey Findings",
      paragraphs: [
        "The online survey received 67 responses, of which 62 were considered valid. The survey compared how partners build self-disclosure and care in long-distance relationships versus in-person relationships, and which platform features best support those needs.",
        "Findings showed that WeChat and FaceTime were among the most common platforms, and that video was often considered the best channel for expressing thoughts, feelings, and care. At the same time, text remained the most frequently used channel because it was convenient throughout the day, while video often required shared time, privacy, and more energy.",
        "Participants consistently described offline communication as valuable because of physical contact, body language, facial expression, eye contact, companionship, and ease of understanding emotion. Online communication was difficult precisely because many of those cues were missing."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/URreal1.jpg",
          alt: "URreal survey finding figure 1",
          caption: "The survey compared the communication platforms people used most in long-distance relationships."
        },
        {
          type: "image",
          src: "/legacy-site-images/URreal3.png",
          alt: "URreal communication frequency chart",
          caption: "Text appeared more frequently than video because it fit more easily into everyday schedules."
        },
        {
          type: "image",
          src: "/legacy-site-images/URreal6.png",
          alt: "URreal chart about online communication difficulty",
          caption: "Participants often linked online difficulty to the lack of body language, facial expression, and emotional nuance."
        }
      ]
    },
    {
      title: "AR Message Concept",
      paragraphs: [
        "The design intervention combined the advantages of text and video while trying to avoid their weaknesses. Users could create a virtual avatar of themselves, set behavior, facial expression, body language, and voice, then send that avatar to a partner like an asynchronous message.",
        "When the partner receives the message, they can place the avatar into their real surroundings through AR. This gives the interaction more presence than text while avoiding the scheduling constraints of live video."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/URreal9.png",
          alt: "URreal app switch interface",
          caption: "The app includes both mobile and AR glasses modes."
        },
        {
          type: "image",
          src: "/legacy-site-images/URreal10.png",
          alt: "URreal avatar creation flow",
          caption: "Users begin by creating a virtual avatar that can carry expression and behavior."
        },
        {
          type: "image",
          src: "/legacy-site-images/URreal14.png",
          alt: "URreal chat interaction",
          caption: "AR messages are sent from the chat flow as easily as sending a picture or video."
        },
        {
          type: "video",
          src: "/legacy-site-images/URreal1.MP4",
          poster: "/legacy-site-images/URreal19.png",
          caption: "The prototype video shows how the virtual avatar appears in the receiver's environment."
        }
      ]
    },
    {
      title: "Letters, Moments, and Relationship Status",
      paragraphs: [
        "The Letter feature explores slower, more intentional communication. Instead of receiving the message immediately, the recipient opens it later, preserving the emotional weight of delayed and deliberate writing.",
        "Moments allows partners to browse posts that include pictures, video, text, and AR messages. Relationship Status lets people make their relationship visible to friends and family, reinforcing security and public recognition in long-distance relationships."
      ],
      media: [
        {
          type: "image",
          src: "/legacy-site-images/URreal20.png",
          alt: "URreal letter feature entry",
          caption: "The letter function adds a slower and more meaningful communication format inside the app."
        },
        {
          type: "image",
          src: "/legacy-site-images/URreal22.png",
          alt: "URreal moments page",
          caption: "Moments brings AR messages, photos, video, and text into a shared social space."
        },
        {
          type: "image",
          src: "/legacy-site-images/URreal24.png",
          alt: "URreal relationship status and personal homepage",
          caption: "Relationship status and personal pages help partners restate and strengthen their relationship publicly."
        }
      ]
    }
  ]
};

export function getProjectStorySections(slug: string) {
  return projectStories[slug] ?? [];
}

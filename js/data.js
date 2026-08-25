/* ============================================================
   PORTFOLIO DATA — the entire site renders from this file.
   ============================================================ */

const PORTFOLIO = {
  /* ---------- Identity ---------- */
  name: "Kaustubh Lole",
  firstName: "Kaustubh",
  titles: [
    "Soft Robotics Researcher",
    "Mechanical Engineering Undergraduate",
  ],
  tagline:
    "I design, fabricate, and test hardware for robots that operate in unconventional environments — underwater, aerial, and structural.",
  location: "San Francisco Bay Area / Goleta, CA",
  email: "kaustubhl579@gmail.com",
  emailSecondary: "klole@ucsb.edu",
  phone: "(925) 523-8024",
  phoneHref: "tel:+19255238024",
  linkedin: "https://www.linkedin.com/in/kaustubh-lole-2157362b8",
  /* Legacy Wix portfolio — this site is meant to REPLACE it, so it is
     intentionally NOT linked anywhere in the UI. Kept here for reference:
     https://kaustubhl579.wixsite.com/mechanical-enginee-2 */

  /* ---------- Images ---------- */
  images: {
    portrait: "assets/images/portrait.jpg",
    about: "assets/images/about.png",
    /* project gallery images — one slot per project page (ideation → product) */
    wearableArm: "assets/images/wearable-arm.png",
    armConcept: "assets/images/arm-concept.png",
    armCad: "assets/images/arm-cad.png",
    armFabrication: "assets/images/arm-fabrication.png",
    armFinal: "assets/images/arm-final.png",
    cfLinkages: "assets/images/cf-linkages.jpg",
    cfConcept: "assets/images/cf-concept.jpg",
    cfCad: "assets/images/cf-cad.png",
    cfFabrication: "assets/images/cf-fabrication.jpg",
    cfFinal: "assets/images/cf-final.jpg",
    asdrpDrones: "assets/images/asdrp-drones.png",
    droneConcept: "assets/images/drone-concept.png",
    droneCad: "assets/images/drone-cad.png",
    droneFabrication: "assets/images/drone-fabrication.png",
    droneFinal: "assets/images/drone-final.png",
    avbotzAuv: "assets/images/avbotz-auv.avif",
    auvConcept: "assets/images/auv-concept.png",
    auvCad: "assets/images/auv-cad.png",
    auvFabrication: "assets/images/auv-fabrication.jpg",
    auvFinal: "assets/images/auv-final.png",
  },

  /* ---------- Hero ---------- */
  hero: {
    kicker: "// robotics · mechanical design · fabrication",
    status: "Open to robotics internships & research roles",
    ctaPrimary: { label: "View Projects", href: "#projects" },
    ctaSecondary: { label: "Contact Me", href: "#contact" },
  },

  /* Lines typed into the terminal card under the hero */
  terminalLines: [
    "$ who am i?",
    "kaustubh.lole — soft robotics researcher & robot builder",
    "$ me.interests()/",
    "autonomous_robots/  soft_robotics/  physical_interaction/",
    "$ me.build(the future)",
    "compiling hardware ........ done ✓",
  ],

  /* ---------- Nav ---------- */
  nav: [
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ],

  /* ---------- About ---------- */
  about: {
    intro:
      "Mechanical engineering researcher and builder with 4+ years of hands-on experience designing, fabricating, and testing mechanisms for autonomous robots operating in unconventional environments — underwater, aerial, and structural.",
    paragraphs: [
      "I have a proven track record of shipping novel hardware: the first-ever working marker dropper on a competitive AUV, 77% mass-reducing carbon-fiber suspension linkages, and commercial drone enhancements for disaster relief.",
      "I'm deeply interested in physical robot interaction — from soft inflatable structures to wearable assistive hardware — and I'm always building.",
    ],
  },

  /* ---------- Skills ---------- */
  skills: [
    {
      icon: "cad",
      category: "3D Modeling & Analysis",
      items: [
        "SolidWorks",
        "Onshape",
        "Fusion 360",
        "Finite Element Analysis (FEA)",
        "Engineering Drawings (GD&T)",
        "KiCad (PCB Design)",
      ],
    },
    {
      icon: "robot",
      category: "Robotics Domains",
      items: [
        "Autonomous Underwater Vehicles",
        "UAVs / Drones",
        "Soft Robotics",
        "Sensor Integration",
        "Arduino & Microcontrollers",
        "PID / Motor Control",
        "ESP32 / ESP-NOW Telemetry",
      ],
    },
    {
      icon: "tool",
      category: "Fabrication",
      items: [
        "FDM / SLA 3D Printing",
        "Manual Lathe",
        "Mill",
        "Drill Press",
        "Bandsaw",
        "Hand Soldering",
        "Waterproofing (O-rings, Epoxy)",
      ],
    },
    {
      icon: "cert",
      category: "Certifications",
      items: [
        "MIT Beaver Works: Microelectronics & Hardware Development",
        "Basics of ASICs",
        "Onshape: Basics of CAD",
      ],
    },
    {
      icon: "comm",
      category: "Technical Communication",
      items: ["Google Workspace", "MS Office", "Public Speaking"],
    },
  ],

  /* ---------- Experience (most recent first) ---------- */
  experience: [
    {
      role: "Soft Robotics Undergraduate Researcher — Hawkes Lab",
      org: "Robert Mehrabian College of Engineering @ UCSB",
      location: "Goleta, CA",
      period: "Fall 2025 – Present",
      tag: "Research · Soft Robotics",
      bullets: [
        "Engineering untethered soft robotics hardware and firmware under Prof. Elliot Hawkes.",
        "Developed custom PLA/ABS enclosure mounts to integrate motor-driver PCBs into magnetically secured structural assemblies, unifying mechanical housing and electrical layouts into a single compact form factor.",
        "Designed, procured, and fabricated a custom pressure-sensing PCB from scratch to test and evaluate pneumatic performance, leading component selection, schematic editing, board layout, and hand-soldering assembly using KiCad.",
        "Programmed a low-latency wireless telemetry system leveraging ESP32 microcontrollers and ESP-NOW protocols to transmit real-time pneumatic data via 2.4 GHz radio, utilizing custom JSON serialization for efficient sensor data streaming.",
      ],
    },
    {
      role: "Team Member — Gaucho Racing (Formula SAE)",
      org: "Suspension Sub-Team @ UCSB",
      location: "Goleta, CA",
      period: "Fall 2025 – Present",
      tag: "Formula SAE",
      bullets: [
        "Designed control-arm chassis mounting bracketry and evaluated structural integrity via SolidWorks FEA stress analysis to validate performance under specified 6 kN engineering load cases.",
        "Led $1,225 URCA-funded research on carbon-fiber composite linkages: studied failure modes, adhesion methods, and weight-to-strength tradeoffs.",
        "Optimized push rods and tie rods using CF composites, with a projected 77% mass reduction while maintaining a 3.5 factor of safety under 1.5 kN.",
      ],
    },
    {
      role: "Technical Director",
      org: "AutoSub",
      location: "Goleta, CA",
      period: "Apr 2026 – Present",
      tag: "AUV · Co-founder",
      bullets: [
        "Advising a team of 30+ UCSB engineering students in designing, building, and testing an autonomous submarine.",
        "Co-leading the business subteam to generate social media content and public presence.",
        "Heading recruitment and onboarding for all new members across mechanical, electrical, software, and business subteams.",
        "Co-founded AutoSub Robotics at UCSB and established the technical governance and subteam workflows for our first autonomous underwater vehicle build.",
      ],
    },
    {
      role: "Mechanical / Electrical Engineering Group Lead",
      org: "Autonomous Aerial Vehicles · ASDRP",
      location: "Fremont, CA",
      period: "October 2023 – May 2025",
      tag: "UAV · Team Lead",
      bullets: [
        "Led a 7-person hardware team building autonomous drones for search and rescue, managing the full product lifecycle from design through a field-ready prototype.",
        "Designed and fabricated custom drone components (thruster guards, sensor mounts, electrical trays) using FDM printing and drill press machining.",
        "Integrated sensor arrays enabling terrain mapping and route optimization for first responders — coordinated between mechanical, electrical, and software teams.",
        "Presented research results to 100+ attendees at national research expos.",
      ],
    },
    {
      role: "Mechanical Subteam Member",
      org: "Amador Valley High School Robotics Team (AVBotz)",
      location: "Pleasanton, CA",
      period: "October 2021 – August 2025",
      tag: "AUV · Competition",
      bullets: [
        "Designed modular marker dropper, torpedo launcher, and multiplanar grabber for competition submarines — first successful marker dropper in team history, earning points that secured a 2023 finals spot.",
        "Manufactured and tested waterproof servo-actuated mechanisms rated to 250 kPa, achieving 100% operational reliability over 4+ years of field use with zero waterproofing failures.",
        "Engineered electronics bay waterproofing using O-ring seals and epoxy resin, protecting sensitive hardware in high-pressure underwater environments.",
        "Team placed 2nd (2022) and 5th (2023) internationally.",
      ],
    },
  ],

  /* ---------- Projects ---------- */
  projects: [
    {
      title: "Wearable Robotic Arm",
      subtitle: "Personal Project · In Progress",
      slug: "wearable-robotic-arm",
      imageKey: "wearableArm",
      description:
        "Self-directing a wearable robotic arm that mirrors human arm motion to grab and reposition objects — teaching myself robotic kinematics, control theory, and microcontroller programming from first principles.",
      bullets: [
        "Modeled and rendered the arm in Fusion 360, including a custom 10:1 planetary gearbox for the high-torque shoulder joint — 3D-printed with correct tolerances on the first try (UCSB IEEE).",
        "Got hardware moving: a servo mirrors real-time IMU motion, with PID tuning in the Arduino IDE.",
        "Teaching myself the math behind robot control — coordinate transforms and inverse kinematics — from first principles.",
      ],
      tags: ["Fusion 360", "PID Control", "IMU", "Arduino", "Kinematics"],
      detail: {
        overview:
          "A self-directed project to build a wearable robotic 'third hand' that mirrors my own arm motion to grab and reposition objects — augmenting hands-on work rather than automating it away. I'm using it to learn robotic kinematics, control theory, and microcontroller programming from first principles.",
        meta: [
          { label: "Role", value: "Solo · Self-directed" },
          { label: "Timeline", value: "Ongoing" },
          { label: "Status", value: "Working prototype · In development" },
        ],
        process: [
          {
            step: "Ideation",
            text: "A wearable 'third hand' for makers and engineers — a partner when standard vises and clamps don't cut it. Mirroring human arm motion is the most intuitive control scheme, so I set clear targets for degrees of freedom and torque before touching CAD.",
            imageKey: "armConcept",
          },
          {
            step: "CAD & Design",
            text: "Modeled and rendered the bulk of the arm in Fusion 360, including custom 10:1 planetary and cycloidal gearboxes for the high-torque shoulder joint.",
            imageKey: "armCad",
          },
          {
            step: "Fabrication",
            text: "3D-printed the planetary gearbox, with proper 3D printer tolerance stackup, ensuring all parts align and rotate smoothly.",
            imageKey: "armFabrication",
          },
          {
            step: "Testing & Next Steps",
            text: "Achieved mirroring between IMU data and servo positioning, laying the foundation for future arm to robot mapping.",
            imageKey: "armFinal",
          },
        ],
      },
    },
    {
      title: "Carbon-Fiber Composite Suspension Linkages",
      subtitle: "Gaucho Racing · URCA-Funded Research",
      slug: "cf-suspension-linkages",
      imageKey: "cfLinkages",
      description:
        "Lead engineer on a $1,225 grant-funded project to replace steel FSAE push rods and tie rods with carbon-fiber composite equivalents — owned the full engineering lifecycle from concept through active manufacturing.",
      bullets: [
        "Applied the full mechanical-engineering toolkit: CAD (Onshape), GD&T engineering drawings, FEA for shear/deformation under 1.5 kN loads, and manual machining for prototype fabrication.",
        "Investigated CF adhesion methods and failure modes; achieved a 77% theoretical mass reduction while maintaining a 3.5× factor of safety under max load.",
      ],
      tags: ["Onshape", "FEA", "GD&T", "Carbon Fiber", "Machining"],
      detail: {
        overview:
          "Lead engineer on a $1,225 URCA-funded research project replacing steel Formula SAE push rods and tie rods with carbon-fiber composite equivalents — from initial concept through active manufacturing, with a projected 77% mass reduction at a 3.5× factor of safety.",
        meta: [
          { label: "Role", value: "Lead Engineer · URCA-Funded" },
          { label: "Timeline", value: "Fall 2025 – Present" },
          { label: "Team", value: "Gaucho Racing · Suspension" },
        ],
        process: [
          {
            step: "Ideation",
            text: "Studied carbon-fiber failure modes, adhesion methods, and weight-to-strength tradeoffs to validate the concept before committing to parts.",
            imageKey: "cfConcept",
          },
          {
            step: "Design",
            text: "Applied the full mechanical-engineering toolkit: CAD in SolidWorks, GD&T engineering drawings, and FEA for tensile and sheer failure under 1.5 kN loads.",
            imageKey: "cfCad",
          },
          {
            step: "Fabrication",
            text: "Manual machining on the lathe for prototype fixtures, plus active manufacturing of the composite linkage assemblies.",
            imageKey: "cfFabrication",
          },
          {
            step: "Validation",
            text: "Conducted tensile testing on the final assembly with UCSB R&D lead engineer Kirk Fields which empirically withstood 850 lbs of force, verifying a 2.5x factor of safety.",
            imageKey: "cfFinal",
          },
        ],
      },
    },
    {
      title: "Autonomous Search & Rescue Drones",
      subtitle: "ASDRP · Team Lead",
      slug: "search-rescue-drones",
      imageKey: "asdrpDrones",
      description:
        "Led a 7-person hardware team building field-ready autonomous drones that map terrain and optimize routes for first responders.",
      bullets: [
        "Designed and fabricated custom components — thruster guards, sensor mounts, electrical trays — via FDM printing and drill pressing.",
        "Integrated sensor arrays for terrain mapping and route optimization; presented results to 100+ attendees at national research expos.",
      ],
      tags: ["UAV", "Sensor Integration", "FDM Printing", "Team Leadership"],
      detail: {
        overview:
          "Led a 7-person hardware team building autonomous search-and-rescue drones for first responders — managing the full product lifecycle from concept to field-ready prototype, including sensor integration for terrain mapping and route optimization.",
        meta: [
          { label: "Role", value: "Mechanical / Electrical Group Lead" },
          { label: "Timeline", value: "Oct 2023 – May 2025" },
          { label: "Team", value: "Led 7 engineers · ASDRP" },
        ],
        process: [
          {
            step: "Ideation",
            text: "Built around the first-responder use case: Raspberry Pi camera mounting fixture sketch pictured above.",
            imageKey: "droneConcept",
          },
          {
            step: "Design",
            text: "Camera mount taken from a rudimentary sketch to a custom mounting fixture for the drone.",
            imageKey: "droneCad",
          },
          {
            step: "Fabrication",
            text: "3D printer software view of the LIDAR mount prototpye.",
            imageKey: "droneFabrication",
          },
          {
            step: "Assembly",
            text: "Completed electrical tray design and packaging, giving the software team a sensor and controls stack to build on.",
            imageKey: "droneFinal",
          },
        ],
      },
    },
    {
      title: "Competition AUV Mission Mechanisms",
      subtitle: "AVBotz · RoboSub",
      slug: "auv-mission-mechanisms",
      imageKey: "avbotzAuv",
      description:
        "Designed waterproof, servo-actuated mission mechanisms for international RoboSub competition submarines.",
      bullets: [
        "First-ever successful marker dropper in team history — points that secured a 2023 finals spot.",
        "Torpedo launcher and multiplanar grabber rated to 250 kPa with zero pressure failures across 4+ years of field use.",
      ],
      tags: ["SolidWorks", "Waterproofing", "Servo Actuation", "Rapid Prototyping"],
      detail: {
        overview:
          "Designed waterproof, servo-actuated mission mechanisms for AVBotz's international RoboSub competition submarines — including the first successful marker dropper in team history, whose points secured a 2023 finals spot.",
        meta: [
          { label: "Role", value: "Mechanical Subteam Member" },
          { label: "Timeline", value: "Oct 2021 – Aug 2025" },
          { label: "Results", value: "2nd (2022) · 5th (2023) internationally" },
        ],
        process: [
          {
            step: "Ideation",
            text: "Torpedo launcher mechanism that successfully operated during our 2023 finals run.",
            imageKey: "auvConcept",
          },
          {
            step: "Design",
            text: "Prototype CAD and mounting for the first successful marker dropper in team history.",
            imageKey: "auvCad",
          },
          {
            step: "Fabrication",
            text: "Modular mounting panel custom cut, deburred and installed.",
            imageKey: "auvFabrication",
          },
          {
            step: "Competition",
            text: "Deployed at international RoboSub competitions; screenshot from the 2023 finals run.",
            imageKey: "auvFinal",
          },
        ],
      },
    },
  ],

  /* ---------- Education ---------- */
  education: [
    {
      degree: "B.S. Mechanical Engineering",
      school: "University of California, Santa Barbara",
      location: "Goleta, CA",
      period: "Expected 2029",
      details: [
        "3.97 GPA · Junior Standing",
        "Relevant: Differential Equations, Linear Algebra, Classical Mechanics, Intro to Machine Shop",
        "Current coursework: Intro to MATLAB",
      ],
    },
    {
      degree: "High School Diploma",
      school: "Amador Valley High School",
      location: "Pleasanton, CA",
      period: "Aug 2021 – May 2025",
      details: [
        "National Merit Commended Scholar",
        "AP Scholar with Distinction",
        "Presidential Volunteer Service Award (Gold)",
      ],
    },
  ],

  /* ---------- Awards ---------- */
  awards: [
    {
      title: "ITF World Championship Qualifier — USA National Team",
      description:
        "Taekwondo, 3rd Degree Black Belt — discipline, high-pressure performance, and long-term commitment.",
    },
    {
      title: "Presidential Volunteer Service Award — Gold",
      description:
        "250+ hours of volunteering through VT Seva, digitizing books for visually impaired students in rural India.",
    },
  ],

  /* ---------- Contact ---------- */
  contact: {
    heading: "Let's build something.",
    sub: "Open to internships, research roles, and collaborations in autonomous, soft, and physical robotics.",
  },
};

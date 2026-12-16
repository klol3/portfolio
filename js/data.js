/* ============================================================
   PORTFOLIO DATA — the entire site renders from this file.
   Content follows the LinkedIn profile (December 2026).
   Naetur Labs and Society of Engineering are left out.
   ============================================================ */

const PORTFOLIO = {
  /* ---------- Identity ---------- */
  name: "Kaustubh Lole",
  firstName: "Kaustubh",
  titles: [
    "Soft Robotics Research Assistant",
    "Mechanical Engineering Undergraduate",
  ],
  tagline:
    "I design, build, and test hardware for robots and race cars: underwater vehicles, drones, a soft robot, and the suspension on our Formula SAE car.",
  location: "San Francisco Bay Area / Goleta, CA",
  email: "kaustubhl579@gmail.com",
  emailSecondary: "klole@ucsb.edu",
  phone: "(925) 523-8024",
  phoneHref: "tel:+19255238024",
  linkedin: "https://www.linkedin.com/in/kaustubh-lole-2157362b8",

  /* ---------- Images ---------- */
  images: {
    portrait: "assets/images/portrait.jpg",
    about: "assets/images/about.png",
    /* project gallery images — one slot per project page (ideation → product) */
    /* printed gearboxes — swap in dedicated gearbox photos when available */
    gearboxHero: "assets/images/arm-cad.png",
    gearboxConcept: "assets/images/arm-concept.png",
    gearboxFabrication: "assets/images/arm-fabrication.png",
    gearboxBench: "assets/images/arm-final.png",
    cfLinkages: "assets/images/cf-linkages.jpg",
    cfConcept: "assets/images/cf-concept.jpg",
    cfCad: "assets/images/cf-cad.png",
    cfFabrication: "assets/images/cf-fabrication.jpg",
    cfFinal: "assets/images/cf-final.jpg",
    avbotzAuv: "assets/images/avbotz-auv.avif",
    auvConcept: "assets/images/auv-concept.png",
    auvCad: "assets/images/auv-cad.png",
    auvFabrication: "assets/images/auv-fabrication.jpg",
    auvFinal: "assets/images/auv-final.png",
    /* decoupled suspension project */
    decoupledHero: "assets/images/decoupled-hero.png",
    decoupledConcept: "assets/images/decoupled-concept.png",
    decoupledCad: "assets/images/decoupled-cad.png",
    decoupledFea: "assets/images/decoupled-fea.png",
  },

  /* ---------- Hero ---------- */
  hero: {
    kicker: "Mechanical engineering · UC Santa Barbara",
    status: "Open to robotics internships and research roles",
    ctaPrimary: { label: "View Projects", href: "#projects" },
    ctaSecondary: { label: "Contact Me", href: "#contact" },
  },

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
      "I am a mechanical engineering undergraduate at UC Santa Barbara. I design and build hardware for robots and race cars, and I test what I build.",
    paragraphs: [
      "At UCSB I work in the Hawkes Lab on soft robotics, lead the decoupled suspension subsystem for Gaucho Racing, and helped start AutoSub Robotics. Before that I built competition submarines and search-and-rescue drones.",
      "I like work where the part has a number attached to it: a load case, a mass target, a safety factor. Most of that work ends up in a person's hands, from a soft gripper to a geared robot joint.",
    ],
  },

  /* ---------- Skills ---------- */
  skills: [
    {
      icon: "cad",
      category: "CAD and analysis",
      items: [
        "SolidWorks",
        "Onshape",
        "Fusion 360",
        "FEA",
        "Topology optimization",
        "GD&T drawings",
        "KiCad (PCB design)",
      ],
    },
    {
      icon: "robot",
      category: "Robotics",
      items: [
        "Autonomous underwater vehicles",
        "UAVs / drones",
        "Soft robotics",
        "Sensor integration",
        "Arduino and ESP32",
        "PID / motor control",
        "ESP-NOW telemetry",
        "ROS 2 (team level)",
      ],
    },
    {
      icon: "tool",
      category: "Fabrication",
      items: [
        "FDM / SLA 3D printing",
        "Manual lathe",
        "Mill",
        "Drill press",
        "Bandsaw",
        "Tube bending",
        "Hand soldering",
        "Waterproofing (O-rings, epoxy)",
      ],
    },
    {
      icon: "cad",
      category: "Materials",
      items: [
        "4130 steel",
        "6061-T6 aluminium",
        "Carbon-fiber composites",
        "PLA / ABS",
      ],
    },
    {
      icon: "cert",
      category: "Certifications",
      items: [
        "Onshape CAD Basics (2025)",
        "MIT Beaver Works: Microelectronics and Hardware Development",
        "Basics of ASICs",
      ],
    },
  ],

  /* ---------- Experience (most recent first) ---------- */
  experience: [
    {
      role: "Suspension Subsystem Lead — Decoupled",
      org: "Gaucho Racing at UC Santa Barbara",
      location: "Goleta, CA",
      period: "Jun 2026 – Present",
      tag: "Formula SAE · Suspension",
      bullets: [
        "Modeled a parametric decoupled suspension in SolidWorks that splits heave and roll, with chassis and drivetrain integration and interference checks.",
        "Ran hand calculations for tube bending, bearings, weld shear, and the optimized plate rail at an 11 kN load case, then checked every structural part in FEA at a factor of safety above 2.",
        "Cut system mass by 30.5% (3.17 kg) against the GR26 layout with topology optimization on a 6061-T6 aluminium design with steel mounting brackets, validated by hand calculations and FEA.",
      ],
    },
    {
      role: "Technical Director",
      org: "AutoSub Robotics @ UCSB",
      location: "Goleta, CA",
      period: "Apr 2026 – Present",
      tag: "AUV · Co-founder",
      bullets: [
        "Co-founded AutoSub Robotics at UCSB and set the team structure and workflows for our first vehicle.",
        "Run weekly system trade studies with the subteam leads to fix the vehicle architecture: frame geometry, onboard compute, and ROS 2 middleware.",
        "Wrote the PDR and CDR milestone frameworks, including master CAD assembly standards, power budgets, and simulation-to-hardware tests.",
        "Authored a four-week mechanical onboarding curriculum and the year-long schedule from fall onboarding to spring pool tests.",
      ],
    },
    {
      role: "Soft Robotics Research Assistant — Hawkes Lab",
      org: "UCSB College of Engineering",
      location: "Goleta, CA",
      period: "Jan 2026 – Present",
      tag: "Research · Soft robotics",
      bullets: [
        "Build untethered soft robot hardware and firmware in Prof. Elliot Hawkes's lab.",
        "Designed PLA and ABS mounts that hold motor-driver boards inside magnetically secured housings, so the mechanics and electronics share one enclosure.",
        "Designed a pressure-sensing PCB in KiCad: part choice, schematic, layout, and hand soldering.",
        "Wrote ESP32 firmware that sends live pressure readings over ESP-NOW at 2.4 GHz, with JSON serialization for the test rig.",
      ],
    },
    {
      role: "Suspension Team Member",
      org: "Gaucho Racing at UC Santa Barbara",
      location: "Goleta, CA",
      period: "Oct 2025 – Jun 2026",
      tag: "Formula SAE · URCA grant",
      bullets: [
        "Designed a control-arm chassis mounting fixture and checked it in FEA against a 6 kN load case.",
        "Won a $1,225 URCA grant to study carbon-fiber linkages: failure modes, bonded joints, and strength per gram.",
        "Designed carbon-fiber push rods and tie rods that cut 77% of the mass at a 3.5 safety factor under 1.5 kN.",
      ],
    },
    {
      role: "Mechanical and Electrical Group Lead",
      org: "Aspiring Scholars Directed Research Program (ASDRP)",
      location: "Fremont, CA",
      period: "Oct 2023 – May 2025",
      tag: "UAV · Team lead",
      bullets: [
        "Led 7 people building autonomous drones for search and rescue, from the first sketch to a prototype we flew in the field.",
        "Designed and made thruster guards, sensor mounts, and electrical trays by 3D printing and drill press.",
        "Fitted cameras and sensors so the drone could map terrain and plan routes, and kept the mechanical, electrical, and software teams in step.",
        "Presented the results to 100+ people at national research expos.",
      ],
    },
    {
      role: "Mechanical Team Member",
      org: "Amador Valley Robotics (AVBotz)",
      location: "Pleasanton, CA",
      period: "Oct 2021 – Aug 2025",
      tag: "AUV · Competition",
      bullets: [
        "Designed the marker dropper, torpedo launcher, and multiplanar grabber for our competition submarine. The dropper worked for the first time in team history and won the points that put us in the 2023 finals.",
        "Made and tested waterproof servo mechanisms rated to 250 kPa. They ran for four seasons with no leaks.",
        "Sealed the electronics bay with O-rings and epoxy.",
        "Team placed 2nd in 2022 and 5th in 2023 internationally.",
      ],
    },
  ],

  /* ---------- Projects ----------
     Each project page follows the same five-section format:
     1. problem  — 2–3 sentences + hard constraints
     2. design   — CAD/iteration, rejected options and trade-offs
     3. analysis — analysis and prototyping photos
     4. testing  — test setup/proof + measured results
     5. improve  — one concrete change for the next version
  */
  projects: [
    {
      title: "Decoupled Suspension System",
      subtitle: "Gaucho Racing · Suspension Subsystem Lead",
      slug: "decoupled-suspension",
      imageKey: "decoupledHero",
      description:
        "A parametric suspension for the Formula SAE car that splits heave and roll, so each mode can be tuned on its own.",
      bullets: [
        "Split heave and roll modes in a parametric SolidWorks model, with chassis and drivetrain interference checks through full travel.",
        "Checked tube bending, bearings, welds, and the optimized plate rail by hand at an 11 kN load case, then every structural part in FEA at the same load, with a minimum factor of safety of 2.",
        "Cut 30.5% (3.17 kg) of system mass against last year's layout with topology optimization, keeping steel only on the mounting brackets.",
      ],
      tags: ["SolidWorks", "FEA", "Topology Optimization", "Formula SAE"],
      detail: {
        meta: [
          { label: "Role", value: "Suspension Subsystem Lead" },
          { label: "Timeline", value: "Jun 2026 – Present" },
          { label: "Team", value: "Gaucho Racing · UCSB" },
        ],
        problem: {
          text:
            "The Formula SAE car needs a suspension that stays flat in a corner and still absorbs bumps in a straight line. The team set an 11 kN extreme load case and a factor of safety above 2 on every structural part, with all links and rockers clearing the chassis and drivetrain. I own the geometry, the analysis, and the drawings from the hardpoints to the shop or vendor.",
          constraints: [
            {
              label: "Load",
              text: "The team set 11 kN as the extreme load case. Every bracket, bearing, and tube is checked at that load, not at an average lap.",
            },
            {
              label: "Safety factor",
              text: "Every structural part needs a factor of safety above 2 at the design load. Parts below that number go back to the model.",
            },
            {
              label: "Material",
              text: "The chassis is steel, so the mounting brackets are 4130 steel that welds to it. Every other part is 6061-T6 aluminium.",
            },
            {
              label: "Packaging",
              text: "The links and rockers must clear the chassis, the drivetrain, and each other through full bump and droop travel.",
            },
            {
              label: "Manufacturing",
              text: "Parts can be made in the team shop or sent to a vendor like SendCutSend or Xometry. Parts sent out need real engineering drawings and tolerance stackups so they fit on the car.",
            },
          ],
        },
        design: {
          text:
            "The layout splits heave and roll into separate modes, so the team gets two tuning knobs instead of one. The assembly is parametric: suspension hardpoints and tube lengths drive the links, so a hardpoint change rebuilds the parts and keeps the interference checks and the FEA study valid. The material follows the chassis: the mounting brackets are 4130 steel so they weld to the steel frame, and every other part is 6061-T6 aluminium. Hand calculations and FEA confirmed that the aluminium parts hold at 11 kN, and because mass was a main goal this year, the design's mass was compared against steel.",
          figures: [
            {
              imageKey: "decoupledConcept",
              caption: "Concept layout: hardpoints and target wheel rates fixed against the chassis envelope.",
            },
            {
              imageKey: "decoupledCad",
              caption: "Parametric SolidWorks assembly, checked for interference through full travel.",
            },
          ],
          decisions: [
            {
              title: "Split heave and roll",
              text: "Traditional corner shocks tie bump stiffness to roll stiffness. Splitting the modes lets the car corner flat without a harsh ride on rough asphalt, and gives the team two tuning knobs instead of one.",
              rejected: "Traditional corner shocks. They are simpler and lighter, but they force one spring rate on both modes.",
              tradeoff: "More links, more bearings, and a longer setup sheet.",
            },
            {
              title: "Steel brackets, aluminum links",
              text: "The mounting brackets are 4130 steel so they weld to the steel chassis. Every other part is 6061-T6 aluminium, which is lighter and easy to cut and machine. Instead of running a steel-versus-aluminium trade for each part, the material was fixed by the weld requirement and the aluminium parts were verified with hand calculations and FEA at 11 kN. Because mass was a major focus this year, the design's mass was benchmarked against steel, and topology optimization removed the aluminium that carried no load.",
              rejected: "Aluminium mounting brackets. Steel cannot weld to aluminium, so the brackets would need a separate bolted joint to the chassis.",
              tradeoff: "Two materials and two processes: steel brackets that weld to the frame, and aluminium parts with their own tolerances.",
            },
            {
              title: "Parametric model first",
              text: "The assembly is driven by suspension hardpoints and tube lengths. A hardpoint change rebuilds the links, so the interference checks and the FEA study stay valid.",
              rejected: "Sketch-then-model, part by part. It is faster on day one, but every hardpoint change breaks the checks.",
              tradeoff: "The first week went into the model, not into parts.",
            },
          ],
        },
        analysis: {
          text:
            "Hand calculations came first: rocker tube bending, bearing radial load, weld shear on the heave rocker, and the optimized plate rail at the 11 kN load case. I then checked every part in FEA at the same load, and any part below a factor of safety of 2 went back to the model. Each part goes out as a drawing with a tolerance stackup, so the team shop or a vendor like SendCutSend or Xometry can make it.",
          tables: [
            {
              title: "Failure-mode checks",
              columns: ["Check", "Load case", "Result"],
              align: ["left", "right", "left"],
              rows: [
                ["Rocker tube bending", "11 kN", "FoS 2.83 in bending"],
                ["Bearing radial load", "3.6 kN radial", "FoS 2.2 static · 4.4 dynamic"],
                ["Weld shear, heave rocker", "4.5 kN tensile", "FoS 5.6 weld · 3.2 HAZ"],
                ["Optimized plate rail", "560 N", "FoS 4.8 in bending"],
                ["Bolts, double-shear NAS", "Rod-end joints", "High FoS in tearout and shear"],
              ],
              caption:
                "FoS = factor of safety. HAZ = heat-affected zone next to the weld. NAS bolts are high-strength aerospace bolts that fit closely in the rod-end bores; in double shear, two faces of the bolt share the load.",
            },
          ],
          figures: [
            {
              imageKey: "decoupledFea",
              caption: "FEA stress check on the suspension parts at the 11 kN load case.",
            },
          ],
        },
        testing: {
          text:
            "The proof so far is analytical: the structural parts clear the 2 factor of safety at 11 kN in hand calculations and FEA, and topology optimization on the aluminium parts cut 30.5% (3.17 kg) of the system mass against the GR26 layout.",
          tables: [
            {
              title: "Mass comparison — GR26 vs GR27",
              columns: ["Component", "GR26 (kg)", "GR27 (kg)", "Change"],
              align: ["left", "right", "right", "right"],
              strongRows: [5, 6, 7],
              rows: [
                ["Plates — front", "0.98", "0.90", { text: "−8.2% · −0.08 kg", tone: "down" }],
                ["Plates — rear", "1.30", "0.94", { text: "−27.7% · −0.36 kg", tone: "down" }],
                ["Rocker assembly — front", "2.76", "0.70", { text: "−74.6% · −2.06 kg", tone: "down" }],
                ["Rocker assembly — rear", "1.51", "0.68", { text: "−55.0% · −0.83 kg", tone: "down" }],
                ["Bearings", "0.64", "0.64", "0.0% · 0 kg"],
                ["Total — front", "5.30", "3.60", { text: "−32.1% · −1.70 kg", tone: "down" }],
                ["Total — rear", "5.10", "3.63", { text: "−28.8% · −1.47 kg", tone: "down" }],
                ["Total", "10.40", "7.23", { text: "−30.5% · −3.17 kg", tone: "down" }],
              ],
              caption:
                "GR26 is last year's layout; GR27 is this year's design. Bearings return to 0.32 kg per axle, the same as GR26, and the rocker assemblies and plates lost more, for a net 3.17 kg cut.",
            },
          ],
          figures: [],
          results: [
            { value: "11 kN", label: "extreme load case checked by hand and in FEA" },
            { value: "2.83", label: "rocker tube bending factor of safety at 11 kN" },
            { value: "−30.5%", label: "system mass against GR26 (−3.17 kg)" },
          ],
        },
        improve:
          "Next I would finish full engineering drawings for every part and tolerance stackups across each joint, then send the parts to vendors like SendCutSend or Xometry or cut them in the team shop, and build the car for the 2027 dynamic events. After that, I would compare measured wheel rates and lap data against the hand calculations and FEA, and use the difference to set the v2 hardpoints.",
      },
    },
    {
      title: "Printed Actuator Gearboxes",
      subtitle: "Personal project · Three drives for two robots",
      slug: "printed-gearboxes",
      imageKey: "gearboxHero",
      description:
        "Three gearboxes for robot joints, designed around one rule: the parts print, the bearings are bought. Each one solves a different size, load, or backlash problem.",
      bullets: [
        "A 10:1 two-stage spur planetary set for the wearable arm, sized small and cheap for a prototype bill of materials.",
        "The same 10:1 joint rebuilt as a cycloidal drive, to cut backlash and tooth strain in the same envelope.",
        "A 9:1 herringbone planetary built around a pancake motor and encoder, so the set and the motor make one small humanoid actuator.",
      ],
      tags: ["Gear Design", "3D Printing", "Fusion 360", "Actuators"],
      detail: {
        meta: [
          { label: "Role", value: "Solo · Design and build" },
          { label: "Timeline", value: "Ongoing" },
          { label: "Scope", value: "3 gearboxes · 2 robots" },
        ],
        problem: {
          text:
            "Every robot joint needs more torque than its motor gives, in less space than the motor needs. These three drives were sized for two robots, each against a different limit: cost, backlash, or a motor that was already chosen. The rule is the same for all three: gears, carriers, and housings print on an FDM printer, and bearings, shafts, and fasteners are bought.",
          constraints: [
            {
              label: "Packaging",
              text: "Every drive sits inside a robot link. The humanoid joint sets the worst case: the bore and bolt pattern come from the motor, so the gearbox grows around the motor, not the other way.",
            },
            {
              label: "Printability",
              text: "The mesh must print on an FDM printer. Tooth size, clearance, and bearing seats come from the measured resolution of the printer, not from a catalog.",
            },
            {
              label: "Cost",
              text: "These are prototype parts on a student budget. Bought parts stay to bearings, shafts, and fasteners.",
            },
            {
              label: "Backlash",
              text: "A printed spur set has play between the teeth. The cycloidal and herringbone versions exist to cut that play, because a joint that must hold position cannot pass it on to the arm.",
            },
          ],
        },
        design: {
          text:
            "The three drives show one iteration path. The first shoulder joint used a spur planetary. The cycloidal set keeps the same ratio and envelope but changes the tooth form to cut backlash. The humanoid joint starts from the motor and builds the gearbox outward.",
          builds: [
            {
              ratio: "10:1",
              title: "Two-stage spur planetary",
              use: "Wearable arm · shoulder joint",
              text: "The first shoulder joint. One stage of 10:1 needs either large teeth or a large diameter, so the set uses two stages to stay inside the housing. Tooth size, clearance, and bearing seats came from the printer, because a prototype joint needs to work before it needs to last. A cheap bill of materials and a short print time set the rest.",
            },
            {
              ratio: "10:1",
              title: "Cycloidal drive",
              use: "Wearable arm · shoulder joint, second version",
              text: "The same joint and the same ratio in the same envelope, with a new tooth form. A cycloidal disc carries load over a wide contact area instead of a few teeth, which cuts backlash and tooth strain. It is harder to model and harder to print well, but the parts still come off an FDM printer.",
            },
            {
              ratio: "9:1",
              title: "Herringbone planetary",
              use: "Humanoid prototype · joint actuator",
              text: "Built around one pancake motor and its encoder, so the gearbox closes the actuator: motor in, 9:1 out, one package that bolts to the link. Herringbone teeth split the load across two hands of the helix. That lowers tooth stress and cancels the axial thrust that a helical gear would push into the motor bearing.",
            },
          ],
          figures: [
            {
              imageKey: "gearboxConcept",
              caption: "Arm layout sketch before CAD: high-torque planetary set at the shoulder, herringbone drive at the elbow.",
            },
          ],
          decisions: [
            {
              title: "Print the teeth, buy the bearings",
              text: "Rolling contact is the one job a printed part does badly, so every bearing is bought. Everything that carries geometry and bolts together is printed, which keeps the bill of materials low and turns a design change into one print.",
              rejected: "Printed bearings and races. Rolling contact is the one job a printed part does badly.",
              tradeoff: "Printed teeth wear faster than machined ones, and each change of filament needs a new fit test.",
            },
            {
              title: "Keep the envelope, change the tooth form",
              text: "The cycloidal set replaced the spur planetary in the same joint, so both versions fit the same arm. That makes a fair comparison: same ratio, same space, different load path.",
              rejected: "Resizing the joint or changing the ratio. A different envelope would hide the comparison between spur and cycloidal.",
              tradeoff: "The cycloidal disc is harder to draw and harder to print, and the set has more parts to get right.",
            },
            {
              title: "Design from the motor outward",
              text: "For the humanoid joint I started with the pancake motor and its encoder, then fixed the bore, bolt pattern, and stack height around them. The gearbox is the actuator housing, so the joint needs no separate mount.",
              rejected: "Designing the gearbox first and finding a motor to fit. That adds a separate mount and puts the stack height in the wrong place.",
              tradeoff: "The gearbox is tied to one motor. A different motor means a new design.",
            },
          ],
        },
        analysis: {
          text:
            "Printed housings and gear sets were checked by hand at the bench. Each mesh must turn without binding or rubbing, and a set that fails goes back to the model, because the printed tolerance is the real tolerance. The gearbox then went into the arm and ran on the desk with a servo, an IMU, and an ESP32.",
          figures: [
            {
              imageKey: "gearboxFabrication",
              caption: "Printed housings and gear sets, fitted and checked by hand.",
            },
          ],
        },
        testing: {
          text:
            "The bench test closes the loop: the servo follows the IMU through the printed reduction, so the drive holds its ratio in the arm. Three drives are designed, printed, and assembled at 10:1 and 9:1.",
          figures: [
            {
              imageKey: "gearboxBench",
              caption: "Bench test: servo, IMU, and ESP32 on the desk, running the joint through the printed reduction.",
            },
          ],
          results: [
            { value: "3", label: "drives designed, printed, and assembled" },
            { value: "10:1 / 9:1", label: "reduction at the three joints" },
            { value: "FDM", label: "gears and housings printed, bearings bought" },
          ],
        },
        improve:
          "In v2 I would load test the cycloidal set against the spur planetary and record backlash for both. That gives the next version a number to beat instead of a feel for the mesh.",
      },
    },
    {
      title: "Carbon-Fiber Composite Suspension Linkages",
      subtitle: "Gaucho Racing · URCA-funded research",
      slug: "cf-suspension-linkages",
      imageKey: "cfLinkages",
      description:
        "Lead engineer on a $1,225 grant to replace steel FSAE push rods and tie rods with carbon-fiber tubes. I ran the project from the first concept to manufacturing.",
      bullets: [
        "Used CAD (SolidWorks), GD&T drawings, FEA for shear and deflection under 1.5 kN, and lathe work for the prototypes.",
        "Studied bonded joints and failure modes. The design projects a 77% mass cut at a 3.5 safety factor under max load.",
      ],
      tags: ["SolidWorks", "FEA", "GD&T", "Carbon Fiber", "Machining"],
      detail: {
        meta: [
          { label: "Role", value: "Lead Engineer · URCA grant" },
          { label: "Timeline", value: "Fall 2025 – Present" },
          { label: "Team", value: "Gaucho Racing · 4 students" },
        ],
        problem: {
          text:
            "Formula SAE push rods and tie rods were steel, and the car needed less unsprung mass without a lower safety factor. The links had to carry 1.5 kN in tension and compression, fit the existing clevis and rod-end hardware, and bond without an autoclave. The question was how much mass could come out before the joint failed.",
          constraints: [
            {
              label: "Load",
              text: "The push rods and tie rods carry up to 1.5 kN in the team load case, in tension and in compression.",
            },
            {
              label: "Mass",
              text: "The car needed less unsprung mass without a lower safety factor than the steel parts.",
            },
            {
              label: "Mounts",
              text: "The new links had to fit the existing clevis and rod-end hardware, with no changes to the uprights.",
            },
            {
              label: "Bond",
              text: "Bonded joints had to cure without an autoclave, using adhesives the team could buy or already had.",
            },
          ],
        },
        design: {
          text:
            "The design replaces steel links with carbon-fiber tubes and bonded machined ends. The threaded insert is 416 stainless steel, not aluminium: the threads sat too close to the edge, and aluminium would shear there. The bonded joint sets the failure load, so adhesive coupons came before any part. We tested two adhesives the team bought or had, JB Weld and Parker, and the best bond went into the design. The rest of the geometry follows the existing clevis and rod ends.",
          figures: [
            {
              imageKey: "cfConcept",
              caption: "Concept study: carbon-fiber failure modes, adhesion methods, and strength per gram.",
            },
            {
              imageKey: "cfCad",
              caption: "CAD and GD&T drawings for the links, designed around the existing clevis hardware.",
            },
          ],
          decisions: [
            {
              title: "Bonded carbon tube, not welded steel",
              text: "A carbon tube with bonded ends removes most of the steel mass. The threaded insert is machinable 416 stainless steel, because the threads were too close to the edge and would shear in aluminium. A bonded joint also avoids the heat of welding, which would damage the composite.",
              rejected: "Welded steel ends. Welding is simple, but it adds heat and weight, and the steel links are what this project replaces.",
              tradeoff: "The bond is the weak point, so surface prep and a test coupon come before every part.",
            },
            {
              title: "Test the adhesive before the part",
              text: "We ran coupons with two adhesives the team bought or already had, JB Weld and Parker, because the joint, not the tube, sets the failure load. The best bond went into the design.",
              rejected: "Choosing an adhesive from the datasheet. A datasheet number does not prove the joint on our parts.",
              tradeoff: "Weeks of cure and test time before any part could be made.",
            },
            {
              title: "FEA plus hand checks",
              text: "FEA covered the tensile and shear load paths. Hand calculations checked the tube wall against buckling, which a linear model can miss on a slender link.",
              rejected: "FEA only. A linear model can miss tube-wall buckling on a slender link.",
              tradeoff: "Two analyses to keep in step when a dimension changes.",
            },
          ],
        },
        analysis: {
          text:
            "Analysis ran two ways: FEA for tensile and shear failure under 1.5 kN, and hand calculations for tube-wall buckling. Then I turned prototype fixtures on the lathe and built the composite assemblies with the adhesive selected by the coupon tests.",
          figures: [
            {
              imageKey: "cfFabrication",
              caption: "Prototype fixtures turned on the lathe and composite assemblies bonded in the shop.",
            },
          ],
        },
        testing: {
          text:
            "The final assembly passed a tensile test with UCSB R&D engineer Kirk Fields. It held 850 lbf before failure, a tested safety factor of 2.5, and the design projects a 77% mass cut at a 3.5 safety factor.",
          figures: [
            {
              imageKey: "cfFinal",
              caption: "Tensile test setup: the assembly held 850 lbf before failure.",
            },
          ],
          results: [
            { value: "−77%", label: "mass against the steel links (design projection)" },
            { value: "850 lbf", label: "tensile load at failure" },
            { value: "2.5", label: "tested safety factor" },
          ],
        },
        improve:
          "In v2 I would write a step-by-step surface prep and cure procedure for the bonded ends, because the bond sets the failure load. Before any link goes on the car, I would make the test repeatable: one test fixture, one load rate, and one alignment for every sample, then run a full batch so each link is proven to match the 850 lbf result.",
      },
    },
    {
      title: "Competition AUV Mission Mechanisms",
      subtitle: "AVBotz · RoboSub",
      slug: "auv-mission-mechanisms",
      imageKey: "avbotzAuv",
      description:
        "Waterproof, servo-driven mechanisms for our RoboSub submarine: a marker dropper, a torpedo launcher, and a grabber.",
      bullets: [
        "The marker dropper was the first to work in team history; its points put us in the 2023 finals.",
        "The launcher and grabber are rated to 250 kPa and ran four seasons with no leaks.",
      ],
      tags: ["SolidWorks", "Waterproofing", "Servo Actuation", "Rapid Prototyping"],
      detail: {
        meta: [
          { label: "Role", value: "Mechanical Team Member" },
          { label: "Timeline", value: "Oct 2021 – Aug 2025" },
          { label: "Results", value: "2nd (2022) · 5th (2023) internationally" },
        ],
        problem: {
          text:
            "The competition submarine has to score points underwater, and every mechanism is a hole in a pressure boundary. I designed three servo-driven mechanisms for AVBotz: a marker dropper, a torpedo launcher, and a multiplanar grabber. All three had to hold 250 kPa without a leak, stay serviceable between pool runs, and target a competition task.",
          constraints: [
            {
              label: "Pressure",
              text: "Every housing and shaft pass-through must hold at 250 kPa without a drip on the electronics.",
            },
            {
              label: "Servo torque",
              text: "The servo sits inside the sealed volume. The linkage, not a bigger servo, has to supply the holding force.",
            },
            {
              label: "Service",
              text: "The mechanism must open for repair between runs with O-rings that can be replaced at the pool.",
            },
            {
              label: "Scoring",
              text: "Each mechanism targets a competition task. A mechanism that cannot score does not go on the sub.",
            },
          ],
        },
        design: {
          text:
            "The mechanisms share one rule: the servo lives inside the sealed hull, so each device needs one shaft seal and no air lines. Removable covers get an O-ring face seal; fixed joints get epoxy. The marker dropper guides the marker down a short chute so it leaves the sub in the same place every run.",
          figures: [
            {
              imageKey: "auvConcept",
              caption: "Torpedo launcher mechanism that operated during the 2023 finals run.",
            },
            {
              imageKey: "auvCad",
              caption: "Prototype CAD and mounting for the first successful marker dropper in team history.",
            },
          ],
          decisions: [
            {
              title: "Two seal types, used where each fits",
              text: "Removable covers get an O-ring face seal; fixed joints get epoxy. The removable joint is what fails in service, so it gets the seal that can be replaced.",
              rejected: "One seal type everywhere. O-rings on fixed joints add fasteners and leak paths; epoxy on covers cannot be serviced at the pool.",
              tradeoff: "Epoxy is permanent: a repair to a fixed joint means a new housing.",
            },
            {
              title: "Servo actuation, no pneumatics",
              text: "Servos live inside the sealed hull, so the mechanism needs one shaft seal and no air lines. Pneumatics would have added a second pressure boundary and a tank.",
              rejected: "Pneumatics. They add a second pressure boundary and a tank to the sub.",
              tradeoff: "Torque is limited by the servo, so the grabber uses a reduction.",
            },
            {
              title: "A short chute for the marker",
              text: "The dropper guides the marker down a short chute so it leaves the sub in the same place every run. That repeatability is what made the drop score.",
              rejected: "Letting the marker fall straight out of the hull. It is one less part, but the drop point changes every run.",
              tradeoff: "The chute adds a part that must be cleared before each run.",
            },
          ],
        },
        analysis: {
          text:
            "The pressure boundary is the analysis that matters. I built each mechanism as a waterproof servo unit, sealed with O-ring face seals on removable covers and epoxy on fixed joints, then pressure tested it to 250 kPa before it went on the sub.",
          figures: [
            {
              imageKey: "auvFabrication",
              caption: "Modular mounting panel, custom cut, deburred, and installed.",
            },
          ],
        },
        testing: {
          text:
            "The mechanisms ran in competition and in the pool for four seasons with no leaks. The marker dropper worked for the first time in team history, and its points put the team in the 2023 finals; the team placed 2nd internationally in 2022 and 5th in 2023.",
          figures: [
            {
              imageKey: "auvFinal",
              caption: "Deployed at international RoboSub competition: screenshot from the 2023 finals run.",
            },
          ],
          results: [
            { value: "250 kPa", label: "rated and tested depth pressure" },
            { value: "4", label: "seasons with no leaks" },
            { value: "2nd / 5th", label: "international placing, 2022 / 2023" },
          ],
        },
        improve:
          "In v2 I would replace the epoxy-sealed fixed joints with bolted O-ring covers, so a repair at the pool does not need a new housing. I would also make the marker chute a removable part that clears and swaps in one step.",
      },
    },
  ],

  /* ---------- Education ---------- */
  education: [
    {
      degree: "B.S. Mechanical Engineering",
      school: "University of California, Santa Barbara",
      location: "Goleta, CA",
      period: "Aug 2025 – Jun 2029",
      details: [
        "3.97 GPA · Junior standing",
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
      title: "ITF World Championship qualifier, USA national team",
      description: "Taekwondo, 3rd degree black belt.",
    },
    {
      title: "Presidential Volunteer Service Award, Gold",
      description:
        "250+ hours with VT Seva, digitizing books for visually impaired students in rural India.",
    },
  ],

  /* ---------- Contact ---------- */
  contact: {
    heading: "Let's build something.",
    sub: "I am looking for internships and research work in soft, autonomous, or physical robotics.",
  },
};

export const projects = [
  {
    slug: 'nuclear-systems',
    number: '01',
    category: 'NUCLEAR ENGINEERING',
    title: 'IEC Fusor',
    short: 'At 17, I built a fusor for my Extended Project Qualification in Cambridge. The apparatus produced plasma.',
    description: 'What does it take to turn a physics project into an instrument you can observe and measure? At Cardiff Sixth Form College in Cambridge, I designed and assembled an inertial electrostatic confinement fusor and wrote the software that displayed its measurements.',
    role: 'Project lead · design, integration and software',
    stack: ['Python', 'Raspberry Pi 4B', 'Arduino', 'Vacuum instrumentation', 'CAD'],
    details: [
      'I designed the stainless-steel vacuum chamber with fabrication support from a Cambridge workshop.',
      'I integrated pressure instrumentation with two Arduino boards and a Raspberry Pi.',
      'I wrote a Python desktop interface that converts raw readings into pressure values and plots them over time.'
    ],
    technicalSections: [{
      title: 'Following one measurement',
      intro: 'A point on the pressure chart represents work across three parts of the project.',
      bullets: [
        'The instrument produces a signal that changes with pressure.',
        'The embedded electronics pass readings to the desktop software.',
        'The interface converts the readings and shows how pressure changes over time.'
      ]
    }],
    outcome: 'I achieved plasma during the EPQ. The experiment did not demonstrate nuclear fusion or neutron production.',
    learning: 'The most important distinction was between what I could see and what I could prove. The visible plasma was a milestone in its own right. A claim of fusion would have required separate experimental evidence.',
    linkLabel: 'American Nuclear Society · August 2024',
    link: 'https://www.ans.org/news/article-6304/teenagers-school-project-achieves-plasma/'
  },
  {
    "slug": "neutron-transport",
    "number": "02",
    "category": "SCIENTIFIC COMPUTING",
    "title": "Monte Carlo neutron transport",
    "short": "A sequence of Python studies moving from one-dimensional models to two-dimensional visualisations.",
    "description": "I started with a question about visualisation. How much of a numerical result can I interpret from a single line, and what becomes visible when I add a second spatial dimension?",
    "role": "Numerical modelling and visualisation",
    "stack": [
      "Python",
      "NumPy",
      "Matplotlib",
      "Jupyter"
    ],
    "details": [
      "I organised the studies around a simple one-dimensional example, followed by eigenvalue exercises and comparisons between models.",
      "I used contour plots to look at the whole domain and individual layers to examine local differences.",
      "I kept the Python notebooks separate from my work with SCONE, an existing transport codebase."
    ],
    "outcome": "The notebooks preserve the development of the models and their figures. The separate radiation analysis project looks at how to interpret exported simulation data.",
    "learning": "A polished contour plot can hide how much sampling went into each region. I would report the run conditions and uncertainty next to each figure before drawing quantitative conclusions.",
    "link": "https://scone.readthedocs.io/",
    "linkLabel": "SCONE documentation"
  },
  {
    slug: 'stratux',
    number: '03',
    category: 'AEROSPACE · EMBEDDED SYSTEMS',
    title: 'Stratux EU — from receiver to flight log',
    short: 'I built a portable receiver for my PPL training and used it for about 10 hours in a Tecnam P2008.',
    description: 'The receiver was running, but the tablet stopped receiving traffic updates. Tracking down that interruption became the most instructive part of building my own portable Stratux EU setup.',
    role: 'Hardware integration, enclosure design and Python development',
    stack: ['Raspberry Pi 4', 'Python', 'GDL 90', 'Fusion 360', '1090 MHz ADS-B', '868 MHz OGN/FLARM', 'u-blox NEO-M8', 'UDP', 'systemd', 'KML/CSV/JSONL'],
    details: [
      'I selected and assembled a Raspberry Pi 4, radio hardware for 1090 MHz ADS-B and 868 MHz OGN/FLARM, and a u-blox NEO-M8 GPS receiver.',
      'I designed the enclosure in Autodesk Fusion 360 and 3D-printed it myself. Reusing my Raspberry Pi 4 kept the additional hardware cost to about €60.',
      'I connected the receiver to SkyDemon over Wi-Fi and wrote separate Python tools for traffic analysis and flight logging.'
    ],
    technicalSections: [
      {
        title: 'Why the tablet went quiet',
        intro: 'I traced the interruption to the receiver treating the tablet as an inactive client.',
        bullets: [
          'I inspected the GDL 90 data stream and forwarded UDP messages to a local listener for analysis.',
          'I wrote a separate keep-alive service that sent local heartbeat messages to maintain the session.',
          'Keeping the workaround separate meant I could leave the upstream receiver software unchanged.'
        ]
      },
      {
        title: 'Two aircraft at the same distance',
        intro: 'One aircraft could be approaching while another is moving away. A range reading alone cannot tell those situations apart.',
        bullets: [
          'I used the Haversine formula to estimate the current distance between two reported positions.',
          'I compared the aircraft tracks and speeds to estimate when horizontal separation would be smallest if both continued at constant velocity. This is the closest point of approach, or CPA.',
          'I combined the estimate with relative bearing and altitude separation to generate experimental traffic callouts. A turn or an outdated position can change the prediction.'
        ]
      },
      {
        title: 'Reviewing a flight afterwards',
        intro: 'I separated the receiving aircraft’s own GPS track from the surrounding traffic reports so I could review the route independently.',
        bullets: [
          'CSV puts individual samples into columns for plotting. JSONL preserves structured records for later analysis.',
          'KML turns the recorded positions into a route that can be opened in a mapping application.',
          'I used systemd to start the logging and analysis services on the Raspberry Pi.'
        ]
      }
    ],
    attribution: 'Stratux and its European community provide the receiver software. I selected and integrated the hardware, designed the enclosure and wrote the supplementary connection, analysis and logging tools.',
    outcome: 'I integrated the portable receiver with SkyDemon and built a separate way to analyse traffic and review recorded tracks. The traffic estimates are experimental and have not been validated for navigation or collision avoidance.',
    learning: 'I learnt to investigate three questions separately. Is the receiver collecting data? Is the tablet still receiving it? What assumptions does my software make when it interprets a report?',
    linkLabel: 'Upstream Stratux project',
    link: 'https://github.com/stratux/stratux'
  },
  {
    "slug": "flight-data",
    "number": "04",
    "category": "AEROSPACE · SOFTWARE",
    "title": "Flight telemetry and recording",
    "short": "A flight simulator sends GPS, acceleration and pressure readings to a Flutter dashboard through a C++20 service.",
    "description": "I wanted to exercise the recording and display software before connecting flight hardware. A simulated flight lets the acquisition threads, chart and logger run together on a development machine.",
    "role": "Simulation, C++ backend and Flutter client",
    "stack": [
      "C++20",
      "Flutter",
      "WebSockets",
      "Crow",
      "CSV"
    ],
    "details": [
      "Separate threads produce GPS, barometer and accelerometer readings. They feed a shared queue so the display and recorder can consume data independently of the sensor schedule.",
      "A WebSocket carries updates to the dashboard. The chart retains 300 barometer samples, so its visible time span depends on the sampling rate.",
      "The recorder writes elapsed milliseconds relative to the first sample. That gives each recording a common time origin."
    ],
    "outcome": "The prototype links a simulated flight, a live chart and a session recorder. It is separate from the Stratux receiver I used in the Tecnam P2008.",
    "learning": "A connected socket tells me the client can communicate. It says nothing about whether the server is recording. I need separate indicators for those states.",
    "link": "",
    "linkLabel": "",
    "technicalSections": [
      {
        "title": "Reconnecting midway through a recording",
        "intro": "During code review I found that the server logs its answer to a status request without sending that answer back directly. I use the following scenario to define the expected behaviour.",
        "bullets": [
          "Begin a recording and disconnect only the dashboard.",
          "Reconnect the dashboard and check for the current state before touching the controls.",
          "Stop recording and check that one continuous session was saved. This remains a test plan."
        ]
      }
    ]
  },
  {
    "slug": "water-quality",
    "number": "05",
    "category": "MACHINE LEARNING",
    "title": "Water potability prediction",
    "short": "A four-field web form connects a Flask application to a saved classification model.",
    "description": "The challenge in this prototype was preserving the meaning of each number as it moved from an HTML input to the classifier. A row can have the correct length and still place two measurements in the wrong columns.",
    "role": "Model integration and web interface",
    "stack": [
      "Flask",
      "NumPy",
      "Python",
      "HTML"
    ],
    "details": [
      "The form collects pH, sulfate, trihalomethanes and turbidity. The sample table contains the same four inputs and a potability label.",
      "The application converts submitted values to numbers and builds a single input row for the saved model.",
      "The route returns the predicted class to the original page. The class is a software demonstration and cannot establish drinking-water safety."
    ],
    "outcome": "The project demonstrates the request and response path for a classifier. Training provenance and held-out accuracy have yet to be verified.",
    "learning": "A useful regression test would send exactly the same named fields in a different order. The prediction should stay the same. The current implementation depends on submission order.",
    "link": "",
    "linkLabel": ""
  },
  {
    slug: 'robotics-control',
    number: '06',
    category: 'ROBOTICS · ELECTRONICS',
    title: 'Robotics & embedded control',
    short: 'Hands-on prototyping across Arduino control, sensor integration, mechanical design and 3D-printed mechanisms.',
    description: 'A collection of practical robotics and electronics work, from an Arduino-driven expressive robot to control electronics for a complex experimental vacuum system.',
    role: 'Mechanical prototyping and embedded development',
    stack: ['Arduino', 'C/C++', '3D printing', 'CAD', 'Sensors', 'Electronics'],
    details: [
      'Designed and built a 3D-printed, Wall-E-inspired robot with a rotating head and speaker.',
      'Developed Arduino firmware for sensor acquisition, serial communication and actuator control in experimental hardware.',
      'Iterated mechanical parts and enclosures through CAD and additive manufacturing.',
      'Participated in a coral-bleaching research robotics competition, placing third.'
    ],
    outcome: 'The work spans physical prototypes, microcontroller firmware and competition-based engineering design.',
    learning: 'Repeated build-test-iterate cycles developed an appreciation for the interaction between mechanical constraints, electronics, firmware and user-facing behaviour.',
    linkLabel: 'GitHub profile',
    link: 'https://github.com/Cesarwee33'
  },
  {
    "slug": "radiation-analysis",
    "number": "07",
    "category": "SCIENTIFIC COMPUTING",
    "title": "Radiation dose analysis",
    "short": "A notebook study of how simulation outputs, reference tables and plots relate to one another.",
    "description": "A plotted value is only useful if I can trace it back to its inputs. This project examines the assumptions behind post-processing existing neutron transport results.",
    "role": "Data interpretation and visualisation",
    "stack": [
      "Python",
      "Jupyter",
      "CSV",
      "JSON"
    ],
    "details": [
      "I separated the original simulation exports from the reference table and the notebook that reads them.",
      "I used stored figures to review how a change of input affects the presentation of a result.",
      "I identified units, data provenance and normalisation as information that needs to travel with each plot."
    ],
    "outcome": "The project is an exploratory record of data analysis. The outputs have not been independently validated for exposure or safety decisions.",
    "learning": "For future comparisons I would attach the input identifier and units to each exported figure. A reader should be able to interpret it without reconstructing the notebook session.",
    "link": "",
    "linkLabel": ""
  },
  {
    "slug": "monte-carlo",
    "number": "08",
    "category": "PROBABILITY",
    "title": "Monte Carlo experiments",
    "short": "Three small studies use random sampling to explore a game show, the value of π and game strategy.",
    "description": "I started with Monty Hall because I could check the simulation against a result I knew analytically. The host knows the prize location and leaves exactly one other door closed. Switching wins whenever the initial choice was wrong.",
    "role": "Simulation and numerical checks",
    "stack": [
      "Python",
      "NumPy",
      "Matplotlib"
    ],
    "details": [
      "I varied the number of doors from two to nineteen and counted outcomes separately for staying and switching.",
      "A second notebook explores a geometric estimate of π.",
      "A tic-tac-toe experiment extends the idea to decisions that change the next state of a game."
    ],
    "outcome": "In a separate check of the game function, switching won 33,428 of 50,106 switches with three doors. With nineteen doors it won 47,328 of 49,928 switches.",
    "learning": "The denominator matters. Each trial randomly chose a strategy, so counting all games instead of just switches would understate the success rate.",
    "link": "",
    "linkLabel": ""
  },
  {
    "slug": "telemetry-framework",
    "number": "09",
    "category": "SYSTEMS SOFTWARE",
    "title": "Real-time telemetry framework",
    "short": "A C++ service sends host measurements to a Flutter client that creates a chart for each sensor.",
    "description": "I used CPU load and temperature to explore how to support new measurements without designing a new screen for each sensor.",
    "role": "Backend and dashboard development",
    "stack": [
      "C++20",
      "Flutter",
      "Crow",
      "WebSockets"
    ],
    "details": [
      "The manager collects the latest reading from each registered sensor.",
      "An HTTP endpoint exposes a snapshot. A WebSocket streams the same name, value and unit structure.",
      "The client groups readings by sensor name and stores up to 100 samples for each chart."
    ],
    "outcome": "The example uses host metrics to demonstrate a reusable display pattern. The separate flight telemetry system explores recording and simulated aircraft data.",
    "learning": "The plot uses arrival time. A delayed batch can look like a pause in measurement, so I would preserve acquisition time alongside receipt time.",
    "link": "",
    "linkLabel": ""
  },
  {
    "slug": "home-automation",
    "number": "10",
    "category": "CONNECTED DEVICES",
    "title": "Workshop monitoring",
    "short": "A Flutter dashboard combines environmental readings with printer progress while a C++ service records MQTT messages.",
    "description": "I wanted to check room conditions and an active print from one screen. Environmental readings arrive as events, while the printer responds to periodic requests.",
    "role": "Messaging, data logging and interface design",
    "stack": [
      "MQTT",
      "Flutter",
      "C++",
      "HTTP"
    ],
    "details": [
      "The overview displays temperature and humidity from an MQTT service.",
      "A separate widget interprets printer state and elapsed and total job time.",
      "The C++ logger records timestamp, topic and payload to CSV independently of the dashboard."
    ],
    "outcome": "The overview and printer widgets are implemented. The history screen is still a placeholder.",
    "learning": "An idle printer, an unavailable printer and a stale response can look identical to a user. I would show when the last valid update arrived.",
    "link": "",
    "linkLabel": ""
  },
  {
    "slug": "youdrink",
    "number": "11",
    "category": "MOBILE DEVELOPMENT",
    "title": "YouDrink",
    "short": "A Flutter client that takes a user from finding a venue to receiving a reservation decision.",
    "description": "I worked on the handoff between venue discovery and booking. Once someone has selected a venue, the app needs to preserve that choice through authentication and the reservation request.",
    "role": "Flutter client and service integration",
    "stack": [
      "Flutter",
      "Dart",
      "Provider"
    ],
    "details": [
      "I separated account creation, sign-in and verification into routes that connect to the home screen.",
      "The venue detail page leads into a reservation flow with separate confirmation and refusal screens.",
      "The profile and reservation list give returning users a place to review their account and requests."
    ],
    "outcome": "The current client and an earlier version preserve two stages of the project. A working development service is needed to verify the complete booking journey.",
    "learning": "I would test the ambiguous case where a user taps twice during a slow response. The interface should show a pending request and prevent duplicate submissions.",
    "link": "",
    "linkLabel": ""
  },
  {
    "slug": "task-manager",
    "number": "12",
    "category": "MOBILE DEVELOPMENT",
    "title": "Local task manager",
    "short": "A small Flutter app explores the difference between an empty list and a first launch.",
    "description": "I wanted the app to remember a deliberate choice to remove every task. A first-time user should see examples, but an existing user who deleted everything should see an empty list.",
    "role": "Interface and local persistence",
    "stack": [
      "Flutter",
      "Hive",
      "Dart"
    ],
    "details": [
      "The app opens its local storage box before rendering the first screen.",
      "Each task stores its text and completion state. The screen writes changes after an edit.",
      "The initialisation code checks whether a saved key exists before creating example tasks."
    ],
    "outcome": "The prototype supports adding, completing and deleting tasks with local persistence.",
    "learning": "The most revealing check is to delete the last item, close the app and reopen it. That one action exercises both storage and first-launch behaviour.",
    "link": "",
    "linkLabel": ""
  },
  {
    "slug": "scone-interface",
    "number": "13",
    "category": "RESEARCH SOFTWARE",
    "title": "SCONE desktop interface",
    "short": "An early Python interface study around an existing scientific application.",
    "description": "I explored how to separate desktop presentation from the underlying simulation package. The distinction is especially important when describing a contribution to an existing codebase.",
    "role": "Python interface development",
    "stack": [
      "Python",
      "SCONE",
      "Desktop UI"
    ],
    "details": [
      "I organised the entry point, interface class and application adapter into separate files.",
      "I kept the interface-specific source identifiable alongside the original package."
    ],
    "outcome": "The archive preserves a desktop prototype. The SCONE solver belongs to its upstream authors.",
    "learning": "An interface should make clear which settings it owns and which behaviour comes from the underlying application.",
    "linkLabel": "",
    "link": ""
  },
  {
    "slug": "rocket-visualisation",
    "number": "14",
    "category": "VISUALISATION",
    "title": "Rocket interface study",
    "short": "Desktop experiments with a 3D canvas, typography and data panels.",
    "description": "This early prototype explored how a three-dimensional view could sit alongside numerical information in a desktop window.",
    "role": "Interface prototyping",
    "stack": [
      "Python",
      "VTK",
      "CustomTkinter"
    ],
    "details": [
      "I isolated the rendering canvas in a small visualisation experiment.",
      "I explored colours, fonts and the layout of a data page separately from the renderer."
    ],
    "outcome": "The work covers the visual interface. It does not contain a validated flight model.",
    "learning": "Separating rendering from presentation made it possible to review the two parts independently.",
    "linkLabel": "",
    "link": ""
  },
  {
    "slug": "render-studies",
    "number": "15",
    "category": "DIGITAL DESIGN",
    "title": "3D rendering studies",
    "short": "A frame sequence preserves a candle-flame study from a fuel barrel scene.",
    "description": "For a moving light source, a single still gives an incomplete picture. A frame sequence makes it possible to compare the same part of a scene at successive moments.",
    "role": "Visualisation study",
    "stack": [
      "3D modelling",
      "Rendering"
    ],
    "details": [
      "The archive groups individual rendered frames by scene.",
      "Sequential numbering lets me compare adjacent frames and inspect changes in the lighting."
    ],
    "outcome": "The surviving material documents the rendered output. The original scene settings are outside this case study.",
    "learning": "I would keep an editable scene and a short preview alongside future frame exports so that another person can inspect the work easily.",
    "linkLabel": "",
    "link": ""
  },
  {
    "slug": "identity-verification",
    "number": "16",
    "category": "COURSEWORK",
    "title": "Identity and signature verification",
    "short": "A group coursework project modelling trust relationships in Python.",
    "description": "Our team explored why a signature check and a decision to trust an identity are separate steps. We used a simplified public key infrastructure as the setting for the exercise.",
    "role": "Group coursework",
    "stack": [
      "Python",
      "PKI"
    ],
    "details": [
      "We represented the relationships between certificates and a trust anchor.",
      "We separated the question of who signed a message from whether the signer belonged to a trusted chain."
    ],
    "outcome": "The result is an educational verifier with a deliberately limited scope. It is not a production identity service.",
    "learning": "The useful distinction is between a technically valid signature and the context in which the identity is trusted.",
    "linkLabel": "",
    "link": ""
  }
];

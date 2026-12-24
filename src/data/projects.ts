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
    slug: 'neutron-transport',
    number: '02',
    category: 'COMPUTATIONAL NUCLEAR ENGINEERING',
    title: 'Monte Carlo neutron transport',
    short: 'Computational work exploring neutron transport, reactor-physics methods and flux-to-dose post-processing.',
    description: 'A collection of computational nuclear-engineering work, including Monte Carlo neutron-transport studies, eigenvalue calculations and Python-based post-processing of neutron flux data.',
    role: 'Computational modelling and analysis',
    stack: ['Fortran', 'Python', 'Monte Carlo methods', 'CMake', 'Data visualisation'],
    details: [
      'Worked with a Fortran-based Monte Carlo neutron-transport codebase and its modular geometry, nuclear-data and collision-operator structure.',
      'Explored one- and two-dimensional neutron-transport calculations and eigenvalue studies in Python notebooks.',
      'Developed a flux-to-dose conversion workflow with tabulated input data and plotted outputs.',
      'Used computational tools to connect transport results with quantities relevant to radiation analysis.'
    ],
    outcome: 'The repositories contain Fortran source, CMake build configuration, test code and Python notebooks for transport and dose-conversion work.',
    learning: 'This work strengthened the connection between numerical methods, physical modelling, scientific programming and the interpretation of simulation output.',
    linkLabel: 'SCONE documentation',
    link: 'https://scone.readthedocs.io/'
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
    slug: 'flight-data',
    number: '04',
    category: 'AEROSPACE · SOFTWARE',
    title: 'Flight data acquisition & telemetry',
    short: 'A C++ data-acquisition architecture combining sensor threads, measurement queues, logging and live WebSocket broadcasting.',
    description: 'A software project exploring a modular flight-data acquisition pipeline. Sensor subsystems feed a shared measurement queue; a consumer handles recording commands, writes log data and broadcasts measurements to connected clients.',
    role: 'C++ architecture and integration',
    stack: ['C++', 'Threads', 'WebSockets', 'JSON', 'GPS', 'Barometer', 'Accelerometer'],
    details: [
      'Separated sensor acquisition into dedicated threads for GPS, barometric and inertial measurements.',
      'Used a measurement queue to decouple data collection from downstream processing.',
      'Implemented start/stop recording commands and explicit recording states.',
      'Broadcast measurement updates to clients through a WebSocket endpoint.'
    ],
    outcome: 'The repository contains a C++ application structure, sensor modules, recorder components and a companion Flutter dashboard project.',
    learning: 'The architecture illustrates practical concerns in concurrent systems: ownership, queueing, state transitions, logging and streaming data to a user interface.',
    linkLabel: 'Code repository (private)',
    link: ''
  },
  {
    slug: 'water-quality',
    number: '05',
    category: 'MACHINE LEARNING',
    title: 'Water potability prediction',
    short: 'A machine-learning classification project paired with a Flask web interface for submitting water-quality measurements.',
    description: 'Built a data-driven water-potability prediction workflow using a tabular dataset and a web interface that accepts measurements and returns a model prediction.',
    role: 'Model integration and web application',
    stack: ['Python', 'NumPy', 'scikit-learn', 'Flask', 'Pandas'],
    details: [
      'Prepared numerical water-quality features for model inference.',
      'Integrated a trained model into a Flask application.',
      'Created a form-based interface for submitting measurements and viewing a prediction.',
      'Connected the web route to the model’s prediction pipeline.'
    ],
    outcome: 'A working prototype web application demonstrating how a trained classifier can be exposed through a simple user-facing interface.',
    learning: 'The project provided experience in moving from a notebook-style modelling workflow towards a small end-to-end application.',
    linkLabel: 'Code repository (private)',
    link: ''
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
  }
];
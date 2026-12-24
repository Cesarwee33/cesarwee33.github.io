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
    title: 'Stratux EU — custom hardware & traffic analysis',
    short: 'A customised European Stratux receiver with a bespoke enclosure, SkyDemon connectivity fix, GDL 90 processing and independent traffic-conflict analysis.',
    description: 'Integrated and configured an open-source Stratux EU aviation traffic receiver around a Raspberry Pi, European-band radio hardware and GPS. My contribution focused on the physical implementation, custom enclosure, cockpit integration and additional software around the receiver — including a local keep-alive service and Python traffic-analysis tools.',
    role: 'Hardware integration, enclosure design and supplementary software',
    stack: ['Raspberry Pi 4', 'Python', '1090 MHz ADS-B', '868 MHz OGN/FLARM', 'u-blox NEO-M8', 'GDL 90', 'UDP', 'systemd', 'KML/CSV/JSONL'],
    details: [
      'Selected, sourced, assembled and configured the Raspberry Pi, 1090 MHz ADS-B and 868 MHz OGN/FLARM reception hardware, together with a u-blox NEO-M8 GPS receiver and antenna.',
      'Designed and fabricated a custom enclosure to package the electronics into a practical portable unit.',
      'Integrated the receiver with SkyDemon over the local Wi-Fi network and worked with its GDL 90 data interface.',
      'Diagnosed a connectivity issue in which the receiver treated the tablet application as idle, interrupting the expected stream of data.',
      'Wrote an additional local keep-alive service that generates heartbeat traffic locally to keep the application session active and prompt continued GDL 90 output to SkyDemon.',
      'Developed supplementary Python tooling to inspect and forward GDL 90 UDP traffic, independently of the upstream Stratux receiver implementation.',
      'Implemented traffic-conflict analysis using geographic distance (Haversine), relative motion and Closest Point of Approach (CPA) calculations.',
      'Added traffic-alert logic based on relative bearing, range, altitude separation and predicted CPA.',
      'Built flight-data logging utilities to export ownship GPS tracks and related data in CSV, JSONL and KML formats, with Linux systemd integration for automatic service startup.'
    ],
    technicalSections: [
      {
        title: 'GDL 90 connectivity & keep-alive',
        intro: 'A practical interoperability fix for the connection between Stratux and SkyDemon.',
        bullets: [
          'Investigated why the tablet was being treated as a sleeping or inactive client.',
          'Added a small service that sends heartbeat packets to the local endpoint, stimulating the receiver software to maintain its client activity and continue transmitting GDL 90 data.',
          'Kept this change separate from the core Stratux project rather than presenting it as an original implementation of the receiver software.'
        ]
      },
      {
        title: 'Traffic-conflict analysis',
        intro: 'Supplementary Python processing of traffic data to estimate relative aircraft motion.',
        bullets: [
          'Extracted and processed traffic information from GDL 90 messages.',
          'Used Haversine distance calculations to estimate separation between geographic positions.',
          'Combined relative position and velocity to estimate Closest Point of Approach (CPA).',
          'Generated advisory traffic alerts using relative bearing, range, altitude difference and predicted CPA.'
        ]
      },
      {
        title: 'Flight-data logging',
        intro: 'Supporting tools for recording and reviewing ownship position data.',
        bullets: [
          'Logged GPS information to CSV and JSONL formats.',
          'Exported track data as KML for review in mapping applications.',
          'Used systemd services to automate execution on the Raspberry Pi.'
        ]
      }
    ],
    attribution: 'The receiver is based on the open-source Stratux project and its community-developed European configuration. I did not write the core Stratux receiver software. My work was the hardware selection and assembly, custom enclosure, configuration and integration, plus the supplementary keep-alive, GDL 90 processing, traffic-analysis and logging tools described here.',
    outcome: 'A working, custom-packaged European traffic receiver integrated with SkyDemon, complemented by independent software for connection maintenance, traffic-conflict estimation and flight-data logging.',
    learning: 'This project developed practical skills in RF hardware integration, embedded Linux, UDP networking, binary aviation data protocols, geographic calculations and real-world system debugging. It also reinforced the importance of clearly separating upstream open-source functionality from original integration work and additions.',
    linkLabel: 'StratuxCode repository',
    link: 'https://github.com/Cesarwee33/StratuxCode'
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
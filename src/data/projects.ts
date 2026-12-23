export const projects = [
  {
    slug: 'nuclear-systems',
    number: '01',
    category: 'NUCLEAR ENGINEERING',
    title: 'Experimental vacuum & plasma system',
    short: 'A multidisciplinary EPQ project combining vacuum engineering, instrumentation, embedded control and a custom Python interface.',
    description: 'Designed and assembled an experimental fusor platform around a custom stainless-steel vacuum chamber. The project brought together mechanical design, vacuum instrumentation, high-voltage system integration and software control.',
    role: 'Independent project — design, integration and software',
    stack: ['Python', 'Raspberry Pi 4B', 'Arduino', 'Vacuum instrumentation', 'CAD'],
    details: [
      'Designed a custom stainless-steel chamber with support from the Cambridge workshop.',
      'Built a distributed control architecture using a Raspberry Pi 4B and two Arduino microcontrollers.',
      'Developed a Python graphical interface for monitoring and controlling system functions.',
      'Integrated pressure measurement and supporting electronics into the experimental setup.'
    ],
    outcome: 'Successfully generated plasma. Neutron production was not achieved; this is an important distinction in the project’s experimental outcome.',
    learning: 'The project developed practical experience in system integration, instrumentation, electrical noise, safety-conscious prototyping and the gap between a successful subsystem demonstration and a validated experimental result.',
    linkLabel: 'Project repository (private)',
    link: ''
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
    title: 'Stratux EU — aviation traffic receiver',
    short: 'A Raspberry Pi-based traffic-awareness system integrating European 1090 MHz and 868 MHz reception, GPS and cockpit display software.',
    description: 'Built and configured a European aviation traffic receiver intended to provide situational-awareness data to a tablet running SkyDemon. The project combines radio-frequency hardware, Linux, GPS, data parsing and cockpit integration.',
    role: 'Hardware integration and software development',
    stack: ['Raspberry Pi 4', 'Python', '1090 MHz ADS-B', '868 MHz OGN/FLARM', 'u-blox NEO-M8', 'GDL 90'],
    details: [
      'Integrated 1090 MHz ADS-B reception and an 868 MHz receiver path for European traffic ecosystems.',
      'Added a u-blox NEO-M8 GPS receiver and external antenna for position and time data.',
      'Worked with GDL 90 traffic messages and Python utilities for traffic processing.',
      'Configured the system for use with SkyDemon over its local Wi-Fi network.'
    ],
    outcome: 'A working receiver build used as a personal aviation electronics project.',
    learning: 'The project provided hands-on experience with RF integration, serial and network interfaces, embedded Linux, data protocols and the practical constraints of airborne equipment.',
    linkLabel: 'Code repository (private)',
    link: ''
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
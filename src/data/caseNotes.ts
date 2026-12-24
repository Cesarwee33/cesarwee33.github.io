export const caseNotes: Record<string, string[][]> = {
  "neutron-transport": [
    [
      "Reading the two plots together",
      "In my first one-dimensional notebook, I divide the model into intervals and record a tally for each one. Every run produces a slightly different profile. I wanted to see where the profile was consistent across runs and where a change might simply reflect the randomness of the sample.",
      "The notebook ends with two plots. The first shows the mean tally in each interval, with error bars representing the spread across runs. The second divides that spread by the mean. This gives me a way to compare variability in parts of the model with very different tally sizes."
    ],
    [
      "What an error bar means here",
      "Suppose two intervals both have a standard deviation of five counts. If one averages 100 counts and the other averages ten, their relative spreads are 5% and 50%. That difference is easy to miss when the two error bars have the same height. Near zero, the ratio itself becomes unstable, so I would flag those intervals separately.",
      "This example also explains why I distinguish the spread of individual runs from uncertainty in the estimated mean. The notebook plots the former. It would be misleading to label those bars as confidence intervals."
    ],
    [
      "Moving into two dimensions",
      "A contour plot helped me see the shape of the distribution across a plane. A slice through the same domain answered a narrower question about how the tally changed along one line. For a comparison between cases, I would keep the colour scale and slice position fixed so that a plotting choice could not masquerade as a physical difference."
    ]
  ],
  "flight-data": [
    [
      "What the simulator actually simulates",
      "The flight generator gives the rest of the system a changing input. It updates vertical speed from acceleration, then uses the updated speed to advance altitude. At the same time, a timer assigns labels for ground, take-off, flight and landing.",
      "Those two operations are independent. In the current prototype the label changes to landing after 20 seconds, but that change alone does not make the altitude decrease. I can exercise the dashboard and recorder with this signal. Evaluating a landing manoeuvre would require a different model."
    ],
    [
      "Three ways to measure time",
      "The simulator advances in time steps, the CSV logger counts milliseconds from the first recorded sample, and the dashboard holds a fixed number of readings. These choices suit different tasks. The simulator needs a time step to update its state, the file needs a common origin, and the screen needs a bound on memory use.",
      "For example, 300 samples would cover roughly 30 seconds at 10 Hz or 60 seconds at 5 Hz. The chart can therefore appear to stretch even when the underlying motion is unchanged. For a replay feature I would align the traces by recorded timestamps."
    ]
  ],
  "water-quality": [
    [
      "From a labelled form to four anonymous numbers",
      "In the browser, each input has a meaning and a unit. The form asks for pH, sulfate, trihalomethanes and turbidity. The sulfate field uses milligrams per litre, while the trihalomethanes field uses micrograms per litre. Once the values become an array, those labels and units are gone.",
      "The Flask handler currently walks through the submitted values, converts them to floating-point numbers and passes a single row to the model. This makes the visual order of the form part of the model interface. Moving one field during a redesign could change the meaning of the prediction without causing a software error."
    ],
    [
      "A test that isolates the interface",
      "I would send the same four named measurements twice, changing only the order of the fields. I would inspect the row delivered to the model before comparing the predicted classes. Two different rows might receive the same class by chance, so a matching answer alone would miss the bug.",
      "The next change would be to build the row from a fixed list of field names, validate the values and return an error beside the relevant field. That would give the user a way to correct a measurement without re-entering the other three."
    ],
    [
      "What the answer can support",
      "The current result is a binary label. It contains no estimate of confidence and gives no indication of how well the training data represents a particular sample. I would need a documented evaluation dataset and a breakdown of misclassifications before reporting a performance figure."
    ]
  ],
  "robotics-control": [
    [
      "Giving a simple mechanism expression",
      "One of my early builds was a 3D-printed robot with a rotating head and a speaker. What interested me was how much character a single moving part could convey. A pause before a head turn and a sound after it can make the same mechanical movement read very differently.",
      "The design brought the printed shell and the moving mechanism into the same problem. A head can look right in a static CAD view while leaving little room for wiring as it turns. That is why I consider the full range of motion when reviewing a printed assembly."
    ],
    [
      "A round trip between two computers",
      "In a separate robotic-arm exercise, I worked on the communication between a Raspberry Pi and a Windows computer. Each joint message contained a message type, a joint identifier and a numerical value. I serialised those fields into bytes, sent the message over TCP and decoded the reply.",
      "The useful milestone was a successful round trip. TCP delivers a stream of bytes, so one read need not return the entire message. The sender and receiver have to keep track of how many bytes remain. Getting the original joint identifier and value back gave me a way to check both ends before introducing a physical actuator."
    ],
    [
      "Individual builds and team work",
      "I also took part in a robotics competition centred on coral-bleaching research. Our team placed third. I keep that result separate from the individual prototypes because the competition outcome belonged to the team."
    ]
  ],
  "radiation-analysis": [
    [
      "Tracing a figure back to its inputs",
      "The analysis starts with two kinds of file. A CSV contains tabulated reference data, while the JSON files contain outputs from earlier simulations. They answer different questions. One describes a relationship between quantities, and the other records what a particular simulation produced.",
      "When reviewing a figure, I want to be able to identify the exact export it came from. Several files can share the same structure even though they describe different runs. A filename hidden in a notebook cell is easy to lose when a chart is copied into a report."
    ],
    [
      "Comparing the reference values and the fitted curve",
      "I plotted the tabulated values and the fitted relationship together on logarithmic axes. That view makes it possible to inspect several orders of magnitude in one figure. It also makes a visual comparison deceptive at times, because a small gap can represent a meaningful proportional difference.",
      "The next figure I would add is a separate plot of the differences at the original tabulated points. This would let a reader inspect where the fit departs from the source data without trying to distinguish two nearly overlapping lines."
    ],
    [
      "What I would include with a published result",
      "I would keep the source table, input identifier, units and normalisation convention together with the figure. I would also distinguish agreement with a reference curve from agreement with an independent measurement. The work presented here covers the former comparison only."
    ]
  ],
  "monte-carlo": [
    [
      "Why two doors make a useful check",
      "With two doors, the host has nothing to open. Staying and switching should each win half the time. This is the first case I would inspect if the simulation appeared to give one strategy a large advantage at every door count.",
      "With nineteen doors, the host opens seventeen losing doors. The first choice still had only a one-in-nineteen chance of being right. Because the host deliberately protects the prize, switching wins in the other eighteen cases. The host’s knowledge is the assumption that makes this result possible."
    ],
    [
      "How I counted the games",
      "The comparison below uses the notebook’s single-game function. The random generator was seeded once with 33, then the four door counts were evaluated in ascending order. Each set contained 100,000 games, with the player randomly choosing whether to stay or switch.",
      "The game function uses the known prize location to resolve a switch. A more independent check would choose the remaining closed door from the visible board, then reveal the prize. That would test the host’s behaviour separately from the scoring rule."
    ],
    [
      "Two other ways to use random sampling",
      "In the geometric exercise, the fraction of points that fall inside a circle gives an estimate of π. Repeating the estimate makes the variation between small samples visible. In tic-tac-toe, the unit of observation becomes an entire game, ending in a win for X, a win for O or a draw.",
      "Those game totals describe the players’ move-selection rules. They do not tell me how often a perfect player would win. The distinction matters whenever I use a simulation to answer a question about a different strategy."
    ]
  ],
  "home-automation": [
    [
      "Two devices with different ideas of time",
      "A temperature reading arrives when the MQTT publisher sends it. The printer widget works the other way round. It asks for an update every two seconds and gives a request up to four seconds to complete. These two sources can look equally current on the same screen even when their readings are different ages.",
      "A short polling interval also cannot force the printer to produce new data. If several requests return the same value, the interface needs a way to distinguish a steady reading from a stale one. I would show the last successful update beside each source."
    ],
    [
      "What happens when the printer replies",
      "The Flutter widget checks the HTTP response and the structure of the JSON before updating the display. It expects elapsed and total time to be finite, non-negative numbers. A missing duration or an unexpected response takes the error path instead of becoming a progress percentage.",
      "This is important when a job has just started. A total duration of zero can be a valid numerical value while still being an unusable denominator. For that state, an indeterminate indicator would communicate more than a precise-looking percentage."
    ],
    [
      "Recording while the dashboard is closed",
      "A separate C++ process subscribes to MQTT and records a timestamp, topic and payload in CSV format. It escapes the payload so a comma inside a message does not create an extra column. The logger uses a 10,000-record threshold. How much time that covers depends on how frequently the devices publish."
    ]
  ],
  "youdrink": [
    [
      "Keeping the booking recognisable",
      "The most important screen in the flow is the last one before submission. The user has already selected a venue, a date and a party size. I put those details together on the confirmation page so the user can catch a wrong selection before sending the request.",
      "The screen receives a reservation object. The visible summary uses the venue name, guest count and date. The backend call also carries the venue identifier and address. Keeping these values together helps distinguish venues with similar names."
    ],
    [
      "What happens after confirmation",
      "The app waits for the backend response before choosing the next screen. In this version, a response code of 200 leads to confirmation. Other returned codes lead to the failure screen. The result replaces the confirmation route, which keeps the submitted form out of the immediate back-navigation path.",
      "This leaves a design question. A venue declining a request and a service failing to confirm it can look identical to the person making the booking. In the first case the user might choose a different date. In the second, they need to know whether a reservation already exists before trying again."
    ],
    [
      "The slow-response case",
      "I would test the flow with a deliberately delayed response and two quick taps. The first tap should put the button into a pending state. A second tap should leave the same request in progress, and the reservation list should contain at most one new entry. That check spans both the interaction and the resulting account data."
    ]
  ]
};

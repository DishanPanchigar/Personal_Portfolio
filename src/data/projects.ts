export type ProjectFigure = { id: string; caption: string; kind: FigureKind };

export type FigureKind =
  | "pipeline"
  | "waveform"
  | "floorplan"
  | "routing"
  | "timing"
  | "block"
  | "hardware"
  | "network";

export type Project = {
  slug: string;
  index: string;
  title: string;
  short: string;
  category: string;
  tagline: string;
  summary: string;
  accent: "copper" | "steel" | "sage";
  meta: { label: string; value: string }[];
  problem: string;
  architecture: string;
  architectureFlow?: string[];
  implementation: string;
  concepts: string[];
  tools: string[];
  verification: string;
  results: string[];
  significance: string;
  stages?: { name: string; detail: string }[];
  modes?: { name: string; detail: string }[];
  figures: ProjectFigure[];
  github?: string;
};

export const projects: Project[] = [
  {
    slug: "krearv64i",
    index: "01",
    title: "KreaRV64I — 64-bit RISC-V Processor Core",
    short: "KreaRV64I",
    category: "Processor Architecture | RTL Design | ASIC Design",
    tagline: "A synthesizable RV64I core taken from architecture to GDSII.",
    summary:
      "Designed and implemented a synthesizable RV64I processor in Verilog using a 5-stage pipeline with forwarding, hazard detection, branch and jump handling, and a 64-bit datapath.",
    accent: "copper",
    meta: [
      { label: "ISA", value: "RV64I" },
      { label: "Datapath", value: "64-bit" },
      { label: "Pipeline", value: "5-stage" },
      { label: "PDK", value: "SKY130HD" },
    ],
    problem:
      "Most academic processor work stops at a waveform. The motivation here was to close the loop: build an instruction-accurate RV64I core in RTL, then carry that same RTL through an open-source ASIC flow so that every architectural decision could be evaluated against synthesis results, timing closure and physical implementation — not only simulation.",
    architecture:
      "A classic five-stage in-order pipeline over a 64-bit datapath. Instruction Fetch drives a PC unit with branch redirection; Decode reads the 32x64-bit register file and generates control; Execute hosts the 64-bit ALU and branch resolution; Memory handles load/store alignment; Write Back retires results. A forwarding unit resolves EX/MEM and MEM/WB dependencies, while a hazard detection unit stalls the front end for load-use cases and flushes on taken branches and jumps.",
    architectureFlow: [
      "Instruction Fetch",
      "Instruction Decode",
      "Execute",
      "Memory",
      "Write Back",
    ],
    implementation:
      "The core is written in synthesizable Verilog with a strict separation between datapath and control. Pipeline registers are explicit modules, control signals are decoded once and propagated with the instruction, and all memory interfaces are kept behind simple synchronous ports so the design can be retargeted between simulation memories and hardened macros.",
    concepts: [
      "64-bit datapath",
      "RV64I instruction set",
      "5-stage pipeline",
      "Forwarding unit",
      "Hazard detection",
      "Branch / jump handling",
      "32x64 register file",
      "64-bit ALU",
      "Control logic",
      "Memory interface",
    ],
    tools: [
      "Verilog HDL",
      "Icarus Verilog",
      "GTKWave",
      "Yosys",
      "OpenROAD",
      "Magic VLSI",
      "KLayout",
      "SKY130HD",
    ],
    verification:
      "Directed instruction-level tests exercise each RV64I opcode class, followed by targeted sequences for the hard cases: back-to-back dependent ALU ops, load-use hazards, taken and not-taken branches, and jump-and-link register targets. Waveforms were inspected in GTKWave against expected architectural state, and the post-synthesis netlist was re-simulated to confirm functional equivalence before physical implementation.",
    results: [
      "Functionally verified RV64I core across arithmetic, logical, shift, load/store, branch and jump classes",
      "Pipeline hazards resolved through forwarding with stalls limited to genuine load-use cases",
      "Synthesized to a gate-level netlist and hardened through the SKY130HD open-source flow",
      "Complete physical implementation: floorplan, placement, CTS, routing, timing analysis, GDSII",
    ],
    significance:
      "This project is the backbone of the portfolio: it demonstrates the full digital-hardware journey in one artifact — architecture, RTL, verification, synthesis, timing and physical implementation — rather than treating each as an isolated exercise.",
    stages: [
      { name: "Verilog RTL", detail: "Modular datapath and control described in synthesizable Verilog." },
      { name: "Simulation", detail: "Icarus Verilog testbenches, waveform inspection in GTKWave." },
      { name: "Synthesis", detail: "Yosys maps RTL to SKY130HD standard cells and reports area and cell counts." },
      { name: "Floorplanning", detail: "Core/die area, aspect ratio, IO ring and power grid definition." },
      { name: "Placement", detail: "Global and detailed placement of standard cells with congestion review." },
      { name: "CTS", detail: "Clock-tree synthesis balancing skew and insertion delay across the pipeline." },
      { name: "Routing", detail: "Global and detailed routing across SKY130HD metal layers." },
      { name: "Timing Analysis", detail: "Static timing analysis on setup and hold across corners." },
      { name: "GDSII", detail: "Streamed-out layout viewed in Magic and KLayout." },
    ],
    figures: [
      { id: "01", caption: "RV64I five-stage pipeline architecture", kind: "pipeline" },
      { id: "02", caption: "Datapath and control block diagram", kind: "block" },
      { id: "03", caption: "Post-synthesis functional simulation waveforms", kind: "waveform" },
      { id: "04", caption: "SKY130HD floorplan with power grid", kind: "floorplan" },
      { id: "05", caption: "Detailed routing after CTS", kind: "routing" },
      { id: "06", caption: "Static timing analysis — setup slack distribution", kind: "timing" },
    ],
    github: "https://github.com/DishanPanchigar/Project_KreaRV64I",
  },
  {
    slug: "robotic-arm",
    index: "02",
    title: "Adaptive Multi-Mode Control System for a Robotic Arm",
    short: "Robotic Arm",
    category: "Embedded Systems | IoT | Robotics | Hardware Control",
    tagline: "A gesture-driven, network-controlled 4-DOF arm with four operating modes.",
    summary:
      "Developed a Wi-Fi/TCP-based control system for a 4-DOF robotic arm using an ESP32 controller glove and Arduino UNO R4 Wi-Fi.",
    accent: "steel",
    meta: [
      { label: "DOF", value: "4" },
      { label: "Link", value: "Wi-Fi / TCP" },
      { label: "Modes", value: "4" },
      { label: "MCUs", value: "ESP32 + UNO R4" },
    ],
    problem:
      "Manual robotic-arm controllers are either intuitive but inflexible, or programmable but unnatural to operate. The goal was a single control system that could be driven by natural hand motion, record and replay sequences, and still surrender instantly to direct manual override when a human needs precise control.",
    architecture:
      "A wearable ESP32 glove samples an MPU6050 IMU and joystick inputs, packages control state, and streams it over a Wi-Fi TCP socket to an Arduino UNO R4 Wi-Fi acting as the arm-side server. The receiver arbitrates between operating modes, converts control state to joint angles, and drives servos through a PCA9685 PWM driver. An OLED display on the glove reports live mode and link status.",
    architectureFlow: [
      "ESP32 Controller Glove",
      "Wi-Fi / TCP",
      "Arduino UNO R4 Wi-Fi",
      "PCA9685 Servo Control",
      "4-DOF Robotic Arm",
    ],
    implementation:
      "Firmware on both ends is written in C++ with non-blocking loops so sensing, networking and actuation never stall each other. IMU output is filtered and mapped to joint ranges with clamping and rate limiting to protect the servos. Recorded states are stored as arrays of joint positions and replayed with interpolation for smooth travel. A priority arbiter guarantees the joystick path always wins.",
    concepts: [
      "IMU gesture mapping",
      "TCP socket streaming",
      "Servo rate limiting",
      "State recording / replay",
      "Mode arbitration",
      "Real-time control loop",
    ],
    tools: [
      "ESP32",
      "Arduino UNO R4 Wi-Fi",
      "MPU6050",
      "PCA9685",
      "Servo motors",
      "Joysticks",
      "OLED display",
      "C / C++",
    ],
    verification:
      "Each subsystem was bench-tested independently — IMU orientation stability, TCP throughput and reconnection behaviour, and servo travel limits — before integration. End-to-end latency was observed by toggling a known gesture and timing actuation, and override priority was validated by forcing joystick input during active loop playback.",
    results: [
      "Responsive gesture control of a 4-DOF arm over a wireless TCP link",
      "Repeatable recorded sequences with single-shot and looped execution",
      "Deterministic joystick override that preempts every other mode",
      "Stable operation with live status feedback on the glove OLED",
    ],
    significance:
      "Evidence of working across the full hardware–software boundary: sensing, filtering, wireless protocols, arbitration logic and physical actuation integrated into a system that behaves predictably in the real world.",
    modes: [
      {
        name: "Hand-Controlled Mode",
        detail: "MPU6050-based hand movements are translated into robotic-arm motion.",
      },
      {
        name: "Programmed Single-Execution Mode",
        detail: "Arm states are recorded and executed sequentially once.",
      },
      {
        name: "Programmed Loop-Execution Mode",
        detail: "Stored arm states are repeatedly executed.",
      },
      {
        name: "Joystick Override Mode",
        detail:
          "Real-time joystick movement takes priority over the other modes for manual control.",
      },
    ],
    figures: [
      { id: "01", caption: "End-to-end control architecture, glove to actuator", kind: "network" },
      { id: "02", caption: "ESP32 controller glove with MPU6050 and OLED", kind: "hardware" },
      { id: "03", caption: "4-DOF arm and PCA9685 servo distribution", kind: "hardware" },
      { id: "04", caption: "Mode arbitration and override priority", kind: "block" },
    ],
    github: "https://github.com/DishanPanchigar/Adaptive-Multi-Mode-Control-System-for-a-Robotic-Arm",
  },
  {
    slug: "rtl-to-gdsii",
    index: "03",
    title: "RTL-to-GDSII ASIC Design Flow",
    short: "RTL-to-GDSII",
    category: "ASIC Implementation | Physical Design | Open-Source EDA",
    tagline: "The complete open-source implementation flow, stage by stage.",
    summary:
      "A full open-source ASIC implementation flow taking synthesizable RTL through logic synthesis, floorplanning, placement, clock-tree synthesis, routing, timing analysis and physical verification to a streamed-out GDSII.",
    accent: "sage",
    meta: [
      { label: "Flow", value: "RTL → GDSII" },
      { label: "Stack", value: "Open-source EDA" },
      { label: "PDK", value: "SKY130" },
      { label: "Signoff", value: "STA + DRC" },
    ],
    problem:
      "Understanding physical design requires running it. This work builds a repeatable open-source flow so that any RTL block can be hardened end to end, with visibility into what each stage changes about area, timing and routability.",
    architecture:
      "The flow is organised as discrete, inspectable stages. Each stage consumes the previous stage's database and emits reports that feed decisions downstream — utilisation and aspect ratio at floorplan, congestion at placement, skew and insertion delay at CTS, and slack at every timing checkpoint.",
    architectureFlow: [
      "RTL",
      "Logic Synthesis",
      "Netlist",
      "Floorplan",
      "Placement",
      "CTS",
      "Routing",
      "STA",
      "Physical Verification",
      "GDSII",
    ],
    implementation:
      "Yosys performs elaboration and technology mapping. OpenROAD drives floorplanning, placement, clock-tree synthesis, routing and static timing analysis. Magic VLSI and KLayout are used for layout inspection and physical verification, while Icarus Verilog and GTKWave cover RTL and gate-level simulation on either side of synthesis.",
    concepts: [
      "Technology mapping",
      "Utilisation & aspect ratio",
      "Power grid planning",
      "Congestion analysis",
      "Clock skew & insertion delay",
      "Setup / hold slack",
      "DRC & LVS inspection",
      "Stream-out",
    ],
    tools: ["Yosys", "OpenROAD", "Magic VLSI", "KLayout", "Icarus Verilog", "GTKWave"],
    verification:
      "Functional equivalence is checked by re-simulating the post-synthesis netlist against the RTL testbench. Timing is signed off with static timing analysis on setup and hold, and layout is inspected for design-rule cleanliness before stream-out.",
    results: [
      "Repeatable scripted flow from RTL source to GDSII",
      "Stage-by-stage reports for area, congestion, skew and slack",
      "Layout inspected in Magic and KLayout prior to stream-out",
      "Flow reused to harden the KreaRV64I processor core",
    ],
    significance:
      "Physical design is where architecture meets reality. Owning this flow means RTL decisions can be judged by their implementation cost, not only by simulation correctness.",
    stages: [
      { name: "RTL", detail: "Synthesizable Verilog source with a clean clock and reset strategy." },
      { name: "Logic Synthesis", detail: "Yosys elaborates and maps the design to SKY130 standard cells." },
      { name: "Netlist", detail: "Gate-level netlist re-simulated for functional equivalence." },
      { name: "Floorplan", detail: "Die and core area, utilisation, IO placement and power grid." },
      { name: "Placement", detail: "Global then detailed placement, reviewed for congestion hotspots." },
      { name: "CTS", detail: "Clock tree built and balanced for skew and insertion delay." },
      { name: "Routing", detail: "Global and detailed routing across available metal layers." },
      { name: "STA", detail: "Setup and hold slack analysed at each signoff checkpoint." },
      { name: "Physical Verification", detail: "Layout checked for design-rule cleanliness in Magic and KLayout." },
      { name: "GDSII", detail: "Final layout streamed out as manufacturable geometry." },
    ],
    figures: [
      { id: "01", caption: "Synthesis report — mapped cell area breakdown", kind: "block" },
      { id: "02", caption: "Floorplan with power distribution network", kind: "floorplan" },
      { id: "03", caption: "Post-route layout in KLayout", kind: "routing" },
      { id: "04", caption: "Static timing analysis summary", kind: "timing" },
    ],
    github: "https://github.com/DishanPanchigar",
  },
  {
    slug: "embedded-iot",
    index: "04",
    title: "Embedded Systems & IoT Prototyping",
    short: "Embedded & IoT",
    category: "Embedded Systems | IoT | Hardware Integration",
    tagline: "Sensors, controllers, wireless links and actuators, built into working hardware.",
    summary:
      "An ongoing body of embedded and IoT work spanning Arduino and ESP32 platforms, sensor and actuator integration, wireless communication and hardware interfacing.",
    accent: "copper",
    meta: [
      { label: "Platforms", value: "Arduino / ESP32" },
      { label: "Links", value: "Wi-Fi / TCP / I2C" },
      { label: "Domain", value: "Real-time control" },
      { label: "Extends to", value: "PCB design" },
    ],
    problem:
      "Digital logic only becomes useful when it drives something physical. This work exists to keep the practical side sharp — reading real sensors, moving real actuators, and dealing with the imperfections of physical hardware.",
    architecture:
      "A common pattern recurs across these builds: a sensing front end, a microcontroller running a non-blocking control loop, a communication layer for telemetry or remote command, and an actuation stage with protection limits. PCB design extends the same systems onto dedicated hardware.",
    architectureFlow: ["Sensors", "Embedded Controller", "Communication", "Actuators", "Physical System"],
    implementation:
      "Firmware is written in C/C++ with attention to loop timing, peripheral configuration and safe defaults on fault or link loss. Interfaces used include I2C, SPI, UART, PWM and Wi-Fi/TCP sockets, with KiCad used to move breadboard prototypes toward proper hardware.",
    concepts: [
      "Non-blocking control loops",
      "Sensor fusion & filtering",
      "PWM actuation",
      "I2C / SPI / UART interfacing",
      "Wireless telemetry",
      "Fail-safe behaviour",
    ],
    tools: ["Arduino", "ESP32", "KiCad", "C / C++", "Sensors", "Servo drivers", "Wi-Fi / TCP"],
    verification:
      "Subsystems are bench-tested individually with instrumented serial output before integration, and link-loss and out-of-range conditions are deliberately induced to confirm safe fallback behaviour.",
    results: [
      "Multiple working embedded prototypes across sensing, communication and actuation",
      "Reliable wireless control links between microcontrollers",
      "Prototype-to-PCB progression using KiCad",
    ],
    significance:
      "Demonstrates the ability to move beyond simulation and digital logic into physical hardware implementation — the other half of the hardware story alongside VLSI.",
    figures: [
      { id: "01", caption: "Sensing to actuation signal chain", kind: "network" },
      { id: "02", caption: "ESP32 prototype with peripheral interfacing", kind: "hardware" },
      { id: "03", caption: "PCB routing in KiCad", kind: "routing" },
    ],
    github: "https://github.com/DishanPanchigar",
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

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
    slug: "fhhs-rf-network",
    index: "03",
    title: "FHHS — Frequency-Hopping Store-and-Forward RF Mesh",
    short: "FHHS RF Network",
    category: "Embedded Systems | Wireless Protocol Design | RF Communication",
    tagline: "A 3-node ESP32 mesh with custom frequency hopping and flash-persisted relaying.",
    summary:
      "Built a 3-node (source–relay–destination) ESP32 / nRF24L01 wireless mesh from a bit-banged SPI driver with no external radio library, implementing a custom 8-channel frequency-hopping synchronization protocol with encrypted, CRC-checked packets.",
    accent: "sage",
    meta: [
      { label: "Nodes", value: "3 (Src–Relay–Dest)" },
      { label: "Hop Channels", value: "8" },
      { label: "Epoch", value: "600 ms" },
      { label: "Radios", value: "ESP32 + nRF24L01" },
    ],
    problem:
      "Built at Parallax 2026, the goal was a wireless link resilient to interference and node dropout without relying on any vendor radio stack: a mesh that could hop channels on a shared schedule, recover a relay node from a power cycle without losing queued data, and keep every hop encrypted and integrity-checked — all driven by a hand-rolled SPI interface to the radio.",
    architecture:
      "All nodes boot on a fixed rendezvous channel. The source broadcasts SYNC packets until both the relay and destination reply READY, then transmits a START packet carrying a future epoch number so every node begins hopping in lock-step without a shared clock. Time is divided into 600 ms epochs mapped to one of 8 channels via a fixed hop table, with each epoch split into two 250 ms slots — one for the source-to-relay hand-off, one for relay-to-destination — separated by guard bands that absorb radio settling and timing drift.",
    architectureFlow: [
      "Node A — Source",
      "FHSS Link (Slot A→B)",
      "Node B — Relay + Flash Queue",
      "FHSS Link (Slot B→C)",
      "Node C — Destination",
    ],
    implementation:
      "The nRF24L01 is driven directly over bit-banged SPI — manual clock/MOSI/MISO toggling with hardware auto-ack disabled — so acknowledgment, retries and sequencing are all handled in application logic. Every packet is a fixed 32-byte struct protected by a CRC32 checksum, with application payloads additionally encrypted with XTEA before transmission. The relay node never forwards directly from the air: every packet it receives is written to flash via the ESP32 Preferences API before being acknowledged, and only removed from the queue once the destination confirms receipt, so a queued packet survives a power cycle on the relay with zero loss.",
    concepts: [
      "Frequency-hopping spread spectrum (FHSS)",
      "Epoch/slot synchronization without a shared clock",
      "Store-and-forward relaying",
      "Bit-banged SPI radio driver",
      "CRC32 packet integrity",
      "XTEA payload encryption",
      "Flash-persisted queue (ESP32 Preferences/NVS)",
    ],
    tools: ["ESP32 (ESP-WROOM-32)", "nRF24L01", "C / C++ (Arduino)", "Bit-banged SPI", "CRC32", "XTEA", "ESP32 Preferences/NVS"],
    verification:
      "Each node prints a periodic status block — sync state, current epoch/channel/hop and queue depth — for live mesh debugging. Power-loss and unreachable-destination conditions were deliberately induced on the relay to confirm the flash-persisted queue retries correctly on the next epoch and survives a reboot without dropping a packet.",
    results: [
      "3-node mesh hopping in lock-step across 8 channels on a 600 ms epoch, split into two 250 ms hand-off slots",
      "Flash-persisted store-and-forward queue on the relay survives power cycles with zero packet loss",
      "32-byte packets protected end-to-end with CRC32 integrity checks and XTEA payload encryption",
      "Custom radio driver built on bit-banged SPI with no external radio library",
    ],
    significance:
      "Demonstrates real-time protocol design under hardware constraints — synchronization, fault recovery and security handled entirely in application logic rather than a vendor stack — the practical, physical-hardware counterpart to the VLSI work elsewhere in this portfolio.",
    figures: [
      { id: "01", caption: "End-to-end mesh architecture — source, relay and destination", kind: "network" },
      { id: "02", caption: "ESP32 to nRF24L01 wiring, shared across all three nodes", kind: "hardware" },
      { id: "03", caption: "Epoch/slot timing across the 8-channel hop table", kind: "timing" },
      { id: "04", caption: "Live mesh debug output — sync state and queue depth", kind: "block" },
    ],
    github: "https://github.com/DishanPanchigar/FHHS_Implementation_of_RF_network",
  },
  {
    slug: "alu-1byte",
    index: "04",
    title: "Gate-Level 8-bit Arithmetic Logic Unit",
    short: "ALU (8-bit, Gate-Level)",
    category: "Digital Logic Design | Computer Architecture Fundamentals",
    tagline: "A bit-sliced ALU built from primitive gates, with no predefined arithmetic modules.",
    summary:
      "Designed and simulated a fully functional 8-bit ALU at the gate level, using a bit-slice architecture where each bit operates in parallel over shared, opcode-decoded control signals — built to understand processor computation from first principles rather than through predefined arithmetic blocks.",
    accent: "copper",
    meta: [
      { label: "Width", value: "8-bit" },
      { label: "Operations", value: "13" },
      { label: "Architecture", value: "Bit-slice" },
      { label: "Level", value: "Gate-level" },
    ],
    problem:
      "Processor datapaths are usually consumed as black-box arithmetic blocks. This project builds the ALU underneath one from scratch — every adder, multiplexer and decoder placed by hand — to understand exactly what a datapath and its control logic are doing at the gate level.",
    architecture:
      "The design follows a bit-slice architecture: each of the 8 bits is handled by an identical slice operating in parallel, all sharing the same opcode-decoded control signals. An opcode decoder selects one of 13 operations; multiplexers drive the final output selection; and a ripple-carry adder structure underlies not only ADD/SUB but is reused — its internal XOR and AND signals feed several of the logical operations directly, rather than duplicating that logic elsewhere.",
    architectureFlow: [
      "Operand Registers (A, B)",
      "Opcode Decoder",
      "Arithmetic / Logic Blocks",
      "Output Multiplexers",
      "Result + Flags",
    ],
    implementation:
      "Implemented and simulated at the schematic level, wiring primitive logic gates directly rather than instantiating higher-level arithmetic primitives. The ripple-carry adder forms the arithmetic core for ADD and SUB, while AND, OR, XOR, NOT, NAND, NOR, XNOR, IMPLIES, NIMPLIES and both shift operations are built from the same gate-level building blocks, selected by the opcode decoder and routed through the output multiplexers.",
    concepts: [
      "Bit-slice datapath design",
      "Opcode decoding",
      "Ripple-carry addition",
      "Logic gate reuse (shared XOR/AND signals)",
      "Multiplexer-based output selection",
      "Status flag generation (Zero, Auxiliary Carry, Overflow)",
    ],
    tools: ["Gate-level schematic design", "Boolean logic minimization", "Digital circuit simulation"],
    verification:
      "A dedicated simulation circuit applies test inputs across all 13 opcodes, validating opcode execution, output correctness and flag behavior — Zero, Auxiliary Carry and Overflow — with real-time output responses observed directly in the schematic simulator.",
    results: [
      "13 opcodes implemented: ADD, SUB, AND, OR, XOR, NOT, NAND, NOR, XNOR, IMPLIES, NIMPLIES, left shift and right shift",
      "Zero, Auxiliary Carry and Overflow flags generated alongside the 8-bit result",
      "XOR and AND operations derived by reusing internal ripple-carry adder signals instead of duplicating logic",
      "Fully gate-level implementation with no predefined arithmetic primitives",
    ],
    significance:
      "The most fundamental building block in the portfolio: the same bit-slice, opcode-decoded thinking demonstrated here at the gate level underlies the 64-bit ALU inside KreaRV64I and every processor built afterward.",
    figures: [
      { id: "01", caption: "Full gate-level ALU schematic — bit-slice datapath and control", kind: "block" },
      { id: "02", caption: "Test-vector validation across all 13 opcodes", kind: "waveform" },
    ],
    github: "https://github.com/DishanPanchigar/Projects_0701/tree/main/ALU_1Byte",
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

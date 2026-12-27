export const LINKS = {
  email: "dishanpanchigar@gmail.com",
  linkedin: "https://www.linkedin.com/in/dishan-panchigar-0701available",
  github: "https://github.com/DishanPanchigar",
  location: "Chennai, India",
};

export type ToolItem = {
  id: string;
  name: string;
};

export type ToolCategory = {
  title: string;
  code: string;
  items: ToolItem[];
};

export const toolCategories: ToolCategory[] = [
  {
    title: "VLSI (Open-Source)",
    code: "01",
    items: [
      { id: "iverilog", name: "Icarus Verilog" },
      { id: "gtkwave", name: "GTKWave" },
      { id: "verilator", name: "Verilator" },
      { id: "verible", name: "Verible" },
      { id: "xschem", name: "Xschem" },
      { id: "magic", name: "Magic" },
      { id: "klayout", name: "KLayout" },
      { id: "openroad", name: "OpenROAD" },
      { id: "orfs", name: "OpenROAD-flow-scripts" },
      { id: "opensta", name: "OpenSTA" },
      { id: "openram", name: "OpenRAM" },
      { id: "gdsfactory", name: "GDSFactory" },
      { id: "ngspice", name: "ngspice" },
      { id: "kicad", name: "KiCad" },
    ],
  },
  {
    title: "Industrial EDA Tools",
    code: "02",
    items: [
      { id: "cadence", name: "Cadence Virtuoso" },
      { id: "cadence", name: "Cadence ADE L" },
      { id: "cadence", name: "Cadence Spectre APS" },
    ],
  },
  {
    title: "Other Commercial Tools",
    code: "03",
    items: [
      { id: "quartus", name: "Quartus" },
      { id: "keil", name: "Keil uVision" },
      { id: "arduino", name: "Arduino IDE" },
    ],
  },
  {
    title: "Other Productivity Tools",
    code: "04",
    items: [
      { id: "word", name: "Word" },
      { id: "excel", name: "Excel" },
      { id: "presentations", name: "Presentations" },
      { id: "davinci", name: "DaVinci Resolve" },
    ],
  },
];

export const focusDomains = [
  {
    code: "01",
    title: "Processor & DSP Architecture",
    body: "Synthesizable RV64I RISC-V pipelines, hazard and forwarding logic, and 22-stage mixed-radix FFT datapaths built for throughput and clean timing.",
    tags: ["RV64I", "Mixed-Radix FFT", "Datapath"],
  },
  {
    code: "02",
    title: "Digital ASIC & RTL-to-GDSII",
    body: "End-to-end physical implementation from Yosys synthesis through hierarchical macro hardening, OpenRAM integration, CTS, routing, and OpenSTA closure.",
    tags: ["OpenROAD", "ORFS", "OpenSTA", "GDSII"],
  },
  {
    code: "03",
    title: "Mixed-Signal & Custom IC",
    body: "Switched-capacitor Delta-Sigma modulators, 180 nm full-custom standard cells in Cadence Virtuoso, substrate isolation moats, and post-layout SPICE.",
    tags: ["SKY130A", "Virtuoso", "ngspice", "gpdk180"],
  },
  {
    code: "04",
    title: "Verification & Sign-Off",
    body: "Cocotb and PyUVM testbenches, SymbiYosys formal property checks, PVT and Monte Carlo corners, and zero-violation DRC/LVS sign-off.",
    tags: ["PyUVM", "SymbiYosys", "DRC / LVS"],
  },
  {
    code: "05",
    title: "Embedded & RF Systems",
    body: "Bare-metal peripheral drivers, custom frequency-hopping RF mesh protocols with flash-persisted relaying, and real-time multi-mode robotic control.",
    tags: ["ESP32", "nRF24L01", "FHSS", "TCP"],
  },
  {
    code: "06",
    title: "Analog Hardware & PCB",
    body: "Continuous-time op-amp PID controllers, single-supply virtual-ground design, Proteus transient validation, and 2-layer KiCad PCB layout.",
    tags: ["KiCad", "Proteus", "Op-Amps", "PCB"],
  },
];

export const siliconFlow = [
  "Architecture",
  "RTL Design",
  "Simulation & Verification",
  "Synthesis",
  "Static Timing Analysis",
  "Floorplanning",
  "Placement",
  "Clock Tree Synthesis",
  "Routing",
  "Physical Verification",
  "GDSII",
];

export const embeddedFlow = [
  "Embedded Firmware",
  "Sensors",
  "Communication",
  "Actuators",
  "Physical System",
];

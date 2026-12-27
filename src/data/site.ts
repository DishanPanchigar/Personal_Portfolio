export const LINKS = {
  email: "dishanpanchigar@gmail.com",
  linkedin: "https://www.linkedin.com/in/dishan-panchigar-0701available",
  github: "https://github.com/DishanPanchigar",
  location: "Chennai, India",
};

export type SkillGroup = {
  title: string;
  code: string;
  summary: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "RTL, Verification & Formal",
    code: "RTL / DV",
    summary: "Cycle-accurate hardware modeling and sign-off verification.",
    items: [
      "SystemVerilog & Verilog HDL",
      "Cocotb & PyUVM Regressions",
      "Verilator & Icarus Verilog",
      "SymbiYosys Formal Verification",
      "GTKWave Waveform Analysis",
      "Directed & Constrained-Random TBs",
    ],
  },
  {
    title: "ASIC Physical Design & Sign-Off",
    code: "RTL-TO-GDSII",
    summary: "Hierarchical synthesis, timing closure, and physical sign-off.",
    items: [
      "Yosys Logic Synthesis",
      "OpenROAD / ORFS Flow",
      "OpenSTA Multi-Corner Timing",
      "Magic VLSI & KLayout",
      "Netgen LVS & Full-Die DRC",
      "OpenRAM Macro & Pad-Ring Integration",
    ],
  },
  {
    title: "Processor & DSP Architecture",
    code: "uARCH / DSP",
    summary: "Pipelined compute cores and fixed-point signal-processing datapaths.",
    items: [
      "RISC-V (RV64I) 5-Stage Pipelines",
      "Forwarding & Hazard Resolution",
      "Mixed-Radix FFT (R2 / R4 / R8)",
      "Q1.17 Fixed-Point Datapaths",
      "Sinc3 CIC & EFM2 Modulators",
      "Gate-Level Bit-Slice ALUs",
    ],
  },
  {
    title: "Analog & Mixed-Signal IC",
    code: "AMS / CUSTOM",
    summary: "Transistor-level schematic, custom layout, and extracted SPICE.",
    items: [
      "Cadence Virtuoso & ADE L",
      "Spectre APS & ngspice",
      "Xschem Schematic Capture",
      "Delta-Sigma (ΔΣ) ADC & DAC",
      "Custom Std Cells (gpdk180, 11 µm)",
      "PVT Corners & Monte Carlo Analysis",
    ],
  },
  {
    title: "Embedded Systems & RF Protocols",
    code: "EMB / RF",
    summary: "Bare-metal firmware, wireless protocols, and real-time control.",
    items: [
      "ESP32 & Arduino UNO R4 Wi-Fi",
      "C / C++ Non-Blocking Firmware",
      "Bit-Banged SPI Radio Drivers",
      "FHSS Mesh, XTEA & CRC32",
      "IMU Gesture & Servo Control",
      "Wi-Fi / TCP Telemetry Links",
    ],
  },
  {
    title: "PCB, Hardware & Tooling",
    code: "HW / EDA",
    summary: "Board-level circuit design, simulation, and flow automation.",
    items: [
      "KiCad 2-Layer PCB & Gerbers",
      "Proteus Analog Simulation",
      "Op-Amp & Virtual-Ground Circuits",
      "Python (Verification & Analysis)",
      "GNU Make & Tcl Flow Scripting",
      "Git & Linux EDA Toolchain",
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

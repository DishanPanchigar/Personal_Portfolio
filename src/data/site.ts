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
      { id: "yosys", name: "Yosys" },
      { id: "osscad", name: "OSS CAD Suite" },
      { id: "logisim", name: "Logisim Evolution" },
      { id: "digital", name: "Digital" },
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
      { id: "cst", name: "CST Studio Suite" },
      { id: "ltspice", name: "LTspice" },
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
      { id: "texstudio", name: "TeXstudio" },
      { id: "git", name: "Git" },
      { id: "linux", name: "Linux CLI" },
    ],
  },
  {
    title: "Programming Languages",
    code: "05",
    items: [
      { id: "cpp", name: "C / C++" },
      { id: "iverilog", name: "Verilog HDL" },
      { id: "systemverilog", name: "SystemVerilog" },
      { id: "python", name: "Python" },
    ],
  },
];

export const focusDomains = [
  {
    code: "01",
    title: "Digital Logic & RTL Design",
    body: "Synthesizable Verilog and SystemVerilog RTL, combinational and sequential datapaths, control FSMs, and waveform-level testbench debugging.",
    tags: ["Verilog", "RTL", "FSM", "Simulation"],
  },
  {
    code: "02",
    title: "Processor Architecture",
    body: "In-order pipelined RISC-V (RV64I) datapaths, forwarding paths, load-use hazard detection, and branch/jump control logic.",
    tags: ["RISC-V", "Pipeline", "Hazards"],
  },
  {
    code: "03",
    title: "Open-Source ASIC Flow",
    body: "Hands-on exploration of RTL-to-GDSII using Yosys, OpenROAD, Magic, and KLayout — synthesis, floorplanning, placement, CTS, routing, and basic timing checks.",
    tags: ["Yosys", "OpenROAD", "KLayout"],
  },
  {
    code: "04",
    title: "Analog & Custom Circuits",
    body: "Schematic capture and SPICE simulation in Xschem/ngspice and Cadence Virtuoso, covering op-amp circuits and academic 180 nm standard-cell layouts.",
    tags: ["ngspice", "Virtuoso", "Xschem"],
  },
  {
    code: "05",
    title: "Embedded & Wireless Systems",
    body: "Microcontroller firmware on ESP32 and Arduino, IMU/sensor interfacing, servo control loops, and Wi-Fi/RF packet communication.",
    tags: ["ESP32", "Arduino", "SPI / TCP"],
  },
  {
    code: "06",
    title: "PCB & Hardware Prototyping",
    body: "Circuit validation in Proteus, proto-board bring-up, oscilloscope debugging, and 2-layer PCB schematic and layout in KiCad.",
    tags: ["KiCad", "Proteus", "PCB"],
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

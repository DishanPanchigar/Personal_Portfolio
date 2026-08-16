export const LINKS = {
  email: "dishanpanchigar@gmail.com",
  linkedin: "https://www.linkedin.com/in/dishan-panchigar-0701available",
  github: "https://github.com/DishanPanchigar",
  location: "Chennai, India",
};

export const skillGroups: { title: string; code: string; items: string[] }[] = [
  {
    title: "Digital Design & RTL",
    code: "RTL",
    items: [
      "Verilog HDL",
      "RTL Design",
      "Digital Circuit Design",
      "Hardware Description Languages",
      "Icarus Verilog",
      "GTKWave",
      "Logisim Evolution",
    ],
  },
  {
    title: "VLSI & ASIC Design",
    code: "ASIC",
    items: [
      "VLSI",
      "ASIC Design",
      "Integrated Circuit Design",
      "RTL Synthesis",
      "Static Timing Analysis",
      "RTL-to-GDSII",
    ],
  },
  {
    title: "Processor Architecture",
    code: "uARCH",
    items: [
      "RISC-V",
      "Processor Design",
      "Pipeline Architecture",
      "Digital Datapath Design",
      "Hazard Handling",
      "Control Logic",
    ],
  },
  {
    title: "Physical Design",
    code: "PD",
    items: [
      "OpenROAD",
      "Magic VLSI",
      "KLayout",
      "Floorplanning",
      "Placement",
      "CTS",
      "Routing",
      "Physical Verification",
    ],
  },
  {
    title: "Circuit Design & Simulation",
    code: "SPICE",
    items: ["Xschem", "Ngspice", "LTspice", "Logisim Evolution"],
  },
  {
    title: "Embedded Systems",
    code: "EMB",
    items: [
      "ESP32",
      "Arduino",
      "Embedded Systems",
      "Sensors",
      "Actuators",
      "Wireless Communication",
    ],
  },
  {
    title: "Programming",
    code: "SW",
    items: ["C", "C++", "Verilog HDL", "Git Bash"],
  },
  {
    title: "Hardware Design",
    code: "HW",
    items: ["KiCad", "PCB Design", "Electronic Circuit Design"],
  },
  {
    title: "Additional Tools",
    code: "MISC",
    items: [
      "DaVinci Resolve",
      "Microsoft Word",
      "Microsoft PowerPoint",
      "Project Management",
      "Team Management",
    ],
  },
];

export const focusDomains = [
  {
    code: "01",
    title: "Digital Hardware",
    body: "Digital logic, RTL development, Verilog HDL, processor datapaths, control logic, digital circuit design.",
    tags: ["Verilog", "RTL", "Datapath", "Control"],
  },
  {
    code: "02",
    title: "VLSI & ASIC Design",
    body: "ASIC design, RTL synthesis, timing analysis, physical design, RTL-to-GDSII implementation.",
    tags: ["Synthesis", "STA", "GDSII"],
  },
  {
    code: "03",
    title: "Processor Architecture",
    body: "RISC-V, pipelined processor design, datapaths, forwarding, hazard detection, branch/jump handling.",
    tags: ["RISC-V", "Pipeline", "Hazards"],
  },
  {
    code: "04",
    title: "Physical Design",
    body: "Floorplanning, placement, clock-tree synthesis, routing, timing analysis, physical verification, GDSII generation.",
    tags: ["Floorplan", "CTS", "Routing"],
  },
  {
    code: "05",
    title: "Embedded Systems",
    body: "Arduino, ESP32, sensors, actuators, communication interfaces, real-time control systems.",
    tags: ["ESP32", "Arduino", "Real-time"],
  },
  {
    code: "06",
    title: "IoT & Hardware Integration",
    body: "Wi-Fi communication, TCP-based communication, connected devices, sensor/actuator integration, hardware-software interaction.",
    tags: ["Wi-Fi", "TCP", "Sensors"],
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

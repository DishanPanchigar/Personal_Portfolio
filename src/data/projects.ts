import imgKrearv64iLayout from "@/assets/projects/krearv64i/Physical_Layout.png";
import imgKrearv64iClock from "@/assets/projects/krearv64i/Clock_Net.png";
import imgKrearv64iPower from "@/assets/projects/krearv64i/Power_Net.png";
import imgKrearv64iRouting from "@/assets/projects/krearv64i/Routing_Congestion_HeatMap.png";
import imgKrearv64iPlacement from "@/assets/projects/krearv64i/Placement_Density_HeatMap.png";
import imgKrearv64iPins from "@/assets/projects/krearv64i/Pin_Density_HeatMap.png";

import imgAdcDacLayout from "@/assets/projects/sky130-sd16-adc-dac/macro_layout.png";
import imgAdcDacArch from "@/assets/projects/sky130-sd16-adc-dac/architecture_block_diagram.svg";
import imgAdcDacDigital from "@/assets/projects/sky130-sd16-adc-dac/openroad_digital.png";
import imgAdcDacMoat from "@/assets/projects/sky130-sd16-adc-dac/analog_moat_zoom.png";
import imgAdcDacFft from "@/assets/projects/sky130-sd16-adc-dac/dynamic_adc_fft.png";
import imgAdcDacCosim from "@/assets/projects/sky130-sd16-adc-dac/full_chain_cosim.png";
import imgAdcDacPvt from "@/assets/projects/sky130-sd16-adc-dac/pvt_mc_summary.png";

import imgFftFloorplan from "@/assets/projects/variable-fft/Floorplan.png";
import imgFftArch from "@/assets/projects/variable-fft/fft_chip_architecture_bw.png";
import imgFftDiagram from "@/assets/projects/variable-fft/fft_chip_floorplan_diagram.png";

import imgStdCellDffLayout from "@/assets/projects/custom-std-cell-lib/dff_layout.png";
import imgStdCellDffExtracted from "@/assets/projects/custom-std-cell-lib/dff_av_extracted.png";
import imgStdCellDffSchematic from "@/assets/projects/custom-std-cell-lib/dff_schematic.png";
import imgStdCellDffPost from "@/assets/projects/custom-std-cell-lib/dff_post_layout.png";
import imgStdCellNand4Layout from "@/assets/projects/custom-std-cell-lib/nand4_layout.png";
import imgStdCellInvLayout from "@/assets/projects/custom-std-cell-lib/inv_layout.png";

import imgPid3dPcb from "@/assets/projects/analog-pid-controller/05-pcb-3d-kicad.png";
import imgPidArch from "@/assets/projects/analog-pid-controller/01-architecture-block-diagram.png";
import imgPidSchematic from "@/assets/projects/analog-pid-controller/02-full-circuit-schematic.png";
import imgPidPcbFront from "@/assets/projects/analog-pid-controller/03-pcb-front-layer.png";
import imgPidProtoboard from "@/assets/projects/analog-pid-controller/06-prototype-protoboard.png";
import imgPidWaveform from "@/assets/projects/analog-pid-controller/11-simulation-waveform.png";

import imgRoboticArmMain from "@/assets/projects/robotic-arm/Integration_1.jpeg";
import imgRoboticArmControl from "@/assets/projects/robotic-arm/Control_System.png";
import imgRoboticArmGlove from "@/assets/projects/robotic-arm/Glove_Prototype_1.jpeg";
import imgRoboticArmController from "@/assets/projects/robotic-arm/Controller_Prototype_1.jpeg";

import imgFhhsSetup from "@/assets/projects/fhhs-rf-network/setup.jpg";
import imgFhhsNodes from "@/assets/projects/fhhs-rf-network/nodes.jpg";
import imgFhhsCircuit from "@/assets/projects/fhhs-rf-network/Node_Circuit_Diagram.png";

import imgAluDesign from "@/assets/projects/alu-1byte/ALU_design.png";
import imgAluValidating from "@/assets/projects/alu-1byte/Validating_circuit.png";

export type ProjectFigure = { id: string; caption: string; kind: FigureKind; src?: string };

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
  image: string;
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
    image: imgKrearv64iLayout,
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
      { id: "01", caption: "Final routed physical layout on SKY130HD", kind: "floorplan", src: imgKrearv64iLayout },
      { id: "02", caption: "Clock tree synthesis net distribution", kind: "routing", src: imgKrearv64iClock },
      { id: "03", caption: "Power distribution network (PDN) grid", kind: "floorplan", src: imgKrearv64iPower },
      { id: "04", caption: "Routing congestion heatmap", kind: "routing", src: imgKrearv64iRouting },
      { id: "05", caption: "Standard-cell placement density heatmap", kind: "floorplan", src: imgKrearv64iPlacement },
      { id: "06", caption: "Pin density heatmap across the core", kind: "timing", src: imgKrearv64iPins },
    ],
    github: "https://github.com/DishanPanchigar/Project_KreaRV64I",
  },
  {
    slug: "sky130-sd16-adc-dac",
    index: "02",
    title: "16-Bit 160 MHz Sigma-Delta ADC & DAC Combo Macro",
    short: "SKY130 SD16 ADC/DAC",
    category: "Mixed-Signal IC Design | Analog & Digital ASIC | SKY130A",
    tagline: "A 16-bit 160 MHz (OSR=256) mixed-signal Delta-Sigma ADC + DAC macro taken to DRC/LVS-clean GDSII.",
    summary:
      "Designed and verified a complete mixed-signal 2nd-order switched-capacitor Delta-Sigma ADC and 1-bit Error-Feedback Delta-Sigma DAC combo macro in SkyWater 130 nm (sky130A), built end-to-end with open-source EDA tools.",
    accent: "steel",
    image: imgAdcDacLayout,
    meta: [
      { label: "Clock / OSR", value: "160 MHz / 256" },
      { label: "Die Area", value: "409.6 × 196.7 µm" },
      { label: "Digital ENOB", value: "15.37 bits" },
      { label: "Sign-off", value: "0 DRC / 10/10 LVS" },
    ],
    problem:
      "Mixed-signal macros require tight co-design across 1.8 V digital logic and 3.3 V analog circuits: digital switching noise must be isolated from sensitive switched-capacitor integrators while maintaining timing closure at 160 MHz and passing full-chip FEOL/BEOL sign-off.",
    architecture:
      "The macro pairs a 3.3 V 2nd-order switched-capacitor Delta-Sigma ADC modulator (two 2-stage Miller OTAs, MiM capacitors, StrongARM comparator, non-overlapping clock generator, and level shifters) with a 1.8 V 25-bit 3rd-order CIC (Sinc3) decimation filter, alongside a 20-bit 2nd-order Error-Feedback Delta-Sigma DAC feeding a 3.3 V symmetric CMOS driver and RC reconstruction LPF. An 18 µm 3-stripe substrate moat and outer double guard rings isolate the analog and digital domains.",
    architectureFlow: [
      "3.3V Analog Modulator",
      "Level Shifters",
      "18 µm Isolation Moat",
      "1.8V Sinc3 & EFM2 Digital",
      "3.3V DAC & LPF",
    ],
    implementation:
      "Digital blocks (Sinc3 decimator and EFM2 DAC) were synthesized with Yosys and placed-and-routed in OpenROAD at 160 MHz (87% utilization, WNS = 0.00 ns). Analog macros were procedurally built in Magic VLSI, extracted for post-layout ngspice verification across PVT corners and Monte Carlo runs, and assembled with the digital core in KLayout with 6 non-overlapping met5 inter-block nets and 46 perimeter pins.",
    concepts: [
      "2nd-order Delta-Sigma ADC",
      "3rd-order CIC (Sinc3) decimator",
      "Error-feedback Delta-Sigma DAC",
      "Switched-capacitor integrators",
      "StrongARM comparator",
      "Non-overlapping clock generation",
      "1.8V ↔ 3.3V level shifting",
      "Mixed-signal guard rings & moat",
    ],
    tools: [
      "Verilog HDL",
      "Icarus Verilog",
      "Yosys",
      "OpenROAD",
      "Magic VLSI",
      "Netgen LVS",
      "ngspice",
      "Xschem",
      "KLayout",
      "SKY130A",
    ],
    verification:
      "Verified across digital loopback (SNDR = 94.27 dB, SFDR = 104.18 dB, ENOB = 15.37 bits), post-layout ngspice simulations for the OTA (65.87 dB DC gain, 281.4 MHz UGBW, 63.49° PM), non-overlapping clock (+534 ps dead-time, 0 overlaps across PVT/MC), coherent sine FFT, full-chain PWL mixed-signal co-simulation (R² = 0.9952), Netgen LVS (10/10 cells), and KLayout full FEOL/BEOL/offgrid DRC (0 violations).",
    results: [
      "Full mixed-signal macro (409.61 µm × 196.70 µm) with 0 KLayout FEOL/BEOL DRC violations and 10/10 Netgen LVS match",
      "1.8 V digital core closed at 160 MHz with WNS = 0.00 ns and 94.27 dB digital loopback SNDR (15.37 ENOB)",
      "Post-layout OTA achieves 65.87 dB gain, 281.4 MHz UGBW, and 63.49° phase margin across PVT and Monte Carlo",
      "Full-chain mixed-signal co-simulation achieves R² = 0.9952 linearity with 18 µm 3-stripe substrate isolation",
    ],
    significance:
      "Demonstrates end-to-end mixed-signal IC design — uniting custom analog layout, SPICE/PVT/Monte Carlo verification, digital RTL-to-GDSII P&R, and full-chip DRC/LVS sign-off in an open-source SKY130A flow.",
    stages: [
      { name: "Xschem & ngspice", detail: "Schematic-level OTA, comparator, clock, and modulator sizing." },
      { name: "RTL & Loopback", detail: "Sinc3 decimator and EFM2 DAC verified in Icarus Verilog." },
      { name: "Digital P&R", detail: "Yosys + OpenROAD closure at 160 MHz (195.2 × 109.2 µm)." },
      { name: "Analog Layout", detail: "Procedural Magic layouts for ADC modulator, DAC driver, and guard rings." },
      { name: "Post-Layout Sim", detail: "Extracted ngspice transient, AC, FFT, PVT, and Monte Carlo checks." },
      { name: "Top Assembly & Sign-Off", detail: "KLayout integration, 10/10 Netgen LVS, and 0 full-signoff DRC." },
    ],
    figures: [
      { id: "01", caption: "Full mixed-signal macro layout (409.61 × 196.70 µm)", kind: "floorplan", src: imgAdcDacLayout },
      { id: "02", caption: "Mixed-signal ADC + DAC architecture block diagram", kind: "block", src: imgAdcDacArch },
      { id: "03", caption: "Digital core OpenROAD P&R layout at 160 MHz", kind: "routing", src: imgAdcDacDigital },
      { id: "04", caption: "Analog domain, guard rings, and 18 µm isolation moat", kind: "floorplan", src: imgAdcDacMoat },
      { id: "05", caption: "Post-layout ADC coherent sine-wave FFT and Sinc3 output", kind: "waveform", src: imgAdcDacFft },
      { id: "06", caption: "Full-chain post-layout mixed-signal co-simulation", kind: "waveform", src: imgAdcDacCosim },
      { id: "07", caption: "PVT corners and Monte Carlo summary", kind: "timing", src: imgAdcDacPvt },
    ],
    github: "https://github.com/DishanPanchigar/sky130_sd16_ADC_DAC",
  },
  {
    slug: "variable-fft",
    index: "03",
    title: "Variable-Radix / Variable-N FFT Engine (SKY130HD)",
    short: "Variable-N FFT ASIC",
    category: "Digital VLSI | DSP Architecture | Hierarchical ASIC",
    tagline: "A 22-stage pipelined mixed-radix (2/4/8) FFT chip for N = 2..256 hardened to GDSII on SKY130HD.",
    summary:
      "Implemented a synthesizable, fully pipelined Variable-Radix / Variable-N FFT engine supporting N = 2 to 256 across 176 legal mixed-radix schedules (DIT & DIF), formally verified and hardened to a 5×5 mm GDSII die with 16 OpenRAM SRAMs and 8 hierarchical sub-macros.",
    accent: "sage",
    image: imgFftFloorplan,
    meta: [
      { label: "Transform N", value: "2..256 (176 sched)" },
      { label: "Die Size", value: "5000 × 5000 µm" },
      { label: "Sign-off Clk", value: "80 MHz (Fmax 96.8)" },
      { label: "DRC / LVS", value: "0 DRC / 8/8 LVS" },
    ],
    problem:
      "Fixed-point, fixed-size FFT accelerators waste area or stall when workloads vary across transform lengths. Building a single-issue pipelined engine that supports arbitrary Radix-2/4/8 decompositions up to N=256 — and closing it physically with 16 SRAM macros and 114 custom IO pads — tests both DSP microarchitecture and hierarchical physical design.",
    architecture:
      "A 22-stage fully pipelined datapath issuing one butterfly per cycle over 16-bit signed I/O (24-bit internal, 28-bit core, Q1.17 twiddles). The engine supports both Decimation-in-Time (DIT) and Decimation-in-Frequency (DIF) across N = 2..256 using any ordered mix of Radix-2, Radix-4, and Radix-8 stages, backed by 16 OpenRAM 1 KB SRAMs and 8 hardened hierarchical RTL sub-macros inside a 5000 × 5000 µm SKY130HD die with 114 custom bond pads.",
    architectureFlow: [
      "114 Custom IO Pads",
      "Input / Schedule Control",
      "22-Stage Mixed-Radix Pipeline",
      "16× OpenRAM 1KB SRAMs",
      "Signed 16-bit Output",
    ],
    implementation:
      "Written in SystemVerilog and hardened via a hierarchical OpenROAD-flow-scripts (ORFS) flow: 8 sub-macros were individually synthesized, placed, routed, and abstracted before top-level integration with the OpenRAM SRAM banks and custom IO pad ring.",
    concepts: [
      "Mixed-radix (R2/R4/R8) FFT",
      "DIT & DIF scheduling",
      "22-stage pipelined datapath",
      "Q1.17 fixed-point arithmetic",
      "Hierarchical macro hardening",
      "OpenRAM SRAM integration",
      "Custom 114-pad IO ring",
      "Formal + UVM sign-off",
    ],
    tools: [
      "SystemVerilog",
      "Cocotb / PyUVM",
      "Verilator",
      "SymbiYosys",
      "Yosys",
      "OpenROAD (ORFS)",
      "OpenSTA",
      "KLayout",
      "Magic + Netgen",
    ],
    verification:
      "Verified with Cocotb/PyUVM sign-off regressions (behavioral and SRAM-backed), SymbiYosys formal verification, and pre/post-layout OpenSTA across corners. Sign-off at 80 MHz achieved WNS = 0.00 ns, TNS = 0.00 ns, +1.06 ns worst setup slack (Fmax = 96.79 MHz), +0.50 ns hold slack, 0 ORFS route/antenna violations, 0 KLayout BEOL DRC violations, and 8/8 macro LVS match.",
    results: [
      "Closed timing at 80 MHz with +1.06 ns setup slack (Fmax = 96.79 MHz) and +0.50 ns hold slack at 91.0 mW",
      "Zero ORFS route/antenna violations and zero KLayout BEOL DRC violations across all 8 macros and top die",
      "8/8 hardened RTL sub-macros passed KLayout LVS cleanly",
      "Verified across all 176 legal mixed-radix schedules using PyUVM/Cocotb and SymbiYosys formal checks",
    ],
    significance:
      "Showcases large-scale hierarchical ASIC physical design — combining multi-macro floorplanning, SRAM integration, custom IO pad rings, and formal + UVM verification in a single 25 mm² SKY130HD chip.",
    stages: [
      { name: "SystemVerilog RTL", detail: "22-stage mixed-radix datapath and schedule controller." },
      { name: "UVM & Formal", detail: "Cocotb/PyUVM regressions and SymbiYosys formal property checks." },
      { name: "Pre-Layout STA", detail: "Yosys synthesis and OpenSTA timing checks at 50 & 80 MHz." },
      { name: "Macro Hardening", detail: "8 hierarchical sub-macros hardened through ORFS." },
      { name: "Top-Level P&R", detail: "5×5 mm die with 16 OpenRAM SRAMs and 114 custom IO pads." },
      { name: "DRC / LVS Sign-Off", detail: "0 KLayout BEOL DRC and 8/8 macro LVS clean." },
    ],
    figures: [
      { id: "01", caption: "Top-level SKY130HD floorplan with 16 SRAMs and 8 macros", kind: "floorplan", src: imgFftFloorplan },
      { id: "02", caption: "Variable-Radix / Variable-N FFT chip architecture", kind: "block", src: imgFftArch },
      { id: "03", caption: "Hierarchical die and pad-ring floorplan diagram", kind: "floorplan", src: imgFftDiagram },
    ],
  },
  {
    slug: "custom-std-cell-lib",
    index: "04",
    title: "Custom Standard Cell Library (GPDK 180 nm)",
    short: "GPDK180 Std Cell Lib",
    category: "Full-Custom VLSI | Standard Cell Design | Cadence Virtuoso",
    tagline: "19 full-custom CMOS standard cells taken from schematic to parasitic-extracted post-layout simulation.",
    summary:
      "Designed a 19-cell full-custom CMOS standard cell library in Cadence Virtuoso on the gpdk180 (180 nm, 1.8 V) process, covering inverting, NAND/NOR, AND/OR, AOI/OAI complex gates, XOR/XNOR, MUX, and D flip-flop with pre- and post-layout characterization.",
    accent: "copper",
    image: imgStdCellDffLayout,
    meta: [
      { label: "Process", value: "gpdk180 (180 nm)" },
      { label: "Cell Count", value: "19 cells" },
      { label: "Cell Height", value: "11 µm (1.8 V)" },
      { label: "Simulator", value: "Spectre APS" },
    ],
    problem:
      "Digital designers usually treat standard cells as black-box Liberty/LEF views. Designing a complete 19-cell library from individual transistors to physical masks reveals how series transistor stacks, cell pitch, and layout parasitics directly govern propagation delay and power.",
    architecture:
      "All 19 cells share a uniform 11 µm cell height with 0.6 µm VDD and VSS power rails for row-based abutment. The library spans INV, BUF, NAND2–4, NOR2–4, AND2–3, OR2–3, AOI21, OAI21, OAI22, XOR2, XNOR2, MUX22, and a 20-transistor rising-edge DFF.",
    architectureFlow: [
      "Schematic Capture",
      "Symbol & Testbench",
      "Pre-Layout Sim",
      "Custom Layout",
      "Parasitic Extraction",
      "Post-Layout Sim",
    ],
    implementation:
      "Each cell was captured at the transistor level in Cadence Virtuoso Schematic Editor, laid out manually in Virtuoso Layout Suite adhering to the 11 µm grid, extracted to `av_extracted` RC-coupled netlists, and simulated in ADE L with Spectre APS at 1.8 V, 27 °C.",
    concepts: [
      "CMOS static logic sizing",
      "Standard cell pitch & rail abutment",
      "Euler-path transistor layout",
      "Parasitic RC extraction (av_extracted)",
      "Pre- vs post-layout delay analysis",
      "Complex gates (AOI / OAI)",
    ],
    tools: [
      "Cadence Virtuoso",
      "Virtuoso Layout Suite",
      "ADE L",
      "Spectre APS",
      "gpdk180 PDK",
    ],
    verification:
      "Every cell was verified with logic-level waveforms and pre- vs post-layout delay/power measurements in Spectre APS (e.g., INV: 44.3 ps pre → 54.8 ps post; DFF: 158.4 ps pre → 181.2 ps post). The 19-cell library was also benchmarked against open-source OSU 0.18 µm and GF180MCU libraries (Spearman ρ = 0.59–0.82 cell ordering agreement).",
    results: [
      "19 full-custom CMOS cells completed through schematic, symbol, layout, av_extracted, and Spectre post-layout simulation",
      "Quantified parasitic layout overhead across cell topologies (e.g., +23.6% on INV, +16.0% on AND2, +14.4% on DFF)",
      "Benchmarked against OSU 0.18 µm and GF180MCU standard cell libraries with consistent delay ordering (ρ = 0.59–0.82)",
    ],
    significance:
      "Bridges transistor-level analog/layout craft with digital synthesis — building the foundational standard cells that higher-level RTL-to-GDSII flows rely on.",
    figures: [
      { id: "01", caption: "20-transistor DFF custom layout (242.0 µm²)", kind: "floorplan", src: imgStdCellDffLayout },
      { id: "02", caption: "DFF parasitic-extracted (av_extracted) view", kind: "routing", src: imgStdCellDffExtracted },
      { id: "03", caption: "DFF transistor-level schematic", kind: "block", src: imgStdCellDffSchematic },
      { id: "04", caption: "DFF post-layout Spectre APS transient waveform", kind: "waveform", src: imgStdCellDffPost },
      { id: "05", caption: "NAND4 custom cell layout (66.0 µm²)", kind: "floorplan", src: imgStdCellNand4Layout },
      { id: "06", caption: "INV minimum-size cell layout (44.0 µm²)", kind: "floorplan", src: imgStdCellInvLayout },
    ],
    github: "https://github.com/DishanPanchigar/custom-std-cell-lib-gpdk180",
  },
  {
    slug: "analog-pid-controller",
    index: "05",
    title: "Analog PID Controller (Op-Amp Hardware & KiCad PCB)",
    short: "Analog PID Controller",
    category: "Analog Circuit Design | PCB Layout | Control Systems",
    tagline: "An all-hardware op-amp PID controller — zero code, simulated in Proteus, prototyped, and laid out in KiCad.",
    summary:
      "Built a continuous-time Proportional-Integral-Derivative (PID) controller entirely from LM358 op-amps, resistors, capacitors, and tuning potentiometers, validated in Proteus, prototyped on proto-board, and designed as a 2-layer PCB in KiCad.",
    accent: "copper",
    image: imgPid3dPcb,
    meta: [
      { label: "Active ICs", value: "LM358 Op-Amps" },
      { label: "Supply", value: "+12 V Single-Rail" },
      { label: "PCB", value: "2-Layer KiCad" },
      { label: "Control", value: "Continuous-Time" },
    ],
    problem:
      "Digital PID loops introduce sampling delay and quantization, whereas an all-analog op-amp PID controller provides zero-latency continuous-time response. The challenge was running bipolar P, I, and D stages cleanly from a single +12 V rail while taming integrator drift and differentiator high-frequency noise.",
    architecture:
      "An input error voltage feeds three parallel op-amp stages: an inverting proportional stage (Kp via RV1), an op-amp integrator with parallel bleed resistor (Ki via RV2, C1 = 4.7 µF), and a practical differentiator with input series/shunt noise-limiting resistors (Kd via RV3, C2 = 0.1 µF). An inverting summing amplifier combines all three terms, referenced to a buffered 6 V virtual ground derived from the +12 V supply.",
    architectureFlow: [
      "Error Input",
      "Parallel P / I / D Stages",
      "Buffered 6V Virtual Ground",
      "Summing Amplifier",
      "Control Output",
    ],
    implementation:
      "Simulated stage-by-stage and closed-loop in Proteus, hand-soldered onto a proto-board for oscilloscope bench testing, and captured as a two-layer KiCad PCB with a dedicated back-layer ground plane, stitching vias, and local 0.1 µF / 10–100 µF decoupling.",
    concepts: [
      "Continuous-time PID control",
      "Op-amp integrator & differentiator",
      "Single-supply virtual ground",
      "High-frequency noise roll-off",
      "2-layer PCB ground-plane layout",
      "Proteus transient simulation",
    ],
    tools: [
      "KiCad (Schematic & PCB)",
      "Proteus",
      "LM358 Op-Amps",
      "Oscilloscope & Multimeter",
    ],
    verification:
      "Swept Kp, Ki, Kd, and set-point potentiometers in Proteus to resolve differentiator noise peaking and op-amp rail saturation before hardware build. Bench testing on a +12 V regulated supply with an oscilloscope confirmed close agreement with simulated step/error responses.",
    results: [
      "Stable single-rail +12 V operation across all three PID stages via buffered 6 V virtual ground",
      "Hardware prototype closely matched Proteus waveforms across swept Kp/Ki/Kd gains",
      "Complete 2-layer KiCad PCB layout with Gerber fabrication outputs",
    ],
    significance:
      "Grounds control theory in physical analog electronics — from transfer-function math and SPICE/Proteus debugging to soldering, bench measurement, and PCB layout.",
    figures: [
      { id: "01", caption: "KiCad 3D render of the 2-layer Analog PID PCB", kind: "hardware", src: imgPid3dPcb },
      { id: "02", caption: "Parallel P, I, D architecture block diagram", kind: "block", src: imgPidArch },
      { id: "03", caption: "Full LM358 circuit schematic with virtual ground", kind: "block", src: imgPidSchematic },
      { id: "04", caption: "KiCad 2-layer PCB front copper routing", kind: "routing", src: imgPidPcbFront },
      { id: "05", caption: "Assembled hardware prototype on proto-board", kind: "hardware", src: imgPidProtoboard },
      { id: "06", caption: "Proteus simulation error vs controller output waveform", kind: "waveform", src: imgPidWaveform },
    ],
    github: "https://github.com/DishanPanchigar/Analog_PID_Controller",
  },
  {
    slug: "robotic-arm",
    index: "06",
    title: "Adaptive Multi-Mode Control System for a Robotic Arm",
    short: "Robotic Arm",
    category: "Embedded Systems | IoT | Robotics | Hardware Control",
    tagline: "A gesture-driven, network-controlled 4-DOF arm with four operating modes.",
    summary:
      "Developed a Wi-Fi/TCP-based control system for a 4-DOF robotic arm using an ESP32 controller glove and Arduino UNO R4 Wi-Fi.",
    accent: "steel",
    image: imgRoboticArmMain,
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
      { id: "01", caption: "Integrated 4-DOF robotic arm and controller setup", kind: "hardware", src: imgRoboticArmMain },
      { id: "02", caption: "End-to-end control system architecture", kind: "network", src: imgRoboticArmControl },
      { id: "03", caption: "Wearable ESP32 controller glove prototype with MPU6050", kind: "hardware", src: imgRoboticArmGlove },
      { id: "04", caption: "Arm-side Arduino UNO R4 Wi-Fi and PCA9685 controller", kind: "hardware", src: imgRoboticArmController },
    ],
    github: "https://github.com/DishanPanchigar/Adaptive-Multi-Mode-Control-System-for-a-Robotic-Arm",
  },
  {
    slug: "fhhs-rf-network",
    index: "07",
    title: "FHHS — Frequency-Hopping Store-and-Forward RF Mesh",
    short: "FHHS RF Network",
    category: "Embedded Systems | Wireless Protocol Design | RF Communication",
    tagline: "A 3-node ESP32 mesh with custom frequency hopping and flash-persisted relaying.",
    summary:
      "Built a 3-node (source–relay–destination) ESP32 / nRF24L01 wireless mesh from a bit-banged SPI driver with no external radio library, implementing a custom 8-channel frequency-hopping synchronization protocol with encrypted, CRC-checked packets.",
    accent: "sage",
    image: imgFhhsSetup,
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
      { id: "01", caption: "3-node ESP32 + nRF24L01 testbed setup", kind: "hardware", src: imgFhhsSetup },
      { id: "02", caption: "Source, relay, and destination hardware nodes", kind: "hardware", src: imgFhhsNodes },
      { id: "03", caption: "ESP32 to nRF24L01 node circuit wiring diagram", kind: "network", src: imgFhhsCircuit },
    ],
    github: "https://github.com/DishanPanchigar/FHHS_Implementation_of_RF_network",
  },
  {
    slug: "alu-1byte",
    index: "08",
    title: "Gate-Level 8-bit Arithmetic Logic Unit",
    short: "ALU (8-bit, Gate-Level)",
    category: "Digital Logic Design | Computer Architecture Fundamentals",
    tagline: "A bit-sliced ALU built from primitive gates, with no predefined arithmetic modules.",
    summary:
      "Designed and simulated a fully functional 8-bit ALU at the gate level, using a bit-slice architecture where each bit operates in parallel over shared, opcode-decoded control signals — built to understand processor computation from first principles rather than through predefined arithmetic blocks.",
    accent: "copper",
    image: imgAluDesign,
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
      { id: "01", caption: "Full gate-level 8-bit ALU schematic — bit-slice datapath and control", kind: "block", src: imgAluDesign },
      { id: "02", caption: "Test-vector validation circuit across all 13 opcodes", kind: "waveform", src: imgAluValidating },
    ],
    github: "https://github.com/DishanPanchigar/Projects_0701/tree/main/ALU_1Byte",
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

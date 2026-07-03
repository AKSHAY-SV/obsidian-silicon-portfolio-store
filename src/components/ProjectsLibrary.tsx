import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, ArrowUpRight, CheckCircle2, AlertCircle, Sparkles, Download, Check, 
  Terminal, Code, Waves, Layers, Microscope, FileText, ChevronRight, ChevronUp, ChevronDown
} from 'lucide-react';

// ============================================================================
// PROJECT DATA TYPES
// ============================================================================
interface ProjectDetail {
  id: string;
  name: string;
  tagline: string;
  category: string;
  image: string;
  techStack: string[];
  description: string;
  metrics: {
    label: string;
    value: string;
  }[];
  overview: string;
  architecture: string;
  challenges: string;
  solutions: string;
  verification: string;
  simulation: string;
  documentation: string;
  waveforms: string;
  diagram: string;
  futureImprovements: string;
}

export default function ProjectsLibrary() {
  const [activeProject, setActiveProject] = useState<ProjectDetail | null>(null);
  const [activeProjectTab, setActiveProjectTab] = useState<'overview' | 'architecture' | 'verification' | 'downloads'>('overview');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState(0);

  // Reusable simulated download handler
  const triggerSimulatedDownload = (assetId: string, assetName: string) => {
    setDownloadingId(assetId);
    setDownloadProgress(0);
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => setDownloadingId(null), 1000);
      }
      setDownloadProgress(progress);
    }, 150);
  };

  const getCertIcon = (logo: string) => {
    return <Cpu className="h-5 w-5 text-[#a78bfa]" />;
  };

  // --------------------------------------------------------------------------
  // FEATURED HARDWARE PROJECTS LIST DATA (Moved from Resume Page)
  // --------------------------------------------------------------------------
  const featuredProjects: ProjectDetail[] = [
    {
      id: 'rv32im-proc',
      name: 'RV32IM Processor Core',
      tagline: 'High-Performance Synthesizable RISC-V CPU Core',
      category: 'Computer Arch',
      image: 'https://images.unsplash.com/photo-1591453089816-0fbb971b454c?q=80&w=600&auto=format&fit=crop',
      techStack: ['SystemVerilog', 'Verilator', 'C++ Testbench', 'FPGA (Artix-7)', 'OpenSTA'],
      description: 'A fully-synthesizable, cycle-accurate implementation of the RISC-V RV32IM ISA. Features a high-efficiency ALU paired with parameterizable multi-cycle integer divider and multipliers.',
      metrics: [
        { label: 'Frequency', value: '180 MHz (TSMC 65nm)' },
        { label: 'Cell Area', value: '0.18 mm²' },
        { label: 'Logic Gates', value: '38.4k NAND2' }
      ],
      overview: 'This project centers on the implementation of a fully compliant RISC-V RV32IM processor. Special focus was placed on creating synthesizable hardware blocks that do not generate unintended latches and maintain strict synchronous reset parameters.',
      architecture: 'Single-cycle core mapping instruction-level registers to internal hardware pipelines. Employs a parameterizable barrel shifter and pipelined execution logic that integrates closely with memory arrays.',
      challenges: 'Multi-bit hardware multiplication propagation delay heavily restricted maximum clock speed in early synthesis runs.',
      solutions: 'Designed an iterative Radix-4 Booth Multiplier with internal pipelining, splitting critical multiplier path delays over 3 independent clocks.',
      verification: 'Verified through a multi-layered Verilator testbench writing C++ stimulus drivers, achieving full compliance with official RISC-V instruction-level validation suites.',
      simulation: 'Cycle-accurate simulation trace logs compiled to VCD files and viewed in GTKWave to confirm register file and execution timing.',
      documentation: 'Complete architecture reference manual detailing instruction execution clocks, register allocations, and physical block sizes.',
      waveforms: 'Displays the partial product summation waves executing a 32x32-bit hardware multiply.',
      diagram: 'Displays the standard Harvard register architecture feeding custom execute modules.',
      futureImprovements: 'Integrating branch target buffers to reduce multi-cycle delay branches.'
    },
    {
      id: 'five-stage-pipe',
      name: 'Five Stage Pipeline RV32IM',
      tagline: 'Classic Pipelined CPU with Forwarding & Hazard Bypass',
      category: 'RTL Design',
      image: 'https://images.unsplash.com/photo-1601987177651-8edfe6c20009?q=80&w=600&auto=format&fit=crop',
      techStack: ['SystemVerilog', 'Operand Forwarding', 'Hazard Detection', 'ModelSim'],
      description: 'Classic Fetch, Decode, Execute, Memory, and Write-Back hardware pipeline core. Fully equipped with operand-forwarding registers and data hazard detectors to optimize IPC.',
      metrics: [
        { label: 'Pipeline depth', value: '5 Stages' },
        { label: 'Instruction IPC', value: '0.96 peak' },
        { label: 'Lut Count', value: '4,280 LUTs' }
      ],
      overview: 'Pipelining introduces high-speed clock cycles but brings data and control hazards. This project micro-architects a complete forwarding path and bypass matrix to optimize throughput.',
      architecture: 'Features a classic 5-stage setup: Fetch (IF), Decode (ID), Execute (EX), Memory (MEM), and Write-back (WB). Leverages synchronous registers to isolate stages.',
      challenges: 'Read-After-Write (RAW) data hazards caused continuous 2-cycle processor stalls, degrading instructions-per-cycle (IPC) to 0.74.',
      solutions: 'Designed a comprehensive bypass matrix routing ALU results directly from MEM and WB stages back to the execute inputs, reducing stalls to 0 cycles.',
      verification: 'Simulated with randomized instruction streams in ModelSim to track state verification under overlapping load-store cycles.',
      simulation: 'Analyzed using timing-annotated ModelSim tests verifying data-forwarding operations across 10,000 randomized cycles.',
      documentation: 'Includes hazard-bypassing tables, timing delay tables, and routing schematics.',
      waveforms: 'Illustrates forwarding pulses where instruction sequence reads from registers just modified by the previous write back stage.',
      diagram: 'Shows the 5 distinct execution stages connected by explicit pipeline control registers.',
      futureImprovements: 'Transitioning to a dual-issue execution pipeline to exceed 1.0 IPC.'
    },
    {
      id: 'coherent-cache',
      name: 'Cache Memory',
      tagline: 'MESI-Coherent Multi-Core Set Associative L2 Cache',
      category: 'Computer Arch',
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=600&auto=format&fit=crop',
      techStack: ['SystemVerilog', 'SymbiYosys', 'SystemVerilog Assertions', 'ModelSim'],
      description: 'A 4-way set associative L2 write-back cache system. Implements tree-based pseudo-LRU line replacement and MESI cache-coherency protocols for multi-core bus systems.',
      metrics: [
        { label: 'Coherence', value: 'MESI Protocol' },
        { label: 'Associativity', value: '4-Way Set' },
        { label: 'Frequency', value: '200 MHz' }
      ],
      overview: 'Ensures absolute memory consistency across multi-cluster processor cores. Tracks cache line states dynamically and responds to global interconnect snoop commands.',
      architecture: 'Includes integrated tag memories, direct SRAM array interfaces, pseudo-LRU age trees, and a state machine implementing standard MESI status (Modified, Exclusive, Shared, Invalid).',
      challenges: 'Overlapping memory write/read misses from separate cores caused rare lockups during stress testing.',
      solutions: 'Developed Snoop Buffer Pending Queues to hold external queries and serialise conflicting transactions safely.',
      verification: 'Formally verified using SystemVerilog Assertions (SVA) inside SymbiYosys, providing absolute proof of coherence and deadlock-free operation.',
      simulation: 'ModelSim logic simulations verifying MESI state transitions under forced cache-line collisions.',
      documentation: 'Complete state transition diagram alongside comprehensive explanation of snooping pathways and bus requests.',
      waveforms: 'Displays the snoop invalidation bus signals transitioning cache lines from SHARED to INVALID on remote write hits.',
      diagram: 'Shows the Tag/Data arrays aligned to snoop buses and LRU logic units.',
      futureImprovements: 'Scaling the coherence scheme to support directory-based tracking for larger core clusters.'
    },
    {
      id: 'apb-uart-periph',
      name: 'APB UART Peripheral',
      tagline: 'Configurable UART Controller with AMBA APB Bus Interface',
      category: 'RTL Design',
      image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?q=80&w=600&auto=format&fit=crop',
      techStack: ['Verilog', 'AMBA APB', 'FIFO Registers', 'Xilinx Vivado'],
      description: 'Synthesizable UART serial transceiver peripheral mapped to the standard AMBA APB bus protocol. Equipped with dual 16-deep FIFO arrays.',
      metrics: [
        { label: 'FIFO Depth', value: '16 Words' },
        { label: 'Baud Rates', value: 'Configurable' },
        { label: 'Bus Width', value: '32-bit APB' }
      ],
      overview: 'Provides robust asynchronous communication capabilities to synthesizable processor cores. Integrates easily into micro-architectures via a clean APB bus interface.',
      architecture: 'Features transmitter/receiver shifting blocks, a baud rate generator utilizing division registers, and independent Tx/Rx FIFO memory blocks.',
      challenges: 'FIFO overflows and asynchronous clock domain glitches on high transmission speeds.',
      solutions: 'Wrote dual gray-coded address pointer synchronization circuits and robust empty/full check logic with meta-stability filtering.',
      verification: 'Validated using self-checking testbenches verifying register write/read access, baud divisions, and error interrupts.',
      simulation: 'Functional simulations illustrating serial transmit bit streams aligned with correct baud tick rates under GTKWave.',
      documentation: 'User-level registers map detailing interrupt mask registers, baud controls, and parity options.',
      waveforms: 'APB bus transaction cycles showcasing zero-wait state register read/write sequences.',
      diagram: 'Internal blocks mapping APB bus controls to UART transmitter shift lines.',
      futureImprovements: 'Adding direct hardware auto-flow control pins (RTS/CTS).'
    },
    {
      id: 'mixed-sig-adc',
      name: 'Mixed Signal ADC',
      tagline: '8-Bit Successive Approximation Register (SAR) ADC',
      category: 'Analog Design',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=600&auto=format&fit=crop',
      techStack: ['LTspice', 'Cadence Virtuoso', 'Microwind', 'TSMC 180nm PDK'],
      description: 'Custom transistor-level analog/digital mixed SAR ADC. Features an R-2R digital-to-analog ladder, low-power comparator, and digital control register.',
      metrics: [
        { label: 'Resolution', value: '8-bit binary' },
        { label: 'Sampling Rate', value: '1 MS/s' },
        { label: 'Static Power', value: '45 uW @ 1.8V' }
      ],
      overview: 'Bridges analog physical voltage sweeps to digital binary streams. Formed using custom CMOS standard cells designed in a 180nm process node.',
      architecture: 'Integrates an active sample-and-hold circuit, high-speed differential analog comparator, binary-weighted R-2R network, and sequential digital control register.',
      challenges: 'DAC mismatches and comparator voltage offsets caused non-monotonic output codes and severe differential non-linearity.',
      solutions: 'Designed the DAC ladder using strict common-centroid physical layouts and optimized comparator input transistor sizing to bound offsets under 2mV.',
      verification: 'Analyzed through SPICE netlist simulations evaluating Effective Number of Bits (ENOB) and Total Harmonic Distortion (THD).',
      simulation: 'LTspice transient sweeps showing bit-wise digital approximations converging within 8 consecutive clock ticks.',
      documentation: 'SPICE schematics, layout layout plots, and performance spectrum analysis diagrams.',
      waveforms: 'Comparator nodes sweeping through successive approximations before outputting code combinations.',
      diagram: 'Analog comparator feeding digital registers connected to R-2R ladder networks.',
      futureImprovements: 'Re-architecting using capacitive DAC networks to cut power consumption in half.'
    },
    {
      id: 'eight-bit-computer',
      name: '8 bit CPU',
      tagline: 'Custom Discrete TTL Logic Microcomputer',
      category: 'Digital Design',
      image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?q=80&w=600&auto=format&fit=crop',
      techStack: ['Digital Logic', 'Breadboard Design', 'EEPROM Microcode', 'Assembly'],
      description: 'A complete custom-designed 8-bit computer built entirely from discrete 7400-series TTL logic integrated circuits.',
      metrics: [
        { label: 'RAM Capacity', value: '16 Bytes' },
        { label: 'Buses', value: '8-bit common' },
        { label: 'Control Logic', value: 'Microcoded' }
      ],
      overview: 'An educational-focused hardware implementation that isolates every structural block of a processor. Built using discrete chips to provide physical debugging of bus lines.',
      architecture: 'Includes an 8-bit program counter, instruction register, 16-byte RAM, ALU with add/sub gates, accumulator register, and EEPROM microprogram sequencer.',
      challenges: 'Electrical signal bounces and noise glitches on common buses when clock speed exceeded 100 kHz.',
      solutions: 'Wired decoupling bypass capacitors on every chip supply pin and routed common bus rails using star-ground patterns to suppress noise.',
      verification: 'Verified by loading hand-compiled custom assembly programs for Fibonacci calculations and multiplier loops.',
      simulation: 'Trace logs modeled in software mapping instruction register steps to physical pin outputs.',
      documentation: 'Wired schematics, control microcode registers, and instruction-set reference sheets.',
      waveforms: 'Oscilloscope bus probing displaying stable 5V TTL logic level thresholds during clock transitions.',
      diagram: 'Hand-drawn schematics mapping discrete ALU logic gates, buses, and registers.',
      futureImprovements: 'Expanding memory mapping to support up to 256 bytes of RAM.'
    }
  ];

  const navigateToTab = (tabId: string) => {
    document.getElementById(`nav-link-${tabId}`)?.click();
  };

  return (
    <section className="py-12 md:py-16 bg-[#0c0c0c] text-white" id="projects-showcase-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-10 text-center md:text-left">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#a78bfa] block mb-2">
            // SILICON IP BLOCKS
          </span>
          <h2 className="font-display text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl uppercase leading-[1.1]">
            Featured Hardware Projects
          </h2>
          <p className="mt-3 font-sans text-xs sm:text-sm text-slate-400 max-w-2xl">
            A comprehensive list of synthesizable processor cores, cache memory maps, and high-speed analog/digital transceivers. Click any module block to pull up complete layout parameters, formal RTL timing assertions, and GTKWave trace logs.
          </p>
        </div>

        {/* 7. FEATURED PROJECTS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -6, borderColor: 'rgba(167, 139, 250, 0.4)' }}
              className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#0c0c0c] overflow-hidden flex flex-col justify-between group h-full shadow-lg transition-all duration-300"
            >
              <div>
                {/* Project Image */}
                <div className="h-44 w-full relative overflow-hidden bg-neutral-900 border-b border-[rgba(255,255,255,0.06)]">
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute top-3 left-3 rounded bg-black/75 px-2 py-0.5 border border-[rgba(255,255,255,0.1)] font-mono text-[9px] font-bold text-[#a78bfa] uppercase">
                    {p.category}
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-5 space-y-3">
                  <h4 className="font-sans text-base font-extrabold text-white uppercase tracking-wide group-hover:text-[#a78bfa] transition-colors">
                    {p.name}
                  </h4>
                  <span className="font-mono text-[10px] text-[#a78bfa]/80 block font-bold -mt-1.5 uppercase tracking-wide">
                    {p.tagline}
                  </span>
                  <p className="font-sans text-xs text-slate-400 leading-relaxed">
                    {p.description}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.techStack.map((tech) => (
                      <span key={tech} className="rounded bg-[#121212] border border-[rgba(255,255,255,0.06)] px-1.5 py-0.5 font-mono text-[9px] text-slate-400">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Specifications / Highlights */}
                  <div className="pt-3 border-t border-[rgba(255,255,255,0.06)] space-y-1.5">
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block font-bold">// KEY SPECIFICATIONS</span>
                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-400">
                      {p.metrics.slice(0, 2).map((m, mIdx) => (
                        <div key={mIdx} className="bg-[#121212]/50 p-1.5 rounded border border-[rgba(255,255,255,0.03)]">
                          <span className="text-slate-500 block text-[8px] uppercase">{m.label}</span>
                          <span className="text-white font-bold block">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => {
                    setActiveProject(p);
                    setActiveProjectTab('overview');
                  }}
                  className="w-full text-center rounded bg-[#121212] border border-[rgba(255,255,255,0.1)] hover:bg-[#1a1a1a] hover:border-[#a78bfa]/40 text-slate-300 hover:text-white py-2 font-mono text-xs uppercase font-bold tracking-wider transition-all cursor-pointer"
                >
                  View Complete Project
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ============================================================================
            INTERACTIVE DETAILED PROJECT MODAL OVERLAY
            ============================================================================ */}
        <AnimatePresence>
          {activeProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
              <motion.div
                initial={{ scale: 0.95, y: 15, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 15, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className="relative w-full max-w-4xl max-h-[90vh] rounded-xl border border-[rgba(255,255,255,0.15)] bg-[#0d0d0d] shadow-2xl flex flex-col overflow-hidden text-left"
              >
                {/* Modal Top Ribbon Header */}
                <div className="bg-[#121212] border-b border-[rgba(255,255,255,0.1)] p-4 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2.5">
                    <div className="h-7 w-7 rounded bg-[#a78bfa]/10 border border-[#a78bfa]/30 flex items-center justify-center">
                      <Cpu className="h-4 w-4 text-[#a78bfa]" />
                    </div>
                    <div>
                      <h3 className="font-sans font-black text-white text-sm uppercase tracking-wider">{activeProject.name}</h3>
                      <span className="block font-mono text-[9px] text-[#a78bfa] -mt-0.5 font-bold uppercase tracking-widest">{activeProject.tagline}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setActiveProject(null)}
                    className="rounded-lg h-8 w-8 bg-neutral-900 border border-[rgba(255,255,255,0.06)] flex items-center justify-center hover:border-red-400/50 hover:text-red-400 transition-all text-slate-400 cursor-pointer"
                  >
                    &times;
                  </button>
                </div>

                {/* Modal Navigation Bar tabs */}
                <div className="bg-[#080808] border-b border-[rgba(255,255,255,0.06)] px-4 flex gap-1 shrink-0">
                  {(['overview', 'architecture', 'verification', 'downloads'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveProjectTab(tab)}
                      className={`px-4 py-3 font-mono text-[10px] uppercase font-bold tracking-wider relative transition-colors cursor-pointer ${
                        activeProjectTab === tab ? 'text-[#a78bfa]' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {tab}
                      {activeProjectTab === tab && (
                        <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#a78bfa]" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Modal Scrollable Core Content area */}
                <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
                  
                  {/* 1. OVERVIEW TAB */}
                  {activeProjectTab === 'overview' && (
                    <div className="space-y-6 animate-in fade-in duration-200">
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                        <div className="md:col-span-8 space-y-4">
                          <span className="font-mono text-[10px] text-[#a78bfa] font-bold uppercase tracking-widest block">// CORE ABSTRACT</span>
                          <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
                            {activeProject.overview}
                          </p>
                          
                          <div className="bg-[#121212] p-4 rounded-lg border border-[rgba(255,255,255,0.05)] space-y-3">
                            <span className="font-mono text-[9px] text-slate-500 font-bold uppercase tracking-widest block">// SUBMODULE SPECIFICATIONS</span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-sans text-xs text-slate-400">
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-[#a78bfa] shrink-0" />
                                <span>Zero latch warning configurations</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-[#a78bfa] shrink-0" />
                                <span>Parameterizable design width variables</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-[#a78bfa] shrink-0" />
                                <span>Synchronous reset initialization sequences</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-[#a78bfa] shrink-0" />
                                <span>Fully synthesizable RTL logic gates</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="md:col-span-4 space-y-4">
                          <div className="rounded-lg border border-[rgba(255,255,255,0.06)] bg-[#121212] p-4 space-y-3 font-mono text-xs">
                            <span className="text-slate-500 uppercase tracking-wider block font-bold border-b border-[rgba(255,255,255,0.06)] pb-1.5">// CORE STATS</span>
                            {activeProject.metrics.map((m, mIdx) => (
                              <div key={mIdx} className="flex justify-between py-1 border-b border-[rgba(255,255,255,0.03)] last:border-0">
                                <span className="text-slate-400">{m.label}:</span>
                                <span className="text-white font-bold">{m.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 2. ARCHITECTURE TAB */}
                  {activeProjectTab === 'architecture' && (
                    <div className="space-y-6 animate-in fade-in duration-200">
                      <div className="space-y-4">
                        <span className="font-mono text-[10px] text-[#a78bfa] font-bold uppercase tracking-widest block">// HARDWARE MICRO-ARCHITECTURE</span>
                        <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {activeProject.architecture}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[rgba(255,255,255,0.06)]">
                        <div className="space-y-3">
                          <span className="font-mono text-[9px] text-red-400 uppercase tracking-widest block font-bold">// ENCOUNTERED CHALLENGES</span>
                          <div className="bg-red-950/10 border border-red-500/10 p-4 rounded-lg flex gap-3">
                            <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                            <p className="font-sans text-xs text-slate-300 leading-relaxed">
                              {activeProject.challenges}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-widest block font-bold">// APPLIED ENGINEERING SOLUTIONS</span>
                          <div className="bg-emerald-950/10 border border-emerald-500/10 p-4 rounded-lg flex gap-3">
                            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                            <p className="font-sans text-xs text-slate-300 leading-relaxed">
                              {activeProject.solutions}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Schematic simulation block representation */}
                      <div className="pt-4 border-t border-[rgba(255,255,255,0.06)] space-y-3">
                        <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block font-bold">// ARCHITECTURE SCHEMATIC BLOCKS</span>
                        <div className="h-28 rounded-lg bg-black border border-[rgba(255,255,255,0.08)] p-4 font-mono text-[10px] text-slate-400 overflow-hidden flex flex-col justify-between">
                          <div className="flex justify-between border-b border-[rgba(255,255,255,0.04)] pb-1">
                            <span>[INSTRUCTION BUS]</span>
                            <span className="text-[#a78bfa]">==== AXI4 INTERCONNECT ====</span>
                            <span>[DATA REGISTER FILE]</span>
                          </div>
                          <div className="flex justify-center gap-4 text-center items-center py-2">
                            <div className="px-2 py-1 bg-neutral-900 border border-[rgba(255,255,255,0.1)] rounded">FETCH UNIT</div>
                            <span className="text-slate-600">--&gt;</span>
                            <div className="px-2 py-1 bg-[#a78bfa]/10 border border-[#a78bfa]/20 rounded text-[#a78bfa]">DECODER (FSM)</div>
                            <span className="text-slate-600">--&gt;</span>
                            <div className="px-2 py-1 bg-neutral-900 border border-[rgba(255,255,255,0.1)] rounded">EXECUTE ALU</div>
                          </div>
                          <div className="text-center text-[9px] text-slate-500 border-t border-[rgba(255,255,255,0.04)] pt-1">
                            Status: Timing constraints closed successfully. Setup slack: +1.42ns.
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 3. VERIFICATION & SIMULATION TAB */}
                  {activeProjectTab === 'verification' && (
                    <div className="space-y-6 animate-in fade-in duration-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <span className="font-mono text-[10px] text-[#a78bfa] font-bold uppercase tracking-widest block">// CO-SIMULATION SUITE</span>
                          <p className="font-sans text-xs text-slate-300 leading-relaxed">
                            {activeProject.verification}
                          </p>
                        </div>
                        <div className="space-y-3">
                          <span className="font-mono text-[10px] text-[#a78bfa] font-bold uppercase tracking-widest block">// TIMING ANALYSIS REPORTS</span>
                          <p className="font-sans text-xs text-slate-300 leading-relaxed">
                            {activeProject.simulation}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[rgba(255,255,255,0.06)] space-y-3">
                        <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block font-bold">// SIMULATED GTKWAVE TIMING WAVEFORMS</span>
                        <div className="rounded-lg bg-[#050505] border border-[rgba(255,255,255,0.1)] p-4 font-mono text-[9px] text-slate-300 space-y-2 overflow-x-auto">
                          <div className="flex gap-4 border-b border-neutral-900 pb-1 text-slate-500">
                            <span className="w-24 shrink-0">Signal Pin</span>
                            <span>0ns ... 10ns ... 20ns ... 30ns ... 40ns ... 50ns ... 60ns</span>
                          </div>
                          <div className="flex gap-4 items-center">
                            <span className="w-24 text-emerald-400 shrink-0 truncate">sys_clk</span>
                            <span className="text-slate-500">_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_|_</span>
                          </div>
                          <div className="flex gap-4 items-center">
                            <span className="w-24 text-red-400 shrink-0 truncate">rst_n</span>
                            <span className="text-slate-500">____/=============================================</span>
                          </div>
                          <div className="flex gap-4 items-center">
                            <span className="w-24 text-white shrink-0 truncate">pc_addr[31:0]</span>
                            <span className="text-blue-400">[0x00000000] &gt;&gt; [0x00000004] &gt;&gt; [0x00000008]</span>
                          </div>
                          <div className="flex gap-4 items-center">
                            <span className="w-24 text-[#a78bfa] shrink-0 truncate">alu_out[31:0]</span>
                            <span className="text-[#a78bfa]">[00000000] &gt;&gt;&gt;&gt;&gt;&gt; [0x000000FF] &gt;&gt;&gt;&gt;&gt;&gt; [0x0000A1F0]</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 4. DOWNLOADS TAB */}
                  {activeProjectTab === 'downloads' && (
                    <div className="space-y-6 animate-in fade-in duration-200">
                      <div className="space-y-4">
                        <span className="font-mono text-[10px] text-[#a78bfa] font-bold uppercase tracking-widest block">// DOCUMENTATION REPOSITORY</span>
                        <p className="font-sans text-xs text-slate-300">
                          Select an engineering module asset to compile and fetch directly from host databases.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="rounded-lg border border-[rgba(255,255,255,0.06)] bg-[#121212] p-4 flex flex-col justify-between">
                          <div>
                            <span className="font-mono text-[9px] text-[#a78bfa] uppercase block font-bold">Synthesizable RTL Package</span>
                            <h4 className="font-sans font-bold text-white text-xs mt-1 uppercase">{activeProject.name} Source Code</h4>
                            <span className="font-mono text-[9px] text-slate-500 mt-1 block">Size: 420 KB | Target: Vivado/OpenLane</span>
                          </div>
                          <button
                            onClick={() => triggerSimulatedDownload(`${activeProject.id}-rtl`, 'RTL_Source.tar.gz')}
                            className="mt-4 rounded bg-[#1a1a1a] border border-[rgba(255,255,255,0.08)] py-1.5 font-mono text-[10px] text-slate-300 hover:text-[#a78bfa] uppercase font-bold cursor-pointer"
                          >
                            {downloadingId === `${activeProject.id}-rtl` ? `COMPILING (${downloadProgress}%)` : "DOWNLOAD RTL FILES"}
                          </button>
                        </div>

                        <div className="rounded-lg border border-[rgba(255,255,255,0.06)] bg-[#121212] p-4 flex flex-col justify-between">
                          <div>
                            <span className="font-mono text-[9px] text-[#a78bfa] uppercase block font-bold">Design Specifications</span>
                            <h4 className="font-sans font-bold text-white text-xs mt-1 uppercase">Architecture Reference Manual</h4>
                            <span className="font-mono text-[9px] text-slate-500 mt-1 block">Size: 1.2 MB | Target: PDF Document</span>
                          </div>
                          <button
                            onClick={() => triggerSimulatedDownload(`${activeProject.id}-manual`, 'Reference_Manual.pdf')}
                            className="mt-4 rounded bg-[#1a1a1a] border border-[rgba(255,255,255,0.08)] py-1.5 font-mono text-[10px] text-slate-300 hover:text-[#a78bfa] uppercase font-bold cursor-pointer"
                          >
                            {downloadingId === `${activeProject.id}-manual` ? `COMPILING (${downloadProgress}%)` : "DOWNLOAD REFERENCE PDF"}
                          </button>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[rgba(255,255,255,0.06)] space-y-3">
                        <span className="font-mono text-[10px] text-[#a78bfa] font-bold uppercase tracking-widest block">// PLANNED FUTURE IMPROVEMENTS</span>
                        <div className="bg-neutral-900 p-4 rounded-lg flex gap-3 border border-[rgba(255,255,255,0.04)]">
                          <Sparkles className="h-5 w-5 text-[#a78bfa] shrink-0 mt-0.5" />
                          <p className="font-sans text-xs text-slate-300 leading-relaxed">
                            {activeProject.futureImprovements}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                </div>

                {/* Modal Bottom Actions Footer */}
                <div className="bg-[#121212] border-t border-[rgba(255,255,255,0.1)] p-4 flex justify-end gap-2 shrink-0">
                  <button
                    onClick={() => setActiveProject(null)}
                    className="rounded-lg bg-neutral-900 border border-[rgba(255,255,255,0.06)] px-4 py-2 font-mono text-xs text-slate-300 hover:text-white transition-all uppercase font-bold cursor-pointer"
                  >
                    Close Window
                  </button>
                  <button
                    onClick={() => {
                      setActiveProject(null);
                      navigateToTab('contact');
                    }}
                    className="rounded-lg bg-[#a78bfa] px-4 py-2 font-mono text-xs text-black font-bold hover:brightness-110 transition-all uppercase cursor-pointer"
                  >
                    Contact Architect
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

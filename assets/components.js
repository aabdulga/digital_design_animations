/* The list the nav shell (index.html) is built from. Add a page here to make it appear. */
window.DD_COMPONENTS = [
  { group: 'Foundations', items: [
    { id: 'transistors',   title: 'MOS Transistors',      sub: 'NMOS and PMOS as switches',     file: 'components/transistors.html' },
    { id: 'cmos-gates',    title: 'CMOS Logic Gates',     sub: 'NOT, NAND, NOR, AND, OR',       file: 'components/cmos-gates.html' }
  ]},
  { group: 'Combinational', items: [
    { id: 'mux',           title: 'Multiplexer',          sub: '4-to-1, gate level',            file: 'components/mux.html' },
    { id: 'decoder',       title: 'Decoder',              sub: '2-to-4 with enable',            file: 'components/decoder.html' },
    { id: 'encoder',       title: 'Priority Encoder',     sub: '4-to-2 with valid bit',         file: 'components/encoder.html' },
    { id: 'full-adder',    title: 'Half & Full Adder',    sub: 'sum and carry from gates',      file: 'components/full-adder.html' },
    { id: 'ripple-adder',  title: 'Ripple-Carry Adder',   sub: '4-bit, carry propagation',      file: 'components/ripple-adder.html' },
    { id: 'comparator',    title: 'Magnitude Comparator', sub: '3-bit, EQ / GT / LT',          file: 'components/comparator.html' },
    { id: 'multiplier',    title: 'Array Multiplier',     sub: '4×4, AND gates + adders',       file: 'components/multiplier.html' },
    { id: 'multiplier-fa', title: 'FA Array Multiplier',  sub: 'N-bit, full-adder cells',       file: 'components/multiplier-fa.html' }
  ]},
  { group: 'Sequential', items: [
    { id: 'sr-latch',      title: 'SR Latch',             sub: 'cross-coupled NOR gates',       file: 'components/sr-latch.html' },
    { id: 'register',      title: 'Load/Clear Register',  sub: '3-bit, mux-based',              file: 'components/register.html' },
    { id: 'shift-register',title: 'Shift Register',       sub: '4-bit shift right',             file: 'components/shift-register.html' },
    { id: 'counter',       title: 'Up Counter',           sub: '4-bit with terminal count',     file: 'components/counter.html' }
  ]},
  { group: 'Datapath', items: [
    { id: 'alu',           title: '8-bit ALU',            sub: 'add, sub, and, or + zero flag', file: 'components/alu.html' }
  ]},
  { group: 'Memory', items: [
    { id: 'regfile',       title: 'Register File',        sub: '4 × 8, two reads, one write',   file: 'components/regfile.html' },
    { id: 'memory',        title: 'SRAM & DRAM',          sub: '8 × 4 array, 6T and 1T1C cells', file: 'components/memory.html' }
  ]},
  { group: 'State Machines', items: [
    { id: 'traffic-fsm',   title: 'Traffic Light FSM',    sub: 'Moore machine, two timers',     file: 'components/traffic-fsm.html' },
    { id: 'traffic-fsm-gates', title: 'Traffic FSM: Gates',   sub: 'the logic boxes opened up',     file: 'components/traffic-fsm-gates.html' }
  ]},
  { group: 'Programmable Logic', items: [
    { id: 'fpga',          title: 'Inside an FPGA',       sub: 'LUTs, slices, switches, config bits', file: 'components/fpga.html' }
  ]},
  { group: 'Processor', items: [
    { id: 'cpu',           title: 'A Tiny CPU',           sub: 'c = a + b in 8 clock cycles',   file: 'components/cpu.html' }
  ]}
];

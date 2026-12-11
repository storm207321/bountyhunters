(() => {
  'use strict';

  function esc(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function buildDiagram(kind, nodes, caption) {
    const a = nodes[0] || 'Stage 1';
    const b = nodes[1] || 'Stage 2';
    const c = nodes[2] || 'Stage 3';
    const d = nodes[3] || 'Stage 4';

    if (kind === 'quantum') {
      return [
        '<div class="bh-diagram-stage">',
        '<svg viewBox="0 0 640 220" width="100%" height="auto" role="img" aria-label="Animated Quantum Circuit Diagram">',
        '<rect x="8" y="8" width="624" height="204" rx="12" fill="#06080f" stroke="#1e293b"/>',
        '<g class="bh-svg-orbit">',
        '<circle cx="320" cy="110" r="68" fill="none" stroke="#e11d48" stroke-width="1.5" stroke-dasharray="6 6"/>',
        '<ellipse cx="320" cy="110" rx="68" ry="24" fill="none" stroke="#38bdf8" stroke-width="1.5"/>',
        '</g>',
        '<line x1="40" y1="65" x2="600" y2="65" stroke="#475569" stroke-width="2" class="bh-svg-flow"/>',
        '<line x1="40" y1="155" x2="600" y2="155" stroke="#475569" stroke-width="2" class="bh-svg-flow"/>',
        '<rect x="85" y="43" width="120" height="44" rx="8" fill="#111625" stroke="#e11d48" stroke-width="2" class="bh-svg-pulse"/>',
        '<text x="145" y="70" fill="#f8fafc" font-size="11.5" text-anchor="middle" font-family="monospace">' + esc(a) + '</text>',
        '<rect x="260" y="133" width="120" height="44" rx="8" fill="#111625" stroke="#38bdf8" stroke-width="2" class="bh-svg-pulse"/>',
        '<text x="320" y="160" fill="#f8fafc" font-size="11.5" text-anchor="middle" font-family="monospace">' + esc(b) + '</text>',
        '<line x1="320" y1="65" x2="320" y2="133" stroke="#fb7185" stroke-width="2" class="bh-svg-flow"/>',
        '<circle cx="320" cy="65" r="6" fill="#e11d48"/>',
        '<rect x="440" y="88" width="145" height="44" rx="8" fill="#111625" stroke="#10b981" stroke-width="2" class="bh-svg-pulse"/>',
        '<text x="512" y="115" fill="#f8fafc" font-size="11" text-anchor="middle" font-family="monospace">' + esc(c) + ' -> ' + esc(d) + '</text>',
        '</svg>',
        '<div class="bh-diagram-caption">' + esc(caption) + '</div>',
        '</div>'
      ].join('');
    }

    return [
      '<div class="bh-diagram-stage">',
      '<svg viewBox="0 0 640 220" width="100%" height="auto" role="img" aria-label="Animated Architecture Diagram">',
      '<rect x="8" y="8" width="624" height="204" rx="12" fill="#06080f" stroke="#1e293b"/>',
      '<circle cx="320" cy="110" r="84" fill="none" stroke="rgba(225,29,72,0.22)" stroke-width="1.5" stroke-dasharray="5 5" class="bh-svg-orbit"/>',
      '<line x1="145" y1="84" x2="205" y2="84" stroke="#e11d48" stroke-width="2.2" class="bh-svg-flow"/>',
      '<line x1="315" y1="84" x2="375" y2="84" stroke="#38bdf8" stroke-width="2.2" class="bh-svg-flow"/>',
      '<line x1="485" y1="84" x2="528" y2="84" stroke="#10b981" stroke-width="2.2" class="bh-svg-flow"/>',
      '<path d="M 568 114 C 568 176, 85 176, 85 114" fill="none" stroke="#fb7185" stroke-width="1.8" class="bh-svg-flow"/>',
      '<rect x="25" y="54" width="120" height="60" rx="9" fill="#111625" stroke="#e11d48" stroke-width="2" class="bh-svg-pulse"/>',
      '<text x="85" y="88" fill="#f8fafc" font-size="11" text-anchor="middle" font-family="monospace">' + esc(a) + '</text>',
      '<rect x="205" y="54" width="110" height="60" rx="9" fill="#111625" stroke="#38bdf8" stroke-width="2" class="bh-svg-pulse"/>',
      '<text x="260" y="88" fill="#f8fafc" font-size="11" text-anchor="middle" font-family="monospace">' + esc(b) + '</text>',
      '<rect x="375" y="54" width="110" height="60" rx="9" fill="#111625" stroke="#fb7185" stroke-width="2" class="bh-svg-pulse"/>',
      '<text x="430" y="88" fill="#f8fafc" font-size="11" text-anchor="middle" font-family="monospace">' + esc(c) + '</text>',
      '<rect x="528" y="54" width="88" height="60" rx="9" fill="#111625" stroke="#10b981" stroke-width="2" class="bh-svg-pulse"/>',
      '<text x="572" y="88" fill="#f8fafc" font-size="11" text-anchor="middle" font-family="monospace">' + esc(d) + '</text>',
      '<text x="320" y="196" fill="#94a3b8" font-size="10.5" text-anchor="middle" font-family="monospace">' + esc(caption) + '</text>',
      '</svg>',
      '<div class="bh-diagram-caption">Animated Blueprint: ' + esc(a) + ' -> ' + esc(b) + ' -> ' + esc(c) + ' -> ' + esc(d) + '</div>',
      '</div>'
    ].join('');
  }

  function createTenPages(cfg) {
    const specs = [
      {
        num: 'Page 01 of 10',
        title: 'Foundations, Formal Definitions & Core Axioms of ' + cfg.title,
        prose: cfg.overview + ' Page 01 establishes formal definitions, invariant laws, state-space boundaries, and deterministic prerequisites used in engineering curricula and production architectures.',
        nodes: cfg.nodes,
        cap: 'PAGE 01 — FUNDAMENTAL PIPELINE & INVARIANT FLOW',
        b1Title: 'Core Definitions & Axioms',
        b1: cfg.axioms,
        b2Title: 'Performance & Complexity Bounds',
        b2: cfg.bounds,
        years: cfg.decade.slice(0, 2)
      },
      {
        num: 'Page 02 of 10',
        title: 'System Architecture, Data Plane & Control Plane Internals',
        prose: 'High-throughput ' + cfg.title + ' architectures separate deterministic control planes from zero-copy data planes. Mastering bus arbitration, memory hierarchy, cache lines, and state transitions eliminates latency spikes under peak load.',
        nodes: [cfg.nodes[0], 'Control Plane', 'Data Plane', cfg.nodes[3]],
        cap: 'PAGE 02 — SEPARATED CONTROL & DATA PLANE TOPOLOGY',
        b1Title: 'Architectural Stack Layers',
        b1: cfg.layers,
        b2Title: 'Bottlenecks & Failure Modes',
        b2: cfg.edgeCases,
        years: cfg.decade.slice(2, 4)
      },
      {
        num: 'Page 03 of 10',
        title: 'Core Algorithms, Protocols & Mathematical Formalism',
        prose: 'Page 03 synthesizes asymptotic time and space complexity derivations, formal state-transition equations, deterministic protocol handshakes, and correctness proofs required for university examinations and production benchmarks.',
        nodes: ['Input State', 'Kernel Transform', 'Invariant Proof', 'Verified Output'],
        cap: 'PAGE 03 — ALGORITHMIC STATE TRANSFORMATION & VERIFICATION',
        b1Title: 'Asymptotic & Quantitative Metrics',
        b1: cfg.bounds,
        b2Title: 'Foundational Theorems & Rules',
        b2: cfg.axioms,
        years: cfg.decade.slice(4, 6)
      },
      {
        num: 'Page 04 of 10',
        title: 'Data Structures, Memory Layout & State Management',
        prose: 'Choosing cache-contiguous buffers, indexed trees, lock-free queues, or immutable state snapshots governs deterministic throughput and prevents memory corruption or race conditions.',
        nodes: ['Ingress Buffer', 'Indexed Store', 'Atomic Guard', 'State Commit'],
        cap: 'PAGE 04 — DETERMINISTIC MEMORY & STATE INDEXING',
        b1Title: 'Primary Structural Layers',
        b1: cfg.layers,
        b2Title: 'Boundary & Concurrency Traps',
        b2: cfg.edgeCases,
        years: cfg.decade.slice(6, 8)
      },
      {
        num: 'Page 05 of 10',
        title: 'Hands-On Engineering Labs, SDKs & CLI Toolchains',
        prose: 'Practical mastery requires reproducible terminal workflows, hardware and software telemetry probes, automated regression harnesses, and deterministic benchmark profiling.',
        nodes: ['CLI / SDK', 'Runtime Core', 'Telemetry Probe', 'Benchmark Log'],
        cap: 'PAGE 05 — INSTRUMENTED ENGINEERING LAB PIPELINE',
        b1Title: 'Production Toolchain Stack',
        b1: cfg.layers,
        b2Title: 'Diagnostic Verification Steps',
        b2: cfg.bounds,
        years: cfg.decade.slice(8, 10)
      },
      {
        num: 'Page 06 of 10',
        title: 'Debugging, Profiling, Telemetry & Root-Cause Analysis',
        prose: 'When production anomalies occur, systematic fault isolation using packet captures, flamegraphs, logic analyzers, and differential replay pinpoints root causes without guesswork.',
        nodes: ['Anomaly Alert', 'Trace Capture', 'Root Isolation', 'Regression Fix'],
        cap: 'PAGE 06 — DETERMINISTIC TELEMETRY & ROOT-CAUSE ISOLATION',
        b1Title: 'Critical Edge Cases & Traps',
        b1: cfg.edgeCases,
        b2Title: 'Invariant Health Checks',
        b2: cfg.axioms,
        years: cfg.decade.slice(1, 3)
      },
      {
        num: 'Page 07 of 10',
        title: 'Security Hardening, Threat Modeling & Zero-Trust Controls',
        prose: 'Every exposed interface must enforce least-privilege access, cryptographic integrity, constant-time validation, and strict input sanitization across all trust boundaries.',
        nodes: ['Trust Gate', 'Crypto Verify', 'Sandbox Core', 'Audit Trail'],
        cap: 'PAGE 07 — ZERO-TRUST SECURITY & CRYPTOGRAPHIC HARDENING',
        b1Title: 'Defense-in-Depth Controls',
        b1: cfg.axioms,
        b2Title: 'Attack Surface Mitigations',
        b2: cfg.edgeCases,
        years: cfg.decade.slice(3, 5)
      },
      {
        num: 'Page 08 of 10',
        title: 'High-Scale Optimization, Concurrency & Fault Tolerance',
        prose: 'Scaling from single-node prototypes to planetary-scale deployments demands backpressure control, horizontal partitioning, graceful degradation, and automated failover.',
        nodes: ['Load Router', 'Worker Pool', 'Quorum Sync', 'Failover Safe'],
        cap: 'PAGE 08 — HORIZONTAL SCALING & FAULT-TOLERANT QUORUM',
        b1Title: 'Throughput & SLA Targets',
        b1: cfg.bounds,
        b2Title: 'Resilience Architecture',
        b2: cfg.layers,
        years: cfg.decade.slice(5, 7)
      },
      {
        num: 'Page 09 of 10',
        title: '10-Year Research Evolution & Breakthroughs (2016–2026)',
        prose: 'A complete decade-by-decade synthesis tracking peer-reviewed papers, silicon and protocol milestones, open-source ecosystem shifts, and 2026 frontier standards across ' + cfg.title + '.',
        nodes: ['2016 Baseline', '2020 Inflection', '2024 Hybrid AI', '2026 Frontier'],
        cap: 'PAGE 09 — 10-YEAR RESEARCH & INDUSTRY EVOLUTION (2016–2026)',
        b1Title: 'Decade Research Pillars',
        b1: cfg.axioms,
        b2Title: '2026 Production Standards',
        b2: cfg.bounds,
        years: cfg.decade
      },
      {
        num: 'Page 10 of 10',
        title: 'System Design Case Studies & Mastery Interview Bank',
        prose: 'End-to-end architectural case studies combining capacity estimation, trade-off matrices, and deep technical interview questions covering fundamentals through frontier 2026 systems.',
        nodes: ['Requirements', 'Trade-Off Matrix', 'Load Proof', 'Production SLA'],
        cap: 'PAGE 10 — END-TO-END SYSTEM DESIGN & MASTERY BENCHMARK',
        b1Title: 'Architectural Trade-Offs',
        b1: cfg.layers,
        b2Title: 'High-Frequency Interview Traps',
        b2: cfg.edgeCases,
        years: cfg.decade.slice(7, 11)
      }
    ];

    return specs.map(s => ({
      num: s.num,
      title: s.title,
      prose: s.prose,
      diagram: buildDiagram(cfg.diagramKind, s.nodes, s.cap),
      gfgBoxes: [
        { title: s.b1Title, items: s.b1 },
        { title: s.b2Title, items: s.b2 }
      ],
      code: cfg.codeLab,
      decade: s.years
    }));
  }

  const DASHBOARD_TOPICS = [
    {
      id: '01',
      aliases: ['1', 'hardware', 'hardware-architecture', 'embedded'],
      track: 'HARDWARE',
      title: 'Hardware Architecture & Embedded Systems',
      summary: '10-page technical book covering RISC-V and ARM microarchitecture, GPIO/SPI/I2C/UART buses, RTOS scheduling, PCB signal integrity, and 2016–2026 silicon evolution.',
      nodes: ['MCU / SoC Core', 'DMA Bus Matrix', 'SPI / I2C / UART', 'Hardware ISR'],
      diagramKind: 'system',
      overview: 'Hardware Architecture & Embedded Systems governs deterministic interaction between silicon logic gates, memory hierarchies, peripheral buses, and real-world physical sensors.',
      axioms: [
        'Harvard vs. Von Neumann instruction and data bus separation',
        'Deterministic Interrupt Service Routine (ISR) latency bounds',
        'Ohm Law, impedance matching, and pull-up/pull-down bus termination'
      ],
      bounds: [
        'ISR Context Switch: under 12 clock cycles on ARM Cortex-M and RISC-V',
        'SPI Full-Duplex Throughput: up to 80 MHz synchronous clock',
        'I2C Standard, Fast, and Plus Modes: 100 kHz, 400 kHz, and 1 MHz'
      ],
      layers: [
        'Silicon and Register Transfer Level (RTL)',
        'Hardware Abstraction Layer (HAL) and CMSIS',
        'Real-Time Operating System (FreeRTOS / Zephyr)',
        'Edge Sensor Fusion and Telemetry Firmware'
      ],
      edgeCases: [
        'Mechanical switch bounce requiring hardware RC or timer debouncing',
        'I2C bus lockup and clock-stretching timeouts',
        'Stack overflow inside nested hardware interrupts'
      ],
      codeLab: [
        '// Deterministic Bare-Metal GPIO & Timer Interrupt Pattern (C)',
        '#include <stdint.h>',
        '#define GPIO_PORTA_ODR (*(volatile uint32_t *)0x40020014U)',
        '',
        'void EXTI0_IRQHandler(void) {',
        '    GPIO_PORTA_ODR ^= (1U << 5);',
        '}'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'ARM Cortex-M7 dual-issue pipelines bring DSP-grade floating-point throughput to low-power microcontrollers.' },
        { year: '2017', text: 'ESP32 dual-core Xtensa SoCs popularize integrated Wi-Fi and BLE edge IoT prototyping.' },
        { year: '2018', text: 'Open-source RISC-V ISA gains rapid academic and custom-accelerator silicon adoption.' },
        { year: '2019', text: 'Raspberry Pi 4 introduces PCIe lanes, USB 3.0, and Gigabit Ethernet to single-board computers.' },
        { year: '2020', text: 'TinyML frameworks enable quantized INT8 neural inference inside under 256 KB SRAM microcontrollers.' },
        { year: '2021', text: 'RP2040 Programmable I/O (PIO) state machines allow deterministic bit-banging without CPU overhead.' },
        { year: '2022', text: 'Chiplet packaging (UCIe) standardizes die-to-die interconnects across heterogeneous processors.' },
        { year: '2023', text: 'Matter over Thread unifies low-power mesh smart-hardware interoperability.' },
        { year: '2024', text: 'Dedicated NPU tiles become standard across edge SoCs for local multimodal inference.' },
        { year: '2025', text: 'RISC-V Vector Extension (RVV 1.0) accelerates embedded matrix math on open silicon.' },
        { year: '2026', text: 'Sub-milliwatt always-on neuromorphic and event-driven sensor hubs power autonomous edge devices.' }
      ]
    },
    {
      id: '02',
      aliases: ['2', 'pcb-sensors', 'hardware-engineering', 'iot'],
      track: 'HARDWARE',
      title: 'PCB Design, Sensors & Hardware Diagnostics',
      summary: '10-page book on multi-layer PCB routing, power delivery networks, ADC/DAC signal conditioning, logic analyzer debugging, and 2016–2026 sensor research.',
      nodes: ['Sensor Transducer', 'Anti-Alias Filter', '24-Bit ADC', 'MCU DSP Core'],
      diagramKind: 'system',
      overview: 'Precision hardware engineering transforms noisy analog physical phenomena into calibrated digital telemetry through impedance-controlled PCB layouts and low-noise power rails.',
      axioms: [
        'Nyquist-Shannon sampling theorem (fs > 2 * fmax)',
        'Continuous ground-plane return paths beneath high-speed traces',
        'Decoupling capacitor placement within 2 mm of IC power pins'
      ],
      bounds: [
        'ENOB (Effective Number of Bits) = (SINAD - 1.76) / 6.02',
        'Differential Pair Skew Tolerance: under 5 mil length matching',
        'Thermal Via Array Resistance: under 1.5 C/W dissipation'
      ],
      layers: [
        'Schematic Capture and BOM Component Selection',
        '4-Layer Stackup (Signal / GND / PWR / Signal)',
        'Design Rule Check (DRC) and Gerber Fabrication',
        'Oscilloscope, Logic Analyzer, and JTAG/SWD Bring-Up'
      ],
      edgeCases: [
        'Ground loops across mixed analog and digital domains',
        'ESD transient spikes on exposed external headers',
        'Brown-out resets under inductive motor startup loads'
      ],
      codeLab: [
        '# Python Hardware Telemetry & Kalman Filter Calibration',
        'def kalman_step(z, x_est, p_est, q=0.01, r=0.1):',
        '    p_pred = p_est + q',
        '    k_gain = p_pred / (p_pred + r)',
        '    x_new = x_est + k_gain * (z - x_est)',
        '    return x_new, (1.0 - k_gain) * p_pred'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'Low-cost 24 MHz USB logic analyzers democratize SPI, I2C, and CAN protocol decoding.' },
        { year: '2017', text: 'MEMS 9-axis IMU sensor fusion achieves sub-degree attitude accuracy on wearable boards.' },
        { year: '2018', text: 'KiCad 5 overhauls open-source schematic and multi-layer PCB routing workflows.' },
        { year: '2019', text: 'GaN (Gallium Nitride) FETs shrink high-efficiency USB-C PD power supplies.' },
        { year: '2020', text: 'Automated cloud Design for Manufacturability checks cut prototype spin cycles.' },
        { year: '2021', text: 'Time-of-Flight (ToF) multi-zone LiDAR sensors shrink to miniature SMD packages.' },
        { year: '2022', text: 'USB4 and Type-C EPR extend single-cable power delivery up to 240W.' },
        { year: '2023', text: 'AI-assisted autorouting and impedance calculators accelerate 6-layer RF board layout.' },
        { year: '2024', text: 'Solid-state ultrasonic and mmWave radar sensors replace mechanical proximity switches.' },
        { year: '2025', text: 'Flexible hybrid electronics enable conformal sensor arrays on curved surfaces.' },
        { year: '2026', text: 'Self-calibrating smart transducers integrate on-die temperature drift compensation.' }
      ]
    },
    {
      id: '03',
      aliases: ['3', 'software', 'dsa', 'algorithms'],
      track: 'SOFTWARE',
      title: 'Data Structures, Algorithms & System Internals',
      summary: '10-page CS book on trees, graphs, dynamic programming, memory allocators, concurrency primitives, and 2016–2026 algorithmic breakthroughs.',
      nodes: ['Input Stream', 'Graph / Tree Index', 'DP Memoization', 'Optimal Output'],
      diagramKind: 'system',
      overview: 'Algorithmic engineering pairs asymptotic optimality with CPU cache-friendly data layouts to process millions of operations per second deterministically.',
      axioms: [
        'Master Theorem for divide-and-conquer recurrences',
        'Optimal substructure and overlapping subproblems in Dynamic Programming',
        'Amortized O(1) bounds via potential-function analysis'
      ],
      bounds: [
        'Dijkstra with Binary Heap: O((V + E) log V)',
        'Segment Tree Range Query and Point Update: O(log N)',
        'B+ Tree Disk and Cache Page Lookup: O(log_B N)'
      ],
      layers: [
        'Linear and Cache-Contiguous Structures (Arrays, Ring Buffers)',
        'Hierarchical Indexes (AVL, Red-Black, B+ Trees, Tries)',
        'Graph and Network Flow Solvers (BFS/DFS, Tarjan, Dinic)',
        'Lock-Free Ring Buffers and Compare-And-Swap Atomics'
      ],
      edgeCases: [
        'Integer overflow in mid = low + (high - low) / 2',
        'Hash collision degradation without randomized SipHash seeds',
        'ABA problem in lock-free pointer swapping'
      ],
      codeLab: [
        '// Dijkstra Shortest Path — O((V + E) log V)',
        'function dijkstra(adj, src) {',
        '  const dist = Array(adj.length).fill(Infinity);',
        '  dist[src] = 0;',
        '  const pq = [[0, src]];',
        '  while (pq.length) {',
        '    pq.sort((a, b) => a[0] - b[0]);',
        '    const [d, u] = pq.shift();',
        '    if (d > dist[u]) continue;',
        '    for (const [v, w] of adj[u]) {',
        '      if (dist[u] + w < dist[v]) {',
        '        dist[v] = dist[u] + w;',
        '        pq.push([dist[v], v]);',
        '      }',
        '    }',
        '  }',
        '  return dist;',
        '}'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'SIMD-accelerated hash tables (SwissTable / Abseil) slash cache misses in C++ and Rust.' },
        { year: '2017', text: 'Learned Index Structures propose neural approximations of B-Tree page lookups.' },
        { year: '2018', text: 'Graph Neural Networks (GNNs) bridge classical graph traversal with representation learning.' },
        { year: '2019', text: 'io_uring revolutionizes asynchronous zero-copy Linux I/O scheduling.' },
        { year: '2020', text: 'Rust ownership semantics eliminate data races at compile time across systems software.' },
        { year: '2021', text: 'WebAssembly (Wasm) achieves near-native sandboxed execution across browsers and edge workers.' },
        { year: '2022', text: 'AlphaDev discovers faster sorting assembly instruction sequences via reinforcement learning.' },
        { year: '2023', text: 'Deterministic simulation testing becomes gold standard for distributed consensus engines.' },
        { year: '2024', text: 'Vector similarity indexes (HNSW, DiskANN) scale billion-node ANN search in milliseconds.' },
        { year: '2025', text: 'Sub-linear streaming sketches power real-time petabyte telemetry aggregation.' },
        { year: '2026', text: 'Formal verification (Lean 4 / TLA+) integrates directly into critical systems pipelines.' }
      ]
    },
    {
      id: '04',
      aliases: ['4', 'fullstack', 'distributed-systems', 'cloud'],
      track: 'SOFTWARE',
      title: 'Full-Stack & Distributed Cloud Architecture',
      summary: '10-page cloud book covering Node.js event loop internals, Raft consensus, sharding, CAP/PACELC theorems, caching tiers, and 2016–2026 distributed systems.',
      nodes: ['Edge CDN / Proxy', 'Stateless API Node', 'Redis Cache Tier', 'Replicated Storage'],
      diagramKind: 'system',
      overview: 'Distributed cloud engineering coordinates independent compute and storage nodes over unreliable networks while maintaining strict latency SLAs and data durability.',
      axioms: [
        'CAP and PACELC trade-offs between consistency and latency',
        'Idempotent API mutations with unique request keys',
        'Event-loop non-blocking I/O via epoll and IOCP'
      ],
      bounds: [
        'P99 API Gateway Latency Budget: under 50 ms',
        'Raft Quorum Availability: tolerates (N - 1) / 2 node failures',
        'Consistent Hashing Rebalance: K / N keys moved on resize'
      ],
      layers: [
        'Browser Rendering and CSP Security Boundary',
        'Reverse Proxy, TLS Termination, and Rate Limiting',
        'Event-Driven Microservices and Message Brokers',
        'Write-Ahead Log (WAL) and Multi-Region Storage'
      ],
      edgeCases: [
        'Cache stampede and thundering herd on hot key expiry',
        'Split-brain network partitions during leader election',
        'Clock drift across distributed TLS and JWT validators'
      ],
      codeLab: [
        '// Idempotent Token-Bucket Rate Limiter (Node.js)',
        'const buckets = new Map();',
        'function allowRequest(ip, capacity = 60, refillPerSec = 1) {',
        '  const now = Date.now();',
        '  const b = buckets.get(ip) || { tokens: capacity, last: now };',
        '  b.tokens = Math.min(capacity, b.tokens + ((now - b.last) / 1000) * refillPerSec);',
        '  b.last = now;',
        '  if (b.tokens < 1) return false;',
        '  b.tokens -= 1;',
        '  buckets.set(ip, b);',
        '  return true;',
        '}'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'Kubernetes 1.x standardizes declarative container orchestration across cloud providers.' },
        { year: '2017', text: 'Service meshes (Envoy / Istio) decouple mTLS, retries, and observability from app code.' },
        { year: '2018', text: 'GraphQL and gRPC (HTTP/2 Protobuf) transform strongly typed client-server contracts.' },
        { year: '2019', text: 'Edge V8 isolates execute serverless functions globally with sub-5ms cold starts.' },
        { year: '2020', text: 'OpenTelemetry unifies distributed traces, metrics, and logs under one vendor-neutral standard.' },
        { year: '2021', text: 'Distributed SQL engines (CockroachDB, TiDB) combine ACID transactions with horizontal scale.' },
        { year: '2022', text: 'HTTP/3 over QUIC eliminates head-of-line blocking on lossy mobile networks.' },
        { year: '2023', text: 'Server-first streaming architectures restore zero-bundle HTML responsiveness.' },
        { year: '2024', text: 'Local-first sync engines (CRDTs) enable instant offline collaboration with background merge.' },
        { year: '2025', text: 'AI agent orchestration gateways standardize tool-calling, sandboxing, and token streaming.' },
        { year: '2026', text: 'Confidential computing enclaves encrypt application memory in use across multi-tenant clouds.' }
      ]
    },
    {
      id: '05',
      aliases: ['5', 'cybersecurity', 'pentesting', 'offensive-security'],
      track: 'CYBERSECURITY',
      title: 'Offensive Security, Recon & Penetration Testing',
      summary: '10-page security manual covering PTES & MITRE ATT&CK methodology, enumeration, web/API exploitation, privilege escalation, and 2016–2026 threat evolution.',
      nodes: ['OSINT & Recon', 'Attack Surface Map', 'Controlled Exploit', 'Remediation Patch'],
      diagramKind: 'system',
      overview: 'Offensive security systematically identifies, validates, and remediates exploitable weaknesses across web applications, network services, and operating systems before adversaries act.',
      axioms: [
        'Strict authorization and rules-of-engagement boundaries',
        'Never trust client-supplied headers, cookies, or parameters',
        'Defense-in-depth layered validation across every trust boundary'
      ],
      bounds: [
        'CVSS v4.0 Base and Environmental Severity Scoring',
        'OWASP Top 10 (2026) and ASVS Level 3 Verification Coverage',
        'Mean Time to Detect (MTTD) and Patch (MTTR) SLAs'
      ],
      layers: [
        'Passive OSINT and Active Service Enumeration',
        'Web/API Vulnerability Analysis (SQLi, XSS, SSRF, IDOR)',
        'Binary Hardening (ASLR, DEP/NX, Stack Canaries)',
        'Purple-Team Detection Engineering and Patch Verification'
      ],
      edgeCases: [
        'Second-order SQL injection via stored profile fields',
        'HTTP request smuggling across mismatched proxy parsers',
        'JWT algorithm confusion (RS256 to HS256) vulnerabilities'
      ],
      codeLab: [
        '// Constant-Time Secret Comparison (Prevents Timing Attacks)',
        'const crypto = require("crypto");',
        'function safeCompare(inputHex, storedHex) {',
        '  const a = Buffer.from(inputHex, "hex");',
        '  const b = Buffer.from(storedHex, "hex");',
        '  return a.length === b.length && crypto.timingSafeEqual(a, b);',
        '}'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'Mirai botnet demonstrates mass exploitation of default IoT credentials at terabit scale.' },
        { year: '2017', text: 'EternalBlue and WannaCry highlight critical importance of rapid SMB patch management.' },
        { year: '2018', text: 'Spectre and Meltdown expose speculative-execution side channels inside modern CPUs.' },
        { year: '2019', text: 'MITRE ATT&CK becomes the universal taxonomy for adversary tactics and techniques.' },
        { year: '2020', text: 'SolarWinds supply-chain compromise transforms build-pipeline signing (SLSA) standards.' },
        { year: '2021', text: 'Log4Shell (CVE-2021-44228) drives automated SBOM (Software Bill of Materials) adoption.' },
        { year: '2022', text: 'FIDO2 and WebAuthn Passkeys eliminate phishable password authentication.' },
        { year: '2023', text: 'Memory-safe language mandates accelerate migration away from C/C++ in critical parsers.' },
        { year: '2024', text: 'Automated LLM-assisted code auditing uncovers subtle logic flaws at repository scale.' },
        { year: '2025', text: 'Prompt-injection and tool-sandbox isolation become core OWASP AI security benchmarks.' },
        { year: '2026', text: 'Continuous autonomous purple-teaming validates zero-trust policies in real time.' }
      ]
    },
    {
      id: '06',
      aliases: ['6', 'cryptography', 'zero-trust', 'network-defense'],
      track: 'CYBERSECURITY',
      title: 'Applied Cryptography, Network Defense & Zero-Trust',
      summary: '10-page cryptography book covering AES-GCM, ECDH, TLS 1.3 handshakes, Post-Quantum Cryptography (ML-KEM / ML-DSA), and 2016–2026 defense research.',
      nodes: ['TLS 1.3 Handshake', 'ECDH + ML-KEM Key', 'AES-256-GCM Frame', 'Zero-Trust Policy'],
      diagramKind: 'system',
      overview: 'Applied cryptography guarantees confidentiality, integrity, and non-repudiation across hostile networks using mathematically hard problems and authenticated encryption.',
      axioms: [
        'Kerckhoffs Principle: security relies solely on key secrecy',
        'Never reuse a nonce or IV with the same AES-GCM key',
        'Authenticated Encryption with Associated Data (AEAD) over raw CBC'
      ],
      bounds: [
        'AES-256-GCM Security Margin: 256-bit classical / 128-bit Grover',
        'scrypt Memory-Hard KDF: thwarts GPU/ASIC brute-force cracking',
        'TLS 1.3 Full Handshake: 1-RTT latency with Perfect Forward Secrecy'
      ],
      layers: [
        'Symmetric AEAD Ciphers (AES-256-GCM, ChaCha20-Poly1305)',
        'Asymmetric Key Exchange and Signatures (X25519, Ed25519)',
        'Post-Quantum Lattice Standards (NIST FIPS 203 ML-KEM)',
        'Zero-Trust Micro-Segmentation and mTLS Identity'
      ],
      edgeCases: [
        'Nonce reuse breaking GHASH authentication in AES-GCM',
        'Padding oracle attacks on unauthenticated CBC ciphertexts',
        'Harvest-Now-Decrypt-Later risk against classical RSA/ECC'
      ],
      codeLab: [
        '// Authenticated AES-256-GCM Encryption (Node.js Crypto)',
        'const crypto = require("crypto");',
        'function encryptSeal(plaintext, key32) {',
        '  const iv = crypto.randomBytes(12);',
        '  const cipher = crypto.createCipheriv("aes-256-gcm", key32, iv);',
        '  const enc = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);',
        '  return { iv: iv.toString("hex"), tag: cipher.getAuthTag().toString("hex"), data: enc.toString("hex") };',
        '}'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'Automated ACME certificates push global web HTTPS adoption past 50 percent.' },
        { year: '2017', text: 'SHAttered demonstrates first practical collision attack against SHA-1.' },
        { year: '2018', text: 'RFC 8446 standardizes TLS 1.3, removing legacy ciphers and enforcing forward secrecy.' },
        { year: '2019', text: 'WireGuard introduces minimalist, high-speed ChaCha20-Poly1305 kernel VPN tunnels.' },
        { year: '2020', text: 'NIST Zero Trust Architecture (SP 800-207) replaces perimeter-only network firewalls.' },
        { year: '2021', text: 'Zero-Knowledge Proofs (zk-SNARKs / PLONK) scale privacy-preserving verification.' },
        { year: '2022', text: 'NIST selects CRYSTALS-Kyber and Dilithium for Post-Quantum standardization.' },
        { year: '2023', text: 'Hybrid X25519Kyber768 key exchange rolls out across major browsers and CDNs.' },
        { year: '2024', text: 'NIST publishes FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) post-quantum standards.' },
        { year: '2025', text: 'Hardware Security Modules (HSMs) adopt lattice-based firmware signing.' },
        { year: '2026', text: 'End-to-end post-quantum messaging and mTLS become default across enterprise infrastructure.' }
      ]
    },
    {
      id: '07',
      aliases: ['7', 'quantum', 'quantum-computing', 'qubits'],
      track: 'QUANTUM',
      title: 'Quantum Mechanics, Qubits & Quantum Circuits',
      summary: '10-page quantum book covering Hilbert spaces, Bloch sphere rotations, Hadamard/CNOT entanglement, Shor & Grover algorithms, and 2016–2026 QPU milestones.',
      nodes: ['|0> Init State', 'Hadamard (H)', 'CNOT Entangle', 'Z-Basis Measure'],
      diagramKind: 'quantum',
      overview: 'Quantum computing exploits superposition, unitary interference, and multi-qubit entanglement to solve structured algebraic and simulation problems intractable on classical hardware.',
      axioms: [
        'Unit-norm state vector |psi> = alpha|0> + beta|1> with |alpha|^2 + |beta|^2 = 1',
        'All quantum logic gates U are unitary (U†U = I) and reversible',
        'No-Cloning Theorem prohibits copying an arbitrary unknown qubit'
      ],
      bounds: [
        'Grover Unstructured Search: O(sqrt(N)) oracle queries',
        'Quantum Fourier Transform (QFT): O(n^2) gates on n qubits',
        'Surface Code Error Threshold: ~1% physical two-qubit gate error'
      ],
      layers: [
        'Physical Qubit Modalities (Superconducting Transmon, Trapped Ion)',
        'Universal Gate Set ({H, T, CNOT}) and Circuit Transpilation',
        'Quantum Error Correction (Surface Codes, LDPC Codes)',
        'Variational and Fault-Tolerant Quantum Algorithms'
      ],
      edgeCases: [
        'T1 amplitude damping and T2 phase decoherence drift',
        'Cross-talk errors during simultaneous two-qubit CNOT gates',
        'Barren plateaus in deep uninitialized variational ansatze'
      ],
      codeLab: [
        '# Bell State Entanglement Circuit (Qiskit)',
        'from qiskit import QuantumCircuit',
        'qc = QuantumCircuit(2, 2)',
        'qc.h(0)',
        'qc.cx(0, 1)',
        'qc.measure([0, 1], [0, 1])'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'Cloud quantum processors put superconducting qubits online for public circuit experiments.' },
        { year: '2017', text: '7-qubit and 16-qubit processors demonstrate molecular ground-state VQE simulations.' },
        { year: '2018', text: 'John Preskill coins NISQ (Noisy Intermediate-Scale Quantum) era terminology.' },
        { year: '2019', text: '53-qubit Sycamore processor executes random circuit sampling benchmark.' },
        { year: '2020', text: 'Photonic Gaussian boson sampling demonstrates room-temperature optical quantum advantage.' },
        { year: '2021', text: '127-qubit Eagle processor breaks the 100-qubit superconducting integration barrier.' },
        { year: '2022', text: '433-qubit Osprey and dynamic mid-circuit measurement expand real-time feedback.' },
        { year: '2023', text: 'Logical qubit arrays demonstrate below-threshold surface code error suppression.' },
        { year: '2024', text: 'Neutral-atom processors achieve 48+ error-detected logical qubits in reconfigurable tweezers.' },
        { year: '2025', text: 'Quantum LDPC codes reduce physical-to-logical qubit overhead by an order of magnitude.' },
        { year: '2026', text: 'Hybrid quantum-HPC supercomputing centers run error-mitigated chemistry and optimization workloads.' }
      ]
    },
    {
      id: '08',
      aliases: ['8', 'qml', 'quantum-ml', 'noise-prediction'],
      track: 'QUANTUM',
      title: 'Quantum Machine Learning & Noise Mitigation',
      summary: '10-page QML book covering Parameterized Quantum Circuits, Zero-Noise Extrapolation, Readout Error Mitigation, Qiskit Aer noise models, and ML fidelity enhancement.',
      nodes: ['Noisy QPU Counts', 'Feature Extract', 'ML Noise Model', 'Mitigated Value'],
      diagramKind: 'quantum',
      overview: 'Quantum Machine Learning combines classical neural networks with parameterized quantum circuits to predict hardware noise profiles, mitigate readout and gate errors, and enhance expectation accuracy.',
      axioms: [
        'Parameter-Shift Rule computes exact analytical PQC gradients',
        'Depolarizing, thermal relaxation (T1/T2), and readout confusion matrices',
        'Zero-Noise Extrapolation scales unitary folding (U -> U U† U)'
      ],
      bounds: [
        'Readout Calibration Matrix Inversion: O(2^n) or tensored O(n)',
        'Parameter-Shift Gradient Cost: 2 circuit evaluations per parameter',
        'ML Noise Surrogate Inference: under 1 ms classical post-processing'
      ],
      layers: [
        'Classical Feature Encoding (Angle, Amplitude, IQP Embeddings)',
        'Hardware Noise Characterization and Calibration Sweeps',
        'Classical ML Surrogate Models (XGBoost / Neural Predictors)',
        'Error-Mitigated Observable Estimation (ZNE, PEC, M3)'
      ],
      edgeCases: [
        'Exponential concentration (barren plateaus) with global cost functions',
        'Non-Markovian drift invalidating stale calibration matrices',
        'Over-folding circuits past coherence limits during ZNE'
      ],
      codeLab: [
        '# Readout Confusion Matrix Mitigation (Python / NumPy)',
        'import numpy as np',
        'def mitigate_counts(raw_probs, cal_matrix):',
        '    inv_cal = np.linalg.pinv(cal_matrix)',
        '    corrected = np.clip(inv_cal @ raw_probs, 0.0, 1.0)',
        '    return corrected / corrected.sum()'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'Quantum Autoencoders and Quantum Boltzmann Machines establish early QML architectures.' },
        { year: '2017', text: 'Quantum Approximate Optimization Algorithm (QAOA) applied to combinatorial MaxCut graphs.' },
        { year: '2018', text: 'Parameter-Shift Rule enables exact gradient descent on physical quantum hardware.' },
        { year: '2019', text: 'Quantum Kernel Methods map classical data into high-dimensional Hilbert feature spaces.' },
        { year: '2020', text: 'Barren Plateau theorems characterize gradient vanishing in random deep circuits.' },
        { year: '2021', text: 'Matrix-free Measurement Mitigation (M3) scales readout error correction to 100+ qubits.' },
        { year: '2022', text: 'Probabilistic Error Cancellation (PEC) recovers unbiased expectation values on noisy QPUs.' },
        { year: '2023', text: 'Classical ML noise-prediction models outperform static analytical noise extrapolations.' },
        { year: '2024', text: 'Equivariant Quantum Neural Networks preserve problem symmetries to avoid barren plateaus.' },
        { year: '2025', text: 'AI-driven pulse shaping and dynamic decoupling suppress crosstalk in real time.' },
        { year: '2026', text: 'Closed-loop ML quantum error mitigation delivers near-fault-tolerant accuracy on NISQ hardware.' }
      ]
    },
    {
      id: '09',
      aliases: ['9', 'video-pipeline', '4k-8k', 'creator-tech'],
      track: 'CREATOR',
      title: '4K/8K Video Engineering, Codecs & Visual FX Pipeline',
      summary: '10-page media book covering HEVC/AV1 chroma subsampling, HDR10 color spaces, GPU NVENC/VCE hardware encoding, AI super-resolution upscaling, and LUFS mastering.',
      nodes: ['10-Bit Capture', 'Color LUT & FX', 'AV1 / HEVC GPU', '4K HDR Master'],
      diagramKind: 'system',
      overview: 'High-bitrate video engineering balances perceptual visual fidelity, color bit-depth accuracy, and hardware encoder throughput for crisp 4K and 8K delivery.',
      axioms: [
        '10-bit color depth (1.07 billion shades) prevents gradient banding',
        'Rec.709 (SDR) vs. Rec.2020 / PQ (HDR10) transfer functions',
        'Integrated loudness target of -14 LUFS with -1.0 dBTP true peak'
      ],
      bounds: [
        '4K60 10-Bit HEVC Streaming Bitrate: 35–68 Mbps',
        'AV1 Compression Efficiency: ~30% smaller than HEVC at equal VMAF',
        'Timeline Scrub Latency: under 16.6 ms (60 FPS)'
      ],
      layers: [
        'Color Management and Log-to-Rec.709/2020 LUT Pipeline',
        'GPU Compute Shaders, Optical Flow, and AI Super-Resolution',
        'Parametric EQ, De-Essing, and Loudness Normalization',
        'Hardware-Accelerated B-Frame and Two-Pass Rate Control'
      ],
      edgeCases: [
        'Variable Frame Rate (VFR) mobile recordings causing audio drift',
        'Rec.709 gamma shift (1.96 vs 2.4) washing out shadows',
        'Clipping highlights when applying aggressive contrast LUTs'
      ],
      codeLab: [
        '# FFmpeg High-Precision 4K60 10-Bit Mastering Command',
        'ffmpeg -i input.mp4 -c:v libx265 -preset slow -crf 17 -pix_fmt yuv420p10le \\',
        '  -c:a aac -b:a 320k -af loudnorm=I=-14:TP=-1.0:LRA=11 output_4k_master.mp4'
      ].join('\n'),
      decade: [
        { year: '2016', text: '4K60 HDR10 playback becomes mainstream across desktop GPUs and flagship smartphones.' },
        { year: '2017', text: 'HEVC (H.265) hardware decode and encode blocks ship across consumer laptops.' },
        { year: '2018', text: 'Alliance for Open Media finalizes royalty-free AV1 bitstream specification.' },
        { year: '2019', text: 'Real-time GPU optical-flow retiming and neural denoising enter desktop editors.' },
        { year: '2020', text: '10-bit 4:2:2 hardware acceleration eliminates proxy transcoding on thin laptops.' },
        { year: '2021', text: 'Diffusion and ESRGAN super-resolution models upscale legacy footage to crisp 4K.' },
        { year: '2022', text: 'Dual-encoder GPUs cut 4K and 8K AV1 export times in half.' },
        { year: '2023', text: 'Neural voice isolation removes background noise without spectral artifacts.' },
        { year: '2024', text: 'AI depth-map relighting and rotoscoping automate frame-by-frame compositing.' },
        { year: '2025', text: '8K60 real-time neural frame generation and HDR tone-mapping run locally on consumer NPUs.' },
        { year: '2026', text: 'End-to-end generative VFX and perceptual VMAF-guided encoding power solo creator studios.' }
      ]
    },
    {
      id: '10',
      aliases: ['10', 'youtube', 'youtube-growth', 'algorithm'],
      track: 'CREATOR',
      title: 'YouTube Algorithm, Retention & Audience Systems',
      summary: '10-page creator systems book covering neural retrieval and ranking mechanics, CTR + AVD retention curves, Shorts hook engineering, and 2016–2026 platform evolution.',
      nodes: ['Thumbnail & Hook', 'Candidate Pool', 'Neural Ranking', 'Session Watch'],
      diagramKind: 'system',
      overview: 'Modern video discovery engines use two-stage deep neural networks—candidate generation followed by satisfaction-weighted ranking—to match viewer intent with high-retention content.',
      axioms: [
        'Two-stage recommendation: Candidate Generation -> Deep Ranking',
        'First 3 seconds (Shorts) and 15 seconds (Long-form) govern drop-off slope',
        'Viewer satisfaction surveys and re-watch velocity outweigh raw clickbait'
      ],
      bounds: [
        'High-Performing Browse CTR Benchmark: 7%–12%+',
        'Shorts Loop Retention Target: over 95%–110% Average Percentage Viewed',
        'End-Screen and Playlist Session Continuation: +25%–40% channel lift'
      ],
      layers: [
        'Visual Contrast Thumbnail and Curiosity-Gap Title Packaging',
        'Pattern-Interrupt Pacing and Audio-Visual Hook Architecture',
        'Semantic Entity Indexing (Transcripts, Chapters, Multilingual Audio)',
        'Cohort Retention Analytics and A/B Thumbnail Testing'
      ],
      edgeCases: [
        'High CTR with under 15% retention triggering immediate impression suppression',
        'Audience mismatch when mixing unrelated Shorts and Long-form niches',
        'Copyright audio claims demonetizing high-velocity viral uploads'
      ],
      codeLab: [
        '# Retention & Engagement Velocity Score Model (Python)',
        'def discovery_score(ctr, avg_pct_viewed, satisfaction_rate, shares_per_1k):',
        '    return round((ctr * 0.25) + (avg_pct_viewed * 0.40) +',
        '                 (satisfaction_rate * 0.25) + (shares_per_1k * 0.10), 2)'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'Deep Neural Networks for YouTube Recommendations paper formalizes Candidate and Ranking architecture.' },
        { year: '2017', text: 'Demonetization and advertiser-friendly classifiers reshape metadata and content safety rules.' },
        { year: '2018', text: 'Impressions Click-Through Rate (CTR) and Watch Time analytics launch inside YouTube Studio.' },
        { year: '2019', text: 'Satisfaction-weighted survey signals curb sensational clickbait recommendations.' },
        { year: '2020', text: 'Video Chapters and timestamp indexing turn long-form tutorials into structured search answers.' },
        { year: '2021', text: 'YouTube Shorts launches vertical swipe-feed discovery at global scale.' },
        { year: '2022', text: 'Separate Shorts and Long-form recommendation models bridge short-to-long viewer journeys.' },
        { year: '2023', text: 'Multi-language audio tracks allow single videos to rank simultaneously across regional markets.' },
        { year: '2024', text: 'Native A/B/C Thumbnail Test and Compare automates statistical CTR optimization.' },
        { year: '2025', text: 'Auto-dubbing and conversational AI topic research streamline cross-language creator growth.' },
        { year: '2026', text: 'Multimodal frame-level semantic indexing connects specific video moments directly to search queries.' }
      ]
    }
  ];

  const BOUNTY_TOPICS = [
    {
      id: 'B01',
      aliases: ['b01', '11', 'bounty-recon', 'scope'],
      track: 'BOUNTY',
      title: 'Program Scope, Safe Harbor & Recon Automation',
      summary: '10-page bug bounty recon manual covering wildcard vs. fixed scope rules, Certificate Transparency subdomain enumeration, HTTP probing, and JS endpoint extraction.',
      nodes: ['Scope Policy', 'CT Subdomains', 'HTTP Probe', 'JS API Map'],
      diagramKind: 'system',
      overview: 'Bug bounty reconnaissance transforms an authorized root domain into a prioritized map of live endpoints through passive OSINT, Certificate Transparency logs, web archives, and rate-limited active probing.',
      axioms: [
        'Verify program scope and Safe Harbor rules before sending a single active packet',
        'Exhaust passive sources (CT logs, ASN records, historical archives) before active enumeration',
        'Continuous diff-based recon catches newly deployed staging hosts before duplicate reports pile up'
      ],
      bounds: [
        'Probe Concurrency: strictly capped below program RPS limits to avoid WAF IP bans',
        'JS Static Mining: surfaces hidden /api/v* routes, GraphQL operations, and cloud bucket names',
        'Subdomain Takeover Validation: confirms unclaimed CNAME targets without modifying host content'
      ],
      layers: [
        'Stage 1: Allowlist/Denylist Scope and Out-of-Scope Class Parsing',
        'Stage 2: Passive Subdomain, ASN, and Historical Parameter Harvesting',
        'Stage 3: Live HTTP Fingerprinting, Tech Stack, and Status Filtering',
        'Stage 4: JavaScript Bundle Route Extraction and High-Value Target Ranking'
      ],
      edgeCases: [
        'Testing out-of-scope third-party SaaS subdomains risking program suspension',
        'Wildcard DNS (*.target.com) generating false-positive subdomains',
        'Using discovered third-party API keys instead of reporting them safely as proof'
      ],
      codeLab: [
        '// JS Bundle API Route Pattern Scanner (Node.js)',
        'function scanJsEndpoints(code) {',
        '  const rx = /["\'](\\/(?:api|v1|v2|graphql|admin)\\/[a-zA-Z0-9_\\-\\/{}]+)["\']/g;',
        '  const found = new Set();',
        '  let m;',
        '  while ((m = rx.exec(code)) !== null) found.add(m[1]);',
        '  return Array.from(found).sort();',
        '}'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'Certificate Transparency (CT) logs become the primary passive source for subdomain discovery.' },
        { year: '2017', text: 'Headless screenshot utilities let hunters visually triage thousands of hosts rapidly.' },
        { year: '2018', text: 'Historical archive mining uncovers forgotten legacy endpoints and debug parameters.' },
        { year: '2019', text: 'Dangling CNAME subdomain takeovers and public S3 buckets drive major bounty payouts.' },
        { year: '2020', text: 'Composable CLI recon pipelines standardize continuous attack-surface monitoring.' },
        { year: '2021', text: 'Exposed JavaScript source maps reveal undocumented internal REST and GraphQL routes.' },
        { year: '2022', text: 'ASN IP-space scanning and favicon hashing uncover shadow infrastructure outside main domains.' },
        { year: '2023', text: 'Diff-driven alerting engines notify hunters within minutes when new staging hosts appear.' },
        { year: '2024', text: 'WAF fingerprinting and adaptive request jitter prevent probe blocks on mature targets.' },
        { year: '2025', text: 'AI host classification prioritizes complex auth and billing portals over static sites.' },
        { year: '2026', text: 'Platform rules require human-verified scope proof before any automated finding is accepted.' }
      ]
    },
    {
      id: 'B02',
      aliases: ['b02', '12', 'owasp-bounty', 'web-exploitation'],
      track: 'BOUNTY',
      title: 'OWASP Top 10 (2026) Web & API Injection Playbook',
      summary: '10-page exploitation and remediation manual covering SQL/NoSQL/Command Injection, Context-Aware XSS, SSTI, XXE, and OWASP Top 10 (2026).',
      nodes: ['Untrusted Input', 'Parser Context', 'Execution Sink', 'Prepared Fix'],
      diagramKind: 'system',
      overview: 'Injection vulnerabilities occur when untrusted user input reaches an interpreter—such as a SQL engine, browser DOM, template compiler, or XML parser—without context-specific encoding or parameterization.',
      axioms: [
        'Context dictates escaping: HTML body, attribute, JS string, and SQL parameter contexts differ completely',
        'Parameterized queries separate SQL/NoSQL syntax from user data at the protocol level',
        'Blind Out-of-Band (OAST) callbacks verify asynchronous injection safely without data extraction'
      ],
      bounds: [
        'OWASP Top 10 (2026) Alignment: covers Injection, Broken Access Control, and Misconfiguration',
        'Stored XSS Escalation: converts client-side script execution into full session takeover',
        'SSTI Sandbox Escape: identifies server-side template evaluation via mathematical probes'
      ],
      layers: [
        'Entry-Point Fuzzing Across Query, JSON/GraphQL Body, Headers, and File Metadata',
        'Proxy Interception and Differential Timing/Error Analysis',
        'Context-Aware Exploit Verification (SQLi, DOM/Stored XSS, SSTI, Command Injection)',
        'Parameterized Query and Strict CSP Nonce Remediation'
      ],
      edgeCases: [
        'Submitting non-impactful Self-XSS that requires victim to paste code into DevTools',
        'Second-order SQLi where payload is escaped on insert but concatenated during admin export',
        'JSON content-type smuggling bypassing WAF rules written only for form bodies'
      ],
      codeLab: [
        '// Parameterized Query Safe Pattern (Node.js)',
        'async function getUserSafe(db, userId) {',
        '  return db.query("SELECT id, username, role FROM users WHERE id = $1", [userId]);',
        '}'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'DOM-based XSS surges as single-page JavaScript frameworks move rendering to the browser.' },
        { year: '2017', text: 'OWASP Top 10 elevates XXE and Insecure Deserialization to top enterprise risk tiers.' },
        { year: '2018', text: 'Out-of-Band Application Security Testing (OAST) automates blind SQLi and blind XXE confirmation.' },
        { year: '2019', text: 'Server-Side Template Injection (SSTI) in Jinja2, Twig, and Freemarker yields critical RCE payouts.' },
        { year: '2020', text: 'Prototype Pollution in Node.js merges emerges as a high-impact XSS and RCE gadget.' },
        { year: '2021', text: 'Log4Shell JNDI injection demonstrates catastrophic impact of nested expression evaluation.' },
        { year: '2022', text: 'NoSQL operator injection ($ne, $gt, $regex) targets JSON-backed document APIs.' },
        { year: '2023', text: 'GraphQL batching and nested-query injection become standard API bounty checks.' },
        { year: '2024', text: 'Framework auto-escaping curtails basic reflected XSS while complex parser bugs persist.' },
        { year: '2025', text: 'Indirect prompt injection in AI-integrated web apps joins mainstream bounty scopes.' },
        { year: '2026', text: 'OWASP Top 10 (2026) emphasizes Authorization, Supply Chain, and Exceptional Condition safety.' }
      ]
    },
    {
      id: 'B03',
      aliases: ['b03', '13', 'idor-logic', 'access-control'],
      track: 'BOUNTY',
      title: 'Broken Access Control, IDOR & Auth Bypass',
      summary: '10-page testing handbook for Insecure Direct Object References (IDOR), privilege escalation, JWT/OAuth 2.0 flaws, and multi-tenant isolation bugs.',
      nodes: ['Account A & B', 'Token Swap', 'ID Mutation', 'AuthZ Boundary'],
      diagramKind: 'system',
      overview: 'Broken Access Control and IDOR remain the highest-paying bug bounty categories because automated scanners cannot infer user ownership rules, role hierarchies, or multi-tenant boundaries.',
      axioms: [
        'Always test with two distinct accounts (User A and User B) plus an unauthenticated session',
        'Authentication proves WHO you are; Authorization proves WHAT resource you own or may act upon',
        'Enforce server-side ownership checks on every HTTP method (GET, POST, PUT, PATCH, DELETE)'
      ],
      bounds: [
        'Horizontal IDOR: User A reads or modifies User B private data via predictable ID or leaked UUID',
        'Vertical Escalation: standard user invokes /admin/* or elevates role via mass assignment',
        'OAuth / JWT Flaws: redirect_uri bypass or algorithm confusion compromises account tokens'
      ],
      layers: [
        'Multi-Role Account Matrix Setup (Admin, Member, Guest, Unauthenticated)',
        'Object Reference Harvesting (Sequential IDs, UUIDv1 Timestamps, Encoded Cursors)',
        'Method and Endpoint Parity Testing (GET vs. PATCH/DELETE Authorization Drift)',
        'OAuth 2.0 State, PKCE, and JWT Signature Verification Audits'
      ],
      edgeCases: [
        'GET endpoint blocks unauthorized access while PATCH or DELETE on the same ID succeeds',
        'HTTP Parameter Pollution (?id=A&id=B) confusing API gateway vs. backend controller',
        'GraphQL mutations missing object-level authorization checks enforced on REST endpoints'
      ],
      codeLab: [
        '// Strict Object-Level Authorization Guard (Express)',
        'function verifyOwnership(fetchRecord) {',
        '  return async (req, res, next) => {',
        '    const record = await fetchRecord(req.params.id);',
        '    if (!record) return res.status(404).json({ error: "Not found" });',
        '    if (String(record.ownerId) !== String(req.session.user.id)) {',
        '      return res.status(403).json({ error: "Access denied" });',
        '    }',
        '    req.record = record;',
        '    next();',
        '  };',
        '}'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'Predictable numeric IDORs in REST endpoints rank #1 in bug bounty payout volume.' },
        { year: '2017', text: 'JWT none-algorithm and RS256-to-HS256 key-confusion bugs expose token library flaws.' },
        { year: '2018', text: 'OAuth redirect_uri parser bypasses enable one-click account takeovers.' },
        { year: '2019', text: 'Proxy authorization-matrix plugins automate multi-account IDOR replay testing.' },
        { year: '2020', text: 'Mass assignment in JSON APIs lets attackers overwrite role and isAdmin properties.' },
        { year: '2021', text: 'Broken Access Control officially takes the #1 position in the OWASP Top 10.' },
        { year: '2022', text: 'MFA verification bypasses and backup-code brute-force flaws earn critical bounties.' },
        { year: '2023', text: 'Cross-tenant isolation bugs in B2B SaaS platforms command $25k–$100k+ payouts.' },
        { year: '2024', text: 'UUIDv1 node and timestamp leakage exposes non-sequential object references.' },
        { year: '2025', text: 'Fine-grained ReBAC and ABAC policy misconfigurations emerge in complex enterprise APIs.' },
        { year: '2026', text: 'Delegated OAuth and AI-agent token scope confusion becomes a top authorization target.' }
      ]
    },
    {
      id: 'B04',
      aliases: ['b04', '14', 'ssrf-smuggling', 'race-conditions'],
      track: 'BOUNTY',
      title: 'SSRF, Request Smuggling, Cache Poisoning & Race Conditions',
      summary: '10-page guide to Server-Side Request Forgery, DNS rebinding, HTTP/1.1 & HTTP/2 request smuggling, web cache deception, and single-packet race conditions.',
      nodes: ['Edge CDN / Proxy', 'Backend Parser', 'Internal Service', 'Atomic Lock'],
      diagramKind: 'system',
      overview: 'Infrastructure-layer vulnerabilities exploit disagreements between front-end proxies, CDNs, and backend application servers—or sub-millisecond concurrency windows in financial state transitions.',
      axioms: [
        'SSRF defenses must resolve DNS first and block RFC 1918 private and 169.254.169.254 metadata ranges',
        'Front-end proxy and backend server must agree strictly on Content-Length and Transfer-Encoding',
        'Financial balances, coupons, and votes require atomic database transactions or row-level locks'
      ],
      bounds: [
        'HTTP/2 Single-Packet Attack: delivers 20+ concurrent requests within under 1 ms to trigger race conditions',
        'Web Cache Poisoning: unkeyed headers (X-Forwarded-Host) inject XSS into cached public responses',
        'Blind SSRF Detection: confirmed via DNS/HTTP interaction callbacks without touching internal data'
      ],
      layers: [
        'URL Fetcher, Webhook, PDF Generator, and Image Proxy SSRF Auditing',
        'CL.TE / TE.CL / H2.CL Desynchronization and Request Smuggling Probes',
        'Unkeyed Header and Cache-Key Normalization Poisoning Analysis',
        'Concurrent Multi-Threaded Race Condition Stress Testing'
      ],
      edgeCases: [
        'DNS rebinding switching a public domain IP to 127.0.0.1 between validation and HTTP fetch',
        'HTTP redirects (302) bypassing initial URL allowlist checks in server-side HTTP clients',
        'Web cache deception tricking CDNs into caching /profile/nonexistent.css as static assets'
      ],
      codeLab: [
        '// DNS-Safe SSRF Guard (Blocks Private & Link-Local IPv4 Ranges)',
        'const dns = require("dns").promises;',
        'async function validateTargetHost(urlStr) {',
        '  const u = new URL(urlStr);',
        '  if (u.protocol !== "https:") throw new Error("HTTPS required");',
        '  const res = await dns.lookup(u.hostname);',
        '  if (/^(10\\.|127\\.|169\\.254\\.|192\\.168\\.|172\\.(1[6-9]|2\\d|3[01])\\.)/.test(res.address)) {',
        '    throw new Error("Blocked internal IP");',
        '  }',
        '  return res.address;',
        '}'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'Server-Side Request Forgery (SSRF) via image-fetchers and webhooks gains widespread recognition.' },
        { year: '2017', text: 'DNS rebinding bypasses naive hostname blacklists in cloud webhook integrations.' },
        { year: '2018', text: 'Practical Web Cache Poisoning via unkeyed HTTP headers compromises high-traffic portals.' },
        { year: '2019', text: 'HTTP Request Smuggling (CL.TE / TE.CL) resurgence triggers critical CDN and proxy patches.' },
        { year: '2020', text: 'Web Cache Deception exposes authenticated user profiles on misconfigured edge caches.' },
        { year: '2021', text: 'SSRF enters the OWASP Top 10 as a dedicated risk category (#10).' },
        { year: '2022', text: 'HTTP/2 downgrade request smuggling (H2.CL / H2.TE) bypasses modern front-end proxies.' },
        { year: '2023', text: 'Single-packet HTTP/2 race condition technique turns theoretical TOCTOU bugs into reliable exploits.' },
        { year: '2024', text: 'Browser-powered desync attacks extend request smuggling to client-side connection pools.' },
        { year: '2025', text: 'Cloud IMDSv2 adoption curbs metadata SSRF while internal microservice SSRF remains high-impact.' },
        { year: '2026', text: 'Strict HTTP/2 end-to-end framing and atomic ledger locks harden modern API gateways.' }
      ]
    },
    {
      id: 'B05',
      aliases: ['b05', '15', 'mobile-bounty', 'android-apk'],
      track: 'BOUNTY',
      title: 'Android APK & Mobile Client Reverse Engineering',
      summary: '10-page mobile bug bounty manual covering APK decompilation, AndroidManifest.xml exported components, deep-link hijacking, WebView JS bridges, and certificate pinning.',
      nodes: ['APK Package', 'Manifest & DEX', 'Deep Link / IPC', 'Backend API'],
      diagramKind: 'system',
      overview: 'Mobile applications frequently ship embedded API endpoints, exported IPC components, custom URI schemes, and WebView bridges that expose backend services beyond the web UI.',
      axioms: [
        'Never store static secret keys, private tokens, or signing salts inside client APK binaries',
        'Every exported Activity, Service, Receiver, and ContentProvider is reachable by malicious local apps',
        'WebView addJavascriptInterface and setAllowFileAccess must be restricted to trusted HTTPS origins'
      ],
      bounds: [
        'Static APK Audit: inspects AndroidManifest.xml, strings.xml, and decompiled smali/Java classes',
        'Dynamic Traffic Interception: inspects mobile API calls via user-installed proxy CA in debug builds',
        'Deep-Link and Intent Redirection: tests custom schemes (myapp://) for OAuth token or file theft'
      ],
      layers: [
        'APK Unpacking and Resource/Manifest Inspection',
        'Decompiled DEX Static Analysis for Hardcoded Endpoints and Secrets',
        'Exported Component, ContentProvider, and Custom URI Scheme Testing',
        'Mobile API Token Lifecycle and Certificate Pinning Verification'
      ],
      edgeCases: [
        'Reporting hardcoded public Firebase or Maps keys that are intentionally client-side and restricted',
        'Exported WebView Activity loading arbitrary attacker-supplied URLs with session cookies',
        'Insecure FileProvider paths exposing internal app databases to third-party intents'
      ],
      codeLab: [
        '<!-- Secure AndroidManifest.xml Component Hardening -->',
        '<activity',
        '    android:name=".InternalWebViewActivity"',
        '    android:exported="false" />'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'OWASP Mobile Top 10 highlights Insecure Data Storage and Insecure Communication.' },
        { year: '2017', text: 'Android 7.0+ stops trusting user-installed CA certificates by default via Network Security Config.' },
        { year: '2018', text: 'Dynamic instrumentation frameworks (Frida) revolutionize runtime mobile security testing.' },
        { year: '2019', text: 'Exported ContentProvider path-traversal bugs expose local SQLite databases across apps.' },
        { year: '2020', text: 'Deep-link OAuth hijacking via custom URI schemes triggers Android App Links verification.' },
        { year: '2021', text: 'Android 12 enforces explicit android:exported declarations on all intent-filter components.' },
        { year: '2022', text: 'Automated secret scanning uncovers exposed cloud tokens inside public Play Store APKs.' },
        { year: '2023', text: 'WebView JavaScript bridge RCE and cross-origin cookie leaks draw high mobile bounties.' },
        { year: '2024', text: 'Hardware-backed Keystore and Play Integrity API raise the bar against token extraction.' },
        { year: '2025', text: 'Cross-platform Flutter and React Native bundle reversing becomes standard mobile recon.' },
        { year: '2026', text: 'Passkey and Credential Manager integration eliminates legacy mobile password storage flaws.' }
      ]
    },
    {
      id: 'B06',
      aliases: ['b06', '16', 'cvss-triage', 'poc-reporting'],
      track: 'BOUNTY',
      title: 'CVSS v4.0 Scoring, Reproducible PoCs & Triager Reporting',
      summary: '10-page guide to deterministic Proof-of-Concept reproduction, CVSS v4.0 vector scoring, clear remediation writing, and maximizing valid payout acceptance.',
      nodes: ['Reproduce Bug', 'CVSS 4.0 Score', 'Minimal PoC', 'Bounty Payout'],
      diagramKind: 'system',
      overview: 'A vulnerability earns a bounty only when a security triager can reproduce it deterministically on the first try and verify concrete security impact without production disruption.',
      axioms: [
        'Human-verify every step: unverified automated or LLM-generated claims incur platform penalties',
        'Demonstrate minimal, non-destructive proof (such as reading your own test Account B record)',
        'Provide exact HTTP request/response pairs, affected asset, impact scenario, and code fix'
      ],
      bounds: [
        'CVSS v4.0 Precision: evaluates Base, Threat, Environmental, and Supplemental impact metrics',
        'Reproducibility Standard: single-command curl or numbered step-by-step reproduction',
        'Signal-to-Noise Ratio: high valid acceptance rate unlocks private invite-only programs'
      ],
      layers: [
        'Root-Cause Isolation and Minimal Non-Destructive PoC Construction',
        'Objective CVSS v4.0 Vector Calculation and Business-Impact Framing',
        'Redacted Screenshot, HTTP Log, and Scope-Verification Packaging',
        'Responsive Triage Collaboration and Patch Retest Confirmation'
      ],
      edgeCases: [
        'Submitting raw AI-written reports with hallucinated endpoints or non-working payloads',
        'Over-inflating CVSS severity scores, delaying triage acceptance',
        'Filing separate reports for identical root-cause bugs instead of grouping cleanly'
      ],
      codeLab: [
        '// Triager-Ready Report Builder (Markdown)',
        'function buildBountySubmission(data) {',
        '  return [',
        '    "# " + data.title,',
        '    "**Severity:** " + data.cvss + " | **Asset:** " + data.endpoint,',
        '    "## Reproduction Steps\\n" + data.steps.join("\\n"),',
        '    "## Security Impact\\n" + data.impact,',
        '    "## Remediation\\n" + data.fix',
        '  ].join("\\n\\n");',
        '}'
      ].join('\n'),
      decade: [
        { year: '2016', text: 'Coordinated Vulnerability Disclosure (CVD) timelines standardize across enterprise programs.' },
        { year: '2017', text: 'Safe Harbor clauses legally protect good-faith hunters testing authorized scopes.' },
        { year: '2018', text: 'Reputation-based private invites reward researchers with high valid-report ratios.' },
        { year: '2019', text: 'Triage response and payout SLAs bring predictability to full-time bug hunting.' },
        { year: '2020', text: 'Minimal curl and containerized PoCs eliminate environment-mismatch triage delays.' },
        { year: '2021', text: 'Critical cloud and supply-chain bugs push single-report payouts past $100,000.' },
        { year: '2022', text: 'Paid patch-retesting programs compensate hunters for verifying deployed fixes.' },
        { year: '2023', text: 'FIRST publishes CVSS v4.0 with finer granularity for user interaction and downstream impact.' },
        { year: '2024', text: 'Programs enforce strict anti-spam rules against unverified AI-generated submissions.' },
        { year: '2025', text: 'CVSS v4.0 calculators and mandatory impact proofs become standard across platforms.' },
        { year: '2026', text: 'Strict human-validation rules reward reproducible, well-scoped findings with faster payouts.' }
      ]
    }
  ];

  const BUILT_DASHBOARD = DASHBOARD_TOPICS.map(item => Object.assign({}, item, { chapters: createTenPages(item) }));
  const BUILT_BOUNTY = BOUNTY_TOPICS.map(item => Object.assign({}, item, { chapters: createTenPages(item) }));

  const TOPIC_MAP = {};
  BUILT_DASHBOARD.concat(BUILT_BOUNTY).forEach(book => {
    TOPIC_MAP[book.id.toLowerCase()] = book;
    TOPIC_MAP[book.id] = book;
    if (!isNaN(Number(book.id))) {
      TOPIC_MAP[String(Number(book.id))] = book;
    }
    book.aliases.forEach(al => {
      TOPIC_MAP[al.toLowerCase()] = book;
    });
  });

  function renderChapterHtml(ch) {
    const boxesHtml = (ch.gfgBoxes || []).map(box => [
      '<div class="bh-gfg-box">',
      '<h4>' + esc(box.title) + '</h4>',
      '<ul>' + box.items.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul>',
      '</div>'
    ].join('')).join('');

    const decadeHtml = (ch.decade || []).map(d => [
      '<div class="bh-decade-item">',
      '<div class="bh-decade-year">' + esc(d.year) + '</div>',
      '<div style="color:#cbd5e1;font-size:0.9rem;line-height:1.6;">' + esc(d.text) + '</div>',
      '</div>'
    ].join('')).join('');

    return [
      '<article class="bh-chapter-card">',
      '<span class="bh-chapter-kicker">' + esc(ch.num) + '</span>',
      '<h2 class="bh-chapter-title">' + esc(ch.title) + '</h2>',
      '<p class="bh-chapter-prose">' + esc(ch.prose) + '</p>',
      ch.diagram || '',
      '<div class="bh-gfg-grid">' + boxesHtml + '</div>',
      '<pre class="bh-code-slab"><code>' + esc(ch.code || '') + '</code></pre>',
      '<h3 style="color:#f8fafc;font-size:1.05rem;margin:20px 0 10px 0;">10-Year Research & Industry Milestones (2016–2026)</h3>',
      '<div class="bh-decade-list">' + decadeHtml + '</div>',
      '</article>'
    ].join('');
  }

  function mountReader(host, books, options) {
    if (!host || !books || !books.length) return;
    const opts = options || {};
    let activeBookIdx = 0;
    let activeChIdx = 0;
    let showFullBook = false;
    let searchQuery = '';

    function draw() {
      const book = books[activeBookIdx] || books[0];
      const chapters = book.chapters || [];

      const bookTabsHtml = books.length > 1
        ? '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">' + books.map((b, idx) => [
            '<button type="button" class="bh-toc-btn ' + (idx === activeBookIdx ? 'active' : '') + '" data-bh-book="' + idx + '" style="flex:1 1 230px;">',
            '<span class="bh-toc-pages">VOLUME ' + esc(b.id) + ' · 10 PAGES</span>',
            esc(b.title),
            '</button>'
          ].join('')).join('') + '</div>'
        : '';

      const filtered = chapters
        .map((ch, idx) => ({ ch, idx }))
        .filter(entry => {
          if (!searchQuery) return true;
          const hay = (entry.ch.num + ' ' + entry.ch.title + ' ' + entry.ch.prose + ' ' + JSON.stringify(entry.ch.gfgBoxes) + ' ' + JSON.stringify(entry.ch.decade)).toLowerCase();
          return hay.indexOf(searchQuery) !== -1;
        });

      const tocHtml = filtered.map(entry => [
        '<button type="button" class="bh-toc-btn ' + (!showFullBook && entry.idx === activeChIdx ? 'active' : '') + '" data-bh-ch="' + entry.idx + '">',
        esc(entry.ch.title),
        '<span class="bh-toc-pages">' + esc(entry.ch.num) + '</span>',
        '</button>'
      ].join('')).join('');

      const visible = showFullBook
        ? filtered.map(x => x.ch)
        : (chapters[activeChIdx] ? [chapters[activeChIdx]] : []);

      const backBtnHtml = opts.showBackButton
        ? '<a href="/dashboard.html" class="bh-toc-btn" style="text-decoration:none;font-weight:600;">← Back to Dashboard</a>'
        : '';

      host.innerHTML = [
        '<section class="section-banner" style="margin-bottom:16px;">',
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">',
        '<div>',
        '<span class="bh-chapter-kicker">' + esc(opts.kicker || ('MODULE ' + book.id + ' · ' + book.track + ' · 10-PAGE EDITION')) + '</span>',
        '<h1 style="margin:6px 0 8px 0;color:#f8fafc;font-size:1.75rem;">' + esc(opts.heading || book.title) + '</h1>',
        '<p style="margin:0;color:#94a3b8;max-width:820px;line-height:1.6;">' + esc(book.summary) + '</p>',
        '</div>',
        backBtnHtml,
        '</div>',
        bookTabsHtml,
        '</section>',
        '<div class="bh-book-shell">',
        '<aside class="bh-book-toc">',
        '<div class="bh-toc-meta"><span>Volume ' + esc(book.id) + '</span><span>10 Pages</span></div>',
        '<input type="search" id="bh-reader-search" class="bh-book-search" placeholder="Search pages, 2016–2026..." value="' + esc(searchQuery) + '" />',
        '<button type="button" id="bh-reader-toggle" class="bh-toc-btn ' + (showFullBook ? 'active' : '') + '" style="width:100%;margin-bottom:10px;text-align:center;">',
        showFullBook ? 'Viewing All 10 Pages' : 'Read All 10 Pages Together',
        '</button>',
        '<div class="bh-toc-list">' + (tocHtml || '<div style="color:#94a3b8;font-size:0.85rem;">No matching pages.</div>') + '</div>',
        '</aside>',
        '<div class="bh-book-volume">',
        visible.map(renderChapterHtml).join(''),
        !showFullBook
          ? '<div class="bh-book-pager">' +
              '<button type="button" id="bh-reader-prev" class="bh-toc-btn" ' + (activeChIdx === 0 ? 'disabled' : '') + '>← Previous Page</button>' +
              '<span style="color:#94a3b8;font-size:0.84rem;">Page ' + (activeChIdx + 1) + ' of ' + chapters.length + '</span>' +
              '<button type="button" id="bh-reader-next" class="bh-toc-btn" ' + (activeChIdx >= chapters.length - 1 ? 'disabled' : '') + '>Next Page →</button>' +
            '</div>'
          : '',
        '</div>',
        '</div>'
      ].join('');

      host.querySelectorAll('[data-bh-book]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeBookIdx = Number(btn.dataset.bhBook) || 0;
          activeChIdx = 0;
          showFullBook = false;
          draw();
        });
      });

      const searchEl = document.getElementById('bh-reader-search');
      if (searchEl) {
        searchEl.addEventListener('input', e => {
          searchQuery = e.target.value.toLowerCase().trim();
          draw();
          const restored = document.getElementById('bh-reader-search');
          if (restored) {
            restored.focus();
            restored.setSelectionRange(restored.value.length, restored.value.length);
          }
        });
      }

      const toggleBtn = document.getElementById('bh-reader-toggle');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          showFullBook = !showFullBook;
          draw();
        });
      }

      host.querySelectorAll('[data-bh-ch]').forEach(btn => {
        btn.addEventListener('click', () => {
          showFullBook = false;
          activeChIdx = Number(btn.dataset.bhCh) || 0;
          draw();
        });
      });

      const prevBtn = document.getElementById('bh-reader-prev');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (activeChIdx > 0) {
            activeChIdx -= 1;
            draw();
          }
        });
      }

      const nextBtn = document.getElementById('bh-reader-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (activeChIdx < chapters.length - 1) {
            activeChIdx += 1;
            draw();
          }
        });
      }
    }

    draw();
  }

  window.BH_TOPICS = BUILT_DASHBOARD;
  window.BH_BOUNTY_TOPICS = BUILT_BOUNTY;
  window.BH_TOPIC_MAP = TOPIC_MAP;
  window.BHBookReader = { mountReader };
})();
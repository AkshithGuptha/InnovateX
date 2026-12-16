export const ISSUES = [
  {
    id: 1,
    number: '01',
    title: 'The AI Frontier',
    subtitle: 'Autonomous Agents, Reasoning Models & Human Alignment',
    date: 'Fall 2026',
    pages: 84,
    featured: true,
    accent: '#3B82F6',
    gradient: 'linear-gradient(135deg, #1E3A8A 0%, #0F172A 60%, #1E1B4B 100%)',
    desc: 'Exploring how reasoning-first AI systems are reshaping scientific research, software engineering, and everyday human decision-making.',
    editorsNote:
      'In our inaugural volume, we look past the hype cycle to examine the real architectural breakthroughs enabling reliable autonomous systems—and the ethical guardrails society must build alongside them.',
    highlights: [
      'The Ethics of Autonomous Systems',
      'Inside Multimodal Reasoning Pipelines',
      'University Labs Leading Open Weights Research'
    ],
    toc: [
      { chapter: '01', title: 'The Ethics of Autonomous Systems', author: 'Dr. Sarah Chen', articleId: 1 },
      { chapter: '02', title: 'Neuro-Symbolic Architectures in 2026', author: 'Dr. Alice Morgan', articleId: 4 },
      { chapter: '03', title: 'Edge Inference on Sub-Watt Silicon', author: 'Marcus Johnson', articleId: null }
    ]
  },
  {
    id: 2,
    number: '02',
    title: 'Sustainable Tech',
    subtitle: 'Grid-Scale Storage, Circular Materials & Climate Hardware',
    date: 'Winter 2026',
    pages: 76,
    featured: false,
    accent: '#10B981',
    gradient: 'linear-gradient(135deg, #065F46 0%, #0F172A 65%, #064E3B 100%)',
    desc: 'Innovations in green engineering, solid-state batteries, and carbon-negative materials built for a warming planet.',
    editorsNote:
      'Decarbonizing heavy industry requires breakthroughs in chemistry and materials science. Issue 02 spotlights student and faculty teams turning lab prototypes into deployable climate hardware.',
    highlights: [
      'Materials of the Future: Graphene & Beyond',
      'Direct Air Capture at Campus Pilot Scale',
      'Designing Repairable Consumer Electronics'
    ],
    toc: [
      { chapter: '01', title: 'Materials of the Future', author: 'James Wilson', articleId: 2 },
      { chapter: '02', title: 'Solid-State Electrolytes Without Cobalt', author: 'Priya Nair', articleId: 5 },
      { chapter: '03', title: 'Microgrids for Resilient Campuses', author: 'David Chen', articleId: null }
    ]
  },
  {
    id: 3,
    number: '03',
    title: 'Quantum Leap',
    subtitle: 'Fault-Tolerant Qubits, Post-Quantum Crypto & Photonics',
    date: 'Spring 2027',
    pages: 92,
    featured: false,
    accent: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #4C1D95 0%, #0F172A 65%, #312E81 100%)',
    desc: 'Demystifying logical qubits, error-correction thresholds, and practical quantum simulation in chemistry and cryptography.',
    editorsNote:
      'With logical error rates finally dropping below physical thresholds, quantum computing is transitioning from physics curiosity to specialized accelerator. Here is your roadmap to the decade ahead.',
    highlights: [
      'Error Correction Below Threshold',
      'CRISPR & Quantum Molecular Folding',
      'Preparing Infrastructure for Post-Quantum TLS'
    ],
    toc: [
      { chapter: '01', title: 'CRISPR and the Next Generation', author: 'Elena Rodriguez', articleId: 3 },
      { chapter: '02', title: 'Topological Qubits Explained', author: 'Dr. Liam Patel', articleId: 6 },
      { chapter: '03', title: 'Zero-Trust Post-Quantum Migration', author: 'Marcus Johnson', articleId: null }
    ]
  }
];

export const ARTICLES = [
  {
    id: 1,
    issueId: 1,
    category: 'Artificial Intelligence',
    readTime: '5 min read',
    date: 'Oct 14, 2026',
    title: 'The Ethics of Autonomous Systems',
    excerpt:
      'As AI systems take on more decision-making roles, how do we ensure they align with human values and verifiable safety standards?',
    author: 'Dr. Sarah Chen',
    authorRole: 'AI Policy Fellow',
    accent: '#3B82F6',
    takeaways: [
      'Auditable decision logs are becoming mandatory in high-stakes clinical and financial deployments.',
      'Alignment requires continuous red-teaming rather than one-time pre-release benchmarks.',
      'Human-in-the-loop escalation must remain effortless and transparent.'
    ],
    body: [
      'Across hospitals, power grids, and logistics hubs, software systems are shifting from passive tools that await explicit instructions to goal-directed agents capable of planning multi-step actions. This transition promises remarkable gains in speed and reliability, yet it introduces a profound governance challenge: when an autonomous workflow fails, accountability often evaporates across layers of model weights and third-party APIs.',
      'Researchers working on verifiable alignment argue that interpretability cannot be bolted on after deployment. Instead, next-generation architectures expose structured reasoning traces, confidence bounds, and deterministic policy gates before executing irreversible operations. By separating creative synthesis from strict rule verification, engineering teams gain both capability and predictability.',
      'Equally important is participatory design. Technical benchmarks alone rarely capture cultural nuance, edge-case fairness, or institutional context. Universities and open-research consortiums are uniquely positioned to convene engineers, ethicists, and domain practitioners to establish shared safety standards before autonomous systems become invisible civic infrastructure.'
    ]
  },
  {
    id: 2,
    issueId: 2,
    category: 'Engineering',
    readTime: '8 min read',
    date: 'Nov 02, 2026',
    title: 'Materials of the Future',
    excerpt:
      'Graphene composites and metamaterials are unlocking ultra-light airframes, rapid-charging cells, and self-healing structures.',
    author: 'James Wilson',
    authorRole: 'Materials Correspondent',
    accent: '#10B981',
    takeaways: [
      'Roll-to-roll manufacturing has cut defect rates in layered graphene sheets by over 60%.',
      'Acoustic and thermal metamaterials enable passive cooling without moving parts.',
      'Bio-derived polymers now rival petroleum plastics in tensile durability.'
    ],
    body: [
      'For decades, atomically thin carbon lattices existed primarily in pristine university cleanrooms, constrained by microscopic yields and prohibitive costs. Recent advances in chemical vapor deposition and roll-to-roll transfer have finally pushed graphene-reinforced composites into commercial battery anodes and aerospace structural panels.',
      'Simultaneously, computational materials discovery has compressed the timeline between hypothesis and synthesis. Generative crystal-structure models screen millions of candidate alloys overnight, prioritizing non-toxic, earth-abundant elements over scarce critical minerals.',
      'The next decade of mechanical and civil engineering will be defined not just by stronger alloys, but by programmable matter—materials engineered at the micro-lattice level to absorb impact, channel heat away from dense compute clusters, and signal structural fatigue long before failure.'
    ]
  },
  {
    id: 3,
    issueId: 3,
    category: 'Biotech',
    readTime: '6 min read',
    date: 'Nov 19, 2026',
    title: 'CRISPR and the Next Generation',
    excerpt:
      'Prime editing and AI-guided protein design are moving genetic medicine from rare-disease trials toward programmable therapeutics.',
    author: 'Elena Rodriguez',
    authorRole: 'Bioengineering Editor',
    accent: '#8B5CF6',
    takeaways: [
      'Base and prime editors avoid double-strand DNA breaks, sharply reducing off-target edits.',
      'Lipid nanoparticle delivery systems now target extra-hepatic tissues with greater precision.',
      'In-silico protein folding accelerates custom enzyme engineering.'
    ],
    body: [
      'The first wave of CRISPR therapies proved that editing a single flawed genetic locus could functionally cure devastating blood disorders. Yet early Cas9 nucleases functioned like molecular scissors—effective at cutting DNA, but dependent on cellular repair pathways that could introduce unintended insertions or deletions.',
      'Today, prime editing and epigenome modulators act more like a molecular word processor, rewriting individual base pairs or dialing gene expression up and down without severing the double helix. Paired with machine-learning models that predict guide-RNA specificity across diverse human genomes, clinicians can tailor edits with unprecedented precision.',
      'The remaining frontier is delivery. Innovations in engineered viral capsids and tissue-tropic lipid nanoparticles are opening pathways to neuromuscular, pulmonary, and metabolic conditions—bringing programmable biology to millions more patients.'
    ]
  },
  {
    id: 4,
    issueId: 1,
    category: 'Artificial Intelligence',
    readTime: '7 min read',
    date: 'Oct 28, 2026',
    title: 'Neuro-Symbolic Architectures in 2026',
    excerpt:
      'Why combining neural pattern recognition with formal symbolic solvers is cracking hard verification and scientific discovery tasks.',
    author: 'Dr. Alice Morgan',
    authorRole: 'Editor-in-Chief',
    accent: '#3B82F6',
    takeaways: [
      'Purely statistical models struggle with exact multi-step mathematical invariants.',
      'Neural proposers paired with formal proof checkers eliminate silent hallucinations.',
      'Hybrid pipelines excel at compiler optimization and molecular synthesis planning.'
    ],
    body: [
      'Large neural networks possess an uncanny intuition for unstructured data, yet intuition alone falters when a single misplaced sign invalidates an entire theorem or circuit layout. Neuro-symbolic systems resolve this tension by pairing a neural proposer with a deterministic symbolic verifier.',
      'In automated theorem proving and hardware verification, the neural component narrows an astronomical search space down to plausible lemmas, while the formal kernel checks every logical step with mathematical certainty. When a step fails, the verifier returns structured counterexamples that guide the next iteration.',
      'This closed feedback loop turns brittle generation into reliable engineering—unlocking AI co-pilots that chemists, aerospace engineers, and systems programmers can verify rather than merely trust.'
    ]
  },
  {
    id: 5,
    issueId: 2,
    category: 'Engineering',
    readTime: '6 min read',
    date: 'Dec 03, 2026',
    title: 'Solid-State Electrolytes Without Cobalt',
    excerpt:
      'Ceramic and sulfide solid electrolytes are pushing energy density past 450 Wh/kg while eliminating thermal runaway risks.',
    author: 'Priya Nair',
    authorRole: 'Energy Systems Fellow',
    accent: '#10B981',
    takeaways: [
      'Sodium-ion and cobalt-free cathodes dramatically lower supply-chain bottlenecks.',
      'Interface pressure engineering prevents lithium dendrite propagation.',
      'Sub-12-minute fast charging is now demonstrated across 1,500+ test cycles.'
    ],
    body: [
      'Liquid organic electrolytes powered the first thirty years of portable electronics and electric vehicles, but their flammability and narrow temperature window constrain how tightly cells can be packed. Replacing liquids with dense ceramic or argyrodite sulfide separators changes the safety equation fundamentally.',
      'Historically, solid-state prototypes suffered from microscopic voids forming at the electrode interface during repeated charge cycles. New compliant composite interlayers maintain uniform contact pressure, sustaining rapid ion transport even in sub-zero conditions.',
      'Combined with cobalt-free and sodium-based chemistries, next-generation cells promise lighter regional electric aircraft, safer grid storage, and resilient supply chains.'
    ]
  },
  {
    id: 6,
    issueId: 3,
    category: 'Quantum',
    readTime: '9 min read',
    date: 'Dec 11, 2026',
    title: 'Topological Qubits Explained',
    excerpt:
      'How braiding non-Abelian quasiparticles encodes quantum information into global geometry rather than fragile local states.',
    author: 'Dr. Liam Patel',
    authorRole: 'Quantum Physics Contributor',
    accent: '#8B5CF6',
    takeaways: [
      'Topological protection shields quantum states from local electromagnetic noise.',
      'Fewer physical qubits are needed per logical qubit compared to surface codes.',
      'Cryogenic control electronics are moving closer to the quantum processor plane.'
    ],
    body: [
      'Conventional superconducting and trapped-ion qubits store information in delicate local energy levels or spin states, leaving them vulnerable to stray thermal vibrations and electromagnetic fluctuations. Scaling them to millions of physical qubits imposes immense wiring and cryogenic overhead.',
      'Topological quantum computing takes a radically different approach: encoding information across pairs of exotic quasiparticles whose state depends only on the global topology of how their worldlines braid around one another. Local perturbations cannot easily alter a global knot.',
      'While fabricating ultra-clean semiconductor-superconductor heterostructures remains demanding, recent milestone demonstrations of parity readout and stabilized Majorana zero modes mark a decisive step toward compact, fault-tolerant quantum processors.'
    ]
  }
];

export const TEAM_MEMBERS = [
  {
    id: 1,
    name: 'Dr. Alice Morgan',
    role: 'Editor-in-Chief',
    initials: 'AM',
    beat: 'AI Systems & Research Strategy',
    bio: 'Leads editorial direction and peer-reviewed technology features across partner university labs.',
    email: 'alice.morgan@innovatex.edu',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com'
  },
  {
    id: 2,
    name: 'David Chen',
    role: 'Managing Editor',
    initials: 'DC',
    beat: 'Climate Hardware & Operations',
    bio: 'Coordinates print-digital releases, contributor fellowships, and campus innovation summits.',
    email: 'david.chen@innovatex.edu',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com'
  },
  {
    id: 3,
    name: 'Sarah Jenkins',
    role: 'Lead Designer',
    initials: 'SJ',
    beat: 'Editorial Typography & Data Viz',
    bio: 'Crafts InnovateX visual identity, interactive graphics, and cover art direction.',
    email: 'sarah.jenkins@innovatex.edu',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com'
  },
  {
    id: 4,
    name: 'Marcus Johnson',
    role: 'Technical Editor',
    initials: 'MJ',
    beat: 'Systems, Silicon & Security',
    bio: 'Vets technical benchmarks, reproducible code supplements, and hardware deep dives.',
    email: 'marcus.johnson@innovatex.edu',
    linkedin: 'https://linkedin.com',
    twitter: 'https://x.com'
  }
];

// ============================================
// LMSDoors V2 — Curriculum Data Layer
// Unified subject→chapter→topic structure
// Powers: Missions, Notes, Flashcards, Questions
// ============================================

export const SUBJECTS = {
  physics: {
    id: 'physics', name: 'Physics', icon: '⚛️', color: '#8B5CF6',
    bg: '#EDE8FD', exam: ['jee', 'neet', 'sat'],
    chapters: [
      {
        id: 'ph-mech-01', name: 'Units & Measurements', difficulty: 'Easy',
        estimatedMinutes: 45, weightage: 2,
        topics: [
          { id: 'ph-mech-01-01', name: 'SI Units & Dimensional Analysis', type: 'concept' },
          { id: 'ph-mech-01-02', name: 'Significant Figures & Errors', type: 'concept' },
          { id: 'ph-mech-01-03', name: 'Dimensional Formulae', type: 'application' },
        ],
        formulas: ['[M^a L^b T^c]', 'Δx/x × 100 = % error'],
        prerequisites: [],
      },
      {
        id: 'ph-mech-02', name: 'Motion in a Straight Line', difficulty: 'Easy',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ph-mech-02-01', name: 'Distance, Displacement & Speed', type: 'concept' },
          { id: 'ph-mech-02-02', name: 'Equations of Motion', type: 'concept' },
          { id: 'ph-mech-02-03', name: 'Relative Motion', type: 'application' },
          { id: 'ph-mech-02-04', name: 'Graphs of Motion', type: 'application' },
        ],
        formulas: ['v = u + at', 's = ut + ½at²', 'v² = u² + 2as'],
        prerequisites: ['ph-mech-01'],
      },
      {
        id: 'ph-mech-03', name: 'Motion in a Plane', difficulty: 'Medium',
        estimatedMinutes: 75, weightage: 3,
        topics: [
          { id: 'ph-mech-03-01', name: 'Vectors & Scalars', type: 'concept' },
          { id: 'ph-mech-03-02', name: 'Projectile Motion', type: 'application' },
          { id: 'ph-mech-03-03', name: 'Circular Motion', type: 'application' },
        ],
        formulas: ['R = u²sin2θ/g', 'H = u²sin²θ/2g', 'a_c = v²/r'],
        prerequisites: ['ph-mech-02'],
      },
      {
        id: 'ph-mech-04', name: 'Laws of Motion', difficulty: 'Medium',
        estimatedMinutes: 90, weightage: 5,
        topics: [
          { id: 'ph-mech-04-01', name: "Newton's Three Laws", type: 'concept' },
          { id: 'ph-mech-04-02', name: 'Free Body Diagrams', type: 'application' },
          { id: 'ph-mech-04-03', name: 'Friction', type: 'application' },
          { id: 'ph-mech-04-04', name: 'Circular Motion Problems', type: 'application' },
        ],
        formulas: ['F = ma', 'f = μN', 'F_net = Σ F_i'],
        prerequisites: ['ph-mech-03'],
      },
      {
        id: 'ph-mech-05', name: 'Work, Energy & Power', difficulty: 'Medium',
        estimatedMinutes: 75, weightage: 4,
        topics: [
          { id: 'ph-mech-05-01', name: 'Work-Energy Theorem', type: 'concept' },
          { id: 'ph-mech-05-02', name: 'Potential & Kinetic Energy', type: 'concept' },
          { id: 'ph-mech-05-03', name: 'Conservation of Energy', type: 'application' },
          { id: 'ph-mech-05-04', name: 'Power & Efficiency', type: 'application' },
        ],
        formulas: ['W = F·d·cosθ', 'KE = ½mv²', 'PE = mgh', 'P = W/t'],
        prerequisites: ['ph-mech-04'],
      },
      {
        id: 'ph-mech-06', name: 'Rotational Motion', difficulty: 'Hard',
        estimatedMinutes: 120, weightage: 5,
        topics: [
          { id: 'ph-mech-06-01', name: 'Moment of Inertia', type: 'concept' },
          { id: 'ph-mech-06-02', name: 'Torque & Angular Momentum', type: 'concept' },
          { id: 'ph-mech-06-03', name: 'Rolling Motion', type: 'application' },
        ],
        formulas: ['τ = Iα', 'L = Iω', 'KE_rot = ½Iω²'],
        prerequisites: ['ph-mech-05'],
      },
      {
        id: 'ph-mech-07', name: 'Gravitation', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ph-mech-07-01', name: "Newton's Law of Gravitation", type: 'concept' },
          { id: 'ph-mech-07-02', name: 'Orbital Mechanics', type: 'application' },
          { id: 'ph-mech-07-03', name: 'Escape Velocity', type: 'application' },
        ],
        formulas: ['F = GMm/r²', 'v_e = √(2gR)', 'T² = (4π²r³)/GM'],
        prerequisites: ['ph-mech-04'],
      },
      {
        id: 'ph-thermo-01', name: 'Thermal Properties of Matter', difficulty: 'Easy',
        estimatedMinutes: 45, weightage: 2,
        topics: [
          { id: 'ph-thermo-01-01', name: 'Heat & Temperature', type: 'concept' },
          { id: 'ph-thermo-01-02', name: 'Calorimetry', type: 'application' },
          { id: 'ph-thermo-01-03', name: 'Thermal Expansion', type: 'concept' },
        ],
        formulas: ['Q = mcΔT', 'ΔL = αLΔT'],
        prerequisites: [],
      },
      {
        id: 'ph-thermo-02', name: 'Thermodynamics', difficulty: 'Hard',
        estimatedMinutes: 90, weightage: 5,
        topics: [
          { id: 'ph-thermo-02-01', name: 'Laws of Thermodynamics', type: 'concept' },
          { id: 'ph-thermo-02-02', name: 'Heat Engines & Refrigerators', type: 'application' },
          { id: 'ph-thermo-02-03', name: 'Entropy', type: 'concept' },
        ],
        formulas: ['ΔU = Q - W', 'η = 1 - T₂/T₁', 'W = nRT ln(V₂/V₁)'],
        prerequisites: ['ph-thermo-01'],
      },
      {
        id: 'ph-waves-01', name: 'Oscillations & SHM', difficulty: 'Medium',
        estimatedMinutes: 75, weightage: 3,
        topics: [
          { id: 'ph-waves-01-01', name: 'SHM Equations', type: 'concept' },
          { id: 'ph-waves-01-02', name: 'Pendulums & Springs', type: 'application' },
          { id: 'ph-waves-01-03', name: 'Energy in SHM', type: 'application' },
        ],
        formulas: ['x = A sin(ωt + φ)', 'T = 2π√(m/k)', 'T = 2π√(l/g)'],
        prerequisites: ['ph-mech-05'],
      },
      {
        id: 'ph-waves-02', name: 'Waves', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ph-waves-02-01', name: 'Wave Motion & Types', type: 'concept' },
          { id: 'ph-waves-02-02', name: 'Superposition & Beats', type: 'application' },
          { id: 'ph-waves-02-03', name: 'Standing Waves', type: 'application' },
        ],
        formulas: ['v = fλ', 'f_beat = |f₁ - f₂|'],
        prerequisites: ['ph-waves-01'],
      },
      {
        id: 'ph-em-01', name: 'Electrostatics', difficulty: 'Hard',
        estimatedMinutes: 90, weightage: 5,
        topics: [
          { id: 'ph-em-01-01', name: "Coulomb's Law & Electric Field", type: 'concept' },
          { id: 'ph-em-01-02', name: "Gauss's Law", type: 'application' },
          { id: 'ph-em-01-03', name: 'Electric Potential', type: 'application' },
          { id: 'ph-em-01-04', name: 'Capacitors', type: 'application' },
        ],
        formulas: ['F = kq₁q₂/r²', 'E = kq/r²', 'C = εA/d'],
        prerequisites: [],
      },
      {
        id: 'ph-em-02', name: 'Current Electricity', difficulty: 'Medium',
        estimatedMinutes: 75, weightage: 4,
        topics: [
          { id: 'ph-em-02-01', name: "Ohm's Law & Circuits", type: 'concept' },
          { id: 'ph-em-02-02', name: "Kirchhoff's Laws", type: 'application' },
          { id: 'ph-em-02-03', name: 'Wheatstone Bridge & Potentiometer', type: 'application' },
        ],
        formulas: ['V = IR', 'P = VI', 'R_s = R₁+R₂', '1/R_p = 1/R₁+1/R₂'],
        prerequisites: ['ph-em-01'],
      },
      {
        id: 'ph-em-03', name: 'Magnetism & EMI', difficulty: 'Hard',
        estimatedMinutes: 90, weightage: 5,
        topics: [
          { id: 'ph-em-03-01', name: 'Magnetic Field & Force', type: 'concept' },
          { id: 'ph-em-03-02', name: "Biot-Savart & Ampere's Law", type: 'application' },
          { id: 'ph-em-03-03', name: "Faraday's Law of EMI", type: 'application' },
          { id: 'ph-em-03-04', name: 'AC Circuits & Transformers', type: 'application' },
        ],
        formulas: ['F = qv×B', 'ε = -dΦ/dt', 'Z = √(R²+(XL-XC)²)'],
        prerequisites: ['ph-em-02'],
      },
      {
        id: 'ph-optics-01', name: 'Ray Optics', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ph-optics-01-01', name: 'Reflection & Mirrors', type: 'concept' },
          { id: 'ph-optics-01-02', name: 'Refraction & Lenses', type: 'application' },
          { id: 'ph-optics-01-03', name: 'Prisms & Optical Instruments', type: 'application' },
        ],
        formulas: ['1/v - 1/u = 1/f', 'n₁sinθ₁ = n₂sinθ₂'],
        prerequisites: [],
      },
      {
        id: 'ph-optics-02', name: 'Wave Optics', difficulty: 'Hard',
        estimatedMinutes: 75, weightage: 4,
        topics: [
          { id: 'ph-optics-02-01', name: "Young's Double Slit", type: 'concept' },
          { id: 'ph-optics-02-02', name: 'Diffraction & Polarization', type: 'application' },
        ],
        formulas: ['y = nλD/d', 'I = I₀cos²(φ/2)'],
        prerequisites: ['ph-optics-01'],
      },
      {
        id: 'ph-modern-01', name: 'Dual Nature & Photoelectric Effect', difficulty: 'Medium',
        estimatedMinutes: 45, weightage: 3,
        topics: [
          { id: 'ph-modern-01-01', name: 'Photoelectric Effect', type: 'concept' },
          { id: 'ph-modern-01-02', name: 'de Broglie Hypothesis', type: 'concept' },
        ],
        formulas: ['E = hf', 'KE_max = hf - φ', 'λ = h/mv'],
        prerequisites: [],
      },
      {
        id: 'ph-modern-02', name: 'Atoms & Nuclei', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ph-modern-02-01', name: 'Bohr Model', type: 'concept' },
          { id: 'ph-modern-02-02', name: 'Nuclear Reactions & Radioactivity', type: 'application' },
        ],
        formulas: ['E_n = -13.6/n² eV', 'N = N₀e^(-λt)', 't½ = 0.693/λ'],
        prerequisites: ['ph-modern-01'],
      },
    ],
  },

  chemistry: {
    id: 'chemistry', name: 'Chemistry', icon: '🧪', color: '#10B981',
    bg: '#D1FAE5', exam: ['jee', 'neet'],
    chapters: [
      {
        id: 'ch-phys-01', name: 'Some Basic Concepts of Chemistry', difficulty: 'Easy',
        estimatedMinutes: 40, weightage: 2,
        topics: [
          { id: 'ch-phys-01-01', name: 'Mole Concept', type: 'concept' },
          { id: 'ch-phys-01-02', name: 'Stoichiometry', type: 'application' },
        ],
        formulas: ['n = m/M', 'n = N/Nₐ'],
        prerequisites: [],
      },
      {
        id: 'ch-phys-02', name: 'Atomic Structure', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ch-phys-02-01', name: 'Quantum Numbers', type: 'concept' },
          { id: 'ch-phys-02-02', name: 'Electronic Configuration', type: 'application' },
          { id: 'ch-phys-02-03', name: 'Bohr Model & Spectra', type: 'concept' },
        ],
        formulas: ['E = -2.18×10⁻¹⁸/n²', 'λ = h/mv'],
        prerequisites: ['ch-phys-01'],
      },
      {
        id: 'ch-phys-03', name: 'Chemical Bonding', difficulty: 'Hard',
        estimatedMinutes: 90, weightage: 5,
        topics: [
          { id: 'ch-phys-03-01', name: 'Ionic & Covalent Bonds', type: 'concept' },
          { id: 'ch-phys-03-02', name: 'VSEPR & Hybridization', type: 'application' },
          { id: 'ch-phys-03-03', name: 'MOT', type: 'application' },
        ],
        formulas: ['Bond Order = (Nb - Na)/2'],
        prerequisites: ['ch-phys-02'],
      },
      {
        id: 'ch-phys-04', name: 'Chemical Kinetics', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ch-phys-04-01', name: 'Rate Laws & Order', type: 'concept' },
          { id: 'ch-phys-04-02', name: 'Arrhenius Equation', type: 'application' },
        ],
        formulas: ['rate = k[A]ⁿ', 'k = Ae^(-Ea/RT)', 't½ = 0.693/k'],
        prerequisites: [],
      },
      {
        id: 'ch-phys-05', name: 'Thermodynamics & Thermochemistry', difficulty: 'Hard',
        estimatedMinutes: 75, weightage: 4,
        topics: [
          { id: 'ch-phys-05-01', name: 'Enthalpy & Hess Law', type: 'concept' },
          { id: 'ch-phys-05-02', name: 'Gibbs Free Energy', type: 'application' },
          { id: 'ch-phys-05-03', name: 'Entropy', type: 'concept' },
        ],
        formulas: ['ΔG = ΔH - TΔS', 'ΔH = Σ(ΔHf products) - Σ(ΔHf reactants)'],
        prerequisites: [],
      },
      {
        id: 'ch-phys-06', name: 'Equilibrium', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ch-phys-06-01', name: 'Chemical Equilibrium', type: 'concept' },
          { id: 'ch-phys-06-02', name: 'Ionic Equilibrium & pH', type: 'application' },
          { id: 'ch-phys-06-03', name: 'Buffer Solutions', type: 'application' },
        ],
        formulas: ['K = [products]/[reactants]', 'pH = -log[H⁺]', 'Kw = Ka × Kb'],
        prerequisites: ['ch-phys-04'],
      },
      {
        id: 'ch-org-01', name: 'Organic Chemistry Basics', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ch-org-01-01', name: 'IUPAC Nomenclature', type: 'concept' },
          { id: 'ch-org-01-02', name: 'Isomerism', type: 'application' },
          { id: 'ch-org-01-03', name: 'Reaction Mechanisms', type: 'concept' },
        ],
        formulas: [],
        prerequisites: ['ch-phys-03'],
      },
      {
        id: 'ch-org-02', name: 'Hydrocarbons', difficulty: 'Medium',
        estimatedMinutes: 75, weightage: 3,
        topics: [
          { id: 'ch-org-02-01', name: 'Alkanes, Alkenes & Alkynes', type: 'concept' },
          { id: 'ch-org-02-02', name: 'Aromatic Hydrocarbons', type: 'application' },
        ],
        formulas: [],
        prerequisites: ['ch-org-01'],
      },
      {
        id: 'ch-org-03', name: 'Alcohols, Phenols & Ethers', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ch-org-03-01', name: 'Properties & Reactions', type: 'concept' },
          { id: 'ch-org-03-02', name: 'Williamson Synthesis', type: 'application' },
        ],
        formulas: [],
        prerequisites: ['ch-org-02'],
      },
      {
        id: 'ch-org-04', name: 'Aldehydes, Ketones & Carboxylic Acids', difficulty: 'Hard',
        estimatedMinutes: 90, weightage: 4,
        topics: [
          { id: 'ch-org-04-01', name: 'Carbonyl Group Reactions', type: 'concept' },
          { id: 'ch-org-04-02', name: 'Aldol & Cannizzaro', type: 'application' },
        ],
        formulas: [],
        prerequisites: ['ch-org-03'],
      },
      {
        id: 'ch-inorg-01', name: 'Periodic Table & Periodicity', difficulty: 'Easy',
        estimatedMinutes: 45, weightage: 2,
        topics: [
          { id: 'ch-inorg-01-01', name: 'Periodic Trends', type: 'concept' },
          { id: 'ch-inorg-01-02', name: 'Classification of Elements', type: 'concept' },
        ],
        formulas: [],
        prerequisites: [],
      },
      {
        id: 'ch-inorg-02', name: 'Coordination Chemistry', difficulty: 'Hard',
        estimatedMinutes: 75, weightage: 4,
        topics: [
          { id: 'ch-inorg-02-01', name: 'Werner Theory & IUPAC', type: 'concept' },
          { id: 'ch-inorg-02-02', name: 'Crystal Field Theory', type: 'application' },
          { id: 'ch-inorg-02-03', name: 'Isomerism in Complexes', type: 'application' },
        ],
        formulas: ['CFSE = (-0.4n_t2g + 0.6n_eg)Δ₀'],
        prerequisites: ['ch-inorg-01'],
      },
    ],
  },

  mathematics: {
    id: 'mathematics', name: 'Mathematics', icon: '📐', color: '#3B82F6',
    bg: '#DBEAFE', exam: ['jee', 'sat'],
    chapters: [
      {
        id: 'ma-alg-01', name: 'Sets, Relations & Functions', difficulty: 'Easy',
        estimatedMinutes: 45, weightage: 2,
        topics: [
          { id: 'ma-alg-01-01', name: 'Set Theory', type: 'concept' },
          { id: 'ma-alg-01-02', name: 'Types of Functions', type: 'concept' },
          { id: 'ma-alg-01-03', name: 'Domain & Range', type: 'application' },
        ],
        formulas: ['n(A∪B) = n(A)+n(B)-n(A∩B)'],
        prerequisites: [],
      },
      {
        id: 'ma-alg-02', name: 'Complex Numbers', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ma-alg-02-01', name: 'Algebra of Complex Numbers', type: 'concept' },
          { id: 'ma-alg-02-02', name: 'Argand Plane & Polar Form', type: 'application' },
          { id: 'ma-alg-02-03', name: 'De Moivre\'s Theorem', type: 'application' },
        ],
        formulas: ['z = r(cosθ + i sinθ)', '|z₁z₂| = |z₁||z₂|'],
        prerequisites: ['ma-alg-01'],
      },
      {
        id: 'ma-alg-03', name: 'Quadratic Equations', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ma-alg-03-01', name: 'Nature of Roots', type: 'concept' },
          { id: 'ma-alg-03-02', name: 'Vieta\'s Formulas', type: 'application' },
        ],
        formulas: ['x = (-b±√(b²-4ac))/2a', 'D = b²-4ac'],
        prerequisites: ['ma-alg-02'],
      },
      {
        id: 'ma-alg-04', name: 'Matrices & Determinants', difficulty: 'Hard',
        estimatedMinutes: 90, weightage: 4,
        topics: [
          { id: 'ma-alg-04-01', name: 'Matrix Operations', type: 'concept' },
          { id: 'ma-alg-04-02', name: 'Determinants & Cramer\'s Rule', type: 'application' },
          { id: 'ma-alg-04-03', name: 'Inverse of a Matrix', type: 'application' },
        ],
        formulas: ['|AB| = |A||B|', 'A⁻¹ = adj(A)/|A|'],
        prerequisites: [],
      },
      {
        id: 'ma-calc-01', name: 'Limits & Continuity', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ma-calc-01-01', name: 'Limits & L\'Hôpital\'s Rule', type: 'concept' },
          { id: 'ma-calc-01-02', name: 'Continuity & Differentiability', type: 'application' },
        ],
        formulas: ['lim(sinx/x)=1', 'lim((1+1/n)^n)=e'],
        prerequisites: ['ma-alg-01'],
      },
      {
        id: 'ma-calc-02', name: 'Differentiation', difficulty: 'Hard',
        estimatedMinutes: 90, weightage: 5,
        topics: [
          { id: 'ma-calc-02-01', name: 'Rules of Differentiation', type: 'concept' },
          { id: 'ma-calc-02-02', name: 'Applications — Maxima & Minima', type: 'application' },
          { id: 'ma-calc-02-03', name: 'Tangents & Normals', type: 'application' },
        ],
        formulas: ['d/dx(xⁿ) = nxⁿ⁻¹', 'dy/dx = (dy/dt)/(dx/dt)'],
        prerequisites: ['ma-calc-01'],
      },
      {
        id: 'ma-calc-03', name: 'Integral Calculus', difficulty: 'Hard',
        estimatedMinutes: 120, weightage: 6,
        topics: [
          { id: 'ma-calc-03-01', name: 'Indefinite Integrals', type: 'concept' },
          { id: 'ma-calc-03-02', name: 'Definite Integrals', type: 'application' },
          { id: 'ma-calc-03-03', name: 'Area Under Curves', type: 'application' },
        ],
        formulas: ['∫xⁿdx = xⁿ⁺¹/(n+1)', '∫ₐᵇf(x)dx = F(b)-F(a)'],
        prerequisites: ['ma-calc-02'],
      },
      {
        id: 'ma-calc-04', name: 'Differential Equations', difficulty: 'Hard',
        estimatedMinutes: 75, weightage: 4,
        topics: [
          { id: 'ma-calc-04-01', name: 'Order & Degree', type: 'concept' },
          { id: 'ma-calc-04-02', name: 'Methods of Solution', type: 'application' },
        ],
        formulas: ['dy/dx + P(x)y = Q(x)', 'IF = e^∫P(x)dx'],
        prerequisites: ['ma-calc-03'],
      },
      {
        id: 'ma-coord-01', name: 'Straight Lines', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ma-coord-01-01', name: 'Forms of Line Equation', type: 'concept' },
          { id: 'ma-coord-01-02', name: 'Distance & Area', type: 'application' },
        ],
        formulas: ['y-y₁ = m(x-x₁)', 'd = |ax₁+by₁+c|/√(a²+b²)'],
        prerequisites: [],
      },
      {
        id: 'ma-coord-02', name: 'Conic Sections', difficulty: 'Hard',
        estimatedMinutes: 90, weightage: 5,
        topics: [
          { id: 'ma-coord-02-01', name: 'Circle, Parabola', type: 'concept' },
          { id: 'ma-coord-02-02', name: 'Ellipse & Hyperbola', type: 'application' },
        ],
        formulas: ['x²/a²+y²/b²=1', 'y²=4ax', 'e=c/a'],
        prerequisites: ['ma-coord-01'],
      },
      {
        id: 'ma-trig-01', name: 'Trigonometry', difficulty: 'Medium',
        estimatedMinutes: 75, weightage: 4,
        topics: [
          { id: 'ma-trig-01-01', name: 'Identities & Equations', type: 'concept' },
          { id: 'ma-trig-01-02', name: 'Inverse Trigonometric Functions', type: 'application' },
          { id: 'ma-trig-01-03', name: 'Properties of Triangles', type: 'application' },
        ],
        formulas: ['sin²θ+cos²θ=1', 'sin(A±B)', 'a/sinA=b/sinB=c/sinC'],
        prerequisites: [],
      },
      {
        id: 'ma-prob-01', name: 'Probability & Statistics', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 3,
        topics: [
          { id: 'ma-prob-01-01', name: 'Probability Basics & Bayes', type: 'concept' },
          { id: 'ma-prob-01-02', name: 'Random Variables & Distributions', type: 'application' },
        ],
        formulas: ['P(A|B)=P(A∩B)/P(B)', 'E(X)=ΣxP(x)'],
        prerequisites: [],
      },
    ],
  },

  biology: {
    id: 'biology', name: 'Biology', icon: '🧬', color: '#EC4899',
    bg: '#FCE7F3', exam: ['neet'],
    chapters: [
      {
        id: 'bi-bot-01', name: 'Cell Biology', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 4,
        topics: [
          { id: 'bi-bot-01-01', name: 'Cell Structure & Organelles', type: 'concept' },
          { id: 'bi-bot-01-02', name: 'Cell Division', type: 'concept' },
          { id: 'bi-bot-01-03', name: 'Biomolecules', type: 'concept' },
        ],
        formulas: [],
        prerequisites: [],
      },
      {
        id: 'bi-bot-02', name: 'Plant Physiology', difficulty: 'Medium',
        estimatedMinutes: 75, weightage: 4,
        topics: [
          { id: 'bi-bot-02-01', name: 'Photosynthesis', type: 'concept' },
          { id: 'bi-bot-02-02', name: 'Respiration', type: 'concept' },
          { id: 'bi-bot-02-03', name: 'Transport in Plants', type: 'application' },
        ],
        formulas: ['6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂'],
        prerequisites: ['bi-bot-01'],
      },
      {
        id: 'bi-zoo-01', name: 'Human Physiology', difficulty: 'Hard',
        estimatedMinutes: 120, weightage: 6,
        topics: [
          { id: 'bi-zoo-01-01', name: 'Digestive System', type: 'concept' },
          { id: 'bi-zoo-01-02', name: 'Circulatory System', type: 'concept' },
          { id: 'bi-zoo-01-03', name: 'Excretory System', type: 'concept' },
          { id: 'bi-zoo-01-04', name: 'Nervous System', type: 'concept' },
        ],
        formulas: [],
        prerequisites: ['bi-bot-01'],
      },
      {
        id: 'bi-gen-01', name: 'Genetics & Evolution', difficulty: 'Hard',
        estimatedMinutes: 90, weightage: 5,
        topics: [
          { id: 'bi-gen-01-01', name: "Mendel's Laws", type: 'concept' },
          { id: 'bi-gen-01-02', name: 'DNA Replication & Transcription', type: 'concept' },
          { id: 'bi-gen-01-03', name: 'Evolution', type: 'concept' },
        ],
        formulas: [],
        prerequisites: ['bi-bot-01'],
      },
      {
        id: 'bi-eco-01', name: 'Ecology & Environment', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 4,
        topics: [
          { id: 'bi-eco-01-01', name: 'Ecosystems & Energy Flow', type: 'concept' },
          { id: 'bi-eco-01-02', name: 'Biodiversity & Conservation', type: 'concept' },
        ],
        formulas: [],
        prerequisites: [],
      },
      {
        id: 'bi-repro-01', name: 'Reproduction', difficulty: 'Medium',
        estimatedMinutes: 60, weightage: 4,
        topics: [
          { id: 'bi-repro-01-01', name: 'Plant Reproduction', type: 'concept' },
          { id: 'bi-repro-01-02', name: 'Human Reproduction', type: 'concept' },
        ],
        formulas: [],
        prerequisites: ['bi-bot-01'],
      },
    ],
  },
};

// Flatten helpers
export function getAllChapters(subjectId) {
  const sub = SUBJECTS[subjectId];
  return sub ? sub.chapters : [];
}

export function getChapter(chapterId) {
  for (const sub of Object.values(SUBJECTS)) {
    const ch = sub.chapters.find(c => c.id === chapterId);
    if (ch) return { ...ch, subject: sub };
  }
  return null;
}

export function getSubjectForChapter(chapterId) {
  for (const sub of Object.values(SUBJECTS)) {
    if (sub.chapters.find(c => c.id === chapterId)) return sub;
  }
  return null;
}

export function getTotalChapters() {
  return Object.values(SUBJECTS).reduce((s, sub) => s + sub.chapters.length, 0);
}

export function getTotalTopics() {
  return Object.values(SUBJECTS).reduce((s, sub) =>
    s + sub.chapters.reduce((t, ch) => t + ch.topics.length, 0), 0);
}

export function getChaptersByExam(examId) {
  const result = [];
  for (const sub of Object.values(SUBJECTS)) {
    if (sub.exam.includes(examId)) {
      result.push(...sub.chapters.map(ch => ({ ...ch, subject: sub })));
    }
  }
  return result;
}

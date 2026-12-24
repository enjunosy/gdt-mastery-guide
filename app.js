(() => {
  const GUIDE_CATEGORIES = [
    {
      id: "foundations",
      label: "Foundations & Rules",
      title: "Foundations, Rules & Size Limits",
      description: "Core drawing conventions, vocabulary, and the default rules behind every print.",
      topics: [
        {
          id: "sec1",
          code: "Sec. 1",
          title: "Scope & ASME Conventions",
          summary: "shall = mandatory, should = recommended, may = allowed, UOS = default.",
          points: [
            "Reference ASME Y14.5-2018 in your drawing title block or general notes so all rules apply unambiguously.",
            "<strong>shall</strong> indicates a mandatory requirement, <strong>should</strong> indicates a recommendation, and <strong>may</strong> indicates an allowable option.",
            "<strong>UOS</strong> means 'Unless Otherwise Specified' — general tolerances apply unless overridden on a specific feature.",
            "Drawings define the <em>functional finished part</em>, not the manufacturing method or inspection tooling (gaging)."
          ],
          tip: "When reviewing a legacy drawing, check which year of Y14.5 (or ISO GPS) it references before assuming modern rules apply."
        },
        {
          id: "sec2",
          code: "Sec. 2",
          title: "Cited Standards & Precedence",
          summary: "How Y14.5 interacts with other ASME Y14 and ISO documents.",
          points: [
            "ASME Y14.5 cites companion standards such as Y14.1 (drawing sheets), Y14.2 (line conventions), Y14.100 (engineering drawing practices), and B46.1 (surface texture).",
            "If a conflict arises between ASME Y14.5 text and a figure or another cited standard, the <strong>text of ASME Y14.5 takes precedence</strong>.",
            "Keep surface finish (roughness/waviness) specifications coordinated with form tolerances."
          ],
          tip: "Words beat pictures — if a figure caption disagrees with the standard text, follow the text."
        },
        {
          id: "sec3",
          code: "Sec. 3",
          title: "Core Definitions (AME, UAME, FOS, Basic)",
          summary: "Essential vocabulary for interpreting tolerances and boundaries.",
          points: [
            "<strong>Feature of Size (FOS):</strong> A spherical surface, cylindrical surface, or set of two opposed parallel elements/surfaces associated with a directly toleranced dimension.",
            "<strong>Unrelated Actual Mating Envelope (UAME):</strong> A similar perfect feature counterpart expanded within an internal feature (or contracted around an external feature) so it contacts the highest points — used to verify Rule #1 size limits.",
            "<strong>Related Actual Mating Envelope (RAME):</strong> Like UAME, except constrained in orientation or location to a datum reference frame.",
            "<strong>Basic Dimension:</strong> A theoretically exact value placed inside a rectangular box; its tolerance comes from the Feature Control Frame, not the title block."
          ],
          tip: "Always ask yourself: Is this surface a Feature of Size (has opposing surfaces/center)? Modifiers like Ⓜ and Ⓛ only apply to features of size."
        },
        {
          id: "sec4",
          code: "Sec. 4",
          title: "Fundamental Rules & Dimensioning Practices",
          summary: "Complete definition, the 90° rule, and 20 °C free-state defaults.",
          points: [
            "Every dimension shall have a tolerance, except dimensions specifically identified as reference, maximum, minimum, or stock (commercial stock sizes).",
            "Dimensioning and tolerancing must completely define every feature — no missing dimensions or implied geometry from scaling the print.",
            "<strong>90° rule:</strong> All unspecified angles between surfaces shown at 90° are assumed to be 90° with the title block angular tolerance (basic 90° applies when controlled by a FCF).",
            "All dimensions and tolerances apply at <strong>20 °C (68 °F)</strong> and in the <strong>free state</strong> (unrestrained) unless otherwise specified."
          ],
          tip: "Never measure a CAD print with a ruler to 'figure out' a missing dimension — missing dimensions must be defined on the drawing."
        },
        {
          id: "sec5",
          code: "Sec. 5",
          title: "Limits of Size, Rule #1 & Rule #2",
          summary: "Envelope Principle, RFS default, MMC/LMC modifiers, and screw threads.",
          points: [
            "<strong>Rule #1 (Envelope Principle):</strong> For an individual regular feature of size, the surface(s) shall not extend beyond a boundary of <em>perfect form at MMC</em>. At LMC, two-point local size checks apply.",
            "<strong>Rule #2 (RFS Default):</strong> Regardless of Feature Size (RFS) applies automatically to all geometric tolerances unless Ⓜ (MMC) or Ⓛ (LMC) is explicitly specified.",
            "<strong>Independency (Ⓘ):</strong> Overrides Rule #1 when perfect form at MMC is not required (for example, raw bar stock or bent tubing).",
            "<strong>Screw Threads & Gears:</strong> Tolerances apply to the <em>pitch diameter</em> (pitch cylinder) by default unless MD (major diameter) or LD (minor diameter) is specified."
          ],
          tip: "In Y14.5-2018, the circled-S (Ⓢ) RFS symbol is no longer used — leaving off Ⓜ or Ⓛ already means RFS."
        }
      ]
    },
    {
      id: "symbology",
      label: "Symbols & Frames",
      title: "Symbology & Reading Feature Control Frames",
      description: "How to decode every box, zone shape, and modifier on a print.",
      topics: [
        {
          id: "sec6",
          code: "Sec. 6",
          title: "Symbology & Feature Control Frames",
          summary: "Reading FCF boxes from left to right and zone shape indicators.",
          points: [
            "An FCF reads left-to-right: <strong>[Geometric Symbol] | [Zone Shape + Tolerance + Modifiers] | [Primary] | [Secondary] | [Tertiary]</strong>.",
            "A diameter symbol <strong>⌀</strong> before the tolerance creates a cylindrical tolerance zone; no symbol typically creates two parallel planes (or lines).",
            "Tabulated tolerances and 'ALL AROUND' / 'ALL OVER' profile indicators keep drawings readable when multiple features share the same control."
          ],
          tip: "Use the FCF Builder tab to practice reading frames out loud until it becomes second nature."
        }
      ]
    },
    {
      id: "datums",
      label: "Datums & DRFs",
      title: "Datums & Reference Frames",
      description: "Locking 6 degrees of freedom, datum precedence, and material boundary modifiers.",
      topics: [
        {
          id: "sec7a",
          code: "Sec. 7.1–7.6",
          title: "Degrees of Freedom & Datum Reference Frames",
          summary: "Locking 6 DOF (3 translations + 3 rotations) using the 3-2-1 rule.",
          points: [
            "Every rigid body in 3D space has <strong>6 Degrees of Freedom (DOF):</strong> three translations (X, Y, Z) and three rotations (u, v, w).",
            "A <strong>Datum Reference Frame (DRF)</strong> consists of three mutually perpendicular planes formed by Datum Simulators (surface plates, precision pins, chucks).",
            "<strong>Order of Precedence matters:</strong> Primary (A) locks the most critical DOFs first (often 3 for a plane), Secondary (B) locks up to 2 more, and Tertiary (C) locks the final 1.",
            "Changing |A|B|C| to |B|A|C| changes how the part sits during inspection and can yield completely different pass/fail results."
          ],
          tip: "Always pick datums based on how the part <em>functions and mates</em> in the assembly, not just what's easy to clamp on a CNC mill."
        },
        {
          id: "sec7b",
          code: "Sec. 7.7–7.12",
          title: "MMB, LMB, RMB & Datum Targets",
          summary: "Datum shift, simultaneous requirements, and rough/cast parts.",
          points: [
            "<strong>RMB (Regardless of Material Boundary):</strong> Default when no modifier is placed on a datum reference — the simulator expands/contracts to contact the feature.",
            "<strong>MMB (Maximum Material Boundary, Ⓜ):</strong> Locks the datum simulator at its worst-case boundary, allowing <em>datum shift</em> (extra wiggle room) when the datum feature departs from MMB.",
            "<strong>Simultaneous Requirements:</strong> Multiple FCFs sharing the exact same DRF (same letters, order, and modifiers) are inspected simultaneously as one pattern unless labeled <span class='code-inline'>SEP REQT</span>.",
            "<strong>Datum Targets:</strong> Points, lines, or small areas used to establish datums on warped, cast, forged, or flexible parts."
          ],
          tip: "Key distinction: Ⓜ on a <em>tolerance</em> gives <strong>bonus tolerance</strong>; Ⓜ on a <em>datum</em> gives <strong>datum shift</strong>."
        }
      ]
    },
    {
      id: "controls",
      label: "Geometric Controls",
      title: "Geometric Tolerances (Form, Orientation, Position, Profile & Runout)",
      description: "Plain-language breakdowns of all five tolerance families in ASME Y14.5-2018.",
      topics: [
        {
          id: "sec8",
          code: "Sec. 8",
          title: "Tolerances of Form",
          summary: "Flatness, Straightness, Circularity, and Cylindricity (no datums).",
          points: [
            "Form tolerances <strong>never reference a datum</strong> because they control a feature's shape relative to itself.",
            "<strong>Flatness (⏥):</strong> Two parallel planes containing all surface points.",
            "<strong>Straightness (⎯):</strong> Controls either surface line elements (no ⌀) or a derived median line (with ⌀, can override Rule #1).",
            "<strong>Circularity (○):</strong> Two concentric circles at every cross-section; <strong>Cylindricity (⌭):</strong> Two coaxial cylinders across the entire length."
          ],
          tip: "If a form control is applied to a surface, it must be smaller than the size tolerance (Rule #1 already bounds form within the size limits)."
        },
        {
          id: "sec9",
          code: "Sec. 9",
          title: "Tolerances of Orientation",
          summary: "Perpendicularity, Parallelism, and Angularity (always use datums).",
          points: [
            "Orientation tolerances control tilt relative to at least one datum, and <strong>always also refine form</strong> (e.g., flatness of a surface).",
            "<strong>Perpendicularity (⊥):</strong> Controls a surface, axis, or center plane at 90° to a datum.",
            "<strong>Parallelism (∥):</strong> Controls a surface, axis, or center plane at 0° (parallel) to a datum.",
            "<strong>Angularity (∠):</strong> Controls a feature at any specified basic angle other than 0° or 90°."
          ],
          tip: "Applying a Tangent Plane modifier (Ⓣ) to an orientation tolerance controls only the highest points (contacting plane) and drops the flatness requirement."
        },
        {
          id: "sec10a",
          code: "Sec. 10.1–10.6",
          title: "Position Fundamentals & Patterns",
          summary: "True position, basic dimensions, MMC bonus, and fastener formulas.",
          points: [
            "<strong>Position (⌖)</strong> is the workhorse of GD&T — it locates features of size (holes, pins, slots) relative to their <em>True Position</em> defined by basic dimensions.",
            "A cylindrical tolerance zone gives <strong>57% more usable area</strong> than a square ±X/±Y coordinate zone for the same diagonal fit.",
            "When specified at Ⓜ (MMC), as a hole grows larger than MMC, the extra size becomes <strong>bonus tolerance</strong> added directly to the position tolerance.",
            "<strong>Floating fastener:</strong> T = H − F. <strong>Fixed fastener:</strong> T = (H − F) / 2."
          ],
          tip: "Check Virtual Condition (VC) for mating clearance: Internal at MMC: VC = MMC − Geo Tol. External at MMC: VC = MMC + Geo Tol."
        },
        {
          id: "sec10b",
          code: "Sec. 10.7–10.9",
          title: "Composite Position & Coaxial Features",
          summary: "PLTZF vs. FRTZF and replacing deprecated Concentricity/Symmetry.",
          points: [
            "<strong>Composite Position</strong> has one Position symbol spanning two segments: the upper row (PLTZF) locates the pattern to the datums; the lower row (FRTZF) refines hole-to-hole spacing and orientation.",
            "<strong>Multiple Single-Segment FCFs</strong> (two Position symbols) constrain orientation and location to the listed datums in the lower segment more strictly than composite.",
            "ASME Y14.5-2018 <strong>removed Concentricity and Symmetry</strong>; use Position (⌖), Profile (⌓), or Runout (↗ / ⌰) instead."
          ],
          tip: "If the lower row of a composite FCF has a datum listed, that datum only controls <em>orientation</em> (not translation)."
        },
        {
          id: "sec11a",
          code: "Sec. 11.1–11.5",
          title: "Profile of a Surface & Line",
          summary: "The most versatile GD&T control — size, form, orientation, and location.",
          points: [
            "<strong>Profile of a Surface (⌓)</strong> controls a 3D surface within a uniform boundary offset from the true CAD profile; <strong>Profile of a Line (⌒)</strong> controls 2D cross-sections.",
            "With datums, Profile can simultaneously control <strong>location, orientation, size, and form</strong> in a single callout.",
            "By default, Profile is <strong>bilateral equally disposed</strong> (e.g., 0.4 total means ±0.2 inside/outside the true profile).",
            "<strong>Unequally Disposed (Ⓤ):</strong> Shifts the tolerance zone. Read the number after Ⓤ as the maximum amount allowed <em>outside</em> (adding material) the true profile."
          ],
          tip: "Example: ⌓ | 0.6 Ⓤ 0.2 | A means 0.6 total zone: max +0.2 adding material, and −0.4 removing material."
        },
        {
          id: "sec11b",
          code: "Sec. 11.6–11.10",
          title: "Composite & Dynamic Profile",
          summary: "Refining shape independently from location and size (Δ).",
          points: [
            "<strong>Composite Profile</strong> uses the upper segment to locate the surface to datums and the lower segment to tighten the profile shape (and orientation to any listed datums).",
            "<strong>Dynamic Profile (Δ):</strong> Introduced in Y14.5-2018 — allows the true profile boundary to expand or contract uniformly (size varies) while holding shape tightly.",
            "Combine Profile of a Surface (overall) with a tighter Profile of a Line refinement when cross-section smoothness matters."
          ],
          tip: "Think of Dynamic Profile like a rubber-band version of Profile — great for seals, airfoils, and castings where shape matters more than exact wall offset."
        },
        {
          id: "sec12",
          code: "Sec. 12",
          title: "Circular & Total Runout",
          summary: "Dial-indicator controls for rotating shafts, bearings, and flanges.",
          points: [
            "<strong>Circular Runout (↗):</strong> Controls individual circular cross-sections as the part rotates 360° about a datum axis (combining circularity + coaxiality/wobble at that slice).",
            "<strong>Total Runout (⌰):</strong> Controls the entire surface simultaneously as the indicator sweeps axially while rotating 360° (combining cylindricity + coaxiality, or flatness + perpendicularity on a face).",
            "Runout is always applied <strong>RFS</strong> — never with Ⓜ or Ⓛ modifiers."
          ],
          tip: "If a part spins on bearings, Runout is usually the easiest, most functional, and cheapest tolerance to inspect with a dial indicator."
        }
      ]
    },
    {
      id: "appendices",
      label: "Appendices & Changes",
      title: "Standard Appendices & 2009 → 2018 Changes",
      description: "Quick summary of what changed, standard fastener formulas, and symbol proportions.",
      topics: [
        {
          id: "appx",
          code: "Appendices",
          title: "Key Changes (2009→2018) & Formulas",
          summary: "Appendix I & A–D highlights for workplace drawing reviews.",
          points: [
            "<strong>Removed in 2018:</strong> Concentricity (◎) and Symmetry (⌯) were removed; Position, Profile, or Runout replace them.",
            "<strong>Added in 2018:</strong> Dynamic Profile (Δ), 'FROM–TO' clarified, 'ALL OVER' symbol clarified, and datum reference frame customization updated.",
            "<strong>Appendix B:</strong> Contains the standard fastener positional tolerance formulas for floating, fixed, and projected tolerance zones.",
            "<strong>Appendix C:</strong> Defines exact geometric proportions for drawing all GD&T symbols cleanly."
          ],
          tip: "If you see Concentricity or Symmetry on an old print, it's still valid under ASME Y14.5-2009 — don't mix up old prints with 2018 rules!"
        }
      ]
    }
  ];

  const SYMBOLS = [
    { sym: "⎯", name: "Straightness", cat: "Form", datum: "No", desc: "Controls how straight a line element or derived median line is. Never uses a datum." },
    { sym: "⏥", name: "Flatness", cat: "Form", datum: "No", desc: "Controls how flat a surface is between two parallel planes. Never uses a datum." },
    { sym: "○", name: "Circularity", cat: "Form", datum: "No", desc: "Controls roundness at individual circular cross-sections (2D). Never uses a datum." },
    { sym: "⌭", name: "Cylindricity", cat: "Form", datum: "No", desc: "Controls roundness, straightness, and taper across an entire cylindrical surface (3D)." },
    { sym: "⌒", name: "Profile of a Line", cat: "Profile", datum: "Optional", desc: "Controls 2D cross-sectional shape (and location/orientation if datums are referenced)." },
    { sym: "⌓", name: "Profile of a Surface", cat: "Profile", datum: "Optional", desc: "Controls a full 3D surface boundary — can control size, form, orientation, and location." },
    { sym: "∠", name: "Angularity", cat: "Orientation", datum: "Required", desc: "Controls a surface, axis, or center plane at a basic angle other than 0° or 90°." },
    { sym: "⊥", name: "Perpendicularity", cat: "Orientation", datum: "Required", desc: "Controls a surface, axis, or center plane at 90° to a datum reference." },
    { sym: "∥", name: "Parallelism", cat: "Orientation", datum: "Required", desc: "Controls a surface, axis, or center plane at 0° (parallel) to a datum reference." },
    { sym: "⌖", name: "Position", cat: "Location", datum: "Required*", desc: "Locates features of size relative to True Position defined by basic dimensions." },
    { sym: "↗", name: "Circular Runout", cat: "Runout", datum: "Required", desc: "Controls surface variation at each circular slice as the part rotates 360° about a datum axis." },
    { sym: "⌰", name: "Total Runout", cat: "Runout", datum: "Required", desc: "Controls the entire surface simultaneously during 360° rotation and axial sweep." }
  ];

  const MODIFIERS = [
    { sym: "Ⓜ", name: "MMC / MMB", desc: "Maximum Material Condition (on feature) or Boundary (on datum). Enables bonus tolerance or datum shift." },
    { sym: "Ⓛ", name: "LMC / LMB", desc: "Least Material Condition (on feature) or Boundary (on datum). Useful for minimum wall thickness." },
    { sym: "℗", name: "Projected Tolerance Zone", desc: "Projects the tolerance zone above the surface to prevent fastener tilt interference." },
    { sym: "Ⓣ", name: "Tangent Plane", desc: "Controls only the highest contacting plane of a surface rather than its flatness." },
    { sym: "Ⓕ", name: "Free State", desc: "Specifies tolerance applies without clamping/restraint (common for flexible parts)." },
    { sym: "Ⓤ", name: "Unequally Disposed", desc: "Shifts a profile zone; value after Ⓤ is the max material allowed outside true profile." },
    { sym: "Ⓘ", name: "Independency", desc: "Overrides Rule #1 so perfect form at MMC is not required." },
    { sym: "Δ", name: "Dynamic Profile", desc: "Allows profile boundary size to vary uniformly while keeping shape controlled (Y14.5-2018)." },
    { sym: "⌀", name: "Diameter", desc: "Indicates a cylindrical tolerance zone (or circular feature of size)." }
  ];

  const GLOSSARY = [
    { term: "AME / UAME", def: "Unrelated Actual Mating Envelope — tightest perfect counterpart contacting high points of a feature, used to verify Rule #1 size." },
    { term: "RAME", def: "Related Actual Mating Envelope — mating envelope constrained in orientation or location to a Datum Reference Frame." },
    { term: "Basic Dimension", def: "Theoretically exact dimension inside a box. Has no direct tolerance; controlled by the Feature Control Frame." },
    { term: "Bonus Tolerance", def: "Extra geometric tolerance earned as a feature of size departs from MMC (or LMC) when Ⓜ (or Ⓛ) is specified." },
    { term: "Datum Reference Frame (DRF)", def: "Three mutually perpendicular planes established by Datum Simulators to locate and orient features in 3D." },
    { term: "Datum Shift", def: "Allowed movement of a part relative to a datum simulator when the datum feature departs from MMB or LMB." },
    { term: "Degrees of Freedom (DOF)", def: "The 6 motions of a rigid body in 3D: X, Y, Z translations and u, v, w rotations." },
    { term: "Feature of Size (FOS)", def: "A cylindrical/spherical surface or two opposed parallel surfaces associated with a directly toleranced size dimension." },
    { term: "LMC (Least Material Condition)", def: "Size limit where the feature contains the least material (largest hole or smallest shaft)." },
    { term: "MMC (Maximum Material Condition)", def: "Size limit where the feature contains the most material (smallest hole or largest shaft)." },
    { term: "RMB (Regardless of Material Boundary)", def: "Default datum modifier: the datum simulator expands or contracts to fit the actual datum feature." },
    { term: "RFS (Regardless of Feature Size)", def: "Default geometric tolerance rule (Rule #2): no bonus tolerance is allowed as feature size changes." },
    { term: "Rule #1 (Envelope Principle)", def: "Individual regular features of size must have perfect form at MMC (cannot exceed the MMC boundary)." },
    { term: "Rule #2 (RFS Default)", def: "Unless Ⓜ or Ⓛ is specified, geometric tolerances apply Regardless of Feature Size (RFS)." },
    { term: "SEP REQT", def: "Separate Requirement — overrides simultaneous requirements so patterns sharing a DRF may be gaged independently." },
    { term: "Simultaneous Requirements", def: "Multiple FCFs with the exact same DRF (same order and modifiers) must be checked together as one pattern." },
    { term: "True Position", def: "The theoretically exact location of a feature established by basic dimensions relative to a DRF." },
    { term: "Virtual Condition (VC)", def: "Constant worst-case boundary generated by the collective effect of MMC (or LMC) and the geometric tolerance." }
  ];

  const QUIZ = [
    {
      q: "Which two geometric characteristic symbols were REMOVED in ASME Y14.5-2018?",
      options: ["Circularity & Cylindricity", "Concentricity & Symmetry", "Angularity & Parallelism", "Profile of a Line & Runout"],
      ans: 1,
      exp: "ASME Y14.5-2018 removed Concentricity and Symmetry, reducing the active set from 14 to 12 symbols. Use Position, Profile, or Runout instead."
    },
    {
      q: "Which of the following is a Form tolerance that must NOT reference a datum?",
      options: ["Perpendicularity (⊥)", "Flatness (⏥)", "Position (⌖)", "Total Runout (⌰)"],
      ans: 1,
      exp: "Form tolerances (Straightness, Flatness, Circularity, Cylindricity) control a feature relative to itself and never reference a datum."
    },
    {
      q: "Under Rule #1 (Envelope Principle), an individual regular feature of size must have:",
      options: ["Perfect form at LMC", "Perfect form at MMC", "Zero surface roughness", "A datum reference frame"],
      ans: 1,
      exp: "Rule #1 requires perfect form at Maximum Material Condition (MMC). At LMC, two-point local size limits apply."
    },
    {
      q: "What is the Virtual Condition (VC) of a hole dimensioned ⌀10.0 ±0.2 with Position ⌀0.25 Ⓜ?",
      options: ["⌀9.55", "⌀9.75", "⌀10.05", "⌀10.45"],
      ans: 0,
      exp: "Hole MMC = 10.0 − 0.2 = 9.80. For an internal feature at MMC, VC = MMC − Geo Tol = 9.80 − 0.25 = ⌀9.55."
    },
    {
      q: "If NO material condition modifier (Ⓜ or Ⓛ) is shown next to a Position tolerance, what applies by default?",
      options: ["MMC", "LMC", "RFS (Rule #2)", "Independency"],
      ans: 2,
      exp: "By Rule #2, Regardless of Feature Size (RFS) applies automatically unless Ⓜ or Ⓛ is explicitly specified."
    },
    {
      q: "What does a Ⓜ modifier on a DATUM reference (e.g., |A|BⓂ|) allow?",
      options: ["Bonus tolerance on the feature", "Datum shift as the datum departs from MMB", "Rule #1 is ignored", "Smaller surface finish"],
      ans: 1,
      exp: "Ⓜ on a tolerance yields bonus tolerance; Ⓜ on a datum feature yields datum shift (MMB)."
    },
    {
      q: "For a FLOATING fastener case (two clearance holes), what is the positional tolerance formula?",
      options: ["T = H + F", "T = H − F", "T = (H − F) / 2", "T = (H + F) / 2"],
      ans: 1,
      exp: "For floating fasteners (two clearance holes), T = H − F where H is hole MMC and F is fastener MMC."
    },
    {
      q: "How many Degrees of Freedom (DOF) does a rigid body have in 3D space?",
      options: ["3", "4", "6", "9"],
      ans: 2,
      exp: "A rigid body has 6 DOF: 3 translations (X, Y, Z) and 3 rotations (u, v, w)."
    },
    {
      q: "In Profile | 0.6 Ⓤ 0.2 | A, what is the maximum amount allowed OUTSIDE (adding material) the true profile?",
      options: ["0.1", "0.2", "0.4", "0.6"],
      ans: 1,
      exp: "The number immediately following Ⓤ is the maximum material allowed outside the true profile (+0.2 outside, −0.4 inside, totaling 0.6)."
    },
    {
      q: "If a drawing has a conflict between ASME Y14.5 text and a figure inside the standard, which takes precedence?",
      options: ["The figure", "The text", "The CAD model", "Whichever is stricter"],
      ans: 1,
      exp: "In ASME Y14.5, the standard's written text always takes precedence over figures or cited standards."
    }
  ];

  // Quiz session state
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let activeCategory = "all";

  // Navigation helper
  const sidebar = document.getElementById("sidebar");
  const menuBtn = document.getElementById("menuBtn");

  function switchView(target) {
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === target));
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === `view-${target}`));
    sidebar.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  // Hero quick-navigation cards
  document.getElementById("cardGoGuides").addEventListener("click", () => {
    activeCategory = "all";
    renderTopicFilters();
    renderGuide();
    const anchor = document.getElementById("guideListAnchor");
    if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("cardGoSymbols").addEventListener("click", () => switchView("symbols"));
  document.getElementById("cardGoExamples").addEventListener("click", () => switchView("examples"));

  // Topic Filters & Guide rendering
  function renderTopicFilters() {
    const row = document.getElementById("topicFilters");
    const total = GUIDE_CATEGORIES.reduce((n, c) => n + c.topics.length, 0);
    row.innerHTML = [
      `<button type="button" class="pill-btn ${activeCategory === "all" ? "active" : ""}" data-topic="all">All Topics (${total})</button>`,
      ...GUIDE_CATEGORIES.map(c =>
        `<button type="button" class="pill-btn ${activeCategory === c.id ? "active" : ""}" data-topic="${c.id}">${c.label} (${c.topics.length})</button>`
      )
    ].join("");
  }

  document.getElementById("topicFilters").addEventListener("click", e => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    activeCategory = btn.dataset.topic;
    renderTopicFilters();
    renderGuide();
  });

  function renderGuide() {
    const container = document.getElementById("guideContainer");
    container.innerHTML = "";
    const list = activeCategory === "all"
      ? GUIDE_CATEGORIES
      : GUIDE_CATEGORIES.filter(c => c.id === activeCategory);

    list.forEach(group => {
      const card = document.createElement("div");
      card.className = "phase-card";
      card.innerHTML = `
        <div class="phase-head">
          <div>
            <div class="category-badge">${group.label}</div>
            <div class="phase-title">${group.title}</div>
            <div style="font-size:0.84rem;color:var(--text-muted);margin-top:0.15rem;">${group.description}</div>
          </div>
          <span class="topic-count">${group.topics.length} ${group.topics.length === 1 ? "section" : "sections"}</span>
        </div>
        <div class="lesson-list"></div>
      `;

      const topicList = card.querySelector(".lesson-list");
      group.topics.forEach(topic => {
        const row = document.createElement("div");
        row.className = "topic-row";
        row.innerHTML = `
          <button type="button" class="lesson-open">
            <span class="lesson-meta">${topic.code}</span>
            <span class="lesson-name">${topic.title}</span>
            <span class="lesson-summary">${topic.summary}</span>
          </button>
          <button type="button" class="open-chip">Read guide →</button>
        `;
        row.querySelector(".lesson-open").addEventListener("click", () => openTopic(topic, group.label));
        row.querySelector(".open-chip").addEventListener("click", () => openTopic(topic, group.label));
        topicList.appendChild(row);
      });

      container.appendChild(card);
    });
  }

  // Modal
  const modalBackdrop = document.getElementById("lessonModal");

  function openTopic(topic, categoryLabel) {
    document.getElementById("modalMeta").textContent = `${categoryLabel} • ${topic.code}`;
    document.getElementById("modalTitle").textContent = topic.title;
    document.getElementById("modalBody").innerHTML = `
      <div>
        <h4>Clear Breakdown</h4>
        <ul>${topic.points.map(p => `<li>${p}</li>`).join("")}</ul>
      </div>
      <div class="callout"><strong>Practical Tip:</strong> ${topic.tip}</div>
    `;
    modalBackdrop.classList.add("open");
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
  }

  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  document.getElementById("modalDoneCloseBtn").addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", e => {
    if (e.target === modalBackdrop) closeModal();
  });

  // Symbols
  function renderSymbols(cat = "all") {
    const grid = document.getElementById("symbolsGrid");
    const items = cat === "all" ? SYMBOLS : SYMBOLS.filter(s => s.cat === cat);
    grid.innerHTML = items.map(s => `
      <div class="card">
        <div class="symbol-top">
          <div class="symbol-glyph">${s.sym}</div>
          <div>
            <h3>${s.name}</h3>
            <div style="display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.2rem;">
              <span class="badge">${s.cat}</span>
              <span class="badge ${s.datum === "No" ? "badge-amber" : "badge-green"}">Datum: ${s.datum}</span>
            </div>
          </div>
        </div>
        <p style="font-size:0.88rem;color:var(--text-muted);">${s.desc}</p>
      </div>
    `).join("");
  }

  document.getElementById("symbolFilters").addEventListener("click", e => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    document.querySelectorAll("#symbolFilters .pill-btn").forEach(b => b.classList.toggle("active", b === btn));
    renderSymbols(btn.dataset.cat);
  });

  function renderModifiers() {
    document.getElementById("modifiersGrid").innerHTML = MODIFIERS.map(m => `
      <div class="card">
        <div class="symbol-top">
          <div class="symbol-glyph" style="width:38px;height:38px;font-size:1.15rem;">${m.sym}</div>
          <h3>${m.name}</h3>
        </div>
        <p style="font-size:0.85rem;color:var(--text-muted);">${m.desc}</p>
      </div>
    `).join("");
  }

  // Examples & Combinations
  const EXAMPLES = [
    {
      cat: "Position",
      title: "Clearance Hole with Bonus & Datum Shift",
      tags: ["Position ⌖", "MMC Ⓜ", "MMB Ⓜ", "Rule #2"],
      fcf: `<div class="fcf-row-wrap"><div class="fcf-cell">⌖</div><div class="fcf-cell"><span>⌀0.5</span><span class="fcf-mod">M</span></div><div class="fcf-cell">A</div><div class="fcf-cell"><span>B</span><span class="fcf-mod">M</span></div><div class="fcf-cell">C</div></div>`,
      meaning: "The hole axis must lie inside a ⌀0.5 cylindrical zone at MMC relative to A (primary), B at MMB (secondary), and C (tertiary).",
      why: "Combines MMC on the hole (bonus tolerance as the hole gets bigger) with MMB on datum B (datum shift for easier assembly and cheaper manufacturing)."
    },
    {
      cat: "Position",
      title: "Threaded Hole + Projected Tolerance Zone",
      tags: ["Position ⌖", "MMC Ⓜ", "Projected ℗", "Fixed Fastener"],
      fcf: `<div class="fcf-row-wrap"><div class="fcf-cell">⌖</div><div class="fcf-cell"><span>⌀0.25</span><span class="fcf-mod">M</span><span class="fcf-mod">P</span><span>12</span></div><div class="fcf-cell">A</div><div class="fcf-cell">B</div><div class="fcf-cell">C</div></div>`,
      meaning: "Extends the ⌀0.25 cylindrical tolerance zone 12 units ABOVE the part surface (where the mating plate sits) instead of just inside the tapped hole.",
      why: "Prevents a tilted bolt from hitting the edge of the mating plate's clearance hole on fixed fastener assemblies."
    },
    {
      cat: "Position",
      title: "Composite Position (Pattern vs. Spacing)",
      tags: ["Composite ⌖", "PLTZF / FRTZF", "Datums"],
      fcf: `<div class="fcf-composite"><div class="fcf-sym-span">⌖</div><div class="fcf-stack"><div class="fcf-row-wrap"><div class="fcf-cell"><span>⌀0.8</span><span class="fcf-mod">M</span></div><div class="fcf-cell">A</div><div class="fcf-cell">B</div><div class="fcf-cell">C</div></div><div class="fcf-row-wrap composite-bottom"><div class="fcf-cell"><span>⌀0.2</span><span class="fcf-mod">M</span></div><div class="fcf-cell">A</div></div></div></div>`,
      meaning: "Top row (PLTZF) locates the whole hole pattern loosely (⌀0.8) to A, B, C. Bottom row (FRTZF) keeps the holes tightly spaced to each other (⌀0.2) and perpendicular to A.",
      why: "When a mating bracket only cares that its 4 bolts line up with each other, you don't pay extra to hold the entire group tight to the plate edges."
    },
    {
      cat: "Orientation",
      title: "Datum Plane: Flatness + Perpendicularity",
      tags: ["Flatness ⏥", "Perpendicularity ⊥", "Tangent Plane Ⓣ"],
      fcf: `<div class="fcf-stack" style="gap:0.45rem;"><div class="fcf-row-wrap"><div class="fcf-cell">⏥</div><div class="fcf-cell">0.05</div></div><div class="fcf-row-wrap"><div class="fcf-cell">⊥</div><div class="fcf-cell"><span>0.15</span><span class="fcf-mod">T</span></div><div class="fcf-cell">A</div></div></div>`,
      meaning: "Refines surface flatness to 0.05 (no datum), while controlling the highest contacting plane of the mating face within 0.15 perpendicular to Datum A.",
      why: "Typical setup for mounting flanges: Flatness controls rocking/sealing, and Tangent Plane (Ⓣ) prevents double-controlling surface valleys when checking tilt."
    },
    {
      cat: "Orientation",
      title: "Straightness Overriding Rule #1 (Pin/Bar)",
      tags: ["Straightness ⎯", "MMC Ⓜ", "Overrides Rule #1"],
      fcf: `<div class="fcf-row-wrap"><div class="fcf-cell">⎯</div><div class="fcf-cell"><span>⌀0.3</span><span class="fcf-mod">M</span></div></div>`,
      meaning: "Controls the derived median line (center axis) of a shaft/bar. At MMC, the shaft is allowed to bow by ⌀0.3 — generating a Virtual Condition of MMC + 0.3.",
      why: "Unlike surface straightness, adding ⌀ to straightness on a Feature of Size explicitly overrides Rule #1 so long raw bar stock can pass functional fit."
    },
    {
      cat: "Profile",
      title: "Unequally Disposed Profile (Adding Material)",
      tags: ["Profile ⌓", "Unequally Disposed Ⓤ", "Datums"],
      fcf: `<div class="fcf-row-wrap"><div class="fcf-cell">⌓</div><div class="fcf-cell"><span>0.6</span><span class="fcf-mod">U</span><span>0.2</span></div><div class="fcf-cell">A</div><div class="fcf-cell">B</div></div>`,
      meaning: "Total profile zone is 0.6 wide relative to A & B: at most +0.2 is allowed OUTSIDE (adding material) the true profile, and −0.4 INSIDE (removing material).",
      why: "Useful on molded/machined housings when extra outer material would cause interference, while slight thinning inside is acceptable."
    },
    {
      cat: "Profile",
      title: "Dynamic Profile + Shape Refinement",
      tags: ["Profile ⌓", "Dynamic Δ", "Composite"],
      fcf: `<div class="fcf-composite"><div class="fcf-sym-span">⌓</div><div class="fcf-stack"><div class="fcf-row-wrap"><div class="fcf-cell">0.8</div><div class="fcf-cell">A</div><div class="fcf-cell">B</div><div class="fcf-cell">C</div></div><div class="fcf-row-wrap composite-bottom"><div class="fcf-cell"><span>0.15</span><span class="fcf-mod">Δ</span></div><div class="fcf-cell">A</div></div></div></div>`,
      meaning: "Top row locates the entire contour within 0.8 to A, B, C. Bottom row lets the profile expand/shrink uniformly while holding shape within 0.15 (oriented to A).",
      why: "Introduced in ASME Y14.5-2018 — ideal for seals, cams, and castings where smooth shape matters more than exact wall offset."
    },
    {
      cat: "Runout",
      title: "Total Runout on Rotating Shaft (RFS)",
      tags: ["Total Runout ⌰", "Common Datum A-B", "Rule #2 (RFS)"],
      fcf: `<div class="fcf-row-wrap"><div class="fcf-cell">⌰</div><div class="fcf-cell">0.04</div><div class="fcf-cell">A−B</div></div>`,
      meaning: "While rotating 360° about the combined axis formed by bearing journals A and B, the entire cylindrical surface cannot vary by more than 0.04 on a dial indicator.",
      why: "Simultaneously controls cylindricity and coaxiality in one easy shop-floor check. Runout is always RFS — never add Ⓜ or Ⓛ."
    }
  ];

  function renderExamples(cat = "all") {
    const grid = document.getElementById("examplesGrid");
    const items = cat === "all" ? EXAMPLES : EXAMPLES.filter(ex => ex.cat === cat);
    grid.innerHTML = items.map(ex => `
      <div class="card">
        <div class="example-tags">
          ${ex.tags.map(t => `<span class="badge">${t}</span>`).join("")}
        </div>
        <h3>${ex.title}</h3>
        <div class="example-stage">${ex.fcf}</div>
        <p style="font-size:0.88rem;color:var(--text);"><strong>How to read it:</strong> ${ex.meaning}</p>
        <p style="font-size:0.84rem;color:var(--text-muted);"><strong>Why use this combo:</strong> ${ex.why}</p>
      </div>
    `).join("");
  }

  document.getElementById("exampleFilters").addEventListener("click", e => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    document.querySelectorAll("#exampleFilters .pill-btn").forEach(b => b.classList.toggle("active", b === btn));
    renderExamples(btn.dataset.excat);
  });

  // FCF Builder
  const fcfSymSelect = document.getElementById("fcfSym");
  SYMBOLS.forEach(s => {
    const opt = document.createElement("option");
    opt.value = s.name;
    opt.textContent = `${s.sym}  ${s.name} (${s.cat})`;
    if (s.name === "Position") opt.selected = true;
    fcfSymSelect.appendChild(opt);
  });

  function updateFCF() {
    const symObj = SYMBOLS.find(s => s.name === fcfSymSelect.value);
    const zone = document.getElementById("fcfZone").value;
    const tol = document.getElementById("fcfTol").value || "0.00";
    const mod = document.getElementById("fcfMod").value;
    const extra = document.getElementById("fcfExtra").value;
    const d1 = document.getElementById("fcfPrimary").value;
    const d1m = document.getElementById("fcfPrimaryMod").value;
    const d2 = document.getElementById("fcfSecondary").value;
    const d3 = document.getElementById("fcfTertiary").value;

    const cells = [
      `<div class="fcf-cell">${symObj.sym}</div>`,
      `<div class="fcf-cell">${zone ? `<span>${zone}</span>` : ""}<span>${tol}</span>${mod ? `<span class="fcf-mod">${mod}</span>` : ""}${extra ? `<span class="fcf-mod">${extra}</span>` : ""}</div>`
    ];
    if (d1) cells.push(`<div class="fcf-cell"><span>${d1}</span>${d1m ? `<span class="fcf-mod">${d1m}</span>` : ""}</div>`);
    if (d2) cells.push(`<div class="fcf-cell"><span>${d2}</span></div>`);
    if (d3) cells.push(`<div class="fcf-cell"><span>${d3}</span></div>`);

    document.getElementById("fcfPreview").innerHTML = cells.join("");

    const modText = mod === "M" ? "at Maximum Material Condition (bonus tolerance applies)" : mod === "L" ? "at Least Material Condition (bonus tolerance applies)" : "Regardless of Feature Size (RFS default)";
    const zoneText = zone === "⌀" ? "cylindrical" : zone === "S⌀" ? "spherical" : "parallel-plane / uniform";
    const datums = [d1 ? `Datum ${d1}${d1m === "M" ? " (MMB)" : d1m === "L" ? " (LMB)" : " (RMB)"}` : null, d2 ? `Datum ${d2}` : null, d3 ? `Datum ${d3}` : null].filter(Boolean);

    document.getElementById("fcfReading").innerHTML =
      `This feature's <strong>${symObj.name.toLowerCase()}</strong> must stay within a <strong>${zoneText} tolerance zone of ${tol}</strong> ${modText}${datums.length ? `, relative to <strong>${datums.join(", then ")}</strong>` : " (no datums referenced)"}.`;

    const note = document.getElementById("fcfNote");
    if (symObj.cat === "Form" && datums.length) {
      note.innerHTML = `<strong>Warning:</strong> ${symObj.name} is a Form control and must <strong>never</strong> reference a datum in ASME Y14.5.`;
    } else if (symObj.cat === "Runout" && (mod || d1m)) {
      note.innerHTML = `<strong>Warning:</strong> Runout is always applied <strong>RFS</strong> — do not use Ⓜ or Ⓛ modifiers.`;
    } else if (symObj.datum === "Required" && !d1) {
      note.innerHTML = `<strong>Tip:</strong> ${symObj.name} normally requires at least a primary datum.`;
    } else {
      note.innerHTML = `<strong>Valid structure:</strong> Read left to right — symbol, zone &amp; tolerance, then datums in order of precedence.`;
    }
  }

  ["fcfSym", "fcfZone", "fcfTol", "fcfMod", "fcfExtra", "fcfPrimary", "fcfPrimaryMod", "fcfSecondary", "fcfTertiary"].forEach(id => {
    document.getElementById(id).addEventListener("input", updateFCF);
    document.getElementById(id).addEventListener("change", updateFCF);
  });

  // Calculators
  function updateVC() {
    const type = document.getElementById("vcType").value;
    const mod = document.getElementById("vcMod").value;
    const min = parseFloat(document.getElementById("vcMin").value) || 0;
    const max = parseFloat(document.getElementById("vcMax").value) || 0;
    const geo = parseFloat(document.getElementById("vcGeo").value) || 0;
    const act = parseFloat(document.getElementById("vcActual").value) || 0;

    const mmc = type === "internal" ? min : max;
    const lmc = type === "internal" ? max : min;
    const ref = mod === "MMC" ? mmc : lmc;
    let vc;
    if (mod === "MMC") {
      vc = type === "internal" ? mmc - geo : mmc + geo;
    } else {
      vc = type === "internal" ? lmc + geo : lmc - geo;
    }
    const bonus = Math.max(0, Math.abs(act - ref));
    const totalTol = geo + bonus;
    const inLimits = act >= min && act <= max;

    document.getElementById("vcResult").innerHTML = `
      <div>MMC: <strong>${mmc.toFixed(3)}</strong> | LMC: <strong>${lmc.toFixed(3)}</strong></div>
      <div class="result-highlight">Virtual Condition (VC): ${vc.toFixed(3)}</div>
      <div>Bonus Tolerance @ ${act.toFixed(3)}: <strong>+${bonus.toFixed(3)}</strong></div>
      <div>Total Allowed Geo Tol: <strong>${totalTol.toFixed(3)}</strong></div>
      <div style="color:${inLimits ? "var(--green)" : "var(--rose)"};">${inLimits ? "✓ Actual size is within limits." : "✕ Actual size is OUTSIDE size limits."}</div>
    `;
  }

  ["vcType", "vcMod", "vcMin", "vcMax", "vcGeo", "vcActual"].forEach(id => {
    document.getElementById(id).addEventListener("input", updateVC);
    document.getElementById(id).addEventListener("change", updateVC);
  });

  function updateFastener() {
    const mode = document.getElementById("fastCase").value;
    const H = parseFloat(document.getElementById("fastH").value) || 0;
    const F = parseFloat(document.getElementById("fastF").value) || 0;
    const T = mode === "floating" ? H - F : (H - F) / 2;

    document.getElementById("fastResult").innerHTML = `
      <div>Formula: <strong>${mode === "floating" ? "T = H − F" : "T = (H − F) / 2"}</strong></div>
      <div class="result-highlight">Allowed Position Tolerance: ⌀${T.toFixed(3)} Ⓜ</div>
      <div>Clearance (H − F): ${(H - F).toFixed(3)}</div>
    `;
  }

  ["fastCase", "fastH", "fastF"].forEach(id => {
    document.getElementById(id).addEventListener("input", updateFastener);
    document.getElementById(id).addEventListener("change", updateFastener);
  });

  // Glossary
  function renderGlossary(filter = "") {
    const q = filter.trim().toLowerCase();
    const items = q ? GLOSSARY.filter(g => g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)) : GLOSSARY;
    const grid = document.getElementById("glossaryGrid");
    if (!items.length) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;color:var(--text-muted);">No matching terms found.</div>`;
      return;
    }
    grid.innerHTML = items.map(g => `
      <div class="glossary-item">
        <div class="glossary-term">${g.term}</div>
        <div class="glossary-def">${g.def}</div>
      </div>
    `).join("");
  }

  document.getElementById("glossarySearch").addEventListener("input", e => renderGlossary(e.target.value));

  // Quiz
  function renderQuiz() {
    const card = document.getElementById("quizCard");
    if (quizIndex >= QUIZ.length) {
      const pct = Math.round((quizScore / QUIZ.length) * 100);
      card.innerHTML = `
        <span class="badge badge-green">Complete</span>
        <h3 style="font-size:1.35rem;margin-top:0.25rem;">You scored ${quizScore} / ${QUIZ.length} (${pct}%)</h3>
        <p style="color:var(--text-muted);">${pct >= 80 ? "Strong grasp of ASME Y14.5-2018! Feel free to look up any section in the Guide." : "Good run — check the relevant topic cards in the Guide and try again whenever you want."}</p>
        <div><button class="btn-primary" id="quizPlayAgainBtn">Try Again</button></div>
      `;
      document.getElementById("quizPlayAgainBtn").addEventListener("click", restartQuiz);
      return;
    }

    const q = QUIZ[quizIndex];
    quizAnswered = false;
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.85rem;color:var(--text-muted);">
        <span>Question ${quizIndex + 1} of ${QUIZ.length}</span>
        <span>Score: <strong>${quizScore}</strong></span>
      </div>
      <h3 style="font-size:1.1rem;margin-top:0.35rem;">${q.q}</h3>
      <div class="quiz-options">
        ${q.options.map((o, idx) => `<button type="button" class="quiz-opt" data-idx="${idx}">${o}</button>`).join("")}
      </div>
      <div id="quizFeedback" style="margin-top:0.5rem;"></div>
    `;

    card.querySelectorAll(".quiz-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const chosen = Number(btn.dataset.idx);
        const correct = chosen === q.ans;
        if (correct) quizScore++;

        card.querySelectorAll(".quiz-opt").forEach(b => {
          b.disabled = true;
          const idx = Number(b.dataset.idx);
          if (idx === q.ans) b.classList.add("correct");
          else if (idx === chosen && !correct) b.classList.add("wrong");
        });

        const fb = document.getElementById("quizFeedback");
        fb.innerHTML = `
          <div class="callout ${correct ? "callout-blue" : ""}">
            <strong>${correct ? "Correct!" : "Not quite."}</strong> ${q.exp}
          </div>
          <div style="margin-top:0.75rem;">
            <button type="button" class="btn-primary" id="quizNextBtn">${quizIndex + 1 < QUIZ.length ? "Next Question →" : "See Results"}</button>
          </div>
        `;
        document.getElementById("quizNextBtn").addEventListener("click", () => {
          quizIndex++;
          renderQuiz();
        });
      });
    });
  }

  function restartQuiz() {
    quizIndex = 0;
    quizScore = 0;
    renderQuiz();
  }

  document.getElementById("restartQuizBtn").addEventListener("click", restartQuiz);

  // Init
  renderTopicFilters();
  renderGuide();
  renderSymbols("all");
  renderModifiers();
  renderExamples("all");
  updateFCF();
  updateVC();
  updateFastener();
  renderGlossary("");
  renderQuiz();
})();

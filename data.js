window.GDT_DATA = {
  GUIDE_CATEGORIES: [
    {
      id: "foundations",
      label: "Foundations & Rules",
      title: "Foundations, Fundamental Rules & Size Limits",
      description: "Scope, cited standards, official definitions, fundamental rules, and size/modifier defaults (Sec. 1–5).",
      topics: [
        {
          id: "sec1",
          code: "Sec. 1",
          title: "Scope & Drawing Conventions",
          summary: "Defines scope, mandatory vs. recommended language (shall, should, may), standard invocation, and gaging neutrality.",
          grammar: [
            "<strong>shall</strong> denotes a mandatory standard requirement.",
            "<strong>should</strong> denotes a recommended engineering practice.",
            "<strong>may</strong> denotes an allowable option.",
            "<strong>UOS</strong> stands for <em>Unless Otherwise Specified</em> — standard defaults apply unless explicitly overridden.",
            "Standardized geometric symbols replace ambiguous prose notes."
          ],
          goldenRules: [
            "Once a drawing references <strong>ASME Y14.5-2018</strong>, <strong>Rule #1 (Sec. 5.8.1)</strong> and <strong>Rule #2 (Sec. 5.9.1)</strong> apply automatically across the drawing.",
            "Legacy drawings citing earlier editions (such as ASME Y14.5-2009) remain governed by that cited edition."
          ],
          background: [
            "Sets a single, consistent set of rules for defining part geometry on drawings and annotated 3D models so design, manufacturing, and inspection share one interpretation.",
            "Clarifies how the standard relates to other ASME Y14 documents and drawings without an explicit standard reference."
          ],
          foundation: [
            "<strong>Finished-Product Intent:</strong> Drawings specify functional requirements of the completed part — not machining methods or specific gage hardware.",
            "<strong>Text Precedence:</strong> Where text conflicts with an illustration or cited reference on dimensioning/tolerancing matters, the standard text governs.",
            "<strong>Reference to This Standard:</strong> Citing ASME Y14.5 brings all default rules (temperature, free state, RFS, RMB, Envelope Principle) into force UOS."
          ]
        },
        {
          id: "sec2",
          code: "Sec. 2",
          title: "References & Document Hierarchy",
          summary: "Lists companion ASME/ISO standards and clarifies authority when related engineering standards overlap.",
          grammar: [
            "Referenced documents are cited by formal designation (e.g., ASME Y14.1, Y14.2, Y14.3, Y14.6, Y14.8, Y14.36, Y14.38, Y14.41, Y14.43, Y14.100, and ASME B46.1).",
            "Drawing notes and abbreviations conform to companion ASME Y14 conventions."
          ],
          goldenRules: [
            "Companion drawing-format and surface-texture standards do not alter <strong>Rule #1</strong> size envelopes or <strong>Rule #2</strong> RFS/RMB defaults."
          ],
          background: [
            "Engineering drawings rely on specialized companion standards for line conventions, screw threads, castings, surface texture, digital models, and gaging — allowing ASME Y14.5 to concentrate on dimensioning and tolerancing."
          ],
          foundation: [
            "<strong>Cited Standards:</strong> Invoked ASME standards supplement sheet layout, digital product definition, and surface roughness without duplicating tolerancing rules.",
            "<strong>Conflict Rule:</strong> For dimensioning and tolerancing interpretation, ASME Y14.5 takes precedence over cited companion documents.",
            "<strong>Additional Sources:</strong> Informational references (including ISO GPS standards) provide context without overriding ASME Y14.5."
          ]
        },
        {
          id: "sec3",
          code: "Sec. 3",
          title: "Definitions & Core Vocabulary",
          summary: "Establishes the 70 official terms (Sec. 3.1–3.70) covering features, envelopes, boundaries, conditions, and datum terminology.",
          grammar: [
            "Distinguishes feature <strong>conditions</strong> (<strong>MMC, LMC, RFS</strong>) from datum <strong>boundaries</strong> (<strong>MMB, LMB, RMB</strong>).",
            "Distinguishes <strong>actual local size (Sec. 3.57)</strong> from <strong>actual mating envelope (Sec. 3.29)</strong> and <strong>actual minimum material envelope (Sec. 3.30)</strong>.",
            "Distinguishes <strong>unrelated AME</strong> (free orientation/location) from <strong>related AME</strong> (constrained to datums)."
          ],
          goldenRules: [
            "<strong>Rule #1</strong> uses the <strong>unrelated actual mating envelope (Sec. 3.29)</strong> at <strong>MMC (Sec. 3.41)</strong> alongside <strong>actual local size (Sec. 3.57)</strong> checks toward <strong>LMC (Sec. 3.40)</strong>.",
            "<strong>Rule #2</strong> applies <strong>regardless of feature size (RFS, Sec. 3.50)</strong> to geometric tolerances and <strong>regardless of material boundary (RMB, Sec. 3.51)</strong> to datum references unless modified."
          ],
          background: [
            "Informal shop terms often confuse physical surfaces with theoretical axes or confuse feature size limits with datum fit. Section 3 provides exact definitions so every measurement is unambiguous."
          ],
          foundation: [
            "<strong>Feature vs. Feature of Size (Sec. 3.31, 3.35):</strong> Distinguishes general surfaces from <strong>regular features of size (Sec. 3.35.2)</strong> (cylinders, spheres, or two opposed parallel planes/elements) and <strong>irregular features of size (Sec. 3.35.1)</strong>.",
            "<strong>Boundaries (Sec. 3.2–3.5):</strong> Defines <strong>inner boundary (IB)</strong>, <strong>outer boundary (OB)</strong>, <strong>MMB</strong>, and <strong>LMB</strong>.",
            "<strong>Virtual Condition (VC, Sec. 3.70) &amp; Resultant Condition (RC, Sec. 3.54):</strong> Constant worst-case and opposite-extreme boundaries formed by combining size limits with geometric tolerances."
          ]
        },
        {
          id: "sec4",
          code: "Sec. 4",
          title: "Fundamental Rules & Dimensioning Practices",
          summary: "The Fundamental Rules, units of measure, dimension types, feature callouts, and location dimensioning defaults.",
          grammar: [
            "<strong>Basic dimension (Sec. 3.26):</strong> Value inside a rectangular frame representing theoretically exact geometry.",
            "<strong>Reference dimension (Sec. 3.28):</strong> Enclosed in parentheses <span class='code-inline'>( )</span> for information only, without tolerance.",
            "<strong>MAX / MIN / REF / STOCK:</strong> Standard qualifiers controlling limits or exemptions.",
            "<strong>Continuous feature (CF, Sec. 3.10–3.11):</strong> Groups interrupted features to act as one feature or feature of size."
          ],
          goldenRules: [
            "<strong>Rule #1</strong> enforces perfect form at MMC for individual regular features of size controlled only by size limits.",
            "Fundamental Rules mandate that every dimension has a tolerance (unless basic, reference, MAX, MIN, or stock) and that all tolerances apply at <strong>20 °C (68 °F)</strong> in the <strong>free state (Sec. 3.38)</strong> UOS."
          ],
          background: [
            "Fundamental rules prevent common drawing failures such as missing tolerances, duplicate dimensions, unstated clamping forces, and scaling measurements directly off prints."
          ],
          foundation: [
            "<strong>Complete Definition:</strong> Every feature must be fully defined; prints shall not be scaled to determine dimensions.",
            "<strong>Implied 90° Angles:</strong> Surfaces shown at 90° without a stated angle carry the general angular tolerance (or basic 90° when controlled by a feature control frame).",
            "<strong>Finish &amp; Process Neutrality:</strong> Dimensions apply after finishing/coating UOS and define part geometry rather than manufacturing processes.",
            "<strong>Feature Notation:</strong> Standardizes callouts for diameters, radii, counterbores, spotfaces, countersinks, chamfers, and coordinate/polar locations."
          ]
        },
        {
          id: "sec5a",
          code: "Sec. 5 (5.1–5.7)",
          title: "Direct Tolerancing, Limits & Origin Dimensioning",
          summary: "Limit and plus-or-minus dimensioning, decimal practices, single limits (MIN/MAX), tolerance accumulation, and dimension origin (5.1–5.7).",
          grammar: [
            "<strong>Limit dimensioning:</strong> High limit stacked over low limit (or low–high inline).",
            "<strong>Bilateral / Unilateral tolerances (Sec. 3.63, 3.65):</strong> Equal bilateral (<span class='code-inline'>±</span>), unequal bilateral, or single-direction unilateral.",
            "<strong>MIN / MAX (Sec. 5.5):</strong> Single-limit tolerances where design context bounds the opposite extreme.",
            "<strong>Dimension origin symbol (Sec. 5.7):</strong> Small circle on the extension line indicating which surface serves as the origin."
          ],
          goldenRules: [
            "Direct limits of size establish the <strong>MMC</strong> and <strong>LMC</strong> boundaries used by <strong>Rule #1</strong>.",
            "Where geometric controls supplement direct dimensions, <strong>Rule #2</strong> sets them to <strong>RFS</strong> unless modified."
          ],
          background: [
            "Direct tolerancing handles size dimensions and simple linear features, while origin symbols and profile tolerances prevent unintended stack-up between surfaces."
          ],
          foundation: [
            "<strong>Interpretation of Limits (Sec. 5.3):</strong> All limit digits are absolute (trailing unseen digits are zero).",
            "<strong>Plated or Coated Parts (Sec. 5.4.1):</strong> Drawings shall specify whether dimensional limits apply before or after plating/coating.",
            "<strong>Tolerance Accumulation (Sec. 5.6):</strong> Profile tolerances referenced to datums minimize stack-up compared with chained surface-to-surface tolerances.",
            "<strong>Dimensions Related to an Origin (Sec. 5.7):</strong> High points of the specified origin surface establish the measurement plane (does not create a full DRF)."
          ]
        },
        {
          id: "sec5b",
          code: "Sec. 5 (5.8–5.18)",
          title: "Limits of Size (Rule #1), Modifiers (Rule #2) & Boundaries",
          summary: "Rule #1 Envelope Principle (5.8.1), Rule #2 RFS/RMB defaults (5.9.1), threads/gears (5.10–5.11), boundaries, tapers, radius, tangent plane, and SPC.",
          grammar: [
            "<strong>Ⓜ</strong> — Maximum Material Condition (MMC) or Maximum Material Boundary (MMB).",
            "<strong>Ⓛ</strong> — Least Material Condition (LMC) or Least Material Boundary (LMB).",
            "<strong>No symbol</strong> — signifies <strong>RFS</strong> on geometric tolerances and <strong>RMB</strong> on datum references.",
            "<strong>Ⓘ</strong> — Independency symbol (overrides Rule #1).",
            "<strong>CR / R</strong> — Controlled Radius vs. standard Radius (Sec. 5.16); <strong>ST</strong> — Statistical Tolerancing (Sec. 5.18)."
          ],
          goldenRules: [
            "<strong>Rule #1 — The Envelope Principle (Sec. 5.8.1):</strong> For an individual regular feature of size, the surface(s) shall not extend beyond an envelope of perfect form at <strong>MMC</strong>, while <strong>actual local size</strong> stays within <strong>LMC</strong>. No default perfect-form envelope exists at LMC unless LMC modification is invoked.",
            "<strong>Rule #2 — RFS and RMB Default (Sec. 5.9.1):</strong> <strong>RFS</strong> applies to each geometric tolerance value and <strong>RMB</strong> applies to each datum feature reference where no modifying symbol is specified. Note: circular runout, total runout, surface orientation, profile of a line, profile of a surface, circularity, and cylindricity cannot use MMC or LMC."
          ],
          background: [
            "Rules #1 and #2 anchor every GD&amp;T evaluation, while Sec. 5.9.2–5.18 define the surface method vs. axis method, zero tolerancing, screw thread pitch-cylinder defaults, and specialized boundary rules."
          ],
          foundation: [
            "<strong>Exceptions to Rule #1 (Sec. 5.8.2):</strong> Commercial stock items, free-state modifier (Ⓕ), straightness/flatness applied to a feature of size, Independency (Ⓘ), and average diameter (Sec. 8.5).",
            "<strong>Surface Method Precedence (Sec. 5.9.2):</strong> When tolerances apply at MMC or LMC, verifying that the surface does not violate the <strong>VC boundary</strong> takes precedence over axis checks.",
            "<strong>Threads, Gears &amp; Splines (Sec. 5.10–5.11):</strong> Screw thread controls apply to the pitch cylinder UOS; gears/splines require explicit designation (PITCH DIA, MAJOR DIA, or MINOR DIA).",
            "<strong>Angular Surfaces, Tapers &amp; Radius (Sec. 5.13–5.17):</strong> Covers wedge-shaped angular zones, conical/flat tapers, Controlled Radius (fair curve without reversals), Tangent Plane (Ⓣ), and SPC notes (Sec. 5.18)."
          ]
        }
      ]
    },
    {
      id: "symbology",
      label: "Symbols & Frames",
      title: "Symbology & Feature Control Frames",
      description: "Official symbols, modifying symbols, Feature Control Frame syntax, placement, and zone shapes (Sec. 6).",
      topics: [
        {
          id: "sec6",
          code: "Sec. 6",
          title: "Symbology & Feature Control Frames",
          summary: "Covers the 12 geometric characteristic symbols, modifying symbols, Feature Control Frame structure, placement, and tabulated tolerances.",
          grammar: [
            "<strong>Feature Control Frame (Sec. 3.34):</strong> Read left-to-right: <strong>[Characteristic Symbol] | [Zone Shape + Tolerance + Modifiers] | [Primary Datum + Modifier] | [Secondary] | [Tertiary]</strong>.",
            "<strong>Zone Shapes:</strong> <strong>⌀</strong> = cylindrical or circular zone; <strong>S⌀</strong> = spherical zone; omitted = two parallel planes or uniform boundaries.",
            "<strong>Core Modifying Symbols:</strong> <strong>Ⓜ</strong> (MMC/MMB), <strong>Ⓛ</strong> (LMC/LMB), <strong>℗</strong> (Projected Tolerance Zone), <strong>Ⓕ</strong> (Free State), <strong>Ⓣ</strong> (Tangent Plane), <strong>Ⓤ</strong> (Unequally Disposed Profile), <strong>Ⓘ</strong> (Independency), <strong>Δ</strong> (Dynamic Profile Tolerance Modifier), <strong>CF</strong> (Continuous Feature), <strong>↔</strong> (Between), <strong>○</strong> (All Around), <strong>◎</strong> (All Over)."
          ],
          goldenRules: [
            "<strong>Rule #1</strong> remains active on features of size unless overridden inside/near the frame (such as <strong>Ⓘ</strong> or derived-median-line straightness).",
            "<strong>Rule #2</strong> governs every unmodified box: no material modifier after the tolerance means <strong>RFS</strong>; no boundary modifier after a datum letter means <strong>RMB</strong>."
          ],
          background: [
            "ASME Y14.5-2018 uses <strong>12 active geometric characteristic symbols</strong> (after retiring Concentricity and Symmetry from the 2009 edition) so print callouts remain compact and internationally consistent."
          ],
          foundation: [
            "<strong>Placement Semantics:</strong> Placing an FCF beneath a size dimension applies it to the feature axis or center plane; attaching it directly to a surface or extension line controls the surface or line elements.",
            "<strong>Composite vs. Stacked Frames:</strong> A single shared characteristic symbol spanning two rows is a composite frame; separate characteristic symbols form independent stacked segments.",
            "<strong>Tabulated Tolerances:</strong> Allows variable tolerance values inside FCFs to reference a drawing table across part families."
          ]
        }
      ]
    },
    {
      id: "datums",
      label: "Datums & DRFs",
      title: "Datum Reference Frames & Datum Targets",
      description: "Constraining 6 degrees of freedom, simulators, precedence, MMB/LMB/RMB, simultaneous requirements, and datum targets (Sec. 7).",
      topics: [
        {
          id: "sec7a",
          code: "Sec. 7 (7.1–7.10)",
          title: "Degrees of Freedom, DRFs & Order of Precedence",
          summary: "Explains the 6 degrees of freedom (x, y, z, u, v, w), true geometric counterparts, datum feature simulators, and precedence.",
          grammar: [
            "<strong>Datum Feature Symbol:</strong> Capital letter inside a square box attached to a datum feature or its size dimension.",
            "<strong>Order of Precedence:</strong> Left-to-right datum letters in the FCF specify <strong>Primary</strong>, <strong>Secondary</strong>, and <strong>Tertiary</strong> establishment.",
            "<strong>Common Datum:</strong> Two datum letters separated by a hyphen (e.g., <span class='code-inline'>A−B</span>) establish a single datum (such as a shared axis)."
          ],
          goldenRules: [
            "<strong>Rule #1</strong> controls form on individual regular features of size selected as datum features (UOS).",
            "<strong>Rule #2</strong> sets all datum feature references to <strong>RMB (Sec. 3.51)</strong> by default unless <strong>MMB (Ⓜ)</strong> or <strong>LMB (Ⓛ)</strong> is explicitly specified."
          ],
          background: [
            "Every rigid body has 6 degrees of freedom (three translations and three rotations). A <strong>Datum Reference Frame (DRF, Sec. 3.19)</strong> locks part orientation and location consistently during both machining and inspection."
          ],
          foundation: [
            "<strong>True Geometric Counterpart vs. Datum Feature Simulator (Sec. 3.66, 3.18):</strong> Theoretical perfect geometry derived from the datum feature vs. physical or mathematical inspection simulator.",
            "<strong>Precedence Order Matters:</strong> Contacting the primary datum first, secondary second, and tertiary third prevents rocking ambiguity — changing <span class='code-inline'>|A|B|C|</span> to <span class='code-inline'>|B|A|C|</span> changes part orientation.",
            "<strong>Planar, Cylindrical &amp; Width Datums:</strong> Explains how planes constrain up to 3 DOF, cylinders constrain 4 DOF (axis), and secondary/tertiary features lock remaining translation and rotation."
          ]
        },
        {
          id: "sec7b",
          code: "Sec. 7 (7.11–7.24)",
          title: "MMB, LMB, RMB, Simultaneous Reqts & Datum Targets",
          summary: "Covers datum feature shift/displacement, irregular feature datums, simultaneous vs. separate requirements, restraint, and datum targets.",
          grammar: [
            "<strong>Ⓜ</strong> after a datum letter = <strong>Maximum Material Boundary (MMB, Sec. 3.4)</strong>.",
            "<strong>Ⓛ</strong> after a datum letter = <strong>Least Material Boundary (LMB, Sec. 3.3)</strong>.",
            "<strong>No modifier</strong> after a datum letter = <strong>Regardless of Material Boundary (RMB, Sec. 3.51)</strong>.",
            "<strong>SEP REQT</strong> — note separating simultaneous requirements; <strong>[x, y, z, u, v, w]</strong> — customized DRF DOF notation."
          ],
          goldenRules: [
            "<strong>Rule #2 (RMB Default):</strong> Under RMB, the datum feature simulator expands or contracts to make maximum contact with the datum feature extremities.",
            "Under <strong>MMB</strong> or <strong>LMB</strong>, the simulator stays at a fixed boundary size, allowing <strong>datum feature shift/displacement</strong> as the actual datum feature departs from that boundary."
          ],
          background: [
            "Parts mating via clearance holes or pins can shift within their functional assembly clearance, while warped, cast, or flexible parts cannot establish stable full-plane datums without targeted contact points or restraint."
          ],
          foundation: [
            "<strong>Datum Feature Shift / Displacement:</strong> Relative movement permitted between a datum feature and its simulator when departing from MMB/LMB (while simulated datum extremities remain within MMB/LMB).",
            "<strong>Simultaneous Requirements (Sec. 3.56):</strong> FCFs sharing identical DRFs (same datums, precedence, and modifiers) apply simultaneously as one pattern unless marked <strong>SEP REQT</strong>.",
            "<strong>Restrained Condition (Sec. 3.53):</strong> Defines simulated mounting forces when flexible parts require clamping for inspection.",
            "<strong>Datum Targets (Sec. 3.21):</strong> Uses target points, lines, and limited areas to establish repeatable datums on irregular or cast surfaces."
          ]
        }
      ]
    },
    {
      id: "controls",
      label: "Geometric Controls",
      title: "Geometric Tolerances (Form, Orientation, Position, Profile & Runout)",
      description: "The 5 families covering all 12 active geometric characteristic tolerances (Sec. 8–12).",
      topics: [
        {
          id: "sec8",
          code: "Sec. 8",
          title: "Tolerances of Form",
          summary: "Straightness (⎯), Flatness (⏥), Circularity/Roundness (○), Cylindricity (⌭), and Average Diameter (Sec. 8.5).",
          grammar: [
            "<strong>⎯ Straightness</strong> (surface line elements without ⌀, or derived median line with ⌀).",
            "<strong>⏥ Flatness</strong> (surface or derived median plane).",
            "<strong>○ Circularity (Roundness)</strong> (each circular cross-section).",
            "<strong>⌭ Cylindricity</strong> (entire cylindrical surface).",
            "<strong>Form FCFs never reference datums.</strong>"
          ],
          goldenRules: [
            "<strong>Rule #1:</strong> Regular features of size already have form bounded by their MMC envelope. Surface straightness/flatness tolerances must be smaller than the size tolerance; however, straightness with ⌀ or flatness of a derived median plane overrides Rule #1.",
            "<strong>Rule #2:</strong> Circularity and cylindricity are always <strong>RFS</strong> and cannot take Ⓜ or Ⓛ. Derived median line/plane controls default to RFS unless Ⓜ or Ⓛ is specified."
          ],
          background: [
            "Form controls govern the intrinsic geometry of a feature relative to itself, independent of external orientation or location."
          ],
          foundation: [
            "<strong>Straightness &amp; Flatness:</strong> Two parallel lines or two parallel planes bound surface elements (or cylindrical/parallel zones bound derived median lines/planes).",
            "<strong>Circularity vs. Cylindricity:</strong> Circularity evaluates 2D cross-sections independently; cylindricity evaluates roundness, straightness, and taper simultaneously across the 3D cylinder.",
            "<strong>Average Diameter (Sec. 8.5):</strong> Mean of multiple cross-sectional two-point measurements used for thin-walled flexible rings or tubes."
          ]
        },
        {
          id: "sec9",
          code: "Sec. 9",
          title: "Tolerances of Orientation",
          summary: "Angularity (∠), Perpendicularity (⊥), Parallelism (∥), Tangent Plane (Ⓣ), and orientation vs. form.",
          grammar: [
            "<strong>∠ Angularity</strong> — inclined at a specified basic angle (other than 0° or 90°) to datum(s).",
            "<strong>⊥ Perpendicularity</strong> — at a basic 90° angle to datum(s).",
            "<strong>∥ Parallelism</strong> — equidistant (basic 0°) relative to datum(s).",
            "<strong>Ⓣ Tangent Plane</strong> — optional modifier restricting evaluation to the high-point contacting plane.",
            "Orientation FCFs <strong>always include at least one datum reference</strong>."
          ],
          goldenRules: [
            "<strong>Rule #1</strong> still bounds individual feature form unless overridden; orientation controls tilt relative to the DRF.",
            "<strong>Rule #2 (Sec. 5.9.1 Note):</strong> Orientation applied to a <strong>surface</strong> is always <strong>RFS</strong> (cannot use MMC/LMC). Orientation applied to the axis or center plane of a feature of size defaults to RFS unless <strong>Ⓜ</strong> or <strong>Ⓛ</strong> is shown."
          ],
          background: [
            "Orientation tolerances control angular tilt relative to a Datum Reference Frame without constraining translational location."
          ],
          foundation: [
            "<strong>Surface Orientation Refines Form:</strong> Two parallel orientation planes applied to a surface (without Ⓣ) also control flatness/straightness within that zone.",
            "<strong>Axis / Center Plane Orientation:</strong> Uses ⌀ for cylindrical axis zones or parallel planes for center planes.",
            "<strong>Tangent Plane (Ⓣ):</strong> Evaluates only the plane contacting surface high points when mating alignment matters more than local surface waviness."
          ]
        },
        {
          id: "sec10a",
          code: "Sec. 10 (10.1–10.2)",
          title: "Tolerances of Position — Fundamentals I",
          summary: "Positional tolerancing (⌖), basic true position, RFS/MMC/LMC application, and zero positional tolerance at MMC.",
          grammar: [
            "<strong>⌖ Position</strong> combined with boxed <strong>basic dimensions</strong> locating <strong>true position (Sec. 3.67)</strong> relative to a DRF.",
            "<strong>⌀</strong> defines a cylindrical tolerance zone for cylindrical features; omitted ⌀ defines parallel planes for widths/slots.",
            "<strong>0 Ⓜ</strong> specifies <strong>zero positional tolerance at MMC</strong>."
          ],
          goldenRules: [
            "<strong>Rule #1</strong> governs each individual hole, pin, or width within its limits of size.",
            "<strong>Rule #2:</strong> Without Ⓜ or Ⓛ, position applies <strong>RFS</strong> (fixed zone size). With <strong>Ⓜ</strong> (or <strong>Ⓛ</strong>), additional positional tolerance equal to the feature's departure from MMC (or LMC) is available, while the surface obeys the constant <strong>VC boundary</strong>."
          ],
          background: [
            "Positional tolerancing eliminates the non-uniform square tolerance zones of plus-or-minus coordinate dimensions and aligns directly with mating fastener clearance."
          ],
          foundation: [
            "<strong>True Position &amp; DRF:</strong> Basic dimensions define exact target locations from specified datums.",
            "<strong>MMC &amp; Virtual Condition (VC):</strong> Guarantees functional assembly clearance across worst-case mating parts (fixed and floating fastener cases).",
            "<strong>LMC Application:</strong> Protects minimum wall thickness or minimum edge distance where material conservation is critical.",
            "<strong>Zero Positional Tolerance at MMC:</strong> Allows full clearance to be consumed by either size variation or location variation without falsely rejecting functional parts."
          ]
        },
        {
          id: "sec10b",
          code: "Sec. 10 (10.3–10.7)",
          title: "Tolerances of Position — Fundamentals II, Patterns & Coaxiality",
          summary: "Projected tolerance zone (℗), bidirectional positioning, composite (PLTZF/FRTZF) vs. multiple single-segment FCFs, patterns, and coaxial/symmetrical controls.",
          grammar: [
            "<strong>℗ Projected Tolerance Zone</strong> (with minimum projection height when required).",
            "<strong>Composite Positional FCF:</strong> Single <strong>⌖</strong> spanning two rows — upper row = <strong>PLTZF (Sec. 3.45)</strong>; lower row = <strong>FRTZF (Sec. 3.36)</strong>.",
            "<strong>Multiple Single-Segment FCFs:</strong> Separate <strong>⌖</strong> symbols stacked — lower segment controls both orientation and location to any repeated datums."
          ],
          goldenRules: [
            "<strong>Rule #1</strong> applies individually to each feature of size in a pattern.",
            "<strong>Rule #2</strong> applies independently to every tolerance segment and datum reference (RFS / RMB default unless Ⓜ or Ⓛ is specified)."
          ],
          background: [
            "Fastener patterns often need tight hole-to-hole spacing while permitting looser location relative to part edges, and tapped holes require tolerance zones projected through the thickness of mating plates."
          ],
          foundation: [
            "<strong>Projected Tolerance Zone (℗):</strong> Extends the positional zone outward along the mating part thickness so fastener tilt cannot cause interference.",
            "<strong>Composite vs. Single-Segment:</strong> In composite position, datums in the FRTZF lower row constrain orientation only (not translation). In two single-segment FCFs, repeated datums constrain both orientation and location.",
            "<strong>Patterns &amp; Coaxial Controls:</strong> Covers pattern location, coaxial feature controls (Position replacing legacy Concentricity), and symmetrical relationships (Position replacing legacy Symmetry)."
          ]
        },
        {
          id: "sec11",
          code: "Sec. 11",
          title: "Tolerances of Profile",
          summary: "Profile of a Surface (⌓), Profile of a Line (⌒), tolerance zone boundaries (bilateral, unilateral, unequally disposed Ⓤ), composite profile, and Dynamic Profile (Δ).",
          grammar: [
            "<strong>⌓ Profile of a Surface</strong> (3D uniform boundary around true profile).",
            "<strong>⌒ Profile of a Line</strong> (2D cross-sectional boundary).",
            "<strong>Ⓤ Unequally Disposed Profile:</strong> Number after <strong>Ⓤ</strong> specifies tolerance allowed in the direction adding material outside the true profile.",
            "<strong>Δ Dynamic Profile Tolerance Modifier (Sec. 3.61, 11.10):</strong> Allows uniform boundary expansion/contraction normal to the true profile while controlling shape.",
            "<strong>○ All Around</strong>, <strong>◎ All Over</strong>, and <strong>↔ Between</strong> define profile extent."
          ],
          goldenRules: [
            "<strong>Rule #1</strong> applies only to features of size; profile tolerances may control size, form, orientation, and location directly from basic profiles and datums.",
            "<strong>Rule #2 (Sec. 5.9.1 Note):</strong> Profile of a surface and profile of a line <strong>cannot</strong> be modified with <strong>Ⓜ</strong> or <strong>Ⓛ</strong> (though datum feature references inside the FCF may use MMB or LMB)."
          ],
          background: [
            "Irregular contours, castings, sculpted surfaces, and complex cutouts cannot be defined effectively by linear size tolerances alone. Profile anchors tolerances directly to exact basic geometry or CAD profiles."
          ],
          foundation: [
            "<strong>Zone Disposition:</strong> Default is bilateral equally disposed; <span class='code-inline'>Ⓤ 0</span> is unilateral inside; <span class='code-inline'>Ⓤ (full value)</span> is unilateral outside.",
            "<strong>Composite vs. Single-Segment Profile:</strong> Separates overall profile location from tighter shape refinement.",
            "<strong>Dynamic Profile Modifier (Δ):</strong> Added in ASME Y14.5-2018 to allow uniform contour progression (size variation) while tightly controlling profile form."
          ]
        },
        {
          id: "sec12",
          code: "Sec. 12",
          title: "Tolerances of Runout",
          summary: "Circular Runout (↗), Total Runout (⌰), coaxial/planar tolerance zones about a datum axis, and runout vs. size.",
          grammar: [
            "<strong>↗ Circular Runout</strong> — individual circular element (radial) or circular cross-section (axial) control.",
            "<strong>⌰ Total Runout</strong> — full-surface simultaneous control across the entire cylinder or end face.",
            "Runout FCFs <strong>always reference a datum axis</strong> (single axis or common datum such as <span class='code-inline'>A−B</span>) and <strong>never carry Ⓜ or Ⓛ</strong>."
          ],
          goldenRules: [
            "<strong>Rule #1</strong> continues to govern feature size and form independently.",
            "<strong>Rule #2 (Sec. 5.9.1 Note):</strong> Circular runout and total runout apply strictly <strong>RFS</strong> and cannot be modified with MMC or LMC."
          ],
          background: [
            "Rotating shafts, bearing surfaces, and sealing faces require controlled coaxiality and form relative to their axis of rotation. ASME Y14.5-2018 updated runout definitions strictly to tolerance-zone geometry rather than dial-indicator procedures."
          ],
          foundation: [
            "<strong>Circular Runout (Sec. 3.55.1):</strong> Bounds each circular slice independently around the datum axis (combining circularity and coaxiality per cross-section).",
            "<strong>Total Runout (Sec. 3.55.2):</strong> Bounds the entire surface simultaneously relative to the datum axis (combining cylindricity and coaxiality on cylinders, or flatness and perpendicularity on planar faces)."
          ]
        }
      ]
    },
    {
      id: "appendices",
      label: "Appendices & Changes",
      title: "Mandatory & Nonmandatory Appendices (I, A–D)",
      description: "Alternate practices, 2009→2018 updates, fastener positional formulas, symbol proportions, and retired practices.",
      topics: [
        {
          id: "appx",
          code: "Appendices I & A–D",
          title: "Alternate Practices, 2009→2018 Changes & Formulas",
          summary: "Summarizes Mandatory Appendix I (alternate practices) and Nonmandatory Appendices A (changes), B (formulas), C (symbols), and D (former practices).",
          grammar: [
            "<strong>Mandatory Appendix I:</strong> Alternate practices where coordinate/directly applied tolerancing interfaces with geometric controls.",
            "<strong>Nonmandatory Appendix A:</strong> Principal changes and improvements from ASME Y14.5-2009 to Y14.5-2018.",
            "<strong>Nonmandatory Appendix B:</strong> Floating fastener (<span class='code-inline'>T = H − F</span>) and fixed fastener (<span class='code-inline'>T = (H − F) / 2</span> or <span class='code-inline'>H − F = T₁ + T₂</span>) formulas.",
            "<strong>Nonmandatory Appendix C &amp; D:</strong> Symbol construction proportions (multiples of text height <span class='code-inline'>h</span>), ISO comparison, and former practices."
          ],
          goldenRules: [
            "<strong>Rule #1 &amp; Rule #2:</strong> Appendix B fastener formulas assume both clearance holes and fasteners are evaluated at <strong>MMC (Ⓜ)</strong> so worst-case <strong>Virtual Condition</strong> clearance (<span class='code-inline'>H − F</span>) guarantees assembly."
          ],
          background: [
            "ASME Y14.5-2018 refined datum boundary theory, clarified surface-method precedence for MMC/LMC, introduced Dynamic Profile (Δ), and retired Concentricity and Symmetry."
          ],
          foundation: [
            "<strong>Retired Practices (Appendix D):</strong> Concentricity (◎), Symmetry (⌯), and the legacy Decision Diagram Appendix were removed for 2018; use Position, Profile, or Runout instead.",
            "<strong>Key 2018 Updates (Appendix A):</strong> Clarified datum feature shift/displacement rules, irregular feature of size definitions, and pure tolerance-zone explanation of runout.",
            "<strong>Fastener Formulas (Appendix B):</strong> Provides equations for floating fasteners, fixed fasteners, and minimum projected tolerance zone height."
          ]
        }
      ]
    }
  ],

  SYMBOLS: [
    { sym: "⎯", name: "Straightness", cat: "Form", datum: "No", desc: "Condition where an element of a surface, or derived median line, is a straight line (Sec. 3.61, 8.4.1)." },
    { sym: "⏥", name: "Flatness", cat: "Form", datum: "No", desc: "Condition of a surface or derived median plane having all elements in one plane (Sec. 3.37, 8.4.2)." },
    { sym: "○", name: "Circularity (Roundness)", cat: "Form", datum: "No", desc: "Condition where all surface points intersected perpendicular to an axis (or around a sphere center) are equidistant (Sec. 3.6, 8.4.3)." },
    { sym: "⌭", name: "Cylindricity", cat: "Form", datum: "No", desc: "Condition of a surface of revolution where all points are equidistant from a common axis (Sec. 3.13, 8.4.4)." },
    { sym: "⌒", name: "Profile of a Line", cat: "Profile", datum: "Optional", desc: "Controls a two-dimensional line element along a cross-section relative to a true profile (Sec. 3.49, 11.1)." },
    { sym: "⌓", name: "Profile of a Surface", cat: "Profile", datum: "Optional", desc: "Controls a three-dimensional surface within a uniform boundary relative to a true profile (Sec. 3.49, 11.1)." },
    { sym: "∠", name: "Angularity", cat: "Orientation", datum: "Required", desc: "Condition of a surface, center plane, or axis at a specified angle (other than 90°) from a datum plane or axis (Sec. 3.1, 9.3)." },
    { sym: "⊥", name: "Perpendicularity", cat: "Orientation", datum: "Required", desc: "Condition of a surface, center plane, or axis at a right angle (90°) to a datum plane or axis (Sec. 3.46, 9.3)." },
    { sym: "∥", name: "Parallelism", cat: "Orientation", datum: "Required", desc: "Condition of a surface, center plane, or axis equidistant along its extent from datum plane(s) or axis (Sec. 3.43, 9.3)." },
    { sym: "⌖", name: "Position", cat: "Location", datum: "Required*", desc: "Zone within which the center, axis, or center plane of a feature of size may vary from true position (Sec. 3.48, 10.1)." },
    { sym: "↗", name: "Circular Runout", cat: "Runout", datum: "Required", desc: "Controls circular element variations independently about a datum axis (Sec. 3.55.1, 12.2.1)." },
    { sym: "⌰", name: "Total Runout", cat: "Runout", datum: "Required", desc: "Controls the entire surface simultaneously relative to a datum axis (Sec. 3.55.2, 12.2.2)." }
  ],

  MODIFIERS: [
    { sym: "Ⓜ", name: "MMC / MMB", desc: "Maximum Material Condition (tolerance) or Maximum Material Boundary (datum feature reference)." },
    { sym: "Ⓛ", name: "LMC / LMB", desc: "Least Material Condition (tolerance) or Least Material Boundary (datum feature reference)." },
    { sym: "℗", name: "Projected Tolerance Zone", desc: "Extends the tolerance zone outward beyond the feature surface." },
    { sym: "Ⓣ", name: "Tangent Plane", desc: "Restricts evaluation to the plane contacting the high points of a surface." },
    { sym: "Ⓕ", name: "Free State", desc: "Specifies the tolerance applies in the unrestrained (free) state." },
    { sym: "Ⓤ", name: "Unequally Disposed Profile", desc: "Number following Ⓤ states tolerance allowed adding material outside the true profile." },
    { sym: "Ⓘ", name: "Independency", desc: "Overrides Rule #1 perfect form at MMC requirement on an individual feature of size." },
    { sym: "Δ", name: "Dynamic Profile Tolerance", desc: "Allows profile tolerance zone progression normal to the true profile while controlling shape." },
    { sym: "⌀", name: "Diameter", desc: "Specifies a cylindrical or circular tolerance zone (or circular feature)." }
  ],

  GLOSSARY: [
    { term: "Angularity", ref: "Sec. 3.1", cat: "Geometric Controls", def: "Condition of a surface, center plane, or axis at a specified basic angle (other than 90°) from a datum plane or axis." },
    { term: "Boundary, Inner (IB)", ref: "Sec. 3.2", cat: "Datums & Boundaries", def: "Worst-case boundary generated by the smallest feature (MMC for internal, LMC for external) minus the stated geometric tolerance and applicable additional tolerance." },
    { term: "Boundary, Least Material (LMB)", ref: "Sec. 3.3", cat: "Datums & Boundaries", def: "Limit defined by a tolerance or combination of tolerances existing on or inside the material of a datum feature." },
    { term: "Boundary, Maximum Material (MMB)", ref: "Sec. 3.4", cat: "Datums & Boundaries", def: "Limit defined by a tolerance or combination of tolerances existing on or outside the material of a datum feature." },
    { term: "Boundary, Outer (OB)", ref: "Sec. 3.5", cat: "Datums & Boundaries", def: "Worst-case boundary generated by the largest feature (LMC for internal, MMC for external) plus the stated geometric tolerance and applicable additional tolerance." },
    { term: "Circularity (Roundness)", ref: "Sec. 3.6", cat: "Geometric Controls", def: "Condition of a surface of revolution where all points intersected perpendicular to an axis (or around a sphere center) are equidistant." },
    { term: "Coaxiality", ref: "Sec. 3.7", cat: "Geometric Controls", def: "Condition where two or more surfaces of revolution share a coincident axis." },
    { term: "Complex Feature", ref: "Sec. 3.8", cat: "Features & Size", def: "Single surface of compound curvature or collection of features controlled as one entity." },
    { term: "Constraint", ref: "Sec. 3.9", cat: "Datums & Boundaries", def: "Limitation on translational and/or rotational degrees of freedom between a feature and a datum reference frame." },
    { term: "Continuous Feature (CF)", ref: "Sec. 3.10", cat: "Features & Size", def: "Group of two or more interrupted non-size features treated geometrically as a single continuous feature." },
    { term: "Continuous Feature of Size", ref: "Sec. 3.11", cat: "Features & Size", def: "Group of two or more interrupted features of size treated geometrically as a single regular feature of size." },
    { term: "Coplanarity", ref: "Sec. 3.12", cat: "Geometric Controls", def: "Condition of two or more surfaces having all elements lying in one plane." },
    { term: "Cylindricity", ref: "Sec. 3.13", cat: "Geometric Controls", def: "Condition of a surface of revolution where all points are equidistant from a common axis." },
    { term: "Datum", ref: "Sec. 3.14", cat: "Datums & Boundaries", def: "Theoretically exact point, axis, line, plane, or combination derived from a theoretical datum feature simulator." },
    { term: "Datum Axis", ref: "Sec. 3.15", cat: "Datums & Boundaries", def: "Axis of a datum feature simulator established from a cylindrical or conical datum feature." },
    { term: "Datum Center Plane", ref: "Sec. 3.16", cat: "Datums & Boundaries", def: "Center plane of a datum feature simulator established from opposed parallel datum surfaces." },
    { term: "Datum Feature", ref: "Sec. 3.17", cat: "Datums & Boundaries", def: "Actual part feature identified with a datum feature symbol or datum target symbol." },
    { term: "Datum Feature Simulator", ref: "Sec. 3.18", cat: "Datums & Boundaries", def: "Theoretical (exact inverse geometry) or physical (gage/fixture/CMM) surface used to establish a datum from a datum feature." },
    { term: "Datum Reference Frame (DRF)", ref: "Sec. 3.19", cat: "Datums & Boundaries", def: "Coordinate system of three mutually perpendicular intersecting datum planes used to orient and locate features." },
    { term: "Datum, Simulated", ref: "Sec. 3.20", cat: "Datums & Boundaries", def: "Point, axis, line, or plane derived from a physical datum feature simulator contacting the part." },
    { term: "Datum Target", ref: "Sec. 3.21", cat: "Datums & Boundaries", def: "Designated point, line, or limited area on a part used to contact a simulator and establish a datum." },
    { term: "Derived Median Line", ref: "Sec. 3.22", cat: "Features & Size", def: "Imperfect line formed by center points of cross-sections taken normal to the axis of the unrelated actual mating envelope." },
    { term: "Derived Median Plane", ref: "Sec. 3.23", cat: "Features & Size", def: "Imperfect plane formed by midpoints of all line segments normal to the center plane of the unrelated actual mating envelope." },
    { term: "Diameter, Average", ref: "Sec. 3.24", cat: "Features & Size", def: "Arithmetic average of several two-point diameter measurements across a flexible or thin-walled circular feature." },
    { term: "Dimension", ref: "Sec. 3.25", cat: "Dimensions & Rules", def: "Numerical value or mathematical expression in units of measure defining size, form, orientation, or location." },
    { term: "Dimension, Basic", ref: "Sec. 3.26", cat: "Dimensions & Rules", def: "Boxed numerical value specifying theoretically exact size, true profile, orientation, or location." },
    { term: "Dimension, Directly Toleranced", ref: "Sec. 3.27", cat: "Dimensions & Rules", def: "Dimension with an attached limit or plus/minus tolerance (not basic or reference)." },
    { term: "Dimension, Reference", ref: "Sec. 3.28", cat: "Dimensions & Rules", def: "Informational dimension in parentheses without tolerance; does not govern manufacturing or inspection." },
    { term: "Envelope, Actual Mating (AME)", ref: "Sec. 3.29", cat: "Envelopes & Conditions", def: "Tightest perfect-form counterpart inscribed inside an internal feature or circumscribed around an external feature contacting high points (related or unrelated to datums)." },
    { term: "Envelope, Actual Minimum Material", ref: "Sec. 3.30", cat: "Envelopes & Conditions", def: "Perfect-form counterpart expanded within an internal feature or contracted around an external feature contacting low points (related or unrelated to datums)." },
    { term: "Feature", ref: "Sec. 3.31", cat: "Features & Size", def: "General term for any physical portion of a part (surface, hole, pin, slot, tab) or its CAD representation." },
    { term: "Feature Axis", ref: "Sec. 3.32", cat: "Features & Size", def: "Axis of the unrelated actual mating envelope of a cylindrical or conical feature." },
    { term: "Feature, Center Plane of", ref: "Sec. 3.33", cat: "Features & Size", def: "Center plane of the unrelated actual mating envelope of two opposed parallel surfaces." },
    { term: "Feature Control Frame (FCF)", ref: "Sec. 3.34", cat: "Dimensions & Rules", def: "Rectangular multi-compartment frame specifying geometric characteristic, tolerance, modifiers, and datum references." },
    { term: "Feature of Size (FOS)", ref: "Sec. 3.35", cat: "Features & Size", def: "General classification covering irregular (Sec. 3.35.1) and regular (Sec. 3.35.2: cylindrical, spherical, circular, or opposed parallel planes) features associated with directly toleranced size dimensions." },
    { term: "Feature-Relating Tolerance Zone Framework (FRTZF)", ref: "Sec. 3.36", cat: "Geometric Controls", def: "Lower segment tolerance zone framework of a composite control, governing feature-to-feature spacing and orientation." },
    { term: "Flatness", ref: "Sec. 3.37", cat: "Geometric Controls", def: "Condition of a surface or derived median plane having all elements in one plane." },
    { term: "Free State", ref: "Sec. 3.38", cat: "Envelopes & Conditions", def: "Condition of a part subjected to no external clamping or restraint forces other than gravity." },
    { term: "Interruption", ref: "Sec. 3.39", cat: "Features & Size", def: "Gap or break separating portions of a feature (addressed by CF or separate specifications)." },
    { term: "Least Material Condition (LMC)", ref: "Sec. 3.40", cat: "Envelopes & Conditions", def: "Condition within size limits where a feature of size contains the minimum material (largest hole, smallest shaft)." },
    { term: "Maximum Material Condition (MMC)", ref: "Sec. 3.41", cat: "Envelopes & Conditions", def: "Condition within size limits where a feature of size contains the maximum material (smallest hole, largest shaft)." },
    { term: "Nonuniform Tolerance Zone", ref: "Sec. 3.42", cat: "Geometric Controls", def: "Profile tolerance zone whose boundary offset varies along a surface or between designated points." },
    { term: "Parallelism", ref: "Sec. 3.43", cat: "Geometric Controls", def: "Condition of a surface, center plane, or axis equidistant along its extent from datum plane(s) or axis." },
    { term: "Pattern", ref: "Sec. 3.44", cat: "Features & Size", def: "Two or more features or features of size controlled together by a geometric tolerance." },
    { term: "Pattern-Locating Tolerance Zone Framework (PLTZF)", ref: "Sec. 3.45", cat: "Geometric Controls", def: "Upper segment tolerance zone framework of a composite control locating and orienting a pattern to a DRF." },
    { term: "Perpendicularity", ref: "Sec. 3.46", cat: "Geometric Controls", def: "Condition of a surface, center plane, or axis at a basic 90° right angle to a datum plane or axis." },
    { term: "Plane, Tangent", ref: "Sec. 3.47", cat: "Datums & Boundaries", def: "Theoretically exact plane contacting the high points of a specified surface." },
    { term: "Position", ref: "Sec. 3.48", cat: "Geometric Controls", def: "Tolerance zone within which the center, axis, or center plane of a feature of size may vary from true position." },
    { term: "Profile", ref: "Sec. 3.49", cat: "Geometric Controls", def: "2D outline or 3D contour of a feature evaluated relative to a true profile." },
    { term: "Regardless of Feature Size (RFS)", ref: "Sec. 3.50", cat: "Envelopes & Conditions", def: "Default rule (Rule #2) requiring the stated geometric tolerance to hold at any actual size within size limits." },
    { term: "Regardless of Material Boundary (RMB)", ref: "Sec. 3.51", cat: "Datums & Boundaries", def: "Default datum rule (Rule #2) under which the datum feature simulator expands or contracts to make maximum contact with the datum feature." },
    { term: "Represented Line Element", ref: "Sec. 3.52", cat: "Features & Size", def: "Single line element on a surface in a defined plane or direction." },
    { term: "Restrained", ref: "Sec. 3.53", cat: "Envelopes & Conditions", def: "Condition of a non-rigid part held by specified clamping or forces during inspection." },
    { term: "Resultant Condition (RC)", ref: "Sec. 3.54", cat: "Envelopes & Conditions", def: "Opposite worst-case boundary generated by collective effects of MMC/LMC size limits, stated geometric tolerance, and maximum departure allowance." },
    { term: "Runout", ref: "Sec. 3.55", cat: "Geometric Controls", def: "Tolerance controlling surface variation relative to a datum axis — subdivided into Circular Runout (Sec. 3.55.1) and Total Runout (Sec. 3.55.2)." },
    { term: "Simultaneous Requirement", ref: "Sec. 3.56", cat: "Dimensions & Rules", def: "Requirement where multiple geometric controls sharing an identical DRF (same datums, order, and modifiers) apply together as one pattern." },
    { term: "Size, Actual Local", ref: "Sec. 3.57", cat: "Features & Size", def: "Any individual two-point distance measured across a feature of size." },
    { term: "Size, Limits of", ref: "Sec. 3.58", cat: "Features & Size", def: "Specified maximum and minimum permissible sizes of a feature of size." },
    { term: "Size, Nominal", ref: "Sec. 3.59", cat: "Features & Size", def: "General designation used to identify commercial stock or thread sizes." },
    { term: "Statistical Tolerancing", ref: "Sec. 3.60", cat: "Dimensions & Rules", def: "Assigning component tolerances based on statistical process capability rather than worst-case arithmetic stack-up." },
    { term: "Straightness", ref: "Sec. 3.61", cat: "Geometric Controls", def: "Condition where a surface line element or derived median line is a straight line." },
    { term: "Tolerance", ref: "Sec. 3.62", cat: "Dimensions & Rules", def: "Total permissible variation of a specified dimension or geometric characteristic." },
    { term: "Tolerance, Bilateral", ref: "Sec. 3.63", cat: "Dimensions & Rules", def: "Tolerance allowing variation on both sides of nominal — either equal bilateral (Sec. 3.63.1) or unequal bilateral (Sec. 3.63.2)." },
    { term: "Tolerance, Geometric", ref: "Sec. 3.64", cat: "Geometric Controls", def: "General term for tolerances controlling form, profile, orientation, location, and runout." },
    { term: "Tolerance, Unilateral", ref: "Sec. 3.65", cat: "Dimensions & Rules", def: "Tolerance allowing variation in only one direction from the specified dimension." },
    { term: "True Geometric Counterpart", ref: "Sec. 3.66", cat: "Datums & Boundaries", def: "Theoretically exact perfect boundary or best-fit geometry associated with a datum feature." },
    { term: "True Position", ref: "Sec. 3.67", cat: "Geometric Controls", def: "Theoretically exact location of a feature established by basic dimensions." },
    { term: "True Profile", ref: "Sec. 3.68", cat: "Geometric Controls", def: "Theoretically exact contour established by basic dimensions or CAD definition." },
    { term: "Uniform Tolerance Zone", ref: "Sec. 3.69", cat: "Geometric Controls", def: "Profile tolerance zone having constant width across the entire controlled profile." },
    { term: "Virtual Condition (VC)", ref: "Sec. 3.70", cat: "Envelopes & Conditions", def: "Constant boundary generated by the collective effects of a feature's MMC or LMC size limit and the geometric tolerance specified for that condition." },
    { term: "Rule #1: Envelope Principle", ref: "Sec. 5.8.1", cat: "Dimensions & Rules", def: "Limits of size control form and size of an individual regular feature of size: no surface violation of perfect form at MMC, and actual local size stays within LMC." },
    { term: "Rule #2: RFS and RMB Default", ref: "Sec. 5.9.1", cat: "Dimensions & Rules", def: "RFS applies to geometric tolerance values and RMB applies to datum references where no modifying symbol is specified." },
    { term: "Datum Feature Shift / Displacement", ref: "Sec. 7.11.11", cat: "Datums & Boundaries", def: "Relative movement permitted between a datum feature and its datum feature simulator when the datum feature departs from MMB or LMB." },
    { term: "Dynamic Profile Tolerance Modifier (Δ)", ref: "Sec. 11.10", cat: "Geometric Controls", def: "Permits uniform expansion or contraction of a profile boundary normal to the true profile while controlling profile shape." },
    { term: "Unequally Disposed Profile (Ⓤ)", ref: "Sec. 11.3", cat: "Geometric Controls", def: "Shifts a profile tolerance zone asymmetrically; the value after Ⓤ indicates maximum tolerance adding material outside true profile." },
    { term: "Independency (Ⓘ)", ref: "Sec. 5.8.3 / 6.3", cat: "Dimensions & Rules", def: "Modifying symbol overriding Rule #1 so perfect form at MMC is not required." },
    { term: "Projected Tolerance Zone (℗)", ref: "Sec. 10.3.3", cat: "Geometric Controls", def: "Extends a positional or orientation tolerance zone outward from the feature surface along the mating fastener length." },
    { term: "Separate Requirement (SEP REQT)", ref: "Sec. 7.19", cat: "Dimensions & Rules", def: "Note exempting controls sharing an identical DRF from simultaneous evaluation." },
    { term: "Zero Tolerance at MMC", ref: "Sec. 5.9.5 / 10.2", cat: "Geometric Controls", def: "Specifying 0 Ⓜ so all available variation shifts dynamically between size departure from MMC and geometric deviation." },
    { term: "Concentricity (Retired in 2018)", ref: "Appendix D", cat: "Geometric Controls", def: "Former 2009 control over median points of opposed elements relative to a datum axis; retired in 2018 in favor of Position, Profile, or Runout." },
    { term: "Symmetry (Retired in 2018)", ref: "Appendix D", cat: "Geometric Controls", def: "Former 2009 control over median points relative to a datum center plane; retired in 2018 in favor of Position or Profile." }
  ]
};

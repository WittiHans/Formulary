// Formula pack. Order: name|subject|category|expression|explanation|variables (;)|worked example|keywords
const PACK = `
Discriminant|Mathematics|Algebra|D = b² − 4ac|For real a, b, c with a ≠ 0: D > 0 gives two real roots, D = 0 one, D < 0 none.|D: discriminant;a, b, c: coefficients|x² − 4x + 3: D = 16 − 12 = 4, so two real roots.|quadratic roots
Laws of Exponents|Mathematics|Algebra|aᵐ · aⁿ = aᵐ⁺ⁿ\\naᵐ / aⁿ = aᵐ⁻ⁿ\\n(aᵐ)ⁿ = aᵐⁿ|Rules for powers with the same base (a ≠ 0, integer m and n).|a: base;m, n: exponents|2³ · 2² = 2⁵ = 32|powers indices
Difference of Two Squares|Mathematics|Algebra|a² − b² = (a − b)(a + b)|Factors one square subtracted from another.|a, b: any expressions|49 − 9 = (7 − 3)(7 + 3) = 40|factoring
Product Law of Logarithms|Mathematics|Algebra|log_b(MN) = log_b M + log_b N|The log of a product is the sum of the logs (M, N > 0; b > 0, b ≠ 1).|b: base;M, N: positive numbers|log₂(4 · 8) = 2 + 3 = 5|logarithm
Area of a Circle|Mathematics|Geometry|A = πr²|Area enclosed by a circle.|A: area;r: radius|r = 3: A = 9π ≈ 28.27 square units|circle
Heron's Formula|Mathematics|Geometry|A = √(s(s − a)(s − b)(s − c))\\ns = (a + b + c) / 2|Triangle area from its three sides.|A: area;a, b, c: sides;s: semi-perimeter|Sides 3, 4, 5: s = 6, A = √36 = 6|triangle
Volume of a Cylinder|Mathematics|Geometry|V = πr²h|Volume of a circular cylinder.|V: volume;r: radius;h: height|r = 2, h = 5: V = 20π ≈ 62.83|solid
Volume of a Sphere|Mathematics|Geometry|V = (4/3)πr³|Volume of a ball.|V: volume;r: radius|r = 3: V = 36π ≈ 113.10|solid
Law of Cosines|Mathematics|Trigonometry|c² = a² + b² − 2ab cos C|Relates the sides of any triangle to one angle.|a, b, c: sides;C: angle opposite c|a = 5, b = 8, C = 60°: c² = 49, c = 7|cosine rule
Pythagorean Identity|Mathematics|Trigonometry|sin²θ + cos²θ = 1|Holds for every angle θ.|θ: angle|sin θ = 0.6 and θ acute: cos θ = 0.8|trig
Arithmetic Sequence|Mathematics|Precalculus|aₙ = a₁ + (n − 1)d|The nth term when the difference is constant.|aₙ: nth term;a₁: first term;n: position;d: common difference|a₁ = 3, d = 4: a₁₀ = 39|progression
Geometric Series|Mathematics|Precalculus|Sₙ = a₁(1 − rⁿ) / (1 − r)|Sum of the first n geometric terms (r ≠ 1).|Sₙ: sum;a₁: first term;r: common ratio;n: number of terms|a₁ = 2, r = 3, n = 4: S = 80|sum progression
Compound Interest|Mathematics|Precalculus|A = P(1 + r/n)^(nt)|Value with a fixed rate and regular compounding.|A: final amount;P: principal;r: annual rate (decimal);n: compoundings per year;t: years|P = 1000, r = 0.05, n = 1, t = 2: A = 1102.50|finance
Power Rule|Mathematics|Differential Calculus|d/dx (xⁿ) = nxⁿ⁻¹|Derivative of a real power of x, where defined.|x: variable;n: constant|d/dx (x⁴) = 4x³|derivative
Product Rule|Mathematics|Differential Calculus|(fg)′ = f′g + fg′|Derivative of a product of differentiable functions.|f, g: functions of x|(x² sin x)′ = 2x sin x + x² cos x|derivative
Chain Rule|Mathematics|Differential Calculus|d/dx f(g(x)) = f′(g(x)) · g′(x)|Derivative of a composite of differentiable functions.|f: outer function;g: inner function|d/dx (3x + 1)² = 6(3x + 1)|derivative
Power Rule for Integration|Mathematics|Integral Calculus|∫xⁿ dx = xⁿ⁺¹/(n + 1) + C|Antiderivative of a power, for n ≠ −1.|n: constant;C: constant of integration|∫x² dx = x³/3 + C|integral
Integration by Parts|Mathematics|Integral Calculus|∫u dv = uv − ∫v du|Reverses the product rule.|u, v: differentiable functions|∫x eˣ dx = x eˣ − eˣ + C|integral
Population Standard Deviation|Statistics|Spread|σ = √(Σ(x − μ)² / N)|Spread when you have the whole population.|σ: standard deviation;x: each value;μ: population mean;N: population size|2, 4, 6: σ = √(8/3) ≈ 1.63|variance
Sample Standard Deviation|Statistics|Spread|s = √(Σ(x − x̄)² / (n − 1))|Spread estimated from a sample (n ≥ 2).|s: standard deviation;x: each value;x̄: sample mean;n: sample size|2, 4, 6: s = √(8/2) = 2|variance
Combinations|Statistics|Probability|nCr = n! / (r!(n − r)!)|Ways to choose r of n distinct items when order does not matter.|n: total items;r: items chosen (0 ≤ r ≤ n)|5C2 = 10|counting
Conditional Probability|Statistics|Probability|P(A|B) = P(A ∩ B) / P(B)|Probability of A given that B happened (P(B) > 0).|A, B: events|0.2 / 0.5 = 0.4|chance
Final Velocity|Physics|Kinematics|v = u + at|Straight-line motion with constant acceleration.|v: final velocity (m/s);u: initial velocity (m/s);a: acceleration (m/s²);t: time (s)|u = 2, a = 3, t = 4: v = 14 m/s|motion
Displacement|Physics|Kinematics|s = ut + ½at²|Displacement under constant acceleration.|s: displacement (m);u: initial velocity (m/s);a: acceleration (m/s²);t: time (s)|u = 0, a = 2, t = 3: s = 9 m|motion
Work|Physics|Work, Energy, and Power|W = Fd cos θ|Work done by a constant force.|W: work (J);F: force (N);d: displacement (m);θ: angle between them|10 N, 5 m, θ = 0°: W = 50 J|energy
Linear Momentum|Physics|Momentum and Impulse|p = mv|Momentum of a moving object (speeds well below light).|p: momentum (kg·m/s);m: mass (kg);v: velocity (m/s)|3 kg at 4 m/s: p = 12 kg·m/s|impulse
Ohm's Law|Physics|Electricity and Magnetism|V = IR|For an ohmic conductor at constant temperature.|V: voltage (V);I: current (A);R: resistance (Ω)|2 A through 5 Ω: V = 10 V|circuit
Coulomb's Law|Physics|Electricity and Magnetism|F = k|q₁q₂| / r²|Force between point charges at rest in vacuum.|F: force (N);k: 8.99 × 10⁹ N·m²/C²;q₁, q₂: charges (C);r: distance (m)|1 μC and 2 μC, 0.1 m apart: F ≈ 1.80 N|electrostatics
Wave Speed|Physics|Waves and Sound|v = fλ|Links speed, frequency and wavelength.|v: speed (m/s);f: frequency (Hz);λ: wavelength (m)|5 Hz × 2 m = 10 m/s|wave equation
Number of Moles|Chemistry|Mole Concept|n = m / M|Converts mass to amount of substance.|n: moles (mol);m: mass (g);M: molar mass (g/mol)|36.04 g water / 18.02 g/mol = 2.00 mol|stoichiometry
Boyle's Law|Chemistry|Gas Laws|P₁V₁ = P₂V₂|Fixed amount of ideal gas at constant temperature.|P: pressure;V: volume|100 kPa × 2 L = 200 kPa × V₂, so V₂ = 1 L|gas
Molarity|Chemistry|Solutions|M = n / V|Moles of solute per litre of solution.|M: molarity (mol/L);n: solute (mol);V: solution volume (L)|0.5 mol / 0.25 L = 2 M|concentration
Dilution|Chemistry|Solutions|C₁V₁ = C₂V₂|Solute amount stays the same when solvent is added.|C: concentration;V: volume|2 M × 50 mL = C₂ × 200 mL, C₂ = 0.5 M|concentration
pH|Chemistry|Acids and Bases|pH = −log₁₀[H⁺]|Acidity of a dilute aqueous solution.|[H⁺]: hydrogen ion concentration (mol/L)|[H⁺] = 0.001 mol/L: pH = 3|acid
Percentage Yield|Chemistry|Stoichiometry|% yield = (actual / theoretical) × 100|Compares product obtained with the maximum possible.|actual, theoretical: yields in the same unit|8 g of 10 g: 80%|reaction
Hardy-Weinberg Principle|Biology|Genetics|p² + 2pq + q² = 1\\np + q = 1|Genotype frequencies for two alleles with random mating, a large population and no selection, mutation or migration.|p, q: allele frequencies|p = 0.6: 0.36, 0.48, 0.16|allele genotype
Magnification|Biology|Measurements|M = image size / actual size|How many times larger an image is (same units).|M: magnification|50 mm / 0.05 mm = 1000×|microscope
Logistic Population Growth|Biology|Population Biology|dN/dt = rN(1 − N/K)|Growth that slows near the carrying capacity.|N: population;t: time;r: growth rate;K: carrying capacity|r = 0.5, N = 100, K = 1000: 45 per time unit|ecology
Binary to Decimal|Computer Science|Number Systems|N = Σ bᵢ × 2ⁱ|Adds the place values of an unsigned binary number.|bᵢ: bit (0 or 1);i: position from the right, starting at 0|1011₂ = 8 + 0 + 2 + 1 = 11|base conversion
De Morgan's Laws|Computer Science|Boolean Algebra|¬(A ∧ B) = ¬A ∨ ¬B\\n¬(A ∨ B) = ¬A ∧ ¬B|How NOT distributes over AND and OR.|A, B: true/false values;¬: NOT;∧: AND;∨: OR|A true, B false: ¬(A ∧ B) is true|logic
Binary Search Complexity|Computer Science|Computing Fundamentals|O(log n) worst case|Halves a sorted, random-access list at each step.|n: number of items|1024 items: at most 11 checks|algorithm
`.trim().split('\n').map(line => {
  // Coulomb's law and conditional probability contain | inside the expression
  const p = line.replace('k|q₁q₂|', 'k¦q₁q₂¦').replace('P(A|B)', 'P(A¦B)').split('|').map(x => x.replaceAll('¦', '|'));
  const [name, subject, topic, expression, explanation, variables, example, keywords] = p;
  return { id: 'p2-' + name, name, subject, topic, expression: expression.replaceAll('\\n', '\n'), explanation,
    variables: variables.replaceAll(';', '\n'), example, keywords, notes: '' };
});

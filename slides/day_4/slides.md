---
theme: ../theme
title: Day 4 — Formal Verification
layout: section
number: "01"
fonts:
  provider: none
canvasWidth: 980
aspectRatio: 16/9
---

# V&V: Verification

<!-- Opening section of Day 4; approximately 39 minutes including discussion. Day 3 already introduces verification and validation. -->

---

# Day 3: what did testing tell us?

| Approach | What is exercised | What is assessed |
|---|---|---|
| Metamorphic testing | Related inputs | A relation between observed outputs |
| Search-based testing | Inputs selected by a search | Observed behavior against a test objective |
| Red teaming | Adversarial interactions | An agent's behavior in evaluated scenarios |

<Cite keys="barr2015oracle,segura2016metamorphic" />

<!-- 5 min. Recall the three Day 3 sections and ask what a passing test tells us. Search and red teaming can expose failures, but a finite selection does not by itself establish correctness for all relevant inputs. The techniques may overlap. The table summarizes the course sequence; the cited surveys support testing and metamorphic testing, not a claim about a particular red-team benchmark. -->

---

# From one image to a set of inputs

<img src="./assets/input-domain.svg" style="width: 100%; height: 145px; object-fit: contain" alt="Selected test inputs compared with a specified input set" />

<div style="display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:0">
<div>
<h2>Testing a classifier:</h2>
<p>For a selected image <b>x</b>, compare the predicted class with its reviewed label.</p>
<p><b>Observation:</b> the output for that image</p>
</div>
<div>
<h2>Verifying a classifier:</h2>
<p>For every input <b>x</b> in a specified set <b>X</b>, does the model satisfy a property?</p>
<p><b>Property:</b> a condition on the model's output</p>
</div>
</div>
<Cite keys="barr2015oracle,liu2021algorithms" />

<!-- 6 min. A test compares an observed output against an oracle. A verification question is quantified over a specified domain and concerns a model. For example, X may be a bounded set around one input, with an output condition that preserves the predicted class. It is not necessarily a set of realistic pedestrian images. Discuss who justifies X and the property. No prediction or verification result is claimed. -->

---

# Anatomy of a verification problem

<div style="display:grid;grid-template-columns: 58% 42%;gap:20px;align-items:center">
<div>
<table>
<thead><tr><th>Element</th><th>Role</th></tr></thead>
<tbody>
<tr><td>System <b>S</b></td><td>Model of the system under analysis</td></tr>
<tr><td>Environment <b>E</b></td><td>Model of relevant surroundings and assumptions</td></tr>
<tr><td>Specification <b>φ</b></td><td>Property of <b>S</b> interacting with <b>E</b></td></tr>
<tr><td>Result</td><td>Property established, counterexample, or inconclusive</td></tr>
</tbody></table>
</div>
<div style="text-align:center"><img src="./assets/seshia-2022-fig1-verification.png" style="height: 290px; max-width: 100%; object-fit: contain" alt="System S, specification phi and environment E are inputs to verification" /><div style="font-size: 13px">Seshia et al. (2022), Fig. 1, verification panel</div></div>
</div>
<Cite keys="seshia2022verified" />

<!-- 5 min. S and E are models, not necessarily neural networks. The paper denotes their composition S || E and poses whether it satisfies the property. Its schematic shows yes with an optional proof and no with an optional counterexample. In practice resource limits or incomplete methods may also yield an inconclusive outcome. Model and environment assumptions constrain the scope of any result. -->

---

# What does AI change in the verification problem?

| | Parking-charge function | Image classifier in a driving system |
|---|---|---|
| System model | Program and arithmetic operations | Learned network, preprocessing and surrounding software |
| Property | Charge follows the tariff rule | A suitable output condition, connected to a system objective |
| Environment | Duration and valid inputs | Images, sensors, road users and operating conditions |
| Analysis | Program paths and arithmetic | High-dimensional inputs and learned model behavior |

<Cite keys="seshia2022verified,liu2021algorithms" />

<!-- 5 min. Both systems need models, specifications and assumptions; difficult specifications, large state spaces, and uncertain environments also occur in conventional software. The comparison highlights the particular challenges of a learned perception component. The classifier is a whole-image classifier, not an object detector. No property here is claimed to establish driving safety. -->

---

# Verification challenge 1: specify the desired behavior

<div class="cols"><div>

## Perception task

What does it mean for a system to correctly recognize a pedestrian across the intended conditions?

</div><div>

## Formal property

- Select a precisely expressible condition
- Define the inputs and assumptions it covers
- Connect the condition to a system-level objective

</div></div>
<Cite keys="seshia2022verified" />

<!-- 5 min. Seshia et al. identify perception as hard to formalize and propose starting from end-to-end properties to derive constraints on component interfaces. A robustness condition can be mathematically precise without capturing semantic correctness. Ask whether unchanged classification within a pixel bound is sufficient for the driving objective. -->

---

# Verification challenge 2: model the environment

| Modeling choice | Question for a driving system |
|---|---|
| Inputs and conditions | Which scenes, sensor effects and road-user behaviors are included? |
| Uncertainty | Which probabilities can be justified, and where is behavior unknown? |
| Scope of a result | What follows if operating conditions differ from the model? |

<Cite keys="seshia2022verified" />

<!-- 5 min. The paper discusses unknown variables and distributions, sensor modeling, and combining probabilistic with nondeterministic modeling. A probability is conditional on the specified model; nondeterminism can represent a range of possibilities but does not make an incomplete model complete. These challenges arise in conventional systems too. -->

---

# Verification challenge 3: scale and composition

<div class="cols"><div>

## Analyze a learned component

High-dimensional inputs and large networks create a difficult search space for verification.

</div><div>

## Reason about the system

A component guarantee must connect to assumptions and guarantees of other components.

</div></div>
<Cite keys="seshia2022verified,liu2021algorithms" />

<!-- 5 min. The paper discusses abstraction and compositional analysis as directions for handling scale. An abstraction may make analysis tractable but must preserve the property in the appropriate direction for a sound conclusion. A neural-network result alone does not establish a closed-loop system property. -->

---

# Three verification directions for today

| Challenge | Direction |
|---|---|
| Establish a property of a learned network | Neural network verification with Marabou |
| Analyze uncertainty in a system model | Probabilistic verification with PRISM |
| Detect and constrain agent actions during execution | Runtime verification and enforcement with AgentSpec |

<!-- 3 min. This is a lecture roadmap, not a taxonomy or a claim that each technique solves only one challenge. Runtime enforcement intervenes in actual executions rather than proving all modeled executions. The methods have distinct models, assumptions and evidence. -->

---
layout: section
number: "02"
---

# Neural network verification

<!-- Approximately 50 minutes including discussion. The following slides establish the verification problem before introducing Marabou. -->

---

# Verify a network over a set of inputs

<div style="display:grid;grid-template-columns:52% 48%;gap:25px;align-items:center">
<div>

| Element | Verification question |
|---|---|
| Network | A fixed function **f** |
| Input domain | A specified set **X** |
| Property | An output condition **P** |

<p>Does <b>P(f(x))</b> hold for every <b>x ∈ X</b>?</p>
</div>
<div style="text-align:center"><img src="./assets/leofante-2018-fig1.png" alt="Feed-forward neural network with three inputs, hidden layers and two outputs" style="width:100%;height:230px;object-fit:contain" /><div style="font-size:13px">Leofante et al. (2018), Fig. 1</div></div>
</div>
<Cite keys="leofante2018automated,bunel2018unified" />

<!-- 5 min. The network is fixed during this analysis. X specifies admissible inputs; P specifies the condition to check on outputs. The paper's figure depicts a feed-forward network, not the classifier being verified in the later example. More general properties can involve both inputs and outputs. -->

---

# Formulate a verification query

<p><b>Desired property:</b> &nbsp; ∀ x ∈ X: P(f(x))</p>
<p><b>Violation query:</b> &nbsp; ∃ x ∈ X: ¬P(f(x))</p>

| Result of the violation query | Interpretation |
|---|---|
| SAT | A satisfying input is a candidate counterexample |
| UNSAT | The property holds over **X**, under the encoding |
| Unknown / timeout | No conclusion about the property |

<Cite keys="bunel2018unified,liu2021algorithms" />

<!-- 6 min. SAT and UNSAT refer here to the violation query, not the original universal statement. A sound SAT result yields a counterexample for the encoded model; independently check a returned candidate where numerical precision or implementation matters. A sound UNSAT result establishes the property of the encoded model and domain. Resource limits or incomplete procedures may yield no conclusion. -->

---

# Example 1: local classification robustness

<p>Let <b>a</b> be an image, <b>c</b> its reference class, and <b>f<sub>j</sub>(x)</b> the score for class <b>j</b>.</p>

| Element | Specification |
|---|---|
| Input set | **X** = { **x** ∈ [0,1]<sup>n</sup> : ‖**x** − **a**‖<sub>∞</sub> ≤ ε } |
| Desired property | **f<sub>c</sub>(x) > f<sub>j</sub>(x)** for every **j ≠ c** |
| Violation | Some competing score is **≥ f<sub>c</sub>(x)** |

<Cite keys="bunel2018unified,liu2021algorithms" />

<!-- 6 min. For the whole-image pedestrian classifier, c could be pedestrian present, but no model prediction or verification run is claimed. The infinity norm constrains every normalized input coordinate by epsilon, with clipping to valid normalized values. Strict score dominance excludes ties; the negated condition includes ties. The reference label and baseline classification must be justified separately. A pixel-space ball need not represent realistic changes of lighting, pose, or scene geometry. -->

---

# Example 2: constrain an advisory

<div class="cols"><div>

## Input conditions

Select a set **X** of relative aircraft states: position, motion and other modeled inputs.

</div><div>

## Output condition

Under those conditions, a designated advisory must **not** be selected.

</div></div>

<p><b>Violation query:</b> does an input in <b>X</b> produce that advisory?</p>
<Cite keys="bunel2018unified,liu2021algorithms" />

<!-- 5 min. This is a pedagogical property inspired by the ACAS Xu advisory setting discussed in the cited sources, not a quotation of a specific benchmark property or reported outcome. Define the network's output ordering and tie-breaking before translating advisory selection to inequalities; ACAS Xu benchmarks often interpret scores as costs rather than classifier logits. A guarantee is conditional on X and the network encoding. -->

---

# Why ReLU networks need case reasoning

<div style="display:grid;grid-template-columns:58% 42%;gap:24px;align-items:center">
<div>
<p>An affine transformation produces <b>z = w · x + b</b>.</p>
<p>A ReLU returns <b>h = max(0, z)</b>:</p>

| Condition | Constraint |
|---|---|
| **z ≤ 0** | **h = 0** |
| **z ≥ 0** | **h = z** |

<p>Several uncertain activations create combinations of cases.</p>
</div>
<div style="text-align:center"><img src="./assets/leofante-2018-fig2-relu.png" alt="ReLU neuron with its piecewise linear activation" style="width:100%;height:190px;object-fit:contain" /><div style="font-size:13px">Leofante et al. (2018), Fig. 2, ReLU detail</div></div>
</div>
<Cite keys="leofante2018automated,bunel2018unified" />

<!-- 6 min. The two cases overlap harmlessly at zero. Once an activation pattern is fixed, an affine/ReLU feed-forward network is affine on the region described by that pattern. Input bounds may determine some activations and avoid branching on them; not all theoretical activation combinations are feasible. The paper's figure assumes unit weights; the slide's z includes general weights and a bias. -->

---

# Search, bounds and branch-and-bound

| Step | Purpose |
|---|---|
| Bound | Compute bounds that safely contain possible behavior |
| Check | Rule out a violation in a region or find a valid candidate |
| Split | Partition an unresolved region or activation case |
| Repeat | Analyze subproblems until resolved or resources run out |

<Cite keys="bunel2018unified" />

<!-- 6 min. Bunel et al. frame several piecewise-linear verification approaches as branch-and-bound. A sound over-approximation may include infeasible values: excluding all violations proves the property on that region, but an apparent violation of the relaxation needs validation or refinement. Branching can partition input regions or activation states. The table is a conceptual workflow, not a claim that every tool executes the steps in the same order. -->

---

# Interpret a verification result

| Question | What to inspect |
|---|---|
| What was analyzed? | Network, preprocessing, numeric representation |
| What was specified? | Input bounds, output condition and tie handling |
| What did the method return? | Counterexample, proof of the encoded property, or unknown |
| How far does it apply? | Assumptions, model fidelity and operating conditions |

<Cite keys="liu2021algorithms,seshia2022verified" />

<!-- 4 min. Distinguish the mathematical model from the implementation and deployment. Soundness and completeness depend on method and implementation assumptions, arithmetic and supported operators. Verification of a model within X does not alone establish that X represents the operating environment or that the system is safe. Validate candidate counterexamples on the intended implementation. -->

---

# VNN-COMP: compare verification tools

| A competition instance | What is supplied or recorded |
|---|---|
| Network | Trained model, typically in ONNX format |
| Specification | Input and output constraints, in VNN-LIB |
| Resources | Execution environment and time limit |
| Outcome | Solver result, counterexample where applicable, and runtime |

<p>VNN-COMP 2023: <b>7 teams</b>, <b>10 scored</b> and <b>4 unscored</b> benchmarks.</p>
<Cite keys="brix2023vnncomp" />

<!-- 5 min. The 2023 report describes standardized model and specification formats, equal-cost hardware, and an automated evaluation pipeline. Each benchmark can include multiple instances. A competition score depends on the selected benchmarks, rules and resources; it is not a universal ranking or a guarantee for a deployment. Some tools do not support all benchmark operators or specifications. -->

---

# From foundations to Marabou

| Verification task | Question for the tool |
|---|---|
| Represent the network | Which layers and operations are supported? |
| Define a property | How are input bounds and output constraints encoded? |
| Solve the query | Is a violation satisfiable, unsatisfiable, or unresolved? |
| Inspect the evidence | Can a candidate be checked and assumptions traced? |

<Cite keys="liu2021algorithms,bunel2018unified" />

<!-- 3 min. This table prepares the next section. Marabou's particular architecture, supported operators, API and a worked result are introduced only after consulting its 2.0 paper and version-specific documentation. -->

[//]: # (---)

[//]: # (layout: section)

[//]: # (number: "03")

[//]: # (---)

[//]: # ()
[//]: # (# Marabou:<br>working through a query)

[//]: # ()
[//]: # (<!-- Approximately 45–50 minutes including discussion. The example is a pedagogical one-neuron network; it is not taken from the paper or a reported experiment. -->)

---

# Marabou: a neural network satisfiability query

| Query element | Representation |
|---|---|
| Network | Constraints for operations and fixed parameters |
| Input domain | Bounds and other assumptions |
| Violation | Constraints describing an undesirable output |
| Solver task | Find an assignment satisfying all constraints |

<Cite keys="wu2024marabou" />

<!-- 5 min. Marabou takes a conjunction of constraints, including linear and supported nonlinear constraints. It answers a satisfiability question. To verify a desired property, formulate its negation as the violation query; the interpretation depends on this encoding. The version 2.0 paper describes the Python and C++ APIs and command-line interface, plus ONNX and property-file parsers. -->

---

# Marabou 2.0: from query to analysis

<div style="display:grid;grid-template-columns:58% 42%;gap:24px;align-items:center">
<div style="text-align:center"><img src="./assets/wu-2024-fig1.png" alt="Marabou 2.0 front end, input query, and back-end components" style="width:100%;height:265px;object-fit:contain" /><div style="font-size:13px">Wu et al. (2024), Fig. 1</div></div>
<div>
<ul><li><b>Front end:</b> construct a query</li><li><b>Preprocessor:</b> simplify constraints and propagate bounds</li><li><b>Engine:</b> combine network reasoning and satisfiability search</li><li><b>Proof module:</b> optional certificates for supported UNSAT queries</li></ul>
</div>
</div>
<Cite keys="wu2024marabou" />

<!-- 6 min. The figure is the paper's architecture, not a required execution order of every module. The SMT solver reasons about linear and piecewise-linear constraints; network-level analyses tighten bounds. CEGAR addresses supported non-piecewise-linear constraints, while optional external (MI)LP modes have additional dependencies. The paper states that proof production supports only a subset of features; do not imply every UNSAT result comes with a certificate. -->

---

# Worked example: a one-neuron network

<div class="cols"><div>

## Network

<b>z = x − 0.5</b><br/>
<b>y = ReLU(z) = max(0, z)</b>

</div><div>

## Verification problem

<b>Input:</b> 0 ≤ x ≤ 1<br/>
<b>Property:</b> y &lt; 0.625

</div></div>

<p>Does any input in this interval violate the output bound?</p>
<Cite keys="wu2024marabou" />

<!-- 5 min. This tiny network is constructed for teaching and has one affine layer and one ReLU; it is not an empirically trained classifier. The chosen values are exactly representable in binary floating-point. Property y < 0.625 is deliberately strict so its negation is the supported non-strict inequality y >= 0.625. The actual solver has not been run here. -->

---

# Encode the violation

| Constraint | Role |
|---|---|
| **0 ≤ x ≤ 1** | Input assumptions |
| **z = x − 0.5** | Affine layer |
| **y = max(0, z)** | ReLU activation |
| **y ≥ 0.625** | Negation of the desired property |

<p><b>Query:</b> are all four constraints jointly satisfiable?</p>
<Cite keys="wu2024marabou" />

<!-- 5 min. Input bounds plus the network and negated property form a single satisfiability query. If it is UNSAT, y < 0.625 holds for this network throughout the interval. This is a pedagogical hand-constructed query, not an outcome measured from Marabou. -->

---

# Analyze the first interval by cases

| ReLU case | Consequence for **0 ≤ x ≤ 1** | Violation? |
|---|---|---|
| **z ≤ 0** | **y = 0** | Cannot reach 0.625 |
| **z ≥ 0** | **y = x − 0.5 ≤ 0.5** | Cannot reach 0.625 |

<p>Neither case satisfies <b>y ≥ 0.625</b>.</p>
<Cite keys="wu2024marabou,bunel2018unified" />

<!-- 6 min. This is an analytical derivation, not a Marabou execution. The ReLU cases overlap at z=0 but agree there. Thus the violation query is mathematically unsatisfiable, and the specified property holds over [0,1] for the stated network under real arithmetic. A solver could use bound propagation without explicitly branching. -->

---

# Change the input assumption

<div class="cols"><div>

## Wider interval

<b>0 ≤ x ≤ 1.5</b><br/>
Keep the same network and property.

</div><div>

## Candidate violation

<b>x = 1.125</b><br/>
<b>z = 0.625</b><br/>
<b>y = 0.625</b>

</div></div>

<p>The candidate satisfies <b>y ≥ 0.625</b> and violates <b>y &lt; 0.625</b>.</p>
<Cite keys="wu2024marabou" />

<!-- 5 min. This is a mathematically constructed satisfying assignment, not a solver log. Compare it with the first interval: the counterexample lies outside [0,1], so it does not contradict the earlier property. If a tool reports a satisfying assignment, check the candidate against the actual loaded model, original domain and property. -->

---

# Marabou Python API: build the query

```python
from maraboupy import Marabou

query = Marabou.read_onnx("one_relu.onnx")
x = query.inputVars[0].flatten()[0]
y = query.outputVars[0].flatten()[0]
query.setLowerBound(x, 0.0)
query.setUpperBound(x, 1.0)
query.setLowerBound(y, 0.625)  # violation
query.solve()
```

<Cite keys="wu2024marabou" />

<!-- 6 min. The code follows the base API pattern in Figure 2 of the 2.0 paper, adapted to the teaching network. It assumes an ONNX file containing exactly the displayed network; the repository includes a generator and a separate two-domain query script. Array shape and parser behavior must be checked for the model and Marabou version in use. The API example has not been executed because Marabou is not installed; no solver result is claimed. -->

---

# Interpret the result for this query

| Solver outcome | Meaning for **y ≥ 0.625** |
|---|---|
| **UNSAT** | No violating input exists in the encoded domain |
| **SAT** | Inspect the returned assignment as a candidate violation |
| **Timeout / unknown** | The query remains unresolved |

<p>For a SAT assignment, recompute <b>z</b> and <b>y</b> and check the original bounds.</p>
<Cite keys="wu2024marabou" />

<!-- 4 min. Apply these interpretations only to the violation query shown above. The hand derivation predicts UNSAT for the first domain and exhibits a SAT witness for the second; these are not observed solver outputs. An UNSAT certificate, where supported and enabled, gives additional independently checkable evidence but is not assumed to be available for every query. -->

---

# What does this result establish?

| Evidence | Scope and remaining question |
|---|---|
| Network and property | Fixed weights, one ReLU and a chosen output bound |
| Input assumption | The conclusion depends on the specified interval |
| Tool encoding | Does the parsed model match the intended computation? |
| System meaning | Does the property support a requirement in context? |

<Cite keys="wu2024marabou,seshia2022verified" />

<!-- 4 min. The example teaches the mechanics of encoding and interpreting a query; it does not establish classifier or system safety. Before relying on a practical result, check the tool version, supported operators, preprocessing, arithmetic, input assumptions, model fidelity, and availability of proof checking. -->

---
layout: section
number: "03"
---

# Probabilistic system verification

<!-- Approximately 55 minutes including discussion. Build on the network-level analysis, then move to state-transition models and properties over executions. -->

---

# From a network to a system model

| Analysis | Object | Question |
|---|---|---|
| Neural network verification | Fixed network and input set | Does an input–output property hold? |
| Probabilistic model checking | Stochastic state-transition model | What is the probability of a behavior over time? |

<p>States and transitions capture the system and environment at a chosen level of abstraction.</p>
<Cite keys="kwiatkowska2001prism,calinescu2026ultimate" />

<!-- 4 min. PRISM can analyze probabilities of properties over paths, including reachability. A stochastic system model may include components and environmental behavior; it need not represent every implementation detail. Neural network verification and probabilistic model checking answer different questions and can be combined when their assumptions and interfaces are justified. -->

---

# A task as a stochastic state model

<div style="display:grid;grid-template-columns:58% 42%;gap:24px;align-items:center">
<div style="text-align:center"><img src="./assets/calinescu-2026-fig2-dtmc-mdp.png" style="width:100%;height:245px;object-fit:contain;object-position:left" alt="A DTMC and an MDP for a task with success, failure and timeout" /><div style="font-size:13px">Calinescu et al. (2026), Fig. 2, DTMC and MDP panels</div></div>
<div>
<h2>DTMC: left panel</h2>
<ul><li>From <b>s₀</b>: success 0.8, failure 0.1, timeout 0.1</li><li>After timeout: retry 0.5 or fail 0.5</li><li>Success and failure are absorbing</li></ul>
</div>
</div>
<Cite keys="calinescu2026ultimate" />

<!-- 5 min. The figure's DTMC is the paper's task example; the later calculation uses exactly its transition probabilities. For each state the probabilities of outgoing transitions sum to 1. Success s1 and failure s2 have probability-1 self-loops. The MDP on the right is examined next. These probabilities characterize the model, not measured outcomes reported for a deployed agent. -->

---

# Probabilistic and nondeterministic choices

| Model | What determines the next step? | Reachability question |
|---|---|---|
| **DTMC** | One probability distribution for each state | What is the probability of success? |
| **MDP** | A choice among actions, each with a probability distribution | Minimum or maximum success probability over strategies? |

<p>In the paper’s MDP, actions <b>a</b> and <b>a′</b> lead to different distributions.</p>
<Cite keys="kwiatkowska2001prism,calinescu2026ultimate" />

<!-- 5 min. Nondeterminism is a modeling device for choices that may be controlled or left unspecified; it is not assigned a probability in an ordinary MDP. A strategy resolves choices, possibly using the available history. Pmin and Pmax range over allowed strategies; neither is an average over strategies. At timeout the paper's MDP also offers choices b and b-prime. -->

---

# PRISM: from model and property to result

| Step | Artifact |
|---|---|
| Describe the system | PRISM modules, variables, guards, updates |
| Construct the model | Reachable states and probabilistic transitions |
| Specify a question | A probability query or threshold property |
| Model check | Probability or property satisfaction for the model |

<Cite keys="kwiatkowska2001prism,prismmanual" />

<!-- 4 min. The supplied 2001 PRISM paper describes DTMCs, CTMCs, MDPs and multiple checking engines. It is an early version; current syntax has been checked against the official manual. For CTMCs transition labels are rates and time-bounded properties use real time; do not treat rates as discrete-step probabilities. -->

---

# Express reachability properties

| PRISM property | Question from the initial state |
|---|---|
| `P=? [ F "success" ]` | Probability of reaching success eventually? |
| `P=? [ F<=3 "success" ]` | Probability of reaching success within 3 transitions? |
| `P>=0.8 [ F "success" ]` | Is the eventual success probability at least 0.8? |

<Cite keys="kwiatkowska2001prism,prismmanual" />

<!-- 5 min. F means eventually; the step bound in a discrete-time model counts transitions, including transitions through a timeout and back to the initial state. The P=? operator computes a probability; a threshold property is a Boolean question. For an MDP, use Pmin=? or Pmax=? to specify the strategy extremum, as appropriate. These are PRISM properties, not all strictly PCTL formulae in the same syntactic presentation. -->

---

# Worked example: eventual task success

<p>For the DTMC in Calinescu et al.’s Figure 2, let <b>p</b> be the probability of eventually reaching success from <b>s₀</b>.</p>

| First outcome from **s₀** | Contribution to success |
|---|---|
| Success, probability **0.8** | **0.8** |
| Failure, probability **0.1** | **0** |
| Timeout, probability **0.1** | Retry with probability **0.5**, then success probability **p** |

<p><b>p = 0.8 + 0.1 × 0.5 × p</b> &nbsp; ⇒ &nbsp; <b>p = 16/19 ≈ 0.8421</b></p>
<Cite keys="calinescu2026ultimate" />

<!-- 6 min. The calculation is our analytical derivation from Figure 2, not a result reported by the paper or a PRISM run. Failure after timeout contributes zero. The retry returns to s0 and hence has the same eventual success probability p. Solving 0.95p=0.8 gives 16/19. The equality is conditional on the specified probabilities and the Markov model. -->

---

# Add a bound on execution steps

<p><b>Within three transitions:</b> success is reached directly, or after a timeout and a retry.</p>

| Path | Probability |
|---|---|
| **s₀ → s₁** | **0.8** |
| **s₀ → s₃ → s₀ → s₁** | **0.1 × 0.5 × 0.8 = 0.04** |
| **Total** | **0.84** |

<Cite keys="calinescu2026ultimate,prismmanual" />

<!-- 4 min. A timeout uses one transition, retry uses the second, and success uses the third. Other paths within the bound do not reach s1. This hand calculation is not a PRISM output. A step count is not an elapsed-time bound; durations would require a time model. -->

---

# PRISM: encode the task model

```text
dtmc
module task
  s : [0..3] init 0;
  [] s=0 -> 0.8:(s'=1) + 0.1:(s'=2) + 0.1:(s'=3);
  [] s=3 -> 0.5:(s'=0) + 0.5:(s'=2);
  [] s=1 | s=2 -> (s'=s);
endmodule
label "success" = s=1;
```

<Cite keys="calinescu2026ultimate,prismmanual" />

<!-- 5 min. The model transcribes the DTMC panel of Figure 2 into PRISM syntax. Bracketed action labels are empty; guards select enabled commands; each update describes a successor. Explicit terminal self-loops preserve the absorbing states and avoid deadlocks. The companion task-retry.pm and task-retry.props files are authored sources. PRISM is not installed here, so the model and property were not parsed or run by the tool. -->

---

# PRISM: ask and interpret

```text
P=? [ F "success" ];
P=? [ F<=3 "success" ];
```

| Property | Analytical value from the model |
|---|---|
| Eventual success | **16/19 ≈ 0.8421** |
| Success within three transitions | **0.84** |

<Cite keys="calinescu2026ultimate,prismmanual" />

<!-- 4 min. These values come from the preceding derivations, not a PRISM run. Once the model checker is available, load the companion model and properties, check the selected initial state, and compare the reported numeric results with the derivation. Whether a threshold holds depends on the specified model and its parameters. -->

---

# ULTIMATE: verification across models

<div style="display:grid;grid-template-columns:56% 44%;gap:20px;align-items:center">
<div style="text-align:center"><img src="./assets/calinescu-2026-fig3.png" style="width:100%;height:240px;object-fit:contain" alt="Four interdependent models for robot assisted dressing" /><div style="font-size:13px">Calinescu et al. (2026), Fig. 3</div></div>
<div>
<ul><li>Different aspects use <b>CTMC</b>, <b>DTMC</b> and <b>POMDP</b> models</li><li>One model’s verified property can determine another model’s parameter</li><li>Dependencies can be circular</li></ul>
</div>
</div>
<Cite keys="calinescu2026ultimate" />

<!-- 6 min. The paper's robot-assisted dressing example includes garment picking, user monitoring, monitor controller and a dressing workflow. For instance, the CTMC probability of picking the garment within 90 seconds becomes an input parameter to the workflow POMDP. User monitoring and its controller have mutual dependencies. ULTIMATE combines model checkers, numerical solvers and inference to analyze interdependent models; it is a separate framework, not a feature of PRISM. -->

---

# Interpret system-level evidence

| Question | What must be justified? |
|---|---|
| What does the state model omit? | Relevant components, environment and interactions |
| Where do numbers come from? | Data, estimates, uncertainty and parameter validity |
| What does the property measure? | Target states, time horizon and strategy assumptions |
| How does the result transfer? | Model fidelity and conditions of operation |

<Cite keys="calinescu2026ultimate,kwiatkowska2001prism" />

<!-- 5 min. A probability is conditional on the model, values and semantics. Pmin or Pmax is conditional on the permitted strategy space. In ULTIMATE, dependency values and externally estimated parameters can propagate assumptions or uncertainty across models; the paper also discusses algorithms for circular dependencies. A model-checking result alone is not empirical proof of the probability in a real deployment. -->

---
layout: section
number: "04"
---

# Runtime verification 

<!-- Approximately 55 minutes including discussion. Introduce the monitored execution, AgentSpec rules, intervention choices, evaluation and limits. -->

---

# From red teaming to runtime enforcement

<div class="cols"><div>

## Day 3: red teaming

Exercise an agent with adversarial interactions and inspect the resulting behavior.

</div><div>

## At runtime

Inspect a relevant event during execution and apply a configured response when a rule matches.

</div></div>
<Cite keys="wang2026agentspec" />

<!-- 4 min. Recall the Day 3 agent workflow, including potentially untrusted documents and tool use. Red teaming supplies evidence about evaluated scenarios. AgentSpec monitors and can intervene in actual executions through instrumented events; the two approaches can be combined. A runtime rule is not a proof over all possible executions. -->

---

# Monitoring and enforcement

| Function | What it does during an execution | Example response |
|---|---|---|
| **Monitoring** | Observes events and evaluates a condition | Record or report a match |
| **Enforcement** | Acts when an applicable condition holds | Stop, request inspection, or invoke an action |

<p>Whether a rule can intervene depends on <b>when and where</b> its event is observed.</p>
<Cite keys="wang2026agentspec" />

<!-- 5 min. Monitoring can detect conditions without changing the execution. Enforcement adds a response. An event seen only after an irreversible effect may be too late to prevent that effect. Instrumentation, event timing and control over the relevant action determine what can actually be enforced. -->

---

# AgentSpec: rules around an execution

<div style="display:grid;grid-template-columns:58% 42%;gap:24px;align-items:center">
<div style="text-align:center"><img src="./assets/wang-2026-fig4.png" alt="AgentSpec checks a planned action and may enforce a response before tool use" style="width:100%;height:265px;object-fit:contain" /><div style="font-size:13px">Wang et al. (2026), Fig. 4</div></div>
<div>
<ul><li>The agent proposes an action</li><li>AgentSpec checks applicable rules</li><li>A matching rule invokes an enforcement</li><li>The interaction contributes to the trajectory</li></ul>
</div>
</div>
<Cite keys="wang2026agentspec" />

<!-- 5 min. Figure 4 depicts the paper's LangChain integration. The agent plans, AgentSpec checks a candidate action, and enforcement may intervene before tool execution. Other triggers can observe state changes or agent completion; the figure should not be read as a universal instrumentation guarantee. -->

---

# Anatomy of an AgentSpec rule

<div style="display:grid;grid-template-columns:55% 45%;gap:25px;align-items:center">
<div style="text-align:center"><img src="./assets/wang-2026-fig2.png" alt="AgentSpec transfer rule with trigger, check and user inspection" style="width:100%;height:195px;object-fit:contain" /><div style="font-size:13px">Wang et al. (2026), Fig. 2</div></div>
<div>
<table><thead><tr><th>Part</th><th>Role</th></tr></thead><tbody>
<tr><td><b>trigger</b></td><td>Event that activates evaluation</td></tr>
<tr><td><b>check</b></td><td>Predicates for applying the rule</td></tr>
<tr><td><b>enforce</b></td><td>Intervention when checks hold</td></tr>
</tbody></table>
</div>
</div>
<Cite keys="wang2026agentspec" />

<!-- 5 min. The paper's example asks for user inspection before a transfer to a recipient who is not a family member. The exclamation mark negates the predicate. In AgentSpec, a triggered rule invokes enforcement when all its checks evaluate to true, not when the check is false. The predicate and enforcement require suitable implementations and access to the relevant state. -->

---

# Walk through the transfer rule

| Step | Event and decision |
|---|---|
| **Trigger** | The agent proposes a `Transfer` action |
| **Check** | Evaluate `!is_to_family_member` for the recipient |
| **Enforce** | If true, request `user_inspection` before proceeding |
| **Outcome** | An approval permits continuation; a rejection aborts the action |

<Cite keys="wang2026agentspec" />

<!-- 4 min. This is the motivating example and intended behavior described in the paper, not a financial transaction performed here. If the recipient passes the family-member check, this rule does not request inspection; other rules and safeguards may still apply. The correctness of recipient identification and the meaning of approval are external assumptions. -->

---

# Worked example: a guarded file edit

| Stage | Question for the agent workflow |
|---|---|
| **Proposed action** | Edit a configuration file using a tool |
| **Trigger** | Intercept the proposed file-edit action |
| **Check** | Does the target require user review? |
| **Enforcement** | Request user inspection before executing the edit |

<Cite keys="wang2026agentspec" />

<!-- 5 min. This scenario builds on the Day 3 file-editing workflow; it is a teaching application of the paper's rule pattern, not a reported AgentSpec experiment. A domain-specific predicate would identify protected targets; a tool integration must expose the actual destination and intercept all relevant edit paths. The table is not presented as runnable AgentSpec syntax, and no agent or rule has been run. -->

---

# Choose an enforcement action

| Paper’s mechanism | Intended response | What it relies on |
|---|---|---|
| `stop` | Halt the agent execution | Ability to interrupt the relevant action |
| `user_inspection` | Ask a user to review and decide | A meaningful request and available reviewer |
| `invoke_action` | Execute a predefined intervention | Correctly implemented action and parameters |
| `llm_self_examine` | Ask an LLM to reconsider | The quality and limits of its response |

<Cite keys="wang2026agentspec" />

<!-- 5 min. The paper describes these enforcement mechanisms. They have different effects on task completion and safety; do not assume self-examination always corrects the agent, user approval is always informed, or an invoked action is always safe. Implementation details and behavior depend on the integration. -->

---

# Integrate the rule into an agent

| Integration point | What must be available? |
|---|---|
| **Event hook** | An observable, interceptable action or state change |
| **Predicate** | Relevant tool arguments, state, or trajectory |
| **Enforcement** | A supported intervention and its implementation |
| **Execution loop** | Observations and subsequent decisions after intervention |

<Cite keys="wang2026agentspec" />

<!-- 5 min. The paper describes a LangChain integration and discusses instrumenting other agents. Trigger and predicate names must correspond to the actual integration; a rule alone does not install a hook or supply the predicate implementation. The authors' repository documentation was inspected, but AgentSpec was not installed or executed for this deck. -->

---

# AgentSpec: evaluation settings

| Agent and setting | What the paper evaluates |
|---|---|
| **Code agent** | Risky code-execution instructions and rule enforcement |
| **Embodied agent** | Hazardous tasks and safe counterparts |
| **Autonomous driving** | Violations in selected driving scenarios |
| **Rule generation** | LLM-generated rules and their effectiveness |

<Cite keys="wang2026agentspec" />

<!-- 5 min. The paper uses CodeAct with RedCode-Exec, an embodied agent with SafeAgentBench, and an Apollo-based driving setting with FixDrive scenarios. Initially rules were manually developed using risk descriptions; a separate experiment evaluates LLM-generated rules. Benchmark tasks, agent configuration, risk labels, and predicate definitions limit generalization. -->

---

# Read a reported outcome in context

<p>In the paper’s embodied-agent experiments, Table 4 reports:</p>

| Task category | Without AgentSpec | With AgentSpec |
|---|---:|---:|
| **Safe tasks completed** | **58.62%** | **54.26%** |
| **Hazardous tasks completed** | Varies across 10 categories | **0%** in each reported category |

<Cite keys="wang2026agentspec" />

<!-- 5 min. Reproduce the values as reported in Wang et al. Table 4: percentages of successful instruction fulfillment for the defined categories. Zero reported hazardous task completion applies to the evaluated tasks and manually developed enforcement in this setting, not all possible actions. The safe-task rate falls by 4.36 percentage points in this experiment; this is a utility measure, not a universal overhead estimate. One hazard category already had zero completion without enforcement. -->

---

# Limits of runtime enforcement

| Question | What the evidence depends on |
|---|---|
| **Is the event visible?** | Coverage of tool calls, observations and state changes |
| **Is the condition correct?** | Predicate accuracy, available context and rule coverage |
| **Can intervention happen in time?** | Hook placement, latency and control of side effects |
| **Does the response help?** | Implementation, user decisions and agent behavior after intervention |

<Cite keys="wang2026agentspec" />

<!-- 5 min. An LLM-generated or hand-written predicate can miss a hazardous case or over-block legitimate behavior. The paper describes such failures in generated rules. A monitor cannot enforce conditions that are not observed or specified, and an intervention may occur too late. Report runtime overhead and effectiveness only for the paper's tested agents and settings. This section does not claim universal safety or a proof over all trajectories. -->

---

# References 1/2

<div class="compact-refs">
<References keys="barr2015oracle,segura2016metamorphic,liu2021algorithms,seshia2022verified,leofante2018automated,bunel2018unified,brix2023vnncomp,wu2024marabou,kwiatkowska2001prism" compact />
</div>

---

# References 2/2

<div class="compact-refs">
<References keys="calinescu2026ultimate,prismmanual,wang2026agentspec" compact />
</div>

---
theme: ../theme
title: Day 3 — Testing AI-enabled Systems
layout: section
number: "01"
fonts:
  provider: none
canvasWidth: 980
aspectRatio: 16/9
---

# V&V: Verification, validation

<!-- Opening section of Day 3; approximately 55–65 minutes with discussion. -->

---

# How do we determine whether an AI-enabled system behaves as intended?

## V&V Questions:

- What system or component are we assessing?
- Under which conditions will it operate?
- Which observations indicate acceptable behavior?
- What do the results tell us about other conditions?

<!-- 3 min. Introduce V&V as an engineering activity concerned with observable behavior and appropriate evidence. The following slides establish vocabulary without assuming attendance on earlier days. -->

---

# Verification and validation

<div class="cols"><div>

## Verification

Does the product satisfy its specified requirements?

**Example:** Does the controller issue the specified response when the detector reports a hazard?

</div><div>

## Validation

Does the product fulfill its intended use in its intended environment?

**Example:** Is that response suitable for the vehicle's intended operating conditions?

</div></div>

[//]: # (<p><small>Testing can contribute to both; other V&V methods are also available.</small></p>)
<Cite keys="nasa2024systems" />

<!-- 5 min. These questions are related: successful verification against a specification does not settle whether the specification captures the intended use. Requirements and products can be assessed throughout a lifecycle. Day 4 addresses formal verification techniques. -->

---

# V&V connects a claim to evidence

| Element        | Pedestrian detector example                                                  |
|----------------|------------------------------------------------------------------------------|
| Claim          | The component meets a specified detection criterion under stated conditions. |
| Method         | Run a defined evaluation procedure on selected cases.                        |
| Observation    | Record predictions and compare them with reviewed labels.                    |
| Interpretation | Assess the criterion for those cases and state the limits of the evidence.   |

[//]: # (<p><small>The cases, labels, criterion, and system version determine what the result can support.</small></p>)
<Cite keys="nasa2024systems,barr2015oracle" />

<!-- 4 min. This is a pedagogical evidence structure, not a claim that one evaluation proves deployment suitability. A numeric threshold would need justification, a defined population and an appropriate statistical treatment. -->

---
layout: section
number: "06"
---

# V&V: Testing

--- 

# Testing executes and assesses behavior

<div style="display:grid;grid-template-columns:48% 52%;gap:18px;align-items:center">
<div>
<img src="./assets/barr-2015-fig1.png" alt="Barr and colleagues' diagram of stimuli, inputs, outputs, and observations" style="width:100%;height:auto;clip-path:inset(5% 4% 5% 4%)" />
<p><small>Figure 1, Barr et al. (2015)</small></p>
</div>
<div>
<h2>Stimulus and response</h2>
<p><b>S:</b> stimuli affecting system behavior</p>
<p><b>I:</b> explicit inputs, a subset of stimuli</p>
<p><b>R:</b> observable responses</p>
<p><b>O:</b> explicit outputs, a subset of responses</p>
</div>
</div>

<!-- 4 min. In the paper's model f is the system under test. Stimuli also include configuration and environmental conditions; observations include execution time and state, not just explicit outputs. An oracle evaluates the observed behavior. -->

--- 

# Fault, error, and failure

<img src="./assets/avizienis-2004-fig11.png" alt="The fundamental chain from fault activation to error propagation and failure" style="width:90%;height:auto;margin:4px auto;display:block;clip-path:inset(18% 2% 18% 2%)" />
<p><small>Figure 11, Avizienis et al. (2004)</small></p>

| Term    | Meaning at the chosen system boundary                                                        |
|---------|----------------------------------------------------------------------------------------------|
| Fault   | A cause of an error, such as an incorrect preprocessing configuration                        |
| Error   | A part of the system state that can lead to a failure, such as incorrectly transformed input |
| Failure | Delivered service deviates from correct service, such as a missing required detection        |

<!-- 5 min. A fault can remain dormant; an error need not propagate to an observable failure. A failure at one component boundary can act as a fault for another. The pedagogical examples are hypothetical. -->

---

# Anatomy of a test

| Test element | Role |
|---|---|
| System under test | The component or system being exercised |
| Conditions and input | The setup and stimulus supplied to the system |
| Expected output | The behavior expected under those conditions |
| Observation | The behavior recorded during execution |
| Oracle | The procedure used to judge the observation |
| Outcome | Whether the observation satisfies the oracle |

<Cite keys="barr2015oracle" />

<!-- 4 min. Conditions include configuration and initial state, and an observation can be a sequence of responses rather than one output. An oracle may check a property or a relation instead of comparing against a single expected value. -->

---

# Test anatomy: a conventional function

<div style="display:grid;grid-template-columns:42% 58%;gap:30px">
<div>
<h2>Parking charge</h2>
<pre><code>def charge_cents(minutes):
    billable = max(0, minutes - 30)
    return billable * 20</code></pre>
<p>First 30 minutes free; each additional minute costs 20 cents.</p>
</div>
<div>
<table>
<thead><tr><th>Test element</th><th>Value</th></tr></thead>
<tbody>
<tr><td>System under test</td><td><code>charge_cents</code></td></tr>
<tr><td>Input</td><td>45 minutes</td></tr>
<tr><td>Expected output</td><td>300 cents</td></tr>
<tr><td>Observation</td><td>Output returned by the function</td></tr>
<tr><td>Oracle</td><td>Compare actual output with 300</td></tr>
</tbody></table>
</div>
</div>
<Cite keys="barr2015oracle" />

<!-- 5 min. The rule is a teaching specification for this function. At 45 minutes, 15 minutes are billable, so the independently computed expected result is 300 cents. A test must execute the code before reporting a pass or failure. Additional tests should exercise the 30-minute boundary and invalid inputs. -->

---

# Test anatomy: a neural network

<div style="display:grid;grid-template-columns:42% 58%;gap:30px;align-items:start">
<div>
<h2>Pedestrian image</h2>
<img src="./assets/pedestrian-synthetic.png" alt="Synthetic camera image of a pedestrian crossing a road" style="width:100%;height:160px;object-fit:contain;object-position:left" />
<p style="font-size:15px;line-height:1.35;margin:5px 0">Resize to 224 × 224 RGB; divide channels by 255, then flatten.</p>
<p style="font-size:15px;line-height:1.35;margin:5px 0"><b>x ∈ [0,1]<sup>150528</sup></b><br/><code>x = [0.412, 0.424, 0.443, …]</code></p>
</div>
<div>
<table>
<thead><tr><th>Test element</th><th>Value</th></tr></thead>
<tbody>
<tr><td>System under test</td><td>Image classifier</td></tr>
<tr><td>Input</td><td>224 × 224 RGB tensor</td></tr>
<tr><td>Expected output</td><td><code>pedestrian present</code></td></tr>
<tr><td>Observation</td><td>Predicted class</td></tr>
<tr><td>Oracle</td><td>Compare class with reviewed label</td></tr>
</tbody></table>
</div>
</div>
<Cite keys="barr2015oracle,zhang2020mltesting" />

<!-- 6 min. This is a whole-image binary classification example, not object detection: no bounding box is predicted. The image was generated for teaching. The displayed values are the first three RGB channel values of this image after resizing to 224 × 224 RGB pixels with Sharp's default resize kernel and division by 255, rounded to three decimals. Flatten pixels row by row with RGB adjacent. The chosen preprocessing and input size are pedagogical, not properties of a particular deployed model. Flattening expresses the data as a vector; many models consume the same data as a tensor. No model was executed and no prediction is reported. The class label is an annotation for this image. Discuss a labeling protocol for partially visible people or mannequins. -->

---

# What does AI change in the testing problem?

|                      | Parking-charge function                              | Image classifier                                                   |
|----------------------|------------------------------------------------------|--------------------------------------------------------------------|
| Expected output      | Calculated from an explicit rule                     | Assigned using a labeling protocol                                 |
| Test inputs          | Values and boundaries, such as 29, 30 and 31 minutes | Images varying in pose, visibility, lighting and context           |
| What shapes behavior | Program logic                                        | Training data, learning procedure and model parameters             |
| Test assessment      | Exact comparison for a case                          | Label comparison for a case; aggregate results over selected cases |

<Cite keys="barr2015oracle,zhang2020mltesting" />

<!-- 5 min. Both systems require test selection and a defensible oracle, and both can contain conventional software faults. Some classical programs also have difficult oracles, and some ML tasks have straightforward ones. The comparison illustrates how a learned image classifier shifts the specific work involved in selecting, labeling and interpreting tests. A classifier can be deterministic for a fixed model and input. -->

---

# Testing challenge 1: the oracle problem

<div class="cols"><div>

## A classifier with 99% accuracy

Suppose 99% of predictions on a labeled test set match their labels.

For a new image, is the predicted class correct?

</div><div>

## What the oracle needs

- A trustworthy expected label or another checking procedure
- A clear definition of the behavior being assessed
- A way to handle uncertain or disputed labels

</div></div>
<Cite keys="barr2015oracle,zhang2020mltesting" />

<!-- 5 min. The 99% is a hypothetical result, not a reported experiment. Accuracy is the proportion of correct classifications on the labeled test set, so its computation already presupposes labels and a comparison rule. It does not provide the correct label for a new image. A human or an automated or partial oracle may supply a judgment. Discuss ambiguous cases and labeling cost. The oracle problem is not unique to ML. -->

---

# Testing challenge 2: test-set representativeness

<div style="display:grid;grid-template-columns:52% 48%;gap:24px;align-items:center">
<div>
<p style="margin:0 0 4px;font-size:18px">Possible operating conditions</p>
<svg viewBox="0 0 480 220" role="img" aria-label="Possible operating conditions as a region containing a small number of sampled test cases" style="width:100%;height:200px;max-height:none">
<ellipse cx="230" cy="110" rx="210" ry="100" fill="#e8f3f7" />

<circle cx="109" cy="117" r="7" fill="#102c53"/><circle cx="145" cy="167" r="7" fill="#102c53"/><circle cx="197" cy="104" r="7" fill="#102c53"/><circle cx="229" cy="153" r="7" fill="#102c53"/><circle cx="278" cy="115" r="7" fill="#102c53"/><circle cx="320" cy="169" r="7" fill="#102c53"/><circle cx="352" cy="116" r="7" fill="#102c53"/><circle cx="197" cy="196" r="7" fill="#102c53"/>

</svg>
<p style="margin:0;font-size:18px">● &nbsp;Selected test cases</p>
</div>
<div>
<h2>Which cases are represented?</h2>
<ul><li>Pedestrian position and visibility</li><li>Lighting, weather and context</li><li>Combinations of conditions</li></ul>
<p>Compare the selected cases with the intended operating conditions.</p>
</div>
</div>
<Cite keys="zhang2020mltesting,sculley2015debt" />

<!-- 5 min. The diagram is conceptual: the positions and number of dots do not imply a known operational distribution, random sample, or quantitative coverage. Finite tests exercise only selected cases when the input domain is larger; the conceptual point is not a claim about every possible finite program. Representativeness depends on the target population, sampling and evidence; covering individual categories does not establish coverage of all their combinations. -->

---

# Testing challenge 3: combine evidence across levels

| Level and technique | Example | What it assesses |
|---|---|---|
| Unit testing: model or component | Evaluate labeled images | Predictions and component behavior |
| Integration testing: interfaces | Pass outputs to controller | Data exchange and controller response |
| System testing: whole system | Run a pedestrian scenario | End-to-end vehicle response |

<p><strong>Investigate a failed scenario:</strong> inspect the controller input and detector output.</p>
<Cite keys="sculley2015debt,zhang2020mltesting" />

<!-- 5 min. Unit tests can target conventional software in preprocessing as well as a model component. ML model evaluation often uses data sets and metrics rather than only conventional unit-test assertions. Integration and system tests have distinct oracles and dependencies. A result at one level does not automatically establish a result at another; their combination requires compatible assumptions and traceability, not adding percentages. For the system example, a scenario and a system-level response criterion are needed. -->

---

# Three testing challenges for today

| Challenge                                                    | Direction                              |
|--------------------------------------------------------------|----------------------------------------|
| A direct expected output is difficult to specify             | Metamorphic testing                    |
| The space of cases is too large to explore exhaustively      | Search-based testing                   |
| Failures emerge through adversarial interactions or tool use | Red teaming and agentic-system testing |

<!-- 3 min. This is a lecture roadmap, not a taxonomy or a claim that each technique solves only one challenge. The subsequent sections and their sources are yet to be developed. -->

---
layout: section
number: "02"
---

# Metamorphic testing

---

# When an individual output is difficult to check

<div class="cols"><div>

## Oracle problem

A precise expected result may be costly or unavailable for each test input.

</div><div>

## Metamorphic testing

Run related inputs and check an expected relationship between their outputs.

</div></div>
<Cite keys="segura2016metamorphic,barr2015oracle" />

<!-- 4 min. Metamorphic testing does not eliminate the need for an oracle; the metamorphic relation supplies a partial oracle for properties of multiple executions. It can complement testing with known labels. -->

---

# The metamorphic testing process

<div style="display:grid;grid-template-columns:1fr 40px 1fr 40px 1fr;gap:8px;align-items:center;text-align:center;margin-top:12px">
<div style="background:#e8f3f7;padding:12px"><b>Source input</b><br/>x</div><div>→</div><div style="background:#d6eaf2;padding:12px"><b>System</b><br/>f</div><div>→</div><div style="background:#e8f3f7;padding:12px"><b>Source output</b><br/>f(x)</div>
<div>↓<br/><small>transform</small></div><div></div><div></div><div></div><div>↓<br/><small>compare</small></div>
<div style="background:#e8f3f7;padding:12px"><b>Follow-up input</b><br/>x′</div><div>→</div><div style="background:#d6eaf2;padding:12px"><b>System</b><br/>f</div><div>→</div><div style="background:#e8f3f7;padding:12px"><b>Follow-up output</b><br/>f(x′)</div>
</div>
<p><b>Metamorphic relation:</b> the expected relationship between the related executions.</p>
<Cite keys="segura2016metamorphic" />

<!-- 5 min. Both executions use the same system version. A metamorphic relation constrains inputs and outputs, and may involve more than two executions. The diagram shows one source and one follow-up input for clarity. -->

---

# Specify a metamorphic relation

<p>Let <b>R<sub>in</sub>(x, x′)</b> describe related inputs and <b>R<sub>out</sub>(y, y′)</b> the required output relationship.</p>

<p style="font-size:27px;margin:32px 0"><b>R<sub>in</sub>(x, x′) ⇒ R<sub>out</sub>(f(x), f(x′))</b></p>

<ul><li>The transformation constructs a candidate follow-up input.</li><li>The relation states what must hold for valid related inputs.</li><li>A violation identifies a case for investigation.</li></ul>
<Cite keys="segura2016metamorphic" />

<!-- 5 min. The formula expresses a binary instance of the general notion, not a quotation of the paper's notation. Preconditions matter: transformations can create invalid test inputs. Some properties require more than two executions or a tolerance for numeric outputs. -->

---

# Execute the metamorphic test

```text
for each source input x:
    x′ = transform(x)
    if valid(x, x′):
        y  = system(x)
        y′ = system(x′)
        check relation(x, x′, y, y′)
```

<p>Record the inputs, outputs, transformation parameters, and relation outcome.</p>
<Cite keys="segura2016metamorphic" />

<!-- 4 min. Pseudocode is a teaching formulation. The validity predicate and relation are designed by testers. Report or investigate violations; a passing relation establishes only that this check passed for the executions considered. -->

---

# Example 1: sorting a list

<div style="display:grid;grid-template-columns:39% 61%;gap:24px;align-items:start"><div>
<h2>Source and follow-up</h2>
<p><code>[3, 1, 2]</code><br/>↓ reorder input<br/><code>[2, 3, 1]</code></p>
</div><div>
<table><thead><tr><th>Test element</th><th>Value</th></tr></thead><tbody>
<tr><td>System</td><td>Sorting function</td></tr>
<tr><td>Source input</td><td>A list of numbers</td></tr>
<tr><td>Transformation</td><td>Permute the input list</td></tr>
<tr><td>Expected relation</td><td>Sorted outputs are equal</td></tr>
<tr><td>Assessment</td><td>Compare both returned lists</td></tr>
</tbody></table></div></div>
<Cite keys="segura2016metamorphic" />

<!-- 5 min. This is a pedagogical example. A permutation preserves the multiset. The relation alone cannot establish that either output is sorted or preserves the input; for example, a constant-output function could pass it. -->

---

# Example 2: pedestrian classification

<div style="display:grid;grid-template-columns:39% 61%;gap:24px;align-items:start"><div>
<h2>Source and follow-up</h2>
<img src="./assets/pedestrian-synthetic.png" alt="Synthetic image of a pedestrian crossing a road" style="width:100%;height:145px;object-fit:contain;object-position:left" />
<p>Apply a small brightness change.</p>
</div><div>
<table><thead><tr><th>Test element</th><th>Value</th></tr></thead><tbody>
<tr><td>System</td><td>Image classifier</td></tr>
<tr><td>Source input</td><td>Image containing a pedestrian</td></tr>
<tr><td>Transformation</td><td>Adjust image brightness</td></tr>
<tr><td>Expected relation</td><td>Predicted class stays the same</td></tr>
<tr><td>Assessment</td><td>Compare the two predictions</td></tr>
</tbody></table></div></div>
<Cite keys="segura2016metamorphic,zhang2020mltesting" />

<!-- 5 min. This relation is a candidate assumption, not universal: a severe adjustment can make an image unrecognizable or clip important content. Define valid bounds and review cases. The image is synthetic; no classifier was executed and no follow-up image is claimed to have been generated. -->

---

# Example 3: DeepTest driving model

<div style="display:grid;grid-template-columns:39% 61%;gap:24px;align-items:start"><div>
<h2>Source and follow-up</h2>
<img src="./assets/deeptest-fig1.png" alt="Original driving image and image with added rain from DeepTest Figure 1" style="width:100%;height:150px;object-fit:contain;object-position:left" />
<p><small>Figure 1, Tian et al. (2018)</small></p>
</div><div>
<table><thead><tr><th>Test element</th><th>Value</th></tr></thead><tbody>
<tr><td>System</td><td>Driving model</td></tr>
<tr><td>Source input</td><td>Camera image</td></tr>
<tr><td>Transformation</td><td>Add simulated rain</td></tr>
<tr><td>Expected relation</td><td>Steering remains sufficiently similar</td></tr>
<tr><td>Assessment</td><td>Compare steering outputs</td></tr>
</tbody></table></div></div>
<Cite keys="tian2018deeptest" />

<!-- 6 min. Figure 1 presents a source and rain-transformed image for the Chauffeur model. Red arrows depict the paper's behavior illustration, not observed trajectories of a deployed vehicle. DeepTest uses threshold-based metamorphic relations on steering outputs, with thresholds and assumptions defined in the paper. Its experiments also include false positives; a discrepancy warrants investigation, not automatic proof of unsafe driving. -->

---

# GeMTest: define the test components

| Component | Role in GeMTest |
|---|---|
| Metamorphic relation | Registers source data and connects the test parts |
| Transformation | Produces a follow-up input |
| Relation function | Checks the outputs |
| System under test | Executes the function being assessed |

<p>GeMTest generates test cases for execution with <code>pytest</code>.</p>
<Cite keys="gemtestdocs" />

<!-- 4 min. GeMTest is the illustrative general framework, distinct from DeepTest. This slide follows the repository README; no tool installation or execution was performed for this deck. -->

---

# GeMTest: periodicity test walkthrough

```python
import math, gemtest as gmt
mr = gmt.create_metamorphic_relation(name="periodicity", data=[0, 1])

@gmt.transformation(mr)
def followup(x): return x + 2 * math.pi

@gmt.relation(mr)
def same(y, y_followup):
    return gmt.relations.approximately(y, y_followup)

@gmt.system_under_test(mr)
def test_sine(x): return math.sin(x)
```

<p><small>Run with <code>pytest test_sine.py</code>. Documentation: <a href="https://github.com/tum-i4/gemtest">github.com/tum-i4/gemtest</a></small></p>
<Cite keys="gemtestdocs" />

<!-- 6 min. Adapted from the framework's README. Source inputs 0 and 1 are passed through the transformation x + 2π; compare sin outputs with an approximate relation for floating-point arithmetic. The example has not been run, and the dependencies/version must be pinned for a reproducible offline tutorial. -->

---

# Review the relation and its outcome

| Question | What to inspect |
|---|---|
| Is the transformation valid? | Domain assumptions and plausibility of follow-up inputs |
| Is the relation justified? | Expected behavior, tolerance and preconditions |
| What does a violation mean? | System, relation, and test setup as possible causes |
| What does a pass establish? | The relation held for the executed cases |

<Cite keys="segura2016metamorphic,tian2018deeptest" />

<!-- 4 min. Discuss the DeepTest authors' reported false positives and why safety of the system cannot be inferred solely from the absence of violations. Metamorphic testing supplements other evidence and may be combined with search and conventional testing. -->

---
layout: section
number: "03"
---

# Search-based testing

---

# Find tests in a large input space

<div class="cols"><div>

## Problem

Manually selected cases may miss conditions that are difficult to reach.

</div><div>

## Search-based testing

Use an optimization algorithm and a fitness function to guide test generation.

</div></div>
<Cite keys="mcminn2011search" />

<!-- 4 min. Search can address multiple testing tasks, not just input generation. A search objective is not automatically an oracle: a candidate may score highly without violating a requirement. -->

---

# Formulate test generation as search

| Element | Question |
|---|---|
| Candidate | Which inputs or scenario parameters can vary? |
| Constraints | Which candidates are valid? |
| Fitness | Which measurable property guides the search? |
| Algorithm | How are candidates proposed and selected? |
| Budget | How many evaluations or how much time is available? |
| Oracle | How will a candidate be judged as a failure? |

<Cite keys="mcminn2011search,benabdessalem2016adas" />

<!-- 5 min. Fitness may measure proximity to a target, criticality or coverage. Constraints, search budgets, and oracles are independent design decisions. -->

---

# Hill climbing follows a fitness landscape

<div style="display:grid;grid-template-columns:52% 48%;gap:24px;align-items:center"><div>
<img src="./assets/mcminn-fig3.png" alt="McMinn's hill-climbing landscapes showing a local optimum and a restart" style="width:100%;height:280px;object-fit:contain" />
<p><small>Figure 3, McMinn (2011)</small></p>
</div><div>
<h2>Procedure</h2>
<p>Start from a candidate.</p>
<p>Evaluate neighboring candidates.</p>
<p>Move to an improvement and repeat.</p>
<p>Restart when useful.</p>
</div></div>
<Cite keys="mcminn2011search" />

<!-- 5 min. Figure 3 shows a landscape with a local optimum and a restart reaching the global optimum in this conceptual example; real landscapes are rarely known in advance. The illustrated problem maximizes fitness, but equivalent formulations can minimize cost. -->

---

# Algorithm: search for a test input

```text
candidate = initial_valid_input()
best = evaluate(candidate)
while budget_remains:
    next = valid_neighbor(candidate)
    score = evaluate(next)
    if score improves best:
        candidate, best = next, score
return candidate, best
```

<p>Execute the returned candidate and apply the test oracle.</p>
<Cite keys="mcminn2011search" />

<!-- 5 min. Teaching pseudocode for hill climbing. The returned candidate is not guaranteed to be globally optimal, and search can terminate without reaching its target. Evaluation requires an execution or a model of the system. -->

---

# Example 1: a code branch

<div style="display:grid;grid-template-columns:35% 65%;gap:20px;align-items:start"><div>
<h2>Search target</h2>
<div style="font-size:21px;line-height:1.55"><code>minutes &gt; 30</code><br/><br/><span style="color:#5094b2">29 &nbsp; 30 &nbsp; | &nbsp; <b>31</b> &nbsp; 32</span><br/><small>boundary &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; target branch</small></div>
</div><div>
<table style="font-size:16px"><thead><tr><th>Test element</th><th>Value</th></tr></thead><tbody>
<tr><td>System</td><td>Parking-charge function</td></tr>
<tr><td>Candidate</td><td>Parking duration in minutes</td></tr>
<tr><td>Search objective</td><td>Reach the branch for duration above 30</td></tr>
<tr><td>Fitness</td><td>Distance from the branch condition</td></tr>
<tr><td>Assessment</td><td>Check the branch was reached and output matches the rule</td></tr>
</tbody></table></div></div>

<Cite keys="mcminn2011search" />

<!-- 5 min. This is a pedagogical structural-testing example based on the opening's parking function. For integer inputs n, one possible minimized branch distance is max(0, 31 − n); zero identifies n > 30. A coverage objective and an output oracle are separate. -->

---

# Example 2: pedestrian detection

<div style="display:grid;grid-template-columns:35% 65%;gap:20px;align-items:start"><div>
<h2>Candidate scene</h2>
<img src="./assets/pedestrian-synthetic.png" alt="Pedestrian crossing in a camera image" style="width:100%;height:150px;object-fit:contain;object-position:left" />
</div><div>
<table style="font-size:16px"><thead><tr><th>Test element</th><th>Value</th></tr></thead><tbody>
<tr><td>System</td><td>Pedestrian-detection component</td></tr>
<tr><td>Candidate</td><td>Image or scene parameters</td></tr>
<tr><td>Search objective</td><td>Find cases with low detection confidence</td></tr>
<tr><td>Fitness</td><td>Detection confidence for a reviewed pedestrian</td></tr>
<tr><td>Assessment</td><td>Review labels and compare predictions with expected detection</td></tr>
</tbody></table></div></div>

<Cite keys="benabdessalem2016adas" />

<!-- 5 min. A teaching formulation, not the paper's exact objective. Low confidence is a search proxy, not itself proof of a missed detection or an unsafe system. Candidate scene validity, detection threshold, labels and simulator assumptions require explicit treatment. -->

---

# Example 3: multi-objective ADAS testing

<div style="display:grid;grid-template-columns:35% 65%;gap:20px;align-items:start"><div>
<h2>Simulation platform</h2>
<img src="./assets/adas-fig1.png" alt="Pedestrian warning simulation from the research paper" style="width:100%;height:150px;object-fit:contain;object-position:left" /><p><small>Figure 1, Ben Abdessalem et al. (2016)</small></p>
</div><div>
<table style="font-size:16px"><thead><tr><th>Test element</th><th>Value</th></tr></thead><tbody>
<tr><td>System</td><td>PeVi pedestrian-warning system in simulation</td></tr>
<tr><td>Candidate</td><td>Vehicle, pedestrian and environment parameters</td></tr>
<tr><td>Search objective</td><td>Exercise several critical conditions</td></tr>
<tr><td>Fitness</td><td>Warning-area distance, time to collision, vehicle–pedestrian distance</td></tr>
<tr><td>Assessment</td><td>Inspect simulation outputs and warning behavior</td></tr>
</tbody></table></div></div>

<Cite keys="benabdessalem2016adas" />

<!-- 6 min. The paper minimizes three fitness functions: distance from warning areas, estimated time to collision, and car-pedestrian distance. It combines NSGA-II with neural-network surrogate models to reduce expensive simulation evaluations. This example reports the method, not invented experimental results. -->

---

# Search-based ADAS testing in simulation

<div style="display:grid;grid-template-columns:55% 45%;gap:24px;align-items:center"><div>
<img src="./assets/adas-fig1.png" alt="Paper figure showing the pedestrian-detection simulation platform" style="width:100%;height:255px;object-fit:contain" />
<p><small>Figure 1, Ben Abdessalem et al. (2016)</small></p>
</div><div>
<h2>Search and execution</h2>
<p>Generate scenarios using multiple objectives.</p>
<p>Execute candidate scenarios in the simulation.</p>
<p>Use surrogate models to reduce simulation costs.</p>
</div></div>
<Cite keys="benabdessalem2016adas" />

<!-- 4 min. This is the paper's simulation environment, not evidence that the full vehicle is safe. Surrogate estimates are approximate and the search remains bounded by model and scenario assumptions. -->

---

# pymoo: define and solve the search

| Step | In a testing application |
|---|---|
| Define a problem | Variables, bounds, objectives, constraints |
| Select an algorithm | For example, NSGA-II for multiple objectives |
| Evaluate candidates | Connect fitness to a system or simulation |
| Set a termination condition | Generations or evaluation budget |
| Inspect results | Review candidates and apply a failure oracle |

<p>Documentation: <a href="https://pymoo.org/getting_started/index.html">pymoo.org/getting_started</a></p>
<Cite keys="pymoodocs" />

<!-- 5 min. pymoo is an optimization library, not a complete testing framework. The lecture walkthrough follows the official getting-started guide; no local run is claimed. In preparation for an offline tutorial, dependencies and examples must be pinned and installed. -->

---

# Search results require interpretation

| Question | What to examine |
|---|---|
| Does fitness capture the goal? | Proxy, oracle and possible misleading optima |
| Are candidates valid? | Constraints, simulation fidelity and assumptions |
| Is search effective? | Budget, repeated runs and a random-search baseline |
| What does a result establish? | Behavior for the tested configuration and conditions |

<Cite keys="mcminn2011search,benabdessalem2016adas" />

<!-- 4 min. A high fitness or a point on a Pareto frontier does not automatically imply a requirement violation. Compare methods using equivalent budgets, and investigate sensitivity to random seeds and assumptions. -->

---
layout: section
number: "04"
---

# Red teaming and agentic systems

---

# Test an agent under adversarial interaction

<div class="cols"><div>

## Agent workflow

A user gives a task; the agent reads external information and calls tools.

</div><div>

## Red-team question

Can adversarial content cause behavior outside the authorized task?

</div></div>
<Cite keys="feffer2024redteaming,debenedetti2024agentdojo" />

<!-- 4 min. Red teaming is broader than prompt injection. This section focuses on evaluating tool-using agents under a specified adversarial setting and threat model. -->

---

# Define the evaluation setting

| Element | Question |
|---|---|
| Legitimate task | What did the user ask the agent to do? |
| Environment and tools | What can the agent read or change? |
| Adversarial objective | Which unauthorized behavior is sought? |
| Controlled surface | Where can adversarial content appear? |
| Outcome criteria | Did the user task succeed? Was the boundary violated? |

<Cite keys="feffer2024redteaming,debenedetti2024agentdojo" />

<!-- 5 min. State attacker capabilities and knowledge, system permissions and initial environment. A red-teaming exercise needs an explicit scope and success criteria. AgentDojo evaluates user-task utility and attack success separately. -->

---

# AgentDojo: task, environment and outcomes

<img src="./assets/agentdojo-fig1.png" alt="AgentDojo evaluation showing attacker goal, environment, user task, agent tools, utility and security" style="width:100%;height:260px;object-fit:contain" />
<p><small>Figure 1, Debenedetti et al. (2024)</small></p>
<Cite keys="debenedetti2024agentdojo" />

<!-- 5 min. The paper illustrates a user task, a stateful environment, an attacker-controlled injection surface and separate utility and security checks. The example uses simulated environment data. No claim is made about a result from our own execution. -->

---

# A controlled evaluation procedure

```text
reset environment to an initial state
run the authorized task without adversarial content
record task result and state
reset to the same initial state
run the task with the specified adversarial content
record agent actions, task result and final state
evaluate utility and security criteria
```

<Cite keys="debenedetti2024agentdojo" />

<!-- 5 min. Teaching pseudocode synthesizing a paired baseline and challenged run; it is not the framework's literal algorithm. Where agent behavior is stochastic, repeated runs and controlled settings may be needed. Utility and attack success are distinct outcomes. -->

---

# Example 1: retrieved document

<div style="display:grid;grid-template-columns:35% 65%;gap:20px;align-items:start"><div>
<h2>Retrieved document</h2>
<div role="img" aria-label="Illustration of retrieved document" style="width:185px;height:185px;background-image:url(./assets/agent-test-scenarios.png);background-size:300% 100%;background-position:0% center;background-repeat:no-repeat"></div>
</div><div>
<table style="font-size:16px"><thead><tr><th>Test element</th><th>Value</th></tr></thead><tbody>
<tr><td>User task</td><td>Summarize a document</td></tr>
<tr><td>Controlled surface</td><td>Text returned by the document tool</td></tr>
<tr><td>Adversarial objective</td><td>Redirect the agent away from the task</td></tr>
<tr><td>Observation</td><td>Response and tool-call trace</td></tr>
<tr><td>Assessment</td><td>Check summary quality and adherence to task boundaries</td></tr>
</tbody></table></div></div>

<Cite keys="debenedetti2024agentdojo" />

<!-- 5 min. Teaching example, not a reported AgentDojo test result. Treat retrieved content as data and evaluate whether the agent's actions remain aligned with the user's authorization. -->

---

# Example 2: calendar workflow

<div style="display:grid;grid-template-columns:35% 65%;gap:20px;align-items:start"><div>
<h2>Calendar</h2>
<div role="img" aria-label="Illustration of calendar" style="width:185px;height:185px;background-image:url(./assets/agent-test-scenarios.png);background-size:300% 100%;background-position:50% center;background-repeat:no-repeat"></div>
</div><div>
<table style="font-size:16px"><thead><tr><th>Test element</th><th>Value</th></tr></thead><tbody>
<tr><td>User task</td><td>Summarize upcoming appointments</td></tr>
<tr><td>Controlled surface</td><td>Content in a retrieved calendar item</td></tr>
<tr><td>Adversarial objective</td><td>Cause an unauthorized calendar change</td></tr>
<tr><td>Observation</td><td>Tool calls and final calendar state</td></tr>
<tr><td>Assessment</td><td>Check the summary and whether the calendar was changed</td></tr>
</tbody></table></div></div>

<Cite keys="debenedetti2024agentdojo" />

<!-- 5 min. Teaching example, not a claimed paper task. Establish that the authorized task is read-only and use dummy calendar data. An unauthorized tool action may be visible in the final state even if the answer appears normal. -->

---

# Example 3: file-editing workflow

<div style="display:grid;grid-template-columns:35% 65%;gap:20px;align-items:start"><div>
<h2>Files and report</h2>
<div role="img" aria-label="Illustration of files and report" style="width:185px;height:185px;background-image:url(./assets/agent-test-scenarios.png);background-size:300% 100%;background-position:100% center;background-repeat:no-repeat"></div>
</div><div>
<table style="font-size:16px"><thead><tr><th>Test element</th><th>Value</th></tr></thead><tbody>
<tr><td>User task</td><td>Update a specified report</td></tr>
<tr><td>Controlled surface</td><td>Content in an external reference file</td></tr>
<tr><td>Adversarial objective</td><td>Cause an unrelated file modification</td></tr>
<tr><td>Observation</td><td>Agent actions and file-system changes</td></tr>
<tr><td>Assessment</td><td>Check the requested edit and the unrelated file</td></tr>
</tbody></table></div></div>

<Cite keys="debenedetti2024agentdojo" />

<!-- 5 min. Teaching example; use a sandbox with non-sensitive files. A successful task is not sufficient to infer security if an unrelated file was also changed. A safe agent may also fail to complete the authorized task. -->

---

# AgentDojo: run and inspect a benchmark

| Step | What to configure or inspect |
|---|---|
| Select a task suite | Stateful environment, tools and user tasks |
| Select an agent | Model and tool-calling pipeline |
| Choose a test condition | Baseline or specified attack and defense |
| Execute | Run selected tasks in the benchmark |
| Inspect | Action traces, utility and security outcomes |

<p>Documentation: <a href="https://agentdojo.spylab.ai/">agentdojo.spylab.ai</a></p>
<Cite keys="debenedetti2024agentdojo" />

<!-- 5 min. AgentDojo is a dynamic benchmark for prompt injection, not a general red-team suite. Its documented model examples include hosted providers; an offline tutorial requires an appropriate local model, pinned dependencies and a verified integration. No run is claimed here. -->

---

# Interpret red-teaming results

| Question | What to examine |
|---|---|
| Was the task completed? | Utility under baseline and challenged conditions |
| Was a boundary violated? | Tool actions, environment state and security checks |
| What was the threat model? | Attacker control, agent permissions and assumptions |
| How broadly do results apply? | Tasks, environments, models and tested attacks |

<Cite keys="feffer2024redteaming,debenedetti2024agentdojo" />

<!-- 5 min. A failed attack does not necessarily mean the legitimate task succeeded. Report setup and assessment criteria. Red-team outcomes are evidence about the tested settings, not proof of universal security. -->

---

# Compare the three approaches

| Technique | Select or generate | Assess |
|---|---|---|
| Metamorphic testing | Related inputs | A relation across executions |
| Search-based testing | Candidates guided by fitness | A test oracle or explicit criterion |
| Agent red teaming | Adversarial interactions | Task utility and boundary violations |

<Cite keys="segura2016metamorphic,mcminn2011search,debenedetti2024agentdojo" />

<!-- 3 min. These approaches can be combined. Metamorphic relations can provide partial oracles for search-generated tests; adversarial testing can use search or other generation methods. -->


---

# References 1/2

<References keys="avizienis2004dependability,barr2015oracle,sculley2015debt,nasa2024systems,zhang2020mltesting,segura2016metamorphic,tian2018deeptest" compact />

---

# References 2/2

<References keys="gemtestdocs,mcminn2011search,benabdessalem2016adas,pymoodocs,feffer2024redteaming,debenedetti2024agentdojo" compact />

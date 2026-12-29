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

# Testing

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

# References

<References keys="avizienis2004dependability,barr2015oracle,sculley2015debt,nasa2024systems,zhang2020mltesting" compact />

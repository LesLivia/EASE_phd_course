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

# References

<div class="compact-refs">
<References keys="barr2015oracle,segura2016metamorphic,liu2021algorithms,seshia2022verified" compact />
</div>

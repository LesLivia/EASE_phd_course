---
theme: ../theme
title: Engineering AI-enabled Software Systems (EASE)
layout: cover
subtitle: PhD Course — 2026/2027
lecturers: Livia Lestingi and Luciano Baresi
affiliation: DEIB, Politecnico di Milano
fonts:
  provider: none
canvasWidth: 980
aspectRatio: 16/9
drawings:
  enabled: false
---

# Engineering AI-enabled<br>Software Systems (EASE)

<!-- Cover graphics rendered from the original DEIB Cover A layout; the original template is unchanged. -->

---
layout: default
---

# Lecturers

<LecturerProfiles />

<!-- Profiles and portraits: https://leslivia.github.io/ and https://baresi.faculty.polimi.it/, checked 28 December 2026. Portraits reused for lecturer identification; no open licence asserted. Research summaries synthesize the personal academic profiles. -->

---
layout: default
---

# Course organization

<CourseRoadmap />

<!-- Morning: theoretical and methodological foundations through representative research papers and state-of-the-art techniques. Assessment: research paper presentation and critical discussion OR practical application of a course technique, on a topic agreed with the lecturers. -->


---
layout: section
number: "01"
---

# Foundations of AI-enabled<br>and agentic software systems

---

# From programmed rules to learned behavior

<div style="display:grid;grid-template-columns:1fr 1fr;gap:38px;margin-top:8px">
<div>
<h2>Programmed</h2>
<div style="border-top:3px solid #5094b2;padding-top:16px;font-size:21px">Requirements → explicit rules → behavior</div>
<p>Developers write the decision logic.</p>
</div>
<div>
<h2>Learned</h2>
<div style="border-top:3px solid #5094b2;padding-top:16px;font-size:21px">Examples + objective → model → predictions</div>
<p>Training shapes behavior encoded in parameters.</p>
</div>
</div>

[//]: # (<div class="claim">A pedestrian detector is a component of a driving system.</div>)

[//]: # (<Cite keys="martinezfernandez2022survey,kaestner2024mlip" />)

<!-- 4 min. A model is a learned mapping; an AI component packages it with preprocessing and an interface; an AI-enabled system integrates the component with other software and the environment. Both approaches use code. The AI component can be learned even when surrounding control is explicitly programmed. The driving example is illustrative. -->

---

# An engineering lifecycle perspective

<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:50px 0 40px;text-align:center">
<div style="background:#e8f3f7;padding:22px 4px;border-top:4px solid #5094b2">Requirements<br/><small>What is needed?</small></div>
<div style="background:#e8f3f7;padding:22px 4px;border-top:4px solid #5094b2">Design<br/><small>How does it fit?</small></div>
<div style="background:#e8f3f7;padding:22px 4px;border-top:4px solid #5094b2">Implementation<br/><small>What shapes it?</small></div>
<div style="background:#e8f3f7;padding:22px 4px;border-top:4px solid #5094b2">Verification<br/><small>What is evidence?</small></div>
<div style="background:#e8f3f7;padding:22px 4px;border-top:4px solid #5094b2">Operation<br/><small>What changes?</small></div>
</div>

<div class="claim">At each phase, which classical assumption is now challenged?</div>

[//]: # (<p><small>The lifecycle is a lens, not a prescribed process.</small></p>)

[//]: # (<Cite keys="kaestner2020teaching,martinezfernandez2022survey" />)

<!-- 3 min. The waterfall is used to organize engineering concerns, not as a recommendation for sequential development. In practice the phases overlap and feedback from operation informs earlier decisions. -->

---

# 1. Requirements: what does “correct” mean?

<div style="display:grid;grid-template-columns:1.05fr 1fr;gap:34px;align-items:center">
<div>
<h2>Assumption</h2>
<p>We can specify the desired response for relevant situations.</p>
<h2 style="margin-top:20px">Challenge</h2>
<p>Examples and labels only partially capture intent.</p>
</div>
<div><img src="./assets/road-scene.svg" alt="A pedestrian partly obscured by a parked car" style="width:100%"/><p><small>Illustrative scene: is the obscured person detectable?</small></p></div>
</div>
<div class="claim">“Detect pedestrians” leaves difficult cases and consequences open.</div>
<Cite keys="habiba2024maturity,kaestner2024mlip" />

<!-- 5 min. A stakeholder can state a goal without enumerating every correct response for every input. Discuss whether a partly occluded figure should be annotated and what counts as timely detection. Requirements are incomplete in other systems too. Defer specific requirements techniques. -->

---

# 2. Design: where does responsibility lie?

<div style="display:flex;align-items:stretch;gap:8px;text-align:center;margin:40px 0 28px;font-size:18px">
<div style="flex:1;background:#edf6f9;padding:18px 5px">Camera<br/><small>image</small></div><div style="align-self:center">→</div>
<div style="flex:1;background:#d6eaf2;padding:18px 5px;border-bottom:3px solid #5094b2">AI component<br/><small>pedestrian detection</small></div><div style="align-self:center">→</div>
<div style="flex:1;background:#edf6f9;padding:18px 5px">Tracking<br/><small>association</small></div><div style="align-self:center">→</div>
<div style="flex:1;background:#edf6f9;padding:18px 5px">Decision<br/><small>brake or continue</small></div><div style="align-self:center">→</div>
<div style="flex:1;background:#edf6f9;padding:18px 5px">Vehicle<br/><small>physical response</small></div>
</div>
<p><strong>Assumption:</strong> component contracts tell us what the system can rely on.</p>
<p><strong>Challenge:</strong> model evidence depends on conditions; timing and integration also matter.</p>
<div class="claim">A correct detection can be late or assigned to the wrong track.</div>
<Cite keys="kaestner2024mlip,martinezfernandez2022survey" />

<!-- 5 min. Describe the AI component as the model and its input/output handling. This is a simplified architecture, not a claim about a specific car. A good detector metric does not establish system correctness: tracking and latency may determine the outcome. The software engineering issue is compositional reasoning under explicit conditions. -->

---

# 3. Implementation: what shapes behavior?

<div style="display:grid;grid-template-columns:1fr auto 1fr auto 1fr;gap:12px;align-items:center;text-align:center;margin:48px 0 36px">
<div style="background:#edf6f9;padding:22px 8px">Training data<br/><small>images + labels</small></div><div>→</div>
<div style="background:#edf6f9;padding:22px 8px">Training process<br/><small>code + objective</small></div><div>→</div>
<div style="background:#d6eaf2;padding:22px 8px;border-bottom:3px solid #5094b2">Learned model<br/><small>parameters</small></div>
</div>
<p><strong>Assumption:</strong> behavior is principally determined by source code.</p>
<p><strong>Challenge:</strong> changes to data or the model can change detections without changing application code.</p>
<Cite keys="sculley2015debt,kaestner2024mlip" />

<!-- 4 min. Code and configuration matter for training and serving. The point is not that data alone determines behavior: selection, labels, objectives, optimization, and model version all contribute. The trained model need not change during operation. -->

---

# 4. Verification: what does a test establish?

<div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;margin:16px 0 20px">
<div><h2>Assumption</h2><p>We know the expected result and evidence transfers to use.</p></div>
<div><h2>Challenge</h2><p>Some scenes are ambiguous; results depend on the tested population.</p></div>
</div>
<div style="border-top:2px solid #bad5e1;padding-top:16px;font-size:20px">Daylight test images <span style="color:#5094b2;font-weight:700">≠</span> evidence for every night, rain or unfamiliar road</div>
<p><small><b>Generalization:</b> performance on new cases. <b>Uncertainty:</b> limited or ambiguous evidence.<br/><b>Randomness:</b> variable outcomes from sampling. <b>Shift:</b> a change in a distribution.</small></p>
<Cite keys="kaestner2024mlip,kaestner2020teaching" />

<!-- 5 min. Generalization means performance beyond training cases, not necessarily out-of-distribution robustness. Uncertainty need not imply stochastic execution. A deterministic detector can be uncertain and fail after distribution shift; a shift does not automatically imply a performance loss. Tests and verification remain useful, but evidence has a scope. -->

---

# 5. Operation: what can change after deployment?

<div style="display:grid;grid-template-columns:1.15fr 1fr;gap:34px;align-items:center;margin-top:14px">
<div>
<h2>Assumption</h2><p>Conditions remain sufficiently stable after evaluation.</p>
<h2 style="margin-top:20px">Challenge</h2><p>Roads, weather, sensors and software can change.</p>
</div>
<div style="border-left:3px solid #5094b2;padding:14px 0 14px 24px;font-size:21px">A replaced or damaged camera changes the images received by the detector.</div>
</div>
<p style="margin-top:28px"><small>Change, partial specifications and integration failures also occur in conventional software.</small></p>
<Cite keys="sculley2015debt,kaestner2024mlip" />

<!-- 4 min. The changed image distribution may affect model performance but does not guarantee failure. New evidence is needed when assumptions no longer hold. The lifecycle questions motivate requirements, architecture, testing, verification and operations across the course. -->

---

# ... what about embodied agents?

<div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center">
<div><img src="./assets/home-agent.svg" alt="Illustrative home robot, person, obstacle and cup" style="width:100%"/><p><small>Illustrative goal: bring a cup to a person.</small></p></div>
<div>
<img src="./assets/agent-loop.svg" alt="Observe, choose, act, and observe the effects" style="width:100%"/>
<p>The robot chooses actions, observes their effects and revises its next step.</p>
<p><small>A missed obstacle can affect the robot's path and its later choices.</small></p>
</div>
</div>
<div class="claim">Physical actions add timing, sensing and safety constraints.</div>
<Cite keys="li2025agents,yao2023react" />

<!-- 5 min. An agent has some autonomy in selecting actions toward a goal, subject to boundaries set by the system. The example is hypothetical, not evidence from the cited papers. Contrast API-based software agents with a robot that senses and acts in the physical world. Tools, planning and memory are possible design choices, not universal prerequisites. Similar feedback and safety issues exist in conventional robotics. Transition: what should the system achieve, under which conditions and limits? -->


---
layout: section
number: "02"
---

# Requirements engineering<br>for AI-enabled systems

---

# Requirements engineering: fundamental terms

<div class="terms-table">

| Term | Meaning | Illustrative example |
|---|---|---|
| Stakeholder | Person or group affected by or interested in the system | Pedestrians, vehicle occupants |
| Goal | Desired outcome for a stakeholder | *“Reduce pedestrian collision risk”* |
| Requirement | Condition or capability the system must satisfy | *“Respond to a detected hazard within a specified time”* |
| Domain assumption | Environmental condition on which the system relies | *“The camera operates within its specified visibility range”* |
| Specification | Documented representation of requirements and assumptions | |
| Validation | Assessment of whether requirements reflect stakeholder needs and intended use |  |

</div>

<Cite keys="habiba2024maturity,kaestner2024mlip" />

<!-- 5 min. Distinguish requirements validation from verifying that a built system satisfies requirements. A specification may use natural language, structured notation or formal models; it may include assumptions and define scope. The examples are illustrative, not complete safety requirements. A domain assumption concerns the system's environment, not a property the system can guarantee. The next table introduces the corresponding artifacts and techniques. -->

---

# What does the RE research landscape show?

<div style="display:grid;grid-template-columns:0.8fr 1.2fr;gap:46px;align-items:center;margin-top:30px">
<div style="border-left:4px solid #5094b2;padding-left:22px"><div style="font-size:54px;font-weight:600">126</div><p>primary studies in a systematic mapping</p><small>Literature through July 2023</small></div>
<div><h2>Recurring challenges</h2><p>Specifying intended behavior</p><p>Explainability for stakeholders</p><p>Bridging domain and ML expertise</p></div>
</div>
<Cite keys="habiba2024maturity" />

<!-- 5 min. Habiba et al. map 126 primary studies, with coverage through July 2023. The identified challenges are synthesized from the mapping, not prevalence claims about all industry projects. The sample and search horizon limit generalization. -->

---

# RE artifacts for AI Systems

<div class="artifact-table">

| RE artifact | Brief description | Example | RE technique / tool |
|---|---|---|---|
| Stakeholder goal | Desired outcome for an actor | *“Reduce pedestrian collision risk”* | Goal-oriented RE: <b>[i*](https://arxiv.org/abs/1605.07767)</b> |
| Operating scenario | Relevant conditions and interactions | *“Pedestrian partly hidden by a parked car”* | Scenario modeling: <b>[Scenic](https://docs.scenic-lang.org/)</b>|
| System requirement | Obligation under stated conditions | *“Respond to a detected hazard within a specified time”* | Structured specification: <b>[FRET](https://github.com/NASA-SW-VnV/fret)</b> |
| Agent obligation | Rule governing an agent's behavior | *“A home robot respects a person's privacy”* | Normative rules: <b>[SLEEC](https://github.com/NickF0211/LEGOS-SLEEC)</b>|
| Evidence and traceability | Links between claims, assumptions and observations | *“Results under specified operating conditions”* | Requirements traceability |

</div>

[//]: # (<p><small>Illustrative examples. Evidence supports assessment; it is not itself a requirement.</small></p>)
<Cite keys="dalpiaz2016istar,fremont2023scenic,mavridou2027fret,yaman2025sleec" />

<!-- The table previews the lecture: i* models goals and dependencies; Scenic describes scenarios; FRET supports structured requirements; SLEEC expresses agent obligations and exceptions. Traceability is a cross-cutting practice, not a feature attributed here to a specific tool. Evidence connects to later verification and testing. The relationships are iterative: scenario analysis or evidence may prompt goals and requirements to be revised. Timing bounds and privacy exceptions remain to be specified with stakeholders; no numerical threshold is asserted. Links are optional external resources and not runtime dependencies of the slides. -->

---
layout: section
number: "03"
---

# Goal-oriented requirements

---

# Goal-oriented RE: ask why, who and how

<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:30px;margin-top:42px">
<div><h2>Why?</h2><p>What outcome does a stakeholder want?</p></div>
<div><h2>Who?</h2><p>Who has a goal or depends on another actor?</p></div>
<div><h2>How?</h2><p>Which alternatives could contribute to it?</p></div>
</div>
<div class="claim">Analyze dependencies, compare alternatives and identify conflicting goals.</div>
<Cite keys="yu1995istar,dalpiaz2016istar" />

<!-- 5 min. Goal models provide a shared representation for discussing actor vulnerabilities, goal decomposition and alternatives. Qualitative analysis is a structured argument rather than proof of system behavior. -->

---

# i*: origins and evolution

<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:42px">
<div style="border-top:3px solid #5094b2;padding-top:16px"><h2>1990s</h2><p>Eric Yu develops i* for modeling organizational actors and their dependencies.</p></div>
<div style="border-top:3px solid #5094b2;padding-top:16px"><h2>2016</h2><p>Dalpiaz, Franch and Horkoff publish the community iStar 2.0 language guide.</p></div>
<div style="border-top:3px solid #5094b2;padding-top:16px"><h2>2024</h2><p>Barrera et al. propose an extension for ML requirements.</p></div>
</div>
<Cite keys="yu1995istar,dalpiaz2016istar,barrera2024istarml" />

<!-- 4 min. Early i* work includes Yu's organizational work and process-reengineering research in the mid-1990s. The 2016 language guide reflects broader community input, not a claim that those authors invented i*. Barrera et al. use PRISE to develop their 2024 ML metamodel extension. -->

---

# i* elements: questions and notation

<img src="./assets/istar-questions.svg" alt="iStar actors, goals, tasks, resources and qualities, with the questions they answer" style="width:100%;margin-top:32px"/>
<p><small>Illustrative examples. An actor groups intentional elements; an i* model is not an ML model.</small></p>
<Cite keys="dalpiaz2016istar" />

<!-- 5 min. The terms answer overlapping questions: why concerns rationale and goals, what can mean goal outcome or resource. Actor, goal, task, resource and quality are defined in the iStar 2.0 language guide. The question mapping is a pedagogical aid. -->

---

# i* links explain relationships

<img src="./assets/istar-links.svg" alt="Illustrative iStar OR refinement, NeededBy and contribution links" style="width:100%;margin-top:12px"/>
<p><strong>Dependency:</strong> a depender relies on a dependee for a goal, task, resource or quality.</p>
<p><small>OR refinement: one alternative suffices. AND refinement uses a different, T-shaped arrowhead.</small></p>
<Cite keys="dalpiaz2016istar" />

<!-- 5 min. OR-refinement is a solid arrow from child to parent, while AND uses a T-shaped arrowhead. NeededBy is directed from resource to task and ends in a circle. Contribution arrows point from a source to a quality and carry a label such as help or hurt. Dependencies relate actors through a dependum and use their own notation. -->

---

# Worked i* example: identify a pedestrian

<img src="./assets/istar-worked.svg" alt="Worked iStar example with a driver-assistance actor, goal, alternatives and resource" style="width:100%;height:265px;object-fit:contain"/>
<p><small><b>Read:</b> the actor has one goal; either task can support it. Driver input is needed by driver assessment.</small></p>
<Cite keys="dalpiaz2016istar" />

<!-- 6 min. This is a deliberately simplified illustrative model, not an actual vehicle architecture. The dashed actor boundary groups its intentional elements. A goal can be OR-refined by alternatives; the arrowheads point toward the parent. The resource points toward the task through a NeededBy circle. The example makes no claim that driver review is appropriate in every operational context. Discuss when a chosen alternative might fail and what assumptions are absent. -->

---

# What the ML extension adds to i*

<div style="display:grid;grid-template-columns:1fr auto 1fr;gap:18px;align-items:center;margin-top:32px">
<div style="background:#e8f3f7;padding:20px"><h2>iStar 2.0</h2><p>Goal · Task</p><p>Resource · Quality</p></div>
<div style="font-size:30px;color:#5094b2">→</div>
<div style="background:#d6eaf2;padding:20px"><h2>iStar for ML</h2><p>MLGoal · MLTask · Indicator</p><p>Source · Dataset · MLQualityAspects</p></div>
</div>
<p><strong>Added constraints:</strong> align a classification goal, task and indicator.</p>
<p><small>PRISE is the methodology used to create the extension.</small></p>
<Cite keys="barrera2024istarml" />

<!-- 5 min. The extension adds typed ML concepts, including specialized classification, regression and clustering goals, tasks and indicators. It introduces data preparation and quality aspects. It uses constraints to reject selected inconsistent combinations. This visual summarizes concepts, not the complete inheritance structure or full metamodel. -->

---

# Worked ML i* example: pedestrian classification

<img src="./assets/istar-ml-worked.svg" alt="Illustrative ML requirements model showing source, dataset, classification goal and task, indicator and quality" style="width:100%;height:270px;object-fit:contain"/>
<p><small>Illustrative instantiation of selected metamodel concepts; thresholds and operating conditions remain to be agreed.</small></p>
<Cite keys="barrera2024istarml" />

<!-- 6 min. This diagram instantiates selected concepts of Barrera et al.; the boxes and labeled connections communicate the relationships rather than reproducing every metamodel association or exact iStar syntax. A dataset derived from a source is used for classification; the task produces a classification indicator that assesses the classification goal. NoiseRobustness is one MLQualityAspect. Recall is a classification indicator; state the positive class and evaluation population before interpreting it. The diagram does not localize pedestrians and does not establish a system safety requirement. The research paper's cases are gas turbines and COVID-19; this driving example is invented for teaching. -->


---
layout: section
number: "04"
---

# Scenario-based specifications

---

# Scenic: describe a space of possible scenes

<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:35px">
<div style="border-top:3px solid #5094b2;padding-top:12px"><h2>Environment</h2><p>Objects, positions and relations</p></div>
<div style="border-top:3px solid #5094b2;padding-top:12px"><h2>Variation</h2><p>Distributions over possible configurations</p></div>
<div style="border-top:3px solid #5094b2;padding-top:12px"><h2>Constraints</h2><p>Conditions that sampled scenes must satisfy</p></div>
</div>
<div class="claim">A scenario specifies a distribution over scenes, not a system obligation.</div>
<Cite keys="fremont2019scenic,fremont2023scenic" />

<!-- 5 min. Relate Scenic to the scenario row in the overview. A scene is one configuration. A scenario describes a distribution over configurations and, in dynamic settings, behaviors over time. Scenic's require filters the generated environment; it is not by itself a requirement that the vehicle must satisfy. -->

---

# Scenic: origins and evolution

<div style="display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:45px">
<div style="border-top:3px solid #5094b2;padding-top:16px"><h2>2019</h2><p>Fremont and colleagues introduce Scenic for scenario specification and scene generation.</p></div>
<div style="border-top:3px solid #5094b2;padding-top:16px"><h2>2023</h2><p>An extended journal paper develops scenario modeling for autonomous cyber-physical systems.</p></div>
</div>

[//]: # (<p><small>The maintained language and tool have evolved since these papers.</small></p>)
<Cite keys="fremont2019scenic,fremont2023scenic" />

<!-- 4 min. The original paper is PLDI 2019; the journal article appeared online in 2022 and in volume 112 in 2023. Cite the published journal year. Scenic is a research language and implementation, not a claim that scenario generation alone proves safety. -->

---

# Scenic language: objects, distributions, constraints

<div class="terms-table">

| Construct | Role | Example |
|---|---|---|
| `new Object` | Create an object in a scene | Vehicle or pedestrian proxy |
| `at` | Set a position | A point in a coordinate system |
| `Range(a, b)` | Sample a value uniformly in an interval | Variable pedestrian position |
| `require` | Constrain which scenes are accepted | Minimum center-to-center distance |

</div>
<p><small>These are modeling constructs; their distributions and constraints come from the scenario author.</small></p>
<Cite keys="fremont2023scenic" />

<!-- 5 min. Scenic 3 syntax uses new and Range; see the official syntax reference. Range is a uniform distribution. Scenic has built-in constraints in addition to those explicitly written; defaults and world models matter. Do not equate random with representative. -->

---

# Worked Scenic example: a pedestrian near the vehicle

```text
ego = new Object at (0, 0)
pedestrian = new Object at (Range(10, 20), Range(-2, 2))
require (distance from ego to pedestrian) >= 12
```

<div style="display:grid;grid-template-columns:1fr 1fr;gap:34px;margin-top:15px">
<div><h2>Read the model</h2><p>Sample a position, then retain scenes meeting the distance constraint.</p></div>
<div><h2>Interpret carefully</h2><p>The objects are geometric proxies; no road or motion is modeled.</p></div>
</div>

[//]: # (<p><small>Illustrative Scenic 3-style fragment; distances and ranges are teaching choices.</small></p>)
<Cite keys="fremont2023scenic" />

<!-- 7 min. Explain each line. An Object here is only a generic proxy; no semantic pedestrian detector, mesh, road, camera, or dynamic behavior is specified. Coordinates are abstract units. The distance operator is between object reference positions, not necessarily their surfaces. Rejection samples a conditional distribution; accepted scenes do not represent traffic without empirical justification. This fragment follows the published syntax but has not been run as part of slide generation. -->

---

# From scenario to evidence

<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;text-align:center;margin:38px 0 24px">
<div style="background:#e8f3f7;padding:18px 6px"><b>Scenario</b><br/><small>model conditions</small></div>
<div style="background:#e8f3f7;padding:18px 6px"><b>Scenes</b><br/><small>sample instances</small></div>
<div style="background:#e8f3f7;padding:18px 6px"><b>Execution</b><br/><small>simulate or test</small></div>
<div style="background:#e8f3f7;padding:18px 6px"><b>Assessment</b><br/><small>apply an oracle</small></div>
</div>
<p><strong>Example question:</strong> Does the vehicle respond as required for these sampled cases?</p>

[//]: # (<p><small>The requirement and its oracle must be specified separately.</small></p>)
<Cite keys="fremont2019scenic,fremont2023scenic" />

<!-- 5 min. This is a conceptual workflow: Scenic does not execute the vehicle or create a safety oracle by itself. A simulator and system under test are external. Sampling is conditional on the authored model, and a few passing cases cannot prove safety. -->

---

# What Scenic can—and cannot—establish

<div class="cols"><div>

## Supports

- Explicit environmental assumptions
- Controlled scene variation
- Repeatable scenario descriptions

</div><div>

## Still requires

- Justification of distributions and coverage
- A simulator or system under test
- An independent requirement and oracle

</div></div>
<p><small>Open-source implementation: <a href="https://github.com/Scenic-Foundation/Scenic">https://github.com/Scenic-Foundation/Scenic</a></small></p>
<Cite keys="fremont2023scenic" />

<!-- 4 min. A fixed seed and pinned environment can aid reproducibility; reproducibility is not realism. The implementation and dependencies must be pinned for the course; do not rely on a remote service at presentation time. -->

---
layout: section
number: "05"
---

# Structured requirements

---

# FRET: make temporal intent explicit

<div style="display:grid;grid-template-columns:1fr auto 1fr auto 1fr;gap:14px;align-items:center;text-align:center;margin:48px 0 35px">
<div style="background:#e8f3f7;padding:18px 8px"><b>FRETish</b><br/><small>structured requirement</small></div><div>→</div>
<div style="background:#e8f3f7;padding:18px 8px"><b>Meaning</b><br/><small>explanations and traces</small></div><div>→</div>
<div style="background:#d6eaf2;padding:18px 8px"><b>Formalization</b><br/><small>temporal logic</small></div>
</div>
<div class="claim">Precision helps review a requirement; it does not prove that the system meets it.</div>
<Cite keys="giannakopoulou2020fret" />

<!-- 5 min. NASA's FRET provides restricted natural-language entry, explanations and generated temporal-logic formalizations. It helps review intended semantics and connects to other analysis tools; separate evidence is needed to show that a system satisfies the requirement. -->

---

# FRET: origins and probabilistic extension

<div style="display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:42px">
<div style="border-top:3px solid #5094b2;padding-top:16px"><h2>2020</h2><p>Giannakopoulou and colleagues present NASA's open-source FRET tool and FRETish.</p></div>
<div style="border-top:3px solid #5094b2;padding-top:16px"><h2>2027</h2><p>Mavridou and colleagues describe probabilistic requirements and automated formalization.</p></div>
</div>

[//]: # (<p><small>The extension adds a probability field; it does not infer a justified bound from data.</small></p>)
<Cite keys="giannakopoulou2020fret,mavridou2027fret" />

<!-- 4 min. The FRET paper describes the first open-source release in 2020. The journal volume for the probabilistic formalization paper is 2027, with DOI dated 2026. Its formalization relates probabilistic timing-response properties to PCTL*. -->

---

# FRETish: fields in a requirement

<div class="terms-table">

| Field | Question | Example |
|---|---|---|
| Scope | During which mode? | `in driving_mode` |
| Condition | When is it triggered? | `when hazardDetected` |
| Component | Which part must respond? | `brakingController` |
| Timing | When must the response hold? | `within 3 time steps` |
| Response | What must be true? | `satisfy brakeRequested` |

</div>
<p><small>`component`, `shall` and `response` are mandatory in the base structure.</small></p>
<Cite keys="giannakopoulou2020fret,mavridou2027fret" />

<!-- 5 min. FRETish has up to six base fields including the mandatory shall keyword. Scope, condition and timing can be omitted with defined defaults; explain that defaults must be reviewed. The probabilistic extension adds a separate probability field. Variable declarations and system mapping remain necessary. -->

---

# Worked FRET example: request braking

```text
in driving_mode
when hazardDetected
the brakingController shall
within 3 time steps
satisfy brakeRequested
```

<p><strong>Interpretation:</strong> in the relevant mode, a trigger creates a bounded response obligation.</p>

[//]: # (<p><small>Illustrative FRETish-style requirement; “3 time steps” is a teaching choice, not a safety threshold.</small></p>)
<Cite keys="giannakopoulou2020fret" />

<!-- 6 min. Discuss the mode boundary, the transition-based meaning of when, the discrete time base and what brakeRequested represents. FRET should be used to review the generated natural-language explanation and timing diagram. The example is a pedagogical sketch based on the documented grammar and has not been parsed in FRET during this task. A brake request is not the same as a physical stop. -->

---

# Probabilistic requirements: what is bounded?

```text
in driving_mode whenever hazardDetected
brakingController shall with probability >= 0.99
within 3 time steps satisfy brakeRequested
```

<div class="claim">The probability applies to the timing and response under a defined model.</div>

[//]: # (<p><small>Illustrative bound only. State the population, probability model, time base and evidence.</small></p>)
<Cite keys="mavridou2027fret" />

<!-- 6 min. The paper positions probability before timing so the bound applies to the timing-response portion when scope and condition are present. This sketch is analogous to the paper's [in, holding, bound, within] examples; it was not run through FRET. A numeric target is not an empirically measured performance or a universal acceptable safety level. A probability statement needs a probability model and its own assurance. -->

---

# Review the meaning before verification

<div style="display:grid;grid-template-columns:1fr 1fr;gap:38px;margin-top:28px">
<div><h2>FRET helps expose</h2><p>Scope and trigger</p><p>Timing and response</p><p>Formal interpretation</p></div>
<div><h2>Review still asks</h2><p>Is the requirement the right one?</p><p>Are variables observable?</p><p>Does evidence support the obligation?</p></div>
</div>
<p><small>Open-source tool: <a href="https://github.com/NASA-SW-VnV/fret">https://github.com/NASA-SW-VnV/fret</a></small></p>
<Cite keys="giannakopoulou2020fret,mavridou2027fret" />

<!-- 4 min. An unambiguous formalization of an inappropriate requirement remains inappropriate. FRET can support formalization, explanation and analysis, but verification against a system and validation with stakeholders are separate activities. Do not claim that the worked sketch has been accepted or checked by a tool. -->

---
layout: section
number: "06"
---

# Normative requirements

---

# SLEEC: specify norms in context

<div style="display:grid;grid-template-columns:1fr 1fr;gap:38px;margin-top:36px">
<div><h2>Home assistant</h2><p>A person asks the robot to open the curtains.</p><p>Privacy, autonomy and urgency may all matter.</p></div>
<div><h2>Normative rule</h2><p>State when an obligation applies, its required response and relevant exceptions.</p></div>
</div>
<div class="claim">A high-level principle needs contextual interpretation before it becomes a rule.</div>
<Cite keys="yaman2025sleec" />

<!-- 5 min. SLEEC stands for social, legal, ethical, empathetic and cultural. Use the home assistant as an illustrative domain inspired by, but not copied as an empirical result from, the assistive-care cases in the paper. Do not claim a generic privacy rule applies universally. -->

---

# SLEEC: research and tool evolution

<div style="display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:42px">
<div style="border-top:3px solid #5094b2;padding-top:16px"><h2>2023–2025</h2><p>Getir Yaman and colleagues develop a language and formal framework for SLEEC rules.</p></div>
<div style="border-top:3px solid #5094b2;padding-top:16px"><h2>2025</h2><p>Kolyakov and colleagues present LEGOS-SLEEC for writing and analyzing normative rules.</p></div>
</div>
<p><small>The framework paper reports applications to a firefighter drone and an assistive-care robot.</small></p>
<Cite keys="yaman2025sleec,kolyakov2025legos" />

<!-- 4 min. The framework's preprint appeared in 2023 and journal paper in 2025. LEGOS-SLEEC is a separate tool contribution with a preliminary study; do not attribute its evaluation directly to the framework paper. The papers do not show general ethical compliance in arbitrary homes. -->

---

# SLEEC language: trigger, response, defeater

<div class="terms-table">

| Construct | Role | Home example |
|---|---|---|
| `when` | Event triggers a rule | Curtain request |
| `and` | Condition on a measure | Person is present |
| `then` | Required or prohibited response | Open curtains |
| `within` | Time budget for a response | Within a chosen interval |
| `unless` / `otherwise` | Defeater / timeout alternative | Privacy condition / failure to respond |

</div>
<Cite keys="yaman2025sleec" />

<!-- 5 min. Events happen; measures carry values used in conditions. The paper distinguishes unless defeaters from otherwise, which specifies the alternative response after a response timeout. A defeater can disable a response or introduce an alternative. -->

---

# Worked SLEEC example: privacy and autonomy

```text
rule_start
  R1 when CurtainRequested
     then OpenCurtains within 5 seconds
     unless personUndressed then AskBeforeOpening
rule_end
```

<p><strong>Read:</strong> a request triggers opening, unless the privacy condition selects another response.</p>

[//]: # (<p><small>Illustrative SLEEC-style rule; the time budget and policy are teaching choices.</small></p>)
<Cite keys="yaman2025sleec" />

<!-- 6 min. This example follows the rule structure and defeater syntax described in the paper but has not been parsed in the SLEEC tool in this task. Event and measure names must be declared in a complete SLEEC specification. Ask whether an undressed condition can be observed appropriately and whether a different privacy policy should apply. The model expresses the chosen rule; it does not decide the normative policy. -->

---

# A second rule can create a conflict

```text
R1 when CurtainRequested
   then OpenCurtains within 5 seconds
R2 when CurtainRequested
   then not OpenCurtains within 5 seconds
```

<div class="claim">Same trigger, incompatible responses within the same interval.</div>

[//]: # (<p><small>Illustrative rules without defeaters; analyze their combined semantics and assumptions.</small></p>)
<Cite keys="yaman2025sleec,kolyakov2025legos" />

<!-- 5 min. This intentionally conflicting pair is a teaching example, not an outcome reported by the cited work. Timing semantics and event observability matter. Conflict analysis reveals a problem in the specified rules; stakeholders must resolve which rule or context should change. LEGOS-SLEEC analyzes rule well-formedness and helps diagnose issues. -->

---

# From normative rules to assurance

<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;text-align:center;margin:38px 0 24px">
<div style="background:#e8f3f7;padding:18px 6px"><b>Elaborate</b><br/><small>stakeholder needs</small></div>
<div style="background:#e8f3f7;padding:18px 6px"><b>Specify</b><br/><small>rules and exceptions</small></div>
<div style="background:#e8f3f7;padding:18px 6px"><b>Analyze</b><br/><small>conflicts and gaps</small></div>
<div style="background:#e8f3f7;padding:18px 6px"><b>Verify</b><br/><small>agent against rules</small></div>
</div>
<p><small>Tool: <a href="https://github.com/NickF0211/LEGOS-SLEEC">https://github.com/NickF0211/LEGOS-SLEEC</a></small></p>
<Cite keys="yaman2025sleec,kolyakov2025legos" />

<!-- 5 min. Distinguish rules being internally well formed, rules expressing stakeholder values, and an implementation complying with them. The 2025 tool paper reports preliminary evaluation involving four interdisciplinary stakeholders; avoid overgeneralizing. Verification depends on the system model and assumptions; the tool cannot determine morality or replace participatory elicitation. -->

---

# References 1/2

<div class="compact-refs">
<References keys="martinezfernandez2022survey,kaestner2024mlip,kaestner2020teaching,habiba2024maturity,sculley2015debt,li2025agents,yao2023react,dalpiaz2016istar,barrera2024istarml,yu1995istar,fremont2023scenic,mavridou2027fret,yaman2025sleec,fremont2019scenic" compact />
</div>

---

# References 2/2

<div class="compact-refs">
<References keys="giannakopoulou2020fret,kolyakov2025legos" compact />
</div>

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
<div class="claim">A pedestrian detector is a component of a driving system.</div>
<Cite keys="martinezfernandez2022survey,kaestner2024mlip" />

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
<div class="claim">At each phase, which familiar assumption needs qualification?</div>
<p><small>The lifecycle is a lens, not a prescribed process.</small></p>
<Cite keys="kaestner2020teaching,martinezfernandez2022survey" />

<!-- 3 min. The waterfall is used to organize engineering concerns, not as a recommendation for sequential development. In practice the phases overlap and feedback from operation informs earlier decisions. -->

---

# Requirements: what does “correct” mean?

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

# Design: where does responsibility lie?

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

# Implementation: what shapes behavior?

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

# Verification: what does a test establish?

<div style="display:grid;grid-template-columns:1fr 1fr;gap:32px;margin:16px 0 20px">
<div><h2>Assumption</h2><p>We know the expected result and evidence transfers to use.</p></div>
<div><h2>Challenge</h2><p>Some scenes are ambiguous; results depend on the tested population.</p></div>
</div>
<div style="border-top:2px solid #bad5e1;padding-top:16px;font-size:20px">Daylight test images <span style="color:#5094b2;font-weight:700">≠</span> evidence for every night, rain or unfamiliar road</div>
<p><small><b>Generalization:</b> performance on new cases. <b>Uncertainty:</b> limited or ambiguous evidence.<br/><b>Randomness:</b> variable outcomes from sampling. <b>Shift:</b> a change in a distribution.</small></p>
<Cite keys="kaestner2024mlip,kaestner2020teaching" />

<!-- 5 min. Generalization means performance beyond training cases, not necessarily out-of-distribution robustness. Uncertainty need not imply stochastic execution. A deterministic detector can be uncertain and fail after distribution shift; a shift does not automatically imply a performance loss. Tests and verification remain useful, but evidence has a scope. -->

---

# Operation: what can change after deployment?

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

# Embodied agents: decisions change the environment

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

# References

<div style="font-size:0.88em">
<References keys="martinezfernandez2022survey,kaestner2024mlip,kaestner2020teaching,habiba2024maturity,sculley2015debt,li2025agents,yao2023react" />
</div>

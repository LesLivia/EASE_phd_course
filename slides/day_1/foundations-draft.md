---
theme: ../theme
title: Foundations of AI-enabled and Agentic Software Systems
layout: cover
fonts:
  provider: none
canvasWidth: 980
aspectRatio: 16/9
drawings:
  enabled: false
wakeLock: false
---

# Behavior, components,<br>and delegated control

Foundations of AI-enabled and Agentic Software Systems

EASE · Day 1 · Workflow proof of concept

<!-- This demonstration samples the existing foundations section. It is not the full 40-minute lecture. -->

---
layout: comparison
---

::header::
# Where is behavior represented?

::default::
## Programmed

Requirements → explicit rules → execution

```python
if damage_score >= threshold:
    request_human_review()
```

Developers define the decision rule.

::right::
## Learned

Examples + objective → parameters → predictions

$$\hat y=f_\theta(x),\quad \theta=\operatorname{Train}(D)$$

Developers choose the training process; examples shape its result.

<Cite keys="martinezfernandez2022survey" />

<!-- Both paths contain programmed and data-dependent parts. Conventional software can also have incomplete specifications. -->

---

# Model quality is one boundary of evidence


```mermaid
flowchart LR
  I[Shipment image] --> P[Preprocessing]
  subgraph component[AI component]
  P --> M[Damage model] --> T[Threshold]
  end
  T --> R[Dispatch policy]
  R --> H[Human review]
  R --> O[Operational outcome]
```

<div class="claim">A correct prediction can still enter the wrong shipment record.</div>

<Cite keys="martinezfernandez2022survey,kaestner2024mlip" />

<!-- The diagram is an illustrative architecture, not a figure or empirical result from the cited works. The system boundary includes users, joining logic, timing, and policy. -->

---

# Four concepts, four distinct questions

| Concept | Engineering question |
|---|---|
| Generalization | Does performance extend beyond training examples? |
| Uncertainty | How much evidence supports this inference? |
| Stochasticity | Can repeated executions give different outputs? |
| Distribution dependence | Under which operational population does evidence hold? |

<div class="claim">A deterministic model can generalize poorly under distribution shift.</div>

<Cite keys="kaestner2024mlip" />

<!-- Predictive uncertainty is distinct from sampling variability. A fixed trained model need not learn during operation. Specify the population for every quality estimate. -->

---
layout: section
---

# From prediction<br>to delegated action

Which decisions belong to code, and which are selected at runtime?

---

# Agency changes control flow

```mermaid
flowchart LR
 G[Goal + constraints] --> A[Agent decision]
 A -->|select tool and arguments| T[Image / tracking / reroute tools]
 T --> E[Shipment environment]
 E -->|observation + feedback| A
 A <--> M[Context / memory]
 A -->|stop or escalate| H[Human operator]
```

<div class="claim">The action sequence depends on intermediate observations.</div>

<Cite keys="yao2023react" />

<!-- ReAct interleaves reasoning and actions on specific benchmarks. It does not establish general agent reliability. Planning and memory are design dimensions rather than mandatory features of every agent. -->

---
layout: comparison
---

::header::
# Same goal, different failure trajectory

::default::
## Fixed dispatch pipeline

Image → score → rule → review

- Wrong shipment join
- Threshold incompatible with policy
- Changed camera conditions

::right::
## Agentic investigation

Observe → plan → act → observe

- Plan omits required approval
- Correct tool, wrong shipment ID
- Retry repeats a state-changing action

<Cite keys="martinezfernandez2022survey,yao2023react" />

<!-- Illustrative failures. Integration and concurrency failures already exist in conventional systems. Delegation adds uncertainty over action selection and longer causal trajectories. -->

---

# Formalizing the gap in assurance

<div class="cols"><div>

## Model evidence

$$\mathbb E_{(x,y)\sim P_{test}}[\ell(f_\theta(x),y)]$$

An average loss under a particular test distribution.

</div><div>

## System obligation

$$\forall\tau\in Traces(S,E):$$
$$\operatorname{reroute}(\tau)\Rightarrow\operatorname{authorized}(\tau)$$

A requirement over operational traces and actions.

</div></div>

<div class="claim">One does not imply the other without additional assumptions.</div>

<Cite keys="kaestner2024mlip,habiba2024maturity" />

<!-- These expressions are pedagogical formalizations, not theorems attributed to the sources. The trace predicate abbreviates authorization for every reroute event. Methods for establishing this property are deferred to later course sections. -->

---

# Engineering questions that remain open

| Established foundation | Additional evidence needed |
|---|---|
| Contracts and modularity | Data, model, and environment assumptions |
| Testing and verification | Statistical evidence and interaction traces |
| Change and configuration control | Model, prompt, data, and tool versions |

<div class="claim">Requirements must identify acceptable outcomes, operating conditions, and bounds on autonomy.</div>

<Cite keys="habiba2024maturity,martinezfernandez2022survey" />

<!-- Transition to requirements engineering; do not introduce methods here. Uncertainty, adaptation, and incomplete specification also occur outside AI. -->

---

# References

<References keys="martinezfernandez2022survey,kaestner2024mlip,yao2023react,habiba2024maturity" />

<!-- Entries are generated from the day's authoritative BibTeX file. -->

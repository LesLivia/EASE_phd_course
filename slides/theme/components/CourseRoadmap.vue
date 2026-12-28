<template>
  <div class="organization">
    <div class="summary">5 days <span>·</span> 30 hours <span>·</span> 5 credits</div>
    <ol class="roadmap">
      <li><b>DAY 1</b><strong>Foundations &amp;<br>Requirements Engineering</strong></li>
      <li><b>DAY 2</b><strong>Architecture<br>&amp; Design</strong></li>
      <li><b>DAY 3</b><strong>Testing</strong></li>
      <li><b>DAY 4</b><strong>Formal<br>Verification</strong></li>
      <li><b>DAY 5</b><strong>DevOps<br>&amp; MLOps</strong></li>
    </ol>
<!--    <div class="daily">
      <section><h2>Morning · Foundations</h2>
        <p>Theory and methodology through representative research papers and state-of-the-art techniques.</p></section>
      <section><h2>Afternoon · Application</h2>
        <p>Apply the presented techniques to provided case studies, working in small groups.</p></section>
    </div>-->
    <section class="assessment"><h2>Assessment</h2>
      <p>Present and critically discuss a selected research paper <b>or</b> apply a course technique.<br>Topic agreed
        with the lecturers.</p></section>
    <p class="materials"><b>Teaching material</b> · Slides, scientific literature, tools, and case studies<br>available
      through <b>WeBeep</b> and the <b>course repository</b>.</p></div>
</template>
<style scoped>
.summary {
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 15px;
}

.summary span {
  color: #5094b2;
  padding: 0 12px;
}

.roadmap {
  display: grid;
  grid-template-columns:1.55fr 1.15fr .8fr 1fr 1fr;
  list-style: none;
  padding: 0;
  margin: 0 0 16px;
  gap: 15px;
}

.roadmap li {
  border-top: 3px solid #5094b2;
  padding-top: 8px;
  font-size: 16px;
  line-height: 1.4;
  margin: 0;
}

.roadmap b {
  display: block;
  font-size: 12px;
  color: #46647d;
  margin-bottom: 6px;
}

.roadmap strong {
  font-weight: 600;
}

.daily {
  display: grid;
  grid-template-columns:1fr 1fr;
  gap: 35px;
}

h2 {
  font-size: 19px;
  margin: 0 0 6px;
}

p {
  font-size: 16px;
  line-height: 1.45;
  margin: 0;
}

.assessment {
  margin-top: 14px;
  border-left: 3px solid #5094b2;
  padding-left: 16px;
}

.materials {
  font-size: 14px;
  color: #46647d;
  margin-top: 12px;
}
</style>

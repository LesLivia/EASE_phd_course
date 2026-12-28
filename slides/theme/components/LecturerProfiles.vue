<script setup>
import livia from '../../day_1/figures/livia.jpg'
import luciano from '../../day_1/figures/luciano.jpg'
</script>
<template><div class="profiles">
<article><div class="identity"><img :src="livia" alt="Livia Lestingi"/><div><h2>Livia Lestingi</h2><p>Junior Assistant Professor (RTD-A)</p><p>DEIB, Politecnico di Milano</p></div></div><h3>Formal methods, learning, adaptation</h3><p>Modeling and verification of software and cyber-physical systems operating under uncertainty.</p><p class="activity">Research spans runtime assurance, human–machine teaming, and learning-enabled adaptive systems.</p><a href="https://leslivia.github.io/">leslivia.github.io</a></article>
<article><div class="identity"><img :src="luciano" alt="Luciano Baresi"/><div><h2>Luciano Baresi</h2><p>Full Professor</p><p>DEIB, Politecnico di Milano</p></div></div><h3>Architectures, adaptation, software quality</h3><p>Software engineering of self-adaptive systems, dynamic architectures, and cloud/edge systems.</p><p class="activity">Research includes AI/ML-based systems; Vice Rector for the Cremona Campus.</p><a href="https://baresi.faculty.polimi.it/">baresi.faculty.polimi.it</a></article>
</div></template>
<style scoped>
.profiles{display:grid;grid-template-columns:1fr 1fr;gap:40px;}article+article{border-left:1px solid #bad5e1;padding-left:28px;}.identity{display:flex;gap:17px;align-items:center;margin-bottom:26px;}.identity img{width:93px;height:115px;object-fit:cover;object-position:center 25%;}.identity h2{font-size:24px;margin:0 0 9px;}.identity p{font-size:14px;line-height:1.5;margin:0;}h3{font-size:18px;font-weight:600;margin:0 0 12px;}article>p{font-size:18px;line-height:1.5;margin:12px 0;}article>.activity{font-size:16px;color:#46647d;}a{display:block;font-size:15px;margin-top:20px;}
</style>

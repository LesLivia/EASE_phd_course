<script setup>
import background from '../assets/section-background.png'
defineProps({ number: { type: [String, Number], default: '' } })
</script>

<template>
  <div class="slidev-layout deib-section" :style="{ backgroundImage: `url(${background})` }">
    <main><slot /></main>
    <div v-if="number" class="section-number">{{ number }}</div>
  </div>
</template>

<style scoped>
.deib-section { position: relative; display: block; padding: 0; background-size: 100% 100%; background-position: center; }
.deib-section main { position: absolute; left: 26.4%; top: 26%; width: 65%; }
.deib-section :deep(h1) { font-size: 34px; line-height: 1.2; margin: 0; font-weight: 600; }
.deib-section .section-number { position: absolute; right: 3.4%; bottom: 10%; font-size: 60px; line-height: 1; font-weight: 400; }
</style>

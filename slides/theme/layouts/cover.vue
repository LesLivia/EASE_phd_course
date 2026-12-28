<script setup>
import background from '../assets/cover-background.png'
defineProps({ subtitle: String, lecturers: String, affiliation: String })
</script>
<template><div class="slidev-layout deib-cover" :style="{backgroundImage:`url(${background})`}"><main><slot/><p class="subtitle">{{subtitle}}</p></main><div class="cover-meta"><p>{{lecturers}}</p><p>{{affiliation}}</p></div></div></template>
<style scoped>
.deib-cover{padding:0;background-size:100% 100%;display:grid;grid-template-rows:45% 33% 22%;}
.deib-cover main{grid-row:2;padding:0 49px;align-self:start;}
.deib-cover :deep(h1){font-size:35px;line-height:1.2;font-weight:600;max-width:750px;margin:9px 0 15px;}
.deib-cover .subtitle{font-size:21px;margin:0;}
.cover-meta{grid-row:3;padding:0 52px;align-self:center;}.cover-meta p{font-size:16px;line-height:1.5;margin:0;}
</style>

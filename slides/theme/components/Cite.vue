<script setup>
import entries from '../bibliography.json'
const props=defineProps({keys:String})
const label=(key)=>{const e=entries[key];if(!e)return `UNRESOLVED: ${key}`;return `${e.author?.[0]?.family || 'Unknown'}${e.author?.length>1?' et al.':''}, ${e.issued?.['date-parts']?.[0]?.[0] || 'n.d.'}`}
</script>
<template><div class="citations"><span v-for="(key,i) in keys.split(',')" :key="key"><span v-if="i">; </span><a :href="entries[key]?.DOI ? 'https://doi.org/'+entries[key].DOI : entries[key]?.URL">{{label(key)}}</a></span></div></template>

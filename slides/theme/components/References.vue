<script setup>
import entries from '../bibliography.json'
defineProps({keys:String})
</script>
<template><ol class="references"><li v-for="key in keys.split(',')" :key="key"><strong>{{entries[key]?.author?.map(a=>a.family).join(', ')}}</strong> ({{entries[key]?.issued?.['date-parts']?.[0]?.[0]}}). {{entries[key]?.title}}. <a :href="entries[key]?.DOI ? 'https://doi.org/'+entries[key].DOI : entries[key]?.URL">{{entries[key]?.DOI || entries[key]?.URL}}</a></li></ol></template>

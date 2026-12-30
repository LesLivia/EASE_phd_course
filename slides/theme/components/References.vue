<script setup>
import entries from '../bibliography.json'
defineProps({keys:String, compact: Boolean})
const authors = e => {
  const a = e?.author || []
  return a.length > 2 ? `${a[0].family} et al.` : a.map(x => x.family).join(', ')
}
</script>
<template><ol class="references"><li v-for="key in keys.split(',')" :key="key"><strong>{{compact ? authors(entries[key]) : entries[key]?.author?.map(a=>a.family).join(', ')}}</strong> ({{entries[key]?.issued?.['date-parts']?.[0]?.[0] || 'n.d.'}}). {{entries[key]?.title}}. <a :href="entries[key]?.DOI ? 'https://doi.org/'+entries[key].DOI : entries[key]?.URL">{{compact ? (entries[key]?.DOI ? 'DOI' : 'Link') : (entries[key]?.DOI || entries[key]?.URL)}}</a></li></ol></template>

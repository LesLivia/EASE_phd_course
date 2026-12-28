<script setup>import Base from './default.vue'</script>
<template><Base><slot name="header"/><div class="cols"><div><slot /></div><div><slot name="right"/></div></div></Base></template>

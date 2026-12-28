<script setup>
import logo from '../assets/image3.png'
</script>
<template><div class="slidev-layout"><main><slot /></main><footer><img :src="logo" alt="Politecnico di Milano — Department of Electronics, Information and Bioengineering"/><span>EASE · PhD course · {{ $slidev.nav.currentPage }}</span></footer></div></template>

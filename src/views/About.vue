
<template>
  <div class="about-container">
    <AboutBody/>
  </div>
</template>


<script setup lang="ts">

import AboutBody from "@/components/About/AboutBody.vue";


</script>

<style lang="scss" scoped>
@use '@/style/basis' as *;

.about-container{
  min-height: 100vh;
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  overflow-y: auto;
  
  &::-webkit-scrollbar {
    display: none;
  }
  
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
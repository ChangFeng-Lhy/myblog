
<template>
  <div class="about-container">
    <Heard/>
    <AboutTitle/>
    <AboutBody/>
  </div>
</template>


<script setup lang="ts">

import Heard from "@/components/Heard.vue";
import AboutTitle from "@/components/About/AboutTitle.vue";
import AboutBody from "@/components/About/AboutBody.vue";


</script>

<style lang="scss" scoped>

.about-container{
  overflow-y: auto;
}


</style>
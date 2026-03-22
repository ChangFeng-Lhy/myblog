
<template>
  <div class="about-container">
    <Heard/>
    <AboutTitle/>
    <Avatar/>
  </div>
</template>

<script setup lang="ts">

import Avatar from "../components/About/Avatar.vue";
import Heard from "@/components/Heard.vue";
import AboutTitle from "@/components/About/AboutTitle.vue";
</script>

<style lang="scss" scoped>

.about-container{
  overflow-y: auto;
}
</style>
<template>
  <div class="home">
    <Heard/>
    <HomeTitle/>
    <HomeBody/>
  </div>
</template>

<script setup lang="ts">

import Heard from "../components/Heard.vue";
import HomeTitle from "../components/Home/HomeTitle.vue";
import HomeBody from "../components/Home/HomeBody.vue";
</script>

<style scoped>
.home{
  color: inherit;
  overflow-y: auto;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.home::-webkit-scrollbar {
  display: none;
}

</style>
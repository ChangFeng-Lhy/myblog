<template>
<div class="container">
  <HomeLeft></HomeLeft>
  <HomeRight></HomeRight>
</div>

</template>

<script setup lang="ts">

import HomeLeft from "./HomeLeft.vue";
import HomeRight from "./HomeRight.vue";


</script>

<style scoped>
.container{
  display: flex;
  flex: 1;
  margin-top: 10px;
  height: auto;
}



</style>
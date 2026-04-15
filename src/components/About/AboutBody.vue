
<template>
  <div class="about-container">
    <div class="about-left">
      <AboutLeft></AboutLeft>
    </div>
    <div class="about-right">
      <AboutRight></AboutRight>
    </div>
  </div>
</template>

<script lang="ts" setup>
import AboutLeft from './AboutLeft.vue';
import AboutRight from './AboutRight.vue';



</script>

<style lang="scss" scoped>
@use '@/style/basis' as *;

.about-container {
  display: flex;
  gap: 20px;
  width: 80%;
  margin: 0 auto;
  padding-bottom: 20px;
}

.about-left {
  flex: 0 0 25%;
  min-width: 200px;
}

.about-right {
  flex: 1;
  min-width: 300px;
}
</style>
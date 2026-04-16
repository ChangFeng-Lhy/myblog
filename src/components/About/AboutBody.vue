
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
  height: calc(100vh - 60px);
  overflow: hidden;
}

%hidden-silder {
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  
  &::-webkit-scrollbar {
    display: none;
  }
}

.about-left {
  flex: 0 0 25%;
  min-width: 200px;
  @extend %hidden-silder;
}

.about-right {
  flex: 1;
  min-width: 300px;
  @extend %hidden-silder;
}

</style>

<template>
<div class="about-title-box">
  <p class="about-title">关于我</p>
</div>
</template>

<script setup lang="ts">

</script>


<style lang="scss" scoped>

@use "@/style/basis" as vars;

.about-title-box{
  max-width: 100%;
  @include vars.page-title-box(20vh,90%);
}

.about-title{
  @include vars.one-line-title(15vh);
}

//.about-sub-title{
//  @include vars.one-line-title(10vh);
//}


</style>
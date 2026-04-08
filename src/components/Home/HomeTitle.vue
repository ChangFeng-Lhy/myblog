
<template>
  <div class="site-title-box">
    <div class="site-main-title">
      ChangF
    </div>
    <div class="site-sub-title">
      <em>
        深爱如长风 知你莫如雪
      </em>
    </div>

  </div>
</template>

<script setup lang="ts">

</script>


<style lang="scss" scoped>

@use "@/style/basis" as vars;


.site-title-box{
  margin-top: 30px;
  box-sizing: border-box;
}

.site-main-title{
  color: #baeeff;
  @include vars.one-line-title(120px);
}

.site-sub-title{
  color: #dcffff;
  @include vars.one-line-title(80px);
}


</style>
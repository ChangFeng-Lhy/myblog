
<template>
  <div class="site-title-box">
    <div class="site-main-title">
      Chang Feng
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
  @include vars.page-title-box(50vh,90%);
  margin-top: 15vh;
  box-sizing: border-box;
}

.site-main-title{
  color: #baeeff;
  @include vars.one-line-title(30vh);
}

.site-sub-title{
  color: #dcffff;
  @include vars.one-line-title(15vh);
}


</style>
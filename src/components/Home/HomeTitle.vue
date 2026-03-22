
<template>
  <div class="site-title-box">
    <div class="site-main-title">
      我是主标题
    </div>
    <div class="site-sub-title">
      <em>
        我是副标题
      </em>
    </div>

  </div>
</template>

<script setup lang="ts">

</script>


<style lang="scss" scoped>

@use "@/style/globalVar" as vars;


.site-title-box{
  @include vars.page-title-box(50vh,90%);
  margin-top: 15vh;
  box-sizing: border-box;
  border: #08060d solid 1px;
}

.site-main-title{
  @include vars.one-line-title(30vh);
}

.site-sub-title{
  @include vars.one-line-title(15vh);
}


</style>
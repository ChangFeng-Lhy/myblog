<template>
    <div class="post-title-box">
        这是测试的标题
    </div>
</template>

<script lang="ts">

</script>

<style lang="scss" scoped>
@use "@/style/basis" as *;

.post-title-box{
  @include one-line-title(60px);
  width: 80%;
  margin-top: 20px;
  box-sizing: border-box;
}

</style>
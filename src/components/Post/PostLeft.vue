<template>
    <div class="post-body-left"> 测试卡片 </div>
</template>

<script setup lang="ts">

</script>

<style lang="scss" scoped>

@use '@/style/basis' as *;

.post-body-left{
    width: 240px;
    flex-shrink: 0;
    height: auto;
    min-height: 200px;
    align-self: flex-start;
    border-radius: 10px;
    @extend %glass-background;
}
</style>

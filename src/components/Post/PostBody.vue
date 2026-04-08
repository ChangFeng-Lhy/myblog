<template>
<div class="post-body">
    <PostLeft></PostLeft> 
    <PostRight></PostRight>
</div>

</template>

<script setup lang="ts">
import PostLeft from './PostLeft.vue';
import PostRight from './PostRight.vue';

</script>

<style scoped>

.post-body{
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: flex-start;
    gap: 25px;
    margin: 0 auto;
    margin-top: 80px;
    padding: 30px 0;
    width: 80%;
    max-width: 1400px;
}

</style>

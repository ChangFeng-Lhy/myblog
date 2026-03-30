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
    margin: 0 auto;
    margin-top: 80px;
    width: 70%;
}

</style>

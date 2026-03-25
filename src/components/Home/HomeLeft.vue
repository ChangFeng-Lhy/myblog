
<template>
  <div class="home-left">
    <PostCard
        head="测试卡片1"
        category="前端"
        :labels="data"
        link="/"
        content="测试内容测试内容测试内容"
    ></PostCard>
    <PostCard
        head="测试卡片2"
        category="前端"
        :labels="data"
        link="/"
        content="测试内容测试内容测试内容"
    ></PostCard>
    <PostCard
        head="测试卡片3"
        category="前端"
        :labels="data"
        link="/"
        content="测试内容测试内容测试内容"
    ></PostCard>
  </div>
</template>

<script setup lang="ts">

import PostCard from "@/components/PostCard.vue";

const data = ["测试1","测试2"]

</script>

<style scoped>
.home-left{
  display: flex;
  justify-content: flex-start;
  flex-direction: column;
  width: 70%;
  height: 900px;
  background: #6a7bf1;
}


</style>

<template>
  <div class="home-left">
    <PostCard
        :head="markedVueGuide.title"
        category="前端"
        :labels="markedVueGuide.labels"
        link="/Post"
        :content="markedVueGuide.content"
        :item="markedVueGuide"
    ></PostCard>
    <PostCard
        :head="htmlTimerGuide.title"
        category="前端"
        :labels="htmlTimerGuide.labels"
        link="/Post"
        :content="htmlTimerGuide.content"
        :item="htmlTimerGuide"
    ></PostCard>
    <PostCard
        :head="vuePiniaGuide.title"
        category="前端"
        :labels="vuePiniaGuide.labels"
        link="/Post"
        :content="vuePiniaGuide.content"
        :item="vuePiniaGuide"
    ></PostCard>
  </div>
</template>

<script setup lang="ts">

import PostCard from "@/components/Post/PostCard.vue";
import { markedVueGuide,htmlTimerGuide,vuePiniaGuide } from '@/logic/readDocs';


</script>

<style scoped>
.home-left{
  display: flex;
  justify-content: flex-start;
  flex-direction: column;
  width: 70%;
}


</style>
<script setup lang="ts">

import PostBody from "@/components/Post/PostBody.vue";
import PostTitle from "@/components/Post/PostTitle.vue";
import Heard from "@/components/Heard.vue";
</script>

<template>
  <div style="overflow-y: auto;">
    <Heard/>
    <div class="post-container">
      <PostTitle/>
      <PostBody/>
    </div>
  </div>
</template>

<style scoped>
.post-container {
  display: flex;
  flex-direction: column;
}

</style>
<template>
  <div class="post-body-right">
    <div class="markdown-body" ref="contentRef" v-html="renderedHtml"></div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, nextTick, } from 'vue';
import { marked } from 'marked';
import { replaceElement } from '@/logic/replaceElement';
import { markedVueGuide } from '@/logic/readDocs';

const value = markedVueGuide
console.log(value.content)
const contentRef = ref<HTMLElement | null>(null)
const renderedHtml = computed(() => {
  return marked.parse(value.content)
})

onMounted(() => {
  nextTick(() => {
    replaceElement(contentRef)
  })
})

</script>

<style scoped>

.post-body-right{
  width: 70%;
  min-height: 50vh;
  padding-left: 10px;
  background: rgb(249, 248, 248);
}

.markdown-body{
  width: 100%;
  text-align: start;
  border-radius: 4px;
}
</style>
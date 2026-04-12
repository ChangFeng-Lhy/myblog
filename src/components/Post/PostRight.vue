<template>
  <div class="post-body-right">
    <div class="markdown-body" ref="contentRef" v-html="renderedHtml"></div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, nextTick, } from 'vue';
import { marked } from 'marked';
import { replaceElement } from '@/logic/replaceElement';
// import { markedVueGuide } from '@/logic/readDocs';
import { useRunStore } from '@/utils/data/runSore';

const runSort = useRunStore()

let value = ''

if (runSort.curPost !== null){
  value = runSort.curPost.content
}

const contentRef = ref<HTMLElement | null>(null)
const renderedHtml = computed(() => {
  return marked.parse(value)
})

onMounted(() => {
  nextTick(() => {
    replaceElement(contentRef)
  })
})

</script>

<style lang="scss" scoped>

@use '@/style/basis' as *;

.post-body-right{
  flex: 1;
  min-width: 0;
  padding: 20px 60px;
  border-radius: 10px;
  @extend %glass-background;
}

.markdown-body{
  text-align: start;
  border-radius: 4px;
}
</style>
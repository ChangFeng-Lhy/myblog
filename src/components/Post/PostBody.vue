<template>
  <div class="post-body">
    <div class="markdown-body" v-html="innerHtml" ref="postBodyRef"></div>
  </div>
</template>

<script lang="ts" setup>
import { copyCode } from '@/logic/MDRenderer';
import { useRenderedStore } from '@/utils/data/renderedStore';
import { marked, use } from 'marked'
import { ref, computed, onMounted } from 'vue';


const value = ref('```javascript\n console.log("Hello World");\nimport { ref, computed } from;\n```')

const innerHtml = computed(() => marked.parse(value.value || ''))

const postBodyRef = ref<HTMLElement | null>(null)
const rendStore = useRenderedStore()
// document.getElementById('post-body-root')?.addEventListener('click', (e) => {
//   const target = e.target as HTMLElement
//   console.log(target)

// })

onMounted(() => {
  if (postBodyRef.value) {
    postBodyRef.value.addEventListener('click', async (e) => {
      const target = e.target as HTMLElement
      // console.log('点击了:', target)
      
      if (target.tagName === 'BUTTON' && target.id.startsWith('code-block-')) {
        copyCode(target)
      }
    })
  }
})

</script>

<style scoped>
.markdown-body{
  border-radius: 4px;
}
</style>
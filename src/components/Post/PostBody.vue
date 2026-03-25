<template>
  <div class="post-body">
    <textarea v-model="value" @input="handleChange" style="width: 500px;height: 500px;"></textarea>
    <div class="markdown-body" v-html="innerHtml"></div>
  </div>
</template>


<script lang="ts" setup>
import { marked, Renderer } from 'marked'
import { ref, computed } from 'vue';
import hljs from 'highlight.js'
import "highlight.js/scss/dark.scss"

const value = ref('')

const renderer = new Renderer();

// 重写 code 渲染方法
renderer.code = ({ text, lang }: { text: string; lang?: string }) => {
  const language = lang && hljs.getLanguage(lang) ? lang : 'plaintext'
  const highlightedCode = hljs.highlight(text, { language }).value
  return `<pre><code class="hljs language-${language}">${highlightedCode}</code></pre>`
}

marked.use({ renderer });

const innerHtml = computed(() => {
  return marked.parse(value.value || '')
})

const handleChange = () => {
  // 可以在这里添加额外的处理逻辑
}
</script>

<style scoped></style>
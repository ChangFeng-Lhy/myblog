前言：在使用marked 进行自定义开发的时候常常会遇到自定义代码块或是其他渲染器的场景，一般来说可以直接使用 rendered 返回对应的html字符+innerhtml 进行渲染。但是这样对于项目的维护来说并不是一个很优雅的做法。
以下以代码高亮为例子 进行简单的介绍 如何使用组件以提高项目的可维护性
# Marked.js的原理
渲染步骤：
1. 用户向Mark提供一个需要翻译的带有对应标记的字符串
2. 对文本进行分词 生成树结构
3. 生成对应的带有信息的标记对象
4. 遍历树中的每个标记并对标记内容执行任何最终调整
5. 遍历每一个标记树把每一个标记输入到对应的renderer里面
6. 接收一个标记操作对应内容 生成最终的html
由此可以得知 可以在最后一个步骤 也就是renderer的时候修改对应的规则

# 简单直接添加：
如下所示 是使用renderer进行对应渲染器的重写的方法。
这里使用了pinia 但是不影响 实际使用的过程中可以换成一个简单的数组 只要能进行定位就行
```ts
const renderer = new Renderer()

renderer.code = ({ text, lang }: { text: string; lang?: string }) => {

    const randStore = useRenderedStore() // pinia的组件

    const language: string = lang && hljs.getLanguage(lang) ? lang : 'plaintext'

    const highlightedCode = hljs.highlight(text, { language }).value

    randStore.addCode(text)
	// 重写的样式
    return `<div class="code-block">
    <div class="code-block-header">
    <span class="code-block-language">${language}</span>
    <button id="code-block-${randStore.getCodeIndex}">测试</button>
    </div>
        <pre style="margin: 0px;"><code class="hljs language-${language}">${highlightedCode}</code></pre>
    </div>`

}

marked.use({ renderer })
```

添加对应的点击事件 这里使用的是事件冒泡的方式减少事件的注册开销

```vue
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

onMounted(() => {

  if (postBodyRef.value) {

    postBodyRef.value.addEventListener('click', async (e) => {

      const target = e.target as HTMLElement
      // console.log('点击了:', target)
      if (target.tagName === 'BUTTON' && target.id.startsWith('code-block-')) {
        copyCode(target) // 具体代码复制实现逻辑
      }
    })
  }

})
// 结束移除事件
onUnmounted(() => { postBodyRef.value?.removeEventListener('click', handleClick); });

</script>
```

# 使用组件的方式
使用组件的方式主要分为两个部分
1. 标记
2. 替换
## 标记
和上面的方法一样 都是通过修改`renderer`来实现目的 但是我们不会在renderer里面添加过多的html代码 只要保证有对应的标记即可如下：
```ts
const renderer = new Renderer()
renderer.code = ({ text, lang }: { text: string; lang?: string }) => {
    const randStore = useRenderedStore()
    const index = randStore.addCode({ code: text, language: lang || "plaintext" })
    return `<div class="code-block-placeholder" data-code-index="${index}"></div>`
}

marked.use({ renderer })
```
只使用一段很简单的标签增加特定的类或者ID进行标记
在元素中也要增加对应的标记 用以定位父容器如下所示 在标签中使用ref进行标记
```vue
<template>
  <div class="post-body">
    <div class="markdown-body" ref="contentRef" v-html="renderedHtml"></div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, nextTick } from 'vue';
import { marked } from 'marked';
import { replaceElement } from '@/logic/replaceElement';

const value1 = '```javascript\n console.log("Hello World");\nimport { ref, computed } from;\n```'
const contentRef = ref<HTMLElement | null>(null)
const renderedHtml = computed(() => {
  return marked.parse(value1)
})

onMounted(() => {
  nextTick(() => {
    replaceElement(contentRef)
  })
})

</script>

<style scoped>
.markdown-body{
  border-radius: 4px;
}
</style>
```
## 替换

如下所示 通过对应的元素找到其下所有的带有特定标记的元素 再替换为：vnode即可
```ts
export const replaceElement = (contentRef:Ref<HTMLElement | null>) => {
    const codeBlocks = contentRef.value?.querySelectorAll('.code-block-placeholder')
    replaceCodeBlocks(codeBlocks)
}


const replaceCodeBlocks = (codeBlocks:NodeListOf<Element> | null | undefined) => {
    if (!codeBlocks) return
    const renderedStore = useRenderedStore()
    codeBlocks?.forEach((placeholder:Element) => {
        // 类型收窄
        if (placeholder instanceof HTMLElement) {
            const index = placeholder.dataset.index
            // 确保 index 存在
            if (!index) return
            
            const block = renderedStore.codeList[Number(index)]
            if (block) {
                const vnode = h(CodeBlock, {
                    code: block.code,
                    language: block.language
                })
                render(vnode, placeholder)
            }
        }
    })
}
```

到此就可以使用自定义的组件替换掉对应的块元素了 也可以使用到vue框架带来的遍历避免修改dom树 
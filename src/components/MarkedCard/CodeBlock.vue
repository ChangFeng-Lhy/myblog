<template>
    <div class="code-block">
        <div class="code-block-header">
            <span class="code-block-language">{{ language }}</span>
            <button @click="copyCode(props.code)">测试</button>
        </div>
        <div class="code-block-content">
            <div class="line-numbers">
                <div v-for="line in lineCount" :key="line" class="line-number">{{ line }}</div>
            </div>
            <pre style="margin: 0px;"><code :class="{ hljs: true, [`language-${language}`]: true }" v-html="highlightedCode"></code></pre>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { copyCode } from '@/logic/MDRenderer';
import hljs from 'highlight.js';
import "highlight.js/styles/dark.css"
import { computed } from 'vue';
// import javascript from 'highlight.js/lib/languages/javascript';
import xml from 'highlight.js/lib/languages/xml';

hljs.registerLanguage('vue', xml);
const props = defineProps<{
    code: string,
    language: string
}>()

const language: string = props.language && hljs.getLanguage(props.language) ? props.language : 'plaintext'
const highlightedCode = hljs.highlight(props.code, { language }).value
const lineCount = computed(():number => {
    return props.code.split('\n').length
})
</script>

<style lang="scss" scoped>
.code-block {
    margin: 0 auto;
    width: 100%;
    background-color: #494848;
}

.code-block-content {
    display: flex;
    overflow-x: auto;
    pre {
        margin: 0;
        padding: 0;
        flex: 1;
        min-width: 0; 
        code {
            display: block;
            margin: 0;
            padding: 5px;
            font-size: 14px;
            text-align: start;
            font-family: 'Consolas', 'Monaco', monospace;
            line-height: 1.5;
        }
    }

    .line-numbers {
        width: 20px;
        padding-right: 5px;
        text-align: right;
        color: #999;
        font-size: 14px;
        margin-top: 0;
        user-select: none;
        flex-shrink: 0;

        .line-number {
            height: 21px;
        }
    }
}

.code-block-header {
    display: grid;
    height: 30px;
    grid-template-columns: 30% 70%;
    padding: 0 15px;

    .code-block-language{
        align-self: center; // 仅当前元素垂直居中
        margin-left: 10px;
        margin-right: auto;
    }

    button {
        justify-self: end;
        border: none;
        margin-right: 20px;
        width: 15%;
        background: transparent;
        cursor: pointer;
        color: #666;
        
        &:hover {
            color: #333;
        }
    }

}
</style>
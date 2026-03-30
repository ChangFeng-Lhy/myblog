
import '@/style/mdbasis.scss'
import { useRenderedStore } from '@/utils/data/renderedStore';
import hljs from 'highlight.js';
import "highlight.js/styles/lightfair.css"
import { marked, Renderer } from 'marked'

// 复制代码处理
async function copyCode(target:any) {
    const randStore = useRenderedStore()
    target.innerText = "已复制"
    const index = parseInt(target.id.split('-')[2])
    const codeText = randStore.getCode(index) || ''
    await navigator.clipboard.writeText(codeText)
    setTimeout(() => {
        target.innerText = "复制"
    }, 3000)
}


const renderer = new Renderer()
renderer.code = ({ text, lang }: { text: string; lang?: string }) => {
    const randStore = useRenderedStore()
    const language: string = lang && hljs.getLanguage(lang) ? lang : 'plaintext'
    const highlightedCode = hljs.highlight(text, { language }).value
    randStore.addCode(text)
    return `<div class="code-block">
    <div class="code-block-header">
    <span class="code-block-language">${language}</span>
    <button id="code-block-${randStore.getCodeIndex}">测试</button>
    </div>
        <pre style="margin: 0px;"><code class="hljs language-${language}">${highlightedCode}</code></pre>
    </div>`
}

marked.use({ renderer })
export{
    copyCode,
}

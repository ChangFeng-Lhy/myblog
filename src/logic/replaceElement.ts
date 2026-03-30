
import CodeBlock from "@/components/MarkedCard/CodeBlock.vue"
import { useRenderedStore } from "@/utils/data/renderedStore"
import { h, render, type Ref } from "vue"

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
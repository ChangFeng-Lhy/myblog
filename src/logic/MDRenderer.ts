
import { useRenderedStore } from '@/utils/data/renderedStore';

import {marked, Renderer } from 'marked'

/**
 * Copy text content
 * @param text The content to copy
 * @returns {Promise<boolean>}
 */
const copyCode = async (text: string): Promise<boolean> => {
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);

            return true;
        } else {
            const textArea = document.createElement('textarea');
            textArea.value = text;

            textArea.style.position = 'fixed';
            textArea.style.top = '-9999px';
            textArea.style.left = '-9999px';

            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();

            try {
                const successful = document.execCommand('copy');
                if (successful) {
                    return true;
                } else {
                    throw new Error('复制失败');
                }
            } catch (err) {
                console.log('复制失败', err);

                return false;
            } finally {
                document.body.removeChild(textArea);
            }
        }
    } catch (e) {
        console.log('复制失败', e);
        return false;
    }
};

const renderer = new Renderer()
renderer.code = ({ text, lang }: { text: string; lang?: string }) => {
    const randStore = useRenderedStore()
    const index = randStore.addCode({ code: text, language: lang || "plaintext" })
    return `<div class="code-block-placeholder" data-index="${index}"></div>`
}

marked.use({ renderer })
export {
    copyCode,
}

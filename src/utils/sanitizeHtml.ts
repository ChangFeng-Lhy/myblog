import DOMPurify from 'dompurify';
import { marked } from 'marked';
import type { Config as DOMPurifyConfig } from 'dompurify';

export interface SanitizeOptions {
  allowCodeBlocks?: boolean;
  allowImages?: boolean;
  allowLinks?: boolean;
}

export const parseAndSanitize = (
  markdown: string,
  options: SanitizeOptions = {}
): string => {
  const {
    allowImages = true,
    allowLinks = true
  } = options

  // 解析 Markdown
  const html = marked.parse(markdown) as string

  // 基础允许标签
  const baseTags = [
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'p', 'br', 'hr',
    'ul', 'ol', 'li',
    'blockquote', 'pre', 'code',
    'table', 'thead', 'tbody', 'tr', 'th', 'td',
    'strong', 'em', 'del', 'ins',
    'span', 'div'
  ]

  // 基础允许属性
  const baseAttrs = ['class', 'id', 'title']

  // 条件性合并配置
  if (allowLinks) {
    baseTags.push('a')
    baseAttrs.push('href', 'target', 'rel')
  }

  if (allowImages) {
    baseTags.push('img')
    baseAttrs.push('src', 'alt')
  }

  // 配置 DOMPurify
  const config: DOMPurifyConfig = {
    ALLOWED_TAGS: baseTags,
    ALLOWED_ATTR: baseAttrs
  }

  // 清理并返回
  return DOMPurify.sanitize(html, config)
}
import post1 from "../docs/Marked.js使用vue组件进行自定义Markdown样式详解.md?raw"
import post2 from "../docs/单计时器的简单抽奖.md?raw"
import post3 from "../docs/Vue Pinia 快速上手教程.md?raw"

export interface Post {
  title: string
  content: string
  labels: string[]
}

const markedVueGuide:Post={
    title:"Marked.js使用vue组件进行自定义Markdown样式详解",
    content:post1,
    labels:["js","vue","Markdown"],
}

const htmlTimerGuide:Post={
    title:"单计时器的简单抽奖",
    content:post2,
    labels:["html","css"],
}

const vuePiniaGuide:Post={
    title:"Vue Pinia 快速上手教程",
    content:post3,
    labels:["js","vue","Pinia"],
}

export {
    markedVueGuide,
    htmlTimerGuide,
    vuePiniaGuide
}

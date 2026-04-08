## 概述

Pinia 是一个 Vue 的全局状态管理存储库，可以帮助你简单高效地管理全局状态，比如当前主题、用户信息等。

## 优势

1. **上手难度极低**​ - API 设计简洁直观
    
2. **API 简洁**​ - 常用函数只有 `state`, `getter`, `action`
    
3. **兼容性好**​ - 同时支持 Vue 2 和 Vue 3
    
4. **类比性强**​ - 在 Pinia 中：
    
    - `state`相当于组件中的 `data`
        
    - `getter`相当于组件中的 `computed`
        
    - `action`相当于组件中的 `method`

## 安装

```
# 使用 yarn
yarn add pinia

# 或者使用 npm
npm install pinia
```

## 在项目中使用

安装完成后，通过 `createPinia()`函数将其引入到项目中：

```js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.mount('#app')
```

如果同时在使用 Vue Router，可以使用更优雅的方式：

```js
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/router'
import { createPinia } from 'pinia'

const pinia = createPinia()

createApp(App).use(router).use(pinia).mount('#app')
```

> **注意**：在 Vue 2 中，由于 Pinia 使用的是 Vuex 的现有接口，故不能和 Vuex 一起使用。

## 创建 Store

Pinia 提供了两种不同的 Store 创建方式：

### Option Store

这种方式可以类比 Vue 的选项式 API，二者非常相似：

- `state`对应 `data`
    
- `getters`对应 `computed`
    
- `actions`对应 `methods`
    

**示例**：

```js
export const useThemeStore = defineStore('theme', {
    state: () => ({ isDarkMode: false }),
    getters: {
        getTheme: (state) => {
            return `当前主题：${state.isDarkMode ? "Dark" : "Light"}`
        },
    },
    actions: {
        changeTheme() {
            this.isDarkMode = !this.isDarkMode
        }
    },
})
```

### Setup Store

这种方式更像是 Composition API 的语法，但不如 Option Store 直观。

> **注意**：必须返回所有的 state 数据，这样才能在外部使用它。对于变量，想让它变成响应式的话必须要加 `ref`。

**示例**：

```js
export const useThemeStore = defineStore('theme', () => {
    const isDarkMode = ref(false)
    function changeTheme() {
        isDarkMode.value = !isDarkMode.value
    }

    return { isDarkMode, changeTheme }
})
```

## 使用 Store

### 直接使用

在 script 的位置引用定义好的 store：

```ts
<script setup lang="ts">
import { useThemeStore } from "@/utils/data/themeStore.ts";

// 在组件内部的任何地方均可以访问变量 `store`
const themeStore = useThemeStore()
</script>
```

你可以定义任意多个 store，但请尽量将它们分文件来写，这样可以让 Pinia 的收益最大化（方便代码的维护和管理，对于一个长期维护的项目来说非常重要，也更加有利于 TypeScript 判断类型）。

### 解构使用

state 实际是一个使用 `reactive`包裹的对象，所以不能直接对其引用对象进行解构：

```js
<!-- 错误方法 -->
<script setup lang="ts">
import { useThemeStore } from "@/utils/data/themeStore.ts";
const themeStore = useThemeStore()
// isDarkMode 会失去原本的响应特性
const { isDarkMode } = themeStore
</script>
```

想要正确地解构并且保留原来的响应式特性，可以使用 `storeToRefs()`函数，它将为每一个响应式属性创建引用。

> **注意**：虽然 `storeToRefs()`会跳过 action，但是你依然可以通过其他方式解构它。

```js
<!-- 正确方法 -->
<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useThemeStore } from "@/utils/data/themeStore.ts";

const themeStore = useThemeStore()
// storeToRefs 会跳过 action 属性
const { isDarkMode } = storeToRefs(themeStore)

// 可以通过引用实例解构出 actions 中的函数
const { changeTheme } = themeStore
</script>
```

## State

state 可以说是 store 的核心功能，用于存放公共的数据。

### TypeScript 支持

Pinia 对 TypeScript 的支持非常好，可以很容易地增加类型定义：

```ts
const useStore = defineStore('user', {
  state: () => {
    return {
      // 初始化空列表
      themeList: [] as ThemeInfo[],
      // 对于未加载的数据
      theme: null as ThemeInfo | null,
    }
  },
})

interface ThemeInfo {
  name: string
  id: string
}
```

### 读取 State

读取可以直接使用引用名访问：

```ts
<script setup lang="ts">
import { useThemeStore } from "@/utils/data/themeStore.ts";

const themeStore = useThemeStore()
console.log(themeStore.isDarkMode)
</script>
```

### 修改 State

#### 方式一：直接修改

直接使用变量名访问并赋值即可，依旧会保留原本的响应特性：

```js
<script setup lang="ts">
import { useThemeStore } from "@/utils/data/themeStore.ts";

const themeStore = useThemeStore()
themeStore.isDarkMode = true
</script>
```

#### 方式二：$patch

**一般方式**​ - 允许同时修改多个属性，在对应用进行切换的时候很有用，比如切换主题：

```js
useStore.$patch({
  age: 18,
  name: '小明',
})
```

**箭头函数方式**：

```ts
useStore.$patch((state) => {
  state.items.push({ name: '小红', age: 22 })
  state.gender = '男' 
})
```

#### 方式三：通过 Action

在 action 中修改（详见下文 Action 部分）。

## Getters

getter 主要用于在不修改原数据的情况下，获得处理后的 state 中的数据，效果完全等同于 `computed`。

**特性**：

1. getter 有可选参数 `state`，可以用于访问存放在 state 中的对象
    
2. 可以使用 `this`访问整个 store
    
3. 使用 `this`要使用普通函数定义方式
    

**示例**：

```
const useThemeStore = defineStore('theme', {
    state: () => ({ isDarkMode: false }),
    getters: {
        getTheme: (state) => {
            return `当前主题：${state.isDarkMode ? "Dark" : "Light"}`
        },
        getTheme2() {
            return `当前主题：${this.isDarkMode ? "Dark" : "Light"}`
        }
    },
    actions: {
        changeTheme() {
            this.isDarkMode = !this.isDarkMode
        }
    },
})
```

### Getter 的调用

getter 的调用非常简单，方式和 state 一样，直接使用即可：

```ts
import { useThemeStore } from "@/utils/data/themeStore.ts";

const themeStore = useThemeStore()
console.log(themeStore.getTheme)
console.log(themeStore.getTheme2)
```

## Actions

actions 是业务逻辑的核心，可以在里面定义需要实现的逻辑，功能类似于 `methods`。

**示例**：

```ts
export const useThemeStore = defineStore('theme', {
    state: () => ({ isDarkMode: false }),
    getters: {
        getTheme: (state) => {
            return `当前主题：${state.isDarkMode ? "Dark" : "Light"}`
        },
        getTheme2() {
            return `当前主题：${this.isDarkMode ? "Dark" : "Light"}`
        }
    },
    actions: {
        changeTheme() {
            this.isDarkMode = !this.isDarkMode
        },
        async changeTheme2() {
            return new Promise((resolve) => {
                setTimeout(() => {
                    this.isDarkMode = !this.isDarkMode
                    resolve('异步修改完成')
                }, 3000)
            })
        }
    },
})
```

---

本文所有方法和技术均来自 [Pinia 官方文档](https://pinia.vuejs.org/zh/introduction.html)。
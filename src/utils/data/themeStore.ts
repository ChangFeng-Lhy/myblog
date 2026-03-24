// import { ref } from "vue";
import { defineStore } from "pinia"

export const useThemeStore = defineStore('theme', {
    state: () => ({ isDarkMode:false}),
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

// export const useThemeStore = defineStore('theme', () => {
//     const isDarkMode = ref(false)
//     function changeTheme() {
//         isDarkMode.value = !isDarkMode.value
//     }
//
//     return { isDarkMode, changeTheme}
// })
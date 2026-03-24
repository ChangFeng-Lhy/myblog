
<template>
  <div class="main" :class="{dark:themeStore.isDarkMode}">
    <router-view>
    </router-view>
  </div>
</template>
<script setup lang="ts">
import '@/style/app.scss'
import { ref } from "vue";
import {useThemeStore} from "@/utils/data/themeStore.ts";

const themeStore = useThemeStore()


</script>
<style lang="scss" scoped>


</style>

<template>
<div class="app-header">
  <router-link to="/" class="header-basis header-home">
    <font-awesome-icon icon="fa-regular fa-house" class="home-icon">
    </font-awesome-icon>
  </router-link>
  <div class="header-other">
    <router-link to="/" class="other-item">文章</router-link>
    <router-link to="/tools" class="other-item">应用</router-link>
    <router-link to="/friendLink" class="other-item">友链</router-link>
    <router-link to="/about" class="other-item">关于</router-link>
  </div>
  <div class="header-basis header-switch">
    <el-button size="large" @click="changeTheme">
      按钮
    </el-button>
  </div>
</div>
</template>

<script setup lang="ts">


import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import { library } from '@fortawesome/fontawesome-svg-core'

import { far } from '@fortawesome/free-regular-svg-icons'

library.add(far)
import {useThemeStore} from "@/utils/data/themeStore.ts";

const themeStore = useThemeStore()

const changeTheme=()=>{
  themeStore.changeTheme()
}


</script>

<style lang="scss" scoped>
@use '@/style/basis' as *;

a{
  text-decoration: none;
  color: inherit;
}

.app-header{
  display: grid;
  grid-template-columns: 30% 40% 30%;
  align-items: center;
  width: 100%;
  height: 50px;
  color: var(--font-color);
  background: transparent;

  .header-home{
    display: flex;
    justify-content: center;
    margin: auto;
    width: 30%;

    .home-icon{
      margin: auto;
      height: 90%;
    }
  }

  .header-other{
    display: flex;
    height: 100%;

    .other-item{
      display: flex;
      align-items: center;
      justify-content: center;
      width: 25%;
      height: 100%;
      margin: auto;
    }

    .other-item:hover{
      background: #6a7bf1;
    }

  }
}

.header-basis{
  height: 100%;
}

.header-basis:hover{
  background: #6a7bf1;
}

.header-switch{
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}

</style>
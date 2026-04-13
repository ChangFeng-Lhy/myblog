<template>
<div class="app-header">
  <el-row class="header-row" :gutter="0">
    <el-col :span="15" class="header-brand">
      <router-link to="/">
        <span class="brand-text"><em>ChangF</em></span>
      </router-link>
    </el-col>
    <el-col :span="9" class="header-right">
      <div class="header-nav">
        <router-link to="/" class="nav-item">首页</router-link>
        <router-link to="/" class="nav-item"><PostSelect/></router-link>
        <router-link to="/tools" class="nav-item">应用</router-link>
        <router-link to="/friendLink" class="nav-item">友链</router-link>
        <router-link to="/about" class="nav-item">关于</router-link>
      </div>
      <div class="header-switch">
        <el-button size="large" @click="changeTheme">
          按钮
        </el-button>
      </div>
    </el-col>
  </el-row>
</div>
</template>

<script setup lang="ts">
import {useThemeStore} from "@/utils/data/themeStore.ts";
import PostSelect from "./Post/PostSelect.vue";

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
  width: 100%;
  height: 50px;
  color: var(--font-color);
  background: transparent;

  .header-row{
    height: 100%;
  }

  .header-brand{
    display: flex;
    justify-content: start;
    align-items: center;
    height: 100%;
    transition: background-color 0.3s ease;

    .brand-text{
      margin-left: 100px;
      font-size: 20px;
      font-weight: bold;
    }
  }

  .header-right{
    display: flex;
    height: 100%;
  }

  .header-nav{
    display: flex;
    flex: 1;
    height: 100%;

    .nav-item{
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      transition: background-color 0.3s ease;

      &:hover{
        background: #6a7bf1;
      }
    }
  }

  .header-switch{
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 16px;
    height: 100%;
    transition: background-color 0.3s ease;

    &:hover{
      background: #6a7bf1;
    }
  }
}

</style>
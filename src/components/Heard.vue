<template>
<div class="app-header">
  <router-link to="/" class="header-basis header-home">
    <font-awesome-icon icon="fa-regular fa-house" class="home-icon">
    </font-awesome-icon>
  </router-link>
  <div class="header-other">
    <router-link to="/article" class="other-item">文章</router-link>
    <router-link to="/tools" class="other-item">应用</router-link>
    <router-link to="/archive"  class="other-item">归档</router-link>
    <div class="other-item">
      友链
    </div>
    <router-link to="/about" class="other-item">关于</router-link>
  </div>
  <div class="header-basis header-switch">

  </div>
</div>
</template>

<script setup lang="ts">


import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import { library } from '@fortawesome/fontawesome-svg-core'

import { far } from '@fortawesome/free-regular-svg-icons'

library.add(far)


</script>

<style scoped>

a{
  text-decoration: none;
  color: inherit;
}



.app-header{
  display: grid;
  grid-template-columns: 30% 40% 30%;
  align-items: center;
  width: 100%;
  height: 12vh;
  color: black;
  background: transparent;
}

.header-basis{
  height: 100%;
  border: #1f2028 solid 1px;
}

.header-basis:hover{
  background: #6a7bf1;
}

.header-home{
  display: flex;
  justify-content: center;
  margin: auto;
  width: 30%;
}

.header-other{
  display: flex;
  height: 100%;
}

.header-switch{
}

.home-icon{
  margin: auto;
  height: 90%;
  color: white;
}

.other-item{
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20%;
  height: 100%;
  margin: auto;
}
.other-item:hover{
  background: #6a7bf1;

}

</style>
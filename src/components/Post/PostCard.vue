
<template>
  <router-link :to="link" class="article-card-container">
    <div class="article-card-head">{{props.head}}</div>
    <div class="line-border-bottom"></div>
    <div class="card-content-box">
      {{props.content}}
    </div>
    <div class="line-border-top"></div>
    <div class="card-footer-box">
      <div class="label-container">
        <router-link  v-for="(item,index) in labels" class="label-item" :to="computedPath(item)" :key="index">
          {{item}}
        </router-link>
      </div>
      <router-link to="" class="category-container">类别测试</router-link>
    </div>
  </router-link>
</template>

<script setup lang="ts">

import '@/style/basis.scss'

const computedPath=(path:string)=>{
  switch(path){
    case "vue":
      return "/";
    case "react":
      return "/";
    case "dart":
      return "/";
    default:
      return "/about";
  }
}

interface Props{
  head:string;
  category:string;
  link:string;
  labels:string[];
  content:string;
}

const props = defineProps<Props>()

</script>


<style lang="scss" scoped>

a{
  text-decoration: none;
  color: inherit;
}

.article-card-container {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  height: 40vh;
  margin-top: 5vh;
  margin-left: auto;
  padding-top: 10px;
  border-radius: 30px;
  width: 70%;
  margin-right: 10%;
  box-sizing: border-box;
  background-color: #EBEBEB;
  transition:
      margin-top 0.3s ease-out 0.1s,
      height 0.4s ease-in-out 0s,
      margin-right 0.3s ease-out 0.1s,
      margin-left 0.3s ease-out 0.1s,
      font-size 0.3s ease-out 0.1s,
      width 0.4s ease-in-out 0s;
}

.article-card-container:hover {
  margin-top: 4vh;
  height: 43vh;
  margin-right: 8%;
  width: 75%;
}

.article-card-head{
  text-align: center;
  margin-bottom: 2px;
  font-size: 1.2rem;
  height: 15%;
}

.card-content-box{
  flex: 1;
  text-align: start;
  background: #aa3bff;
  width: 80%;
}

.card-footer-box{
  display: grid;
  width: 80%;
  height: 16%;
  align-items: center;
  grid-template-columns: 70% 30%;
}

.category-container{
  height: 80%;
  background: green;
}

.label-container{
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  height: 80%;
  background: #5c9ebd;
  overflow: hidden;
}
.label-item{
  border: #08060d solid 1px;
  margin-left: 5%;
}

</style>
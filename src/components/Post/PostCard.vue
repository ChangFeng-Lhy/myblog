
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
  height: 300px;
  margin-top: 40px;
  margin-left: auto;
  padding-top: 10px;
  border-radius: 30px;
  width: 70%;
  margin-right: 10%;
  box-sizing: border-box;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  background: rgba(235, 255, 255, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1);
}

.article-card-container:hover {
  transform: translateY(-12px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.article-card-head{
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  margin-bottom: 2px;
  font-size: 1.2rem;
  height: 12%;
}

.card-content-box{
  flex: 1;
  text-align: start;
  padding: 10px 0;
  width: 90%;
}

.card-footer-box{
  display: grid;
  width: 90%;
  height: 16%;
  align-items: center;
  grid-template-columns: 70% 30%;
}

.category-container{
  height: 80%;
}

.label-container{
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  height: 80%;
  overflow: hidden;
}
.label-item{
  margin-left: 5%;
}

</style>
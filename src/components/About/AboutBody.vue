
<template>
  <div class="about-container">
    <div v-for="(item,index) in infos" :key="index" class="card-box">
        <p class="card-head">{{item.head}}</p>
        <div class="card-content">
          <p v-for="(itemSub,j) in item.content" :key="j" class="content-line">
            {{itemSub}}
          </p>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">

  const infos = [
    {
      head: "About1",
      content: ["1","2","3"],
    },
    {
      head: "About1",
      content: ["1","2","3"],
    },
  ]

</script>

<style scoped>
.about-container{
  min-height: 100vh;
  height: auto;
  width: 80%;
  margin: auto;
  text-align: start;
  background-color: white;
}

.card-box{
  margin-top: 5vh;
  margin-left: auto;
  margin-right: auto;
  width: 70%;
  border: #aa3bff 1px solid;
}

</style>
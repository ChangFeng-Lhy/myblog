
<template>
  <div class="about-container">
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

<style lang="scss" scoped>

@use '@/style/basis' as *;

.about-container{
  min-height: 100vh;
  height: auto;
  width: 80%;
  margin: auto;
  text-align: start;
  @extend %glass-background;
}

.el-row {
  width: 80%;
  margin: auto;
  margin-bottom: 20px;
}
.el-row:last-child {
  margin-bottom: 0;
}
.el-col {
  border-radius: 4px;
}

.grid-content {
  border-radius: 4px;
  background: black;
  min-height: 36px;
}

</style>
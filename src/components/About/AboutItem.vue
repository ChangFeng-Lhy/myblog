<template>
    <div class="about-item-box">
      <div class="item">github</div>
      <div class="item">mail</div>
      <div class="item">wechat</div>
      <div class="item">赞助</div>
    </div>
</template>

<script lang="ts" setup>

</script>

<style lang="scss" scoped>
@use "./style.scss" as *;

jia
.about-item-box{
    display: flex;
    flex-direction: row;
    width: 100%;
    height: 100px;

    gap: 20px;
    background: rgb(212, 193, 193);
}

.item{
    
    width: 50px;
    height: 45px;
    border-radius: 8px;
    border: 1px solid red;
    background-color: $basis-bg-color;
    &:hover{
        width: auto;
    }
}


</style>
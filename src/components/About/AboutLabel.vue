<template>
    <div class="about-labels">
        <div class="label-item">Linux</div>
        <div class="label-item">前端</div>
        <div class="label-item">Vue</div>
        <div class="label-item">TypeScript</div>
        <div class="label-item">编程</div>
        <div class="label-item">技术</div>
    </div>
</template>

<script lang="ts" setup>
</script>

<style lang="scss" scoped>
@use "./style.scss" as *;


.about-labels {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    padding: 16px;
    width: 100%;
    box-sizing: border-box;
    min-height: 100px;
    background-color: $basis-bg-color;
    border-radius: 12px;

    .label-item {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 8px 16px;
        background-color: rgb(27 42 57 / 20%);;
        color: white;
        border-radius: 8px;
        font-size: 14px;
        white-space: nowrap;
        transition: background-color 0.3s ease;
        
        &:hover {
            background-color: rgba(255, 255, 255, 0.25);
        }
    }
}
</style>
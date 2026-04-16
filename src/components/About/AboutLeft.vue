<template>
    <div class="about-left-container">
        <div class="avatar-wrapper">
            <el-avatar
                :size="180"
                :src="avatarUrl"
            />
        </div>
        <div class="labels-wrapper">
            <AboutLabel />
        </div>
    </div>
</template>

<script lang="ts" setup>
import AboutLabel from './AboutLabel.vue';
import avatarUrl from '../../assets/avatar.jpeg';


</script>

<style lang="scss" scoped>
.about-left-container {
    width: 100%;
    padding: 10px;
    box-sizing: border-box;

    .avatar-wrapper {
        display: flex;
        justify-content: center;
        margin-top: 30px;
        margin-bottom: 20px;
    }
    
    .labels-wrapper {
        width: 100%;
    }
}
</style>
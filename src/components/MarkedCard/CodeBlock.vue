<template>
    <pre class="code-block">
        <!-- 头部 -->
        <p class="opt-box">
            <span class="code-language">{{props.language}}</span>
            <button>
                复制
            </button>
        </p>
        <code>{{ props.code }}</code>
    </pre>
</template>

<script lang="ts" setup>

interface Props{
    language: string;
    code: string;
}

const props = defineProps<Props>()

</script>

<style scoped>

.code-block{
    display: flex;
    flex-direction: column;
}

.opt-box{
    display: grid;
    grid-template-columns: 50% 50%;

}


</style>
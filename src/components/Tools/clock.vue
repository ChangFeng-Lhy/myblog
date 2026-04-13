<template>
    <div class="clock-container">
        <el-row>
            <el-col :span="8">
                <canvas ref="hoursCanvas" class="flip-canvas"></canvas>
            </el-col>
            <el-col :span="8">
                <canvas ref="minutesCanvas" class="flip-canvas"></canvas>
            </el-col>
            <el-col :span="8">
                <canvas ref="secondsCanvas" class="flip-canvas"></canvas>
            </el-col>
        </el-row>
    </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue';

const hoursCanvas = ref<HTMLCanvasElement | null>(null);
const minutesCanvas = ref<HTMLCanvasElement | null>(null);
const secondsCanvas = ref<HTMLCanvasElement | null>(null);

let animationId: number | null = null;

// 时钟状态
interface ClockState {
    currentValue: string;
    previousValue: string;
    isFlipping: boolean;
    flipProgress: number; // 0-1
    flipSpeed: number;
}

const hoursState: ClockState = {
    currentValue: '00',
    previousValue: '00',
    isFlipping: false,
    flipProgress: 0,
    flipSpeed: 0.05
};

const minutesState: ClockState = {
    currentValue: '00',
    previousValue: '00',
    isFlipping: false,
    flipProgress: 0,
    flipSpeed: 0.05
};

const secondsState: ClockState = {
    currentValue: '00',
    previousValue: '00',
    isFlipping: false,
    flipProgress: 0,
    flipSpeed: 0.05
};

// 绘制单个翻页卡片
const drawFlipCard = (
    ctx: CanvasRenderingContext2D, 
    width: number, 
    height: number, 
    state: ClockState
) => {
    ctx.clearRect(0, 0, width, height);

    // 绘制背景
    ctx.fillStyle = "#0F0D0D";
    ctx.fillRect(0, 0, width, height);
    
    // 设置字体样式
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `bold ${height * 0.9}px Arial`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    // 绘制当前数值
    ctx.fillText(state.currentValue, width / 2, (height / 2)+ (height*0.05) );

    // 绘制中间分割线
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.lineWidth = height / 40;
    ctx.strokeStyle = "#333";
    ctx.stroke();
};


// 更新时间
const updateTime = () => {
    const now = new Date();
    let h = now.getHours();
    const m = now.getMinutes();
    const s = now.getSeconds();
    
    // 转换为12小时制
    const displayHours = h % 12 || 12;
    const newHours = String(displayHours).padStart(2, '0');
    const newMinutes = String(m).padStart(2, '0');
    const newSeconds = String(s).padStart(2, '0');
    
    // 更新小时
    if (newHours !== hoursState.currentValue && !hoursState.isFlipping) {
        hoursState.previousValue = hoursState.currentValue;
        hoursState.currentValue = newHours;
        hoursState.isFlipping = true;
        hoursState.flipProgress = 0;
    }
    
    // 更新分钟
    if (newMinutes !== minutesState.currentValue && !minutesState.isFlipping) {
        minutesState.previousValue = minutesState.currentValue;
        minutesState.currentValue = newMinutes;
        minutesState.isFlipping = true;
        minutesState.flipProgress = 0;
    }
    
    // 更新秒
    if (newSeconds !== secondsState.currentValue && !secondsState.isFlipping) {
        secondsState.previousValue = secondsState.currentValue;
        secondsState.currentValue = newSeconds;
        secondsState.isFlipping = true;
        secondsState.flipProgress = 0;
    }
};

// 渲染循环
const render = () => {
    const canvases = [
        { ref: hoursCanvas, state: hoursState },
        { ref: minutesCanvas, state: minutesState },
        { ref: secondsCanvas, state: secondsState }
    ];

    canvases.forEach(({ ref, state }) => {
        const canvas = ref.value;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const parent = canvas.parentElement;
        if (!parent) return;
        
        const width = parent.clientWidth;
        const height = parent.clientHeight;
        
        // 设置 canvas 自身的宽高
        canvas.width = width;
        canvas.height = height;

        drawFlipCard(ctx, canvas.width, canvas.height, state);

        if (state.isFlipping) {
            state.flipProgress += state.flipSpeed;
            if (state.flipProgress >= 1) {
                state.flipProgress = 1;
                state.isFlipping = false;
                // 动画结束，确保最终状态正确
                state.previousValue = state.currentValue; 
            }
        }
    })

    animationId = requestAnimationFrame(render);
};

// 每秒更新时间值
let intervalId: number | null = null;

onMounted(() => {
    // 初始化时间
    updateTime();
    
    // 开始渲染循环
    render();
    
    // 每秒检查时间变化
    intervalId = window.setInterval(updateTime, 1000);
});

onUnmounted(() => {
    if (animationId !== null) {
        cancelAnimationFrame(animationId);
    }
    if (intervalId !== null) {
        clearInterval(intervalId);
    }
});
</script>

<style scoped>
.clock-container {
    width: 80%;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
}

.el-col {
    height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid rgb(0, 0, 0);
}

.flip-canvas {
    margin: auto;
    width: 90%;
    height: 90%;
    background-color: #dfc7c7;
}
</style>
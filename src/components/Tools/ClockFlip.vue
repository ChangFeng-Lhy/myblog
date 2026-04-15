<template>
    <div class="clock-container">
            <canvas ref="hoursCanvas" class="flip-canvas"></canvas>
            <canvas ref="minutesCanvas" class="flip-canvas"></canvas>
            <canvas ref="secondsCanvas" class="flip-canvas"></canvas>
    </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue';

const hoursCanvas = ref<HTMLCanvasElement | null>(null);
const minutesCanvas = ref<HTMLCanvasElement | null>(null);
const secondsCanvas = ref<HTMLCanvasElement | null>(null);
const FLIP_DURATION = 500; // 翻转动画持续时间

let animationId: number | null = null;

// 时钟状态
interface ClockState {
    currentValue: string;
    previousValue: string;
    isFlipping: boolean;
    flipProgress: number; // 0-1
    flipStartTime: number; // 翻转开始时间戳
}


const hoursState: ClockState = {
    currentValue: '00',
    previousValue: '00',
    isFlipping: false,
    flipProgress: 0,
    flipStartTime: 0
};

const minutesState: ClockState = {
    currentValue: '00',
    previousValue: '00',
    isFlipping: false,
    flipProgress: 0,
    flipStartTime: 0
};

const secondsState: ClockState = {
    currentValue: '00',
    previousValue: '00',
    isFlipping: false,
    flipProgress: 0,
    flipStartTime: 0
};

const drawFont = (
    ctx: CanvasRenderingContext2D, 
    x: number, 
    y: number, 
    value: string,
    size: number
) => { 
     // 设置字体样式
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `bold ${size* 0.8}px Arial`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const offsetY = size * 0.05;
    // 绘制当前数值
    ctx.fillText(value, x, y+offsetY);
};

// 绘制单个翻页卡片
const drawBaseCard = (
    ctx: CanvasRenderingContext2D, 
    width: number, 
    height: number, 
    state: ClockState
) => {
    ctx.clearRect(0, 0, width, height);

    // 绘制背景
    ctx.fillStyle = "#0F0D0D";
    ctx.fillRect(0, 0, width, height);
    
    // 根据是否正在翻转决定显示内容
    if (state.isFlipping) {
        // 裁剪上半部分
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, width, height / 2);
        ctx.clip();
        drawFont(ctx, width/2, height/2, state.currentValue,width);
        ctx.restore();
        
        // 裁剪下半部分
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, height / 2, width, height / 2);
        ctx.clip();
        drawFont(ctx, width/2, height/2, state.previousValue,width);
        ctx.restore();
    } else {
        // 非动画状态：显示当前值
        drawFont(ctx, width/2, height/2, state.currentValue,width);
    }
};

// 分割线
const drawDivider = (
    ctx: CanvasRenderingContext2D, 
    width: number, 
    height: number
) => {
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.lineWidth = height / 50;
    ctx.strokeStyle = "#FFFFFF";
    ctx.stroke();
};

// 绘制翻页卡片
const drawFlipCard = (
    ctx: CanvasRenderingContext2D, 
    width: number, 
    height: number, 
    state: ClockState
)=>{
    // 保存当前状态
    ctx.save();

    // 计算垂直缩放比例
    const progress = state.isFlipping ? state.flipProgress : 0;
    const scaleY = 1 - progress * 2;

    // 坐标系原点移动
    ctx.translate(width / 2, height / 2);
    
    // 缩放
    ctx.scale(1, scaleY);
    
    // 裁剪上半部分
    ctx.beginPath();
    ctx.rect(-width / 2, -height / 2, width, height / 2);
    ctx.clip();

    // 绘制背景
    ctx.fillStyle = "#0F0D0D";
    ctx.fillRect(-width / 2, -height / 2, width, height / 2);

    // 绘制文字
    if(state.flipProgress < 0.5){
        drawFont(ctx, 0, 0, state.previousValue,width);
    }
    else{
        ctx.save();
        ctx.scale(1, scaleY);
        drawFont(ctx, 0,0, state.currentValue,width);
        ctx.restore();
    }
    

    // 恢复状态
    ctx.restore();
}

// 更新时间
const updateTime = () => {
    const now = new Date();
    let h = now.getHours();
    const m = now.getMinutes();
    const s = now.getSeconds();
    
    const displayHours = h;
    const newHours = String(displayHours).padStart(2, '0');
    const newMinutes = String(m).padStart(2, '0');
    const newSeconds = String(s).padStart(2, '0');
    
    // 更新小时
    if (newHours !== hoursState.currentValue && !hoursState.isFlipping) {
        hoursState.previousValue = hoursState.currentValue;
        hoursState.currentValue = newHours;
        hoursState.isFlipping = true;
        hoursState.flipProgress = 0;
        hoursState.flipStartTime = performance.now();
    }
    
    // 更新分钟
    if (newMinutes !== minutesState.currentValue && !minutesState.isFlipping) {
        minutesState.previousValue = minutesState.currentValue;
        minutesState.currentValue = newMinutes;
        minutesState.isFlipping = true;
        minutesState.flipProgress = 0;
        minutesState.flipStartTime = performance.now();
    }
    
    // 更新秒
    if (newSeconds !== secondsState.currentValue && !secondsState.isFlipping) {
        secondsState.previousValue = secondsState.currentValue;
        secondsState.currentValue = newSeconds;
        secondsState.isFlipping = true;
        secondsState.flipProgress = 0;
        secondsState.flipStartTime = performance.now();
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

        // 获取 CSS 显示尺寸
        const rect = canvas.getBoundingClientRect();
        const displayWidth = rect.width;
        const displayHeight = rect.height;
        
        // 获取设备像素比
        const dpr = window.devicePixelRatio || 1;
        
        const physicalWidth = displayWidth * dpr;
        const physicalHeight = displayHeight * dpr;
        
        if (canvas.width !== physicalWidth || canvas.height !== physicalHeight) {
            canvas.width = physicalWidth;
            canvas.height = physicalHeight;
            
            // 缩放绘图上下文
            ctx.scale(dpr, dpr);
        }

        // 绘制底部卡片
        drawBaseCard(ctx, displayWidth, displayHeight, state);
        
        // 绘制翻页动画层
        drawFlipCard(ctx, displayWidth, displayHeight, state);
        
        // 分割线
        drawDivider(ctx, displayWidth, displayHeight);

        // 基于时间的动画进度计算
        if (state.isFlipping) {
            const currentTime = performance.now();
            const elapsedTime = currentTime - state.flipStartTime;
            state.flipProgress = Math.min(elapsedTime / FLIP_DURATION, 1);
            
            if (state.flipProgress >= 1) {
                state.flipProgress = 1;
                state.isFlipping = false;
                // 动画结束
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
    display: flex;
    gap: 10px;
    margin-top: 40px;
    border-radius: 12px;
}

.flip-canvas {
    width: 100px;
    height: 100px;
    background-color: #dfc7c7;
    border-radius: 8px;
}
</style>
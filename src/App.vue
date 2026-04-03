<template>
  <div>
    <h1>Vue 异步按需加载组件 Demo</h1>
    <p>当前 Vite 版本：配置为了 6.3.2</p>
    
    <button @click="showComponent = true" v-if="!showComponent">
      点击异步加载组件
    </button>
    
    <div v-if="showComponent">
      <!-- Suspense 用于处理异步组件加载过程中的展示状态 -->
      <Suspense>
        <template #default>
          <AsyncHeavyComponent />
        </template>
        <template #fallback>
          <div class="loading">正在努力加载组件中... 请稍候 ⏳</div>
        </template>
      </Suspense>
    </div>
  </div>
</template>

<script setup>
import { ref, defineAsyncComponent } from 'vue'

const showComponent = ref(false)

// 使用 defineAsyncComponent 结合 import() 实现按需加载
const AsyncHeavyComponent = defineAsyncComponent(() => {
  return new Promise((resolve) => {
    // 模拟网络延迟 1.5 秒以便看清 Loading fallback 的状态
    setTimeout(() => {
      resolve(import('./components/HeavyComponent.vue'))
    }, 1500)
  })
})
</script>

<style>
body {
  font-family: system-ui, -apple-system, sans-serif;
  text-align: center;
  padding-top: 50px;
  color: #333;
}
button {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
}
button:hover {
  background-color: #3aa876;
}
.loading {
  margin-top: 20px;
  color: #666;
  font-style: italic;
  font-size: 1.2em;
}
</style>

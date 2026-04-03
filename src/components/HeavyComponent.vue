<template>
  <div class="heavy-component">
    <h2>我是一个异步加载的组件！🎉</h2>
    <p>只有当需要我的时候，我的代码（Chunk）才会被浏览器下载并执行。</p>
  </div>
</template>

<script setup>
console.log("Heavy component loaded!")
</script>

<style scoped>
.heavy-component {
  padding: 20px;
  border: 2px dashed #42b983;
  border-radius: 8px;
  margin-top: 20px;
  background-color: #f0f9f4;
}
</style>

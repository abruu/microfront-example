<template>
  <div>
    <h2>👋 Hello from Vue 3!</h2>
    <p>This component is loaded from the Vue Remote app via Module Federation.</p>
    <button @click="count++">Clicked {{ count }} times</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const count = ref(0);
</script>

<style scoped>
div {
  padding: 20px;
  border: 2px solid #42b883;
  border-radius: 8px;
  background: #f0f9ff;
}

h2 {
  color: #42b883;
  margin: 0 0 10px 0;
}

button {
  padding: 8px 16px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

button:hover {
  background: #35a372;
}
</style>

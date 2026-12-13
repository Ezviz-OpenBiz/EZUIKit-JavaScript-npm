<script setup lang="ts">
import { defineAsyncComponent, ref } from "vue";
import Player from "./components/Player.vue";

const ImportPlayer = defineAsyncComponent(() => import("./components/ImportPlayer.vue"));
const showImportExample = ref(false);
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <div>
        <p class="app-eyebrow">EZVIZ · EZUIKit</p>
        <h1>播放器示例</h1>
        <p class="app-description">选择一种集成方式开始体验</p>
      </div>
      <nav class="demo-tabs" aria-label="播放器集成方式">
        <button
          class="demo-tab"
          :class="{ 'is-active': !showImportExample }"
          :aria-pressed="!showImportExample"
          type="button"
          @click="showImportExample = false"
        >
          ezuikit-js
        </button>
        <button
          class="demo-tab"
          :class="{ 'is-active': showImportExample }"
          :aria-pressed="showImportExample"
          type="button"
          @click="showImportExample = true"
        >
          ezuikit.js import
        </button>
      </nav>
    </header>
    <main class="app-content">
      <Player v-if="!showImportExample" />
      <ImportPlayer v-else />
    </main>
  </div>
</template>

<style scoped>
.logo {
    height: 6em;
    padding: 1.5em;
    will-change: filter;
}
.logo:hover {
    filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
    filter: drop-shadow(0 0 2em #42b883aa);
}
</style>

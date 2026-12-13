<template>
  <div id="app" class="app-shell">
    <header class="app-header">
      <div class="app-intro">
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

<script>
import Player from "./components/Player.vue";

export default {
    name: "App",
    components: {
        Player,
        ImportPlayer: () => import("./components/ImportPlayer.vue"),
    },
    data() {
        return {
            showImportExample: false,
        };
    },
};
</script>

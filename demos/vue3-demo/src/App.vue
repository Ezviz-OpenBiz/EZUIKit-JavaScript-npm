<script setup lang="ts">
// This starter template is using Vue 3 <script setup> SFCs
// Check out https://vuejs.org/api/sfc-script-setup.html#script-setup
import { defineAsyncComponent, ref } from "vue";
import Player from "./components/Player.vue";

const ImportPlayer = defineAsyncComponent(() => import("./components/ImportPlayer.vue"));
const showImportExample = ref(false);
</script>

<template>
    <button @click="showImportExample = false">原有示例</button>
    <button @click="showImportExample = true">import 示例</button>
    <Player v-if="!showImportExample" />
    <ImportPlayer v-else />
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

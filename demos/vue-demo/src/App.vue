<template>
    <div id="app">
        <button @click="showImportExample = false">原有示例</button>
        <button @click="showImportExample = true">import 示例</button>
        <Player v-if="!showImportExample" />
        <ImportPlayer v-else />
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

<style>
#app {
    font-family: Avenir, Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-align: center;
    color: #2c3e50;
    margin-top: 60px;
}
</style>

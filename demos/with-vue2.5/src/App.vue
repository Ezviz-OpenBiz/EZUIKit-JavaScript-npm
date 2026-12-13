<template>
  <div id="app">
    <button @click="showImportExample = false">原有示例</button>
    <button @click="showImportExample = true">import 示例</button>
    <EzopenPlayer v-if="!showImportExample" />
    <ImportPlayer v-else />
  </div>
</template>

<script>
import EzopenPlayer from "./components/Player.vue";
export default {
  name: "App",
  components: {
    EzopenPlayer,
    ImportPlayer: () => import("./components/ImportPlayer.vue"),
  },
  data() {
    return {
      showImportExample: false,
    };
  },
};
</script>

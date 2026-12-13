<template>
  <Player :import-mode="true" />
</template>

<script>
import Player from "./Player.vue";

export default {
  name: "ImportPlayer",
  components: {
    Player,
  },
};
</script>

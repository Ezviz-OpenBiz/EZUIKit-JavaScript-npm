<template>
  <div id="app">
    <nav>
      <router-link to="/">原有示例</router-link>
      <router-link to="/multi">多屏实例</router-link>
      <router-link to="/import">import 示例</router-link>
    </nav>
    <router-view></router-view>
  </div>
</template>
<style>
html,
body {
  padding: 0;
  margin: 0;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
</style>

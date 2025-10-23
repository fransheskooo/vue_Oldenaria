<template>
  <div class="container mt-4">
    <nav class="navbar navbar-expand-lg navbar-light bg-light mb-4 p-3 rounded">
      <a class="navbar-brand fw-bold" href="#">TaskNest</a>
      <div>
        <router-link class="btn btn-outline-primary me-2" to="/tasks">Tasks</router-link>
        <router-link class="btn btn-outline-secondary" to="/about">About</router-link>
      </div>
    </nav>

    <router-view />
  </div>
</template>

<script setup>
</script>

<style>
body {
  background-color: #f8f9fa;
}
</style>

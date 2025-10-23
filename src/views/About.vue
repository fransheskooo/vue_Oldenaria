<template>
  <div class="text-center mt-5">
    <h2>About TaskNest</h2>
    <p class="lead">A simple To-Do app built with Vue 3.</p>
    <p>Demonstrates Composition vs Options API, Routing, Event Handling, and Local Storage.</p>
  </div>
</template>

<script>
export default {
  name: 'About',
  data() {
    return {
      version: '1.0.0'
    }
  },
  mounted() {
    console.log(`TaskNest v${this.version} loaded!`)
  }
}
</script>

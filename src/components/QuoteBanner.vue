<template>
  <div v-if="quote" class="alert alert-info text-center mt-3">
    <em>"{{ quote }}"</em>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const quote = ref('')

onMounted(async () => {
  const res = await fetch('https://api.quotable.io/random')
  const data = await res.json()
  quote.value = data.content
})
</script>

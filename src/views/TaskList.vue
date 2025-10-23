<template>
  <div>
    <h2 class="mb-3 text-center">My Tasks</h2>

    <TaskForm
      v-model="taskInput"
      :isEditing="isEditing"
      @submit-task="handleSubmit"
    />

    <ul class="list-group">
      <TaskItem
        v-for="t in tasks"
        :key="t.id"
        :task="t"
        @delete-task="deleteTask"
        @edit-task="editTask"
        @toggle-complete="toggleComplete"
      />
    </ul>

    <QuoteBanner />
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import TaskForm from '../components/TaskForm.vue'
import TaskItem from '../components/TaskItem.vue'
import QuoteBanner from '../components/QuoteBanner.vue'

const tasks = ref([])
const taskInput = ref('')
const isEditing = ref(false)
let editId = null

// Load from local storage
onMounted(() => {
  const saved = localStorage.getItem('tasks')
  if (saved) tasks.value = JSON.parse(saved)
})

// Watch for changes and save to local storage
watch(tasks, (newTasks) => {
  localStorage.setItem('tasks', JSON.stringify(newTasks))
}, { deep: true })

const handleSubmit = (text) => {
  if (isEditing.value && editId) {
    const index = tasks.value.findIndex(t => t.id === editId)
    if (index !== -1) tasks.value[index].text = text
    isEditing.value = false
    editId = null
  } else {
    tasks.value.push({ id: Date.now(), text, completed: false })
  }
  taskInput.value = ''
}

const deleteTask = (id) => {
  tasks.value = tasks.value.filter(t => t.id !== id)
}

const editTask = (task) => {
  taskInput.value = task.text
  isEditing.value = true
  editId = task.id
}

const toggleComplete = (id) => {
  const task = tasks.value.find(t => t.id === id)
  if (task) task.completed = !task.completed
}
</script>

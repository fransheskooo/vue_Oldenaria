<template>
  <form @submit.prevent="handleSubmit" class="mb-3">
    <div class="input-group">
      <input
        type="text"
        v-model="taskText"
        placeholder="Enter new task..."
        class="form-control"
      />
      <button type="submit" class="btn btn-success">
        {{ isEditing ? 'Update' : 'Add' }}
      </button>
    </div>
  </form>
</template>

<script>
export default {
  props: {
    modelValue: String,
    isEditing: Boolean
  },
  emits: ['update:modelValue', 'submit-task'],
  data() {
    return {
      taskText: this.modelValue || ''
    }
  },
  watch: {
    modelValue(newVal) {
      this.taskText = newVal
    }
  },
  methods: {
    handleSubmit() {
      if (this.taskText.trim()) {
        this.$emit('submit-task', this.taskText)
        this.taskText = ''
      }
    }
  }
}
</script>

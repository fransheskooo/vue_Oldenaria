<template>
  <li
    class="list-group-item d-flex justify-content-between align-items-center"
    :class="{ 'list-group-item-success': task.completed }"
  >
   <input
  type="checkbox"
  class="form-check-input me-2"
  :checked="task.completed"
  @change="$emit('toggle-complete', task.id)"
/>
      <span :class="{ 'text-decoration-line-through': task.completed }">{{ task.text }}</span>

    <div>
      <button class="btn btn-sm btn-primary me-2" @click="$emit('edit-task', task)">Edit</button>
      <button class="btn btn-sm btn-danger" @click="$emit('delete-task', task.id)">Delete</button>
    </div>
  </li>
</template>

<script>
export default {
  props: ['task'],
  emits: ['delete-task', 'edit-task', 'toggle-complete']
}
</script>

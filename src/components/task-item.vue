<script setup lang="ts">
import Button from "@/components/button.vue";

type Props = {
  task: Task;
};

type Emits = {
  remove: [];
  toggleDone: [];
};

defineProps<Props>();
defineEmits<Emits>();
</script>

<template>
  <div class="task">
    <input
      type="checkbox"
      :checked="task.isDone"
      @change="$emit('toggleDone')"
    />
    <span># {{ task.id }}</span>
    <p>{{ task.title }}</p>
    <Button @action="$emit('remove')">🗑️</Button>
  </div>
</template>

<style scoped>
.task {
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: aliceblue;
  border: 1px solid #ddd;
  padding: 8px 12px;
  border-radius: 8px;
  width: fit-content;
}
</style>

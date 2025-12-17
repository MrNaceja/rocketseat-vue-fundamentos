<script setup lang="ts">
type Emits = {
  action: [];
};
defineEmits<Emits>();
</script>

<template>
  <button @click="$emit('action')">
    <slot></slot>
  </button>
</template>

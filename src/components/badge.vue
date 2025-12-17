<script setup lang="ts">
defineProps({
  status: {
    type: String,
    defalt: "active",
    validator(value: string) {
      return ["active", "inactive"].includes(value);
    },
  },
});
</script>

<template>
  <span :class="['badge', status]">
    <slot></slot>
  </span>
</template>

<style scoped>
.badge {
  padding: 4px 8px;
  border-radius: 12px;
  border: 1px solid transparent;
  &.active {
    background-color: rgb(9, 241, 152);
    background-color: rgb(5, 177, 91);
  }
  &.inactive {
    background-color: antiquewhite;
    border-color: gray;
  }
}
</style>

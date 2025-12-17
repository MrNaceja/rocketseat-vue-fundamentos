<script setup lang="ts">
import Badge from "@/components/badge.vue";
import Button from "@/components/button.vue";
import { computed, ref, watch } from "vue";

const count = ref(Number(localStorage.getItem("count") ?? "0"));

const computedCountColor = computed(() => {
  if (count.value > 0) return "green";
  if (count.value < 0) return "red";
  return "black";
});

function incrementCount() {
  count.value++;
}
function decrementCount() {
  count.value--;
}
function resetCount() {
  count.value = 0;
}

watch(count, (newCountValue) => {
  localStorage.setItem("count", String(newCountValue));
});

watch(computedCountColor, (newColor, oldColor) => {
  alert(`Current color count is ${newColor}. Previously was ${oldColor}`);
});

const canDecrement = computed(() => count.value > -5);
const canReset = computed(() => !canDecrement.value || count.value > 5);
</script>

<template>
  <h1 :style="{ color: computedCountColor }">{{ count }}</h1>
  <Badge status="active">Active</Badge>
  <Badge status="inactive">Inactive</Badge>
  <Button @action="incrementCount">+1</Button>
  <Button @action="decrementCount" :disabled="!canDecrement">-1</Button>
  <Button @action="resetCount" :disabled="!canReset">Reset</Button>
</template>

<style>
#app {
  display: flex;
  align-items: center;
  gap: 12px;
}
</style>

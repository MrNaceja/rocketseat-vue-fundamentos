<script setup lang="ts">
import Button from "@/components/button.vue";
import TaskItem from "@/components/task-item.vue";
import { computed, ref, watch } from "vue";

const tasks = ref<Task[]>([]);
const logs = ref<string[]>([]);

const newTaskInputValue = ref("");

const tasksByStatus = computed(() =>
  tasks.value.reduce<{
    pending: Task[];
    completed: Task[];
  }>(
    ({ pending, completed }, task) => {
      task.isDone ? completed.push(task) : pending.push(task);
      return { pending, completed };
    },
    {
      pending: [],
      completed: [],
    }
  )
);

function handleActionAddTask() {
  const title = newTaskInputValue.value.trim();
  if (!title) return;

  tasks.value.push({
    id: Date.now(),
    isDone: false,
    title,
  });

  newTaskInputValue.value = "";
}

function handleRemoveTask(taskId: Task["id"]) {
  tasks.value = tasks.value.filter(({ id }) => id !== taskId);
}

function handleToggleDoneTask(taskId: Task["id"]) {
  const taskToChangeDoneState = tasks.value.find(({ id }) => id === taskId);
  if (!taskToChangeDoneState) return;
  taskToChangeDoneState.isDone = !taskToChangeDoneState.isDone;
}

watch(
  () => tasks.value.length,
  (newTasksLength, oldTasksLength) => {
    if (newTasksLength > oldTasksLength) {
      // task added
      logs.value.push(
        `Task added! From ${oldTasksLength} to ${newTasksLength}`
      );
    }

    if (newTasksLength < oldTasksLength) {
      // task removed
      logs.value.push(
        `Task removed! From ${oldTasksLength} to ${newTasksLength}`
      );
    }
  }
);
</script>

<template>
  <header>
    <Button @action="tasks.length = 0" v-once>Limpar tarefas</Button>
    <div>
      <input type="text" v-model="newTaskInputValue" />
      <Button @action="handleActionAddTask">Adicionar</Button>
    </div>
  </header>
  <section>
    <h3 v-once>Tarefas Pendentes ({{ tasksByStatus.pending.length }})</h3>
    <p v-if="tasksByStatus.pending.length === 0">Não há tarefas pendentes</p>
    <ul v-else>
      <TaskItem
        v-for="task in tasksByStatus.pending"
        v-memo="[task.isDone]"
        :key="task.id"
        :task
        @remove="handleRemoveTask(task.id)"
        @toggle-done="handleToggleDoneTask(task.id)"
      />
    </ul>
  </section>
  <section>
    <h3 v-once>Tarefas Concluídas ({{ tasksByStatus.completed.length }})</h3>
    <p v-if="tasksByStatus.completed.length === 0">Não há tarefas concluídas</p>
    <ul v-else>
      <TaskItem
        v-for="task in tasksByStatus.completed"
        v-memo="[task.isDone]"
        :key="task.id"
        :task
        @remove="handleRemoveTask(task.id)"
        @toggle-done="handleToggleDoneTask(task.id)"
      />
    </ul>
  </section>

  <pre class="console-logs">
    <p v-for="(log, idx) in logs" :key="log.length+idx">{{ log }}</p>
  </pre>
</template>

<style scoped>
header {
  display: flex;
  align-items: center;
  gap: 12px;
}
ul {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.console-logs {
  min-width: 300px;
  min-height: 250px;
  background-color: black;
  color: greenyellow;
  font-size: 16px;
  padding: 12px;
  border-radius: 8px;
}
</style>

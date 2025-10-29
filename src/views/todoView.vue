<template>
  <div class="mainclass">
    <table class="todo-table" v-if="toDoList.length">
      <thead>
        <tr>
          <th>Text</th>
          <th>From</th>
          <th>To</th>
          <th>CreatedAt</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(todoItem, index) in toDoList"
          :key="todoItem.id"
          :style="`${
            todoItem.isCompleted ? 'background :#a95050' : 'background: white'
          }`"
        >
          <td>{{ todoItem.text }}</td>
          <td>{{ todoItem.from }}</td>
          <td>{{ todoItem.to }}</td>
          <td>{{ todoItem.createdAt }}</td>
          <td class="actions">
            <button class="btn done-btn" @click="updatetoDoStatus(todoItem)">
              {{ todoItem.isCompleted ? "InCompleted" : "Completed" }}
            </button>
            <button @click="deleteToDoList(index)" class="btn delete-btn">
              Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    <h2 v-else style="margin: 15%">There is no item in List</h2>
  </div>
</template>

<script setup>
import toDoMixin from "@/mixins/todo.js";

const { toDoList, addToLocalStorage } = toDoMixin();

function deleteToDoList(index) {
  toDoList.value.splice(index, 1);
  addToLocalStorage();
}
function updatetoDoStatus(toDo) {
  toDo.isCompleted = !toDo.isCompleted;
  addToLocalStorage();
}
</script>

<style scoped>
.mainclass {
  display: flex;
  justify-content: center;
  margin-top: 30px;
}

/*  table styling */
.todo-table {
  width: 80%;
  border-collapse: collapse;
  text-align: center;
  font-size: 16px;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
}

.todo-table thead {
  background: #42b983;
  color: white;
}

.todo-table th,
.todo-table td {
  padding: 12px 15px;
  border-bottom: 1px solid #ddd;
}

.todo-table tbody tr:hover {
  background: #f3f3f3;
  cursor: pointer;
}

.todo-table tbody tr:nth-child(even) {
  background: #fafafa;
}

/* General button style */
.btn {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  color: white;
  transition: 0.2s;
}

.done-btn {
  background: #42b983;
}
.done-btn:hover {
  background: #36956c;
}

.delete-btn {
  background: #e74c3c;
}
.delete-btn:hover {
  background: #c0392b;
}
.actions {
  justify-content: center;
  display: flex;
  gap: 20px;
}
</style>

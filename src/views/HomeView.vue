<template>
  <div class="home">
    <!-- ToDo Form -->
    <form class="todo-form" @submit.prevent>
      <h1>Add item todo list</h1>

      <input
        v-model="toDoObj.text"
        type="text"
        placeholder="Enter item..."
        required
      />
      <br />
      <input v-model="toDoObj.from" type="date" placeholder="From" required />
      <input v-model="toDoObj.to" type="date" placeholder="To" required />
      <button @click="addItemToList" type="submit" required>Add</button>
    </form>
  </div>
</template>

<style scoped>
.todo-form {
  max-width: 400px;
  margin: 20px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  background: #fafafa;
}

.todo-form input {
  padding: 10px;
  border: 1px solid #aaa;
  border-radius: 6px;
}

.todo-form button {
  padding: 10px;
  cursor: pointer;
  border: none;
  background: #42b983;
  color: white;
  border-radius: 6px;
  font-weight: bold;
}

.todo-form button:hover {
  background: #2d9466;
}
</style>

<script setup>
import { ref } from "vue";
import toDoMixin from "@/mixins/todo.js";

const { toDoList, addToLocalStorage } = toDoMixin();

//ToDo Object
const toDoObj = ref({
  id: "",
  text: "",
  from: "",
  to: "",
  createdAt: "",
  isCompleted: false,
});

//add To List
function addItemToList() {
  if (
    toDoObj.value.text != "" ||
    toDoObj.value.from != "" ||
    toDoObj.value.to != ""
  ) {
    toDoObj.value.id = toDoList.value.length + 1;
    toDoObj.value.createdAt = new Date();
    toDoList.value.push(toDoObj.value);
    alert("added successfully!!");
    addToLocalStorage();
    console.log(toDoList.value);
    toDoObj.value = {
      text: "",
      from: "",
      to: "",
      createdAt: "",
    };
  } else {
    alert("Insert Data Please...");
  }
}
</script>

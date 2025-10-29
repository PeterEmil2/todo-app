import { ref, onMounted } from "vue";

const toDoFunction = () => {
  //ToDo List that contains ToDo object

  const toDoList = ref([]);

  //add To LocalStorage
  function addToLocalStorage() {
    localStorage.setItem("toDo", JSON.stringify(toDoList.value));
    console.log(toDoList.value);
  }

  //Update toDo List From LocalStorage
  function updateTodoList() {
    if (localStorage.getItem("toDo")) {
      toDoList.value = JSON.parse(localStorage.getItem("toDo"));
    }
  }

  onMounted(() => {
    updateTodoList();
  });

  return { toDoList, addToLocalStorage };
};

export default toDoFunction;

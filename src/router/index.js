import { createRouter, createWebHashHistory } from "vue-router";
const routes = [
  {
    path: "/",
    name: "home",
    meta: {
      title: "home",
    },
    component: () => import("../views/HomeView.vue"),
  },
  {
    path: "/todoView",
    name: "showToDoList",
    meta: {
      title: "ToDoList",
    },
    component: () => import("../views/todoView.vue"),
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;

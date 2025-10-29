<template>
  <div class="mainNav">
    <ul>
      <li v-for="route in router.options.routes" :key="route.link">
        <router-link :to="{ name: route.name }">{{
          route.meta.title
        }}</router-link>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

console.log(router);
</script>

<style>
.mainNav {
  background: #1e1e1e;
  padding: 15px 25px;
}

.mainNav ul {
  list-style: none;
  justify-content: center;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 20px;
}

.mainNav li {
  font-size: 18px;
}

.mainNav a {
  color: white;
  text-decoration: none;
  padding: 8px 14px;
  border-radius: 6px;
  transition: 0.3s;
}

.mainNav a:hover {
  background: #3a3a3a;
}

.router-link-exact-active {
  background: #42b983 !important;
  color: black !important;
}
</style>

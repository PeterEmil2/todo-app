<template>
  <div class="main">
    <h1>Props Component</h1>
    <h2>Welcome {{ props.username }}, your age is {{ props.userage }}</h2>
  </div>
</template>

<script setup>
import { defineProps } from "vue";
const props = defineProps({
  username: {
    type: String,
    required: true,
  },
  userage: {
    type: Number,
    required: true,
  },
});
</script>

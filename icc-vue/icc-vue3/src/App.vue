<template>
  <div class="app-root">
    <!-- <Home v-if="isShowHome" /> -->
    <!-- <Login v-else @loginSuccess="loginSuccess" /> -->
    <!-- <p><strong>Current route path:</strong> {{ $route.fullPath }}</p> -->
    <RouterLink to="/login">Go to login</RouterLink>
    <RouterLink to="/home">Go to Home</RouterLink>
    <RouterView />
  </div>
</template>

<script>
import Login from "@/components/login.vue";
import Home from "@/components/home.vue";
import { ref } from "vue";

export default {
  components: {
    Login,
    Home,
  },
  setup() {
    const isShowHome = ref(false);
    const loginSuccess = () => {
      isShowHome.value = true;
    };
    return {
      loginSuccess,
      isShowHome,
    };
  },
};
</script>

<style lang="scss" scoped></style>

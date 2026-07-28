<template>
  <div class="home-root">
    <Menus />
    <!-- <a-button type="primary" @click="logout">退出登录</a-button> -->
  </div>
</template>

<script>
import Menus from "@/components/Menus.vue";
export default {
  name: "Home",
  components: {
    Menus,
  },
  setup() {
    const logout = () => {
      localStorage.removeItem("token");
    };
    return {
      logout,
    };
  },
};
</script>

<style lang="less" scoped>
.home-root {
  height: 100%;
  background-color: #fff;
}
</style>

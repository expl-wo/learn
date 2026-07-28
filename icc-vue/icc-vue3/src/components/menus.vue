<template>
  <a-menu
    id="menu"
    v-model:openKeys="openKeys"
    v-model:selectedKeys="selectedKeys"
    style="width: 256px"
    mode="inline"
    @click="handleClick"
  >
    <a-sub-menu v-for="item in menuList" :key="item.key">
      <template #icon>
        <MailOutlined />
      </template>
      <template #title
        ><span>{{ item.title }}</span></template
      >
      <a-menu-item-group
        v-for="child in item.children"
        :title="child.title"
        :key="child.key"
      >
        <a-menu-item :key="child.key" @click="handleChangeMenu(item)">{{
          child.title
        }}</a-menu-item>
      </a-menu-item-group>
    </a-sub-menu>
  </a-menu>
</template>
<script>
import { defineComponent, ref, watch } from "vue";
import {
  MailOutlined,
  QqOutlined,
  AppstoreOutlined,
  SettingOutlined,
} from "@yunrui-web/icons-vue";
export default defineComponent({
  components: {
    MailOutlined,
    QqOutlined,
    AppstoreOutlined,
    SettingOutlined,
  },

  setup() {
    const menuList = [
      {
        key: "chart",
        title: "图表",
        icon: "chart",
        children: [
          {
            key: "折线图",
            title: "折线图",
          },
          {
            key: "柱状图",
            title: "柱状图",
          },
          {
            key: "饼图",
            title: "饼图",
          },
        ],
      },
      {
        key: "sub2",
        title: "地图",
        icon: "appstore",
        children: [
          {
            key: "appstore",
            title: "oneMap",
          },
          {
            key: "setting",
            title: "icc地图",
          },
        ],
      },
      {
        key: "sub3",
        title: "视频",
        icon: "setting",
        children: [
          {
            key: "wsplayer",
            title: "wsplayer",
          },
          {
            key: "DHPlayer",
            title: "DHPlayer",
          },
          {
            key: "flv",
            title: "flv/hls",
          },
        ],
      },
      {
        key: "tree",
        title: "树",
        icon: "setting",
        children: [
          {
            key: "tree",
            title: "部门树",
          },
          {
            key: "tree2",
            title: "组织树",
          },
          {
            key: "tree3",
            title: "权限树",
          },
          {
            key: "tree4",
            title: "树-搜索",
          },
        ],
      },
    ];
    const selectedKeys = ref(["1"]);
    const openKeys = ref(["sub1"]);

    const handleClick = (e) => {
      //console.log('click', e);
    };

    const handleChangeMenu = (e) => {
      console.log("handleChangeMenu", e);
    };

    watch(
      () => openKeys,
      (val) => {
        //console.log('openKeys', val);
      }
    );
    return {
      selectedKeys,
      openKeys,
      handleClick,
      handleChangeMenu,
      menuList,
    };
  },
});
</script>
<style lang="less" scoped>
.menu {
  height: 100%;
}
</style>

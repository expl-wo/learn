<template>
  <div class="login-root">
    <div class="form-box">
      <a-form
        :model="formState"
        @finish="handleFinish"
        @finishFailed="handleFinishFailed"
      >
        <a-form-item>
          <a-input
            v-model:value="formState.userName"
            placeholder="请输入用户名"
          >
            <template #prefix
              ><UserOutlined style="color: rgba(0, 0, 0, 0.25)"
            /></template>
          </a-input>
        </a-form-item>
        <a-form-item>
          <a-input
            v-model:value="formState.password"
            type="password"
            placeholder="请输入密码"
          >
            <template #prefix
              ><LockOutlined style="color: rgba(0, 0, 0, 0.25)"
            /></template>
          </a-input>
        </a-form-item>
        <a-form-item>
          <a-button
            type="primary"
            html-type="submit"
            :disabled="formState.user === '' || formState.password === ''"
            @click="getPublicKey"
          >
            登录
          </a-button>
        </a-form-item>
      </a-form>
    </div>
    <video
      src="@/assets/bg_video.mp4"
      autoplay
      loop
      muted
      playsinline
      class="video"
    ></video>
  </div>
</template>
<script>
import { UserOutlined, LockOutlined } from "@yunrui-web/icons-vue";
import { defineComponent, onMounted, reactive, ref } from "vue";
import JSEncrypt from "jsencrypt";

import loginApi from "./interface";

export default defineComponent({
  components: {
    UserOutlined,
    LockOutlined,
  },
  emits: ["loginSuccess"],
  setup(props, { emit }) {
    const formState = reactive({
      userName: "",
      password: "",
    });
    const handleFinish = (values) => {};

    const handleFinishFailed = (errors) => {
      // //console.log(errors);
    };
    let publicKey = "";
    const getPublicKey = () => {
      loginApi.getPublicKey(formState.userName).then((res) => {
        if (res.data) {
          publicKey = res.data.publicKey;
          login();
        }
      });
    };
    const login = (bl, _mHeader) => {
      const userName = encryption(publicKey, formState.userName);
      const password = encryption(publicKey, formState.password);
      const code = "";
      const verifyCodeFlag = 1;
      const forgetValue = false;
      loginApi
        .login(
          userName,
          password,
          code,
          verifyCodeFlag,
          forgetValue,
          publicKey,
          _mHeader
        )
        .then((res) => {
          if (res.code === "0") {
            localStorage.setItem("UserName", userName);
            localStorage.setItem("accessToken", res.data.access_token);
            localStorage.setItem("refreshToken", res.data.refresh_token);
            localStorage.setItem("userId", res.data.userId);
            localStorage.setItem("magicId", res.data.magicId);
            localStorage.setItem("remainderDays", res.data.remainderDays || "");
            localStorage.setItem("X-NET-FLAG", res.data["X-NET-FLAG"] || "");
            //用于记录当前是否可操作localStorage
            document.cookie = "name=value;path=/";
            localStorage.setItem(
              "expiresTime",
              new Date().getTime() + res.data.expires_in * 1000
            );
            localStorage.setItem("expiresIn", res.data.expires_in);
            emit("loginSuccess", res.data);
          }
        });
    };
    const encryption = (publicKey, password) => {
      let encryptor = new JSEncrypt();
      encryptor.setPublicKey(publicKey);
      let psw = encryptor.encrypt(password);
      return psw;
    };

    return {
      formState,
      handleFinish,
      handleFinishFailed,
      login,
      getPublicKey,
    };
  },
});
</script>

<style lang="less" scoped>
.login-root {
  .form-box {
    position: absolute;
    right: 200px;
    top: 100px;
    width: 360px;
    margin: 180px auto;
    padding: 40px 20px 20px;
    border-radius: 6px;
    box-shadow: 0 2px 8px rgba(0, 0, 0.2);
    /deep/ .ant-input-affix-wrapper {
      padding: 0 11px;
    }
    /deep/ .ant-form-item {
      margin-bottom: 20px;
    }
    /deep/ .ant-btn {
      width: 100%;
    }
  }
  .video {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: -1;
  }
}
</style>

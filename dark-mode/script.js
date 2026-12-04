Vue.createApp({
  data() {
    return {
	    // 保存されたモードを取得
        isDark: localStorage.getItem("darkMode") === "true"
    };
  },

  methods:{
    // モードを切り替える
    this.isDark = !this.isDark;

    // 現在のモードを切り替える
  }
}).mount("#app");
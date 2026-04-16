// src/store/userStore.js
export const userStore = {
  state: {
    user: null
  },
  actions: {
    setUser(newUser) {
      userStore.state.user = newUser;
    },
    clearUser() {
      userStore.state.user = null;
    }
  }
};
<template>
  <div class="profile-container">
    <div class="user-info">
      <div class="avatar">
        <svg viewBox="0 0 24 24" width="60" height="60">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="#fff"/>
        </svg>
      </div>
      <div class="user-name">{{ userAccount }}</div>
    </div>
    
    <div class="menu-list">
      <div class="menu-item" @click="goToHistory">
        <div class="menu-icon">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z" fill="#a51d31"/>
          </svg>
        </div>
        <div class="menu-text">历史答题</div>
        <div class="menu-arrow">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill="#999"/>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'profile',
  data() {
    return {
      userAccount: ''
    }
  },
  computed: mapState(['userAccount']),
  created() {
    this.initAccount()
    document.body.style.backgroundImage = 'url(./static/img/1-1.jpg)'
  },
  methods: {
    initAccount() {
      if (!this.userAccount) {
        const timestamp = new Date().getTime()
        const randomAccount = 'user_' + timestamp.toString().slice(-6)
        this.$store.commit('SET_USER_ACCOUNT', randomAccount)
      }
    },
    goToHistory() {
      this.$router.push('/history')
    }
  }
}
</script>

<style lang="less" scoped>
.profile-container {
  padding: 20px;
  min-height: 100vh;
}

.user-info {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 30px;
  text-align: center;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  
  .avatar {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, #a51d31, #c42d42);
    border-radius: 50%;
    margin: 0 auto 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 8px rgba(165, 29, 49, 0.3);
  }
  
  .user-name {
    font-size: 18px;
    font-weight: bold;
    color: #313131;
  }
}

.menu-list {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  
  .menu-item {
    display: flex;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid #f0f0f0;
    cursor: pointer;
    
    &:last-child {
      border-bottom: none;
    }
    
    &:active {
      background: #f9f9f9;
    }
    
    .menu-icon {
      margin-right: 12px;
    }
    
    .menu-text {
      flex: 1;
      font-size: 16px;
      color: #313131;
    }
    
    .menu-arrow {
      display: flex;
      align-items: center;
    }
  }
}
</style>
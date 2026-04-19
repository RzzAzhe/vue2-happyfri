<template>
  <div class="bottom-nav">
    <router-link 
      to="/" 
      class="nav-item"
      :class="{ 'active': isActive('/') }"
      tag="div"
    >
      <div class="nav-icon">
        <svg viewBox="0 0 24 24" width="24" height="24">
          <path :d="isActive('/') ? activeQuizIcon : quizIcon" fill="currentColor"/>
        </svg>
      </div>
      <div class="nav-text">答题</div>
    </router-link>
    <router-link 
      to="/profile" 
      class="nav-item"
      :class="{ 'active': isActive('/profile') || isActive('/history') }"
      tag="div"
    >
      <div class="nav-icon">
        <svg viewBox="0 0 24 24" width="24" height="24">
          <path :d="isActive('/profile') || isActive('/history') ? activeProfileIcon : profileIcon" fill="currentColor"/>
        </svg>
      </div>
      <div class="nav-text">我</div>
    </router-link>
  </div>
</template>

<script>
export default {
  name: 'BottomNav',
  data() {
    return {
      quizIcon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
      activeQuizIcon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
      profileIcon: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
      activeProfileIcon: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'
    }
  },
  methods: {
    isActive(path) {
      return this.$route.path === path
    }
  }
}
</script>

<style lang="less" scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
  background: #fff;
  display: flex;
  border-top: 1px solid #e5e5e5;
  z-index: 1000;
  
  .nav-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    
    .nav-icon {
      width: 24px;
      height: 24px;
      margin-bottom: 2px;
      color: #999;
    }
    
    .nav-text {
      font-size: 12px;
      color: #999;
    }
    
    &.active {
      .nav-icon {
        color: #a51d31;
      }
      
      .nav-text {
        color: #a51d31;
        font-weight: bold;
      }
    }
  }
}
</style>
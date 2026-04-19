<template>
  <div class="history-container">
    <div class="header">
      <div class="back-btn" @click="goBack">
        <svg viewBox="0 0 24 24" width="24" height="24">
          <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" fill="#313131"/>
        </svg>
      </div>
      <div class="title">历史答题</div>
    </div>
    
    <div class="history-list">
      <div v-if="historyList.length === 0" class="empty-history">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" width="60" height="60">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" fill="#ccc"/>
          </svg>
        </div>
        <div class="empty-text">暂无答题记录</div>
      </div>
      
      <div v-else>
        <div 
          v-for="(item, index) in historyList" 
          :key="index" 
          class="history-item"
        >
          <div class="history-header">
            <div class="history-date">{{ formatDate(item.date) }}</div>
            <div class="history-score">
              <span class="score-value">{{ item.score }}</span>
              <span class="score-unit">分</span>
            </div>
          </div>
          
          <div class="history-detail">
            <div class="detail-item">
              <span class="detail-label">答题用时：</span>
              <span class="detail-value">{{ formatTime(item.allTime) }}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">答题数量：</span>
              <span class="detail-value">{{ item.totalQuestions }}题</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">正确率：</span>
              <span class="detail-value">{{ calculateCorrectRate(item) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'history',
  data() {
    return {
      rightAnswer: [2, 7, 12, 13, 18]
    }
  },
  computed: mapState(['historyList']),
  created() {
    document.body.style.backgroundImage = 'url(./static/img/1-1.jpg)'
  },
  methods: {
    goBack() {
      this.$router.back()
    },
    formatDate(timestamp) {
      const date = new Date(timestamp)
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hour = String(date.getHours()).padStart(2, '0')
      const minute = String(date.getMinutes()).padStart(2, '0')
      return `${year}-${month}-${day} ${hour}:${minute}`
    },
    formatTime(seconds) {
      const minutes = Math.floor(seconds / 60)
      const secs = seconds % 60
      if (minutes > 0) {
        return `${minutes}分${secs}秒`
      }
      return `${secs}秒`
    },
    calculateCorrectRate(item) {
      let correctCount = 0
      const answerid = item.answerid || []
      answerid.forEach((answer, index) => {
        if (answer === this.rightAnswer[index]) {
          correctCount++
        }
      })
      const rate = (correctCount / item.totalQuestions * 100).toFixed(0)
      return `${rate}%`
    }
  }
}
</script>

<style lang="less" scoped>
.history-container {
  min-height: 100vh;
}

.header {
  display: flex;
  align-items: center;
  padding: 15px 20px;
  background: rgba(255, 255, 255, 0.95);
  border-bottom: 1px solid #e5e5e5;
  position: sticky;
  top: 0;
  z-index: 100;
  
  .back-btn {
    cursor: pointer;
    padding: 5px;
    margin-right: 15px;
  }
  
  .title {
    font-size: 18px;
    font-weight: bold;
    color: #313131;
  }
}

.history-list {
  padding: 15px;
  
  .empty-history {
    text-align: center;
    padding: 80px 20px;
    
    .empty-icon {
      margin-bottom: 20px;
    }
    
    .empty-text {
      font-size: 16px;
      color: #999;
    }
  }
  
  .history-item {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 12px;
    padding: 15px;
    margin-bottom: 15px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    
    .history-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
      padding-bottom: 15px;
      border-bottom: 1px dashed #e5e5e5;
      
      .history-date {
        font-size: 14px;
        color: #666;
      }
      
      .history-score {
        .score-value {
          font-size: 24px;
          font-weight: bold;
          color: #a51d31;
        }
        
        .score-unit {
          font-size: 14px;
          color: #a51d31;
        }
      }
    }
    
    .history-detail {
      .detail-item {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;
        
        &:last-child {
          margin-bottom: 0;
        }
        
        .detail-label {
          font-size: 14px;
          color: #666;
        }
        
        .detail-value {
          font-size: 14px;
          color: #313131;
          font-weight: 500;
        }
      }
    }
  }
}
</style>
// app.js
App({
  onLaunch() {
    // 初始化本地存储
    if (!wx.getStorageSync('orders')) {
      wx.setStorageSync('orders', [])
    }
    if (!wx.getStorageSync('userInfo')) {
      wx.setStorageSync('userInfo', {
        nickName: '',
        avatarUrl: '',
        gameId: '',
        level: ''
      })
    }
  },
  globalData: {
    userInfo: null,
    // 服务类型配置
    serviceTypes: [
      { id: 1, name: '上分带打', icon: '🎯', desc: '专业代练帮你上分' },
      { id: 2, name: '娱乐陪玩', icon: '🎮', desc: '趣味陪玩轻松娱乐' },
      { id: 3, name: '技术教学', icon: '📚', desc: '大神教学快速进步' },
      { id: 4, name: '组队开黑', icon: '👥', desc: '找队友一起开黑' }
    ],
    // 段位列表
    ranks: [
      '青铜', '白银', '黄金', '铂金',
      '钻石', '皇冠', '无敌战神', '战神'
    ],
    // 模式列表
    modes: [
      '经典模式-海岛', '经典模式-沙漠', '经典模式-雨林',
      '经典模式-雪地', '经典模式-山谷', '团队竞技',
      '娱乐模式', '其他'
    ]
  }
})

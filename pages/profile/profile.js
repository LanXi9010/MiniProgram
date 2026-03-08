// pages/profile/profile.js
const util = require('../../utils/util.js')

Page({
  data: {
    userInfo: {},
    hasUserInfo: false,
    orderStats: {
      total: 0,
      pending: 0,
      accepted: 0,
      completed: 0
    }
  },

  onShow() {
    this.loadUserInfo()
    this.loadOrderStats()
  },

  loadUserInfo() {
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo && userInfo.nickName) {
      this.setData({
        userInfo,
        hasUserInfo: true
      })
    }
  },

  loadOrderStats() {
    const orders = util.getOrders()
    this.setData({
      orderStats: {
        total: orders.length,
        pending: orders.filter(o => o.status === 'pending').length,
        accepted: orders.filter(o => o.status === 'accepted').length,
        completed: orders.filter(o => o.status === 'completed').length
      }
    })
  },

  onChooseAvatar(e) {
    const avatarUrl = e.detail.avatarUrl
    const userInfo = this.data.userInfo
    userInfo.avatarUrl = avatarUrl
    wx.setStorageSync('userInfo', userInfo)
    this.setData({ userInfo })
  },

  onNickNameInput(e) {
    const nickName = e.detail.value
    const userInfo = this.data.userInfo
    userInfo.nickName = nickName
    wx.setStorageSync('userInfo', userInfo)
    this.setData({ userInfo, hasUserInfo: !!nickName })
  },

  onGameIdInput(e) {
    const gameId = e.detail.value
    const userInfo = this.data.userInfo
    userInfo.gameId = gameId
    wx.setStorageSync('userInfo', userInfo)
    this.setData({ userInfo })
  },

  onStatTap(e) {
    const { status } = e.currentTarget.dataset
    wx.switchTab({
      url: '/pages/orders/orders'
    })
  },

  onClearData() {
    wx.showModal({
      title: '清除数据',
      content: '确定要清除所有本地数据吗？此操作不可恢复。',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync()
          wx.showToast({ title: '已清除', icon: 'success' })
          this.setData({
            userInfo: {},
            hasUserInfo: false,
            orderStats: { total: 0, pending: 0, accepted: 0, completed: 0 }
          })
        }
      }
    })
  },

  onShareAppMessage() {
    return {
      title: '和平精英俱乐部 - 接单买单平台',
      path: '/pages/index/index'
    }
  }
})

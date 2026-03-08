// pages/publish/publish.js
const app = getApp()
const util = require('../../utils/util.js')

Page({
  data: {
    serviceTypes: [],
    ranks: [],
    modes: [],
    serviceTypeIndex: 0,
    gameModeIndex: 0,
    currentRankIndex: 0,
    targetRankIndex: 1,
    price: '',
    remark: '',
    contactInfo: ''
  },

  onLoad() {
    this.setData({
      serviceTypes: app.globalData.serviceTypes.map(s => s.name),
      ranks: app.globalData.ranks,
      modes: app.globalData.modes
    })
  },

  onServiceTypeChange(e) {
    this.setData({ serviceTypeIndex: e.detail.value })
  },

  onGameModeChange(e) {
    this.setData({ gameModeIndex: e.detail.value })
  },

  onCurrentRankChange(e) {
    this.setData({ currentRankIndex: e.detail.value })
  },

  onTargetRankChange(e) {
    this.setData({ targetRankIndex: e.detail.value })
  },

  onPriceInput(e) {
    this.setData({ price: e.detail.value })
  },

  onRemarkInput(e) {
    this.setData({ remark: e.detail.value })
  },

  onContactInput(e) {
    this.setData({ contactInfo: e.detail.value })
  },

  onSubmit() {
    const {
      serviceTypeIndex, gameModeIndex,
      currentRankIndex, targetRankIndex,
      price, remark, contactInfo
    } = this.data

    // 校验
    if (!price || isNaN(Number(price)) || Number(price) <= 0) {
      wx.showToast({ title: '请输入有效金额', icon: 'none' })
      return
    }

    if (!contactInfo.trim()) {
      wx.showToast({ title: '请输入联系方式', icon: 'none' })
      return
    }

    const serviceType = app.globalData.serviceTypes[serviceTypeIndex]

    const order = {
      serviceType: serviceType.id,
      serviceTypeName: serviceType.name,
      serviceIcon: serviceType.icon,
      gameMode: app.globalData.modes[gameModeIndex],
      currentRank: app.globalData.ranks[currentRankIndex],
      targetRank: app.globalData.ranks[targetRankIndex],
      price: Number(price).toFixed(2),
      remark: remark.trim(),
      contactInfo: contactInfo.trim()
    }

    util.addOrder(order)

    wx.showModal({
      title: '发布成功',
      content: '您的订单已成功发布，请等待接单',
      showCancel: false,
      success: () => {
        // 重置表单
        this.setData({
          serviceTypeIndex: 0,
          gameModeIndex: 0,
          currentRankIndex: 0,
          targetRankIndex: 1,
          price: '',
          remark: '',
          contactInfo: ''
        })
        wx.switchTab({
          url: '/pages/orders/orders'
        })
      }
    })
  }
})

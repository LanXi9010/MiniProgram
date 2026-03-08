// pages/index/index.js
const app = getApp()
const util = require('../../utils/util.js')

Page({
  data: {
    serviceTypes: [],
    recentOrders: [],
    bannerText: '和平精英俱乐部 · 接单买单平台'
  },

  onLoad() {
    this.setData({
      serviceTypes: app.globalData.serviceTypes
    })
  },

  onShow() {
    this.loadRecentOrders()
  },

  loadRecentOrders() {
    const orders = util.getOrders()
    const recentOrders = orders.slice(0, 5).map(order => ({
      ...order,
      statusText: util.getStatusText(order.status),
      statusClass: util.getStatusTagClass(order.status)
    }))
    this.setData({ recentOrders })
  },

  onTapService(e) {
    const { id } = e.currentTarget.dataset
    wx.switchTab({
      url: '/pages/hall/hall'
    })
  },

  onTapOrder(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/orderDetail/orderDetail?id=${id}`
    })
  },

  onTapPublish() {
    wx.switchTab({
      url: '/pages/publish/publish'
    })
  },

  onTapViewAll() {
    wx.switchTab({
      url: '/pages/orders/orders'
    })
  }
})

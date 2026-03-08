// pages/orderDetail/orderDetail.js
const util = require('../../utils/util.js')

Page({
  data: {
    order: null,
    statusText: '',
    statusClass: ''
  },

  onLoad(options) {
    if (options.id) {
      this.loadOrder(options.id)
    }
  },

  loadOrder(orderId) {
    const orders = util.getOrders()
    const order = orders.find(o => o.id === orderId)
    if (order) {
      this.setData({
        order,
        statusText: util.getStatusText(order.status),
        statusClass: util.getStatusTagClass(order.status)
      })
    } else {
      wx.showToast({ title: '订单不存在', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 1500)
    }
  },

  onAcceptOrder() {
    const { order } = this.data
    wx.showModal({
      title: '确认接单',
      content: '确定要接这个订单吗？',
      success: (res) => {
        if (res.confirm) {
          util.updateOrderStatus(order.id, 'accepted')
          wx.showToast({ title: '接单成功', icon: 'success' })
          this.loadOrder(order.id)
        }
      }
    })
  },

  onCompleteOrder() {
    const { order } = this.data
    wx.showModal({
      title: '完成订单',
      content: '确认订单已完成吗？',
      success: (res) => {
        if (res.confirm) {
          util.updateOrderStatus(order.id, 'completed')
          wx.showToast({ title: '已完成', icon: 'success' })
          this.loadOrder(order.id)
        }
      }
    })
  },

  onCancelOrder() {
    const { order } = this.data
    wx.showModal({
      title: '取消订单',
      content: '确定要取消这个订单吗？',
      success: (res) => {
        if (res.confirm) {
          util.updateOrderStatus(order.id, 'cancelled')
          wx.showToast({ title: '已取消', icon: 'success' })
          this.loadOrder(order.id)
        }
      }
    })
  },

  onCopyContact() {
    if (this.data.order && this.data.order.contactInfo) {
      wx.setClipboardData({
        data: this.data.order.contactInfo,
        success: () => {
          wx.showToast({ title: '已复制', icon: 'success' })
        }
      })
    }
  }
})

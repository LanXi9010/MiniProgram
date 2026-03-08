// pages/orders/orders.js
const util = require('../../utils/util.js')

Page({
  data: {
    orders: [],
    filteredOrders: [],
    activeTab: 'all',
    tabs: [
      { key: 'all', name: '全部' },
      { key: 'pending', name: '待接单' },
      { key: 'accepted', name: '进行中' },
      { key: 'completed', name: '已完成' },
      { key: 'cancelled', name: '已取消' }
    ]
  },

  onShow() {
    this.loadOrders()
  },

  loadOrders() {
    const orders = util.getOrders().map(order => ({
      ...order,
      statusText: util.getStatusText(order.status),
      statusClass: util.getStatusTagClass(order.status)
    }))
    this.setData({ orders })
    this.applyFilter()
  },

  applyFilter() {
    const { orders, activeTab } = this.data
    const filtered = activeTab === 'all'
      ? orders
      : orders.filter(o => o.status === activeTab)
    this.setData({ filteredOrders: filtered })
  },

  onTabChange(e) {
    this.setData({ activeTab: e.currentTarget.dataset.key })
    this.applyFilter()
  },

  onTapOrder(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/orderDetail/orderDetail?id=${id}`
    })
  },

  onCancelOrder(e) {
    const { id } = e.currentTarget.dataset
    wx.showModal({
      title: '取消订单',
      content: '确定要取消这个订单吗？',
      success: (res) => {
        if (res.confirm) {
          util.updateOrderStatus(id, 'cancelled')
          wx.showToast({ title: '已取消', icon: 'success' })
          this.loadOrders()
        }
      }
    })
  },

  onCompleteOrder(e) {
    const { id } = e.currentTarget.dataset
    wx.showModal({
      title: '完成订单',
      content: '确认订单已完成吗？',
      success: (res) => {
        if (res.confirm) {
          util.updateOrderStatus(id, 'completed')
          wx.showToast({ title: '已完成', icon: 'success' })
          this.loadOrders()
        }
      }
    })
  }
})

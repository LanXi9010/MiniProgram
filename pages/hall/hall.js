// pages/hall/hall.js
const app = getApp()
const util = require('../../utils/util.js')

Page({
  data: {
    orders: [],
    filteredOrders: [],
    serviceTypes: [],
    activeFilter: 0, // 0=全部
    statusFilter: 'pending'
  },

  onLoad() {
    const allTypes = [{ id: 0, name: '全部', icon: '📋' }, ...app.globalData.serviceTypes]
    this.setData({
      serviceTypes: allTypes
    })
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
    const { orders, activeFilter, statusFilter } = this.data
    let filtered = orders

    if (statusFilter) {
      filtered = filtered.filter(o => o.status === statusFilter)
    }

    if (activeFilter > 0) {
      filtered = filtered.filter(o => o.serviceType === activeFilter)
    }

    this.setData({ filteredOrders: filtered })
  },

  onFilterTap(e) {
    const { id } = e.currentTarget.dataset
    this.setData({ activeFilter: id })
    this.applyFilter()
  },

  onStatusFilter(e) {
    const status = e.currentTarget.dataset.status
    this.setData({ statusFilter: status === this.data.statusFilter ? '' : status })
    this.applyFilter()
  },

  onTapOrder(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/orderDetail/orderDetail?id=${id}`
    })
  },

  onAcceptOrder(e) {
    const { id } = e.currentTarget.dataset
    wx.showModal({
      title: '确认接单',
      content: '确定要接这个订单吗？',
      success: (res) => {
        if (res.confirm) {
          util.updateOrderStatus(id, 'accepted')
          wx.showToast({ title: '接单成功', icon: 'success' })
          this.loadOrders()
        }
      }
    })
  }
})

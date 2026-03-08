// utils/util.js

/**
 * 格式化日期时间
 */
const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return `${[year, month, day].map(formatNumber).join('/')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

/**
 * 生成唯一订单号
 */
const generateOrderId = () => {
  const now = new Date()
  const y = now.getFullYear()
  const m = formatNumber(now.getMonth() + 1)
  const d = formatNumber(now.getDate())
  const h = formatNumber(now.getHours())
  const min = formatNumber(now.getMinutes())
  const s = formatNumber(now.getSeconds())
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `PK${y}${m}${d}${h}${min}${s}${random}`
}

/**
 * 获取所有订单
 */
const getOrders = () => {
  return wx.getStorageSync('orders') || []
}

/**
 * 保存订单列表
 */
const saveOrders = (orders) => {
  wx.setStorageSync('orders', orders)
}

/**
 * 添加订单
 */
const addOrder = (order) => {
  const orders = getOrders()
  order.id = generateOrderId()
  order.createTime = formatTime(new Date())
  order.status = 'pending' // pending待接单, accepted已接单, completed已完成, cancelled已取消
  orders.unshift(order)
  saveOrders(orders)
  return order
}

/**
 * 更新订单状态
 */
const updateOrderStatus = (orderId, status) => {
  const orders = getOrders()
  const idx = orders.findIndex(o => o.id === orderId)
  if (idx !== -1) {
    orders[idx].status = status
    if (status === 'completed') {
      orders[idx].completeTime = formatTime(new Date())
    }
    saveOrders(orders)
    return orders[idx]
  }
  return null
}

/**
 * 获取状态文本
 */
const getStatusText = (status) => {
  const map = {
    'pending': '待接单',
    'accepted': '已接单',
    'completed': '已完成',
    'cancelled': '已取消'
  }
  return map[status] || '未知'
}

/**
 * 获取状态标签样式类
 */
const getStatusTagClass = (status) => {
  const map = {
    'pending': 'tag-gold',
    'accepted': 'tag-blue',
    'completed': 'tag-green',
    'cancelled': 'tag-red'
  }
  return map[status] || ''
}

module.exports = {
  formatTime,
  generateOrderId,
  getOrders,
  saveOrders,
  addOrder,
  updateOrderStatus,
  getStatusText,
  getStatusTagClass
}

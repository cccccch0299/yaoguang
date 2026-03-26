interface ProductItem {
  title: string
  summary: string
  price: string
  tag: string
}

interface BookingItem {
  title: string
  summary: string
  date: string
}

interface MarketData {
  products: ProductItem[]
  bookings: BookingItem[]
}

interface MarketCustom {
  onActionHint(): void
}

Page<MarketData, MarketCustom>({
  data: {
    products: [
      {
        title: '女书纹样手账礼盒',
        summary: '文创手账册、纹样贴纸与题签卡组合，适合送礼和自用。',
        price: '¥129',
        tag: '文创',
      },
      {
        title: '青绿刺绣帆布包',
        summary: '以非遗纹样为视觉核心，支持购物车与微信支付流程接入。',
        price: '¥168',
        tag: '好物',
      },
    ],
    bookings: [
      {
        title: '亲子工坊半日场',
        summary: '适合亲子共同体验书写、讲述与拓印流程。',
        date: '4 月 6 日 09:30',
      },
      {
        title: '非遗研学营周末场',
        summary: '含讲解、体验与在地风物导览，支持在线预约表单。',
        date: '4 月 13 日 14:00',
      },
    ],
  },
  onActionHint() {
    wx.showToast({
      title: '示意页，待接入支付与扫码',
      icon: 'none',
    })
  },
})

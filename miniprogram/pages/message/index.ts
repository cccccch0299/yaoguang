import { syncTabBar } from '../../utils/tab'

interface SummaryItem {
  title: string
  count: string
  summary: string
}

interface MessageItem {
  title: string
  summary: string
  time: string
  tag: string
}

interface MessageData {
  summaryCards: SummaryItem[]
  messages: MessageItem[]
}

interface MessageCustom {
  onMarkAllRead(): void
}

Page<MessageData, MessageCustom>({
  data: {
    summaryCards: [
      {
        title: '互动提醒',
        count: '18',
        summary: '点赞、评论、转发与关注动态',
      },
      {
        title: '系统通知',
        count: '03',
        summary: '活动上新、课程更新与权益提醒',
      },
      {
        title: '服务消息',
        count: '05',
        summary: '订单、预约与附码解锁状态',
      },
    ],
    messages: [
      {
        title: '你的练字动态收到 9 个新赞',
        summary: '“今天把第一组基础字符练完了”持续被社区推荐中。',
        time: '今天 19:12',
        tag: '互动',
      },
      {
        title: '亲子工坊预约成功，请完善到场信息',
        summary: '4 月 6 日上午场已锁定，建议提前 10 分钟签到。',
        time: '今天 14:30',
        tag: '预约',
      },
      {
        title: '女书学习社更新了新的字符演示视频',
        summary: '本周新增“基础笔意”跟练课程与打卡日签样式。',
        time: '昨天 21:08',
        tag: '课程',
      },
      {
        title: '附码解锁成功，已领取限定头像框',
        summary: '实体礼盒联动数字内容已同步到你的权益中心。',
        time: '昨天 10:45',
        tag: '权益',
      },
    ],
  },
  onShow() {
    syncTabBar(this, 3)
  },
  onMarkAllRead() {
    wx.showToast({
      title: '示意页，待接入已读状态',
      icon: 'none',
    })
  },
})

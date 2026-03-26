import { openRoute, syncTabBar } from '../../utils/tab'

interface ShortcutItem {
  title: string
  route: string
}

interface TaskItem {
  title: string
  summary: string
  reward: string
}

interface ProfileData {
  shortcuts: ShortcutItem[]
  tasks: TaskItem[]
}

interface ProfileCustom {
  onOpenRoute(event: WechatMiniprogram.TouchEvent): void
  onCheckIn(): void
}

Page<ProfileData, ProfileCustom>({
  data: {
    shortcuts: [
      {
        title: '我的订单',
        route: '/pages/market/index',
      },
      {
        title: '我的预约',
        route: '/pages/market/index',
      },
      {
        title: '我的发布',
        route: '/pages/community/index',
      },
      {
        title: '我的收藏',
        route: '/pages/story/index',
      },
    ],
    tasks: [
      {
        title: '每日签到',
        summary: '连续签到可提升学习社等级与积分倍率。',
        reward: '+5 积分',
      },
      {
        title: '浏览文章',
        summary: '阅读瑶光故事集任意内容并停留 3 分钟以上。',
        reward: '+8 积分',
      },
      {
        title: '发布动态',
        summary: '在社区上传图文、视频或文字札记参与共创。',
        reward: '+12 积分',
      },
      {
        title: '分享活动',
        summary: '将研学营或非遗好物内容分享给朋友。',
        reward: '+10 积分',
      },
    ],
  },
  onShow() {
    syncTabBar(this, 4)
  },
  onOpenRoute(event) {
    const dataset = event.currentTarget.dataset as { url?: string }
    const url = dataset.url || ''

    openRoute(url)
  },
  onCheckIn() {
    wx.showToast({
      title: '签到成功示意',
      icon: 'none',
    })
  },
})

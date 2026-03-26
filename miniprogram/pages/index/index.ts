import { openRoute, syncTabBar } from '../../utils/tab'

interface BannerItem {
  eyebrow: string
  title: string
  subtitle: string
  note: string
  route: string
  tone: string
}

interface FeatureItem {
  symbol: string
  title: string
  subtitle: string
  route: string
  metric: string
}

interface StoryItem {
  title: string
  summary: string
  meta: string
  tag: string
  route: string
}

interface GoodsItem {
  title: string
  summary: string
  price: string
  meta: string
  route: string
}

interface CommunityItem {
  author: string
  title: string
  summary: string
  stat: string
  route: string
}

interface HomeData {
  banners: BannerItem[]
  features: FeatureItem[]
  stories: StoryItem[]
  goods: GoodsItem[]
  communityPicks: CommunityItem[]
}

interface HomeCustom {
  onSearchTap(): void
  onOpenRoute(event: WechatMiniprogram.TouchEvent): void
}

Page<HomeData, HomeCustom>({
  data: {
    banners: [
      {
        eyebrow: '春季策展',
        title: '瑶光 探索',
        subtitle: '从字符、故事到风物，在水墨青绿里靠近女书文化的温度。',
        note: '主题内容已更新',
        route: '/pages/story/index',
        tone: 'linear-gradient(135deg, #21453f 0%, #4f8d80 58%, #d9ba80 100%)',
      },
      {
        eyebrow: '学习社',
        title: '今日打卡',
        subtitle: '完成一笔一画的跟练临写，生成你的专属女书日签。',
        note: '连签第 12 天',
        route: '/pages/learning/index',
        tone: 'linear-gradient(135deg, #34584f 0%, #6ea08c 60%, #eef0d8 100%)',
      },
      {
        eyebrow: '线下活动',
        title: '文旅预约',
        subtitle: '研学营与亲子工坊开放报名，把看见的文化变成可参与的体验。',
        note: '4 月场次开放',
        route: '/pages/market/index',
        tone: 'linear-gradient(135deg, #5a4732 0%, #9a7d57 52%, #e6d4a8 100%)',
      },
    ],
    features: [
      {
        symbol: '学',
        title: '女书学习社',
        subtitle: '字符课程、视频跟练、日签打卡',
        route: '/pages/learning/index',
        metric: '6 分钟陪练',
      },
      {
        symbol: '听',
        title: '瑶光故事集',
        subtitle: '音频、长文与视频持续更新',
        route: '/pages/story/index',
        metric: '每周新故事',
      },
      {
        symbol: '物',
        title: '非遗好物 / 文旅预约',
        subtitle: '文创购买、活动预约、附码解锁',
        route: '/pages/market/index',
        metric: '可直接下单',
      },
      {
        symbol: '社',
        title: '瑶光社区',
        subtitle: '上传作品、互动交流、参与话题',
        route: '/pages/community/index',
        metric: 'UGC 共创中',
      },
    ],
    stories: [
      {
        title: '传承人口述档案：从唱本到绣谱',
        summary: '听见一段在地记忆，也看见女书如何进入今天的日常表达。',
        meta: '8 分钟音频',
        tag: '人物故事',
        route: '/pages/story/index',
      },
      {
        title: '风物手记：青绿山水里的女书纹样',
        summary: '图文长文串联山川、布料与手作，让文化解读更具画面感。',
        meta: '图文专题',
        tag: '文化解读',
        route: '/pages/story/index',
      },
    ],
    goods: [
      {
        title: '女书纹样手账礼盒',
        summary: '含纹样贴纸、题签卡与手账册，支持加入购物车与下单。',
        price: '¥129',
        meta: '文创好物',
        route: '/pages/market/index',
      },
      {
        title: '亲子工坊半日研学',
        summary: '查看档期、填写预约表单，支持到场体验书写与刺绣。',
        price: '¥299',
        meta: '文旅预约',
        route: '/pages/market/index',
      },
    ],
    communityPicks: [
      {
        author: '阿清',
        title: '今天练了第一组基础字符',
        summary: '把练习纸和墨色晕染一起记录下来，想继续挑战日签打卡。',
        stat: '112 赞 · 18 评论',
        route: '/pages/community/index',
      },
      {
        author: '织南',
        title: '刺绣纹样和女书题签的组合尝试',
        summary: '把文字、针脚和布料放在同一张图里，意外地很有呼吸感。',
        stat: '96 赞 · 12 转发',
        route: '/pages/community/index',
      },
    ],
  },
  onShow() {
    syncTabBar(this, 0)
  },
  onSearchTap() {
    wx.showToast({
      title: '搜索功能待接入',
      icon: 'none',
    })
  },
  onOpenRoute(event) {
    const dataset = event.currentTarget.dataset as { url?: string }
    const url = dataset.url || ''

    openRoute(url)
  },
})

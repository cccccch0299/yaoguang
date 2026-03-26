import { savePublishMode } from '../utils/tab'

interface TabItem {
  text: string
  pagePath: string
  symbol: string
  isAction?: boolean
}

interface ComposerAction {
  mode: string
  title: string
  summary: string
  symbol: string
}

interface TabBarData {
  selected: number
  showComposer: boolean
  tabs: TabItem[]
  composerActions: ComposerAction[]
}

interface TabBarMethods {
  onTabTap(event: WechatMiniprogram.TouchEvent): void
  closeComposer(): void
  noop(): void
  openComposerAction(event: WechatMiniprogram.TouchEvent): void
}

Component<TabBarData, Record<string, never>, TabBarMethods>({
  data: {
    selected: 0,
    showComposer: false,
    tabs: [
      {
        text: '首页',
        pagePath: '/pages/index/index',
        symbol: '印',
      },
      {
        text: '社区',
        pagePath: '/pages/community/index',
        symbol: '社',
      },
      {
        text: '发布',
        pagePath: '/pages/publish/index',
        symbol: '+',
        isAction: true,
      },
      {
        text: '消息',
        pagePath: '/pages/message/index',
        symbol: '信',
      },
      {
        text: '我的',
        pagePath: '/pages/profile/index',
        symbol: '我',
      },
    ],
    composerActions: [
      {
        mode: 'image',
        title: '图文发布',
        summary: '上传书写、刺绣、手作与展陈记录',
        symbol: '图',
      },
      {
        mode: 'video',
        title: '短视频',
        summary: '记录动态过程与现场氛围',
        symbol: '影',
      },
      {
        mode: 'note',
        title: '文字札记',
        summary: '写下今日所学、心绪与话题感想',
        symbol: '札',
      },
    ],
  },
  methods: {
    onTabTap(event) {
      const dataset = event.currentTarget.dataset as {
        index?: string | number
        path?: string
        action?: boolean | string
      }
      const index = Number(dataset.index || 0)
      const path = dataset.path || ''
      const isAction = dataset.action === true || dataset.action === 'true' || index === 2

      if (isAction) {
        this.setData({
          showComposer: !this.data.showComposer,
        })
        return
      }

      if (!path) {
        return
      }

      this.setData({
        selected: index,
        showComposer: false,
      })

      wx.switchTab({ url: path })
    },
    closeComposer() {
      this.setData({
        showComposer: false,
      })
    },
    noop() {},
    openComposerAction(event) {
      const dataset = event.currentTarget.dataset as { mode?: string }
      const mode = dataset.mode || 'image'

      savePublishMode(mode)
      this.setData({
        selected: 2,
        showComposer: false,
      })

      wx.switchTab({ url: '/pages/publish/index' })
    },
  },
})

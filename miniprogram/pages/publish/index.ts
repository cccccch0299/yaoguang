import { readPublishMode, syncTabBar } from '../../utils/tab'

type PublishMode = 'image' | 'video' | 'note'

interface ModeItem {
  mode: PublishMode
  title: string
  summary: string
}

interface DraftItem {
  title: string
  updatedAt: string
  status: string
}

interface PublishData {
  activeMode: PublishMode
  caption: string
  modes: ModeItem[]
  topics: string[]
  drafts: DraftItem[]
}

interface PublishCustom {
  onSwitchMode(event: WechatMiniprogram.TouchEvent): void
  onCaptionInput(event: WechatMiniprogram.CustomEvent<{ value: string }>): void
  onChooseAsset(): void
  onSaveDraft(): void
  onSubmit(): void
}

const normalizeMode = (mode: string): PublishMode => {
  if (mode === 'video' || mode === 'note') {
    return mode
  }

  return 'image'
}

Page<PublishData, PublishCustom>({
  data: {
    activeMode: 'image',
    caption: '',
    modes: [
      {
        mode: 'image',
        title: '图文发布',
        summary: '适合书写过程、刺绣细节与作品展示',
      },
      {
        mode: 'video',
        title: '短视频',
        summary: '适合动态记录、活动现场与教学片段',
      },
      {
        mode: 'note',
        title: '文字札记',
        summary: '适合心得、日签感想与文化评论',
      },
    ],
    topics: ['#今日练字', '#手作共创', '#活动回访', '#故事摘记', '#附码解锁'],
    drafts: [
      {
        title: '今天的练字纸和墨色记录',
        updatedAt: '今天 18:20',
        status: '已保存草稿',
      },
      {
        title: '亲子工坊现场短视频',
        updatedAt: '昨天 21:05',
        status: '待补充封面',
      },
    ],
  },
  onShow() {
    syncTabBar(this, 2)
    this.setData({
      activeMode: normalizeMode(readPublishMode()),
    })
  },
  onSwitchMode(event) {
    const dataset = event.currentTarget.dataset as { mode?: string }

    this.setData({
      activeMode: normalizeMode(dataset.mode || 'image'),
    })
  },
  onCaptionInput(event) {
    this.setData({
      caption: event.detail.value,
    })
  },
  onChooseAsset() {
    wx.showToast({
      title: '示意页，待接入上传能力',
      icon: 'none',
    })
  },
  onSaveDraft() {
    wx.showToast({
      title: '已保存为草稿',
      icon: 'none',
    })
  },
  onSubmit() {
    wx.showToast({
      title: '发布流程待接入',
      icon: 'none',
    })
  },
})

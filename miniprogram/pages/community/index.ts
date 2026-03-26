import { savePublishMode, syncTabBar } from '../../utils/tab'

type FeedMode = 'recommend' | 'latest'

interface PostPreview {
  label: string
  tone: string
}

interface CommunityPost {
  id: number
  author: string
  title: string
  summary: string
  topic: string
  likes: number
  comments: number
  forwards: number
  liked: boolean
  heat: number
  freshness: number
  previews: PostPreview[]
}

interface CommunityData {
  activeFeed: FeedMode
  posts: CommunityPost[]
}

interface CommunityCustom {
  onSwitchFeed(event: WechatMiniprogram.TouchEvent): void
  onToggleLike(event: WechatMiniprogram.TouchEvent): void
  onOpenPublish(): void
}

const sourcePosts: CommunityPost[] = [
  {
    id: 1,
    author: '阿清',
    title: '今天把第一组基础字符练完了',
    summary: '把墨色晕染和临写过程一起记录，发现线条越慢越有呼吸感。',
    topic: '#今日练字',
    likes: 128,
    comments: 24,
    forwards: 8,
    liked: false,
    heat: 92,
    freshness: 68,
    previews: [
      {
        label: '练习纸',
        tone: 'linear-gradient(135deg, #f2efe7 0%, #dfd7c4 100%)',
      },
      {
        label: '墨色',
        tone: 'linear-gradient(135deg, #4d635d 0%, #83988f 100%)',
      },
      {
        label: '笔意',
        tone: 'linear-gradient(135deg, #d8c1a1 0%, #f0e3c6 100%)',
      },
    ],
  },
  {
    id: 2,
    author: '织南',
    title: '刺绣纹样和女书题签的一次拼贴尝试',
    summary: '把布料、线迹和字符放在同一张图里，像是在做一张会呼吸的信笺。',
    topic: '#手作共创',
    likes: 96,
    comments: 18,
    forwards: 11,
    liked: true,
    heat: 88,
    freshness: 72,
    previews: [
      {
        label: '布面',
        tone: 'linear-gradient(135deg, #efe4d0 0%, #d7bb93 100%)',
      },
      {
        label: '针脚',
        tone: 'linear-gradient(135deg, #6a867d 0%, #a0b7ad 100%)',
      },
      {
        label: '题签',
        tone: 'linear-gradient(135deg, #faf8f2 0%, #ebe4d4 100%)',
      },
    ],
  },
  {
    id: 3,
    author: '阿兰',
    title: '昨天去参加了亲子工坊，现场的气氛很温柔',
    summary: '孩子先听故事，再跟着写下自己的小题签，最后一起完成布面拓印。',
    topic: '#活动回访',
    likes: 54,
    comments: 9,
    forwards: 4,
    liked: false,
    heat: 63,
    freshness: 95,
    previews: [
      {
        label: '工坊',
        tone: 'linear-gradient(135deg, #f0e2cc 0%, #e7c693 100%)',
      },
      {
        label: '亲子',
        tone: 'linear-gradient(135deg, #66877f 0%, #90aba1 100%)',
      },
      {
        label: '合影',
        tone: 'linear-gradient(135deg, #f5f3eb 0%, #d7dacb 100%)',
      },
    ],
  },
]

const getPosts = (mode: FeedMode): CommunityPost[] => {
  const list = [...sourcePosts]

  return list.sort((left, right) => {
    if (mode === 'latest') {
      return right.freshness - left.freshness
    }

    return right.heat - left.heat
  })
}

Page<CommunityData, CommunityCustom>({
  data: {
    activeFeed: 'recommend',
    posts: getPosts('recommend'),
  },
  onShow() {
    syncTabBar(this, 1)
  },
  onSwitchFeed(event) {
    const dataset = event.currentTarget.dataset as { mode?: FeedMode }
    const mode = dataset.mode === 'latest' ? 'latest' : 'recommend'

    this.setData({
      activeFeed: mode,
      posts: getPosts(mode),
    })
  },
  onToggleLike(event) {
    const dataset = event.currentTarget.dataset as { id?: number | string }
    const targetId = Number(dataset.id || 0)
    const nextPosts = this.data.posts.map((post) => {
      if (post.id !== targetId) {
        return post
      }

      return {
        ...post,
        liked: !post.liked,
        likes: post.liked ? post.likes - 1 : post.likes + 1,
      }
    })

    this.setData({
      posts: nextPosts,
    })
  },
  onOpenPublish() {
    savePublishMode('image')
    wx.switchTab({
      url: '/pages/publish/index',
    })
  },
})

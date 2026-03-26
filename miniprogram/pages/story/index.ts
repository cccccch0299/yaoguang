interface StoryCard {
  title: string
  summary: string
  meta: string
  type: string
}

interface StoryData {
  featured: StoryCard
  stories: StoryCard[]
}

interface StoryCustom {
  onCollect(): void
}

Page<StoryData, StoryCustom>({
  data: {
    featured: {
      title: '口述档案：从唱本到针脚之间',
      summary: '一段音频、一组图文和一支短视频共同讲述女书如何从生活经验走向今天的数字内容。',
      meta: '8 分钟音频 + 长文',
      type: '推荐',
    },
    stories: [
      {
        title: '人物志：记录一位传承人的教学现场',
        summary: '用细节化叙述呈现课堂、手势与方言讲解，让内容更有在场感。',
        meta: '图文长文',
        type: '人物',
      },
      {
        title: '文化解读：女书为何总和书信、歌谣一起出现',
        summary: '从表达媒介和生活语境切入，让用户理解女书的情感结构。',
        meta: '视频短片',
        type: '解读',
      },
      {
        title: '风物现场：一场研学活动里的山水与布料',
        summary: '把地域风物、工坊体验和人物互动整合为一个可以回访的专题。',
        meta: '图文专题',
        type: '风物',
      },
    ],
  },
  onCollect() {
    wx.showToast({
      title: '示意页，待接入收藏能力',
      icon: 'none',
    })
  },
})

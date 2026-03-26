interface LessonItem {
  title: string
  summary: string
  duration: string
  progress: number
}

interface PracticeItem {
  title: string
  summary: string
}

interface LearningData {
  lessons: LessonItem[]
  practices: PracticeItem[]
}

interface LearningCustom {
  onStartPractice(): void
}

Page<LearningData, LearningCustom>({
  data: {
    lessons: [
      {
        title: '基础笔意入门',
        summary: '通过图文与短视频认识女书字符的起落、提按与节奏。',
        duration: '12 分钟',
        progress: 78,
      },
      {
        title: '常用字符拆解',
        summary: '按主题学习高频字符，适合零基础快速建立识别感。',
        duration: '18 分钟',
        progress: 52,
      },
      {
        title: '日签临写示范',
        summary: '跟着示范完成一张带日期的学习日签，方便打卡回访。',
        duration: '9 分钟',
        progress: 90,
      },
    ],
    practices: [
      {
        title: '生成今日打卡日签',
        summary: '把练习成果和学习感受组合成可分享的专属日签。',
      },
      {
        title: '连续挑战计划',
        summary: '通过 7 日与 21 日目标，稳住预期停留时长与完成率。',
      },
    ],
  },
  onStartPractice() {
    wx.showToast({
      title: '示意页，待接入课程播放',
      icon: 'none',
    })
  },
})

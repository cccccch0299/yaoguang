const TAB_PAGES = new Set<string>([
  '/pages/index/index',
  '/pages/community/index',
  '/pages/publish/index',
  '/pages/message/index',
  '/pages/profile/index',
])

export const openRoute = (url: string): void => {
  if (!url) {
    return
  }

  if (TAB_PAGES.has(url)) {
    wx.switchTab({ url })
    return
  }

  wx.navigateTo({ url })
}

export const syncTabBar = (
  page: WechatMiniprogram.Page.TrivialInstance,
  selected: number,
): void => {
  const tabBar = page.getTabBar
    ? (page.getTabBar() as WechatMiniprogram.Component.TrivialInstance | undefined)
    : undefined

  if (!tabBar) {
    return
  }

  tabBar.setData({
    selected,
    showComposer: false,
  })
}

export const savePublishMode = (mode: string): void => {
  wx.setStorageSync('yaoguang-publish-mode', mode)
}

export const readPublishMode = (): string => {
  const mode = wx.getStorageSync('yaoguang-publish-mode') as string | undefined
  wx.removeStorageSync('yaoguang-publish-mode')
  return mode || 'image'
}

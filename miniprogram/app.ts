App<IAppOption>({
  globalData: {},
  onLaunch() {
    wx.setStorageSync('yaoguang-launch-at', Date.now())
  },
})

/**
 * wot-ui 配置文件
 * 文档: https://wot-ui.cn
 * LLMs.txt: https://wot-ui.cn/llms.txt
 * LLMs-full.txt: https://wot-ui.cn/llms-full.txt
 */

module.exports = {
  // wot-ui 文档 URLs
  docs: {
    main: 'https://wot-ui.cn',
    llms: 'https://wot-ui.cn/llms.txt',
    llmsFull: 'https://wot-ui.cn/llms-full.txt',
    components: 'https://wot-ui.cn/component'
  },

  // CLI 配置
  cli: {
    package: '@wot-ui/cli',
    commands: {
      list: 'wot list',
      info: 'wot info <Component>',
      doc: 'wot doc <Component>',
      demo: 'wot demo <Component> [name]',
      token: 'wot token [Component]',
      changelog: 'wot changelog',
      doctor: 'wot doctor',
      usage: 'wot usage',
      lint: 'wot lint',
      mcp: 'wot mcp'
    }
  },

  // Skills 配置
  skills: {
    install: 'pnpx skills add wot-ui/open-wot',
    available: [
      'wot-ui-v2',
      'wot-ui-cli',
      'wot-ui-unocss-preset-guide',
      'create-wot-ui-theme'
    ]
  },

  // 组件列表 (可通过 wot list 获取完整列表)
  components: [
    'ActionSheet', 'Avatar', 'Backtop', 'Badge', 'Button',
    'Calendar', 'CalendarView', 'Card', 'Cascader', 'Cell',
    'Checkbox', 'Circle', 'Collapse', 'ConfigProvider', 'CountDown',
    'CountTo', 'Curtain', 'DatetimePicker', 'DatetimePickerView',
    'Dialog', 'Divider', 'DropMenu', 'Grid', 'Icon', 'Input',
    'Loading', 'NoticeBar', 'Popup', 'Picker', 'Radio', 'Rate',
    'Search', 'Slider', 'Steps', 'Switch', 'Tabs', 'Tag', 'Toast',
    'Tooltip', 'Upload'
  ]
}

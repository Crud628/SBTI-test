export interface QuizOption {
  text: string;
  scores: Record<string, number>;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "周五晚上，朋友突然约你出去嗨，你的第一反应是？",
    options: [
      {
        text: "秒回「来了来了！」然后开始挑衣服",
        scores: { ENER: 3, FAKE: 1, JOKER: 1 },
      },
      {
        text: "已读不回，假装手机没电",
        scores: { DEAD: 2, SOLO: 2, LAZY: 2 },
      },
      {
        text: "\"都行随你们安排\"",
        scores: { OJBK: 3, MALO: 1 },
      },
      {
        text: "虽然不想去但还是答应了，怕别人不开心",
        scores: { SWEET: 2, ATM: 2, FAKE: 1 },
      },
    ],
  },
  {
    id: 2,
    question: "老板在群里发了一条明显不合理的指令，你会？",
    options: [
      {
        text: "直接怼回去：\"这不合理吧？\"",
        scores: { SHIT: 3, COOL: 1 },
      },
      {
        text: "默默截图发到吐槽群里",
        scores: { JOKER: 2, SOLO: 1, MALO: 1 },
      },
      {
        text: "算了吧，反正工资照发",
        scores: { OJBK: 2, DEAD: 2, LAZY: 1 },
      },
      {
        text: "觉得是不是自己理解有问题",
        scores: { IMSB: 3, SWEET: 1 },
      },
    ],
  },
  {
    id: 3,
    question: "深夜emo的时候，你通常会？",
    options: [
      {
        text: "发一条朋友圈，3分钟后秒删",
        scores: { JOKER: 2, CRY: 2 },
      },
      {
        text: "自己默默消化，谁都不说",
        scores: { SOLO: 3, COOL: 1 },
      },
      {
        text: "感觉也没那么难过，刷刷短视频就过去了",
        scores: { DEAD: 2, OJBK: 2 },
      },
      {
        text: "找个人倾诉，顺便哭一场",
        scores: { CRY: 3, SWEET: 1 },
      },
    ],
  },
  {
    id: 4,
    question: "朋友聚餐AA制，你发现自己多付了50块，你会？",
    options: [
      {
        text: "算了算了无所谓",
        scores: { ATM: 2, OJBK: 2 },
      },
      {
        text: "直接说：\"你们少转了，重新算\"",
        scores: { SHIT: 2, COOL: 2 },
      },
      {
        text: "不好意思提，下次少吃点找补回来",
        scores: { IMSB: 2, FAKE: 2 },
      },
      {
        text: "主动说\"没事我请了\"",
        scores: { ATM: 3, MUM: 1 },
      },
    ],
  },
  {
    id: 5,
    question: "如果你有一整天完全自由的时间，你会？",
    options: [
      {
        text: "躺在床上刷手机直到天黑",
        scores: { LAZY: 3, MALO: 1 },
      },
      {
        text: "约一堆人出去浪",
        scores: { ENER: 3, JOKER: 1 },
      },
      {
        text: "独自去咖啡店坐一下午",
        scores: { SOLO: 2, COOL: 2 },
      },
      {
        text: "先把朋友的忙帮完再说",
        scores: { MUM: 2, ATM: 2, SWEET: 1 },
      },
    ],
  },
  {
    id: 6,
    question: "有人夸你\"你今天好好看\"，你的内心OS是？",
    options: [
      {
        text: "\"谢谢，我知道\"（优雅微笑）",
        scores: { SEXY: 3, COOL: 1 },
      },
      {
        text: "\"别骂了别骂了\"（假装谦虚但心里很爽）",
        scores: { FAKE: 2, JOKER: 2 },
      },
      {
        text: "\"是不是在讽刺我？我今天明明很丑\"",
        scores: { IMSB: 3 },
      },
      {
        text: "\"嗯……那也还好吧\"",
        scores: { DEAD: 2, OJBK: 2 },
      },
    ],
  },
  {
    id: 7,
    question: "团建要求每个人表演节目，轮到你了，你会？",
    options: [
      {
        text: "第一个跳出来嗨翻全场",
        scores: { ENER: 2, JOKER: 2 },
      },
      {
        text: "磨磨蹭蹭装肚子疼逃掉",
        scores: { LAZY: 2, SOLO: 1, MALO: 2 },
      },
      {
        text: "硬着头皮上，表演完觉得自己丢人死了",
        scores: { IMSB: 2, CRY: 1, FAKE: 1 },
      },
      {
        text: "站起来说\"我来给大家讲个鬼故事\"然后开始吐槽公司",
        scores: { SHIT: 3, COOL: 1 },
      },
    ],
  },
  {
    id: 8,
    question: "你最怕别人对你说哪句话？",
    options: [
      {
        text: "\"你怎么又这样\"——怕被否定",
        scores: { IMSB: 2, CRY: 2 },
      },
      {
        text: "\"快来帮个忙\"——怕被麻烦",
        scores: { LAZY: 2, DEAD: 1, MALO: 2 },
      },
      {
        text: "\"你变了\"——怕人设崩塌",
        scores: { FAKE: 3, JOKER: 1 },
      },
      {
        text: "我无所谓，爱说啥说啥",
        scores: { OJBK: 2, SHIT: 2, SEXY: 1 },
      },
    ],
  },
  {
    id: 9,
    question: "室友/同事忘带伞，外面下大暴雨，你会？",
    options: [
      {
        text: "把自己的伞给TA，自己淋雨回去",
        scores: { ATM: 2, MUM: 2, SWEET: 1 },
      },
      {
        text: "\"要不咱一起等等？\"然后聊聊天",
        scores: { SWEET: 2, ENER: 1, MUM: 1 },
      },
      {
        text: "\"那你加油吧\"然后撑伞走了",
        scores: { SHIT: 2, COOL: 2 },
      },
      {
        text: "你自己也没带伞，但你不在乎，直接冲",
        scores: { MALO: 2, OJBK: 1, ENER: 1 },
      },
    ],
  },
  {
    id: 10,
    question: "关于努力和上进这件事，你的态度是？",
    options: [
      {
        text: "卷是不可能卷的，活着就行",
        scores: { MALO: 3, LAZY: 2 },
      },
      {
        text: "嘴上说躺平，暗地里偷偷努力",
        scores: { FAKE: 2, IMSB: 1, SOLO: 1 },
      },
      {
        text: "努力了也没用，这世界就是不公平",
        scores: { SHIT: 2, DEAD: 2 },
      },
      {
        text: "加油！冲冲冲！每天都在进步！",
        scores: { ENER: 2, MUM: 1, SWEET: 1 },
      },
    ],
  },
  {
    id: 11,
    question: "如果你的人生是一部电影，它的类型最可能是？",
    options: [
      {
        text: "悲喜剧——笑着笑着就哭了",
        scores: { JOKER: 3, CRY: 1 },
      },
      {
        text: "纪录片——平淡无奇地记录日常",
        scores: { DEAD: 2, LAZY: 1, OJBK: 1 },
      },
      {
        text: "黑色幽默——荒诞又真实",
        scores: { SHIT: 2, SOLO: 1, MALO: 1 },
      },
      {
        text: "偶像剧——自带滤镜和BGM",
        scores: { SEXY: 3, ENER: 1 },
      },
    ],
  },
  {
    id: 12,
    question: "最后一题：你觉得这个测试？",
    options: [
      {
        text: "好准！赶紧截图发朋友圈！",
        scores: { ENER: 1, CRY: 1, SWEET: 1, JOKER: 1 },
      },
      {
        text: "就这？一般般吧",
        scores: { COOL: 2, OJBK: 2 },
      },
      {
        text: "这啥啊，纯属扯淡",
        scores: { SHIT: 3 },
      },
      {
        text: "无所谓，反正闲着也是闲着",
        scores: { MALO: 2, DEAD: 1, LAZY: 2 },
      },
    ],
  },
];

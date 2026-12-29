// 由 13 册冀教版教材 PDF（三年级上~九年级上）单元词汇表提取生成
// 包含：2套学段汇总 + 13套分册汇总 + 82套分单元词表（共97套）
export interface Jijiao2022UnitDef {
  id: string;
  name: string;
  grade: '小学' | '初中';
  unit: string;
  pairs: Array<[string, string]>;
}

export const JIJIAO_2022_LISTS: Jijiao2022UnitDef[] = [
  {
    "id": "builtin-jj2022-elem-all",
    "name": "冀教版小学汇总（3-6年级）",
    "grade": "小学",
    "unit": "三年级起点 3-6 年级新课标汇总",
    "pairs": [
      [
        "hello",
        "喂；你好"
      ],
      [
        "hi",
        "嗨；你好"
      ],
      [
        "I",
        "我"
      ],
      [
        "name",
        "名字"
      ],
      [
        "fine",
        "健康的"
      ],
      [
        "goodbye",
        "再见"
      ],
      [
        "bye",
        "再见"
      ],
      [
        "morning",
        "早上"
      ],
      [
        "thank",
        "谢谢，感谢（某人）"
      ],
      [
        "nice",
        "令人愉快的"
      ],
      [
        "meet",
        "遇见"
      ],
      [
        "school",
        "学校"
      ],
      [
        "playground",
        "操场"
      ],
      [
        "library",
        "图书馆"
      ],
      [
        "classroom",
        "教室"
      ],
      [
        "tidy",
        "整洁的；整理"
      ],
      [
        "letter",
        "字母"
      ],
      [
        "yes",
        "是的"
      ],
      [
        "colour",
        "颜色"
      ],
      [
        "red",
        "红色；红色的"
      ],
      [
        "yellow",
        "黄色；黄色的"
      ],
      [
        "blue",
        "蓝色；蓝色的"
      ],
      [
        "orange",
        "橙色；橙色的"
      ],
      [
        "green",
        "绿色；绿色的"
      ],
      [
        "friend",
        "朋友"
      ],
      [
        "her",
        "她的"
      ],
      [
        "his",
        "他的"
      ],
      [
        "one",
        "一"
      ],
      [
        "pencil box",
        "铅笔盒"
      ],
      [
        "two",
        "二"
      ],
      [
        "pen",
        "钢笔"
      ],
      [
        "three",
        "三"
      ],
      [
        "ruler",
        "直尺"
      ],
      [
        "four",
        "四"
      ],
      [
        "pencil",
        "铅笔"
      ],
      [
        "five",
        "五"
      ],
      [
        "book",
        "书"
      ],
      [
        "black",
        "黑色；黑色的"
      ],
      [
        "in",
        "在……内"
      ],
      [
        "under",
        "在……下面"
      ],
      [
        "on",
        "在……上"
      ],
      [
        "chair",
        "椅子"
      ],
      [
        "she",
        "她"
      ],
      [
        "he",
        "他"
      ],
      [
        "we",
        "我们"
      ],
      [
        "six",
        "六"
      ],
      [
        "seven",
        "七"
      ],
      [
        "eight",
        "八"
      ],
      [
        "nine",
        "九"
      ],
      [
        "ten",
        "十"
      ],
      [
        "head",
        "头；头部"
      ],
      [
        "body",
        "身体"
      ],
      [
        "leg",
        "腿"
      ],
      [
        "foot",
        "脚"
      ],
      [
        "arm",
        "手臂"
      ],
      [
        "hand",
        "手"
      ],
      [
        "face",
        "脸"
      ],
      [
        "eye",
        "眼睛"
      ],
      [
        "nose",
        "鼻子"
      ],
      [
        "have",
        "有"
      ],
      [
        "ear",
        "耳朵"
      ],
      [
        "mouth",
        "嘴；口"
      ],
      [
        "hair",
        "头发"
      ],
      [
        "OK",
        "好；行"
      ],
      [
        "big",
        "大的"
      ],
      [
        "tail",
        "尾巴"
      ],
      [
        "short",
        "短的；个子矮的"
      ],
      [
        "small",
        "小的"
      ],
      [
        "long",
        "长的"
      ],
      [
        "family",
        "家庭"
      ],
      [
        "father",
        "父亲"
      ],
      [
        "teacher",
        "老师"
      ],
      [
        "mother",
        "母亲"
      ],
      [
        "doctor",
        "医生"
      ],
      [
        "sister",
        "姐姐；妹妹"
      ],
      [
        "happy",
        "快乐的；幸福的"
      ],
      [
        "student",
        "学生"
      ],
      [
        "brother",
        "哥哥；弟弟"
      ],
      [
        "bus driver",
        "公共汽车司机"
      ],
      [
        "worker",
        "工人"
      ],
      [
        "love",
        "爱"
      ],
      [
        "cook",
        "烹饪；厨师"
      ],
      [
        "work",
        "劳动；工作"
      ],
      [
        "play",
        "玩"
      ],
      [
        "look",
        "看"
      ],
      [
        "tall",
        "高的"
      ],
      [
        "farmer",
        "农民；农人"
      ],
      [
        "like",
        "喜欢"
      ],
      [
        "apple",
        "苹果"
      ],
      [
        "rice",
        "米饭"
      ],
      [
        "you",
        "你；你们"
      ],
      [
        "vegetable",
        "蔬菜"
      ],
      [
        "meat",
        "肉"
      ],
      [
        "food",
        "食物"
      ],
      [
        "fruit",
        "水果"
      ],
      [
        "banana",
        "香蕉"
      ],
      [
        "grape",
        "葡萄"
      ],
      [
        "eleven",
        "十一"
      ],
      [
        "twelve",
        "十二"
      ],
      [
        "bread",
        "面包"
      ],
      [
        "my",
        "我的"
      ],
      [
        "favourite",
        "特别喜爱的；特别喜爱的事物"
      ],
      [
        "chicken",
        "鸡肉"
      ],
      [
        "fish",
        "鱼肉；鱼"
      ],
      [
        "breakfast",
        "早餐"
      ],
      [
        "egg",
        "鸡蛋"
      ],
      [
        "juice",
        "果汁"
      ],
      [
        "milk",
        "牛奶"
      ],
      [
        "lunch",
        "午餐"
      ],
      [
        "hungry",
        "饥饿的"
      ],
      [
        "noodle",
        "面条"
      ],
      [
        "water",
        "水"
      ],
      [
        "eat",
        "吃"
      ],
      [
        "drink",
        "喝"
      ],
      [
        "soup",
        "汤"
      ],
      [
        "dinner",
        "正餐；晚餐"
      ],
      [
        "good",
        "好的"
      ],
      [
        "get up",
        "起床"
      ],
      [
        "make my bed",
        "整理床铺"
      ],
      [
        "wash",
        "洗"
      ],
      [
        "evening",
        "晚上；傍晚"
      ],
      [
        "do",
        "做；干"
      ],
      [
        "schoolbag",
        "书包"
      ],
      [
        "put",
        "放；置"
      ],
      [
        "clean",
        "干净的；打扫"
      ],
      [
        "room",
        "房间"
      ],
      [
        "sock",
        "短袜"
      ],
      [
        "farm",
        "农场"
      ],
      [
        "river",
        "河；江"
      ],
      [
        "see",
        "看见"
      ],
      [
        "horse",
        "马"
      ],
      [
        "cow",
        "奶牛"
      ],
      [
        "pig",
        "猪"
      ],
      [
        "rabbit",
        "兔"
      ],
      [
        "sheep",
        "绵羊；羊（复数sheep）"
      ],
      [
        "duck",
        "鸭"
      ],
      [
        "bird",
        "鸟"
      ],
      [
        "tree",
        "树；树木"
      ],
      [
        "thirteen",
        "十三"
      ],
      [
        "fourteen",
        "十四"
      ],
      [
        "fifteen",
        "十五"
      ],
      [
        "sixteen",
        "十六"
      ],
      [
        "seventeen",
        "十七"
      ],
      [
        "eighteen",
        "十八"
      ],
      [
        "nineteen",
        "十九"
      ],
      [
        "twenty",
        "二十"
      ],
      [
        "animal",
        "动物"
      ],
      [
        "many",
        "许多"
      ],
      [
        "zoo",
        "动物园"
      ],
      [
        "panda",
        "熊猫"
      ],
      [
        "it",
        "它"
      ],
      [
        "white",
        "白色（的）"
      ],
      [
        "elephant",
        "象"
      ],
      [
        "tiger",
        "老虎"
      ],
      [
        "bear",
        "熊"
      ],
      [
        "monkey",
        "猴子"
      ],
      [
        "plant",
        "植物"
      ],
      [
        "cute",
        "可爱的"
      ],
      [
        "its",
        "它的"
      ],
      [
        "can",
        "能；会"
      ],
      [
        "swim",
        "游泳"
      ],
      [
        "day",
        "一天；一日"
      ],
      [
        "week",
        "周；星期"
      ],
      [
        "Monday",
        "星期一"
      ],
      [
        "Tuesday",
        "星期二"
      ],
      [
        "Wednesday",
        "星期三"
      ],
      [
        "Thursday",
        "星期四"
      ],
      [
        "Friday",
        "星期五"
      ],
      [
        "Saturday",
        "星期六"
      ],
      [
        "Sunday",
        "星期日"
      ],
      [
        "time",
        "时间"
      ],
      [
        "thirty",
        "三十"
      ],
      [
        "forty",
        "四十"
      ],
      [
        "ball",
        "球"
      ],
      [
        "dog",
        "狗"
      ],
      [
        "at",
        "在"
      ],
      [
        "early",
        "提早的"
      ],
      [
        "music",
        "音乐"
      ],
      [
        "art",
        "美术"
      ],
      [
        "next to",
        "紧邻"
      ],
      [
        "computer",
        "电脑"
      ],
      [
        "subject",
        "学科"
      ],
      [
        "class",
        "课；班"
      ],
      [
        "Chinese",
        "汉语；中文"
      ],
      [
        "maths",
        "数学"
      ],
      [
        "PE",
        "体育"
      ],
      [
        "English",
        "英语"
      ],
      [
        "science",
        "科学"
      ],
      [
        "interesting",
        "有趣的"
      ],
      [
        "has",
        "进行（活动）（have第三人称单数形式）"
      ],
      [
        "with",
        "和"
      ],
      [
        "today",
        "今天"
      ],
      [
        "what",
        "什么；多么"
      ],
      [
        "your",
        "你的"
      ],
      [
        "afternoon",
        "下午"
      ],
      [
        "run",
        "跑"
      ],
      [
        "walk",
        "走"
      ],
      [
        "there",
        "在那里"
      ],
      [
        "please",
        "请"
      ],
      [
        "keep",
        "保持"
      ],
      [
        "grass",
        "草"
      ],
      [
        "quiet",
        "安静的"
      ],
      [
        "no",
        "禁止；没有"
      ],
      [
        "write",
        "写"
      ],
      [
        "stand",
        "站立"
      ],
      [
        "help",
        "帮助"
      ],
      [
        "go",
        "走；去"
      ],
      [
        "talk",
        "谈话；说话"
      ],
      [
        "not",
        "不，没有"
      ],
      [
        "read",
        "读"
      ],
      [
        "us",
        "我们（we的宾格）"
      ],
      [
        "jump",
        "跳"
      ],
      [
        "wait",
        "等待"
      ],
      [
        "sport",
        "体育运动"
      ],
      [
        "basketball",
        "篮球运动；篮球"
      ],
      [
        "football",
        "足球运动；足球"
      ],
      [
        "ping-pong",
        "乒乓球运动"
      ],
      [
        "they",
        "他们；她们；它们"
      ],
      [
        "first",
        "第一"
      ],
      [
        "second",
        "第二"
      ],
      [
        "very",
        "非常"
      ],
      [
        "now",
        "现在"
      ],
      [
        "who",
        "谁"
      ],
      [
        "hospital",
        "医院"
      ],
      [
        "nurse",
        "护士"
      ],
      [
        "job",
        "工作"
      ],
      [
        "kind",
        "种类；友好的"
      ],
      [
        "learn",
        "学习"
      ],
      [
        "police",
        "警察部门；警方"
      ],
      [
        "fire",
        "火"
      ],
      [
        "call",
        "打电话叫；大声呼叫"
      ],
      [
        "here",
        "在这里"
      ],
      [
        "look for",
        "寻找"
      ],
      [
        "be",
        "(am, is, are) 是"
      ],
      [
        "a",
        "(an) 一（个）"
      ],
      [
        "because",
        "因为"
      ],
      [
        "photo",
        "照片"
      ],
      [
        "how",
        "多少；怎样"
      ],
      [
        "grandfather",
        "（外）祖父grandmother（外）祖母 50"
      ],
      [
        "aunt",
        "婶母；舅母；伯母；姑母；姨母"
      ],
      [
        "uncle",
        "叔父；舅父；伯父；姑父；姨父"
      ],
      [
        "baby",
        "婴儿"
      ],
      [
        "cousin",
        "同辈表亲（或堂亲）"
      ],
      [
        "birthday",
        "生日"
      ],
      [
        "whose",
        "（用于问句）谁的"
      ],
      [
        "candle",
        "蜡烛"
      ],
      [
        "fifty",
        "五十"
      ],
      [
        "sixty",
        "六十"
      ],
      [
        "seventy",
        "七十"
      ],
      [
        "eighty",
        "八十"
      ],
      [
        "cake",
        "蛋糕"
      ],
      [
        "wish",
        "祝愿；心愿"
      ],
      [
        "garden",
        "花园；菜园"
      ],
      [
        "old",
        "（多少）岁；老的"
      ],
      [
        "me",
        "我（I的宾格）"
      ],
      [
        "live",
        "居住"
      ],
      [
        "near",
        "在……附近"
      ],
      [
        "beside",
        "在旁边"
      ],
      [
        "from",
        "离；从"
      ],
      [
        "come",
        "来"
      ],
      [
        "sun",
        "太阳"
      ],
      [
        "hot",
        "热的"
      ],
      [
        "and",
        "和"
      ],
      [
        "rain",
        "雨"
      ],
      [
        "snow",
        "雪"
      ],
      [
        "cold",
        "寒冷的；冷的"
      ],
      [
        "feel",
        "觉得；感到"
      ],
      [
        "sad",
        "难过的"
      ],
      [
        "too",
        "也；太"
      ],
      [
        "strong",
        "强壮的；强劲的"
      ],
      [
        "winter",
        "冬天"
      ],
      [
        "warm",
        "温暖的"
      ],
      [
        "spring",
        "春天"
      ],
      [
        "summer",
        "夏天"
      ],
      [
        "autumn",
        "秋天"
      ],
      [
        "weather",
        "天气"
      ],
      [
        "rainy",
        "阴雨的；多雨的"
      ],
      [
        "windy",
        "风大的；多风的"
      ],
      [
        "snowy",
        "下雪多的"
      ],
      [
        "cloudy",
        "多云的；阴天的"
      ],
      [
        "sunny",
        "阳光充足的"
      ],
      [
        "clothes",
        "衣服"
      ],
      [
        "wear",
        "穿；戴"
      ],
      [
        "umbrella",
        "雨伞"
      ],
      [
        "shorts",
        "短裤T-shirt T恤衫 16"
      ],
      [
        "shirt",
        "衬衫"
      ],
      [
        "cap",
        "便帽"
      ],
      [
        "coat",
        "大衣；外套"
      ],
      [
        "trousers",
        "裤子"
      ],
      [
        "shoe",
        "鞋"
      ],
      [
        "much",
        "许多"
      ],
      [
        "lovely",
        "美丽的"
      ],
      [
        "dress",
        "连衣裙"
      ],
      [
        "cool",
        "凉爽的；酷的"
      ],
      [
        "but",
        "但；然而"
      ],
      [
        "sweater",
        "套头毛衣"
      ],
      [
        "season",
        "季节"
      ],
      [
        "year",
        "年"
      ],
      [
        "new",
        "新的"
      ],
      [
        "month",
        "月份"
      ],
      [
        "March",
        "三月"
      ],
      [
        "April",
        "四月"
      ],
      [
        "May",
        "五月"
      ],
      [
        "June",
        "六月"
      ],
      [
        "July",
        "七月"
      ],
      [
        "August",
        "八月"
      ],
      [
        "September",
        "九月"
      ],
      [
        "October",
        "十月"
      ],
      [
        "November",
        "十一月"
      ],
      [
        "December",
        "十二月"
      ],
      [
        "January",
        "一月"
      ],
      [
        "February",
        "二月"
      ],
      [
        "fly",
        "放飞；飞"
      ],
      [
        "kite",
        "风筝"
      ],
      [
        "when",
        "什么时候"
      ],
      [
        "New Year’s Day",
        "元旦"
      ],
      [
        "or",
        "或者"
      ],
      [
        "child",
        "儿童；小孩（复数children）"
      ],
      [
        "Children’s Day",
        "儿童节"
      ],
      [
        "sing",
        "唱（歌）"
      ],
      [
        "street",
        "大街；街道"
      ],
      [
        "will",
        "（谈及将来）；（表示愿意）愿，要"
      ],
      [
        "party",
        "聚会"
      ],
      [
        "song",
        "歌曲"
      ],
      [
        "park",
        "公园"
      ],
      [
        "supermarket",
        "超市"
      ],
      [
        "cinema",
        "电影院"
      ],
      [
        "behind",
        "在……的后面"
      ],
      [
        "film",
        "电影"
      ],
      [
        "front",
        "前面"
      ],
      [
        "in front of",
        "在……前面"
      ],
      [
        "between",
        "在……中间"
      ],
      [
        "turn right",
        "向右转"
      ],
      [
        "right",
        "（向）右边；右边的"
      ],
      [
        "left",
        "（向）左边；左边的"
      ],
      [
        "then",
        "然后"
      ],
      [
        "safe",
        "安全的"
      ],
      [
        "by",
        "（表示方式）"
      ],
      [
        "bus",
        "公共汽车"
      ],
      [
        "on foot",
        "步行"
      ],
      [
        "car",
        "小汽车"
      ],
      [
        "bike",
        "自行车"
      ],
      [
        "taxi",
        "出租汽车"
      ],
      [
        "wait for",
        "等……"
      ],
      [
        "careful",
        "小心"
      ],
      [
        "driver",
        "司机"
      ],
      [
        "stop",
        "停止；车站"
      ],
      [
        "should",
        "应该"
      ],
      [
        "back",
        "后面的"
      ],
      [
        "want",
        "想要"
      ],
      [
        "some",
        "一些（通常用于肯定句）"
      ],
      [
        "paper-cut",
        "剪纸"
      ],
      [
        "cut",
        "剪成；切；割"
      ],
      [
        "cut out",
        "（从纸上）剪裁出"
      ],
      [
        "paper",
        "纸"
      ],
      [
        "beautiful",
        "美丽的；美好的"
      ],
      [
        "any",
        "任何的（通常用于否定句和疑问句）"
      ],
      [
        "fan",
        "爱好者；风扇"
      ],
      [
        "watch",
        "观看"
      ],
      [
        "every",
        "每一个"
      ],
      [
        "also",
        "也"
      ],
      [
        "piano",
        "钢琴"
      ],
      [
        "game",
        "游戏；运动；比赛"
      ],
      [
        "easy",
        "容易的"
      ],
      [
        "difficult",
        "困难的"
      ],
      [
        "boat",
        "船"
      ],
      [
        "begin",
        "开始"
      ],
      [
        "hard",
        "努力地；难做的"
      ],
      [
        "their",
        "他们的；她们的；它们的"
      ],
      [
        "sit",
        "坐"
      ],
      [
        "slowly",
        "缓慢地"
      ],
      [
        "listen",
        "（注意地）听；倾听"
      ],
      [
        "listen to",
        "听"
      ],
      [
        "exercise",
        "锻炼"
      ],
      [
        "hour",
        "小时"
      ],
      [
        "always",
        "总是；每次都是"
      ],
      [
        "never",
        "从不"
      ],
      [
        "sometimes",
        "有时"
      ],
      [
        "often",
        "时常；常常"
      ],
      [
        "healthy",
        "健康的"
      ],
      [
        "sleep",
        "睡觉"
      ],
      [
        "wall",
        "墙"
      ],
      [
        "TV",
        "电视"
      ],
      [
        "o’clock",
        "（表示整点）……点钟"
      ],
      [
        "bed",
        "床"
      ],
      [
        "where",
        "在哪里"
      ],
      [
        "map",
        "地图"
      ],
      [
        "world",
        "世界"
      ],
      [
        "China",
        "中国"
      ],
      [
        "Canada",
        "加拿大"
      ],
      [
        "the US",
        "美国"
      ],
      [
        "the UK",
        "英国"
      ],
      [
        "of",
        "属于（某物）"
      ],
      [
        "speak",
        "会说；说话"
      ],
      [
        "star",
        "星"
      ],
      [
        "so",
        "如此；很；因此"
      ],
      [
        "travel",
        "旅行"
      ],
      [
        "them",
        "他们；她们；它们（宾格）"
      ],
      [
        "famous",
        "著名的"
      ],
      [
        "place",
        "地方；场所"
      ],
      [
        "picture",
        "照片；图画"
      ],
      [
        "people",
        "人；人们"
      ],
      [
        "city",
        "城市"
      ],
      [
        "which",
        "哪一个；哪一些"
      ],
      [
        "know",
        "知道；了解"
      ],
      [
        "was",
        "是（am和is的过去式）"
      ],
      [
        "were",
        "是（are的过去式）"
      ],
      [
        "clever",
        "聪明的"
      ],
      [
        "ago",
        "以前"
      ],
      [
        "show",
        "展示；给……看"
      ],
      [
        "train",
        "火车"
      ],
      [
        "fast",
        "快的"
      ],
      [
        "saw",
        "看见（see的过去式）"
      ],
      [
        "lake",
        "湖"
      ],
      [
        "hill",
        "小山；山丘"
      ],
      [
        "had",
        "经历；有（have的过去式）"
      ],
      [
        "hometown",
        "家乡"
      ],
      [
        "house",
        "房子"
      ],
      [
        "these",
        "这些"
      ],
      [
        "wonderful",
        "令人高兴的；精彩的"
      ],
      [
        "holiday",
        "假期；假日"
      ],
      [
        "did",
        "做，干；（构成否定句和疑问句）（do的过去式）"
      ],
      [
        "went",
        "去；走（go的过去式）"
      ],
      [
        "get",
        "到达"
      ],
      [
        "plane",
        "飞机"
      ],
      [
        "about",
        "大约；左右；关于"
      ],
      [
        "hundred",
        "一百"
      ],
      [
        "clock",
        "时钟"
      ],
      [
        "ate",
        "吃（eat的过去式）"
      ],
      [
        "sorry",
        "对不起，不好意思(道歉时用)"
      ],
      [
        "dance",
        "跳舞"
      ],
      [
        "down",
        "向下；朝下；沿着"
      ],
      [
        "up",
        "向上；在上面"
      ],
      [
        "look out of",
        "从……向外看"
      ],
      [
        "look at",
        "看(某人或某物)"
      ],
      [
        "boy",
        "男孩"
      ],
      [
        "girl",
        "女孩"
      ],
      [
        "draw",
        "画"
      ],
      [
        "woman",
        "女人"
      ],
      [
        "cry",
        "哭；哭泣；喊叫"
      ],
      [
        "man",
        "男人"
      ],
      [
        "tea",
        "茶"
      ],
      [
        "candy",
        "糖果"
      ],
      [
        "women",
        "女人( woman 的复数形式)"
      ],
      [
        "men",
        "男人( man 的复数形式)"
      ],
      [
        "say",
        "说"
      ],
      [
        "worry",
        "担心；担忧"
      ],
      [
        "take",
        "乘坐；买下；拍照"
      ],
      [
        "take a picture",
        "拍照"
      ],
      [
        "tired",
        "疲劳的；累的"
      ],
      [
        "afraid",
        "害怕，畏惧"
      ],
      [
        "for",
        "为……；给……"
      ],
      [
        "busy",
        "忙碌的"
      ],
      [
        "mum",
        "妈妈(非正式用语)"
      ],
      [
        "dad",
        "爸爸(非正式用语)"
      ],
      [
        "dear",
        "亲爱的"
      ],
      [
        "turn",
        "转向；转弯"
      ],
      [
        "wrong",
        "错误的"
      ],
      [
        "email",
        "电子邮件"
      ],
      [
        "idea",
        "想法；主意"
      ],
      [
        "use",
        "使用；利用"
      ],
      [
        "story",
        "故事"
      ],
      [
        "yesterday",
        "昨天"
      ],
      [
        "night",
        "夜晚，晚上"
      ],
      [
        "bought",
        "买( buy 的过去式)"
      ],
      [
        "money",
        "钱"
      ],
      [
        "buy",
        "买（过去式bought）"
      ],
      [
        "gift",
        "礼物"
      ],
      [
        "give",
        "给"
      ],
      [
        "doll",
        "玩偶；玩具"
      ],
      [
        "this",
        "这，这个"
      ],
      [
        "that",
        "那，那个"
      ],
      [
        "box",
        "盒"
      ],
      [
        "cup",
        "杯子"
      ],
      [
        "open",
        "开；打开"
      ],
      [
        "make",
        "使得；做"
      ],
      [
        "Mrs",
        "太太，夫人"
      ],
      [
        "before",
        "在……前"
      ],
      [
        "find",
        "找到；发现（过去式found）"
      ],
      [
        "take off",
        "摘掉；脱下（衣服）"
      ],
      [
        "off",
        "（用以表示除去了某物）"
      ],
      [
        "why",
        "为什么"
      ],
      [
        "home",
        "家；住所"
      ],
      [
        "those",
        "那些"
      ],
      [
        "Mr",
        "先生"
      ],
      [
        "ill",
        "有病；不舒服"
      ],
      [
        "Miss",
        "（学生对女老师的称呼）；女士"
      ],
      [
        "share",
        "分享"
      ],
      [
        "glass",
        "玻璃；玻璃杯"
      ],
      [
        "young",
        "幼小的；年轻的"
      ],
      [
        "after",
        "一个接着一个；在……后"
      ],
      [
        "turn off",
        "关掉"
      ],
      [
        "light",
        "灯；点燃"
      ],
      [
        "bring",
        "带来"
      ],
      [
        "card",
        "贺卡；卡片"
      ],
      [
        "top",
        "顶端；顶部"
      ],
      [
        "welcome",
        "欢迎"
      ],
      [
        "dress up",
        "穿上盛装"
      ],
      [
        "tomato",
        "番茄；西红柿"
      ],
      [
        "shop",
        "商店；购物"
      ],
      [
        "tomorrow",
        "明天"
      ],
      [
        "put up",
        "张贴"
      ],
      [
        "sea",
        "海洋"
      ],
      [
        "wake",
        "醒"
      ],
      [
        "wake up",
        "醒来"
      ],
      [
        "door",
        "门"
      ],
      [
        "lion",
        "狮"
      ],
      [
        "visit",
        "拜访"
      ],
      [
        "try",
        "试；尝试"
      ],
      [
        "heavy",
        "重的"
      ],
      [
        "ask",
        "问"
      ],
      [
        "answer",
        "回答；答案"
      ],
      [
        "policeman",
        "警察"
      ],
      [
        "bad",
        "有害的；糟糕的"
      ],
      [
        "next",
        "紧接着；下一个的"
      ],
      [
        "minute",
        "分(钟)"
      ],
      [
        "high",
        "高；高的；在高处"
      ],
      [
        "close",
        "关；关闭；合上"
      ],
      [
        "angry",
        "发怒的；生气的"
      ],
      [
        "ship",
        "船；舰"
      ],
      [
        "tell",
        "告诉；讲述"
      ],
      [
        "late",
        "晚的；迟到的"
      ],
      [
        "all",
        "全部；所有的"
      ],
      [
        "good-bye",
        "再见"
      ],
      [
        "hear",
        "听见；听到"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-junior-all",
    "name": "冀教版初中汇总（7-9年级）",
    "grade": "初中",
    "unit": "三年级起点 7-9 年级新课标汇总",
    "pairs": [
      [
        "same",
        "adj. 相同的；同一的"
      ],
      [
        "everyone",
        "pron. 每人；人人"
      ],
      [
        "around",
        "adv. 四周；大约；prep. 围绕；到处"
      ],
      [
        "building",
        "n. 楼房；建筑物"
      ],
      [
        "borrow",
        "v. 借；借用"
      ],
      [
        "lab",
        "n. （=laboratory）实验室"
      ],
      [
        "together",
        "adv. 一起；共同"
      ],
      [
        "join",
        "v. 加入；参加；连接"
      ],
      [
        "fun",
        "n. 乐趣；玩笑；adj. 有趣的"
      ],
      [
        "date",
        "n. 日期；约会"
      ],
      [
        "p.m.",
        "abbr. 下午；午后"
      ],
      [
        "grade",
        "n. 年级；等级；程度"
      ],
      [
        "other",
        "adj. & pron. 另外；其他"
      ],
      [
        "enjoy",
        "v. 喜爱；欣赏；享受"
      ],
      [
        "language",
        "n. 语言"
      ],
      [
        "culture",
        "n. 文化，文明"
      ],
      [
        "both",
        "det. & pron. ……和……都；两个都"
      ],
      [
        "amazing",
        "adj. 令人惊奇的"
      ],
      [
        "true",
        "adj. 确实的；真正的"
      ],
      [
        "tip",
        "n. 提示；指点；端；小费"
      ],
      [
        "example",
        "n. 例子；典型( Ⅰ )"
      ],
      [
        "meaning",
        "n. 意义；含义"
      ],
      [
        "mean",
        "v. 意思是；意味着"
      ],
      [
        "more",
        "det. & pron. 更多的；adv. 更；更多"
      ],
      [
        "only",
        "adv. 只有；仅仅；adj. 唯一的；仅有的"
      ],
      [
        "than",
        "prep. & conj. 比"
      ],
      [
        "million",
        "num. 一百万"
      ],
      [
        "level",
        "n. 水平；标准；级别"
      ],
      [
        "therein",
        "adv. 在那里，在其中"
      ],
      [
        "even",
        "adv. 甚至"
      ],
      [
        "need",
        "v. & n. 需要；必需"
      ],
      [
        "phrase",
        "n. 短语；词组"
      ],
      [
        "piece",
        "n. 片；碎片；一件"
      ],
      [
        "sentence",
        "n. 句子"
      ],
      [
        "quick",
        "adj. 快的；迅速的"
      ],
      [
        "fox",
        "n. 狐狸"
      ],
      [
        "lazy",
        "adj. 懒惰的"
      ],
      [
        "fact",
        "n. 事实；现实"
      ],
      [
        "would",
        "aux. 愿意"
      ],
      [
        "pot",
        "n. 锅"
      ],
      [
        "cabbage",
        "n. 卷心菜；洋白菜"
      ],
      [
        "eggplant",
        "n. 茄子"
      ],
      [
        "mushroom",
        "n. 蘑菇"
      ],
      [
        "maybe",
        "adv. 大概，也许，可能"
      ],
      [
        "tofu",
        "n. 豆腐"
      ],
      [
        "correct",
        "adj. 正确的；合适的"
      ],
      [
        "line",
        "n. 歌词；字行；线；路线"
      ],
      [
        "feeling",
        "n. 感觉；想法；态度"
      ],
      [
        "sick",
        "adj. 生病的；厌恶的"
      ],
      [
        "scared",
        "adj. 害怕；担心"
      ],
      [
        "ocean",
        "n. 海洋；大海"
      ],
      [
        "metre",
        "n. 米"
      ],
      [
        "camera",
        "n. 照相机；摄像机"
      ],
      [
        "smell",
        "v. 嗅，闻（气味）"
      ],
      [
        "slim",
        "adj. 纤细的；苗条的"
      ],
      [
        "neck",
        "n. 脖子；颈"
      ],
      [
        "housework",
        "n. 家务劳动"
      ],
      [
        "finger",
        "n. 手指"
      ],
      [
        "player",
        "n. 运动员；参赛选手"
      ],
      [
        "homework",
        "n. 家庭作业"
      ],
      [
        "matter",
        "n. 事情；问题；物质"
      ],
      [
        "cough",
        "v. 咳嗽"
      ],
      [
        "headache",
        "n. 头痛"
      ],
      [
        "fever",
        "n. 发烧；发热；狂热"
      ],
      [
        "medicine",
        "n. 药；医学"
      ],
      [
        "rest",
        "n. 休息时间；剩余部分；v. 休息；放松"
      ],
      [
        "average",
        "adj. 平均的；普通的"
      ],
      [
        "height",
        "n. （人或物的）身高；高度"
      ],
      [
        "blond",
        "adj. 金黄色的"
      ],
      [
        "different",
        "adj. 不同的"
      ],
      [
        "saying",
        "n. 格言；警句"
      ],
      [
        "hobby",
        "n. 业余爱好"
      ],
      [
        "as",
        "prep. 像；如同；作为"
      ],
      [
        "chess",
        "n. 国际象棋"
      ],
      [
        "creative",
        "adj. 创造性的"
      ],
      [
        "useful",
        "adj. 有用的"
      ],
      [
        "club",
        "n. 俱乐部；社团"
      ],
      [
        "weekend",
        "n. 周末"
      ],
      [
        "match",
        "n. 比赛；火柴；v. 相配；匹敌"
      ],
      [
        "discuss",
        "v. 讨论；谈论"
      ],
      [
        "skill",
        "n. 技巧；技艺；技能"
      ],
      [
        "life",
        "n. （pl. lives）生活；生命"
      ],
      [
        "without",
        "prep. 没有"
      ],
      [
        "just",
        "adv. 正好；仅仅是"
      ],
      [
        "salt",
        "n. 盐；食盐"
      ],
      [
        "member",
        "n. 成员"
      ],
      [
        "handsome",
        "adj. 英俊的"
      ],
      [
        "everything",
        "pron. 一切"
      ],
      [
        "lady",
        "n. 女士"
      ],
      [
        "ready",
        "adj. 准备好"
      ],
      [
        "grandparent",
        "n. 祖父；祖母；外祖父；外祖母"
      ],
      [
        "outdoors",
        "adv. 在户外；在野外；n. 野外；郊外"
      ],
      [
        "picnic",
        "n. 野餐"
      ],
      [
        "cookie",
        "n. 曲奇饼"
      ],
      [
        "salad",
        "n. 沙拉"
      ],
      [
        "tablecloth",
        "n. 桌布"
      ],
      [
        "sandwich",
        "n. 三明治"
      ],
      [
        "steal",
        "v. 偷；窃取"
      ],
      [
        "paint",
        "v. 用颜料画；n. 油漆；绘画颜料"
      ],
      [
        "special",
        "adj. 特别的；特殊的"
      ],
      [
        "laugh",
        "v. 笑；大笑；n. 笑声"
      ],
      [
        "present",
        "n. 礼物；礼品"
      ],
      [
        "smile",
        "v. & n. 微笑；笑"
      ],
      [
        "away",
        "adv. 去别处；离开"
      ],
      [
        "set",
        "v. 放置；设置"
      ],
      [
        "point",
        "v. 指向；瞄准；n. 要点；观点"
      ],
      [
        "secret",
        "n. 秘密；诀窍；奥妙"
      ],
      [
        "end",
        "n. & v. 结束；末端"
      ],
      [
        "finally",
        "adv. 终于；最终"
      ],
      [
        "tiny",
        "adj. 微小的；极小的"
      ],
      [
        "crayon",
        "n. 蜡笔"
      ],
      [
        "cover",
        "n. 封皮；覆盖物；v. 遮盖；覆盖"
      ],
      [
        "something",
        "pron. 某物；某事"
      ],
      [
        "rose",
        "n. 玫瑰花；蔷薇花"
      ],
      [
        "sky",
        "n. 天；天空"
      ],
      [
        "poem",
        "n. 诗"
      ],
      [
        "riddle",
        "n. 谜；谜语"
      ],
      [
        "soft",
        "adj. 软的；细滑的；柔和的"
      ],
      [
        "sofa",
        "n. 长沙发"
      ],
      [
        "business",
        "n. 商务；商业"
      ],
      [
        "donut",
        "n. 甜甜圈"
      ],
      [
        "pity",
        "n. 可惜；遗憾；同情"
      ],
      [
        "friendly",
        "adj. 友好的"
      ],
      [
        "loyal",
        "adj. 忠诚的；忠实的"
      ],
      [
        "rhino",
        "n. 犀牛"
      ],
      [
        "egret",
        "n. 鹭"
      ],
      [
        "team",
        "n. 队；组"
      ],
      [
        "each",
        "pron. & det. 各自；每个"
      ],
      [
        "skin",
        "n. 毛皮；皮肤；皮"
      ],
      [
        "stay",
        "v. 保持；待；暂住"
      ],
      [
        "sound",
        "n. 声音；响声；v. 听起来好像"
      ],
      [
        "dangerous",
        "adj. 有危险的"
      ],
      [
        "thing",
        "n. 事情；东西"
      ],
      [
        "nearby",
        "adv. 在附近；不远；adj. 附近的；邻近的"
      ],
      [
        "scare",
        "v. 惊吓；使害怕"
      ],
      [
        "insect",
        "n. 昆虫"
      ],
      [
        "cheese",
        "n. 奶酪"
      ],
      [
        "butter",
        "n. 黄油；奶油"
      ],
      [
        "feed",
        "v. 喂养；饲养"
      ],
      [
        "sign",
        "n. 标牌；标志；迹象；v. 署名；签字；打手势"
      ],
      [
        "giraffe",
        "n. 长颈鹿"
      ],
      [
        "bamboo",
        "n. 竹；竹子"
      ],
      [
        "instead",
        "adv. 代替；反而"
      ],
      [
        "carrot",
        "n. 胡萝卜"
      ],
      [
        "funny",
        "adj. 滑稽的；好笑的"
      ],
      [
        "dinosaur",
        "n. 恐龙"
      ],
      [
        "report",
        "n. & v. 报告；报道"
      ],
      [
        "fat",
        "adj. 肥的；肥胖的"
      ],
      [
        "hairy",
        "adj. 多毛的"
      ],
      [
        "most",
        "pron. & det. 大多数；最多；adv. 最；最多；非常"
      ],
      [
        "climb",
        "v. 爬；攀登"
      ],
      [
        "grey",
        "adj. & n. 灰色（的）"
      ],
      [
        "group",
        "n. 群；组"
      ],
      [
        "leaf",
        "n. （pl. leaves）叶子"
      ],
      [
        "usually",
        "adv. 通常地"
      ],
      [
        "bookstore",
        "n. 书店"
      ],
      [
        "underground",
        "n. 地铁"
      ],
      [
        "station",
        "n. 站；车站"
      ],
      [
        "direction",
        "n. 方位；指导"
      ],
      [
        "excuse",
        "v. 原谅；宽恕；n. 借口；理由"
      ],
      [
        "madam",
        "n. 女士；夫人"
      ],
      [
        "east",
        "adj. 东方的；向东的；n. 东；东方；东边"
      ],
      [
        "road",
        "n. 路；方法"
      ],
      [
        "traffic",
        "n. 交通；运输"
      ],
      [
        "museum",
        "n. 博物馆"
      ],
      [
        "straight",
        "adv. 径直；直接；坦率地；adj. 直的；准的"
      ],
      [
        "ancient",
        "adj. 古代的；古老的"
      ],
      [
        "hall",
        "n. 大厅；礼堂；门厅"
      ],
      [
        "history",
        "n. 历史；历史课"
      ],
      [
        "gentleman",
        "n. （称呼或指男子，尤其是不认识的）先生"
      ],
      [
        "clerk",
        "n. 接待员；职员；售货员"
      ],
      [
        "stair",
        "n. 楼梯；梯级"
      ],
      [
        "pass",
        "v. 走过；沿某方向前进"
      ],
      [
        "miss",
        "v. 错过；思念"
      ],
      [
        "jade",
        "n. 玉；玉制品"
      ],
      [
        "dragon",
        "n. 龙"
      ],
      [
        "second",
        "n. 秒（时间单位）"
      ],
      [
        "shopping",
        "n. 购物"
      ],
      [
        "list",
        "n. 清单；名单；v. 列举；列清单"
      ],
      [
        "lamp",
        "n. 灯"
      ],
      [
        "pear",
        "n. 梨"
      ],
      [
        "strawberry",
        "n. 草莓"
      ],
      [
        "watermelon",
        "n. 西瓜"
      ],
      [
        "storybook",
        "n. 儿童故事书"
      ],
      [
        "chocolate",
        "n. 巧克力"
      ],
      [
        "checkout",
        "n. （超市的）付款台"
      ],
      [
        "lunchtime",
        "n. 午餐时间"
      ],
      [
        "restaurant",
        "n. 餐馆"
      ],
      [
        "waitress",
        "n. 女服务员"
      ],
      [
        "dumpling",
        "n. 饺子"
      ],
      [
        "order",
        "v. 点餐；命令；订购；n. 顺序；秩序；命令"
      ],
      [
        "cell",
        "n. 小隔室；细胞"
      ],
      [
        "code",
        "n. 密码；行为规范"
      ],
      [
        "pleasure",
        "n. 乐事；快乐"
      ],
      [
        "menu",
        "n. 菜单"
      ],
      [
        "bowl",
        "n. 碗"
      ],
      [
        "beef",
        "n. 牛肉"
      ],
      [
        "problem",
        "n. 难题；困难"
      ],
      [
        "snack",
        "n. 点心；小吃；快餐"
      ],
      [
        "smart",
        "adj. 智能的；聪明的"
      ],
      [
        "topic",
        "n. 话题；题目"
      ],
      [
        "really",
        "adv. 真正地；确实"
      ],
      [
        "foggy",
        "adj. 有雾的"
      ],
      [
        "fog",
        "n. 雾"
      ],
      [
        "clear",
        "v. 放晴；变明朗；adj. 无云（或雾）的"
      ],
      [
        "noon",
        "n. 中午；正午"
      ],
      [
        "camp",
        "v. 野营"
      ],
      [
        "tent",
        "n. 帐篷；帐棚"
      ],
      [
        "lunar",
        "adj. 农历的；月亮的"
      ],
      [
        "calendar",
        "n. 日历；挂历"
      ],
      [
        "festival",
        "n. 节日"
      ],
      [
        "temperature",
        "n. 温度"
      ],
      [
        "drop",
        "v. 降低；（使）落下；n. 水滴；下降"
      ],
      [
        "degree",
        "n. 度；程度；学位"
      ],
      [
        "below",
        "prep. 低于；在……下面"
      ],
      [
        "into",
        "prep. 到……里"
      ],
      [
        "snowman",
        "n.（pl. snowmen）雪人"
      ],
      [
        "snowball",
        "n. 雪球"
      ],
      [
        "fight",
        "n. 打斗；斗争；v. 打仗；极力反对"
      ],
      [
        "skate",
        "v. 滑冰"
      ],
      [
        "ski",
        "v. 滑雪"
      ],
      [
        "castle",
        "n. 城堡"
      ],
      [
        "cartoon",
        "n. 动画片；漫画"
      ],
      [
        "sculpture",
        "n. 雕像；雕塑品"
      ],
      [
        "activity",
        "n. 活动；活跃"
      ],
      [
        "offer",
        "v. 提供；提出"
      ],
      [
        "experience",
        "n. & v. 经历；体验"
      ],
      [
        "notebook",
        "n. 笔记本；笔记本电脑"
      ],
      [
        "forget",
        "v. 忘记；遗忘"
      ],
      [
        "mark",
        "v. 做记号；做标记；n. 污点；记号；分数"
      ],
      [
        "important",
        "adj. 重要的"
      ],
      [
        "Christmas",
        "n. 圣诞节"
      ],
      [
        "such",
        "det. & pron. 如此（的）；（指上文）这样（的）"
      ],
      [
        "snowy",
        "adj. 下雪多的"
      ],
      [
        "hers",
        "pron. 她的；属于她的"
      ],
      [
        "during",
        "prep. 在……的期间"
      ],
      [
        "probably",
        "adv. 或许；大概"
      ],
      [
        "volleyball",
        "n. 排球"
      ],
      [
        "sand",
        "n. 沙滩；沙子"
      ],
      [
        "tide",
        "n. 潮汐；潮；趋势"
      ],
      [
        "hope",
        "v. & n. 希望，期望"
      ],
      [
        "plan",
        "n. 计划；方案；v. 计划；打算；安排"
      ],
      [
        "merry",
        "adj. 愉快的；高兴的"
      ],
      [
        "yours",
        "pron. 你的；你们的"
      ],
      [
        "invite",
        "v. 邀请；请求"
      ],
      [
        "suppose",
        "v. 认为；假定；设想"
      ],
      [
        "country",
        "n. 国；国家"
      ],
      [
        "known",
        "adj. 知名的；已知的"
      ],
      [
        "baguette",
        "n. （法国）脆皮白面包棒"
      ],
      [
        "yummy",
        "adj. 很好吃的"
      ],
      [
        "beet",
        "n. 甜菜；糖萝卜"
      ],
      [
        "popular",
        "adj. 流行的；广受欢迎的；大众的"
      ],
      [
        "tasty",
        "adj. 美味的；可口的"
      ],
      [
        "pie",
        "n. 馅饼；派"
      ],
      [
        "sweet",
        "adj. 甜的；可爱的；n. 甜食；糖果"
      ],
      [
        "normal",
        "adj. 正常的；典型的"
      ],
      [
        "meal",
        "n. 一顿饭"
      ],
      [
        "dessert",
        "n. （饭后）甜点，甜食"
      ],
      [
        "chip",
        "n. 炸薯条"
      ],
      [
        "rich",
        "adj. 丰富多彩的；富有的"
      ],
      [
        "capital",
        "n. 首都；资金"
      ],
      [
        "across",
        "prep. 横过；遍及；adv. 横过"
      ],
      [
        "large",
        "adj. 大的；众多的"
      ],
      [
        "area",
        "n. 面积；地区；领域"
      ],
      [
        "Russian",
        "n. 俄语；俄罗斯人；adj. 俄罗斯的"
      ],
      [
        "national",
        "adj. 国家的"
      ],
      [
        "south",
        "n. 南；南方；adj. 南方的；向南的"
      ],
      [
        "southern",
        "adj. 南方的"
      ],
      [
        "African",
        "adj. 非洲的；n. 非洲人"
      ],
      [
        "north",
        "adj. 北方的；向北的；n. 北；北方"
      ],
      [
        "American",
        "adj. 美洲的；美国的；n. 美洲人；美国人"
      ],
      [
        "buffalo",
        "n. 水牛"
      ],
      [
        "landscape",
        "n. 风景；景色"
      ],
      [
        "mountain",
        "n. 山；山脉"
      ],
      [
        "forest",
        "n. 森林"
      ],
      [
        "waterfall",
        "n. 瀑布"
      ],
      [
        "desert",
        "n. 沙漠；荒原"
      ],
      [
        "kilometre",
        "n. 千米；公里"
      ],
      [
        "tour",
        "v. 旅行；n. 旅游；观光"
      ],
      [
        "fall",
        "n. 瀑布；下落；失败；v. 下落；跌倒；被打败"
      ],
      [
        "exciting",
        "adj. 使人激动的；令人兴奋的"
      ],
      [
        "dry",
        "adj. 干的；干燥的；口渴的；v. （使）变干"
      ],
      [
        "rainfall",
        "n. 降雨量；下雨"
      ],
      [
        "ride",
        "v. 骑；乘坐"
      ],
      [
        "camel",
        "n. 骆驼"
      ],
      [
        "through",
        "prep. 穿过；直至；凭借；adv. 通过"
      ],
      [
        "rainforest",
        "n.（热带）雨林"
      ],
      [
        "foreign",
        "adj. 外国的"
      ],
      [
        "video",
        "n. 视频；录像"
      ],
      [
        "guess",
        "v. 猜测；估计；n. 猜测；猜想"
      ],
      [
        "T-shirt",
        "n. T 恤衫"
      ],
      [
        "heavily",
        "adv. 大量地；沉重地"
      ],
      [
        "scarf",
        "n. 围巾"
      ],
      [
        "glove",
        "n. （分手指的）手套"
      ],
      [
        "boot",
        "n. 靴子"
      ],
      [
        "indeed",
        "adv. 的确；真正地"
      ],
      [
        "silk",
        "n. 丝绸；（蚕）丝"
      ],
      [
        "term",
        "n. 学期；术语"
      ],
      [
        "along",
        "prep. 沿着；顺着"
      ],
      [
        "lead",
        "v. 领路；导致"
      ],
      [
        "trip",
        "n. 旅行"
      ],
      [
        "note",
        "n. 正式文件；记录；注释；v. 注意；指出"
      ],
      [
        "chance",
        "n. 机会；可能性；风险"
      ],
      [
        "news",
        "n. 消息；新闻"
      ],
      [
        "classmate",
        "n. 同学"
      ],
      [
        "start",
        "v. 起程；开始；着手；启动；n. 开端；开始"
      ],
      [
        "warrior",
        "n. （尤指旧时的）武士；勇士；斗士"
      ],
      [
        "dream",
        "n. 梦想；梦；v. 做梦；梦见"
      ],
      [
        "forward",
        "adv. 向将来；adj. 向前的"
      ],
      [
        "cave",
        "n. 山洞；洞穴"
      ],
      [
        "painting",
        "n. 绘画；油画"
      ],
      [
        "enough",
        "det. 足够的；充足的；adv. 足够地；相当"
      ],
      [
        "part",
        "n. 部分；角色；零件；v. 分开；分离"
      ],
      [
        "drum",
        "n. 鼓"
      ],
      [
        "tower",
        "n. 塔；高架子"
      ],
      [
        "bell",
        "n. 钟（声）；铃（声）"
      ],
      [
        "later",
        "adv. 随后；后来；adj. 后来的；以后的"
      ],
      [
        "wild",
        "adj. 野生的；荒凉的"
      ],
      [
        "goose",
        "n. (pl. geese) 鹅；鹅肉"
      ],
      [
        "pagoda",
        "n. 佛塔"
      ],
      [
        "delicious",
        "adj. 美味的；可口的"
      ],
      [
        "dish",
        "n. 菜肴；盘；盘状物"
      ],
      [
        "bridge",
        "n. 桥"
      ],
      [
        "main",
        "adj. 主要的；最重要的"
      ],
      [
        "discover",
        "v. 发现；发觉"
      ],
      [
        "almost",
        "adv. 差不多；几乎"
      ],
      [
        "geography",
        "n. 地理（学）"
      ],
      [
        "twice",
        "adv. 两次；两倍"
      ],
      [
        "social",
        "adj. 社会的；社交的"
      ],
      [
        "shop",
        "n. 手艺课（学校科目）；商店；v. 购物"
      ],
      [
        "success",
        "n. 成功的人（或事物）"
      ],
      [
        "event",
        "n. 比赛项目；大事"
      ],
      [
        "high",
        "adj. 高的；上层的"
      ],
      [
        "throw",
        "v. & n. 投；扔"
      ],
      [
        "winner",
        "n. 优胜者；成功者"
      ],
      [
        "champion",
        "n. 冠军；拥护者"
      ],
      [
        "teammate",
        "n. 同队队员"
      ],
      [
        "village",
        "n. 村庄；村民"
      ],
      [
        "education",
        "n. 教育"
      ],
      [
        "difference",
        "n. 差别；差异"
      ],
      [
        "yourself",
        "pron. (pl. yourselves) 你自己；你们自己"
      ],
      [
        "anyone",
        "pron. 任何人"
      ],
      [
        "possible",
        "adj. 可能存在的"
      ],
      [
        "future",
        "n. 将来；前景；前途；adj. 将来的"
      ],
      [
        "monitor",
        "n. 班长；课代表；v. 监视；检查"
      ],
      [
        "primary",
        "adj. 小学教育的；主要的；基本的"
      ],
      [
        "choose",
        "v. 选择；挑选；选取"
      ],
      [
        "better",
        "adj. 更好的（good 的比较级）；adv. 更好（well 的比较级）"
      ],
      [
        "junior",
        "n. 青少年"
      ],
      [
        "progress",
        "n. 进步；进展"
      ],
      [
        "practice",
        "v. 练习；训练；n. 练习；实践；惯例"
      ],
      [
        "teach",
        "v. 教；讲授；教导"
      ],
      [
        "nothing",
        "pron. 没有什么；没有一件东西"
      ],
      [
        "tonight",
        "adv. 在今晚；在今夜；n. 今夜；今晚"
      ],
      [
        "countryside",
        "n. 乡村"
      ],
      [
        "pick",
        "v. 摘；采；选择"
      ],
      [
        "afraid",
        "adj. 害怕；担心"
      ],
      [
        "quickly",
        "adv. 很快地；迅速地"
      ],
      [
        "survey",
        "n. 民意调查；v. （对……）做民意调查"
      ],
      [
        "relax",
        "v. 放松；（使）冷静"
      ],
      [
        "seldom",
        "adv. 不常；很少"
      ],
      [
        "mind",
        "n. 思考能力；头脑；心思；v. 介意；注意"
      ],
      [
        "active",
        "adj. 活跃的；积极的；起作用的"
      ],
      [
        "instrument",
        "n. 乐器；器具"
      ],
      [
        "still",
        "adj. 安静的；静止的；adv. 仍然；更"
      ],
      [
        "inside",
        "adv. 在（或向）里面；prep. 在……内"
      ],
      [
        "anywhere",
        "adv. 在任何地方"
      ],
      [
        "earphone",
        "n. 耳机；听筒"
      ],
      [
        "bored",
        "adj. 厌倦的；烦闷的"
      ],
      [
        "acting",
        "n. 表演；演艺业"
      ],
      [
        "improve",
        "v. 改善；改进"
      ],
      [
        "role-play",
        "n. 角色扮演"
      ],
      [
        "act",
        "v. 扮演（戏剧、电影中的角色）；行动；起作用"
      ],
      [
        "theatre",
        "n. 剧场；电影院"
      ],
      [
        "if",
        "conj. 如果；当；是否；即使"
      ],
      [
        "fill",
        "v. 填满；装满；（使）充满"
      ],
      [
        "form",
        "n. 表格；形式；类型；v. 组成；产生"
      ],
      [
        "weekday",
        "n. 周工作日"
      ],
      [
        "shape",
        "n. 外形；形状；情况；v. 塑造；影响……的发展"
      ],
      [
        "gym",
        "n. 体育馆；健身房"
      ],
      [
        "pool",
        "n. 游泳池；水塘"
      ],
      [
        "chalk",
        "n. 粉笔"
      ],
      [
        "self",
        "n. （指一个人）自己；自我"
      ],
      [
        "interest",
        "n. 兴趣；趣味；利益"
      ],
      [
        "agree",
        "v. 同意；赞成；商定"
      ],
      [
        "care",
        "v. 关心；关注；担忧；n. 照顾；小心；忧虑"
      ],
      [
        "understand",
        "v. 理解；谅解"
      ],
      [
        "friendship",
        "n. 友谊；友好"
      ],
      [
        "argument",
        "n. 争论；争吵"
      ],
      [
        "hit",
        "v. （用手或器具）击，打"
      ],
      [
        "decide",
        "v. 决定；选定"
      ],
      [
        "bath",
        "n. 洗浴；浴缸"
      ],
      [
        "sudden",
        "adj. 突然的"
      ],
      [
        "could",
        "modal v. 能"
      ],
      [
        "trouble",
        "n. 困难；麻烦；问题；v. 使苦恼；使忧虑"
      ],
      [
        "breathe",
        "v. 呼吸；呼出"
      ],
      [
        "luckily",
        "adv. 幸运地"
      ],
      [
        "save",
        "v. 救；挽救；储蓄；保存"
      ],
      [
        "flat",
        "adj. 平滑的；平坦的；n. 公寓"
      ],
      [
        "stone",
        "n. 石头；石块"
      ],
      [
        "someone",
        "pron. 某人"
      ],
      [
        "hurtful",
        "adj. 伤感情的"
      ],
      [
        "wind",
        "n. 风；气流"
      ],
      [
        "blow",
        "v. 吹；破裂；n. 猛击；打击"
      ],
      [
        "erase",
        "v. 清除；擦掉；抹去"
      ],
      [
        "terrible",
        "adj. 可怕的；非常严重的"
      ],
      [
        "happen",
        "v. （尤指偶然）发生；（作为结果）出现；碰巧"
      ],
      [
        "lose",
        "v. 失去；遗失"
      ],
      [
        "donate",
        "v. 捐赠；赠送；捐献"
      ],
      [
        "lucky",
        "adj. 幸运的；有好运的"
      ],
      [
        "raise",
        "v. 筹募；提升；养育"
      ],
      [
        "change",
        "v. 变化；改变；交换；n. 变化；替代"
      ],
      [
        "shy",
        "adj. 羞怯的；胆小的"
      ],
      [
        "once",
        "adv. 曾经；一次；conj. 一旦；一……就"
      ],
      [
        "lonely",
        "adj. 孤独的；偏僻的"
      ],
      [
        "develop",
        "v. 发展；开发；研制"
      ],
      [
        "neighbourhood",
        "n. 街区；城区"
      ],
      [
        "neighbour",
        "n. 邻居；邻国"
      ],
      [
        "seem",
        "v. 似乎；看来"
      ],
      [
        "everywhere",
        "adv. & pron. 处处；到处；所有地方"
      ],
      [
        "square",
        "n. 广场；正方形；平方；adj. 正方形的"
      ],
      [
        "deal",
        "n. 协议；（尤指）交易；大量"
      ],
      [
        "project",
        "n. 专题研究；项目"
      ],
      [
        "interview",
        "v. 采访；面试；n. 面试；访谈"
      ],
      [
        "tailor",
        "n. 裁缝"
      ],
      [
        "another",
        "det. & pron. 又一；另一"
      ],
      [
        "bakery",
        "n. 面包店"
      ],
      [
        "full",
        "adj. 充满的；丰富的；完整的"
      ],
      [
        "treat",
        "n. 款待；乐事；v. 款待；治疗"
      ],
      [
        "a.m.",
        "abbr. 上午"
      ],
      [
        "polite",
        "adj. 有礼貌的；客气的"
      ],
      [
        "grocery",
        "n. 食品杂货店"
      ],
      [
        "store",
        "n. 商店；仓库；贮存物；v. 贮存；保存"
      ],
      [
        "clothing",
        "n. 衣服；服装"
      ],
      [
        "town",
        "n. 镇；城镇；市镇"
      ],
      [
        "snake",
        "v. 蛇行；蜿蜒伸展；n. 蛇"
      ],
      [
        "simple",
        "adj. 简单的；一般的"
      ],
      [
        "farming",
        "n. 务农"
      ],
      [
        "field",
        "n. 田地；领域；行业"
      ],
      [
        "hen",
        "n. 母鸡"
      ],
      [
        "circle",
        "n. 圆圈；圆"
      ],
      [
        "grow",
        "v. （使）生长；增加"
      ],
      [
        "own",
        "adj. & pron. 自己的；本人的；v. 拥有；承认"
      ],
      [
        "fresh",
        "adj. 新鲜的；清新的"
      ],
      [
        "knee",
        "n. 膝盖；膝部"
      ],
      [
        "lift",
        "n. 电梯；上升；v. （被）提起；提高"
      ],
      [
        "apartment",
        "n. 公寓套房"
      ],
      [
        "wide",
        "adj. 宽的；广泛的"
      ],
      [
        "narrow",
        "adj. 狭窄的；有限的；v. 缩小；变窄"
      ],
      [
        "past",
        "n. 过去；过去的经历；adj. 过去的；从前的"
      ],
      [
        "corner",
        "n. 街角；拐角"
      ],
      [
        "mall",
        "n. 商场"
      ],
      [
        "subway",
        "n. 地铁"
      ],
      [
        "railway",
        "n. 铁路"
      ],
      [
        "wood",
        "n. 木料；木；木头"
      ],
      [
        "DIY",
        "n. 自己动手（do-it-yourself）"
      ],
      [
        "penguin",
        "n. 企鹅"
      ],
      [
        "human",
        "n. 人；adj. 人的"
      ],
      [
        "anything",
        "pron. 任何东西；任何事物"
      ],
      [
        "else",
        "adv. 别的；其他的；另外的"
      ],
      [
        "magic",
        "adj. 有魔力的；神奇的；n. 魔术；魔法"
      ],
      [
        "lively",
        "adj. 充满趣味的；生机勃勃的"
      ],
      [
        "scissors",
        "n. 剪刀"
      ],
      [
        "paper-cut",
        "n. 剪纸"
      ],
      [
        "luck",
        "n. 运气；幸运"
      ],
      [
        "happiness",
        "n. 幸福"
      ],
      [
        "imagination",
        "n. 想象力；想象；创造力"
      ],
      [
        "costume",
        "n. 服装；装束"
      ],
      [
        "clay",
        "n. 黏土；陶土"
      ],
      [
        "myself",
        "pron. 我自己；亲自"
      ],
      [
        "cloth",
        "n. 布；布料"
      ],
      [
        "ahead",
        "adv. 向前；领先；提前"
      ],
      [
        "king",
        "n. ……之王；君主；国王"
      ],
      [
        "ourselves",
        "pron. 我们自己"
      ],
      [
        "traditional",
        "adj. 传统的；习俗的；惯例的"
      ],
      [
        "pattern",
        "n. 图案；模型；模式"
      ],
      [
        "including",
        "prep. 包括……在内"
      ],
      [
        "express",
        "v. 表达；表示；代表"
      ],
      [
        "able",
        "adj. 能；有才能的"
      ],
      [
        "material",
        "n. 材料；布料；adj. 物质的"
      ],
      [
        "string",
        "n. 细绳；线；一串"
      ],
      [
        "stick",
        "n. 条状物；枝条；v. 插入；粘住"
      ],
      [
        "glue",
        "n. 胶；胶水"
      ],
      [
        "connect",
        "v. （使）连接；沟通"
      ],
      [
        "butterfly",
        "n. 蝴蝶；蝶泳"
      ],
      [
        "award",
        "n. 奖；奖品；奖金；v. 授予；判给"
      ],
      [
        "surprising",
        "adj. 出人意料的；令人吃惊的；奇怪的"
      ],
      [
        "truth",
        "n. 事实；真相；真实"
      ],
      [
        "habit",
        "n. 习惯；习性"
      ],
      [
        "usual",
        "adj. 通常的；寻常的"
      ],
      [
        "health",
        "n. 健康；医疗"
      ],
      [
        "become",
        "v. 变成；开始变得"
      ],
      [
        "awful",
        "adj. 可怕的；很坏的"
      ],
      [
        "poor",
        "adj. 可怜的；贫穷的"
      ],
      [
        "balanced",
        "adj. 保持平衡的"
      ],
      [
        "diet",
        "n. 日常饮食；规定饮食；v. 节食"
      ],
      [
        "weight",
        "n. 重量；重物；重任；v. 使负重"
      ],
      [
        "couch",
        "n. 长沙发；长榻"
      ],
      [
        "arrive",
        "v. 到达；送到；发生"
      ],
      [
        "badminton",
        "n. 羽毛球运动"
      ],
      [
        "tennis",
        "n. 网球"
      ],
      [
        "refresh",
        "v. 使恢复精力；刷新"
      ],
      [
        "sleepy",
        "adj. 困倦的；安静的"
      ],
      [
        "spend",
        "v. 花（时间）；花（钱）；n. 花销；花费"
      ],
      [
        "brain",
        "n. 脑；智力；聪明的人"
      ],
      [
        "calm",
        "v. 使平静；使镇静；adj. 镇静的；沉着的"
      ],
      [
        "screen",
        "n. 屏幕；荧光屏"
      ],
      [
        "awake",
        "adj. 醒着；v. （使）醒来；唤起"
      ],
      [
        "bedtime",
        "n. 就寝时间"
      ],
      [
        "dark",
        "adj. 黑暗的；忧郁的；n. 黑暗；暗色"
      ],
      [
        "remember",
        "v. 记住；纪念"
      ],
      [
        "rise",
        "v. 起床；上升；n. 上升；增加"
      ],
      [
        "wealthy",
        "adj. 富有的"
      ],
      [
        "wise",
        "adj. 明智的；英明的"
      ],
      [
        "lifestyle",
        "n. 生活方式；工作方式"
      ],
      [
        "diary",
        "n. 日记；记事簿"
      ],
      [
        "build",
        "v. 建筑；建造"
      ],
      [
        "thanks",
        "n. 感谢"
      ],
      [
        "effort",
        "n. 努力；尽力；成就"
      ],
      [
        "physical",
        "adj. 身体的；物质的"
      ],
      [
        "include",
        "v. 包括；包含"
      ],
      [
        "plenty",
        "pron. 大量；充足；adv. 大量；非常"
      ],
      [
        "single",
        "adj. 单一的；单身的"
      ],
      [
        "pizza",
        "n. 比萨饼"
      ],
      [
        "less",
        "adv. 较少；较小"
      ],
      [
        "choice",
        "n. 选择；挑选；选择权"
      ],
      [
        "huge",
        "adj. 巨大的；极多的"
      ],
      [
        "cycle",
        "n. 循环；自行车"
      ],
      [
        "soil",
        "n. 土壤；土地"
      ],
      [
        "carry",
        "v. 携带；拿；运送"
      ],
      [
        "garden",
        "v. 种植花木；n. 花园；庭园；园子"
      ],
      [
        "channel",
        "n. 电视台；方法"
      ],
      [
        "advice",
        "n. 建议；劝告；忠告"
      ],
      [
        "gardener",
        "n. 园丁"
      ],
      [
        "enjoyable",
        "adj. 令人愉快的；有乐趣的"
      ],
      [
        "dig",
        "v. 挖；寻找"
      ],
      [
        "website",
        "n. 网站"
      ],
      [
        "post",
        "v. 发布；寄；公布；n. 邮件；邮寄"
      ],
      [
        "journey",
        "n. 行程；旅行"
      ],
      [
        "police officer",
        "n. 警察"
      ],
      [
        "officer",
        "n. 警察；官员"
      ],
      [
        "protect",
        "v. 保护；防护"
      ],
      [
        "endangered",
        "adj. 濒临灭绝的；濒危的"
      ],
      [
        "professor",
        "n. 教授"
      ],
      [
        "university",
        "n. 大学"
      ],
      [
        "engineering",
        "n. 工程；工程学"
      ],
      [
        "development",
        "n. 发展；开发"
      ],
      [
        "however",
        "adv. 然而；无论如何；不管多么"
      ],
      [
        "provide",
        "v. 提供"
      ],
      [
        "protection",
        "n. 保护；防卫"
      ],
      [
        "giant",
        "adj. 巨大的；伟大的；n. 巨人；伟人"
      ],
      [
        "province",
        "n. 省份；领域"
      ],
      [
        "loss",
        "n. 丧失；损失；去世"
      ],
      [
        "wildlife",
        "n. 野生动物"
      ],
      [
        "naturally",
        "adv. 自然地；天然地；合理地"
      ],
      [
        "die",
        "v. 灭亡；死；死亡"
      ],
      [
        "expand",
        "v. 扩展；增加"
      ],
      [
        "housing",
        "n. 住房；住房供给"
      ],
      [
        "industry",
        "n. 工业；行业"
      ],
      [
        "harm",
        "v. & n. 损害；伤害"
      ],
      [
        "nearly",
        "adv. 差不多；几乎"
      ],
      [
        "risk",
        "n. 危险；风险；v. 冒……的危险"
      ],
      [
        "hunt",
        "v. 打猎；搜索；追捕"
      ],
      [
        "disease",
        "n. 病；疾病"
      ],
      [
        "southeast",
        "n. 东南；东南方；adj. 东南的"
      ],
      [
        "habitat",
        "n. 栖息地"
      ],
      [
        "pollution",
        "n. 污染；污染物"
      ],
      [
        "chat",
        "v. & n. 聊天；闲聊"
      ],
      [
        "online",
        "adv. 在网上；adj. 线上的；联网的"
      ],
      [
        "introduce",
        "v. 介绍；引进"
      ],
      [
        "interested",
        "adj. 感兴趣的"
      ],
      [
        "similar",
        "adj. 类似的；相像的"
      ],
      [
        "physics",
        "n. 物理学"
      ],
      [
        "perhaps",
        "adv. 可能；大概"
      ],
      [
        "consider",
        "v. 考虑；认为"
      ],
      [
        "talented",
        "adj. 有才能的"
      ],
      [
        "yet",
        "adv. 还；conj. 但是；然而"
      ],
      [
        "engineer",
        "n. 工程师"
      ],
      [
        "require",
        "v. 需要；要求"
      ],
      [
        "exactly",
        "adv. 正是如此；正确地"
      ],
      [
        "exact",
        "adj. 准确的；严谨的"
      ],
      [
        "few",
        "adj. 有些；很少"
      ],
      [
        "airplane",
        "n. 飞机"
      ],
      [
        "pilot",
        "n. 飞行员"
      ],
      [
        "reunion",
        "n. 团聚；相聚"
      ],
      [
        "though",
        "adv. 可是，然而；conj. 虽然；尽管；即使"
      ],
      [
        "fear",
        "n. 害怕；担心"
      ],
      [
        "step",
        "n. 步骤，措施；步"
      ],
      [
        "overcome",
        "v. 克服；战胜"
      ],
      [
        "realise",
        "v. 实现；意识到；理解"
      ],
      [
        "model",
        "n. 模型；样式"
      ],
      [
        "design",
        "v. & n. 设计"
      ],
      [
        "type",
        "n. 类型；种类"
      ],
      [
        "someday",
        "adv. 总有一天"
      ],
      [
        "wing",
        "n. 翅膀；翼；侧面"
      ],
      [
        "burn",
        "v. 燃烧；着火；烧毁"
      ],
      [
        "fuel",
        "n. 燃料"
      ],
      [
        "pea",
        "n. 豌豆"
      ],
      [
        "pod",
        "n. 荚；豆荚"
      ],
      [
        "copy",
        "v. 抄写；复制；复印；n. 复印件，复制品"
      ],
      [
        "surprise",
        "n. 意外；惊奇；v. 使感到意外"
      ],
      [
        "lend",
        "v. 借给；提供"
      ],
      [
        "cheat",
        "v. 作弊；欺骗"
      ],
      [
        "following",
        "adj. 接着的；下述的"
      ],
      [
        "immediately",
        "adv. 立即；马上"
      ],
      [
        "hold",
        "v. 使保持（在某位置）；拿着"
      ],
      [
        "embarrassed",
        "adj. 尴尬的；害羞的"
      ],
      [
        "break",
        "n. 假期；休息；间断；v. 打破；中断"
      ],
      [
        "postcard",
        "n. 明信片"
      ],
      [
        "volunteer",
        "v. 自愿做；无偿做；n. 志愿者"
      ],
      [
        "guitar",
        "n. 吉他"
      ],
      [
        "concert",
        "n. 演奏会；音乐会"
      ],
      [
        "vacation",
        "n. 假期"
      ],
      [
        "super",
        "adv. 特别；格外；adj. 超级的"
      ],
      [
        "tie",
        "n. 平局；领带；v. 系；连接"
      ],
      [
        "until",
        "conj. & prep. 到……时；直到……为止"
      ],
      [
        "score",
        "v. & n. 得分"
      ],
      [
        "experiment",
        "n. 实验；尝试；v. 做试验"
      ],
      [
        "wonder",
        "n. 奇妙之处；奇观；v. 想知道"
      ],
      [
        "fantastic",
        "adj. 极好的"
      ],
      [
        "quite",
        "adv. 相当；的确"
      ],
      [
        "lantern",
        "n. 灯笼"
      ],
      [
        "mid-",
        "combining form 在中间；居中"
      ],
      [
        "double",
        "adj. 双重的；两倍的"
      ],
      [
        "research",
        "n. & v. 研究；调查"
      ],
      [
        "firework",
        "n. 烟火；烟花"
      ],
      [
        "labour",
        "n. 劳动；劳动力"
      ],
      [
        "flag",
        "n. 旗；旗帜"
      ],
      [
        "ceremony",
        "n. 仪式；典礼"
      ],
      [
        "believe",
        "v. 认为；相信"
      ],
      [
        "round",
        "adj. 圆形的"
      ],
      [
        "bright",
        "adj. 明亮的；鲜艳夺目的"
      ],
      [
        "thousand",
        "num. 一千"
      ],
      [
        "celebrate",
        "v. 庆祝；庆贺"
      ],
      [
        "harvest",
        "n. 收成；收获"
      ],
      [
        "gain",
        "v. 增添；获得"
      ],
      [
        "cultural",
        "adj. 文化的"
      ],
      [
        "symbol",
        "n. 象征；符号"
      ],
      [
        "gratitude",
        "n. 感激之情；感谢"
      ],
      [
        "whole",
        "adj. 全部的；整体的"
      ],
      [
        "while",
        "conj. 当……的时候；然而"
      ],
      [
        "poet",
        "n. 诗人"
      ],
      [
        "mirror",
        "v. 反映；映照；n. 镜子"
      ],
      [
        "apart",
        "adv. 分离；分开"
      ],
      [
        "moment",
        "n. 片刻；某个时刻"
      ],
      [
        "legend",
        "n. 传说；传奇故事"
      ],
      [
        "monster",
        "n. 怪兽；庞然大物"
      ],
      [
        "loud",
        "adj. 大声的；吵闹的"
      ],
      [
        "noise",
        "n. 响声；噪声"
      ],
      [
        "firecracker",
        "n. 爆竹；鞭炮"
      ],
      [
        "hang",
        "v. 悬挂"
      ],
      [
        "couplet",
        "n. 对联"
      ],
      [
        "drive",
        "v. 驱赶；开车"
      ],
      [
        "custom",
        "n. 风俗；习俗；习惯"
      ],
      [
        "prepare",
        "v. 做（饭）；使做好准备"
      ],
      [
        "northern",
        "adj. 北方的"
      ],
      [
        "eve",
        "n. 前夜，前夕"
      ],
      [
        "midnight",
        "n. 午夜；子夜"
      ],
      [
        "temple",
        "n. 庙宇；寺院；神殿"
      ],
      [
        "fair",
        "n. 集市；商品交易会；adj. 公正的；合理的"
      ],
      [
        "opportunity",
        "n. 机会；时机"
      ],
      [
        "gather",
        "v. 聚集；搜集"
      ],
      [
        "local",
        "adj. 当地的；地方的"
      ],
      [
        "pork",
        "n. 猪肉"
      ],
      [
        "race",
        "n. 赛跑；竞争；种族"
      ],
      [
        "colourful",
        "adj. 颜色鲜艳的；丰富多彩的"
      ],
      [
        "beat",
        "n. 击鼓声；节拍；v. 击打"
      ],
      [
        "bank",
        "n. 岸；河畔；银行"
      ],
      [
        "cheer",
        "v. 为……加油；欢呼"
      ],
      [
        "wave",
        "v. 挥动；招手；摇晃；n. 海浪；波；招手"
      ],
      [
        "admire",
        "v. 钦佩；欣赏"
      ],
      [
        "pay",
        "v. 付出；支付"
      ],
      [
        "respect",
        "n. & v. 尊敬；尊重"
      ],
      [
        "unique",
        "adj. 独特的；唯一的"
      ],
      [
        "describe",
        "v. 描述；形容"
      ],
      [
        "bit",
        "n. 有点；小量"
      ],
      [
        "challenging",
        "adj. 挑战性的"
      ],
      [
        "personal",
        "adj. 个人的；私人的"
      ],
      [
        "strength",
        "n. 长处；力量；强度"
      ],
      [
        "talent",
        "n. 才能；天资"
      ],
      [
        "proud",
        "adj. 自豪的；骄傲的"
      ],
      [
        "person",
        "n. 人"
      ],
      [
        "musical",
        "adj. 音乐的"
      ],
      [
        "championship",
        "n. 锦标赛"
      ],
      [
        "perfect",
        "adj. 完美的；极好的"
      ],
      [
        "born",
        "v. 出生；形成"
      ],
      [
        "nobody",
        "pron. 没有人"
      ],
      [
        "advantage",
        "n. 优势"
      ],
      [
        "strict",
        "adj. 要求严格的；严厉的"
      ],
      [
        "shoot",
        "v. 投篮；发射"
      ],
      [
        "ability",
        "n. 能力；才能；本领"
      ],
      [
        "gradually",
        "adv. 逐渐地"
      ],
      [
        "shooter",
        "n. 射手；射击武器"
      ],
      [
        "against",
        "prep. 反对；违反"
      ],
      [
        "basket",
        "n. 篮；筐"
      ],
      [
        "net",
        "n. 网"
      ],
      [
        "final",
        "adj. 最后的；决定性的"
      ],
      [
        "Olympic",
        "adj. 奥林匹克运动会的"
      ],
      [
        "continue",
        "v. 继续做；持续"
      ],
      [
        "opera",
        "n. 歌剧；歌剧院"
      ],
      [
        "organise",
        "v. 组织；安排"
      ],
      [
        "confident",
        "adj. 自信的"
      ],
      [
        "nervous",
        "adj. 担忧的"
      ],
      [
        "mistake",
        "n. 错误；失误"
      ],
      [
        "alone",
        "adv. & adj. 独自；单独"
      ],
      [
        "encourage",
        "v. 鼓励；激励"
      ],
      [
        "perform",
        "v. 表演；履行"
      ],
      [
        "heart",
        "n. 心脏；心"
      ],
      [
        "central",
        "adj. 在中心的；首要的"
      ],
      [
        "stage",
        "n. 舞台；阶段；步骤"
      ],
      [
        "finish",
        "v. 完成；结束；用完"
      ],
      [
        "performance",
        "n. 表演；表现"
      ],
      [
        "teenage",
        "adj. 十几岁的"
      ],
      [
        "except",
        "prep. 除……之外"
      ],
      [
        "although",
        "conj. 虽然；尽管"
      ],
      [
        "impossible",
        "adj. 不可能的"
      ],
      [
        "weak",
        "adj. （能力）弱的"
      ],
      [
        "flu",
        "n. 流行性感冒；流感"
      ],
      [
        "ground",
        "n. 地面"
      ],
      [
        "challenge",
        "n. 挑战；质疑；v. 向（某人）挑战"
      ],
      [
        "concept",
        "n. 概念；观念"
      ],
      [
        "focus",
        "v. 集中（注意力）"
      ],
      [
        "key",
        "adj. 关键的；主要的；n. 钥匙；关键；键"
      ],
      [
        "gravity",
        "n. 地球引力；重力"
      ],
      [
        "force",
        "n. 力；权利；v. 强迫"
      ],
      [
        "pull",
        "v. 拉；拽；拖"
      ],
      [
        "towards",
        "prep. 朝；向；趋向"
      ],
      [
        "centre",
        "n. 中心；正中"
      ],
      [
        "compare",
        "v. 比较；比作为"
      ],
      [
        "related",
        "adj. 相关的；有联系的"
      ],
      [
        "similarity",
        "n. 相似点"
      ],
      [
        "reasonable",
        "adj. 合理的"
      ],
      [
        "mine",
        "pron. 我的"
      ],
      [
        "sunflower",
        "n. 向日葵"
      ],
      [
        "deep",
        "adj. 深的"
      ],
      [
        "remind",
        "v. 使想起；提醒"
      ],
      [
        "add",
        "v. 补充说；加；增加"
      ],
      [
        "jasmine",
        "n. 茉莉"
      ],
      [
        "amaze",
        "v. 使惊奇；使惊诧"
      ],
      [
        "fully",
        "adv. 充分地；完全地"
      ],
      [
        "comb",
        "v. 梳，梳理；搜寻；n. 梳子"
      ],
      [
        "surprised",
        "adj. 惊奇的；惊讶的；感觉意外的"
      ],
      [
        "explain",
        "v. 解释；说明"
      ],
      [
        "graduate",
        "v. 毕业；逐渐发展；n. 毕业生"
      ],
      [
        "translator",
        "n. 译者"
      ],
      [
        "confidence",
        "n. 信心；自信心"
      ],
      [
        "follow",
        "v. 接受，听从（忠告、指示等）；跟随；沿着"
      ],
      [
        "passage",
        "n. 章节；段落"
      ],
      [
        "aloud",
        "adv. 出声地；大声地"
      ],
      [
        "actually",
        "adv. 实际上；事实上"
      ],
      [
        "newspaper",
        "n. 报纸"
      ],
      [
        "magazine",
        "n. 杂志；期刊"
      ],
      [
        "ad",
        "n. (=advertisement) 广告"
      ],
      [
        "daily",
        "adj. 每日的；日常的"
      ],
      [
        "movie",
        "n. 电影"
      ],
      [
        "least",
        "pron. & det. 最小的；最少的；adv. 最不……"
      ],
      [
        "explore",
        "v. 探索；探究"
      ],
      [
        "task",
        "n. 任务；工作"
      ],
      [
        "forum",
        "n. 论坛；讨论会"
      ],
      [
        "thought",
        "n. 想法；思想；思考"
      ],
      [
        "contest",
        "n. 比赛；竞赛；竞争"
      ],
      [
        "argue",
        "v. 论证；争论"
      ],
      [
        "completely",
        "adv. 完全地"
      ],
      [
        "attention",
        "n. 注意力；注意"
      ],
      [
        "understanding",
        "n. 理解；谅解；adj. 善解人意的"
      ],
      [
        "respectfully",
        "adv. 恭敬地"
      ],
      [
        "disagree",
        "v. 不同意；不一致"
      ],
      [
        "allow",
        "v. 允许；认可"
      ],
      [
        "control",
        "n. 控制（或操纵）能力；v. 限制；控制"
      ],
      [
        "environment",
        "n. 环境"
      ],
      [
        "prefer",
        "v. 较喜欢"
      ],
      [
        "besides",
        "adv. 此外；prep. 除……之外还"
      ],
      [
        "direct",
        "v. 把……对准（某目标）；指示；adj. 直接的；径直的"
      ],
      [
        "motivate",
        "v. 激励"
      ],
      [
        "debate",
        "n. & v. 辩论"
      ],
      [
        "reason",
        "n. 原因；解释；道理"
      ],
      [
        "suit",
        "v. 适合"
      ],
      [
        "leave",
        "v. 离开"
      ],
      [
        "corn",
        "n. 玉米；谷物；谷粒"
      ],
      [
        "bean",
        "n. 豆；豆荚；豆科植物"
      ],
      [
        "cucumber",
        "n. 黄瓜"
      ],
      [
        "onion",
        "n. 洋葱；葱头"
      ],
      [
        "chop",
        "v. 切碎；砍"
      ],
      [
        "knife",
        "n. (pl. knives) 刀"
      ],
      [
        "soon",
        "adv. 早；立刻；不久"
      ],
      [
        "porridge",
        "n. 粥；面糊；麦片粥"
      ],
      [
        "role",
        "n. 作用；职能；角色"
      ],
      [
        "mental",
        "adj. 精神的；思想的"
      ],
      [
        "growth",
        "n. 成长；增加"
      ],
      [
        "overall",
        "adj. 全面的；总体的"
      ],
      [
        "well-being",
        "n. 健康；康乐"
      ],
      [
        "value",
        "n. 价值；价格；重要性"
      ],
      [
        "sense",
        "n. 感觉；感官；意义"
      ],
      [
        "responsibility",
        "n. 责任"
      ],
      [
        "beneficial",
        "adj. 有利的"
      ],
      [
        "muscle",
        "n. 肌肉；体力"
      ],
      [
        "cooperate",
        "v. 合作"
      ],
      [
        "result",
        "n. 后果；结果；成果；v. （因……）发生"
      ],
      [
        "character",
        "n. 性格；字；角色"
      ],
      [
        "communication",
        "n. 表达；交流"
      ],
      [
        "teenager",
        "n. 青少年"
      ],
      [
        "whether",
        "conj. 不论；是否"
      ],
      [
        "household",
        "n. 家庭"
      ],
      [
        "fitness",
        "n. 健康；健壮"
      ],
      [
        "sickle",
        "n. 镰刀"
      ],
      [
        "bend",
        "v. （使四肢等）弯曲"
      ],
      [
        "stem",
        "n. 茎；柄"
      ],
      [
        "centimetre",
        "n. 厘米"
      ],
      [
        "above",
        "prep. 在……上面；超过"
      ],
      [
        "patient",
        "adj. 有耐心的；能容忍的；n. 病人，患者"
      ],
      [
        "basic",
        "adj. 基本的；基础的"
      ],
      [
        "shower",
        "n. 淋浴"
      ],
      [
        "taste",
        "v. 尝；尝出；n. 味道；爱好"
      ],
      [
        "combine",
        "v. （使）结合"
      ],
      [
        "training",
        "n. 锻炼；培训"
      ],
      [
        "pride",
        "n. 自豪；骄傲"
      ],
      [
        "postman",
        "n. (pl. postmen) 邮递员；邮差"
      ],
      [
        "county",
        "n. 县"
      ],
      [
        "messenger",
        "n. 送信人"
      ],
      [
        "mail",
        "n. 邮件；邮政"
      ],
      [
        "total",
        "n. 总数；总计；adj. 总计的；全部的"
      ],
      [
        "valley",
        "n. 山谷；流域"
      ],
      [
        "Celsius",
        "adj. 摄氏的"
      ],
      [
        "deliver",
        "v. 投递；传送；发表"
      ],
      [
        "package",
        "n. 包；袋；v. 将……包装好"
      ],
      [
        "serve",
        "v. 可用作；提供；服务"
      ],
      [
        "expect",
        "v. 期待；预料；盼望"
      ],
      [
        "service",
        "n. 服务；兵役"
      ],
      [
        "touch",
        "n. 触；碰；v. 触碰；接触"
      ],
      [
        "outside",
        "adj. 外部的；adv. 在外面；向外面"
      ],
      [
        "natural",
        "adj. 自然的"
      ],
      [
        "imagine",
        "v. 想象；设想"
      ],
      [
        "stunning",
        "adj. 令人震惊的"
      ],
      [
        "explorer",
        "n. 探险者"
      ],
      [
        "plateau",
        "n. 高原"
      ],
      [
        "beauty",
        "n. 美丽；美好的东西；美人"
      ],
      [
        "ecological",
        "adj. 生态的"
      ],
      [
        "importance",
        "n. 重要性"
      ],
      [
        "enter",
        "v. 进入；进来；参加"
      ],
      [
        "heritage",
        "n. 遗产"
      ],
      [
        "major",
        "adj. 主要的；大的"
      ],
      [
        "headwaters",
        "n. 上游；河源"
      ],
      [
        "breathtaking",
        "adj. 令人赞叹的；激动人心的；惊人的"
      ],
      [
        "wetland",
        "n. 湿地；沼泽地"
      ],
      [
        "heaven",
        "n. 天堂；极乐之地"
      ],
      [
        "wolf",
        "n. (pl. wolves) 狼"
      ],
      [
        "eagle",
        "n. 雕"
      ],
      [
        "antelope",
        "n. 羚；羚类动物"
      ],
      [
        "creature",
        "n. 生物；动物"
      ],
      [
        "locate",
        "v. 找出……的准确位置；把……安置在"
      ],
      [
        "check",
        "v. & n. 检查"
      ],
      [
        "minus",
        "prep. 减；减去；零下"
      ],
      [
        "number",
        "n. 数字；数量"
      ],
      [
        "civilization",
        "n. 文明"
      ],
      [
        "throughout",
        "prep. & adv. 自始至终；各处；遍及"
      ],
      [
        "adventure",
        "n. 冒险"
      ],
      [
        "playful",
        "adj. 爱嬉戏的；有趣的"
      ],
      [
        "float",
        "v. 漂流；浮动"
      ],
      [
        "search",
        "v. 搜寻；搜索"
      ],
      [
        "hidden",
        "adj. 隐藏的；秘密的"
      ],
      [
        "treasure",
        "n. 宝藏；金银财宝"
      ],
      [
        "jungle",
        "n. （热带）丛林，密林"
      ],
      [
        "island",
        "n. 岛"
      ],
      [
        "market",
        "n. 集市；市场"
      ],
      [
        "professional",
        "adj. 专业的；职业的"
      ],
      [
        "hotel",
        "n. 旅馆；饭店"
      ],
      [
        "expert",
        "adj. 经验（或知识）丰富的；n. 专家；能手"
      ],
      [
        "guide",
        "n. 导游；指南；v. 带领；引导"
      ],
      [
        "transportation",
        "n. 公共交通运输系统；运输业"
      ],
      [
        "create",
        "v. 创建；创造；创作"
      ],
      [
        "valuable",
        "adj. 宝贵的；很有用的"
      ],
      [
        "purpose",
        "n. 目的；用途"
      ],
      [
        "community",
        "n. 社区；社会"
      ],
      [
        "collect",
        "v. 收集；采集；收藏"
      ],
      [
        "rubbish",
        "n. 垃圾；废弃物"
      ],
      [
        "side",
        "n. 一侧，一边；旁边"
      ],
      [
        "shelter",
        "n. 庇护所；遮蔽"
      ],
      [
        "elderly",
        "adj. 年纪较大的"
      ],
      [
        "nursing",
        "n. 护理；看护"
      ],
      [
        "apply",
        "v. 申请；应用"
      ],
      [
        "voluntary",
        "adj. 自愿性的；志愿的"
      ],
      [
        "sincerely",
        "adv. 真诚地"
      ],
      [
        "program",
        "n. 活动安排；课程"
      ],
      [
        "preparation",
        "n. 准备；预备"
      ],
      [
        "grammar",
        "n. 语法"
      ],
      [
        "vocabulary",
        "n. 词汇"
      ],
      [
        "pronunciation",
        "n. 发音"
      ],
      [
        "greet",
        "v. 迎接；欢迎"
      ],
      [
        "donor",
        "n. 捐赠者；捐赠机构"
      ],
      [
        "responsible",
        "adj. 负责的；有责任的；可靠的"
      ],
      [
        "information",
        "n. 信息；通知"
      ],
      [
        "favourable",
        "adj. 有利的"
      ],
      [
        "interpersonal",
        "adj. 人际的"
      ],
      [
        "scan",
        "v. 扫描；察看；浏览"
      ],
      [
        "characteristic",
        "n. 特点"
      ],
      [
        "garbage",
        "n. 垃圾；废物"
      ],
      [
        "conversation",
        "n. 谈话"
      ],
      [
        "comfortable",
        "adj. 舒适的"
      ],
      [
        "notice",
        "v. 看（或听）到；注意到；n. 注意；通知"
      ],
      [
        "host",
        "n. 主持人；主人；东道主；v. 主办，主持"
      ],
      [
        "radio",
        "n. 无线电广播节目；收音机"
      ],
      [
        "briefly",
        "adv. 简短地；短暂地"
      ],
      [
        "exam",
        "n. 考试；检查"
      ],
      [
        "senior",
        "n. 较……年长的人；adj. 年纪大的"
      ],
      [
        "communicate",
        "v. 交流；沟通"
      ],
      [
        "support",
        "v. & n. 帮助；支持"
      ],
      [
        "wisdom",
        "n. 知识；智慧"
      ],
      [
        "shark",
        "n. 鲨鱼"
      ],
      [
        "plastic",
        "n. 塑料；adj. 塑料的；可塑的"
      ],
      [
        "bottle",
        "n. 瓶子；一瓶（的量）"
      ],
      [
        "bin",
        "n. 垃圾箱；大储藏箱"
      ],
      [
        "recycle",
        "v. 回收利用；再利用"
      ],
      [
        "behaviour",
        "n. 行为；举止"
      ],
      [
        "harmful",
        "adj. 有害的"
      ],
      [
        "whale",
        "n. 鲸"
      ],
      [
        "gun",
        "n. 枪；炮"
      ],
      [
        "kilo",
        "n. 千克；公斤"
      ],
      [
        "stomach",
        "n. 胃；腹部"
      ],
      [
        "situation",
        "n. 状况；形势"
      ],
      [
        "worse",
        "adj. 更糟的；更坏的（bad 的比较级）"
      ],
      [
        "global",
        "adj. 全球的；全世界的"
      ],
      [
        "produce",
        "v. 生产；制造"
      ],
      [
        "ton",
        "n. 吨；大量；许多"
      ],
      [
        "goods",
        "n. 商品；货品"
      ],
      [
        "product",
        "n. 产品；结果"
      ],
      [
        "waste",
        "n. 垃圾；浪费；v. 浪费"
      ],
      [
        "affect",
        "v. 影响；使感染"
      ],
      [
        "kill",
        "v. 导致死亡；杀死；破坏"
      ],
      [
        "pollute",
        "v. 污染；弄脏"
      ],
      [
        "suffer",
        "v. 变差；遭受；受苦"
      ],
      [
        "cheap",
        "adj. 便宜的"
      ],
      [
        "option",
        "n. 选项；选择权"
      ],
      [
        "reusable",
        "adj. 可再次使用的"
      ],
      [
        "properly",
        "adv. 恰当地；正确地"
      ],
      [
        "solution",
        "n. 解决办法；溶液"
      ],
      [
        "impact",
        "n. 巨大影响；v. 有作用；冲击"
      ],
      [
        "reduce",
        "v. 减少；降低"
      ],
      [
        "miracle",
        "n. 奇迹"
      ],
      [
        "hardly",
        "adv. 几乎不"
      ],
      [
        "government",
        "n. 政府"
      ],
      [
        "dead",
        "adj. 死气沉沉的；无生命的"
      ],
      [
        "land",
        "n. 土地；陆地；v. 着陆"
      ],
      [
        "forester",
        "n. 林务员；护林人"
      ],
      [
        "beginning",
        "n. 开端；开头"
      ],
      [
        "condition",
        "n. 条件；状况"
      ],
      [
        "harsh",
        "adj. 恶劣的；严酷的"
      ],
      [
        "generation",
        "n. 一代；一辈"
      ],
      [
        "technology",
        "n. 技术；工艺"
      ],
      [
        "survive",
        "v. 存活；幸存；艰难度过"
      ],
      [
        "century",
        "n. 世纪；百年"
      ],
      [
        "spirit",
        "n. 精神；心灵"
      ],
      [
        "inspire",
        "v. 鼓舞"
      ],
      [
        "complete",
        "v. 完成；结束；adj. 完全的"
      ],
      [
        "environmental",
        "adj. 自然环境的；生态环境的"
      ],
      [
        "scenery",
        "n. 风景；景色"
      ],
      [
        "gas",
        "n. 天然气；气体"
      ],
      [
        "oil",
        "n. 石油；原油；油"
      ],
      [
        "coal",
        "n. 煤"
      ],
      [
        "planet",
        "n. 地球；行星"
      ],
      [
        "increase",
        "n. & v. 增加；增长"
      ],
      [
        "effect",
        "n. 影响；效果；结果；v. 引起；使发生"
      ],
      [
        "serious",
        "adj. 严重的；严肃的"
      ],
      [
        "pole",
        "n. （行星的）极；极端"
      ],
      [
        "melt",
        "v. 融化；（使）熔化"
      ],
      [
        "cause",
        "v. 造成；引起；导致；n. 原因；理由；事业"
      ],
      [
        "flood",
        "n. 洪水；大量"
      ],
      [
        "storm",
        "n. 暴风雨"
      ],
      [
        "thankfully",
        "adv. 幸亏；感激地"
      ],
      [
        "action",
        "n. 行动；行为"
      ],
      [
        "device",
        "n. 设备；仪器；方法"
      ],
      [
        "address",
        "v. 设法解决；演讲；n. 地址；演讲"
      ],
      [
        "duty",
        "n. 执勤；责任；义务"
      ],
      [
        "reach",
        "v. 达到；到达；实现"
      ],
      [
        "hole",
        "n. 坑；洞；孔"
      ],
      [
        "seedling",
        "n. 树苗；秧苗，幼苗"
      ],
      [
        "root",
        "n. 根；根源"
      ],
      [
        "press",
        "v. 压，按；催促；n. 报刊；出版社；印刷"
      ],
      [
        "excellent",
        "adj. 太好了；杰出的"
      ],
      [
        "prevent",
        "v. 防止；阻止"
      ],
      [
        "dust",
        "n. 沙土；尘土；灰尘"
      ],
      [
        "spread",
        "v. 扩散；传播；展开"
      ],
      [
        "solar",
        "adj. 太阳的；日光的"
      ],
      [
        "awaken",
        "v. （使）醒来；唤起"
      ],
      [
        "thunder",
        "n. 雷；雷声"
      ],
      [
        "nature",
        "n. 大自然；本性"
      ],
      [
        "blossom",
        "v. 开花；n. 花朵，花簇"
      ],
      [
        "announce",
        "v. 宣布，宣告"
      ],
      [
        "band",
        "n. 乐队"
      ],
      [
        "classic",
        "adj. 传统的；典型的"
      ],
      [
        "budding",
        "adj. 开始发展的"
      ],
      [
        "neither",
        "adv. 也不；det. & pron. 两者都不"
      ],
      [
        "nor",
        "adv. & conj. 也不"
      ],
      [
        "shine",
        "v. 照耀；发光"
      ],
      [
        "remain",
        "v. 仍然是；保持不变"
      ],
      [
        "pleasant",
        "adj. 宜人的；愉快的"
      ],
      [
        "sunshine",
        "n. 阳光；欢乐"
      ],
      [
        "millimetre",
        "n. 毫米"
      ],
      [
        "hundred",
        "num. 一百"
      ],
      [
        "scenic",
        "adj. 风景优美的"
      ],
      [
        "spot",
        "n. 地点；场所"
      ],
      [
        "tourist",
        "n. 游客；观光者"
      ],
      [
        "abroad",
        "adv. 在国外；到国外"
      ],
      [
        "rock",
        "n. 岩石；礁石；v. 摇动；使摇晃"
      ],
      [
        "warmth",
        "n. 热情；温暖；暖和"
      ],
      [
        "low",
        "adj. 低的；矮的"
      ],
      [
        "soccer",
        "n. 足球运动"
      ],
      [
        "jacket",
        "n. 夹克衫；短上衣"
      ],
      [
        "jeans",
        "n. 牛仔裤"
      ],
      [
        "cycling",
        "n. 骑自行车运动"
      ],
      [
        "hike",
        "v. & n. 远足；徒步旅行"
      ],
      [
        "groundhog",
        "n. 土拨鼠"
      ],
      [
        "sugar",
        "n. 糖；食糖"
      ],
      [
        "bush",
        "n. 灌木；丛林，荒野"
      ],
      [
        "maple",
        "n. 槭树；枫树"
      ],
      [
        "syrup",
        "n. 糖浆；糖水"
      ],
      [
        "biology",
        "n. 生物学；生理"
      ],
      [
        "yard",
        "n. 院子；园圃；场地"
      ],
      [
        "purple",
        "adj. 紫色的；n. 紫色"
      ],
      [
        "stake",
        "n. 桩；篱笆桩"
      ],
      [
        "several",
        "pron. 几个；数个"
      ],
      [
        "might",
        "modal v. 可能；也许"
      ],
      [
        "honour",
        "v. 尊敬，尊重（某人）；n. 荣幸；荣誉；尊敬"
      ],
      [
        "relationship",
        "n. 关系；联系"
      ],
      [
        "upon",
        "prep. 与 on 同义"
      ],
      [
        "decorate",
        "v. 装饰；布置"
      ],
      [
        "ceiling",
        "n. 天花板；上限"
      ],
      [
        "tape",
        "n. 胶带；磁带；带子"
      ],
      [
        "ladder",
        "n. 梯子；阶梯；途径"
      ],
      [
        "lie",
        "v. 躺；存在；说谎"
      ],
      [
        "sore",
        "adj. 疼痛的；酸痛的"
      ],
      [
        "voice",
        "n. 声音；嗓音"
      ],
      [
        "sir",
        "n. 老师；先生，阁下"
      ],
      [
        "opposite",
        "n. 对立面；反面；adj. 相反的；对面的"
      ],
      [
        "ambulance",
        "n. 救护车"
      ],
      [
        "necessary",
        "adj. 必要的；必需的"
      ],
      [
        "broken",
        "adj. 伤残的；破坏了的"
      ],
      [
        "X-ray",
        "n. X 光照片；X 射线"
      ],
      [
        "case",
        "n. 情况；实例；案件"
      ],
      [
        "safety",
        "n. 安全；安全处所"
      ],
      [
        "emergency",
        "n. 紧急情况"
      ],
      [
        "firefighter",
        "n. 消防队员"
      ],
      [
        "exit",
        "n. 出口；通道"
      ],
      [
        "drill",
        "n. & v. 训练"
      ],
      [
        "alarm",
        "n. 警报器；警报；v. 使惊恐；使担心"
      ],
      [
        "ring",
        "v. 发出铃声；给……打电话；n. 铃声；戒指；环状物"
      ],
      [
        "wet",
        "adj. 湿的；下雨的"
      ],
      [
        "towel",
        "n. 毛巾；手巾；纸巾"
      ],
      [
        "extinguisher",
        "n. 灭火器"
      ],
      [
        "aid",
        "n. & v. 帮助；援助"
      ],
      [
        "CPR",
        "abbr. (=cardiopulmonary resuscitation) 心肺复苏"
      ],
      [
        "crowd",
        "n. 人群；群众；v. 挤满；涌入"
      ],
      [
        "avoid",
        "v. 避免；防止；避开"
      ],
      [
        "drown",
        "v. 淹死；溺死；淹没"
      ],
      [
        "baseball",
        "n. 棒球运动；棒球"
      ],
      [
        "wham",
        "exclam. 砰，嘭"
      ],
      [
        "blood",
        "n. 血，血液"
      ],
      [
        "bleed",
        "v. 流血；给（某人）放血"
      ],
      [
        "ugly",
        "adj. 难看的"
      ],
      [
        "pain",
        "n. （身体上的）疼痛"
      ],
      [
        "helmet",
        "n. 头盔"
      ],
      [
        "sharp",
        "adj. 锋利的；急剧的"
      ],
      [
        "pretty",
        "adv. 相当；颇；非常；adj. 漂亮的；美观的"
      ],
      [
        "scary",
        "adj. 吓人的；恐怖的"
      ],
      [
        "shout",
        "v. 呼喊；喊叫；大声说"
      ],
      [
        "truck",
        "n. 卡车；手推车"
      ],
      [
        "hug",
        "n. & v. 拥抱"
      ],
      [
        "kiss",
        "n. & v. 吻"
      ],
      [
        "careless",
        "adj. 粗心的"
      ],
      [
        "accident",
        "n. 事故；意外"
      ],
      [
        "reporter",
        "n. 记者"
      ],
      [
        "roll",
        "v. 滚动，转动；翻转"
      ],
      [
        "chemistry",
        "n. 化学"
      ],
      [
        "fault",
        "n. 责任；错误；缺点"
      ],
      [
        "icy",
        "adj. 结满冰的；冰冷的"
      ],
      [
        "shock",
        "n. 震惊；休克；剧烈震动；v. 使震惊；使气愤"
      ],
      [
        "shoulder",
        "n. 肩，肩膀"
      ],
      [
        "wound",
        "n. 伤口，创伤；v. 使受伤"
      ],
      [
        "recover",
        "v. 康复；痊愈"
      ],
      [
        "return",
        "v. 返回；退还；n. 返回；回报"
      ],
      [
        "bathroom",
        "n. 浴室；卫生间"
      ],
      [
        "certain",
        "adj. 某事，某人；肯定的；pron. 某些"
      ],
      [
        "boiling",
        "adj. 炽热的；很热的"
      ],
      [
        "smoke",
        "n. 烟；吸烟；v. 吸（烟）；冒烟"
      ],
      [
        "oven",
        "n. 烤箱；烤炉"
      ],
      [
        "electric",
        "adj. 电的；用电的"
      ],
      [
        "company",
        "n. 公司；陪伴"
      ],
      [
        "danger",
        "n. 危险；风险"
      ],
      [
        "media",
        "n. 大众传播媒介"
      ],
      [
        "send",
        "v. 发送；邮寄；派遣"
      ],
      [
        "click",
        "v. & n. 点击"
      ],
      [
        "virus",
        "n. 病毒；病毒性疾病"
      ],
      [
        "era",
        "n. 时代；年代；纪元"
      ],
      [
        "publish",
        "v. 发表；出版；公布"
      ],
      [
        "view",
        "n. （个人的）看法，意见；v. 把……视为"
      ],
      [
        "bully",
        "v. 恐吓；伤害；胁迫"
      ],
      [
        "message",
        "n. 信息，消息"
      ],
      [
        "private",
        "adj. 私人的；个人的"
      ],
      [
        "block",
        "v. 拉黑，屏蔽；阻碍；n. 街区；大楼；障碍物"
      ],
      [
        "trust",
        "n. & v. 信任；信赖；相信"
      ],
      [
        "adult",
        "n. 成年人；成年动物"
      ],
      [
        "especially",
        "adv. 尤其；特别"
      ],
      [
        "benefit",
        "n. 好处；利益；v. 有用，对……有益"
      ],
      [
        "stress",
        "n. 压力；重要性；v. 强调；使紧张"
      ],
      [
        "coordination",
        "n. 协调；配合"
      ],
      [
        "athlete",
        "n. 运动员"
      ],
      [
        "joy",
        "n. 快乐；乐趣；愉快"
      ],
      [
        "historical",
        "adj. 历史（学）的"
      ],
      [
        "fast-paced",
        "adj. 步调快的；节奏快的"
      ],
      [
        "memory",
        "n. 记忆力；记忆"
      ],
      [
        "since",
        "conj. & prep. 自……以来"
      ],
      [
        "gold",
        "adj. 金的，金制的；金色的；n. 金；黄金；金色"
      ],
      [
        "medal",
        "n. 奖章；勋章；纪念章"
      ],
      [
        "victory",
        "n. 胜利；成功"
      ],
      [
        "achievement",
        "n. 成就；完成"
      ],
      [
        "already",
        "adv. 已经；早已"
      ],
      [
        "nowadays",
        "adv. 现今；目前"
      ],
      [
        "refer",
        "v. 指；提到；涉及"
      ],
      [
        "hockey",
        "n. 冰球；曲棍球"
      ],
      [
        "diving",
        "n. 跳水运动；潜水"
      ],
      [
        "coach",
        "n. 教练"
      ],
      [
        "courage",
        "n. 勇气；勇敢"
      ],
      [
        "influence",
        "v. & n. 影响"
      ],
      [
        "shed",
        "v. 流，洒；落；去除"
      ],
      [
        "tear",
        "n. 眼泪；泪珠；泪水"
      ],
      [
        "glory",
        "n. 光荣；辉煌；荣誉"
      ],
      [
        "nation",
        "n. 国家；民族"
      ],
      [
        "determination",
        "n. 决心"
      ],
      [
        "teamwork",
        "n. 团队合作"
      ],
      [
        "tough",
        "adj. 困难的；坚韧的"
      ],
      [
        "shot",
        "n. 击球；射击；发射"
      ],
      [
        "blame",
        "v. 责备；归咎于；n. 责备；指责"
      ],
      [
        "encouragement",
        "n. 鼓励"
      ],
      [
        "positive",
        "adj. 积极的；正面的"
      ],
      [
        "atmosphere",
        "n. 气氛；大气"
      ],
      [
        "court",
        "n. 球场；法院；宫廷"
      ],
      [
        "rope",
        "n. 绳；绳索"
      ],
      [
        "sit-up",
        "n. 仰卧起坐"
      ],
      [
        "push-up",
        "n. 俯卧撑"
      ],
      [
        "compete",
        "v. 竞争；参加比赛"
      ],
      [
        "balance",
        "v. 使平衡；相抵；n. 平衡；余额"
      ],
      [
        "chopstick",
        "n. 筷子"
      ],
      [
        "modern",
        "adj. 现代的；先进的"
      ],
      [
        "meeting",
        "n. 会议；集会"
      ],
      [
        "international",
        "adj. 国际的"
      ],
      [
        "found",
        "v. 创建；创办；建立"
      ],
      [
        "background",
        "n. 底色；背景"
      ],
      [
        "mobile",
        "adj. 移动式的"
      ],
      [
        "entrance",
        "n. 入口；进入"
      ],
      [
        "likely",
        "adj. 很可能的；似乎合适的；adv. 很可能"
      ],
      [
        "record",
        "v. 录制；记录；记载；n. 记录；唱片"
      ],
      [
        "copyright",
        "n. 版权；著作权"
      ],
      [
        "law",
        "n. 法律；法规；法学"
      ],
      [
        "download",
        "v. 下载"
      ],
      [
        "public",
        "adj. 公共的；公众的"
      ],
      [
        "silence",
        "n. 沉默；寂静"
      ],
      [
        "golden",
        "adj. 珍贵的；金的"
      ],
      [
        "footprint",
        "n. 脚印；足迹"
      ],
      [
        "promote",
        "v. 促进；提升；促销"
      ],
      [
        "rule",
        "n. 规则；规章；统治"
      ],
      [
        "common",
        "adj. 共同的；普通的"
      ],
      [
        "citizen",
        "n. 公民；市民"
      ],
      [
        "regulate",
        "v. 约束；调节；控制"
      ],
      [
        "pedestrian",
        "n. 行人；步行者"
      ],
      [
        "cyclist",
        "n. 骑自行车的人"
      ],
      [
        "therefore",
        "adv. 因此；所以"
      ],
      [
        "signal",
        "n. 标志；指示灯；信号"
      ],
      [
        "lane",
        "n. 车道；小路"
      ],
      [
        "passenger",
        "n. 乘客；旅客"
      ],
      [
        "seat",
        "n. 座位；席位"
      ],
      [
        "belt",
        "n. 带；腰带"
      ],
      [
        "zebra",
        "n. 斑马"
      ],
      [
        "crossing",
        "n. 人行横道"
      ],
      [
        "cross",
        "v. 横过；越过"
      ],
      [
        "according to",
        "prep. 根据"
      ],
      [
        "suitable",
        "adj. 合适的；适当的"
      ],
      [
        "spoken",
        "adj. 口头的；口语的"
      ],
      [
        "somewhere",
        "adv. 在某处"
      ],
      [
        "yell",
        "v. 大叫；叫喊；n. 喊声；喊叫"
      ],
      [
        "hallway",
        "n. 走廊；过道"
      ],
      [
        "test",
        "n. & v. 测试；检验"
      ],
      [
        "recognise",
        "v. 接受；认识；认出"
      ],
      [
        "disrespectful",
        "adj. 无礼的；不尊敬的"
      ],
      [
        "western",
        "adj. 西方的；西部的"
      ],
      [
        "distance",
        "n. 距离；间隔；远方"
      ],
      [
        "rude",
        "adj. 无礼的；粗鲁的"
      ],
      [
        "depend",
        "v. 取决于；依靠"
      ],
      [
        "shake",
        "v. 摇；摇动"
      ],
      [
        "hide",
        "v. 隐藏；躲藏"
      ],
      [
        "hood",
        "n. 兜帽；折叠式车篷"
      ],
      [
        "boundary",
        "n. 界限；分界线"
      ],
      [
        "warn",
        "v. 警告；提醒"
      ],
      [
        "nod",
        "v. 点头；打盹"
      ],
      [
        "society",
        "n. 社会；社团"
      ],
      [
        "ever",
        "adv. 从来；曾经；始终"
      ],
      [
        "false",
        "adj. 假的；错误的"
      ],
      [
        "negative",
        "adj. 有害的；消极的"
      ],
      [
        "litter",
        "v. 乱扔；使乱七八糟；n. 垃圾；乱放的杂物"
      ],
      [
        "mess",
        "n. 肮脏；杂乱；混乱"
      ],
      [
        "strange",
        "adj. 奇怪的；陌生的"
      ],
      [
        "within",
        "prep. 在……之内"
      ],
      [
        "airport",
        "n. 机场；航空站"
      ],
      [
        "board",
        "v. 上船（或火车、飞机等）；n. 板；木板"
      ],
      [
        "either",
        "adv. 也（用于否定词组后）；det. & pron. （两者中的）任何一个"
      ],
      [
        "punish",
        "v. 处罚；惩罚"
      ],
      [
        "pack",
        "v. 备有；收拾（行李）；装（箱）；n. 大背包；一捆；一包"
      ],
      [
        "invention",
        "n. 发明；创造"
      ],
      [
        "greatly",
        "adv. 大大地；非常；很"
      ],
      [
        "telephone",
        "n. 电话；电话机"
      ],
      [
        "easily",
        "adv. 容易地；不费力地"
      ],
      [
        "bulb",
        "n. 电灯泡"
      ],
      [
        "machine",
        "n. 机器；机械装置"
      ],
      [
        "powered",
        "adj. 由……驱动的"
      ],
      [
        "knowledge",
        "n. 知识；信息"
      ],
      [
        "entertainment",
        "n. 娱乐"
      ],
      [
        "absolutely",
        "adv. 当然；完全地"
      ],
      [
        "invent",
        "v. 发明；创造；虚构"
      ],
      [
        "period",
        "n. 时期；阶段"
      ],
      [
        "fascinating",
        "adj. 极有吸引力的"
      ],
      [
        "creativity",
        "n. 创造力；创造性"
      ],
      [
        "wheel",
        "n. 轮子；车轮；方向盘"
      ],
      [
        "wagon",
        "n. 四轮载重马车（或牛车）；小推车"
      ],
      [
        "power",
        "n. 动力；能力；权力；电力；v. 驱动；推动"
      ],
      [
        "compass",
        "n. 指南针；罗盘"
      ],
      [
        "canal",
        "n. 运河；灌溉渠"
      ],
      [
        "waterway",
        "n. 水路；航道"
      ],
      [
        "speed",
        "n. 速度；速率；v. 加速；促进"
      ],
      [
        "eco-friendly",
        "adj. 环保的"
      ],
      [
        "spaceship",
        "n. （航天）飞船"
      ],
      [
        "widely",
        "adv. 广泛地；普遍地"
      ],
      [
        "tool",
        "n. 工具；方法"
      ],
      [
        "spell",
        "v. 拼写；拼成"
      ],
      [
        "print",
        "v. 印刷；打印；发表"
      ],
      [
        "dictionary",
        "n. 词典；字典"
      ],
      [
        "simply",
        "adv. 简单地；仅仅"
      ],
      [
        "AI",
        "abbr. (=artificial intelligence) 人工智能"
      ],
      [
        "definition",
        "n. 释义；解释"
      ],
      [
        "application",
        "n. (=app) 应用程序；应用；申请；请求"
      ],
      [
        "pour",
        "v. 倒；下大雨"
      ],
      [
        "pasteurize",
        "v. 用巴氏杀菌法消毒"
      ],
      [
        "process",
        "n. 过程；流程；v. 处理；加工"
      ],
      [
        "heat",
        "v. 加热；（使）变暖；n. 热；温度"
      ],
      [
        "raw",
        "adj. 未经加工的；生的"
      ],
      [
        "bacteria",
        "n. 细菌"
      ],
      [
        "germ",
        "n. 病菌；细菌；微生物"
      ],
      [
        "dairy",
        "n. 牛奶场；乳品店；乳制品；adj. 牛奶的；乳品业的"
      ],
      [
        "scientist",
        "n. 科学家"
      ],
      [
        "microbiologist",
        "n. 微生物学家"
      ],
      [
        "toast",
        "n. 干杯；敬酒；烤面包片；v. 为……干杯；烤"
      ],
      [
        "freeze",
        "v. （使）冻结；结冰"
      ],
      [
        "refrigerator",
        "n. (=fridge) 冰箱"
      ],
      [
        "energy",
        "n. 能量；能源"
      ],
      [
        "emperor",
        "n. 皇帝"
      ],
      [
        "literature",
        "n. 文学；文学作品"
      ],
      [
        "fable",
        "n. 寓言；寓言故事；谎言"
      ],
      [
        "fairy tale",
        "n. 童话故事"
      ],
      [
        "meaningful",
        "adj. 意味深长的"
      ],
      [
        "moral",
        "n. 寓意；品行"
      ],
      [
        "fiction",
        "n. 小说；虚构的事"
      ],
      [
        "novel",
        "n. （长篇）小说；adj. 新颖的；与众不同的"
      ],
      [
        "quarter",
        "n. 四分之一；一刻钟"
      ],
      [
        "underwater",
        "adj. 水下的"
      ],
      [
        "discovery",
        "n. 发现；发觉"
      ],
      [
        "familiar",
        "adj. 熟悉的"
      ],
      [
        "inspiration",
        "n. 灵感"
      ],
      [
        "honest",
        "adj. 诚实的；老实的"
      ],
      [
        "woodcutter",
        "n. 樵夫"
      ],
      [
        "axe",
        "n. 斧"
      ],
      [
        "appear",
        "v. 出现；似乎；抵达"
      ],
      [
        "suddenly",
        "adv. 突然；忽然"
      ],
      [
        "silver",
        "n. 银；银币；银白色；adj. 银色的；银白色的"
      ],
      [
        "honesty",
        "n. 诚实；老实"
      ],
      [
        "policy",
        "n. 为人之道；政策"
      ],
      [
        "empty",
        "adj. 空的；无意义的"
      ],
      [
        "wonderland",
        "n. 仙境；奇境"
      ],
      [
        "mad",
        "adj. 很生气；疯的"
      ],
      [
        "frightened",
        "adj. 害怕的；受惊的"
      ],
      [
        "dare",
        "v. 敢于"
      ],
      [
        "frozen",
        "adj. 冰封的；封冻的"
      ],
      [
        "musician",
        "n. 乐师；音乐家"
      ],
      [
        "tranquil",
        "adj. 安静的"
      ],
      [
        "hoar frost",
        "n. 霜；冰霜"
      ],
      [
        "bow",
        "v. 低（头）；鞠躬"
      ],
      [
        "homesickness",
        "n. 思乡"
      ],
      [
        "tune",
        "n. 曲调；曲子；v. 调音；调整"
      ],
      [
        "weigh",
        "v. 认真考虑；权衡；称重量"
      ],
      [
        "poetry",
        "n. 诗歌；诗"
      ],
      [
        "dollar",
        "n. 元（美国、加拿大、澳大利亚等国的货币单位）"
      ],
      [
        "office",
        "n. 办公室；办公楼"
      ],
      [
        "lawyer",
        "n. 律师"
      ],
      [
        "cash",
        "n. 现金；金钱"
      ],
      [
        "packet",
        "n. 小袋；小包；小盒"
      ],
      [
        "forever",
        "adv. 永远"
      ],
      [
        "smooth",
        "adj. 光滑的；平整的"
      ],
      [
        "refuse",
        "v. 拒绝；回绝"
      ],
      [
        "attack",
        "v. & n. 攻击"
      ],
      [
        "brave",
        "adj. 勇敢的；无畏的"
      ],
      [
        "mention",
        "v. 提到；写到；说到"
      ],
      [
        "palace",
        "n. 王宫；宫殿；总统府"
      ],
      [
        "himself",
        "pron. 他自己"
      ],
      [
        "bedroom",
        "n. 卧室"
      ],
      [
        "collection",
        "n. 收藏品；作品集"
      ],
      [
        "stamp",
        "n. 邮票；印；印记"
      ],
      [
        "shell",
        "n. 贝壳；壳；壳体"
      ],
      [
        "currency",
        "n. 货币"
      ],
      [
        "spade",
        "n. 锹；铲"
      ],
      [
        "BCE",
        "abbr. (=before the Common Era) 公元前"
      ],
      [
        "coin",
        "n. 金属货币；硬币"
      ],
      [
        "dynasty",
        "n. 朝代"
      ],
      [
        "trading",
        "n. 交易；贸易"
      ],
      [
        "digital",
        "adj. 数字式的；数码的"
      ],
      [
        "patent",
        "n. 专利；专利证书；adj. 有专利的"
      ],
      [
        "transfer",
        "n. 转让；转移"
      ],
      [
        "female",
        "adj. 女性的；雌的"
      ],
      [
        "paratrooper",
        "n. 空降兵"
      ],
      [
        "husband",
        "n. 丈夫"
      ],
      [
        "medical",
        "adj. 医学的；医疗的"
      ],
      [
        "prescription",
        "n. 处方；药方"
      ],
      [
        "military",
        "adj. 军事的；军队的"
      ],
      [
        "uniform",
        "n. 制服；统一服装；adj. 一致的"
      ],
      [
        "savings",
        "n. 存款"
      ],
      [
        "exchange",
        "n. & v. 交换；交流"
      ],
      [
        "trade",
        "v. 交换；交易；n. 交易；贸易"
      ],
      [
        "afford",
        "v. 买得起；承担得起"
      ],
      [
        "achieve",
        "v. 达到；完成"
      ],
      [
        "goal",
        "n. 目标；目的；球门"
      ],
      [
        "college",
        "n. 大学；学院"
      ],
      [
        "peace",
        "n. 和平；安静"
      ],
      [
        "wisely",
        "adv. 聪明地；明智地"
      ],
      [
        "responsibly",
        "adv. 认真负责地；明事理地；可信赖地"
      ],
      [
        "grateful",
        "adj. 感激的"
      ],
      [
        "sale",
        "n. 特价销售；销售；销售量"
      ],
      [
        "cotton",
        "n. 棉；棉花；棉织物"
      ],
      [
        "blouse",
        "n. （女士）衬衫"
      ],
      [
        "disappointed",
        "adj. 失望的"
      ],
      [
        "expensive",
        "adj. 昂贵的"
      ],
      [
        "price",
        "n. 价格；代价；v. 给……定价；标价"
      ],
      [
        "curious",
        "adj. 求知欲强的；好奇的"
      ],
      [
        "patiently",
        "adv. 耐心地"
      ],
      [
        "desire",
        "v. 渴望；期望；n. 愿望；渴望；欲望"
      ],
      [
        "manage",
        "v. 明智地使用（金钱、时间、信息等）；管理"
      ],
      [
        "decision",
        "n. 决定；抉择"
      ],
      [
        "none",
        "pron. 没有一个；毫无"
      ],
      [
        "pocket",
        "n. 口袋"
      ],
      [
        "cent",
        "n. 分；分币"
      ],
      [
        "violin",
        "n. 小提琴"
      ],
      [
        "population",
        "n. 人口"
      ],
      [
        "standard",
        "adj. （符合）标准的；n. 标准，规范"
      ],
      [
        "unit",
        "n. 单位；单元"
      ],
      [
        "disaster",
        "n. 灾难；灾害"
      ],
      [
        "earthquake",
        "n. 地震"
      ],
      [
        "typhoon",
        "n. 台风"
      ],
      [
        "wildfire",
        "n. 野火"
      ],
      [
        "powerful",
        "adj. 力量大的"
      ],
      [
        "object",
        "n. 物体；目标；宾语；v. 反对"
      ],
      [
        "indoors",
        "adv. 在室内"
      ],
      [
        "shut",
        "v. 关闭；（使）关门；adj. 关闭；停业"
      ],
      [
        "lightning",
        "n. 闪电"
      ],
      [
        "authority",
        "n. 官方；权力"
      ],
      [
        "advise",
        "v. 建议；劝告"
      ],
      [
        "throat",
        "n. 喉咙；咽喉"
      ],
      [
        "lung",
        "n. 肺"
      ],
      [
        "occur",
        "v. 发生；出现"
      ],
      [
        "anytime",
        "adv. 在任何时候"
      ],
      [
        "survival",
        "n. 生存；幸存"
      ],
      [
        "secondary",
        "adj. 次生的"
      ],
      [
        "landslide",
        "n. 滑坡，崩塌"
      ],
      [
        "destruction",
        "n. 破坏；毁灭"
      ],
      [
        "tsunami",
        "n. 海啸"
      ],
      [
        "coastal",
        "adj. 沿海的"
      ],
      [
        "damage",
        "v. & n. 损害；毁坏"
      ],
      [
        "nuclear",
        "adj. 原子能的；核能的"
      ],
      [
        "explosion",
        "n. 爆炸"
      ],
      [
        "radioactivity",
        "n. 放射线；放射性"
      ],
      [
        "highlight",
        "v. 突出；强调；n. 最精彩的部分"
      ],
      [
        "chain",
        "n. 一连串（人或事）；链子"
      ],
      [
        "per",
        "prep. 每；每一"
      ],
      [
        "amount",
        "n. 数量；数额"
      ],
      [
        "overflow",
        "v. & n. 漫出"
      ],
      [
        "destroy",
        "v. 破坏；消灭"
      ],
      [
        "troop",
        "n. 军队；士兵；连队"
      ],
      [
        "successfully",
        "adv. 成功地"
      ],
      [
        "grassland",
        "n. 草原；草地"
      ],
      [
        "badly",
        "adv. 严重地；非常"
      ],
      [
        "real",
        "adj. 真实的；实在的"
      ],
      [
        "gate",
        "n. 闸门；大门；大门口"
      ],
      [
        "aim",
        "v. 力求达到；目的是；瞄准；n. 目的；目标；瞄准"
      ],
      [
        "congratulation",
        "n. 祝贺"
      ],
      [
        "ache",
        "v. & n. 疼痛"
      ],
      [
        "hamburger",
        "n. 汉堡"
      ],
      [
        "biscuit",
        "n. 饼干"
      ],
      [
        "stomachache",
        "n. 胃痛；腹痛"
      ],
      [
        "thirsty",
        "adj. 渴的；干旱的"
      ],
      [
        "iced",
        "adj. 冰镇的；装冰的"
      ],
      [
        "pill",
        "n. 药丸；药片"
      ],
      [
        "forehead",
        "n. 前额，额头"
      ],
      [
        "pale",
        "adj. 苍白的；暗淡的"
      ],
      [
        "sensible",
        "adj. 合理的；明智的"
      ],
      [
        "dietary",
        "adj. 饮食的"
      ],
      [
        "guideline",
        "n. 指南；参考；准则"
      ],
      [
        "bottom",
        "n. 底部，最下部；adj. 底部的；最后的"
      ],
      [
        "grain",
        "n. 谷物；颗粒"
      ],
      [
        "cereal",
        "n. 谷物；谷类食物"
      ],
      [
        "based",
        "adj. 以……为重要部分；（以某事）为基础（或根据）"
      ],
      [
        "mutton",
        "n. 羊肉"
      ],
      [
        "soybean",
        "n. 大豆"
      ],
      [
        "nut",
        "n. 坚果；螺母"
      ],
      [
        "base",
        "n. 根基；基底；基础；v. 以……为据点"
      ],
      [
        "regular",
        "adj. 频繁的；有规律的"
      ],
      [
        "pressure",
        "n. 压力；压强"
      ],
      [
        "energetic",
        "adj. 精力充沛的"
      ],
      [
        "unable",
        "adj. 不能的；无能力的"
      ],
      [
        "brush",
        "v. 刷；拂；n. 刷子；画笔"
      ],
      [
        "tooth",
        "n. (pl. teeth) 牙齿"
      ],
      [
        "wheelchair",
        "n. 轮椅"
      ],
      [
        "laptop",
        "n. 笔记本电脑"
      ],
      [
        "married",
        "adj. 已婚的；结婚的"
      ],
      [
        "son",
        "n. 儿子；孩子"
      ],
      [
        "kick",
        "v. 踢；踹"
      ],
      [
        "daughter",
        "n. 女儿"
      ],
      [
        "keyboard",
        "n. 键盘式电子乐器；键盘"
      ],
      [
        "disabled",
        "adj. 残疾的；无能力的"
      ],
      [
        "cloud",
        "n. 云；一团；阴影"
      ],
      [
        "lining",
        "n. 内衬；衬层"
      ],
      [
        "jog",
        "v. 慢跑"
      ],
      [
        "bone",
        "n. 骨；骨骼"
      ],
      [
        "mood",
        "n. 情绪；心情"
      ],
      [
        "belonging",
        "n. 归属"
      ],
      [
        "belong",
        "v. 适应；属于"
      ],
      [
        "judgment",
        "n. 评价；看法"
      ],
      [
        "bat",
        "n. 球板；球拍"
      ],
      [
        "relaxed",
        "adj. 放松的；自在的"
      ],
      [
        "illness",
        "n. 疾病；病"
      ],
      [
        "cancer",
        "n. 癌；癌症"
      ],
      [
        "whenever",
        "conj. 无论何时"
      ],
      [
        "somebody",
        "pron. (=someone) 某人；重要人物"
      ],
      [
        "account",
        "n. 解释；账目；描述"
      ],
      [
        "tradition",
        "n. 传统；传统的信仰（或风俗）"
      ],
      [
        "fit",
        "adj. 健康的；适合的；v. 适合"
      ],
      [
        "kung fu",
        "n. 功夫（中国武术）"
      ],
      [
        "misunderstanding",
        "n. 误会；误解"
      ],
      [
        "fix",
        "v. 修理；安装"
      ],
      [
        "difficulty",
        "n. 困难；困境"
      ],
      [
        "partner",
        "n. 伙伴；搭档"
      ],
      [
        "succeed",
        "v. 成功；继承"
      ],
      [
        "satisfied",
        "adj. 满意的"
      ],
      [
        "hate",
        "n. & v. 憎恨；厌恶"
      ],
      [
        "anger",
        "n. 怒；怒火"
      ],
      [
        "seriously",
        "adv. 严重地；严肃地"
      ],
      [
        "hopefully",
        "adv. 有希望地"
      ],
      [
        "president",
        "n. 主席；总统"
      ],
      [
        "council",
        "n. 委员会；理事会"
      ],
      [
        "opinion",
        "n. 意见；想法"
      ],
      [
        "successful",
        "adj. 成功的"
      ],
      [
        "bake",
        "n. 烘烤食品；v. 烘烤；烘焙"
      ],
      [
        "divide",
        "v. （使）分开；分配"
      ],
      [
        "charity",
        "n. 慈善；慈善机构"
      ],
      [
        "agreement",
        "n. （意见或看法）一致；协定"
      ],
      [
        "satisfy",
        "v. 使满意；使满足"
      ],
      [
        "proper",
        "adj. 恰当的；正确的"
      ],
      [
        "joke",
        "n. 笑话；玩笑；笑柄；v. 开玩笑；说笑话"
      ],
      [
        "listener",
        "n. 听者；听众"
      ],
      [
        "contact",
        "n. 接触；联系；v. 联系；联络"
      ],
      [
        "promise",
        "n. & v. 承诺"
      ],
      [
        "cancel",
        "v. 取消；终止"
      ],
      [
        "leader",
        "n. 领导者；首领"
      ],
      [
        "disappointment",
        "n. 失望"
      ],
      [
        "absent",
        "adj. 缺席的"
      ],
      [
        "paragraph",
        "n. 段；段落"
      ],
      [
        "shame",
        "n. 羞耻；耻辱"
      ],
      [
        "silly",
        "adj. 愚蠢的；傻的"
      ],
      [
        "solve",
        "v. 解决；解答"
      ],
      [
        "instruction",
        "n. 指示；命令"
      ],
      [
        "playwright",
        "n. 剧作家"
      ],
      [
        "translate",
        "v. 被翻译；翻译"
      ],
      [
        "enrich",
        "v. 充实；使丰富"
      ],
      [
        "alive",
        "adj. 继续存在；活着；有活力"
      ],
      [
        "worth",
        "adj. 值得，有价值"
      ],
      [
        "artwork",
        "n. 艺术作品；插图"
      ],
      [
        "calligraphy",
        "n. 书法"
      ],
      [
        "drama",
        "n. 戏剧；戏剧艺术"
      ],
      [
        "legendary",
        "adj. 传奇的；著名的；传说的"
      ],
      [
        "ink",
        "n. 墨水；墨汁；油墨"
      ],
      [
        "slab",
        "n. 厚板，厚块；厚片"
      ],
      [
        "lay",
        "v. 放置；铺放；产（卵）"
      ],
      [
        "grind",
        "v. 磨碎；碾碎"
      ],
      [
        "immerse",
        "v. 使浸没于；沉浸在"
      ],
      [
        "grab",
        "v. 抓住；攫取；n. 夺取；抓取"
      ],
      [
        "harmony",
        "n. 和谐；协调"
      ],
      [
        "rhythm",
        "n. 节奏；韵律"
      ],
      [
        "source",
        "n. 来源；起源；原因"
      ],
      [
        "distinct",
        "adj. 独特的；有区别的"
      ],
      [
        "calligrapher",
        "n. 书法家"
      ],
      [
        "mix",
        "v. 混和"
      ],
      [
        "emotion",
        "n. 情感；情绪"
      ],
      [
        "stroke",
        "n. 笔画"
      ],
      [
        "angle",
        "n. 角度；立场"
      ],
      [
        "appreciate",
        "v. 欣赏；感激"
      ],
      [
        "impressive",
        "adj. 令人赞叹的；给人印象深刻的"
      ],
      [
        "artistic",
        "adj. 艺术的"
      ],
      [
        "position",
        "n. 地位；位置"
      ],
      [
        "audience",
        "n. 观众，听众"
      ],
      [
        "dialogue",
        "n. 对话，对白"
      ],
      [
        "couple",
        "n. 数个；一对"
      ],
      [
        "complex",
        "adj. 复杂的；难懂的"
      ],
      [
        "actor",
        "n. 演员"
      ],
      [
        "actress",
        "n. 女演员"
      ],
      [
        "director",
        "n. 导演；经理"
      ],
      [
        "involve",
        "v. 包含；涉及"
      ],
      [
        "budget",
        "n. 预算"
      ],
      [
        "comedy",
        "n. 喜剧；诙谐"
      ],
      [
        "humour",
        "n. 幽默；幽默感"
      ],
      [
        "wander",
        "n. & v. 游荡"
      ],
      [
        "war",
        "n. 战争；斗争"
      ],
      [
        "battle",
        "n. 战役；战斗"
      ],
      [
        "contribution",
        "n. 贡献；捐款"
      ],
      [
        "painter",
        "n. 画家；油漆匠"
      ],
      [
        "itself",
        "pron. 它本身；它自己"
      ],
      [
        "artist",
        "n. 艺术家；画家；大师"
      ],
      [
        "exception",
        "n. 例外"
      ],
      [
        "lifetime",
        "n. 一生；终生"
      ],
      [
        "master",
        "n. 绘画大师；能手"
      ],
      [
        "among",
        "prep. 在（三者或以上）中"
      ],
      [
        "dwell",
        "v. 居住；栖身"
      ],
      [
        "masterpiece",
        "n. 杰作"
      ],
      [
        "surround",
        "v. 环绕；包围"
      ],
      [
        "size",
        "n. 大小；尺寸"
      ],
      [
        "closely",
        "adv. 接近地；亲密地"
      ],
      [
        "detail",
        "n. 细微之处；局部"
      ],
      [
        "peaceful",
        "adj. 平静的；和平的"
      ],
      [
        "significant",
        "adj. 有重大意义的；重要的；显著的"
      ],
      [
        "wife",
        "n. (pl. wives) 妻子"
      ],
      [
        "hat",
        "n. （常指带檐的）帽子"
      ],
      [
        "prince",
        "n. 王子"
      ],
      [
        "whatever",
        "pron. 无论什么；任何"
      ],
      [
        "god",
        "n. 神；上帝；极崇拜的人"
      ],
      [
        "honey",
        "n. 宝贝；蜂蜜"
      ],
      [
        "marry",
        "v. （和某人）结婚"
      ],
      [
        "fool",
        "n. 傻瓜；蠢人；v. 欺骗；戏弄"
      ],
      [
        "ours",
        "pron. 我们的"
      ],
      [
        "coast",
        "n. 海岸；海滨"
      ],
      [
        "quality",
        "n. 特征；质量；品质"
      ],
      [
        "style",
        "n. 风格；方式；样式"
      ],
      [
        "hero",
        "n. 英雄；偶像"
      ],
      [
        "hybrid",
        "n. 杂交植物；杂种动物"
      ],
      [
        "gifted",
        "adj. 有天赋的；有才华的"
      ],
      [
        "rocket",
        "n. 火箭；火箭武器"
      ],
      [
        "spare",
        "v. 不吝惜（时间、金钱）；adj. 闲置的；备用的"
      ],
      [
        "rocketry",
        "n. 火箭学；火箭技术"
      ],
      [
        "mathematician",
        "n. 数学家"
      ],
      [
        "extend",
        "v. 扩展；延伸；给予"
      ],
      [
        "decimal",
        "adj. 小数的；十进位的"
      ],
      [
        "army",
        "n. 陆军部队；陆军"
      ],
      [
        "pirate",
        "n. 海盗"
      ],
      [
        "sail",
        "v. & n. 航行"
      ],
      [
        "voyage",
        "n. 航行；航海"
      ],
      [
        "glad",
        "adj. 高兴的；乐意的"
      ],
      [
        "intelligence",
        "n. 智慧"
      ],
      [
        "universe",
        "n. 宇宙；世界"
      ],
      [
        "theory",
        "n. 理论；学说；原理"
      ],
      [
        "relativity",
        "n. 相对论；相对性"
      ],
      [
        "article",
        "n. 文章；条款；物品"
      ],
      [
        "pioneer",
        "n. 先驱；先锋"
      ],
      [
        "receive",
        "v. 收到；接纳"
      ],
      [
        "prize",
        "n. 奖；奖品；奖赏"
      ],
      [
        "weapon",
        "n. 武器；兵器"
      ],
      [
        "conclusion",
        "n. 结论；结尾"
      ],
      [
        "course",
        "n. 进展；课程"
      ],
      [
        "planetary",
        "adj. 行星的"
      ],
      [
        "writer",
        "n. 作家；作者"
      ],
      [
        "educator",
        "n. 教育家"
      ],
      [
        "blind",
        "adj. 瞎的；失明的"
      ],
      [
        "deaf",
        "adj. 聋的"
      ],
      [
        "essay",
        "n. 文章；短文"
      ],
      [
        "peanut",
        "n. 花生"
      ],
      [
        "shade",
        "n. 树荫；阴凉处；阴影"
      ],
      [
        "agriculture",
        "n. 农学；农业"
      ],
      [
        "variety",
        "n. 种类；多样化"
      ],
      [
        "introduction",
        "n. 引进；介绍"
      ],
      [
        "production",
        "n. 产量；生产"
      ],
      [
        "tirelessly",
        "adv. 不知厌倦地"
      ],
      [
        "soldier",
        "n. 士兵；军人"
      ],
      [
        "socialism",
        "n. 社会主义"
      ],
      [
        "pancake",
        "n. 薄饼；烙饼"
      ],
      [
        "worst",
        "adv. 最坏（badly 的最高级）；adj. 最坏的（bad 的最高级）"
      ],
      [
        "operate",
        "v. 动手术；经营；（使）运转；操作"
      ],
      [
        "Chinatown",
        "n. 唐人街；中国城"
      ],
      [
        "crowded",
        "adj. 拥挤的；充满的"
      ],
      [
        "balloon",
        "n. 气球"
      ],
      [
        "chili",
        "n. 辣椒"
      ],
      [
        "pepper",
        "n. 胡椒粉；甜椒"
      ],
      [
        "spicy",
        "adj. 加有香料的；辛辣的"
      ],
      [
        "spoon",
        "n. 勺子；匙"
      ],
      [
        "fork",
        "n. 餐叉；叉"
      ],
      [
        "ant",
        "n. 蚂蚁"
      ],
      [
        "collapse",
        "v. （突然）倒塌，坍塌"
      ],
      [
        "dyke",
        "n. 堤；坝"
      ],
      [
        "mile",
        "n. 英里"
      ],
      [
        "penny",
        "n. 便士"
      ],
      [
        "pound",
        "n. 英镑；磅"
      ],
      [
        "foolish",
        "adj. 愚蠢的；傻的"
      ],
      [
        "image",
        "n. 形象；印象；图像"
      ],
      [
        "being",
        "n. 存在；生存；生物"
      ],
      [
        "pronounce",
        "v. 发音；读音"
      ],
      [
        "manner",
        "n. 习俗；方式"
      ],
      [
        "Canadian",
        "adj. 加拿大的；n. 加拿大人"
      ],
      [
        "modest",
        "adj. 谦虚的；适度的"
      ],
      [
        "virtue",
        "n. 美德；德行；优点"
      ],
      [
        "praise",
        "v. & n. 称赞；表扬；赞扬"
      ],
      [
        "cost",
        "n. & v. 花费；损失"
      ],
      [
        "guest",
        "n. 客人；宾客；嘉宾"
      ],
      [
        "plate",
        "n. 盘子；碟子"
      ],
      [
        "extra",
        "adj. 额外的；附加的"
      ],
      [
        "waiter",
        "n. 服务员"
      ],
      [
        "Australian",
        "adj. 澳大利亚的；澳大利亚人的；n. 澳大利亚人"
      ],
      [
        "accept",
        "v. 接受；同意；承认"
      ],
      [
        "lemon",
        "n. 柠檬；柠檬汁"
      ],
      [
        "coffee",
        "n. 咖啡；咖啡色"
      ],
      [
        "themselves",
        "pron. 他们（或她们、它们）自己"
      ],
      [
        "overnight",
        "adv. 在夜间；在晚上；adj. 晚上的"
      ],
      [
        "suggestion",
        "n. 建议；提议"
      ],
      [
        "noisy",
        "adj. 吵闹的；嘈杂的"
      ],
      [
        "thick",
        "adj. 厚的；浓的；粗的"
      ],
      [
        "method",
        "n. 方法；措施"
      ],
      [
        "jar",
        "n. 罐子；一罐（的量）"
      ],
      [
        "cardboard",
        "n. 硬纸板"
      ],
      [
        "upside",
        "n. 正面"
      ],
      [
        "shall",
        "aux. （在疑问句中同 I 和 we 连用，表示提出或征求意见）；将要"
      ],
      [
        "raincoat",
        "n. 雨衣"
      ],
      [
        "tightly",
        "adv. 紧紧地；牢固地"
      ],
      [
        "conclude",
        "v. 得出结论；结束"
      ],
      [
        "tablet",
        "n. 碑；匾；药片"
      ],
      [
        "text",
        "n. 文本；文章；文稿"
      ],
      [
        "widespread",
        "adj. 普遍的"
      ],
      [
        "movable",
        "adj. 可移动的"
      ],
      [
        "printing",
        "n. 印刷；印刷术"
      ],
      [
        "quantity",
        "n. 数量；大量"
      ],
      [
        "accessible",
        "adj. 可使用的"
      ],
      [
        "general",
        "adj. 全体的；普遍的"
      ],
      [
        "available",
        "adj. 可获得的；有空的"
      ],
      [
        "industrial",
        "adj. 工业的；产业的"
      ],
      [
        "revolution",
        "n. 革命；巨变"
      ],
      [
        "further",
        "adv. 进一步；较远（far 的比较级）；此外；adj. 更进一步的"
      ],
      [
        "lower",
        "v. 降低；减少；把……放低；adj. 下方的"
      ],
      [
        "electronic",
        "adj. 电子的"
      ],
      [
        "increasingly",
        "adv. 越来越多地；不断增加地"
      ],
      [
        "reader",
        "n. 读者；读本"
      ],
      [
        "access",
        "v. 使用；进入；访问；n. 通道；入径"
      ],
      [
        "blueprint",
        "n. 蓝图；方案"
      ],
      [
        "complicated",
        "adj. 复杂的"
      ],
      [
        "living",
        "adj. 活着的；居住的"
      ],
      [
        "strongly",
        "adv. 深刻地；强地"
      ],
      [
        "twin",
        "n. 双胞胎之一"
      ],
      [
        "repeat",
        "v. 重复；重做"
      ],
      [
        "identify",
        "v. 确认；找到"
      ],
      [
        "relative",
        "n. 亲戚；亲属；adj. 比较的；相关联的"
      ],
      [
        "distant",
        "adj. 遥远的；不同的"
      ],
      [
        "gene",
        "n. 基因"
      ],
      [
        "interact",
        "v. 相互作用；交流"
      ],
      [
        "edit",
        "v. 编辑；编纂"
      ],
      [
        "genetic",
        "adj. 基因的；遗传学的"
      ],
      [
        "booking",
        "n. 预订；预约"
      ],
      [
        "platform",
        "n. 平台；舞台"
      ],
      [
        "navigation",
        "n. 导航；航行"
      ],
      [
        "bill",
        "n. 账单；纸币；法案"
      ],
      [
        "regardless",
        "adv. 不顾"
      ],
      [
        "review",
        "v. 回顾；复查；温习"
      ],
      [
        "climate",
        "n. 气候；风气"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3a-all",
    "name": "三年级上册（全册汇总）",
    "grade": "小学",
    "unit": "三年级上册 · 6个单元",
    "pairs": [
      [
        "hello",
        "喂；你好"
      ],
      [
        "hi",
        "嗨；你好"
      ],
      [
        "I",
        "我"
      ],
      [
        "name",
        "名字"
      ],
      [
        "fine",
        "健康的"
      ],
      [
        "goodbye",
        "再见"
      ],
      [
        "bye",
        "再见"
      ],
      [
        "morning",
        "早上"
      ],
      [
        "thank",
        "谢谢，感谢（某人）"
      ],
      [
        "nice",
        "令人愉快的"
      ],
      [
        "meet",
        "遇见"
      ],
      [
        "school",
        "学校"
      ],
      [
        "playground",
        "操场"
      ],
      [
        "library",
        "图书馆"
      ],
      [
        "classroom",
        "教室"
      ],
      [
        "tidy",
        "整洁的；整理"
      ],
      [
        "letter",
        "字母"
      ],
      [
        "yes",
        "是的"
      ],
      [
        "colour",
        "颜色"
      ],
      [
        "red",
        "红色；红色的"
      ],
      [
        "yellow",
        "黄色；黄色的"
      ],
      [
        "blue",
        "蓝色；蓝色的"
      ],
      [
        "orange",
        "橙色；橙色的"
      ],
      [
        "green",
        "绿色；绿色的"
      ],
      [
        "friend",
        "朋友"
      ],
      [
        "her",
        "她的"
      ],
      [
        "his",
        "他的"
      ],
      [
        "one",
        "一"
      ],
      [
        "pencil box",
        "铅笔盒"
      ],
      [
        "two",
        "二"
      ],
      [
        "pen",
        "钢笔"
      ],
      [
        "three",
        "三"
      ],
      [
        "ruler",
        "直尺"
      ],
      [
        "four",
        "四"
      ],
      [
        "pencil",
        "铅笔"
      ],
      [
        "five",
        "五"
      ],
      [
        "book",
        "书"
      ],
      [
        "black",
        "黑色；黑色的"
      ],
      [
        "in",
        "在……内"
      ],
      [
        "under",
        "在……下面"
      ],
      [
        "on",
        "在……上"
      ],
      [
        "chair",
        "椅子"
      ],
      [
        "she",
        "她"
      ],
      [
        "he",
        "他"
      ],
      [
        "we",
        "我们"
      ],
      [
        "six",
        "六"
      ],
      [
        "seven",
        "七"
      ],
      [
        "eight",
        "八"
      ],
      [
        "nine",
        "九"
      ],
      [
        "ten",
        "十"
      ],
      [
        "head",
        "头；头部"
      ],
      [
        "body",
        "身体"
      ],
      [
        "leg",
        "腿"
      ],
      [
        "foot",
        "脚"
      ],
      [
        "arm",
        "手臂"
      ],
      [
        "hand",
        "手"
      ],
      [
        "face",
        "脸"
      ],
      [
        "eye",
        "眼睛"
      ],
      [
        "nose",
        "鼻子"
      ],
      [
        "have",
        "有"
      ],
      [
        "ear",
        "耳朵"
      ],
      [
        "mouth",
        "嘴；口"
      ],
      [
        "hair",
        "头发"
      ],
      [
        "OK",
        "好；行"
      ],
      [
        "big",
        "大的"
      ],
      [
        "tail",
        "尾巴"
      ],
      [
        "short",
        "短的；个子矮的"
      ],
      [
        "small",
        "小的"
      ],
      [
        "long",
        "长的"
      ],
      [
        "family",
        "家庭"
      ],
      [
        "father",
        "父亲"
      ],
      [
        "teacher",
        "老师"
      ],
      [
        "mother",
        "母亲"
      ],
      [
        "doctor",
        "医生"
      ],
      [
        "sister",
        "姐姐；妹妹"
      ],
      [
        "happy",
        "快乐的；幸福的"
      ],
      [
        "student",
        "学生"
      ],
      [
        "brother",
        "哥哥；弟弟"
      ],
      [
        "bus driver",
        "公共汽车司机"
      ],
      [
        "worker",
        "工人"
      ],
      [
        "love",
        "爱"
      ],
      [
        "cook",
        "烹饪；厨师"
      ],
      [
        "work",
        "劳动；工作"
      ],
      [
        "play",
        "玩"
      ],
      [
        "look",
        "看"
      ],
      [
        "tall",
        "高的"
      ],
      [
        "farmer",
        "农民；农人"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3b-all",
    "name": "三年级下册（全册汇总）",
    "grade": "小学",
    "unit": "三年级下册 · 6个单元",
    "pairs": [
      [
        "like",
        "喜欢"
      ],
      [
        "apple",
        "苹果"
      ],
      [
        "orange",
        "橙子"
      ],
      [
        "rice",
        "米饭"
      ],
      [
        "you",
        "你；你们"
      ],
      [
        "vegetable",
        "蔬菜"
      ],
      [
        "meat",
        "肉"
      ],
      [
        "food",
        "食物"
      ],
      [
        "fruit",
        "水果"
      ],
      [
        "banana",
        "香蕉"
      ],
      [
        "grape",
        "葡萄"
      ],
      [
        "eleven",
        "十一"
      ],
      [
        "twelve",
        "十二"
      ],
      [
        "bread",
        "面包"
      ],
      [
        "my",
        "我的"
      ],
      [
        "favourite",
        "特别喜爱的；特别喜爱的事物"
      ],
      [
        "chicken",
        "鸡肉"
      ],
      [
        "fish",
        "鱼肉；鱼"
      ],
      [
        "breakfast",
        "早餐"
      ],
      [
        "egg",
        "鸡蛋"
      ],
      [
        "juice",
        "果汁"
      ],
      [
        "milk",
        "牛奶"
      ],
      [
        "lunch",
        "午餐"
      ],
      [
        "hungry",
        "饥饿的"
      ],
      [
        "noodle",
        "面条"
      ],
      [
        "water",
        "水"
      ],
      [
        "eat",
        "吃"
      ],
      [
        "drink",
        "喝"
      ],
      [
        "soup",
        "汤"
      ],
      [
        "dinner",
        "正餐；晚餐"
      ],
      [
        "good",
        "好的"
      ],
      [
        "morning",
        "早晨；上午"
      ],
      [
        "get up",
        "起床"
      ],
      [
        "make my bed",
        "整理床铺"
      ],
      [
        "wash",
        "洗"
      ],
      [
        "evening",
        "晚上；傍晚"
      ],
      [
        "do",
        "做；干"
      ],
      [
        "schoolbag",
        "书包"
      ],
      [
        "put",
        "放；置"
      ],
      [
        "clean",
        "干净的；打扫"
      ],
      [
        "tidy",
        "整洁的；整理"
      ],
      [
        "room",
        "房间"
      ],
      [
        "sock",
        "短袜"
      ],
      [
        "farm",
        "农场"
      ],
      [
        "river",
        "河；江"
      ],
      [
        "see",
        "看见"
      ],
      [
        "horse",
        "马"
      ],
      [
        "cow",
        "奶牛"
      ],
      [
        "pig",
        "猪"
      ],
      [
        "rabbit",
        "兔"
      ],
      [
        "sheep",
        "绵羊；羊（复数sheep）"
      ],
      [
        "duck",
        "鸭"
      ],
      [
        "bird",
        "鸟"
      ],
      [
        "tree",
        "树；树木"
      ],
      [
        "thirteen",
        "十三"
      ],
      [
        "fourteen",
        "十四"
      ],
      [
        "fifteen",
        "十五"
      ],
      [
        "sixteen",
        "十六"
      ],
      [
        "seventeen",
        "十七"
      ],
      [
        "eighteen",
        "十八"
      ],
      [
        "nineteen",
        "十九"
      ],
      [
        "twenty",
        "二十"
      ],
      [
        "animal",
        "动物"
      ],
      [
        "many",
        "许多"
      ],
      [
        "zoo",
        "动物园"
      ],
      [
        "panda",
        "熊猫"
      ],
      [
        "it",
        "它"
      ],
      [
        "white",
        "白色（的）"
      ],
      [
        "elephant",
        "象"
      ],
      [
        "tiger",
        "老虎"
      ],
      [
        "bear",
        "熊"
      ],
      [
        "monkey",
        "猴子"
      ],
      [
        "plant",
        "植物"
      ],
      [
        "cute",
        "可爱的"
      ],
      [
        "its",
        "它的"
      ],
      [
        "can",
        "能；会"
      ],
      [
        "swim",
        "游泳"
      ],
      [
        "day",
        "一天；一日"
      ],
      [
        "week",
        "周；星期"
      ],
      [
        "Monday",
        "星期一"
      ],
      [
        "Tuesday",
        "星期二"
      ],
      [
        "Wednesday",
        "星期三"
      ],
      [
        "Thursday",
        "星期四"
      ],
      [
        "Friday",
        "星期五"
      ],
      [
        "Saturday",
        "星期六"
      ],
      [
        "Sunday",
        "星期日"
      ],
      [
        "time",
        "时间"
      ],
      [
        "thirty",
        "三十"
      ],
      [
        "forty",
        "四十"
      ],
      [
        "ball",
        "球"
      ],
      [
        "dog",
        "狗"
      ],
      [
        "at",
        "在"
      ],
      [
        "early",
        "提早的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4a-all",
    "name": "四年级上册（全册汇总）",
    "grade": "小学",
    "unit": "四年级上册 · 6个单元",
    "pairs": [
      [
        "playground",
        "操场"
      ],
      [
        "classroom",
        "教室"
      ],
      [
        "music",
        "音乐"
      ],
      [
        "art",
        "美术"
      ],
      [
        "library",
        "图书馆"
      ],
      [
        "next to",
        "紧邻"
      ],
      [
        "computer",
        "电脑"
      ],
      [
        "subject",
        "学科"
      ],
      [
        "class",
        "课；班"
      ],
      [
        "Chinese",
        "汉语；中文"
      ],
      [
        "maths",
        "数学"
      ],
      [
        "PE",
        "体育"
      ],
      [
        "English",
        "英语"
      ],
      [
        "science",
        "科学"
      ],
      [
        "interesting",
        "有趣的"
      ],
      [
        "has",
        "进行（活动）（have第三人称单数形式）"
      ],
      [
        "with",
        "和"
      ],
      [
        "today",
        "今天"
      ],
      [
        "what",
        "什么；多么"
      ],
      [
        "your",
        "你的"
      ],
      [
        "afternoon",
        "下午"
      ],
      [
        "run",
        "跑"
      ],
      [
        "walk",
        "走"
      ],
      [
        "there",
        "在那里"
      ],
      [
        "please",
        "请"
      ],
      [
        "keep",
        "保持"
      ],
      [
        "grass",
        "草"
      ],
      [
        "quiet",
        "安静的"
      ],
      [
        "no",
        "禁止；没有"
      ],
      [
        "write",
        "写"
      ],
      [
        "stand",
        "站立"
      ],
      [
        "help",
        "帮助"
      ],
      [
        "go",
        "走；去"
      ],
      [
        "talk",
        "谈话；说话"
      ],
      [
        "not",
        "不，没有"
      ],
      [
        "read",
        "读"
      ],
      [
        "us",
        "我们（we的宾格）"
      ],
      [
        "jump",
        "跳"
      ],
      [
        "wait",
        "等待"
      ],
      [
        "sport",
        "体育运动"
      ],
      [
        "basketball",
        "篮球运动；篮球"
      ],
      [
        "football",
        "足球运动；足球"
      ],
      [
        "ping-pong",
        "乒乓球运动"
      ],
      [
        "they",
        "他们；她们；它们"
      ],
      [
        "first",
        "第一"
      ],
      [
        "second",
        "第二"
      ],
      [
        "very",
        "非常"
      ],
      [
        "now",
        "现在"
      ],
      [
        "who",
        "谁"
      ],
      [
        "work",
        "工作"
      ],
      [
        "hospital",
        "医院"
      ],
      [
        "nurse",
        "护士"
      ],
      [
        "cook",
        "厨师；烹饪"
      ],
      [
        "job",
        "工作"
      ],
      [
        "kind",
        "种类；友好的"
      ],
      [
        "teacher",
        "教师"
      ],
      [
        "learn",
        "学习"
      ],
      [
        "worker",
        "工人"
      ],
      [
        "farmer",
        "农民"
      ],
      [
        "doctor",
        "医生"
      ],
      [
        "police",
        "警察部门；警方"
      ],
      [
        "fire",
        "火"
      ],
      [
        "call",
        "打电话叫；大声呼叫"
      ],
      [
        "here",
        "在这里"
      ],
      [
        "look for",
        "寻找"
      ],
      [
        "be",
        "(am, is, are) 是"
      ],
      [
        "a",
        "(an) 一（个）"
      ],
      [
        "because",
        "因为"
      ],
      [
        "photo",
        "照片"
      ],
      [
        "how",
        "多少；怎样"
      ],
      [
        "grandfather",
        "（外）祖父grandmother（外）祖母 50"
      ],
      [
        "aunt",
        "婶母；舅母；伯母；姑母；姨母"
      ],
      [
        "uncle",
        "叔父；舅父；伯父；姑父；姨父"
      ],
      [
        "baby",
        "婴儿"
      ],
      [
        "cousin",
        "同辈表亲（或堂亲）"
      ],
      [
        "birthday",
        "生日"
      ],
      [
        "whose",
        "（用于问句）谁的"
      ],
      [
        "candle",
        "蜡烛"
      ],
      [
        "thirty",
        "三十"
      ],
      [
        "forty",
        "四十"
      ],
      [
        "fifty",
        "五十"
      ],
      [
        "sixty",
        "六十"
      ],
      [
        "seventy",
        "七十"
      ],
      [
        "eighty",
        "八十"
      ],
      [
        "cake",
        "蛋糕"
      ],
      [
        "wish",
        "祝愿；心愿"
      ],
      [
        "garden",
        "花园；菜园"
      ],
      [
        "tall",
        "身高；高的"
      ],
      [
        "old",
        "（多少）岁；老的"
      ],
      [
        "me",
        "我（I的宾格）"
      ],
      [
        "live",
        "居住"
      ],
      [
        "near",
        "在……附近"
      ],
      [
        "beside",
        "在旁边"
      ],
      [
        "from",
        "离；从"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4b-all",
    "name": "四年级下册（全册汇总）",
    "grade": "小学",
    "unit": "四年级下册 · 6个单元",
    "pairs": [
      [
        "come",
        "来"
      ],
      [
        "sun",
        "太阳"
      ],
      [
        "hot",
        "热的"
      ],
      [
        "and",
        "和"
      ],
      [
        "rain",
        "雨"
      ],
      [
        "snow",
        "雪"
      ],
      [
        "cold",
        "寒冷的；冷的"
      ],
      [
        "feel",
        "觉得；感到"
      ],
      [
        "sad",
        "难过的"
      ],
      [
        "too",
        "也；太"
      ],
      [
        "happy",
        "高兴的"
      ],
      [
        "strong",
        "强壮的；强劲的"
      ],
      [
        "winter",
        "冬天"
      ],
      [
        "warm",
        "温暖的"
      ],
      [
        "spring",
        "春天"
      ],
      [
        "summer",
        "夏天"
      ],
      [
        "autumn",
        "秋天"
      ],
      [
        "weather",
        "天气"
      ],
      [
        "rainy",
        "阴雨的；多雨的"
      ],
      [
        "windy",
        "风大的；多风的"
      ],
      [
        "snowy",
        "下雪多的"
      ],
      [
        "cloudy",
        "多云的；阴天的"
      ],
      [
        "sunny",
        "阳光充足的"
      ],
      [
        "clothes",
        "衣服"
      ],
      [
        "wear",
        "穿；戴"
      ],
      [
        "umbrella",
        "雨伞"
      ],
      [
        "shorts",
        "短裤T-shirt T恤衫 16"
      ],
      [
        "shirt",
        "衬衫"
      ],
      [
        "cap",
        "便帽"
      ],
      [
        "coat",
        "大衣；外套"
      ],
      [
        "trousers",
        "裤子"
      ],
      [
        "shoe",
        "鞋"
      ],
      [
        "much",
        "许多"
      ],
      [
        "lovely",
        "美丽的"
      ],
      [
        "dress",
        "连衣裙"
      ],
      [
        "cool",
        "凉爽的；酷的"
      ],
      [
        "but",
        "但；然而"
      ],
      [
        "sweater",
        "套头毛衣"
      ],
      [
        "season",
        "季节"
      ],
      [
        "year",
        "年"
      ],
      [
        "new",
        "新的"
      ],
      [
        "month",
        "月份"
      ],
      [
        "March",
        "三月"
      ],
      [
        "April",
        "四月"
      ],
      [
        "May",
        "五月"
      ],
      [
        "June",
        "六月"
      ],
      [
        "July",
        "七月"
      ],
      [
        "August",
        "八月"
      ],
      [
        "September",
        "九月"
      ],
      [
        "October",
        "十月"
      ],
      [
        "November",
        "十一月"
      ],
      [
        "December",
        "十二月"
      ],
      [
        "January",
        "一月"
      ],
      [
        "February",
        "二月"
      ],
      [
        "fly",
        "放飞；飞"
      ],
      [
        "kite",
        "风筝"
      ],
      [
        "when",
        "什么时候"
      ],
      [
        "New Year’s Day",
        "元旦"
      ],
      [
        "or",
        "或者"
      ],
      [
        "child",
        "儿童；小孩（复数children）"
      ],
      [
        "Children’s Day",
        "儿童节"
      ],
      [
        "sing",
        "唱（歌）"
      ],
      [
        "street",
        "大街；街道"
      ],
      [
        "will",
        "（谈及将来）；（表示愿意）愿，要"
      ],
      [
        "party",
        "聚会"
      ],
      [
        "song",
        "歌曲"
      ],
      [
        "park",
        "公园"
      ],
      [
        "supermarket",
        "超市"
      ],
      [
        "cinema",
        "电影院"
      ],
      [
        "behind",
        "在……的后面"
      ],
      [
        "film",
        "电影"
      ],
      [
        "front",
        "前面"
      ],
      [
        "in front of",
        "在……前面"
      ],
      [
        "between",
        "在……中间"
      ],
      [
        "turn right",
        "向右转"
      ],
      [
        "right",
        "（向）右边；右边的"
      ],
      [
        "left",
        "（向）左边；左边的"
      ],
      [
        "then",
        "然后"
      ],
      [
        "safe",
        "安全的"
      ],
      [
        "by",
        "（表示方式）"
      ],
      [
        "bus",
        "公共汽车"
      ],
      [
        "on foot",
        "步行"
      ],
      [
        "car",
        "小汽车"
      ],
      [
        "bike",
        "自行车"
      ],
      [
        "taxi",
        "出租汽车"
      ],
      [
        "wait for",
        "等……"
      ],
      [
        "careful",
        "小心"
      ],
      [
        "driver",
        "司机"
      ],
      [
        "stop",
        "停止；车站"
      ],
      [
        "should",
        "应该"
      ],
      [
        "back",
        "后面的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-5a-all",
    "name": "五年级上册（全册汇总）",
    "grade": "小学",
    "unit": "五年级上册 · 6个单元",
    "pairs": [
      [
        "want",
        "想要"
      ],
      [
        "some",
        "一些（通常用于肯定句）"
      ],
      [
        "paper-cut",
        "剪纸"
      ],
      [
        "cut",
        "剪成；切；割"
      ],
      [
        "cut out",
        "（从纸上）剪裁出"
      ],
      [
        "paper",
        "纸"
      ],
      [
        "beautiful",
        "美丽的；美好的"
      ],
      [
        "any",
        "任何的（通常用于否定句和疑问句）"
      ],
      [
        "fan",
        "爱好者；风扇"
      ],
      [
        "watch",
        "观看"
      ],
      [
        "every",
        "每一个"
      ],
      [
        "also",
        "也"
      ],
      [
        "piano",
        "钢琴"
      ],
      [
        "game",
        "游戏；运动；比赛"
      ],
      [
        "easy",
        "容易的"
      ],
      [
        "difficult",
        "困难的"
      ],
      [
        "boat",
        "船"
      ],
      [
        "begin",
        "开始"
      ],
      [
        "hard",
        "努力地；难做的"
      ],
      [
        "their",
        "他们的；她们的；它们的"
      ],
      [
        "sit",
        "坐"
      ],
      [
        "slowly",
        "缓慢地"
      ],
      [
        "listen",
        "（注意地）听；倾听"
      ],
      [
        "listen to",
        "听"
      ],
      [
        "exercise",
        "锻炼"
      ],
      [
        "hour",
        "小时"
      ],
      [
        "always",
        "总是；每次都是"
      ],
      [
        "never",
        "从不"
      ],
      [
        "sometimes",
        "有时"
      ],
      [
        "often",
        "时常；常常"
      ],
      [
        "healthy",
        "健康的"
      ],
      [
        "sleep",
        "睡觉"
      ],
      [
        "wall",
        "墙"
      ],
      [
        "TV",
        "电视"
      ],
      [
        "o’clock",
        "（表示整点）……点钟"
      ],
      [
        "bed",
        "床"
      ],
      [
        "where",
        "在哪里"
      ],
      [
        "map",
        "地图"
      ],
      [
        "world",
        "世界"
      ],
      [
        "China",
        "中国"
      ],
      [
        "Canada",
        "加拿大"
      ],
      [
        "the US",
        "美国"
      ],
      [
        "the UK",
        "英国"
      ],
      [
        "of",
        "属于（某物）"
      ],
      [
        "speak",
        "会说；说话"
      ],
      [
        "star",
        "星"
      ],
      [
        "so",
        "如此；很；因此"
      ],
      [
        "travel",
        "旅行"
      ],
      [
        "them",
        "他们；她们；它们（宾格）"
      ],
      [
        "famous",
        "著名的"
      ],
      [
        "place",
        "地方；场所"
      ],
      [
        "picture",
        "照片；图画"
      ],
      [
        "people",
        "人；人们"
      ],
      [
        "city",
        "城市"
      ],
      [
        "which",
        "哪一个；哪一些"
      ],
      [
        "know",
        "知道；了解"
      ],
      [
        "was",
        "是（am和is的过去式）"
      ],
      [
        "were",
        "是（are的过去式）"
      ],
      [
        "clever",
        "聪明的"
      ],
      [
        "ago",
        "以前"
      ],
      [
        "show",
        "展示；给……看"
      ],
      [
        "train",
        "火车"
      ],
      [
        "fast",
        "快的"
      ],
      [
        "saw",
        "看见（see的过去式）"
      ],
      [
        "lake",
        "湖"
      ],
      [
        "hill",
        "小山；山丘"
      ],
      [
        "had",
        "经历；有（have的过去式）"
      ],
      [
        "hometown",
        "家乡"
      ],
      [
        "house",
        "房子"
      ],
      [
        "these",
        "这些"
      ],
      [
        "wonderful",
        "令人高兴的；精彩的"
      ],
      [
        "holiday",
        "假期；假日"
      ],
      [
        "did",
        "做，干；（构成否定句和疑问句）（do的过去式）"
      ],
      [
        "went",
        "去；走（go的过去式）"
      ],
      [
        "get",
        "到达"
      ],
      [
        "plane",
        "飞机"
      ],
      [
        "about",
        "大约；左右；关于"
      ],
      [
        "hundred",
        "一百"
      ],
      [
        "clock",
        "时钟"
      ],
      [
        "ate",
        "吃（eat的过去式）"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-5b-all",
    "name": "五年级下册（全册汇总）",
    "grade": "小学",
    "unit": "五年级下册 · 4个单元",
    "pairs": [
      [
        "run",
        "跑"
      ],
      [
        "sorry",
        "对不起，不好意思(道歉时用)"
      ],
      [
        "jump",
        "跳；跳跃"
      ],
      [
        "sing",
        "唱； 演唱"
      ],
      [
        "dance",
        "跳舞"
      ],
      [
        "sit",
        "坐"
      ],
      [
        "down",
        "向下；朝下；沿着"
      ],
      [
        "stand",
        "站立；直立"
      ],
      [
        "up",
        "向上；在上面"
      ],
      [
        "see",
        "看见；明白；会见(过去式为saw)"
      ],
      [
        "look",
        "看；瞧"
      ],
      [
        "look out of",
        "从……向外看"
      ],
      [
        "look at",
        "看(某人或某物)"
      ],
      [
        "boy",
        "男孩"
      ],
      [
        "girl",
        "女孩"
      ],
      [
        "now",
        "现在"
      ],
      [
        "draw",
        "画"
      ],
      [
        "picture",
        "图画；照片"
      ],
      [
        "woman",
        "女人"
      ],
      [
        "baby",
        "婴儿"
      ],
      [
        "cry",
        "哭；哭泣；喊叫"
      ],
      [
        "talk",
        "交谈；讨论"
      ],
      [
        "man",
        "男人"
      ],
      [
        "sleep",
        "睡觉；入睡"
      ],
      [
        "who",
        "谁"
      ],
      [
        "hungry",
        "饥饿的"
      ],
      [
        "water",
        "水"
      ],
      [
        "tea",
        "茶"
      ],
      [
        "candy",
        "糖果"
      ],
      [
        "people",
        "人们"
      ],
      [
        "many",
        "许多的；许多"
      ],
      [
        "child",
        "孩子(复数形式为children)"
      ],
      [
        "women",
        "女人( woman 的复数形式)"
      ],
      [
        "men",
        "男人( man 的复数形式)"
      ],
      [
        "say",
        "说"
      ],
      [
        "help",
        "救命；帮助"
      ],
      [
        "worry",
        "担心；担忧"
      ],
      [
        "sad",
        "悲伤的"
      ],
      [
        "take",
        "乘坐；买下；拍照"
      ],
      [
        "take a picture",
        "拍照"
      ],
      [
        "be",
        "是；存在( am, is, are 等的原形动词)"
      ],
      [
        "feel",
        "觉得；感到"
      ],
      [
        "tired",
        "疲劳的；累的"
      ],
      [
        "stop",
        "停下，停止；(公共汽车、 火车)站"
      ],
      [
        "wait",
        "等待"
      ],
      [
        "afraid",
        "害怕，畏惧"
      ],
      [
        "for",
        "为……；给……"
      ],
      [
        "busy",
        "忙碌的"
      ],
      [
        "much",
        "(与how 连用以询问数量)多少；很；非常"
      ],
      [
        "write",
        "写"
      ],
      [
        "mum",
        "妈妈(非正式用语)"
      ],
      [
        "dad",
        "爸爸(非正式用语)"
      ],
      [
        "dear",
        "亲爱的"
      ],
      [
        "fine",
        "健康的；晴朗的"
      ],
      [
        "left",
        "左边的；左边"
      ],
      [
        "right",
        "右边的；右边"
      ],
      [
        "turn",
        "转向；转弯"
      ],
      [
        "wrong",
        "错误的"
      ],
      [
        "email",
        "电子邮件"
      ],
      [
        "idea",
        "想法；主意"
      ],
      [
        "computer",
        "电脑"
      ],
      [
        "use",
        "使用；利用"
      ],
      [
        "kind",
        "友好的；体贴的"
      ],
      [
        "us",
        "我们( we的宾格形式)"
      ],
      [
        "story",
        "故事"
      ],
      [
        "did",
        "做，干；助动词( do的过去式)"
      ],
      [
        "yesterday",
        "昨天"
      ],
      [
        "night",
        "夜晚，晚上"
      ],
      [
        "had",
        "有；吃；进行(活动) ( have的过去式)"
      ],
      [
        "went",
        "去；走；离开( go的过去式)"
      ],
      [
        "saw",
        "看见( see 的过去式)"
      ],
      [
        "ate",
        "吃( eat 的过去式)"
      ],
      [
        "photo",
        "照片"
      ],
      [
        "were",
        "是；存在( are 的过去式)"
      ],
      [
        "was",
        "是；存在( am, is 的过去式)"
      ],
      [
        "happy",
        "快乐的；高兴的"
      ],
      [
        "bought",
        "买( buy 的过去式)"
      ],
      [
        "back",
        "回原处；向后"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-6a-all",
    "name": "六年级上册（全册汇总）",
    "grade": "小学",
    "unit": "六年级上册 · 6个单元",
    "pairs": [
      [
        "money",
        "钱"
      ],
      [
        "buy",
        "买（过去式bought）"
      ],
      [
        "get",
        "获得；得到（过去式got）"
      ],
      [
        "gift",
        "礼物"
      ],
      [
        "give",
        "给"
      ],
      [
        "doll",
        "玩偶；玩具"
      ],
      [
        "this",
        "这，这个"
      ],
      [
        "that",
        "那，那个"
      ],
      [
        "box",
        "盒"
      ],
      [
        "draw",
        "画画（过去式drew）"
      ],
      [
        "cup",
        "杯子"
      ],
      [
        "open",
        "开；打开"
      ],
      [
        "make",
        "使得；做"
      ],
      [
        "watch",
        "手表"
      ],
      [
        "Mrs",
        "太太，夫人"
      ],
      [
        "before",
        "在……前"
      ],
      [
        "find",
        "找到；发现（过去式found）"
      ],
      [
        "take off",
        "摘掉；脱下（衣服）"
      ],
      [
        "off",
        "（用以表示除去了某物）"
      ],
      [
        "why",
        "为什么"
      ],
      [
        "cry",
        "哭"
      ],
      [
        "home",
        "家；住所"
      ],
      [
        "idea",
        "想法；主意"
      ],
      [
        "those",
        "那些"
      ],
      [
        "Mr",
        "先生"
      ],
      [
        "boy",
        "男孩"
      ],
      [
        "girl",
        "女孩"
      ],
      [
        "ill",
        "有病；不舒服"
      ],
      [
        "may",
        "可能"
      ],
      [
        "Miss",
        "（学生对女老师的称呼）；女士"
      ],
      [
        "share",
        "分享"
      ],
      [
        "glass",
        "玻璃；玻璃杯"
      ],
      [
        "young",
        "幼小的；年轻的"
      ],
      [
        "after",
        "一个接着一个；在……后"
      ],
      [
        "turn",
        "（使）转动；超过（某一年龄或时间）"
      ],
      [
        "turn off",
        "关掉"
      ],
      [
        "light",
        "灯；点燃"
      ],
      [
        "man",
        "成年男子（复数men）"
      ],
      [
        "bring",
        "带来"
      ],
      [
        "card",
        "贺卡；卡片"
      ],
      [
        "top",
        "顶端；顶部"
      ],
      [
        "welcome",
        "欢迎"
      ],
      [
        "dress",
        "穿衣服"
      ],
      [
        "dress up",
        "穿上盛装"
      ],
      [
        "tomato",
        "番茄；西红柿"
      ],
      [
        "yesterday",
        "昨天"
      ],
      [
        "shop",
        "商店；购物"
      ],
      [
        "candy",
        "糖果；一块糖"
      ],
      [
        "tomorrow",
        "明天"
      ],
      [
        "put up",
        "张贴"
      ],
      [
        "sea",
        "海洋"
      ],
      [
        "wake",
        "醒"
      ],
      [
        "wake up",
        "醒来"
      ],
      [
        "door",
        "门"
      ],
      [
        "woman",
        "成年女子（复数women）"
      ],
      [
        "busy",
        "忙碌的"
      ],
      [
        "lion",
        "狮"
      ],
      [
        "visit",
        "拜访"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-6b-all",
    "name": "六年级下册（全册汇总）",
    "grade": "小学",
    "unit": "六年级下册 · 4个单元",
    "pairs": [
      [
        "sport",
        "运动"
      ],
      [
        "football",
        "足球"
      ],
      [
        "any",
        "任一；一些"
      ],
      [
        "some",
        "一些"
      ],
      [
        "wear",
        "穿"
      ],
      [
        "or",
        "或者；还是"
      ],
      [
        "basketball",
        "篮球"
      ],
      [
        "try",
        "试；尝试"
      ],
      [
        "heavy",
        "重的"
      ],
      [
        "difficult",
        "困难的；费力的"
      ],
      [
        "easy",
        "容易的"
      ],
      [
        "hand",
        "手"
      ],
      [
        "game",
        "比赛；游戏"
      ],
      [
        "ask",
        "问"
      ],
      [
        "very",
        "很；非常"
      ],
      [
        "answer",
        "回答；答案"
      ],
      [
        "policeman",
        "警察"
      ],
      [
        "healthy",
        "健康的"
      ],
      [
        "strong",
        "强壮的；有力的"
      ],
      [
        "before",
        "在……之前"
      ],
      [
        "after",
        "在……之后"
      ],
      [
        "bad",
        "有害的；糟糕的"
      ],
      [
        "next",
        "紧接着；下一个的"
      ],
      [
        "often",
        "常常；经常"
      ],
      [
        "exercise",
        "锻炼；练习"
      ],
      [
        "minute",
        "分(钟)"
      ],
      [
        "hour",
        "小时"
      ],
      [
        "high",
        "高；高的；在高处"
      ],
      [
        "fan",
        "风扇；扇子；扇"
      ],
      [
        "close",
        "关；关闭；合上"
      ],
      [
        "angry",
        "发怒的；生气的"
      ],
      [
        "lake",
        "湖"
      ],
      [
        "swim",
        "游泳(过去式为swam)"
      ],
      [
        "ship",
        "船；舰"
      ],
      [
        "visit",
        "拜访；参观"
      ],
      [
        "clever",
        "聪明的"
      ],
      [
        "find",
        "发现，找到(过去式为found)"
      ],
      [
        "get",
        "开始；得到(过去式为got)"
      ],
      [
        "party",
        "聚会；晚会"
      ],
      [
        "tell",
        "告诉；讲述"
      ],
      [
        "begin",
        "开始"
      ],
      [
        "late",
        "晚的；迟到的"
      ],
      [
        "early",
        "早的；早到的"
      ],
      [
        "cake",
        "蛋糕"
      ],
      [
        "every",
        "每个(人或物)"
      ],
      [
        "all",
        "全部；所有的"
      ],
      [
        "good-bye",
        "再见"
      ],
      [
        "hear",
        "听见；听到"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7a-all",
    "name": "七年级上册（全册汇总）",
    "grade": "初中",
    "unit": "七年级上册 · 8个单元",
    "pairs": [
      [
        "same",
        "adj. 相同的；同一的"
      ],
      [
        "everyone",
        "pron. 每人；人人"
      ],
      [
        "around",
        "adv. 四周；大约；prep. 围绕；到处"
      ],
      [
        "building",
        "n. 楼房；建筑物"
      ],
      [
        "borrow",
        "v. 借；借用"
      ],
      [
        "lab",
        "n. （=laboratory）实验室"
      ],
      [
        "together",
        "adv. 一起；共同"
      ],
      [
        "join",
        "v. 加入；参加；连接"
      ],
      [
        "fun",
        "n. 乐趣；玩笑；adj. 有趣的"
      ],
      [
        "date",
        "n. 日期；约会"
      ],
      [
        "p.m.",
        "abbr. 下午；午后"
      ],
      [
        "grade",
        "n. 年级；等级；程度"
      ],
      [
        "other",
        "adj. & pron. 另外；其他"
      ],
      [
        "enjoy",
        "v. 喜爱；欣赏；享受"
      ],
      [
        "language",
        "n. 语言"
      ],
      [
        "culture",
        "n. 文化，文明"
      ],
      [
        "both",
        "det. & pron. ……和……都；两个都"
      ],
      [
        "amazing",
        "adj. 令人惊奇的"
      ],
      [
        "true",
        "adj. 确实的；真正的"
      ],
      [
        "tip",
        "n. 提示；指点；端；小费"
      ],
      [
        "example",
        "n. 例子；典型( Ⅰ )"
      ],
      [
        "meaning",
        "n. 意义；含义"
      ],
      [
        "mean",
        "v. 意思是；意味着"
      ],
      [
        "more",
        "det. & pron. 更多的；adv. 更；更多"
      ],
      [
        "only",
        "adv. 只有；仅仅；adj. 唯一的；仅有的"
      ],
      [
        "than",
        "prep. & conj. 比"
      ],
      [
        "million",
        "num. 一百万"
      ],
      [
        "level",
        "n. 水平；标准；级别"
      ],
      [
        "therein",
        "adv. 在那里，在其中"
      ],
      [
        "even",
        "adv. 甚至"
      ],
      [
        "need",
        "v. & n. 需要；必需"
      ],
      [
        "phrase",
        "n. 短语；词组"
      ],
      [
        "piece",
        "n. 片；碎片；一件"
      ],
      [
        "sentence",
        "n. 句子"
      ],
      [
        "quick",
        "adj. 快的；迅速的"
      ],
      [
        "fox",
        "n. 狐狸"
      ],
      [
        "lazy",
        "adj. 懒惰的"
      ],
      [
        "fact",
        "n. 事实；现实"
      ],
      [
        "would",
        "aux. 愿意"
      ],
      [
        "pot",
        "n. 锅"
      ],
      [
        "cabbage",
        "n. 卷心菜；洋白菜"
      ],
      [
        "eggplant",
        "n. 茄子"
      ],
      [
        "mushroom",
        "n. 蘑菇"
      ],
      [
        "maybe",
        "adv. 大概，也许，可能"
      ],
      [
        "tofu",
        "n. 豆腐"
      ],
      [
        "correct",
        "adj. 正确的；合适的"
      ],
      [
        "line",
        "n. 歌词；字行；线；路线"
      ],
      [
        "feeling",
        "n. 感觉；想法；态度"
      ],
      [
        "sick",
        "adj. 生病的；厌恶的"
      ],
      [
        "scared",
        "adj. 害怕；担心"
      ],
      [
        "ocean",
        "n. 海洋；大海"
      ],
      [
        "metre",
        "n. 米"
      ],
      [
        "camera",
        "n. 照相机；摄像机"
      ],
      [
        "smell",
        "v. 嗅，闻（气味）"
      ],
      [
        "slim",
        "adj. 纤细的；苗条的"
      ],
      [
        "neck",
        "n. 脖子；颈"
      ],
      [
        "housework",
        "n. 家务劳动"
      ],
      [
        "finger",
        "n. 手指"
      ],
      [
        "player",
        "n. 运动员；参赛选手"
      ],
      [
        "homework",
        "n. 家庭作业"
      ],
      [
        "matter",
        "n. 事情；问题；物质"
      ],
      [
        "cough",
        "v. 咳嗽"
      ],
      [
        "headache",
        "n. 头痛"
      ],
      [
        "fever",
        "n. 发烧；发热；狂热"
      ],
      [
        "medicine",
        "n. 药；医学"
      ],
      [
        "rest",
        "n. 休息时间；剩余部分；v. 休息；放松"
      ],
      [
        "average",
        "adj. 平均的；普通的"
      ],
      [
        "height",
        "n. （人或物的）身高；高度"
      ],
      [
        "blond",
        "adj. 金黄色的"
      ],
      [
        "different",
        "adj. 不同的"
      ],
      [
        "saying",
        "n. 格言；警句"
      ],
      [
        "hobby",
        "n. 业余爱好"
      ],
      [
        "as",
        "prep. 像；如同；作为"
      ],
      [
        "chess",
        "n. 国际象棋"
      ],
      [
        "creative",
        "adj. 创造性的"
      ],
      [
        "useful",
        "adj. 有用的"
      ],
      [
        "club",
        "n. 俱乐部；社团"
      ],
      [
        "weekend",
        "n. 周末"
      ],
      [
        "match",
        "n. 比赛；火柴；v. 相配；匹敌"
      ],
      [
        "discuss",
        "v. 讨论；谈论"
      ],
      [
        "skill",
        "n. 技巧；技艺；技能"
      ],
      [
        "life",
        "n. （pl. lives）生活；生命"
      ],
      [
        "without",
        "prep. 没有"
      ],
      [
        "just",
        "adv. 正好；仅仅是"
      ],
      [
        "salt",
        "n. 盐；食盐"
      ],
      [
        "member",
        "n. 成员"
      ],
      [
        "handsome",
        "adj. 英俊的"
      ],
      [
        "everything",
        "pron. 一切"
      ],
      [
        "lady",
        "n. 女士"
      ],
      [
        "ready",
        "adj. 准备好"
      ],
      [
        "grandparent",
        "n. 祖父；祖母；外祖父；外祖母"
      ],
      [
        "outdoors",
        "adv. 在户外；在野外；n. 野外；郊外"
      ],
      [
        "picnic",
        "n. 野餐"
      ],
      [
        "cookie",
        "n. 曲奇饼"
      ],
      [
        "salad",
        "n. 沙拉"
      ],
      [
        "tablecloth",
        "n. 桌布"
      ],
      [
        "sandwich",
        "n. 三明治"
      ],
      [
        "steal",
        "v. 偷；窃取"
      ],
      [
        "paint",
        "v. 用颜料画；n. 油漆；绘画颜料"
      ],
      [
        "special",
        "adj. 特别的；特殊的"
      ],
      [
        "laugh",
        "v. 笑；大笑；n. 笑声"
      ],
      [
        "present",
        "n. 礼物；礼品"
      ],
      [
        "smile",
        "v. & n. 微笑；笑"
      ],
      [
        "away",
        "adv. 去别处；离开"
      ],
      [
        "set",
        "v. 放置；设置"
      ],
      [
        "point",
        "v. 指向；瞄准；n. 要点；观点"
      ],
      [
        "secret",
        "n. 秘密；诀窍；奥妙"
      ],
      [
        "end",
        "n. & v. 结束；末端"
      ],
      [
        "finally",
        "adv. 终于；最终"
      ],
      [
        "tiny",
        "adj. 微小的；极小的"
      ],
      [
        "crayon",
        "n. 蜡笔"
      ],
      [
        "cover",
        "n. 封皮；覆盖物；v. 遮盖；覆盖"
      ],
      [
        "something",
        "pron. 某物；某事"
      ],
      [
        "rose",
        "n. 玫瑰花；蔷薇花"
      ],
      [
        "sky",
        "n. 天；天空"
      ],
      [
        "poem",
        "n. 诗"
      ],
      [
        "riddle",
        "n. 谜；谜语"
      ],
      [
        "soft",
        "adj. 软的；细滑的；柔和的"
      ],
      [
        "sofa",
        "n. 长沙发"
      ],
      [
        "business",
        "n. 商务；商业"
      ],
      [
        "donut",
        "n. 甜甜圈"
      ],
      [
        "pity",
        "n. 可惜；遗憾；同情"
      ],
      [
        "friendly",
        "adj. 友好的"
      ],
      [
        "loyal",
        "adj. 忠诚的；忠实的"
      ],
      [
        "rhino",
        "n. 犀牛"
      ],
      [
        "egret",
        "n. 鹭"
      ],
      [
        "team",
        "n. 队；组"
      ],
      [
        "each",
        "pron. & det. 各自；每个"
      ],
      [
        "skin",
        "n. 毛皮；皮肤；皮"
      ],
      [
        "stay",
        "v. 保持；待；暂住"
      ],
      [
        "sound",
        "n. 声音；响声；v. 听起来好像"
      ],
      [
        "dangerous",
        "adj. 有危险的"
      ],
      [
        "thing",
        "n. 事情；东西"
      ],
      [
        "nearby",
        "adv. 在附近；不远；adj. 附近的；邻近的"
      ],
      [
        "scare",
        "v. 惊吓；使害怕"
      ],
      [
        "insect",
        "n. 昆虫"
      ],
      [
        "cheese",
        "n. 奶酪"
      ],
      [
        "butter",
        "n. 黄油；奶油"
      ],
      [
        "feed",
        "v. 喂养；饲养"
      ],
      [
        "sign",
        "n. 标牌；标志；迹象；v. 署名；签字；打手势"
      ],
      [
        "giraffe",
        "n. 长颈鹿"
      ],
      [
        "bamboo",
        "n. 竹；竹子"
      ],
      [
        "instead",
        "adv. 代替；反而"
      ],
      [
        "carrot",
        "n. 胡萝卜"
      ],
      [
        "funny",
        "adj. 滑稽的；好笑的"
      ],
      [
        "dinosaur",
        "n. 恐龙"
      ],
      [
        "report",
        "n. & v. 报告；报道"
      ],
      [
        "fat",
        "adj. 肥的；肥胖的"
      ],
      [
        "hairy",
        "adj. 多毛的"
      ],
      [
        "most",
        "pron. & det. 大多数；最多；adv. 最；最多；非常"
      ],
      [
        "climb",
        "v. 爬；攀登"
      ],
      [
        "grey",
        "adj. & n. 灰色（的）"
      ],
      [
        "group",
        "n. 群；组"
      ],
      [
        "leaf",
        "n. （pl. leaves）叶子"
      ],
      [
        "usually",
        "adv. 通常地"
      ],
      [
        "bookstore",
        "n. 书店"
      ],
      [
        "underground",
        "n. 地铁"
      ],
      [
        "station",
        "n. 站；车站"
      ],
      [
        "direction",
        "n. 方位；指导"
      ],
      [
        "excuse",
        "v. 原谅；宽恕；n. 借口；理由"
      ],
      [
        "madam",
        "n. 女士；夫人"
      ],
      [
        "east",
        "adj. 东方的；向东的；n. 东；东方；东边"
      ],
      [
        "road",
        "n. 路；方法"
      ],
      [
        "traffic",
        "n. 交通；运输"
      ],
      [
        "museum",
        "n. 博物馆"
      ],
      [
        "straight",
        "adv. 径直；直接；坦率地；adj. 直的；准的"
      ],
      [
        "ancient",
        "adj. 古代的；古老的"
      ],
      [
        "hall",
        "n. 大厅；礼堂；门厅"
      ],
      [
        "history",
        "n. 历史；历史课"
      ],
      [
        "gentleman",
        "n. （称呼或指男子，尤其是不认识的）先生"
      ],
      [
        "clerk",
        "n. 接待员；职员；售货员"
      ],
      [
        "stair",
        "n. 楼梯；梯级"
      ],
      [
        "pass",
        "v. 走过；沿某方向前进"
      ],
      [
        "miss",
        "v. 错过；思念"
      ],
      [
        "jade",
        "n. 玉；玉制品"
      ],
      [
        "dragon",
        "n. 龙"
      ],
      [
        "second",
        "n. 秒（时间单位）"
      ],
      [
        "shopping",
        "n. 购物"
      ],
      [
        "list",
        "n. 清单；名单；v. 列举；列清单"
      ],
      [
        "lamp",
        "n. 灯"
      ],
      [
        "pear",
        "n. 梨"
      ],
      [
        "strawberry",
        "n. 草莓"
      ],
      [
        "watermelon",
        "n. 西瓜"
      ],
      [
        "storybook",
        "n. 儿童故事书"
      ],
      [
        "chocolate",
        "n. 巧克力"
      ],
      [
        "checkout",
        "n. （超市的）付款台"
      ],
      [
        "lunchtime",
        "n. 午餐时间"
      ],
      [
        "restaurant",
        "n. 餐馆"
      ],
      [
        "waitress",
        "n. 女服务员"
      ],
      [
        "dumpling",
        "n. 饺子"
      ],
      [
        "order",
        "v. 点餐；命令；订购；n. 顺序；秩序；命令"
      ],
      [
        "cell",
        "n. 小隔室；细胞"
      ],
      [
        "code",
        "n. 密码；行为规范"
      ],
      [
        "pleasure",
        "n. 乐事；快乐"
      ],
      [
        "menu",
        "n. 菜单"
      ],
      [
        "bowl",
        "n. 碗"
      ],
      [
        "beef",
        "n. 牛肉"
      ],
      [
        "problem",
        "n. 难题；困难"
      ],
      [
        "snack",
        "n. 点心；小吃；快餐"
      ],
      [
        "smart",
        "adj. 智能的；聪明的"
      ],
      [
        "topic",
        "n. 话题；题目"
      ],
      [
        "really",
        "adv. 真正地；确实"
      ],
      [
        "foggy",
        "adj. 有雾的"
      ],
      [
        "fog",
        "n. 雾"
      ],
      [
        "clear",
        "v. 放晴；变明朗；adj. 无云（或雾）的"
      ],
      [
        "noon",
        "n. 中午；正午"
      ],
      [
        "camp",
        "v. 野营"
      ],
      [
        "tent",
        "n. 帐篷；帐棚"
      ],
      [
        "lunar",
        "adj. 农历的；月亮的"
      ],
      [
        "calendar",
        "n. 日历；挂历"
      ],
      [
        "festival",
        "n. 节日"
      ],
      [
        "temperature",
        "n. 温度"
      ],
      [
        "drop",
        "v. 降低；（使）落下；n. 水滴；下降"
      ],
      [
        "degree",
        "n. 度；程度；学位"
      ],
      [
        "below",
        "prep. 低于；在……下面"
      ],
      [
        "into",
        "prep. 到……里"
      ],
      [
        "snowman",
        "n.（pl. snowmen）雪人"
      ],
      [
        "snowball",
        "n. 雪球"
      ],
      [
        "fight",
        "n. 打斗；斗争；v. 打仗；极力反对"
      ],
      [
        "skate",
        "v. 滑冰"
      ],
      [
        "ski",
        "v. 滑雪"
      ],
      [
        "castle",
        "n. 城堡"
      ],
      [
        "cartoon",
        "n. 动画片；漫画"
      ],
      [
        "sculpture",
        "n. 雕像；雕塑品"
      ],
      [
        "activity",
        "n. 活动；活跃"
      ],
      [
        "offer",
        "v. 提供；提出"
      ],
      [
        "experience",
        "n. & v. 经历；体验"
      ],
      [
        "notebook",
        "n. 笔记本；笔记本电脑"
      ],
      [
        "forget",
        "v. 忘记；遗忘"
      ],
      [
        "mark",
        "v. 做记号；做标记；n. 污点；记号；分数"
      ],
      [
        "important",
        "adj. 重要的"
      ],
      [
        "Christmas",
        "n. 圣诞节"
      ],
      [
        "such",
        "det. & pron. 如此（的）；（指上文）这样（的）"
      ],
      [
        "snowy",
        "adj. 下雪多的"
      ],
      [
        "hers",
        "pron. 她的；属于她的"
      ],
      [
        "during",
        "prep. 在……的期间"
      ],
      [
        "probably",
        "adv. 或许；大概"
      ],
      [
        "volleyball",
        "n. 排球"
      ],
      [
        "sand",
        "n. 沙滩；沙子"
      ],
      [
        "tide",
        "n. 潮汐；潮；趋势"
      ],
      [
        "hope",
        "v. & n. 希望，期望"
      ],
      [
        "plan",
        "n. 计划；方案；v. 计划；打算；安排"
      ],
      [
        "merry",
        "adj. 愉快的；高兴的"
      ],
      [
        "yours",
        "pron. 你的；你们的"
      ],
      [
        "invite",
        "v. 邀请；请求"
      ],
      [
        "suppose",
        "v. 认为；假定；设想"
      ],
      [
        "country",
        "n. 国；国家"
      ],
      [
        "known",
        "adj. 知名的；已知的"
      ],
      [
        "baguette",
        "n. （法国）脆皮白面包棒"
      ],
      [
        "yummy",
        "adj. 很好吃的"
      ],
      [
        "beet",
        "n. 甜菜；糖萝卜"
      ],
      [
        "popular",
        "adj. 流行的；广受欢迎的；大众的"
      ],
      [
        "tasty",
        "adj. 美味的；可口的"
      ],
      [
        "pie",
        "n. 馅饼；派"
      ],
      [
        "sweet",
        "adj. 甜的；可爱的；n. 甜食；糖果"
      ],
      [
        "normal",
        "adj. 正常的；典型的"
      ],
      [
        "meal",
        "n. 一顿饭"
      ],
      [
        "dessert",
        "n. （饭后）甜点，甜食"
      ],
      [
        "chip",
        "n. 炸薯条"
      ],
      [
        "rich",
        "adj. 丰富多彩的；富有的"
      ],
      [
        "capital",
        "n. 首都；资金"
      ],
      [
        "across",
        "prep. 横过；遍及；adv. 横过"
      ],
      [
        "large",
        "adj. 大的；众多的"
      ],
      [
        "area",
        "n. 面积；地区；领域"
      ],
      [
        "Russian",
        "n. 俄语；俄罗斯人；adj. 俄罗斯的"
      ],
      [
        "national",
        "adj. 国家的"
      ],
      [
        "south",
        "n. 南；南方；adj. 南方的；向南的"
      ],
      [
        "southern",
        "adj. 南方的"
      ],
      [
        "African",
        "adj. 非洲的；n. 非洲人"
      ],
      [
        "north",
        "adj. 北方的；向北的；n. 北；北方"
      ],
      [
        "American",
        "adj. 美洲的；美国的；n. 美洲人；美国人"
      ],
      [
        "buffalo",
        "n. 水牛"
      ],
      [
        "landscape",
        "n. 风景；景色"
      ],
      [
        "mountain",
        "n. 山；山脉"
      ],
      [
        "forest",
        "n. 森林"
      ],
      [
        "waterfall",
        "n. 瀑布"
      ],
      [
        "desert",
        "n. 沙漠；荒原"
      ],
      [
        "kilometre",
        "n. 千米；公里"
      ],
      [
        "tour",
        "v. 旅行；n. 旅游；观光"
      ],
      [
        "fall",
        "n. 瀑布；下落；失败；v. 下落；跌倒；被打败"
      ],
      [
        "exciting",
        "adj. 使人激动的；令人兴奋的"
      ],
      [
        "dry",
        "adj. 干的；干燥的；口渴的；v. （使）变干"
      ],
      [
        "rainfall",
        "n. 降雨量；下雨"
      ],
      [
        "ride",
        "v. 骑；乘坐"
      ],
      [
        "camel",
        "n. 骆驼"
      ],
      [
        "through",
        "prep. 穿过；直至；凭借；adv. 通过"
      ],
      [
        "rainforest",
        "n.（热带）雨林"
      ],
      [
        "foreign",
        "adj. 外国的"
      ],
      [
        "video",
        "n. 视频；录像"
      ],
      [
        "guess",
        "v. 猜测；估计；n. 猜测；猜想"
      ],
      [
        "T-shirt",
        "n. T 恤衫"
      ],
      [
        "heavily",
        "adv. 大量地；沉重地"
      ],
      [
        "scarf",
        "n. 围巾"
      ],
      [
        "glove",
        "n. （分手指的）手套"
      ],
      [
        "boot",
        "n. 靴子"
      ],
      [
        "indeed",
        "adv. 的确；真正地"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7b-all",
    "name": "七年级下册（全册汇总）",
    "grade": "初中",
    "unit": "七年级下册 · 8个单元",
    "pairs": [
      [
        "silk",
        "n. 丝绸；（蚕）丝"
      ],
      [
        "term",
        "n. 学期；术语"
      ],
      [
        "along",
        "prep. 沿着；顺着"
      ],
      [
        "lead",
        "v. 领路；导致"
      ],
      [
        "trip",
        "n. 旅行"
      ],
      [
        "note",
        "n. 正式文件；记录；注释；v. 注意；指出"
      ],
      [
        "chance",
        "n. 机会；可能性；风险"
      ],
      [
        "news",
        "n. 消息；新闻"
      ],
      [
        "classmate",
        "n. 同学"
      ],
      [
        "start",
        "v. 起程；开始；着手；启动；n. 开端；开始"
      ],
      [
        "warrior",
        "n. （尤指旧时的）武士；勇士；斗士"
      ],
      [
        "dream",
        "n. 梦想；梦；v. 做梦；梦见"
      ],
      [
        "forward",
        "adv. 向将来；adj. 向前的"
      ],
      [
        "cave",
        "n. 山洞；洞穴"
      ],
      [
        "painting",
        "n. 绘画；油画"
      ],
      [
        "enough",
        "det. 足够的；充足的；adv. 足够地；相当"
      ],
      [
        "part",
        "n. 部分；角色；零件；v. 分开；分离"
      ],
      [
        "drum",
        "n. 鼓"
      ],
      [
        "tower",
        "n. 塔；高架子"
      ],
      [
        "bell",
        "n. 钟（声）；铃（声）"
      ],
      [
        "later",
        "adv. 随后；后来；adj. 后来的；以后的"
      ],
      [
        "wild",
        "adj. 野生的；荒凉的"
      ],
      [
        "goose",
        "n. (pl. geese) 鹅；鹅肉"
      ],
      [
        "pagoda",
        "n. 佛塔"
      ],
      [
        "delicious",
        "adj. 美味的；可口的"
      ],
      [
        "dish",
        "n. 菜肴；盘；盘状物"
      ],
      [
        "bridge",
        "n. 桥"
      ],
      [
        "main",
        "adj. 主要的；最重要的"
      ],
      [
        "discover",
        "v. 发现；发觉"
      ],
      [
        "almost",
        "adv. 差不多；几乎"
      ],
      [
        "geography",
        "n. 地理（学）"
      ],
      [
        "twice",
        "adv. 两次；两倍"
      ],
      [
        "social",
        "adj. 社会的；社交的"
      ],
      [
        "shop",
        "n. 手艺课（学校科目）；商店；v. 购物"
      ],
      [
        "success",
        "n. 成功的人（或事物）"
      ],
      [
        "event",
        "n. 比赛项目；大事"
      ],
      [
        "high",
        "adj. 高的；上层的"
      ],
      [
        "throw",
        "v. & n. 投；扔"
      ],
      [
        "winner",
        "n. 优胜者；成功者"
      ],
      [
        "champion",
        "n. 冠军；拥护者"
      ],
      [
        "teammate",
        "n. 同队队员"
      ],
      [
        "village",
        "n. 村庄；村民"
      ],
      [
        "education",
        "n. 教育"
      ],
      [
        "difference",
        "n. 差别；差异"
      ],
      [
        "yourself",
        "pron. (pl. yourselves) 你自己；你们自己"
      ],
      [
        "anyone",
        "pron. 任何人"
      ],
      [
        "possible",
        "adj. 可能存在的"
      ],
      [
        "future",
        "n. 将来；前景；前途；adj. 将来的"
      ],
      [
        "monitor",
        "n. 班长；课代表；v. 监视；检查"
      ],
      [
        "primary",
        "adj. 小学教育的；主要的；基本的"
      ],
      [
        "choose",
        "v. 选择；挑选；选取"
      ],
      [
        "better",
        "adj. 更好的（good 的比较级）；adv. 更好（well 的比较级）"
      ],
      [
        "junior",
        "n. 青少年"
      ],
      [
        "progress",
        "n. 进步；进展"
      ],
      [
        "practice",
        "v. 练习；训练；n. 练习；实践；惯例"
      ],
      [
        "teach",
        "v. 教；讲授；教导"
      ],
      [
        "nothing",
        "pron. 没有什么；没有一件东西"
      ],
      [
        "tonight",
        "adv. 在今晚；在今夜；n. 今夜；今晚"
      ],
      [
        "countryside",
        "n. 乡村"
      ],
      [
        "pick",
        "v. 摘；采；选择"
      ],
      [
        "afraid",
        "adj. 害怕；担心"
      ],
      [
        "quickly",
        "adv. 很快地；迅速地"
      ],
      [
        "survey",
        "n. 民意调查；v. （对……）做民意调查"
      ],
      [
        "relax",
        "v. 放松；（使）冷静"
      ],
      [
        "seldom",
        "adv. 不常；很少"
      ],
      [
        "mind",
        "n. 思考能力；头脑；心思；v. 介意；注意"
      ],
      [
        "active",
        "adj. 活跃的；积极的；起作用的"
      ],
      [
        "instrument",
        "n. 乐器；器具"
      ],
      [
        "still",
        "adj. 安静的；静止的；adv. 仍然；更"
      ],
      [
        "inside",
        "adv. 在（或向）里面；prep. 在……内"
      ],
      [
        "anywhere",
        "adv. 在任何地方"
      ],
      [
        "earphone",
        "n. 耳机；听筒"
      ],
      [
        "bored",
        "adj. 厌倦的；烦闷的"
      ],
      [
        "acting",
        "n. 表演；演艺业"
      ],
      [
        "improve",
        "v. 改善；改进"
      ],
      [
        "role-play",
        "n. 角色扮演"
      ],
      [
        "act",
        "v. 扮演（戏剧、电影中的角色）；行动；起作用"
      ],
      [
        "theatre",
        "n. 剧场；电影院"
      ],
      [
        "if",
        "conj. 如果；当；是否；即使"
      ],
      [
        "fill",
        "v. 填满；装满；（使）充满"
      ],
      [
        "form",
        "n. 表格；形式；类型；v. 组成；产生"
      ],
      [
        "weekday",
        "n. 周工作日"
      ],
      [
        "shape",
        "n. 外形；形状；情况；v. 塑造；影响……的发展"
      ],
      [
        "gym",
        "n. 体育馆；健身房"
      ],
      [
        "pool",
        "n. 游泳池；水塘"
      ],
      [
        "chalk",
        "n. 粉笔"
      ],
      [
        "self",
        "n. （指一个人）自己；自我"
      ],
      [
        "interest",
        "n. 兴趣；趣味；利益"
      ],
      [
        "agree",
        "v. 同意；赞成；商定"
      ],
      [
        "care",
        "v. 关心；关注；担忧；n. 照顾；小心；忧虑"
      ],
      [
        "understand",
        "v. 理解；谅解"
      ],
      [
        "friendship",
        "n. 友谊；友好"
      ],
      [
        "argument",
        "n. 争论；争吵"
      ],
      [
        "hit",
        "v. （用手或器具）击，打"
      ],
      [
        "decide",
        "v. 决定；选定"
      ],
      [
        "bath",
        "n. 洗浴；浴缸"
      ],
      [
        "sudden",
        "adj. 突然的"
      ],
      [
        "could",
        "modal v. 能"
      ],
      [
        "trouble",
        "n. 困难；麻烦；问题；v. 使苦恼；使忧虑"
      ],
      [
        "breathe",
        "v. 呼吸；呼出"
      ],
      [
        "luckily",
        "adv. 幸运地"
      ],
      [
        "save",
        "v. 救；挽救；储蓄；保存"
      ],
      [
        "flat",
        "adj. 平滑的；平坦的；n. 公寓"
      ],
      [
        "stone",
        "n. 石头；石块"
      ],
      [
        "someone",
        "pron. 某人"
      ],
      [
        "hurtful",
        "adj. 伤感情的"
      ],
      [
        "wind",
        "n. 风；气流"
      ],
      [
        "blow",
        "v. 吹；破裂；n. 猛击；打击"
      ],
      [
        "erase",
        "v. 清除；擦掉；抹去"
      ],
      [
        "terrible",
        "adj. 可怕的；非常严重的"
      ],
      [
        "happen",
        "v. （尤指偶然）发生；（作为结果）出现；碰巧"
      ],
      [
        "lose",
        "v. 失去；遗失"
      ],
      [
        "donate",
        "v. 捐赠；赠送；捐献"
      ],
      [
        "lucky",
        "adj. 幸运的；有好运的"
      ],
      [
        "raise",
        "v. 筹募；提升；养育"
      ],
      [
        "change",
        "v. 变化；改变；交换；n. 变化；替代"
      ],
      [
        "shy",
        "adj. 羞怯的；胆小的"
      ],
      [
        "once",
        "adv. 曾经；一次；conj. 一旦；一……就"
      ],
      [
        "lonely",
        "adj. 孤独的；偏僻的"
      ],
      [
        "develop",
        "v. 发展；开发；研制"
      ],
      [
        "neighbourhood",
        "n. 街区；城区"
      ],
      [
        "neighbour",
        "n. 邻居；邻国"
      ],
      [
        "seem",
        "v. 似乎；看来"
      ],
      [
        "everywhere",
        "adv. & pron. 处处；到处；所有地方"
      ],
      [
        "square",
        "n. 广场；正方形；平方；adj. 正方形的"
      ],
      [
        "deal",
        "n. 协议；（尤指）交易；大量"
      ],
      [
        "project",
        "n. 专题研究；项目"
      ],
      [
        "interview",
        "v. 采访；面试；n. 面试；访谈"
      ],
      [
        "tailor",
        "n. 裁缝"
      ],
      [
        "another",
        "det. & pron. 又一；另一"
      ],
      [
        "bakery",
        "n. 面包店"
      ],
      [
        "full",
        "adj. 充满的；丰富的；完整的"
      ],
      [
        "treat",
        "n. 款待；乐事；v. 款待；治疗"
      ],
      [
        "a.m.",
        "abbr. 上午"
      ],
      [
        "polite",
        "adj. 有礼貌的；客气的"
      ],
      [
        "grocery",
        "n. 食品杂货店"
      ],
      [
        "store",
        "n. 商店；仓库；贮存物；v. 贮存；保存"
      ],
      [
        "clothing",
        "n. 衣服；服装"
      ],
      [
        "town",
        "n. 镇；城镇；市镇"
      ],
      [
        "snake",
        "v. 蛇行；蜿蜒伸展；n. 蛇"
      ],
      [
        "simple",
        "adj. 简单的；一般的"
      ],
      [
        "farming",
        "n. 务农"
      ],
      [
        "field",
        "n. 田地；领域；行业"
      ],
      [
        "hen",
        "n. 母鸡"
      ],
      [
        "circle",
        "n. 圆圈；圆"
      ],
      [
        "grow",
        "v. （使）生长；增加"
      ],
      [
        "own",
        "adj. & pron. 自己的；本人的；v. 拥有；承认"
      ],
      [
        "fresh",
        "adj. 新鲜的；清新的"
      ],
      [
        "knee",
        "n. 膝盖；膝部"
      ],
      [
        "lift",
        "n. 电梯；上升；v. （被）提起；提高"
      ],
      [
        "apartment",
        "n. 公寓套房"
      ],
      [
        "wide",
        "adj. 宽的；广泛的"
      ],
      [
        "narrow",
        "adj. 狭窄的；有限的；v. 缩小；变窄"
      ],
      [
        "past",
        "n. 过去；过去的经历；adj. 过去的；从前的"
      ],
      [
        "corner",
        "n. 街角；拐角"
      ],
      [
        "mall",
        "n. 商场"
      ],
      [
        "subway",
        "n. 地铁"
      ],
      [
        "railway",
        "n. 铁路"
      ],
      [
        "wood",
        "n. 木料；木；木头"
      ],
      [
        "DIY",
        "n. 自己动手（do-it-yourself）"
      ],
      [
        "penguin",
        "n. 企鹅"
      ],
      [
        "human",
        "n. 人；adj. 人的"
      ],
      [
        "anything",
        "pron. 任何东西；任何事物"
      ],
      [
        "else",
        "adv. 别的；其他的；另外的"
      ],
      [
        "magic",
        "adj. 有魔力的；神奇的；n. 魔术；魔法"
      ],
      [
        "lively",
        "adj. 充满趣味的；生机勃勃的"
      ],
      [
        "scissors",
        "n. 剪刀"
      ],
      [
        "paper-cut",
        "n. 剪纸"
      ],
      [
        "luck",
        "n. 运气；幸运"
      ],
      [
        "happiness",
        "n. 幸福"
      ],
      [
        "imagination",
        "n. 想象力；想象；创造力"
      ],
      [
        "costume",
        "n. 服装；装束"
      ],
      [
        "clay",
        "n. 黏土；陶土"
      ],
      [
        "myself",
        "pron. 我自己；亲自"
      ],
      [
        "cloth",
        "n. 布；布料"
      ],
      [
        "ahead",
        "adv. 向前；领先；提前"
      ],
      [
        "king",
        "n. ……之王；君主；国王"
      ],
      [
        "ourselves",
        "pron. 我们自己"
      ],
      [
        "traditional",
        "adj. 传统的；习俗的；惯例的"
      ],
      [
        "pattern",
        "n. 图案；模型；模式"
      ],
      [
        "including",
        "prep. 包括……在内"
      ],
      [
        "express",
        "v. 表达；表示；代表"
      ],
      [
        "able",
        "adj. 能；有才能的"
      ],
      [
        "material",
        "n. 材料；布料；adj. 物质的"
      ],
      [
        "string",
        "n. 细绳；线；一串"
      ],
      [
        "stick",
        "n. 条状物；枝条；v. 插入；粘住"
      ],
      [
        "glue",
        "n. 胶；胶水"
      ],
      [
        "connect",
        "v. （使）连接；沟通"
      ],
      [
        "butterfly",
        "n. 蝴蝶；蝶泳"
      ],
      [
        "award",
        "n. 奖；奖品；奖金；v. 授予；判给"
      ],
      [
        "surprising",
        "adj. 出人意料的；令人吃惊的；奇怪的"
      ],
      [
        "truth",
        "n. 事实；真相；真实"
      ],
      [
        "habit",
        "n. 习惯；习性"
      ],
      [
        "usual",
        "adj. 通常的；寻常的"
      ],
      [
        "health",
        "n. 健康；医疗"
      ],
      [
        "become",
        "v. 变成；开始变得"
      ],
      [
        "awful",
        "adj. 可怕的；很坏的"
      ],
      [
        "poor",
        "adj. 可怜的；贫穷的"
      ],
      [
        "balanced",
        "adj. 保持平衡的"
      ],
      [
        "diet",
        "n. 日常饮食；规定饮食；v. 节食"
      ],
      [
        "weight",
        "n. 重量；重物；重任；v. 使负重"
      ],
      [
        "couch",
        "n. 长沙发；长榻"
      ],
      [
        "arrive",
        "v. 到达；送到；发生"
      ],
      [
        "badminton",
        "n. 羽毛球运动"
      ],
      [
        "tennis",
        "n. 网球"
      ],
      [
        "refresh",
        "v. 使恢复精力；刷新"
      ],
      [
        "sleepy",
        "adj. 困倦的；安静的"
      ],
      [
        "spend",
        "v. 花（时间）；花（钱）；n. 花销；花费"
      ],
      [
        "brain",
        "n. 脑；智力；聪明的人"
      ],
      [
        "calm",
        "v. 使平静；使镇静；adj. 镇静的；沉着的"
      ],
      [
        "screen",
        "n. 屏幕；荧光屏"
      ],
      [
        "awake",
        "adj. 醒着；v. （使）醒来；唤起"
      ],
      [
        "bedtime",
        "n. 就寝时间"
      ],
      [
        "dark",
        "adj. 黑暗的；忧郁的；n. 黑暗；暗色"
      ],
      [
        "remember",
        "v. 记住；纪念"
      ],
      [
        "rise",
        "v. 起床；上升；n. 上升；增加"
      ],
      [
        "wealthy",
        "adj. 富有的"
      ],
      [
        "wise",
        "adj. 明智的；英明的"
      ],
      [
        "lifestyle",
        "n. 生活方式；工作方式"
      ],
      [
        "diary",
        "n. 日记；记事簿"
      ],
      [
        "build",
        "v. 建筑；建造"
      ],
      [
        "thanks",
        "n. 感谢"
      ],
      [
        "effort",
        "n. 努力；尽力；成就"
      ],
      [
        "physical",
        "adj. 身体的；物质的"
      ],
      [
        "include",
        "v. 包括；包含"
      ],
      [
        "plenty",
        "pron. 大量；充足；adv. 大量；非常"
      ],
      [
        "single",
        "adj. 单一的；单身的"
      ],
      [
        "pizza",
        "n. 比萨饼"
      ],
      [
        "less",
        "adv. 较少；较小"
      ],
      [
        "choice",
        "n. 选择；挑选；选择权"
      ],
      [
        "huge",
        "adj. 巨大的；极多的"
      ],
      [
        "cycle",
        "n. 循环；自行车"
      ],
      [
        "soil",
        "n. 土壤；土地"
      ],
      [
        "carry",
        "v. 携带；拿；运送"
      ],
      [
        "garden",
        "v. 种植花木；n. 花园；庭园；园子"
      ],
      [
        "channel",
        "n. 电视台；方法"
      ],
      [
        "advice",
        "n. 建议；劝告；忠告"
      ],
      [
        "gardener",
        "n. 园丁"
      ],
      [
        "enjoyable",
        "adj. 令人愉快的；有乐趣的"
      ],
      [
        "dig",
        "v. 挖；寻找"
      ],
      [
        "website",
        "n. 网站"
      ],
      [
        "post",
        "v. 发布；寄；公布；n. 邮件；邮寄"
      ],
      [
        "journey",
        "n. 行程；旅行"
      ],
      [
        "police officer",
        "n. 警察"
      ],
      [
        "officer",
        "n. 警察；官员"
      ],
      [
        "protect",
        "v. 保护；防护"
      ],
      [
        "endangered",
        "adj. 濒临灭绝的；濒危的"
      ],
      [
        "professor",
        "n. 教授"
      ],
      [
        "university",
        "n. 大学"
      ],
      [
        "engineering",
        "n. 工程；工程学"
      ],
      [
        "development",
        "n. 发展；开发"
      ],
      [
        "however",
        "adv. 然而；无论如何；不管多么"
      ],
      [
        "provide",
        "v. 提供"
      ],
      [
        "protection",
        "n. 保护；防卫"
      ],
      [
        "giant",
        "adj. 巨大的；伟大的；n. 巨人；伟人"
      ],
      [
        "province",
        "n. 省份；领域"
      ],
      [
        "loss",
        "n. 丧失；损失；去世"
      ],
      [
        "wildlife",
        "n. 野生动物"
      ],
      [
        "naturally",
        "adv. 自然地；天然地；合理地"
      ],
      [
        "die",
        "v. 灭亡；死；死亡"
      ],
      [
        "expand",
        "v. 扩展；增加"
      ],
      [
        "housing",
        "n. 住房；住房供给"
      ],
      [
        "industry",
        "n. 工业；行业"
      ],
      [
        "harm",
        "v. & n. 损害；伤害"
      ],
      [
        "nearly",
        "adv. 差不多；几乎"
      ],
      [
        "risk",
        "n. 危险；风险；v. 冒……的危险"
      ],
      [
        "hunt",
        "v. 打猎；搜索；追捕"
      ],
      [
        "disease",
        "n. 病；疾病"
      ],
      [
        "southeast",
        "n. 东南；东南方；adj. 东南的"
      ],
      [
        "habitat",
        "n. 栖息地"
      ],
      [
        "pollution",
        "n. 污染；污染物"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8a-all",
    "name": "八年级上册（全册汇总）",
    "grade": "初中",
    "unit": "八年级上册 · 8个单元",
    "pairs": [
      [
        "chat",
        "v. & n. 聊天；闲聊"
      ],
      [
        "online",
        "adv. 在网上；adj. 线上的；联网的"
      ],
      [
        "introduce",
        "v. 介绍；引进"
      ],
      [
        "interested",
        "adj. 感兴趣的"
      ],
      [
        "similar",
        "adj. 类似的；相像的"
      ],
      [
        "physics",
        "n. 物理学"
      ],
      [
        "perhaps",
        "adv. 可能；大概"
      ],
      [
        "consider",
        "v. 考虑；认为"
      ],
      [
        "talented",
        "adj. 有才能的"
      ],
      [
        "yet",
        "adv. 还；conj. 但是；然而"
      ],
      [
        "engineer",
        "n. 工程师"
      ],
      [
        "require",
        "v. 需要；要求"
      ],
      [
        "exactly",
        "adv. 正是如此；正确地"
      ],
      [
        "exact",
        "adj. 准确的；严谨的"
      ],
      [
        "few",
        "adj. 有些；很少"
      ],
      [
        "airplane",
        "n. 飞机"
      ],
      [
        "pilot",
        "n. 飞行员"
      ],
      [
        "reunion",
        "n. 团聚；相聚"
      ],
      [
        "though",
        "adv. 可是，然而；conj. 虽然；尽管；即使"
      ],
      [
        "fear",
        "n. 害怕；担心"
      ],
      [
        "step",
        "n. 步骤，措施；步"
      ],
      [
        "overcome",
        "v. 克服；战胜"
      ],
      [
        "realise",
        "v. 实现；意识到；理解"
      ],
      [
        "model",
        "n. 模型；样式"
      ],
      [
        "design",
        "v. & n. 设计"
      ],
      [
        "type",
        "n. 类型；种类"
      ],
      [
        "someday",
        "adv. 总有一天"
      ],
      [
        "wing",
        "n. 翅膀；翼；侧面"
      ],
      [
        "burn",
        "v. 燃烧；着火；烧毁"
      ],
      [
        "fuel",
        "n. 燃料"
      ],
      [
        "pea",
        "n. 豌豆"
      ],
      [
        "pod",
        "n. 荚；豆荚"
      ],
      [
        "copy",
        "v. 抄写；复制；复印；n. 复印件，复制品"
      ],
      [
        "surprise",
        "n. 意外；惊奇；v. 使感到意外"
      ],
      [
        "lend",
        "v. 借给；提供"
      ],
      [
        "cheat",
        "v. 作弊；欺骗"
      ],
      [
        "following",
        "adj. 接着的；下述的"
      ],
      [
        "immediately",
        "adv. 立即；马上"
      ],
      [
        "hold",
        "v. 使保持（在某位置）；拿着"
      ],
      [
        "embarrassed",
        "adj. 尴尬的；害羞的"
      ],
      [
        "break",
        "n. 假期；休息；间断；v. 打破；中断"
      ],
      [
        "postcard",
        "n. 明信片"
      ],
      [
        "volunteer",
        "v. 自愿做；无偿做；n. 志愿者"
      ],
      [
        "guitar",
        "n. 吉他"
      ],
      [
        "concert",
        "n. 演奏会；音乐会"
      ],
      [
        "vacation",
        "n. 假期"
      ],
      [
        "super",
        "adv. 特别；格外；adj. 超级的"
      ],
      [
        "tie",
        "n. 平局；领带；v. 系；连接"
      ],
      [
        "until",
        "conj. & prep. 到……时；直到……为止"
      ],
      [
        "score",
        "v. & n. 得分"
      ],
      [
        "experiment",
        "n. 实验；尝试；v. 做试验"
      ],
      [
        "wonder",
        "n. 奇妙之处；奇观；v. 想知道"
      ],
      [
        "fantastic",
        "adj. 极好的"
      ],
      [
        "quite",
        "adv. 相当；的确"
      ],
      [
        "lantern",
        "n. 灯笼"
      ],
      [
        "mid-",
        "combining form 在中间；居中"
      ],
      [
        "double",
        "adj. 双重的；两倍的"
      ],
      [
        "research",
        "n. & v. 研究；调查"
      ],
      [
        "firework",
        "n. 烟火；烟花"
      ],
      [
        "labour",
        "n. 劳动；劳动力"
      ],
      [
        "national",
        "adj. 国家的；民族的"
      ],
      [
        "flag",
        "n. 旗；旗帜"
      ],
      [
        "ceremony",
        "n. 仪式；典礼"
      ],
      [
        "believe",
        "v. 认为；相信"
      ],
      [
        "round",
        "adj. 圆形的"
      ],
      [
        "bright",
        "adj. 明亮的；鲜艳夺目的"
      ],
      [
        "thousand",
        "num. 一千"
      ],
      [
        "celebrate",
        "v. 庆祝；庆贺"
      ],
      [
        "harvest",
        "n. 收成；收获"
      ],
      [
        "gain",
        "v. 增添；获得"
      ],
      [
        "cultural",
        "adj. 文化的"
      ],
      [
        "symbol",
        "n. 象征；符号"
      ],
      [
        "gratitude",
        "n. 感激之情；感谢"
      ],
      [
        "whole",
        "adj. 全部的；整体的"
      ],
      [
        "while",
        "conj. 当……的时候；然而"
      ],
      [
        "poet",
        "n. 诗人"
      ],
      [
        "mirror",
        "v. 反映；映照；n. 镜子"
      ],
      [
        "apart",
        "adv. 分离；分开"
      ],
      [
        "moment",
        "n. 片刻；某个时刻"
      ],
      [
        "legend",
        "n. 传说；传奇故事"
      ],
      [
        "monster",
        "n. 怪兽；庞然大物"
      ],
      [
        "loud",
        "adj. 大声的；吵闹的"
      ],
      [
        "noise",
        "n. 响声；噪声"
      ],
      [
        "firecracker",
        "n. 爆竹；鞭炮"
      ],
      [
        "hang",
        "v. 悬挂"
      ],
      [
        "couplet",
        "n. 对联"
      ],
      [
        "drive",
        "v. 驱赶；开车"
      ],
      [
        "custom",
        "n. 风俗；习俗；习惯"
      ],
      [
        "prepare",
        "v. 做（饭）；使做好准备"
      ],
      [
        "northern",
        "adj. 北方的"
      ],
      [
        "eve",
        "n. 前夜，前夕"
      ],
      [
        "midnight",
        "n. 午夜；子夜"
      ],
      [
        "temple",
        "n. 庙宇；寺院；神殿"
      ],
      [
        "fair",
        "n. 集市；商品交易会；adj. 公正的；合理的"
      ],
      [
        "opportunity",
        "n. 机会；时机"
      ],
      [
        "gather",
        "v. 聚集；搜集"
      ],
      [
        "local",
        "adj. 当地的；地方的"
      ],
      [
        "pork",
        "n. 猪肉"
      ],
      [
        "race",
        "n. 赛跑；竞争；种族"
      ],
      [
        "colourful",
        "adj. 颜色鲜艳的；丰富多彩的"
      ],
      [
        "beat",
        "n. 击鼓声；节拍；v. 击打"
      ],
      [
        "bank",
        "n. 岸；河畔；银行"
      ],
      [
        "cheer",
        "v. 为……加油；欢呼"
      ],
      [
        "wave",
        "v. 挥动；招手；摇晃；n. 海浪；波；招手"
      ],
      [
        "admire",
        "v. 钦佩；欣赏"
      ],
      [
        "pay",
        "v. 付出；支付"
      ],
      [
        "respect",
        "n. & v. 尊敬；尊重"
      ],
      [
        "unique",
        "adj. 独特的；唯一的"
      ],
      [
        "describe",
        "v. 描述；形容"
      ],
      [
        "bit",
        "n. 有点；小量"
      ],
      [
        "challenging",
        "adj. 挑战性的"
      ],
      [
        "personal",
        "adj. 个人的；私人的"
      ],
      [
        "strength",
        "n. 长处；力量；强度"
      ],
      [
        "talent",
        "n. 才能；天资"
      ],
      [
        "proud",
        "adj. 自豪的；骄傲的"
      ],
      [
        "person",
        "n. 人"
      ],
      [
        "musical",
        "adj. 音乐的"
      ],
      [
        "championship",
        "n. 锦标赛"
      ],
      [
        "perfect",
        "adj. 完美的；极好的"
      ],
      [
        "born",
        "v. 出生；形成"
      ],
      [
        "nobody",
        "pron. 没有人"
      ],
      [
        "advantage",
        "n. 优势"
      ],
      [
        "strict",
        "adj. 要求严格的；严厉的"
      ],
      [
        "shoot",
        "v. 投篮；发射"
      ],
      [
        "ability",
        "n. 能力；才能；本领"
      ],
      [
        "gradually",
        "adv. 逐渐地"
      ],
      [
        "shooter",
        "n. 射手；射击武器"
      ],
      [
        "against",
        "prep. 反对；违反"
      ],
      [
        "basket",
        "n. 篮；筐"
      ],
      [
        "net",
        "n. 网"
      ],
      [
        "final",
        "adj. 最后的；决定性的"
      ],
      [
        "Olympic",
        "adj. 奥林匹克运动会的"
      ],
      [
        "continue",
        "v. 继续做；持续"
      ],
      [
        "opera",
        "n. 歌剧；歌剧院"
      ],
      [
        "organise",
        "v. 组织；安排"
      ],
      [
        "confident",
        "adj. 自信的"
      ],
      [
        "nervous",
        "adj. 担忧的"
      ],
      [
        "mistake",
        "n. 错误；失误"
      ],
      [
        "alone",
        "adv. & adj. 独自；单独"
      ],
      [
        "encourage",
        "v. 鼓励；激励"
      ],
      [
        "perform",
        "v. 表演；履行"
      ],
      [
        "heart",
        "n. 心脏；心"
      ],
      [
        "central",
        "adj. 在中心的；首要的"
      ],
      [
        "stage",
        "n. 舞台；阶段；步骤"
      ],
      [
        "finish",
        "v. 完成；结束；用完"
      ],
      [
        "performance",
        "n. 表演；表现"
      ],
      [
        "teenage",
        "adj. 十几岁的"
      ],
      [
        "except",
        "prep. 除……之外"
      ],
      [
        "although",
        "conj. 虽然；尽管"
      ],
      [
        "impossible",
        "adj. 不可能的"
      ],
      [
        "weak",
        "adj. （能力）弱的"
      ],
      [
        "flu",
        "n. 流行性感冒；流感"
      ],
      [
        "ground",
        "n. 地面"
      ],
      [
        "challenge",
        "n. 挑战；质疑；v. 向（某人）挑战"
      ],
      [
        "concept",
        "n. 概念；观念"
      ],
      [
        "focus",
        "v. 集中（注意力）"
      ],
      [
        "key",
        "adj. 关键的；主要的；n. 钥匙；关键；键"
      ],
      [
        "gravity",
        "n. 地球引力；重力"
      ],
      [
        "force",
        "n. 力；权利；v. 强迫"
      ],
      [
        "pull",
        "v. 拉；拽；拖"
      ],
      [
        "towards",
        "prep. 朝；向；趋向"
      ],
      [
        "centre",
        "n. 中心；正中"
      ],
      [
        "compare",
        "v. 比较；比作为"
      ],
      [
        "related",
        "adj. 相关的；有联系的"
      ],
      [
        "similarity",
        "n. 相似点"
      ],
      [
        "reasonable",
        "adj. 合理的"
      ],
      [
        "mine",
        "pron. 我的"
      ],
      [
        "sunflower",
        "n. 向日葵"
      ],
      [
        "deep",
        "adj. 深的"
      ],
      [
        "remind",
        "v. 使想起；提醒"
      ],
      [
        "add",
        "v. 补充说；加；增加"
      ],
      [
        "jasmine",
        "n. 茉莉"
      ],
      [
        "amaze",
        "v. 使惊奇；使惊诧"
      ],
      [
        "fully",
        "adv. 充分地；完全地"
      ],
      [
        "comb",
        "v. 梳，梳理；搜寻；n. 梳子"
      ],
      [
        "surprised",
        "adj. 惊奇的；惊讶的；感觉意外的"
      ],
      [
        "explain",
        "v. 解释；说明"
      ],
      [
        "graduate",
        "v. 毕业；逐渐发展；n. 毕业生"
      ],
      [
        "translator",
        "n. 译者"
      ],
      [
        "confidence",
        "n. 信心；自信心"
      ],
      [
        "follow",
        "v. 接受，听从（忠告、指示等）；跟随；沿着"
      ],
      [
        "passage",
        "n. 章节；段落"
      ],
      [
        "aloud",
        "adv. 出声地；大声地"
      ],
      [
        "actually",
        "adv. 实际上；事实上"
      ],
      [
        "newspaper",
        "n. 报纸"
      ],
      [
        "magazine",
        "n. 杂志；期刊"
      ],
      [
        "ad",
        "n. (=advertisement) 广告"
      ],
      [
        "daily",
        "adj. 每日的；日常的"
      ],
      [
        "movie",
        "n. 电影"
      ],
      [
        "least",
        "pron. & det. 最小的；最少的；adv. 最不……"
      ],
      [
        "explore",
        "v. 探索；探究"
      ],
      [
        "task",
        "n. 任务；工作"
      ],
      [
        "forum",
        "n. 论坛；讨论会"
      ],
      [
        "thought",
        "n. 想法；思想；思考"
      ],
      [
        "contest",
        "n. 比赛；竞赛；竞争"
      ],
      [
        "argue",
        "v. 论证；争论"
      ],
      [
        "completely",
        "adv. 完全地"
      ],
      [
        "attention",
        "n. 注意力；注意"
      ],
      [
        "understanding",
        "n. 理解；谅解；adj. 善解人意的"
      ],
      [
        "respectfully",
        "adv. 恭敬地"
      ],
      [
        "disagree",
        "v. 不同意；不一致"
      ],
      [
        "allow",
        "v. 允许；认可"
      ],
      [
        "control",
        "n. 控制（或操纵）能力；v. 限制；控制"
      ],
      [
        "environment",
        "n. 环境"
      ],
      [
        "prefer",
        "v. 较喜欢"
      ],
      [
        "besides",
        "adv. 此外；prep. 除……之外还"
      ],
      [
        "direct",
        "v. 把……对准（某目标）；指示；adj. 直接的；径直的"
      ],
      [
        "motivate",
        "v. 激励"
      ],
      [
        "debate",
        "n. & v. 辩论"
      ],
      [
        "reason",
        "n. 原因；解释；道理"
      ],
      [
        "suit",
        "v. 适合"
      ],
      [
        "leave",
        "v. 离开"
      ],
      [
        "corn",
        "n. 玉米；谷物；谷粒"
      ],
      [
        "bean",
        "n. 豆；豆荚；豆科植物"
      ],
      [
        "cucumber",
        "n. 黄瓜"
      ],
      [
        "onion",
        "n. 洋葱；葱头"
      ],
      [
        "chop",
        "v. 切碎；砍"
      ],
      [
        "knife",
        "n. (pl. knives) 刀"
      ],
      [
        "soon",
        "adv. 早；立刻；不久"
      ],
      [
        "porridge",
        "n. 粥；面糊；麦片粥"
      ],
      [
        "role",
        "n. 作用；职能；角色"
      ],
      [
        "mental",
        "adj. 精神的；思想的"
      ],
      [
        "growth",
        "n. 成长；增加"
      ],
      [
        "overall",
        "adj. 全面的；总体的"
      ],
      [
        "well-being",
        "n. 健康；康乐"
      ],
      [
        "value",
        "n. 价值；价格；重要性"
      ],
      [
        "sense",
        "n. 感觉；感官；意义"
      ],
      [
        "responsibility",
        "n. 责任"
      ],
      [
        "beneficial",
        "adj. 有利的"
      ],
      [
        "muscle",
        "n. 肌肉；体力"
      ],
      [
        "cooperate",
        "v. 合作"
      ],
      [
        "result",
        "n. 后果；结果；成果；v. （因……）发生"
      ],
      [
        "character",
        "n. 性格；字；角色"
      ],
      [
        "communication",
        "n. 表达；交流"
      ],
      [
        "teenager",
        "n. 青少年"
      ],
      [
        "whether",
        "conj. 不论；是否"
      ],
      [
        "household",
        "n. 家庭"
      ],
      [
        "fitness",
        "n. 健康；健壮"
      ],
      [
        "sickle",
        "n. 镰刀"
      ],
      [
        "bend",
        "v. （使四肢等）弯曲"
      ],
      [
        "stem",
        "n. 茎；柄"
      ],
      [
        "centimetre",
        "n. 厘米"
      ],
      [
        "above",
        "prep. 在……上面；超过"
      ],
      [
        "patient",
        "adj. 有耐心的；能容忍的；n. 病人，患者"
      ],
      [
        "basic",
        "adj. 基本的；基础的"
      ],
      [
        "shower",
        "n. 淋浴"
      ],
      [
        "taste",
        "v. 尝；尝出；n. 味道；爱好"
      ],
      [
        "combine",
        "v. （使）结合"
      ],
      [
        "training",
        "n. 锻炼；培训"
      ],
      [
        "pride",
        "n. 自豪；骄傲"
      ],
      [
        "postman",
        "n. (pl. postmen) 邮递员；邮差"
      ],
      [
        "county",
        "n. 县"
      ],
      [
        "messenger",
        "n. 送信人"
      ],
      [
        "mail",
        "n. 邮件；邮政"
      ],
      [
        "total",
        "n. 总数；总计；adj. 总计的；全部的"
      ],
      [
        "valley",
        "n. 山谷；流域"
      ],
      [
        "Celsius",
        "adj. 摄氏的"
      ],
      [
        "deliver",
        "v. 投递；传送；发表"
      ],
      [
        "package",
        "n. 包；袋；v. 将……包装好"
      ],
      [
        "serve",
        "v. 可用作；提供；服务"
      ],
      [
        "expect",
        "v. 期待；预料；盼望"
      ],
      [
        "service",
        "n. 服务；兵役"
      ],
      [
        "touch",
        "n. 触；碰；v. 触碰；接触"
      ],
      [
        "outside",
        "adj. 外部的；adv. 在外面；向外面"
      ],
      [
        "natural",
        "adj. 自然的"
      ],
      [
        "imagine",
        "v. 想象；设想"
      ],
      [
        "stunning",
        "adj. 令人震惊的"
      ],
      [
        "explorer",
        "n. 探险者"
      ],
      [
        "plateau",
        "n. 高原"
      ],
      [
        "beauty",
        "n. 美丽；美好的东西；美人"
      ],
      [
        "ecological",
        "adj. 生态的"
      ],
      [
        "importance",
        "n. 重要性"
      ],
      [
        "enter",
        "v. 进入；进来；参加"
      ],
      [
        "heritage",
        "n. 遗产"
      ],
      [
        "major",
        "adj. 主要的；大的"
      ],
      [
        "headwaters",
        "n. 上游；河源"
      ],
      [
        "breathtaking",
        "adj. 令人赞叹的；激动人心的；惊人的"
      ],
      [
        "wetland",
        "n. 湿地；沼泽地"
      ],
      [
        "heaven",
        "n. 天堂；极乐之地"
      ],
      [
        "wolf",
        "n. (pl. wolves) 狼"
      ],
      [
        "eagle",
        "n. 雕"
      ],
      [
        "antelope",
        "n. 羚；羚类动物"
      ],
      [
        "creature",
        "n. 生物；动物"
      ],
      [
        "locate",
        "v. 找出……的准确位置；把……安置在"
      ],
      [
        "check",
        "v. & n. 检查"
      ],
      [
        "minus",
        "prep. 减；减去；零下"
      ],
      [
        "number",
        "n. 数字；数量"
      ],
      [
        "civilization",
        "n. 文明"
      ],
      [
        "throughout",
        "prep. & adv. 自始至终；各处；遍及"
      ],
      [
        "adventure",
        "n. 冒险"
      ],
      [
        "playful",
        "adj. 爱嬉戏的；有趣的"
      ],
      [
        "float",
        "v. 漂流；浮动"
      ],
      [
        "search",
        "v. 搜寻；搜索"
      ],
      [
        "hidden",
        "adj. 隐藏的；秘密的"
      ],
      [
        "treasure",
        "n. 宝藏；金银财宝"
      ],
      [
        "jungle",
        "n. （热带）丛林，密林"
      ],
      [
        "island",
        "n. 岛"
      ],
      [
        "market",
        "n. 集市；市场"
      ],
      [
        "professional",
        "adj. 专业的；职业的"
      ],
      [
        "hotel",
        "n. 旅馆；饭店"
      ],
      [
        "expert",
        "adj. 经验（或知识）丰富的；n. 专家；能手"
      ],
      [
        "guide",
        "n. 导游；指南；v. 带领；引导"
      ],
      [
        "transportation",
        "n. 公共交通运输系统；运输业"
      ],
      [
        "create",
        "v. 创建；创造；创作"
      ],
      [
        "valuable",
        "adj. 宝贵的；很有用的"
      ],
      [
        "purpose",
        "n. 目的；用途"
      ],
      [
        "community",
        "n. 社区；社会"
      ],
      [
        "collect",
        "v. 收集；采集；收藏"
      ],
      [
        "rubbish",
        "n. 垃圾；废弃物"
      ],
      [
        "side",
        "n. 一侧，一边；旁边"
      ],
      [
        "shelter",
        "n. 庇护所；遮蔽"
      ],
      [
        "elderly",
        "adj. 年纪较大的"
      ],
      [
        "nursing",
        "n. 护理；看护"
      ],
      [
        "apply",
        "v. 申请；应用"
      ],
      [
        "voluntary",
        "adj. 自愿性的；志愿的"
      ],
      [
        "sincerely",
        "adv. 真诚地"
      ],
      [
        "program",
        "n. 活动安排；课程"
      ],
      [
        "preparation",
        "n. 准备；预备"
      ],
      [
        "grammar",
        "n. 语法"
      ],
      [
        "vocabulary",
        "n. 词汇"
      ],
      [
        "pronunciation",
        "n. 发音"
      ],
      [
        "greet",
        "v. 迎接；欢迎"
      ],
      [
        "donor",
        "n. 捐赠者；捐赠机构"
      ],
      [
        "responsible",
        "adj. 负责的；有责任的；可靠的"
      ],
      [
        "information",
        "n. 信息；通知"
      ],
      [
        "favourable",
        "adj. 有利的"
      ],
      [
        "interpersonal",
        "adj. 人际的"
      ],
      [
        "scan",
        "v. 扫描；察看；浏览"
      ],
      [
        "characteristic",
        "n. 特点"
      ],
      [
        "garbage",
        "n. 垃圾；废物"
      ],
      [
        "conversation",
        "n. 谈话"
      ],
      [
        "comfortable",
        "adj. 舒适的"
      ],
      [
        "notice",
        "v. 看（或听）到；注意到；n. 注意；通知"
      ],
      [
        "host",
        "n. 主持人；主人；东道主；v. 主办，主持"
      ],
      [
        "radio",
        "n. 无线电广播节目；收音机"
      ],
      [
        "briefly",
        "adv. 简短地；短暂地"
      ],
      [
        "exam",
        "n. 考试；检查"
      ],
      [
        "senior",
        "n. 较……年长的人；adj. 年纪大的"
      ],
      [
        "communicate",
        "v. 交流；沟通"
      ],
      [
        "support",
        "v. & n. 帮助；支持"
      ],
      [
        "wisdom",
        "n. 知识；智慧"
      ],
      [
        "shark",
        "n. 鲨鱼"
      ],
      [
        "plastic",
        "n. 塑料；adj. 塑料的；可塑的"
      ],
      [
        "bottle",
        "n. 瓶子；一瓶（的量）"
      ],
      [
        "bin",
        "n. 垃圾箱；大储藏箱"
      ],
      [
        "recycle",
        "v. 回收利用；再利用"
      ],
      [
        "behaviour",
        "n. 行为；举止"
      ],
      [
        "harmful",
        "adj. 有害的"
      ],
      [
        "whale",
        "n. 鲸"
      ],
      [
        "gun",
        "n. 枪；炮"
      ],
      [
        "kilo",
        "n. 千克；公斤"
      ],
      [
        "stomach",
        "n. 胃；腹部"
      ],
      [
        "situation",
        "n. 状况；形势"
      ],
      [
        "worse",
        "adj. 更糟的；更坏的（bad 的比较级）"
      ],
      [
        "global",
        "adj. 全球的；全世界的"
      ],
      [
        "produce",
        "v. 生产；制造"
      ],
      [
        "ton",
        "n. 吨；大量；许多"
      ],
      [
        "goods",
        "n. 商品；货品"
      ],
      [
        "product",
        "n. 产品；结果"
      ],
      [
        "waste",
        "n. 垃圾；浪费；v. 浪费"
      ],
      [
        "affect",
        "v. 影响；使感染"
      ],
      [
        "kill",
        "v. 导致死亡；杀死；破坏"
      ],
      [
        "pollute",
        "v. 污染；弄脏"
      ],
      [
        "suffer",
        "v. 变差；遭受；受苦"
      ],
      [
        "cheap",
        "adj. 便宜的"
      ],
      [
        "option",
        "n. 选项；选择权"
      ],
      [
        "reusable",
        "adj. 可再次使用的"
      ],
      [
        "properly",
        "adv. 恰当地；正确地"
      ],
      [
        "solution",
        "n. 解决办法；溶液"
      ],
      [
        "impact",
        "n. 巨大影响；v. 有作用；冲击"
      ],
      [
        "reduce",
        "v. 减少；降低"
      ],
      [
        "miracle",
        "n. 奇迹"
      ],
      [
        "hardly",
        "adv. 几乎不"
      ],
      [
        "government",
        "n. 政府"
      ],
      [
        "dead",
        "adj. 死气沉沉的；无生命的"
      ],
      [
        "land",
        "n. 土地；陆地；v. 着陆"
      ],
      [
        "forester",
        "n. 林务员；护林人"
      ],
      [
        "beginning",
        "n. 开端；开头"
      ],
      [
        "condition",
        "n. 条件；状况"
      ],
      [
        "harsh",
        "adj. 恶劣的；严酷的"
      ],
      [
        "generation",
        "n. 一代；一辈"
      ],
      [
        "technology",
        "n. 技术；工艺"
      ],
      [
        "survive",
        "v. 存活；幸存；艰难度过"
      ],
      [
        "century",
        "n. 世纪；百年"
      ],
      [
        "spirit",
        "n. 精神；心灵"
      ],
      [
        "inspire",
        "v. 鼓舞"
      ],
      [
        "complete",
        "v. 完成；结束；adj. 完全的"
      ],
      [
        "environmental",
        "adj. 自然环境的；生态环境的"
      ],
      [
        "scenery",
        "n. 风景；景色"
      ],
      [
        "gas",
        "n. 天然气；气体"
      ],
      [
        "oil",
        "n. 石油；原油；油"
      ],
      [
        "coal",
        "n. 煤"
      ],
      [
        "planet",
        "n. 地球；行星"
      ],
      [
        "increase",
        "n. & v. 增加；增长"
      ],
      [
        "effect",
        "n. 影响；效果；结果；v. 引起；使发生"
      ],
      [
        "serious",
        "adj. 严重的；严肃的"
      ],
      [
        "pole",
        "n. （行星的）极；极端"
      ],
      [
        "melt",
        "v. 融化；（使）熔化"
      ],
      [
        "cause",
        "v. 造成；引起；导致；n. 原因；理由；事业"
      ],
      [
        "flood",
        "n. 洪水；大量"
      ],
      [
        "storm",
        "n. 暴风雨"
      ],
      [
        "thankfully",
        "adv. 幸亏；感激地"
      ],
      [
        "action",
        "n. 行动；行为"
      ],
      [
        "device",
        "n. 设备；仪器；方法"
      ],
      [
        "address",
        "v. 设法解决；演讲；n. 地址；演讲"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8b-all",
    "name": "八年级下册（全册汇总）",
    "grade": "初中",
    "unit": "八年级下册 · 8个单元",
    "pairs": [
      [
        "duty",
        "n. 执勤；责任；义务"
      ],
      [
        "reach",
        "v. 达到；到达；实现"
      ],
      [
        "hole",
        "n. 坑；洞；孔"
      ],
      [
        "seedling",
        "n. 树苗；秧苗，幼苗"
      ],
      [
        "root",
        "n. 根；根源"
      ],
      [
        "press",
        "v. 压，按；催促；n. 报刊；出版社；印刷"
      ],
      [
        "excellent",
        "adj. 太好了；杰出的"
      ],
      [
        "prevent",
        "v. 防止；阻止"
      ],
      [
        "dust",
        "n. 沙土；尘土；灰尘"
      ],
      [
        "spread",
        "v. 扩散；传播；展开"
      ],
      [
        "solar",
        "adj. 太阳的；日光的"
      ],
      [
        "awaken",
        "v. （使）醒来；唤起"
      ],
      [
        "thunder",
        "n. 雷；雷声"
      ],
      [
        "nature",
        "n. 大自然；本性"
      ],
      [
        "blossom",
        "v. 开花；n. 花朵，花簇"
      ],
      [
        "announce",
        "v. 宣布，宣告"
      ],
      [
        "band",
        "n. 乐队"
      ],
      [
        "classic",
        "adj. 传统的；典型的"
      ],
      [
        "budding",
        "adj. 开始发展的"
      ],
      [
        "neither",
        "adv. 也不；det. & pron. 两者都不"
      ],
      [
        "nor",
        "adv. & conj. 也不"
      ],
      [
        "shine",
        "v. 照耀；发光"
      ],
      [
        "remain",
        "v. 仍然是；保持不变"
      ],
      [
        "pleasant",
        "adj. 宜人的；愉快的"
      ],
      [
        "sunshine",
        "n. 阳光；欢乐"
      ],
      [
        "millimetre",
        "n. 毫米"
      ],
      [
        "hundred",
        "num. 一百"
      ],
      [
        "scenic",
        "adj. 风景优美的"
      ],
      [
        "spot",
        "n. 地点；场所"
      ],
      [
        "tourist",
        "n. 游客；观光者"
      ],
      [
        "abroad",
        "adv. 在国外；到国外"
      ],
      [
        "rock",
        "n. 岩石；礁石；v. 摇动；使摇晃"
      ],
      [
        "warmth",
        "n. 热情；温暖；暖和"
      ],
      [
        "low",
        "adj. 低的；矮的"
      ],
      [
        "soccer",
        "n. 足球运动"
      ],
      [
        "jacket",
        "n. 夹克衫；短上衣"
      ],
      [
        "jeans",
        "n. 牛仔裤"
      ],
      [
        "cycling",
        "n. 骑自行车运动"
      ],
      [
        "hike",
        "v. & n. 远足；徒步旅行"
      ],
      [
        "groundhog",
        "n. 土拨鼠"
      ],
      [
        "sugar",
        "n. 糖；食糖"
      ],
      [
        "bush",
        "n. 灌木；丛林，荒野"
      ],
      [
        "maple",
        "n. 槭树；枫树"
      ],
      [
        "syrup",
        "n. 糖浆；糖水"
      ],
      [
        "biology",
        "n. 生物学；生理"
      ],
      [
        "yard",
        "n. 院子；园圃；场地"
      ],
      [
        "purple",
        "adj. 紫色的；n. 紫色"
      ],
      [
        "stake",
        "n. 桩；篱笆桩"
      ],
      [
        "several",
        "pron. 几个；数个"
      ],
      [
        "might",
        "modal v. 可能；也许"
      ],
      [
        "honour",
        "v. 尊敬，尊重（某人）；n. 荣幸；荣誉；尊敬"
      ],
      [
        "relationship",
        "n. 关系；联系"
      ],
      [
        "upon",
        "prep. 与 on 同义"
      ],
      [
        "decorate",
        "v. 装饰；布置"
      ],
      [
        "ceiling",
        "n. 天花板；上限"
      ],
      [
        "tape",
        "n. 胶带；磁带；带子"
      ],
      [
        "ladder",
        "n. 梯子；阶梯；途径"
      ],
      [
        "lie",
        "v. 躺；存在；说谎"
      ],
      [
        "sore",
        "adj. 疼痛的；酸痛的"
      ],
      [
        "voice",
        "n. 声音；嗓音"
      ],
      [
        "sir",
        "n. 老师；先生，阁下"
      ],
      [
        "opposite",
        "n. 对立面；反面；adj. 相反的；对面的"
      ],
      [
        "ambulance",
        "n. 救护车"
      ],
      [
        "necessary",
        "adj. 必要的；必需的"
      ],
      [
        "broken",
        "adj. 伤残的；破坏了的"
      ],
      [
        "X-ray",
        "n. X 光照片；X 射线"
      ],
      [
        "case",
        "n. 情况；实例；案件"
      ],
      [
        "safety",
        "n. 安全；安全处所"
      ],
      [
        "emergency",
        "n. 紧急情况"
      ],
      [
        "firefighter",
        "n. 消防队员"
      ],
      [
        "exit",
        "n. 出口；通道"
      ],
      [
        "drill",
        "n. & v. 训练"
      ],
      [
        "alarm",
        "n. 警报器；警报；v. 使惊恐；使担心"
      ],
      [
        "ring",
        "v. 发出铃声；给……打电话；n. 铃声；戒指；环状物"
      ],
      [
        "wet",
        "adj. 湿的；下雨的"
      ],
      [
        "towel",
        "n. 毛巾；手巾；纸巾"
      ],
      [
        "extinguisher",
        "n. 灭火器"
      ],
      [
        "aid",
        "n. & v. 帮助；援助"
      ],
      [
        "CPR",
        "abbr. (=cardiopulmonary resuscitation) 心肺复苏"
      ],
      [
        "crowd",
        "n. 人群；群众；v. 挤满；涌入"
      ],
      [
        "avoid",
        "v. 避免；防止；避开"
      ],
      [
        "drown",
        "v. 淹死；溺死；淹没"
      ],
      [
        "baseball",
        "n. 棒球运动；棒球"
      ],
      [
        "wham",
        "exclam. 砰，嘭"
      ],
      [
        "blood",
        "n. 血，血液"
      ],
      [
        "bleed",
        "v. 流血；给（某人）放血"
      ],
      [
        "ugly",
        "adj. 难看的"
      ],
      [
        "pain",
        "n. （身体上的）疼痛"
      ],
      [
        "helmet",
        "n. 头盔"
      ],
      [
        "sharp",
        "adj. 锋利的；急剧的"
      ],
      [
        "pretty",
        "adv. 相当；颇；非常；adj. 漂亮的；美观的"
      ],
      [
        "scary",
        "adj. 吓人的；恐怖的"
      ],
      [
        "shout",
        "v. 呼喊；喊叫；大声说"
      ],
      [
        "truck",
        "n. 卡车；手推车"
      ],
      [
        "hug",
        "n. & v. 拥抱"
      ],
      [
        "kiss",
        "n. & v. 吻"
      ],
      [
        "careless",
        "adj. 粗心的"
      ],
      [
        "accident",
        "n. 事故；意外"
      ],
      [
        "reporter",
        "n. 记者"
      ],
      [
        "roll",
        "v. 滚动，转动；翻转"
      ],
      [
        "chemistry",
        "n. 化学"
      ],
      [
        "fault",
        "n. 责任；错误；缺点"
      ],
      [
        "icy",
        "adj. 结满冰的；冰冷的"
      ],
      [
        "shock",
        "n. 震惊；休克；剧烈震动；v. 使震惊；使气愤"
      ],
      [
        "shoulder",
        "n. 肩，肩膀"
      ],
      [
        "wound",
        "n. 伤口，创伤；v. 使受伤"
      ],
      [
        "recover",
        "v. 康复；痊愈"
      ],
      [
        "return",
        "v. 返回；退还；n. 返回；回报"
      ],
      [
        "bathroom",
        "n. 浴室；卫生间"
      ],
      [
        "certain",
        "adj. 某事，某人；肯定的；pron. 某些"
      ],
      [
        "boiling",
        "adj. 炽热的；很热的"
      ],
      [
        "smoke",
        "n. 烟；吸烟；v. 吸（烟）；冒烟"
      ],
      [
        "oven",
        "n. 烤箱；烤炉"
      ],
      [
        "electric",
        "adj. 电的；用电的"
      ],
      [
        "company",
        "n. 公司；陪伴"
      ],
      [
        "danger",
        "n. 危险；风险"
      ],
      [
        "media",
        "n. 大众传播媒介"
      ],
      [
        "send",
        "v. 发送；邮寄；派遣"
      ],
      [
        "click",
        "v. & n. 点击"
      ],
      [
        "virus",
        "n. 病毒；病毒性疾病"
      ],
      [
        "era",
        "n. 时代；年代；纪元"
      ],
      [
        "publish",
        "v. 发表；出版；公布"
      ],
      [
        "view",
        "n. （个人的）看法，意见；v. 把……视为"
      ],
      [
        "bully",
        "v. 恐吓；伤害；胁迫"
      ],
      [
        "message",
        "n. 信息，消息"
      ],
      [
        "private",
        "adj. 私人的；个人的"
      ],
      [
        "block",
        "v. 拉黑，屏蔽；阻碍；n. 街区；大楼；障碍物"
      ],
      [
        "trust",
        "n. & v. 信任；信赖；相信"
      ],
      [
        "adult",
        "n. 成年人；成年动物"
      ],
      [
        "especially",
        "adv. 尤其；特别"
      ],
      [
        "benefit",
        "n. 好处；利益；v. 有用，对……有益"
      ],
      [
        "stress",
        "n. 压力；重要性；v. 强调；使紧张"
      ],
      [
        "coordination",
        "n. 协调；配合"
      ],
      [
        "athlete",
        "n. 运动员"
      ],
      [
        "joy",
        "n. 快乐；乐趣；愉快"
      ],
      [
        "historical",
        "adj. 历史（学）的"
      ],
      [
        "fast-paced",
        "adj. 步调快的；节奏快的"
      ],
      [
        "memory",
        "n. 记忆力；记忆"
      ],
      [
        "since",
        "conj. & prep. 自……以来"
      ],
      [
        "gold",
        "adj. 金的，金制的；金色的；n. 金；黄金；金色"
      ],
      [
        "medal",
        "n. 奖章；勋章；纪念章"
      ],
      [
        "victory",
        "n. 胜利；成功"
      ],
      [
        "achievement",
        "n. 成就；完成"
      ],
      [
        "already",
        "adv. 已经；早已"
      ],
      [
        "nowadays",
        "adv. 现今；目前"
      ],
      [
        "refer",
        "v. 指；提到；涉及"
      ],
      [
        "hockey",
        "n. 冰球；曲棍球"
      ],
      [
        "diving",
        "n. 跳水运动；潜水"
      ],
      [
        "coach",
        "n. 教练"
      ],
      [
        "courage",
        "n. 勇气；勇敢"
      ],
      [
        "influence",
        "v. & n. 影响"
      ],
      [
        "shed",
        "v. 流，洒；落；去除"
      ],
      [
        "tear",
        "n. 眼泪；泪珠；泪水"
      ],
      [
        "glory",
        "n. 光荣；辉煌；荣誉"
      ],
      [
        "nation",
        "n. 国家；民族"
      ],
      [
        "determination",
        "n. 决心"
      ],
      [
        "teamwork",
        "n. 团队合作"
      ],
      [
        "tough",
        "adj. 困难的；坚韧的"
      ],
      [
        "shot",
        "n. 击球；射击；发射"
      ],
      [
        "blame",
        "v. 责备；归咎于；n. 责备；指责"
      ],
      [
        "encouragement",
        "n. 鼓励"
      ],
      [
        "positive",
        "adj. 积极的；正面的"
      ],
      [
        "atmosphere",
        "n. 气氛；大气"
      ],
      [
        "court",
        "n. 球场；法院；宫廷"
      ],
      [
        "rope",
        "n. 绳；绳索"
      ],
      [
        "sit-up",
        "n. 仰卧起坐"
      ],
      [
        "push-up",
        "n. 俯卧撑"
      ],
      [
        "compete",
        "v. 竞争；参加比赛"
      ],
      [
        "balance",
        "v. 使平衡；相抵；n. 平衡；余额"
      ],
      [
        "chopstick",
        "n. 筷子"
      ],
      [
        "modern",
        "adj. 现代的；先进的"
      ],
      [
        "meeting",
        "n. 会议；集会"
      ],
      [
        "international",
        "adj. 国际的"
      ],
      [
        "found",
        "v. 创建；创办；建立"
      ],
      [
        "background",
        "n. 底色；背景"
      ],
      [
        "mobile",
        "adj. 移动式的"
      ],
      [
        "entrance",
        "n. 入口；进入"
      ],
      [
        "likely",
        "adj. 很可能的；似乎合适的；adv. 很可能"
      ],
      [
        "record",
        "v. 录制；记录；记载；n. 记录；唱片"
      ],
      [
        "copyright",
        "n. 版权；著作权"
      ],
      [
        "law",
        "n. 法律；法规；法学"
      ],
      [
        "download",
        "v. 下载"
      ],
      [
        "public",
        "adj. 公共的；公众的"
      ],
      [
        "silence",
        "n. 沉默；寂静"
      ],
      [
        "golden",
        "adj. 珍贵的；金的"
      ],
      [
        "footprint",
        "n. 脚印；足迹"
      ],
      [
        "promote",
        "v. 促进；提升；促销"
      ],
      [
        "rule",
        "n. 规则；规章；统治"
      ],
      [
        "common",
        "adj. 共同的；普通的"
      ],
      [
        "citizen",
        "n. 公民；市民"
      ],
      [
        "regulate",
        "v. 约束；调节；控制"
      ],
      [
        "pedestrian",
        "n. 行人；步行者"
      ],
      [
        "cyclist",
        "n. 骑自行车的人"
      ],
      [
        "therefore",
        "adv. 因此；所以"
      ],
      [
        "signal",
        "n. 标志；指示灯；信号"
      ],
      [
        "lane",
        "n. 车道；小路"
      ],
      [
        "passenger",
        "n. 乘客；旅客"
      ],
      [
        "seat",
        "n. 座位；席位"
      ],
      [
        "belt",
        "n. 带；腰带"
      ],
      [
        "zebra",
        "n. 斑马"
      ],
      [
        "crossing",
        "n. 人行横道"
      ],
      [
        "cross",
        "v. 横过；越过"
      ],
      [
        "according to",
        "prep. 根据"
      ],
      [
        "suitable",
        "adj. 合适的；适当的"
      ],
      [
        "spoken",
        "adj. 口头的；口语的"
      ],
      [
        "somewhere",
        "adv. 在某处"
      ],
      [
        "yell",
        "v. 大叫；叫喊；n. 喊声；喊叫"
      ],
      [
        "hallway",
        "n. 走廊；过道"
      ],
      [
        "test",
        "n. & v. 测试；检验"
      ],
      [
        "recognise",
        "v. 接受；认识；认出"
      ],
      [
        "disrespectful",
        "adj. 无礼的；不尊敬的"
      ],
      [
        "western",
        "adj. 西方的；西部的"
      ],
      [
        "distance",
        "n. 距离；间隔；远方"
      ],
      [
        "rude",
        "adj. 无礼的；粗鲁的"
      ],
      [
        "depend",
        "v. 取决于；依靠"
      ],
      [
        "shake",
        "v. 摇；摇动"
      ],
      [
        "hide",
        "v. 隐藏；躲藏"
      ],
      [
        "hood",
        "n. 兜帽；折叠式车篷"
      ],
      [
        "boundary",
        "n. 界限；分界线"
      ],
      [
        "warn",
        "v. 警告；提醒"
      ],
      [
        "nod",
        "v. 点头；打盹"
      ],
      [
        "society",
        "n. 社会；社团"
      ],
      [
        "ever",
        "adv. 从来；曾经；始终"
      ],
      [
        "false",
        "adj. 假的；错误的"
      ],
      [
        "negative",
        "adj. 有害的；消极的"
      ],
      [
        "litter",
        "v. 乱扔；使乱七八糟；n. 垃圾；乱放的杂物"
      ],
      [
        "mess",
        "n. 肮脏；杂乱；混乱"
      ],
      [
        "strange",
        "adj. 奇怪的；陌生的"
      ],
      [
        "within",
        "prep. 在……之内"
      ],
      [
        "airport",
        "n. 机场；航空站"
      ],
      [
        "board",
        "v. 上船（或火车、飞机等）；n. 板；木板"
      ],
      [
        "either",
        "adv. 也（用于否定词组后）；det. & pron. （两者中的）任何一个"
      ],
      [
        "punish",
        "v. 处罚；惩罚"
      ],
      [
        "pack",
        "v. 备有；收拾（行李）；装（箱）；n. 大背包；一捆；一包"
      ],
      [
        "invention",
        "n. 发明；创造"
      ],
      [
        "greatly",
        "adv. 大大地；非常；很"
      ],
      [
        "telephone",
        "n. 电话；电话机"
      ],
      [
        "easily",
        "adv. 容易地；不费力地"
      ],
      [
        "bulb",
        "n. 电灯泡"
      ],
      [
        "machine",
        "n. 机器；机械装置"
      ],
      [
        "powered",
        "adj. 由……驱动的"
      ],
      [
        "knowledge",
        "n. 知识；信息"
      ],
      [
        "entertainment",
        "n. 娱乐"
      ],
      [
        "absolutely",
        "adv. 当然；完全地"
      ],
      [
        "invent",
        "v. 发明；创造；虚构"
      ],
      [
        "period",
        "n. 时期；阶段"
      ],
      [
        "fascinating",
        "adj. 极有吸引力的"
      ],
      [
        "creativity",
        "n. 创造力；创造性"
      ],
      [
        "wheel",
        "n. 轮子；车轮；方向盘"
      ],
      [
        "wagon",
        "n. 四轮载重马车（或牛车）；小推车"
      ],
      [
        "power",
        "n. 动力；能力；权力；电力；v. 驱动；推动"
      ],
      [
        "compass",
        "n. 指南针；罗盘"
      ],
      [
        "canal",
        "n. 运河；灌溉渠"
      ],
      [
        "waterway",
        "n. 水路；航道"
      ],
      [
        "speed",
        "n. 速度；速率；v. 加速；促进"
      ],
      [
        "eco-friendly",
        "adj. 环保的"
      ],
      [
        "spaceship",
        "n. （航天）飞船"
      ],
      [
        "widely",
        "adv. 广泛地；普遍地"
      ],
      [
        "tool",
        "n. 工具；方法"
      ],
      [
        "spell",
        "v. 拼写；拼成"
      ],
      [
        "print",
        "v. 印刷；打印；发表"
      ],
      [
        "dictionary",
        "n. 词典；字典"
      ],
      [
        "simply",
        "adv. 简单地；仅仅"
      ],
      [
        "AI",
        "abbr. (=artificial intelligence) 人工智能"
      ],
      [
        "definition",
        "n. 释义；解释"
      ],
      [
        "application",
        "n. (=app) 应用程序；应用；申请；请求"
      ],
      [
        "pour",
        "v. 倒；下大雨"
      ],
      [
        "pasteurize",
        "v. 用巴氏杀菌法消毒"
      ],
      [
        "process",
        "n. 过程；流程；v. 处理；加工"
      ],
      [
        "heat",
        "v. 加热；（使）变暖；n. 热；温度"
      ],
      [
        "raw",
        "adj. 未经加工的；生的"
      ],
      [
        "bacteria",
        "n. 细菌"
      ],
      [
        "germ",
        "n. 病菌；细菌；微生物"
      ],
      [
        "dairy",
        "n. 牛奶场；乳品店；乳制品；adj. 牛奶的；乳品业的"
      ],
      [
        "scientist",
        "n. 科学家"
      ],
      [
        "microbiologist",
        "n. 微生物学家"
      ],
      [
        "toast",
        "n. 干杯；敬酒；烤面包片；v. 为……干杯；烤"
      ],
      [
        "freeze",
        "v. （使）冻结；结冰"
      ],
      [
        "refrigerator",
        "n. (=fridge) 冰箱"
      ],
      [
        "energy",
        "n. 能量；能源"
      ],
      [
        "emperor",
        "n. 皇帝"
      ],
      [
        "literature",
        "n. 文学；文学作品"
      ],
      [
        "fable",
        "n. 寓言；寓言故事；谎言"
      ],
      [
        "fairy tale",
        "n. 童话故事"
      ],
      [
        "meaningful",
        "adj. 意味深长的"
      ],
      [
        "moral",
        "n. 寓意；品行"
      ],
      [
        "fiction",
        "n. 小说；虚构的事"
      ],
      [
        "novel",
        "n. （长篇）小说；adj. 新颖的；与众不同的"
      ],
      [
        "quarter",
        "n. 四分之一；一刻钟"
      ],
      [
        "underwater",
        "adj. 水下的"
      ],
      [
        "discovery",
        "n. 发现；发觉"
      ],
      [
        "familiar",
        "adj. 熟悉的"
      ],
      [
        "inspiration",
        "n. 灵感"
      ],
      [
        "honest",
        "adj. 诚实的；老实的"
      ],
      [
        "woodcutter",
        "n. 樵夫"
      ],
      [
        "axe",
        "n. 斧"
      ],
      [
        "appear",
        "v. 出现；似乎；抵达"
      ],
      [
        "suddenly",
        "adv. 突然；忽然"
      ],
      [
        "silver",
        "n. 银；银币；银白色；adj. 银色的；银白色的"
      ],
      [
        "honesty",
        "n. 诚实；老实"
      ],
      [
        "policy",
        "n. 为人之道；政策"
      ],
      [
        "empty",
        "adj. 空的；无意义的"
      ],
      [
        "wonderland",
        "n. 仙境；奇境"
      ],
      [
        "mad",
        "adj. 很生气；疯的"
      ],
      [
        "frightened",
        "adj. 害怕的；受惊的"
      ],
      [
        "dare",
        "v. 敢于"
      ],
      [
        "frozen",
        "adj. 冰封的；封冻的"
      ],
      [
        "musician",
        "n. 乐师；音乐家"
      ],
      [
        "tranquil",
        "adj. 安静的"
      ],
      [
        "hoar frost",
        "n. 霜；冰霜"
      ],
      [
        "bow",
        "v. 低（头）；鞠躬"
      ],
      [
        "homesickness",
        "n. 思乡"
      ],
      [
        "tune",
        "n. 曲调；曲子；v. 调音；调整"
      ],
      [
        "weigh",
        "v. 认真考虑；权衡；称重量"
      ],
      [
        "poetry",
        "n. 诗歌；诗"
      ],
      [
        "dollar",
        "n. 元（美国、加拿大、澳大利亚等国的货币单位）"
      ],
      [
        "office",
        "n. 办公室；办公楼"
      ],
      [
        "lawyer",
        "n. 律师"
      ],
      [
        "cash",
        "n. 现金；金钱"
      ],
      [
        "packet",
        "n. 小袋；小包；小盒"
      ],
      [
        "forever",
        "adv. 永远"
      ],
      [
        "smooth",
        "adj. 光滑的；平整的"
      ],
      [
        "refuse",
        "v. 拒绝；回绝"
      ],
      [
        "attack",
        "v. & n. 攻击"
      ],
      [
        "brave",
        "adj. 勇敢的；无畏的"
      ],
      [
        "mention",
        "v. 提到；写到；说到"
      ],
      [
        "palace",
        "n. 王宫；宫殿；总统府"
      ],
      [
        "himself",
        "pron. 他自己"
      ],
      [
        "bedroom",
        "n. 卧室"
      ],
      [
        "collection",
        "n. 收藏品；作品集"
      ],
      [
        "stamp",
        "n. 邮票；印；印记"
      ],
      [
        "shell",
        "n. 贝壳；壳；壳体"
      ],
      [
        "currency",
        "n. 货币"
      ],
      [
        "spade",
        "n. 锹；铲"
      ],
      [
        "BCE",
        "abbr. (=before the Common Era) 公元前"
      ],
      [
        "coin",
        "n. 金属货币；硬币"
      ],
      [
        "dynasty",
        "n. 朝代"
      ],
      [
        "trading",
        "n. 交易；贸易"
      ],
      [
        "digital",
        "adj. 数字式的；数码的"
      ],
      [
        "patent",
        "n. 专利；专利证书；adj. 有专利的"
      ],
      [
        "transfer",
        "n. 转让；转移"
      ],
      [
        "female",
        "adj. 女性的；雌的"
      ],
      [
        "paratrooper",
        "n. 空降兵"
      ],
      [
        "husband",
        "n. 丈夫"
      ],
      [
        "medical",
        "adj. 医学的；医疗的"
      ],
      [
        "prescription",
        "n. 处方；药方"
      ],
      [
        "military",
        "adj. 军事的；军队的"
      ],
      [
        "uniform",
        "n. 制服；统一服装；adj. 一致的"
      ],
      [
        "savings",
        "n. 存款"
      ],
      [
        "exchange",
        "n. & v. 交换；交流"
      ],
      [
        "trade",
        "v. 交换；交易；n. 交易；贸易"
      ],
      [
        "afford",
        "v. 买得起；承担得起"
      ],
      [
        "achieve",
        "v. 达到；完成"
      ],
      [
        "goal",
        "n. 目标；目的；球门"
      ],
      [
        "college",
        "n. 大学；学院"
      ],
      [
        "peace",
        "n. 和平；安静"
      ],
      [
        "wisely",
        "adv. 聪明地；明智地"
      ],
      [
        "responsibly",
        "adv. 认真负责地；明事理地；可信赖地"
      ],
      [
        "grateful",
        "adj. 感激的"
      ],
      [
        "sale",
        "n. 特价销售；销售；销售量"
      ],
      [
        "cotton",
        "n. 棉；棉花；棉织物"
      ],
      [
        "blouse",
        "n. （女士）衬衫"
      ],
      [
        "disappointed",
        "adj. 失望的"
      ],
      [
        "expensive",
        "adj. 昂贵的"
      ],
      [
        "price",
        "n. 价格；代价；v. 给……定价；标价"
      ],
      [
        "curious",
        "adj. 求知欲强的；好奇的"
      ],
      [
        "patiently",
        "adv. 耐心地"
      ],
      [
        "desire",
        "v. 渴望；期望；n. 愿望；渴望；欲望"
      ],
      [
        "manage",
        "v. 明智地使用（金钱、时间、信息等）；管理"
      ],
      [
        "decision",
        "n. 决定；抉择"
      ],
      [
        "none",
        "pron. 没有一个；毫无"
      ],
      [
        "pocket",
        "n. 口袋"
      ],
      [
        "cent",
        "n. 分；分币"
      ],
      [
        "violin",
        "n. 小提琴"
      ],
      [
        "population",
        "n. 人口"
      ],
      [
        "standard",
        "adj. （符合）标准的；n. 标准，规范"
      ],
      [
        "unit",
        "n. 单位；单元"
      ],
      [
        "disaster",
        "n. 灾难；灾害"
      ],
      [
        "earthquake",
        "n. 地震"
      ],
      [
        "typhoon",
        "n. 台风"
      ],
      [
        "wildfire",
        "n. 野火"
      ],
      [
        "powerful",
        "adj. 力量大的"
      ],
      [
        "object",
        "n. 物体；目标；宾语；v. 反对"
      ],
      [
        "indoors",
        "adv. 在室内"
      ],
      [
        "shut",
        "v. 关闭；（使）关门；adj. 关闭；停业"
      ],
      [
        "lightning",
        "n. 闪电"
      ],
      [
        "authority",
        "n. 官方；权力"
      ],
      [
        "advise",
        "v. 建议；劝告"
      ],
      [
        "throat",
        "n. 喉咙；咽喉"
      ],
      [
        "lung",
        "n. 肺"
      ],
      [
        "occur",
        "v. 发生；出现"
      ],
      [
        "anytime",
        "adv. 在任何时候"
      ],
      [
        "survival",
        "n. 生存；幸存"
      ],
      [
        "secondary",
        "adj. 次生的"
      ],
      [
        "landslide",
        "n. 滑坡，崩塌"
      ],
      [
        "destruction",
        "n. 破坏；毁灭"
      ],
      [
        "tsunami",
        "n. 海啸"
      ],
      [
        "coastal",
        "adj. 沿海的"
      ],
      [
        "damage",
        "v. & n. 损害；毁坏"
      ],
      [
        "nuclear",
        "adj. 原子能的；核能的"
      ],
      [
        "explosion",
        "n. 爆炸"
      ],
      [
        "radioactivity",
        "n. 放射线；放射性"
      ],
      [
        "highlight",
        "v. 突出；强调；n. 最精彩的部分"
      ],
      [
        "chain",
        "n. 一连串（人或事）；链子"
      ],
      [
        "per",
        "prep. 每；每一"
      ],
      [
        "amount",
        "n. 数量；数额"
      ],
      [
        "overflow",
        "v. & n. 漫出"
      ],
      [
        "destroy",
        "v. 破坏；消灭"
      ],
      [
        "troop",
        "n. 军队；士兵；连队"
      ],
      [
        "successfully",
        "adv. 成功地"
      ],
      [
        "grassland",
        "n. 草原；草地"
      ],
      [
        "badly",
        "adv. 严重地；非常"
      ],
      [
        "real",
        "adj. 真实的；实在的"
      ],
      [
        "gate",
        "n. 闸门；大门；大门口"
      ],
      [
        "aim",
        "v. 力求达到；目的是；瞄准；n. 目的；目标；瞄准"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-9a-all",
    "name": "九年级上册（全册汇总）",
    "grade": "初中",
    "unit": "九年级上册 · 6个单元",
    "pairs": [
      [
        "congratulation",
        "n. 祝贺"
      ],
      [
        "ache",
        "v. & n. 疼痛"
      ],
      [
        "hamburger",
        "n. 汉堡"
      ],
      [
        "biscuit",
        "n. 饼干"
      ],
      [
        "stomachache",
        "n. 胃痛；腹痛"
      ],
      [
        "thirsty",
        "adj. 渴的；干旱的"
      ],
      [
        "iced",
        "adj. 冰镇的；装冰的"
      ],
      [
        "pill",
        "n. 药丸；药片"
      ],
      [
        "forehead",
        "n. 前额，额头"
      ],
      [
        "pale",
        "adj. 苍白的；暗淡的"
      ],
      [
        "sensible",
        "adj. 合理的；明智的"
      ],
      [
        "dietary",
        "adj. 饮食的"
      ],
      [
        "guideline",
        "n. 指南；参考；准则"
      ],
      [
        "bottom",
        "n. 底部，最下部；adj. 底部的；最后的"
      ],
      [
        "grain",
        "n. 谷物；颗粒"
      ],
      [
        "cereal",
        "n. 谷物；谷类食物"
      ],
      [
        "based",
        "adj. 以……为重要部分；（以某事）为基础（或根据）"
      ],
      [
        "mutton",
        "n. 羊肉"
      ],
      [
        "soybean",
        "n. 大豆"
      ],
      [
        "nut",
        "n. 坚果；螺母"
      ],
      [
        "base",
        "n. 根基；基底；基础；v. 以……为据点"
      ],
      [
        "regular",
        "adj. 频繁的；有规律的"
      ],
      [
        "pressure",
        "n. 压力；压强"
      ],
      [
        "energetic",
        "adj. 精力充沛的"
      ],
      [
        "unable",
        "adj. 不能的；无能力的"
      ],
      [
        "brush",
        "v. 刷；拂；n. 刷子；画笔"
      ],
      [
        "tooth",
        "n. (pl. teeth) 牙齿"
      ],
      [
        "wheelchair",
        "n. 轮椅"
      ],
      [
        "laptop",
        "n. 笔记本电脑"
      ],
      [
        "married",
        "adj. 已婚的；结婚的"
      ],
      [
        "son",
        "n. 儿子；孩子"
      ],
      [
        "kick",
        "v. 踢；踹"
      ],
      [
        "daughter",
        "n. 女儿"
      ],
      [
        "keyboard",
        "n. 键盘式电子乐器；键盘"
      ],
      [
        "disabled",
        "adj. 残疾的；无能力的"
      ],
      [
        "cloud",
        "n. 云；一团；阴影"
      ],
      [
        "lining",
        "n. 内衬；衬层"
      ],
      [
        "jog",
        "v. 慢跑"
      ],
      [
        "bone",
        "n. 骨；骨骼"
      ],
      [
        "mood",
        "n. 情绪；心情"
      ],
      [
        "belonging",
        "n. 归属"
      ],
      [
        "belong",
        "v. 适应；属于"
      ],
      [
        "judgment",
        "n. 评价；看法"
      ],
      [
        "bat",
        "n. 球板；球拍"
      ],
      [
        "relaxed",
        "adj. 放松的；自在的"
      ],
      [
        "illness",
        "n. 疾病；病"
      ],
      [
        "cancer",
        "n. 癌；癌症"
      ],
      [
        "whenever",
        "conj. 无论何时"
      ],
      [
        "somebody",
        "pron. (=someone) 某人；重要人物"
      ],
      [
        "account",
        "n. 解释；账目；描述"
      ],
      [
        "tradition",
        "n. 传统；传统的信仰（或风俗）"
      ],
      [
        "fit",
        "adj. 健康的；适合的；v. 适合"
      ],
      [
        "kung fu",
        "n. 功夫（中国武术）"
      ],
      [
        "misunderstanding",
        "n. 误会；误解"
      ],
      [
        "fix",
        "v. 修理；安装"
      ],
      [
        "difficulty",
        "n. 困难；困境"
      ],
      [
        "partner",
        "n. 伙伴；搭档"
      ],
      [
        "succeed",
        "v. 成功；继承"
      ],
      [
        "satisfied",
        "adj. 满意的"
      ],
      [
        "hate",
        "n. & v. 憎恨；厌恶"
      ],
      [
        "anger",
        "n. 怒；怒火"
      ],
      [
        "seriously",
        "adv. 严重地；严肃地"
      ],
      [
        "hopefully",
        "adv. 有希望地"
      ],
      [
        "president",
        "n. 主席；总统"
      ],
      [
        "council",
        "n. 委员会；理事会"
      ],
      [
        "opinion",
        "n. 意见；想法"
      ],
      [
        "successful",
        "adj. 成功的"
      ],
      [
        "bake",
        "n. 烘烤食品；v. 烘烤；烘焙"
      ],
      [
        "divide",
        "v. （使）分开；分配"
      ],
      [
        "charity",
        "n. 慈善；慈善机构"
      ],
      [
        "agreement",
        "n. （意见或看法）一致；协定"
      ],
      [
        "satisfy",
        "v. 使满意；使满足"
      ],
      [
        "proper",
        "adj. 恰当的；正确的"
      ],
      [
        "joke",
        "n. 笑话；玩笑；笑柄；v. 开玩笑；说笑话"
      ],
      [
        "listener",
        "n. 听者；听众"
      ],
      [
        "contact",
        "n. 接触；联系；v. 联系；联络"
      ],
      [
        "promise",
        "n. & v. 承诺"
      ],
      [
        "cancel",
        "v. 取消；终止"
      ],
      [
        "leader",
        "n. 领导者；首领"
      ],
      [
        "disappointment",
        "n. 失望"
      ],
      [
        "absent",
        "adj. 缺席的"
      ],
      [
        "paragraph",
        "n. 段；段落"
      ],
      [
        "shame",
        "n. 羞耻；耻辱"
      ],
      [
        "silly",
        "adj. 愚蠢的；傻的"
      ],
      [
        "solve",
        "v. 解决；解答"
      ],
      [
        "instruction",
        "n. 指示；命令"
      ],
      [
        "playwright",
        "n. 剧作家"
      ],
      [
        "translate",
        "v. 被翻译；翻译"
      ],
      [
        "enrich",
        "v. 充实；使丰富"
      ],
      [
        "alive",
        "adj. 继续存在；活着；有活力"
      ],
      [
        "worth",
        "adj. 值得，有价值"
      ],
      [
        "artwork",
        "n. 艺术作品；插图"
      ],
      [
        "calligraphy",
        "n. 书法"
      ],
      [
        "drama",
        "n. 戏剧；戏剧艺术"
      ],
      [
        "legendary",
        "adj. 传奇的；著名的；传说的"
      ],
      [
        "ink",
        "n. 墨水；墨汁；油墨"
      ],
      [
        "slab",
        "n. 厚板，厚块；厚片"
      ],
      [
        "lay",
        "v. 放置；铺放；产（卵）"
      ],
      [
        "grind",
        "v. 磨碎；碾碎"
      ],
      [
        "immerse",
        "v. 使浸没于；沉浸在"
      ],
      [
        "grab",
        "v. 抓住；攫取；n. 夺取；抓取"
      ],
      [
        "harmony",
        "n. 和谐；协调"
      ],
      [
        "rhythm",
        "n. 节奏；韵律"
      ],
      [
        "source",
        "n. 来源；起源；原因"
      ],
      [
        "distinct",
        "adj. 独特的；有区别的"
      ],
      [
        "calligrapher",
        "n. 书法家"
      ],
      [
        "mix",
        "v. 混和"
      ],
      [
        "emotion",
        "n. 情感；情绪"
      ],
      [
        "stroke",
        "n. 笔画"
      ],
      [
        "angle",
        "n. 角度；立场"
      ],
      [
        "appreciate",
        "v. 欣赏；感激"
      ],
      [
        "impressive",
        "adj. 令人赞叹的；给人印象深刻的"
      ],
      [
        "artistic",
        "adj. 艺术的"
      ],
      [
        "position",
        "n. 地位；位置"
      ],
      [
        "audience",
        "n. 观众，听众"
      ],
      [
        "dialogue",
        "n. 对话，对白"
      ],
      [
        "couple",
        "n. 数个；一对"
      ],
      [
        "complex",
        "adj. 复杂的；难懂的"
      ],
      [
        "actor",
        "n. 演员"
      ],
      [
        "actress",
        "n. 女演员"
      ],
      [
        "director",
        "n. 导演；经理"
      ],
      [
        "involve",
        "v. 包含；涉及"
      ],
      [
        "budget",
        "n. 预算"
      ],
      [
        "comedy",
        "n. 喜剧；诙谐"
      ],
      [
        "humour",
        "n. 幽默；幽默感"
      ],
      [
        "wander",
        "n. & v. 游荡"
      ],
      [
        "war",
        "n. 战争；斗争"
      ],
      [
        "battle",
        "n. 战役；战斗"
      ],
      [
        "contribution",
        "n. 贡献；捐款"
      ],
      [
        "painter",
        "n. 画家；油漆匠"
      ],
      [
        "itself",
        "pron. 它本身；它自己"
      ],
      [
        "artist",
        "n. 艺术家；画家；大师"
      ],
      [
        "exception",
        "n. 例外"
      ],
      [
        "lifetime",
        "n. 一生；终生"
      ],
      [
        "master",
        "n. 绘画大师；能手"
      ],
      [
        "among",
        "prep. 在（三者或以上）中"
      ],
      [
        "dwell",
        "v. 居住；栖身"
      ],
      [
        "masterpiece",
        "n. 杰作"
      ],
      [
        "surround",
        "v. 环绕；包围"
      ],
      [
        "size",
        "n. 大小；尺寸"
      ],
      [
        "closely",
        "adv. 接近地；亲密地"
      ],
      [
        "detail",
        "n. 细微之处；局部"
      ],
      [
        "peaceful",
        "adj. 平静的；和平的"
      ],
      [
        "significant",
        "adj. 有重大意义的；重要的；显著的"
      ],
      [
        "wife",
        "n. (pl. wives) 妻子"
      ],
      [
        "hat",
        "n. （常指带檐的）帽子"
      ],
      [
        "prince",
        "n. 王子"
      ],
      [
        "whatever",
        "pron. 无论什么；任何"
      ],
      [
        "god",
        "n. 神；上帝；极崇拜的人"
      ],
      [
        "honey",
        "n. 宝贝；蜂蜜"
      ],
      [
        "marry",
        "v. （和某人）结婚"
      ],
      [
        "fool",
        "n. 傻瓜；蠢人；v. 欺骗；戏弄"
      ],
      [
        "ours",
        "pron. 我们的"
      ],
      [
        "coast",
        "n. 海岸；海滨"
      ],
      [
        "quality",
        "n. 特征；质量；品质"
      ],
      [
        "style",
        "n. 风格；方式；样式"
      ],
      [
        "hero",
        "n. 英雄；偶像"
      ],
      [
        "hybrid",
        "n. 杂交植物；杂种动物"
      ],
      [
        "gifted",
        "adj. 有天赋的；有才华的"
      ],
      [
        "rocket",
        "n. 火箭；火箭武器"
      ],
      [
        "spare",
        "v. 不吝惜（时间、金钱）；adj. 闲置的；备用的"
      ],
      [
        "rocketry",
        "n. 火箭学；火箭技术"
      ],
      [
        "mathematician",
        "n. 数学家"
      ],
      [
        "extend",
        "v. 扩展；延伸；给予"
      ],
      [
        "decimal",
        "adj. 小数的；十进位的"
      ],
      [
        "army",
        "n. 陆军部队；陆军"
      ],
      [
        "pirate",
        "n. 海盗"
      ],
      [
        "sail",
        "v. & n. 航行"
      ],
      [
        "voyage",
        "n. 航行；航海"
      ],
      [
        "glad",
        "adj. 高兴的；乐意的"
      ],
      [
        "intelligence",
        "n. 智慧"
      ],
      [
        "universe",
        "n. 宇宙；世界"
      ],
      [
        "theory",
        "n. 理论；学说；原理"
      ],
      [
        "relativity",
        "n. 相对论；相对性"
      ],
      [
        "article",
        "n. 文章；条款；物品"
      ],
      [
        "pioneer",
        "n. 先驱；先锋"
      ],
      [
        "receive",
        "v. 收到；接纳"
      ],
      [
        "prize",
        "n. 奖；奖品；奖赏"
      ],
      [
        "weapon",
        "n. 武器；兵器"
      ],
      [
        "conclusion",
        "n. 结论；结尾"
      ],
      [
        "course",
        "n. 进展；课程"
      ],
      [
        "planetary",
        "adj. 行星的"
      ],
      [
        "writer",
        "n. 作家；作者"
      ],
      [
        "educator",
        "n. 教育家"
      ],
      [
        "blind",
        "adj. 瞎的；失明的"
      ],
      [
        "deaf",
        "adj. 聋的"
      ],
      [
        "essay",
        "n. 文章；短文"
      ],
      [
        "peanut",
        "n. 花生"
      ],
      [
        "shade",
        "n. 树荫；阴凉处；阴影"
      ],
      [
        "agriculture",
        "n. 农学；农业"
      ],
      [
        "variety",
        "n. 种类；多样化"
      ],
      [
        "introduction",
        "n. 引进；介绍"
      ],
      [
        "production",
        "n. 产量；生产"
      ],
      [
        "tirelessly",
        "adv. 不知厌倦地"
      ],
      [
        "soldier",
        "n. 士兵；军人"
      ],
      [
        "socialism",
        "n. 社会主义"
      ],
      [
        "pancake",
        "n. 薄饼；烙饼"
      ],
      [
        "worst",
        "adv. 最坏（badly 的最高级）；adj. 最坏的（bad 的最高级）"
      ],
      [
        "operate",
        "v. 动手术；经营；（使）运转；操作"
      ],
      [
        "Chinatown",
        "n. 唐人街；中国城"
      ],
      [
        "crowded",
        "adj. 拥挤的；充满的"
      ],
      [
        "balloon",
        "n. 气球"
      ],
      [
        "chili",
        "n. 辣椒"
      ],
      [
        "pepper",
        "n. 胡椒粉；甜椒"
      ],
      [
        "spicy",
        "adj. 加有香料的；辛辣的"
      ],
      [
        "spoon",
        "n. 勺子；匙"
      ],
      [
        "fork",
        "n. 餐叉；叉"
      ],
      [
        "ant",
        "n. 蚂蚁"
      ],
      [
        "collapse",
        "v. （突然）倒塌，坍塌"
      ],
      [
        "dyke",
        "n. 堤；坝"
      ],
      [
        "mile",
        "n. 英里"
      ],
      [
        "penny",
        "n. 便士"
      ],
      [
        "pound",
        "n. 英镑；磅"
      ],
      [
        "foolish",
        "adj. 愚蠢的；傻的"
      ],
      [
        "image",
        "n. 形象；印象；图像"
      ],
      [
        "being",
        "n. 存在；生存；生物"
      ],
      [
        "pronounce",
        "v. 发音；读音"
      ],
      [
        "manner",
        "n. 习俗；方式"
      ],
      [
        "Canadian",
        "adj. 加拿大的；n. 加拿大人"
      ],
      [
        "modest",
        "adj. 谦虚的；适度的"
      ],
      [
        "virtue",
        "n. 美德；德行；优点"
      ],
      [
        "praise",
        "v. & n. 称赞；表扬；赞扬"
      ],
      [
        "cost",
        "n. & v. 花费；损失"
      ],
      [
        "guest",
        "n. 客人；宾客；嘉宾"
      ],
      [
        "plate",
        "n. 盘子；碟子"
      ],
      [
        "extra",
        "adj. 额外的；附加的"
      ],
      [
        "waiter",
        "n. 服务员"
      ],
      [
        "Australian",
        "adj. 澳大利亚的；澳大利亚人的；n. 澳大利亚人"
      ],
      [
        "accept",
        "v. 接受；同意；承认"
      ],
      [
        "lemon",
        "n. 柠檬；柠檬汁"
      ],
      [
        "coffee",
        "n. 咖啡；咖啡色"
      ],
      [
        "themselves",
        "pron. 他们（或她们、它们）自己"
      ],
      [
        "overnight",
        "adv. 在夜间；在晚上；adj. 晚上的"
      ],
      [
        "suggestion",
        "n. 建议；提议"
      ],
      [
        "noisy",
        "adj. 吵闹的；嘈杂的"
      ],
      [
        "thick",
        "adj. 厚的；浓的；粗的"
      ],
      [
        "method",
        "n. 方法；措施"
      ],
      [
        "jar",
        "n. 罐子；一罐（的量）"
      ],
      [
        "cardboard",
        "n. 硬纸板"
      ],
      [
        "upside",
        "n. 正面"
      ],
      [
        "shall",
        "aux. （在疑问句中同 I 和 we 连用，表示提出或征求意见）；将要"
      ],
      [
        "raincoat",
        "n. 雨衣"
      ],
      [
        "tightly",
        "adv. 紧紧地；牢固地"
      ],
      [
        "conclude",
        "v. 得出结论；结束"
      ],
      [
        "tablet",
        "n. 碑；匾；药片"
      ],
      [
        "text",
        "n. 文本；文章；文稿"
      ],
      [
        "widespread",
        "adj. 普遍的"
      ],
      [
        "movable",
        "adj. 可移动的"
      ],
      [
        "printing",
        "n. 印刷；印刷术"
      ],
      [
        "quantity",
        "n. 数量；大量"
      ],
      [
        "accessible",
        "adj. 可使用的"
      ],
      [
        "general",
        "adj. 全体的；普遍的"
      ],
      [
        "available",
        "adj. 可获得的；有空的"
      ],
      [
        "industrial",
        "adj. 工业的；产业的"
      ],
      [
        "revolution",
        "n. 革命；巨变"
      ],
      [
        "further",
        "adv. 进一步；较远（far 的比较级）；此外；adj. 更进一步的"
      ],
      [
        "lower",
        "v. 降低；减少；把……放低；adj. 下方的"
      ],
      [
        "electronic",
        "adj. 电子的"
      ],
      [
        "increasingly",
        "adv. 越来越多地；不断增加地"
      ],
      [
        "reader",
        "n. 读者；读本"
      ],
      [
        "access",
        "v. 使用；进入；访问；n. 通道；入径"
      ],
      [
        "blueprint",
        "n. 蓝图；方案"
      ],
      [
        "complicated",
        "adj. 复杂的"
      ],
      [
        "living",
        "adj. 活着的；居住的"
      ],
      [
        "strongly",
        "adv. 深刻地；强地"
      ],
      [
        "twin",
        "n. 双胞胎之一"
      ],
      [
        "repeat",
        "v. 重复；重做"
      ],
      [
        "identify",
        "v. 确认；找到"
      ],
      [
        "relative",
        "n. 亲戚；亲属；adj. 比较的；相关联的"
      ],
      [
        "distant",
        "adj. 遥远的；不同的"
      ],
      [
        "gene",
        "n. 基因"
      ],
      [
        "interact",
        "v. 相互作用；交流"
      ],
      [
        "edit",
        "v. 编辑；编纂"
      ],
      [
        "genetic",
        "adj. 基因的；遗传学的"
      ],
      [
        "booking",
        "n. 预订；预约"
      ],
      [
        "platform",
        "n. 平台；舞台"
      ],
      [
        "navigation",
        "n. 导航；航行"
      ],
      [
        "bill",
        "n. 账单；纸币；法案"
      ],
      [
        "regardless",
        "adv. 不顾"
      ],
      [
        "review",
        "v. 回顾；复查；温习"
      ],
      [
        "climate",
        "n. 气候；风气"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3a-u1",
    "name": "三年级上册 Unit 1 (Hello!)",
    "grade": "小学",
    "unit": "三年级上册 · Unit 1 Hello!",
    "pairs": [
      [
        "hello",
        "喂；你好"
      ],
      [
        "hi",
        "嗨；你好"
      ],
      [
        "I",
        "我"
      ],
      [
        "name",
        "名字"
      ],
      [
        "fine",
        "健康的"
      ],
      [
        "goodbye",
        "再见"
      ],
      [
        "bye",
        "再见"
      ],
      [
        "morning",
        "早上"
      ],
      [
        "thank",
        "谢谢，感谢（某人）"
      ],
      [
        "nice",
        "令人愉快的"
      ],
      [
        "meet",
        "遇见"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3a-u2",
    "name": "三年级上册 Unit 2 (My school)",
    "grade": "小学",
    "unit": "三年级上册 · Unit 2 My school",
    "pairs": [
      [
        "school",
        "学校"
      ],
      [
        "playground",
        "操场"
      ],
      [
        "library",
        "图书馆"
      ],
      [
        "classroom",
        "教室"
      ],
      [
        "tidy",
        "整洁的；整理"
      ],
      [
        "letter",
        "字母"
      ],
      [
        "yes",
        "是的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3a-u3",
    "name": "三年级上册 Unit 3 (Colours and letters)",
    "grade": "小学",
    "unit": "三年级上册 · Unit 3 Colours and letters",
    "pairs": [
      [
        "colour",
        "颜色"
      ],
      [
        "red",
        "红色；红色的"
      ],
      [
        "yellow",
        "黄色；黄色的"
      ],
      [
        "blue",
        "蓝色；蓝色的"
      ],
      [
        "orange",
        "橙色；橙色的"
      ],
      [
        "green",
        "绿色；绿色的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3a-u4",
    "name": "三年级上册 Unit 4 (My friends)",
    "grade": "小学",
    "unit": "三年级上册 · Unit 4 My friends",
    "pairs": [
      [
        "friend",
        "朋友"
      ],
      [
        "her",
        "她的"
      ],
      [
        "his",
        "他的"
      ],
      [
        "one",
        "一"
      ],
      [
        "pencil box",
        "铅笔盒"
      ],
      [
        "two",
        "二"
      ],
      [
        "pen",
        "钢笔"
      ],
      [
        "three",
        "三"
      ],
      [
        "ruler",
        "直尺"
      ],
      [
        "four",
        "四"
      ],
      [
        "pencil",
        "铅笔"
      ],
      [
        "five",
        "五"
      ],
      [
        "book",
        "书"
      ],
      [
        "black",
        "黑色；黑色的"
      ],
      [
        "in",
        "在……内"
      ],
      [
        "under",
        "在……下面"
      ],
      [
        "on",
        "在……上"
      ],
      [
        "chair",
        "椅子"
      ],
      [
        "she",
        "她"
      ],
      [
        "he",
        "他"
      ],
      [
        "we",
        "我们"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3a-u5",
    "name": "三年级上册 Unit 5 (About me)",
    "grade": "小学",
    "unit": "三年级上册 · Unit 5 About me",
    "pairs": [
      [
        "six",
        "六"
      ],
      [
        "seven",
        "七"
      ],
      [
        "eight",
        "八"
      ],
      [
        "nine",
        "九"
      ],
      [
        "ten",
        "十"
      ],
      [
        "head",
        "头；头部"
      ],
      [
        "body",
        "身体"
      ],
      [
        "leg",
        "腿"
      ],
      [
        "foot",
        "脚"
      ],
      [
        "arm",
        "手臂"
      ],
      [
        "hand",
        "手"
      ],
      [
        "face",
        "脸"
      ],
      [
        "eye",
        "眼睛"
      ],
      [
        "nose",
        "鼻子"
      ],
      [
        "have",
        "有"
      ],
      [
        "ear",
        "耳朵"
      ],
      [
        "mouth",
        "嘴；口"
      ],
      [
        "hair",
        "头发"
      ],
      [
        "OK",
        "好；行"
      ],
      [
        "big",
        "大的"
      ],
      [
        "tail",
        "尾巴"
      ],
      [
        "short",
        "短的；个子矮的"
      ],
      [
        "small",
        "小的"
      ],
      [
        "long",
        "长的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3a-u6",
    "name": "三年级上册 Unit 6 (My family)",
    "grade": "小学",
    "unit": "三年级上册 · Unit 6 My family",
    "pairs": [
      [
        "family",
        "家庭"
      ],
      [
        "father",
        "父亲"
      ],
      [
        "teacher",
        "老师"
      ],
      [
        "mother",
        "母亲"
      ],
      [
        "doctor",
        "医生"
      ],
      [
        "sister",
        "姐姐；妹妹"
      ],
      [
        "happy",
        "快乐的；幸福的"
      ],
      [
        "student",
        "学生"
      ],
      [
        "brother",
        "哥哥；弟弟"
      ],
      [
        "bus driver",
        "公共汽车司机"
      ],
      [
        "worker",
        "工人"
      ],
      [
        "love",
        "爱"
      ],
      [
        "cook",
        "烹饪；厨师"
      ],
      [
        "work",
        "劳动；工作"
      ],
      [
        "play",
        "玩"
      ],
      [
        "look",
        "看"
      ],
      [
        "tall",
        "高的"
      ],
      [
        "farmer",
        "农民；农人"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3b-u1",
    "name": "三年级下册 Unit 1 (Food we like)",
    "grade": "小学",
    "unit": "三年级下册 · Unit 1 Food we like",
    "pairs": [
      [
        "like",
        "喜欢"
      ],
      [
        "apple",
        "苹果"
      ],
      [
        "orange",
        "橙子"
      ],
      [
        "rice",
        "米饭"
      ],
      [
        "you",
        "你；你们"
      ],
      [
        "vegetable",
        "蔬菜"
      ],
      [
        "meat",
        "肉"
      ],
      [
        "food",
        "食物"
      ],
      [
        "fruit",
        "水果"
      ],
      [
        "banana",
        "香蕉"
      ],
      [
        "grape",
        "葡萄"
      ],
      [
        "eleven",
        "十一"
      ],
      [
        "twelve",
        "十二"
      ],
      [
        "bread",
        "面包"
      ],
      [
        "my",
        "我的"
      ],
      [
        "favourite",
        "特别喜爱的；特别喜爱的事物"
      ],
      [
        "chicken",
        "鸡肉"
      ],
      [
        "fish",
        "鱼肉；鱼"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3b-u2",
    "name": "三年级下册 Unit 2 (Good food, good health)",
    "grade": "小学",
    "unit": "三年级下册 · Unit 2 Good food, good health",
    "pairs": [
      [
        "breakfast",
        "早餐"
      ],
      [
        "egg",
        "鸡蛋"
      ],
      [
        "juice",
        "果汁"
      ],
      [
        "milk",
        "牛奶"
      ],
      [
        "lunch",
        "午餐"
      ],
      [
        "hungry",
        "饥饿的"
      ],
      [
        "noodle",
        "面条"
      ],
      [
        "water",
        "水"
      ],
      [
        "eat",
        "吃"
      ],
      [
        "drink",
        "喝"
      ],
      [
        "soup",
        "汤"
      ],
      [
        "dinner",
        "正餐；晚餐"
      ],
      [
        "good",
        "好的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3b-u3",
    "name": "三年级下册 Unit 3 (My day)",
    "grade": "小学",
    "unit": "三年级下册 · Unit 3 My day",
    "pairs": [
      [
        "morning",
        "早晨；上午"
      ],
      [
        "get up",
        "起床"
      ],
      [
        "make my bed",
        "整理床铺"
      ],
      [
        "wash",
        "洗"
      ],
      [
        "evening",
        "晚上；傍晚"
      ],
      [
        "do",
        "做；干"
      ],
      [
        "schoolbag",
        "书包"
      ],
      [
        "put",
        "放；置"
      ],
      [
        "clean",
        "干净的；打扫"
      ],
      [
        "tidy",
        "整洁的；整理"
      ],
      [
        "room",
        "房间"
      ],
      [
        "sock",
        "短袜"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3b-u4",
    "name": "三年级下册 Unit 4 (On the farm)",
    "grade": "小学",
    "unit": "三年级下册 · Unit 4 On the farm",
    "pairs": [
      [
        "farm",
        "农场"
      ],
      [
        "river",
        "河；江"
      ],
      [
        "see",
        "看见"
      ],
      [
        "horse",
        "马"
      ],
      [
        "cow",
        "奶牛"
      ],
      [
        "pig",
        "猪"
      ],
      [
        "rabbit",
        "兔"
      ],
      [
        "sheep",
        "绵羊；羊（复数sheep）"
      ],
      [
        "duck",
        "鸭"
      ],
      [
        "bird",
        "鸟"
      ],
      [
        "tree",
        "树；树木"
      ],
      [
        "thirteen",
        "十三"
      ],
      [
        "fourteen",
        "十四"
      ],
      [
        "fifteen",
        "十五"
      ],
      [
        "sixteen",
        "十六"
      ],
      [
        "seventeen",
        "十七"
      ],
      [
        "eighteen",
        "十八"
      ],
      [
        "nineteen",
        "十九"
      ],
      [
        "twenty",
        "二十"
      ],
      [
        "animal",
        "动物"
      ],
      [
        "many",
        "许多"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3b-u5",
    "name": "三年级下册 Unit 5 (At the zoo)",
    "grade": "小学",
    "unit": "三年级下册 · Unit 5 At the zoo",
    "pairs": [
      [
        "zoo",
        "动物园"
      ],
      [
        "panda",
        "熊猫"
      ],
      [
        "it",
        "它"
      ],
      [
        "white",
        "白色（的）"
      ],
      [
        "elephant",
        "象"
      ],
      [
        "tiger",
        "老虎"
      ],
      [
        "bear",
        "熊"
      ],
      [
        "monkey",
        "猴子"
      ],
      [
        "plant",
        "植物"
      ],
      [
        "cute",
        "可爱的"
      ],
      [
        "its",
        "它的"
      ],
      [
        "can",
        "能；会"
      ],
      [
        "swim",
        "游泳"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-3b-u6",
    "name": "三年级下册 Unit 6 (My week)",
    "grade": "小学",
    "unit": "三年级下册 · Unit 6 My week",
    "pairs": [
      [
        "day",
        "一天；一日"
      ],
      [
        "week",
        "周；星期"
      ],
      [
        "Monday",
        "星期一"
      ],
      [
        "Tuesday",
        "星期二"
      ],
      [
        "Wednesday",
        "星期三"
      ],
      [
        "Thursday",
        "星期四"
      ],
      [
        "Friday",
        "星期五"
      ],
      [
        "Saturday",
        "星期六"
      ],
      [
        "Sunday",
        "星期日"
      ],
      [
        "time",
        "时间"
      ],
      [
        "thirty",
        "三十"
      ],
      [
        "forty",
        "四十"
      ],
      [
        "ball",
        "球"
      ],
      [
        "dog",
        "狗"
      ],
      [
        "at",
        "在"
      ],
      [
        "early",
        "提早的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4a-u1",
    "name": "四年级上册 Unit 1 (School life)",
    "grade": "小学",
    "unit": "四年级上册 · Unit 1 School life",
    "pairs": [
      [
        "playground",
        "操场"
      ],
      [
        "classroom",
        "教室"
      ],
      [
        "music",
        "音乐"
      ],
      [
        "art",
        "美术"
      ],
      [
        "library",
        "图书馆"
      ],
      [
        "next to",
        "紧邻"
      ],
      [
        "computer",
        "电脑"
      ],
      [
        "subject",
        "学科"
      ],
      [
        "class",
        "课；班"
      ],
      [
        "Chinese",
        "汉语；中文"
      ],
      [
        "maths",
        "数学"
      ],
      [
        "PE",
        "体育"
      ],
      [
        "English",
        "英语"
      ],
      [
        "science",
        "科学"
      ],
      [
        "interesting",
        "有趣的"
      ],
      [
        "has",
        "进行（活动）（have第三人称单数形式）"
      ],
      [
        "with",
        "和"
      ],
      [
        "today",
        "今天"
      ],
      [
        "what",
        "什么；多么"
      ],
      [
        "your",
        "你的"
      ],
      [
        "afternoon",
        "下午"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4a-u2",
    "name": "四年级上册 Unit 2 (School rules)",
    "grade": "小学",
    "unit": "四年级上册 · Unit 2 School rules",
    "pairs": [
      [
        "run",
        "跑"
      ],
      [
        "walk",
        "走"
      ],
      [
        "there",
        "在那里"
      ],
      [
        "please",
        "请"
      ],
      [
        "keep",
        "保持"
      ],
      [
        "grass",
        "草"
      ],
      [
        "quiet",
        "安静的"
      ],
      [
        "no",
        "禁止；没有"
      ],
      [
        "write",
        "写"
      ],
      [
        "stand",
        "站立"
      ],
      [
        "help",
        "帮助"
      ],
      [
        "go",
        "走；去"
      ],
      [
        "talk",
        "谈话；说话"
      ],
      [
        "not",
        "不，没有"
      ],
      [
        "read",
        "读"
      ],
      [
        "us",
        "我们（we的宾格）"
      ],
      [
        "jump",
        "跳"
      ],
      [
        "wait",
        "等待"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4a-u3",
    "name": "四年级上册 Unit 3 (Sports)",
    "grade": "小学",
    "unit": "四年级上册 · Unit 3 Sports",
    "pairs": [
      [
        "sport",
        "体育运动"
      ],
      [
        "basketball",
        "篮球运动；篮球"
      ],
      [
        "football",
        "足球运动；足球"
      ],
      [
        "ping-pong",
        "乒乓球运动"
      ],
      [
        "they",
        "他们；她们；它们"
      ],
      [
        "first",
        "第一"
      ],
      [
        "second",
        "第二"
      ],
      [
        "very",
        "非常"
      ],
      [
        "now",
        "现在"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4a-u4",
    "name": "四年级上册 Unit 4 (Jobs)",
    "grade": "小学",
    "unit": "四年级上册 · Unit 4 Jobs",
    "pairs": [
      [
        "who",
        "谁"
      ],
      [
        "work",
        "工作"
      ],
      [
        "hospital",
        "医院"
      ],
      [
        "nurse",
        "护士"
      ],
      [
        "cook",
        "厨师；烹饪"
      ],
      [
        "job",
        "工作"
      ],
      [
        "kind",
        "种类；友好的"
      ],
      [
        "teacher",
        "教师"
      ],
      [
        "learn",
        "学习"
      ],
      [
        "worker",
        "工人"
      ],
      [
        "farmer",
        "农民"
      ],
      [
        "doctor",
        "医生"
      ],
      [
        "police",
        "警察部门；警方"
      ],
      [
        "fire",
        "火"
      ],
      [
        "call",
        "打电话叫；大声呼叫"
      ],
      [
        "here",
        "在这里"
      ],
      [
        "look for",
        "寻找"
      ],
      [
        "be",
        "(am, is, are) 是"
      ],
      [
        "a",
        "(an) 一（个）"
      ],
      [
        "because",
        "因为"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4a-u5",
    "name": "四年级上册 Unit 5 (Meet my family)",
    "grade": "小学",
    "unit": "四年级上册 · Unit 5 Meet my family",
    "pairs": [
      [
        "photo",
        "照片"
      ],
      [
        "how",
        "多少；怎样"
      ],
      [
        "grandfather",
        "（外）祖父grandmother（外）祖母 50"
      ],
      [
        "aunt",
        "婶母；舅母；伯母；姑母；姨母"
      ],
      [
        "uncle",
        "叔父；舅父；伯父；姑父；姨父"
      ],
      [
        "baby",
        "婴儿"
      ],
      [
        "cousin",
        "同辈表亲（或堂亲）"
      ],
      [
        "birthday",
        "生日"
      ],
      [
        "whose",
        "（用于问句）谁的"
      ],
      [
        "candle",
        "蜡烛"
      ],
      [
        "thirty",
        "三十"
      ],
      [
        "forty",
        "四十"
      ],
      [
        "fifty",
        "五十"
      ],
      [
        "sixty",
        "六十"
      ],
      [
        "seventy",
        "七十"
      ],
      [
        "eighty",
        "八十"
      ],
      [
        "cake",
        "蛋糕"
      ],
      [
        "wish",
        "祝愿；心愿"
      ],
      [
        "garden",
        "花园；菜园"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4a-u6",
    "name": "四年级上册 Unit 6 (More about me)",
    "grade": "小学",
    "unit": "四年级上册 · Unit 6 More about me",
    "pairs": [
      [
        "tall",
        "身高；高的"
      ],
      [
        "old",
        "（多少）岁；老的"
      ],
      [
        "me",
        "我（I的宾格）"
      ],
      [
        "live",
        "居住"
      ],
      [
        "near",
        "在……附近"
      ],
      [
        "beside",
        "在旁边"
      ],
      [
        "from",
        "离；从"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4b-u1",
    "name": "四年级下册 Unit 1 (I love nature!)",
    "grade": "小学",
    "unit": "四年级下册 · Unit 1 I love nature!",
    "pairs": [
      [
        "come",
        "来"
      ],
      [
        "sun",
        "太阳"
      ],
      [
        "hot",
        "热的"
      ],
      [
        "and",
        "和"
      ],
      [
        "rain",
        "雨"
      ],
      [
        "snow",
        "雪"
      ],
      [
        "cold",
        "寒冷的；冷的"
      ],
      [
        "feel",
        "觉得；感到"
      ],
      [
        "sad",
        "难过的"
      ],
      [
        "too",
        "也；太"
      ],
      [
        "happy",
        "高兴的"
      ],
      [
        "strong",
        "强壮的；强劲的"
      ],
      [
        "winter",
        "冬天"
      ],
      [
        "warm",
        "温暖的"
      ],
      [
        "spring",
        "春天"
      ],
      [
        "summer",
        "夏天"
      ],
      [
        "autumn",
        "秋天"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4b-u2",
    "name": "四年级下册 Unit 2 (Weather)",
    "grade": "小学",
    "unit": "四年级下册 · Unit 2 Weather",
    "pairs": [
      [
        "weather",
        "天气"
      ],
      [
        "rainy",
        "阴雨的；多雨的"
      ],
      [
        "windy",
        "风大的；多风的"
      ],
      [
        "snowy",
        "下雪多的"
      ],
      [
        "cloudy",
        "多云的；阴天的"
      ],
      [
        "sunny",
        "阳光充足的"
      ],
      [
        "clothes",
        "衣服"
      ],
      [
        "wear",
        "穿；戴"
      ],
      [
        "umbrella",
        "雨伞"
      ],
      [
        "shorts",
        "短裤T-shirt T恤衫 16"
      ],
      [
        "shirt",
        "衬衫"
      ],
      [
        "cap",
        "便帽"
      ],
      [
        "coat",
        "大衣；外套"
      ],
      [
        "trousers",
        "裤子"
      ],
      [
        "shoe",
        "鞋"
      ],
      [
        "much",
        "许多"
      ],
      [
        "lovely",
        "美丽的"
      ],
      [
        "dress",
        "连衣裙"
      ],
      [
        "cool",
        "凉爽的；酷的"
      ],
      [
        "but",
        "但；然而"
      ],
      [
        "sweater",
        "套头毛衣"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4b-u3",
    "name": "四年级下册 Unit 3 (Seasons)",
    "grade": "小学",
    "unit": "四年级下册 · Unit 3 Seasons",
    "pairs": [
      [
        "season",
        "季节"
      ],
      [
        "year",
        "年"
      ],
      [
        "new",
        "新的"
      ],
      [
        "month",
        "月份"
      ],
      [
        "March",
        "三月"
      ],
      [
        "April",
        "四月"
      ],
      [
        "May",
        "五月"
      ],
      [
        "June",
        "六月"
      ],
      [
        "July",
        "七月"
      ],
      [
        "August",
        "八月"
      ],
      [
        "September",
        "九月"
      ],
      [
        "October",
        "十月"
      ],
      [
        "November",
        "十一月"
      ],
      [
        "December",
        "十二月"
      ],
      [
        "January",
        "一月"
      ],
      [
        "February",
        "二月"
      ],
      [
        "fly",
        "放飞；飞"
      ],
      [
        "kite",
        "风筝"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4b-u4",
    "name": "四年级下册 Unit 4 (Festivals and holidays)",
    "grade": "小学",
    "unit": "四年级下册 · Unit 4 Festivals and holidays",
    "pairs": [
      [
        "when",
        "什么时候"
      ],
      [
        "New Year’s Day",
        "元旦"
      ],
      [
        "or",
        "或者"
      ],
      [
        "child",
        "儿童；小孩（复数children）"
      ],
      [
        "Children’s Day",
        "儿童节"
      ],
      [
        "sing",
        "唱（歌）"
      ],
      [
        "street",
        "大街；街道"
      ],
      [
        "will",
        "（谈及将来）；（表示愿意）愿，要"
      ],
      [
        "party",
        "聚会"
      ],
      [
        "song",
        "歌曲"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4b-u5",
    "name": "四年级下册 Unit 5 (My community)",
    "grade": "小学",
    "unit": "四年级下册 · Unit 5 My community",
    "pairs": [
      [
        "park",
        "公园"
      ],
      [
        "supermarket",
        "超市"
      ],
      [
        "cinema",
        "电影院"
      ],
      [
        "behind",
        "在……的后面"
      ],
      [
        "film",
        "电影"
      ],
      [
        "front",
        "前面"
      ],
      [
        "in front of",
        "在……前面"
      ],
      [
        "between",
        "在……中间"
      ],
      [
        "turn right",
        "向右转"
      ],
      [
        "right",
        "（向）右边；右边的"
      ],
      [
        "left",
        "（向）左边；左边的"
      ],
      [
        "then",
        "然后"
      ],
      [
        "safe",
        "安全的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-4b-u6",
    "name": "四年级下册 Unit 6 (Safety first)",
    "grade": "小学",
    "unit": "四年级下册 · Unit 6 Safety first",
    "pairs": [
      [
        "by",
        "（表示方式）"
      ],
      [
        "bus",
        "公共汽车"
      ],
      [
        "on foot",
        "步行"
      ],
      [
        "car",
        "小汽车"
      ],
      [
        "bike",
        "自行车"
      ],
      [
        "taxi",
        "出租汽车"
      ],
      [
        "wait for",
        "等……"
      ],
      [
        "careful",
        "小心"
      ],
      [
        "driver",
        "司机"
      ],
      [
        "stop",
        "停止；车站"
      ],
      [
        "should",
        "应该"
      ],
      [
        "back",
        "后面的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-5a-u1",
    "name": "五年级上册 Unit 1 (School clubs)",
    "grade": "小学",
    "unit": "五年级上册 · Unit 1 School clubs",
    "pairs": [
      [
        "want",
        "想要"
      ],
      [
        "some",
        "一些（通常用于肯定句）"
      ],
      [
        "paper-cut",
        "剪纸"
      ],
      [
        "cut",
        "剪成；切；割"
      ],
      [
        "cut out",
        "（从纸上）剪裁出"
      ],
      [
        "paper",
        "纸"
      ],
      [
        "beautiful",
        "美丽的；美好的"
      ],
      [
        "any",
        "任何的（通常用于否定句和疑问句）"
      ],
      [
        "fan",
        "爱好者；风扇"
      ],
      [
        "watch",
        "观看"
      ],
      [
        "every",
        "每一个"
      ],
      [
        "also",
        "也"
      ],
      [
        "piano",
        "钢琴"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-5a-u2",
    "name": "五年级上册 Unit 2 (Sports games and safety)",
    "grade": "小学",
    "unit": "五年级上册 · Unit 2 Sports games and safety",
    "pairs": [
      [
        "game",
        "游戏；运动；比赛"
      ],
      [
        "easy",
        "容易的"
      ],
      [
        "difficult",
        "困难的"
      ],
      [
        "boat",
        "船"
      ],
      [
        "begin",
        "开始"
      ],
      [
        "hard",
        "努力地；难做的"
      ],
      [
        "their",
        "他们的；她们的；它们的"
      ],
      [
        "sit",
        "坐"
      ],
      [
        "slowly",
        "缓慢地"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-5a-u3",
    "name": "五年级上册 Unit 3 (A better me)",
    "grade": "小学",
    "unit": "五年级上册 · Unit 3 A better me",
    "pairs": [
      [
        "listen",
        "（注意地）听；倾听"
      ],
      [
        "listen to",
        "听"
      ],
      [
        "exercise",
        "锻炼"
      ],
      [
        "hour",
        "小时"
      ],
      [
        "always",
        "总是；每次都是"
      ],
      [
        "never",
        "从不"
      ],
      [
        "sometimes",
        "有时"
      ],
      [
        "often",
        "时常；常常"
      ],
      [
        "healthy",
        "健康的"
      ],
      [
        "sleep",
        "睡觉"
      ],
      [
        "wall",
        "墙"
      ],
      [
        "TV",
        "电视"
      ],
      [
        "o’clock",
        "（表示整点）……点钟"
      ],
      [
        "bed",
        "床"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-5a-u4",
    "name": "五年级上册 Unit 4 (Countries)",
    "grade": "小学",
    "unit": "五年级上册 · Unit 4 Countries",
    "pairs": [
      [
        "where",
        "在哪里"
      ],
      [
        "map",
        "地图"
      ],
      [
        "world",
        "世界"
      ],
      [
        "China",
        "中国"
      ],
      [
        "Canada",
        "加拿大"
      ],
      [
        "the US",
        "美国"
      ],
      [
        "the UK",
        "英国"
      ],
      [
        "of",
        "属于（某物）"
      ],
      [
        "speak",
        "会说；说话"
      ],
      [
        "star",
        "星"
      ],
      [
        "so",
        "如此；很；因此"
      ],
      [
        "travel",
        "旅行"
      ],
      [
        "them",
        "他们；她们；它们（宾格）"
      ],
      [
        "famous",
        "著名的"
      ],
      [
        "place",
        "地方；场所"
      ],
      [
        "picture",
        "照片；图画"
      ],
      [
        "people",
        "人；人们"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-5a-u5",
    "name": "五年级上册 Unit 5 (Cities and hometowns)",
    "grade": "小学",
    "unit": "五年级上册 · Unit 5 Cities and hometowns",
    "pairs": [
      [
        "city",
        "城市"
      ],
      [
        "which",
        "哪一个；哪一些"
      ],
      [
        "know",
        "知道；了解"
      ],
      [
        "was",
        "是（am和is的过去式）"
      ],
      [
        "were",
        "是（are的过去式）"
      ],
      [
        "clever",
        "聪明的"
      ],
      [
        "ago",
        "以前"
      ],
      [
        "show",
        "展示；给……看"
      ],
      [
        "train",
        "火车"
      ],
      [
        "fast",
        "快的"
      ],
      [
        "saw",
        "看见（see的过去式）"
      ],
      [
        "lake",
        "湖"
      ],
      [
        "hill",
        "小山；山丘"
      ],
      [
        "had",
        "经历；有（have的过去式）"
      ],
      [
        "hometown",
        "家乡"
      ],
      [
        "house",
        "房子"
      ],
      [
        "these",
        "这些"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-5a-u6",
    "name": "五年级上册 Unit 6 (What a wonderful trip!)",
    "grade": "小学",
    "unit": "五年级上册 · Unit 6 What a wonderful trip!",
    "pairs": [
      [
        "wonderful",
        "令人高兴的；精彩的"
      ],
      [
        "holiday",
        "假期；假日"
      ],
      [
        "did",
        "做，干；（构成否定句和疑问句）（do的过去式）"
      ],
      [
        "went",
        "去；走（go的过去式）"
      ],
      [
        "get",
        "到达"
      ],
      [
        "plane",
        "飞机"
      ],
      [
        "about",
        "大约；左右；关于"
      ],
      [
        "hundred",
        "一百"
      ],
      [
        "clock",
        "时钟"
      ],
      [
        "ate",
        "吃（eat的过去式）"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-5b-u1",
    "name": "五年级下册 Unit 1 (Going to Beijing)",
    "grade": "小学",
    "unit": "五年级下册 · Unit 1 Going to Beijing",
    "pairs": [
      [
        "run",
        "跑"
      ],
      [
        "sorry",
        "对不起，不好意思(道歉时用)"
      ],
      [
        "jump",
        "跳；跳跃"
      ],
      [
        "sing",
        "唱； 演唱"
      ],
      [
        "dance",
        "跳舞"
      ],
      [
        "sit",
        "坐"
      ],
      [
        "down",
        "向下；朝下；沿着"
      ],
      [
        "stand",
        "站立；直立"
      ],
      [
        "up",
        "向上；在上面"
      ],
      [
        "see",
        "看见；明白；会见(过去式为saw)"
      ],
      [
        "look",
        "看；瞧"
      ],
      [
        "look out of",
        "从……向外看"
      ],
      [
        "look at",
        "看(某人或某物)"
      ],
      [
        "boy",
        "男孩"
      ],
      [
        "girl",
        "女孩"
      ],
      [
        "now",
        "现在"
      ],
      [
        "draw",
        "画"
      ],
      [
        "picture",
        "图画；照片"
      ],
      [
        "woman",
        "女人"
      ],
      [
        "baby",
        "婴儿"
      ],
      [
        "cry",
        "哭；哭泣；喊叫"
      ],
      [
        "talk",
        "交谈；讨论"
      ],
      [
        "man",
        "男人"
      ],
      [
        "sleep",
        "睡觉；入睡"
      ],
      [
        "who",
        "谁"
      ],
      [
        "hungry",
        "饥饿的"
      ],
      [
        "water",
        "水"
      ],
      [
        "tea",
        "茶"
      ],
      [
        "candy",
        "糖果"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-5b-u2",
    "name": "五年级下册 Unit 2 (In Beijing)",
    "grade": "小学",
    "unit": "五年级下册 · Unit 2 In Beijing",
    "pairs": [
      [
        "people",
        "人们"
      ],
      [
        "many",
        "许多的；许多"
      ],
      [
        "child",
        "孩子(复数形式为children)"
      ],
      [
        "women",
        "女人( woman 的复数形式)"
      ],
      [
        "men",
        "男人( man 的复数形式)"
      ],
      [
        "say",
        "说"
      ],
      [
        "help",
        "救命；帮助"
      ],
      [
        "worry",
        "担心；担忧"
      ],
      [
        "sad",
        "悲伤的"
      ],
      [
        "take",
        "乘坐；买下；拍照"
      ],
      [
        "take a picture",
        "拍照"
      ],
      [
        "be",
        "是；存在( am, is, are 等的原形动词)"
      ],
      [
        "feel",
        "觉得；感到"
      ],
      [
        "tired",
        "疲劳的；累的"
      ],
      [
        "stop",
        "停下，停止；(公共汽车、 火车)站"
      ],
      [
        "wait",
        "等待"
      ],
      [
        "afraid",
        "害怕，畏惧"
      ],
      [
        "for",
        "为……；给……"
      ],
      [
        "busy",
        "忙碌的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-5b-u3",
    "name": "五年级下册 Unit 3 (Writing Home)",
    "grade": "小学",
    "unit": "五年级下册 · Unit 3 Writing Home",
    "pairs": [
      [
        "much",
        "(与how 连用以询问数量)多少；很；非常"
      ],
      [
        "write",
        "写"
      ],
      [
        "mum",
        "妈妈(非正式用语)"
      ],
      [
        "dad",
        "爸爸(非正式用语)"
      ],
      [
        "dear",
        "亲爱的"
      ],
      [
        "fine",
        "健康的；晴朗的"
      ],
      [
        "left",
        "左边的；左边"
      ],
      [
        "right",
        "右边的；右边"
      ],
      [
        "turn",
        "转向；转弯"
      ],
      [
        "wrong",
        "错误的"
      ],
      [
        "email",
        "电子邮件"
      ],
      [
        "idea",
        "想法；主意"
      ],
      [
        "computer",
        "电脑"
      ],
      [
        "use",
        "使用；利用"
      ],
      [
        "kind",
        "友好的；体贴的"
      ],
      [
        "us",
        "我们( we的宾格形式)"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-5b-u4",
    "name": "五年级下册 Unit 4 (Did You Have a Nice Trip?)",
    "grade": "小学",
    "unit": "五年级下册 · Unit 4 Did You Have a Nice Trip?",
    "pairs": [
      [
        "story",
        "故事"
      ],
      [
        "did",
        "做，干；助动词( do的过去式)"
      ],
      [
        "yesterday",
        "昨天"
      ],
      [
        "night",
        "夜晚，晚上"
      ],
      [
        "had",
        "有；吃；进行(活动) ( have的过去式)"
      ],
      [
        "went",
        "去；走；离开( go的过去式)"
      ],
      [
        "saw",
        "看见( see 的过去式)"
      ],
      [
        "ate",
        "吃( eat 的过去式)"
      ],
      [
        "photo",
        "照片"
      ],
      [
        "were",
        "是；存在( are 的过去式)"
      ],
      [
        "was",
        "是；存在( am, is 的过去式)"
      ],
      [
        "happy",
        "快乐的；高兴的"
      ],
      [
        "bought",
        "买( buy 的过去式)"
      ],
      [
        "back",
        "回原处；向后"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-6a-u1",
    "name": "六年级上册 Unit 1 (Pocket money)",
    "grade": "小学",
    "unit": "六年级上册 · Unit 1 Pocket money",
    "pairs": [
      [
        "money",
        "钱"
      ],
      [
        "buy",
        "买（过去式bought）"
      ],
      [
        "get",
        "获得；得到（过去式got）"
      ],
      [
        "gift",
        "礼物"
      ],
      [
        "give",
        "给"
      ],
      [
        "doll",
        "玩偶；玩具"
      ],
      [
        "this",
        "这，这个"
      ],
      [
        "that",
        "那，那个"
      ],
      [
        "box",
        "盒"
      ],
      [
        "draw",
        "画画（过去式drew）"
      ],
      [
        "cup",
        "杯子"
      ],
      [
        "open",
        "开；打开"
      ],
      [
        "make",
        "使得；做"
      ],
      [
        "watch",
        "手表"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-6a-u2",
    "name": "六年级上册 Unit 2 (How to solve problems)",
    "grade": "小学",
    "unit": "六年级上册 · Unit 2 How to solve problems",
    "pairs": [
      [
        "Mrs",
        "太太，夫人"
      ],
      [
        "before",
        "在……前"
      ],
      [
        "find",
        "找到；发现（过去式found）"
      ],
      [
        "take off",
        "摘掉；脱下（衣服）"
      ],
      [
        "off",
        "（用以表示除去了某物）"
      ],
      [
        "why",
        "为什么"
      ],
      [
        "cry",
        "哭"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-6a-u3",
    "name": "六年级上册 Unit 3 (Volunteering)",
    "grade": "小学",
    "unit": "六年级上册 · Unit 3 Volunteering",
    "pairs": [
      [
        "home",
        "家；住所"
      ],
      [
        "idea",
        "想法；主意"
      ],
      [
        "those",
        "那些"
      ],
      [
        "Mr",
        "先生"
      ],
      [
        "boy",
        "男孩"
      ],
      [
        "girl",
        "女孩"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-6a-u4",
    "name": "六年级上册 Unit 4 (Going green)",
    "grade": "小学",
    "unit": "六年级上册 · Unit 4 Going green",
    "pairs": [
      [
        "ill",
        "有病；不舒服"
      ],
      [
        "may",
        "可能"
      ],
      [
        "Miss",
        "（学生对女老师的称呼）；女士"
      ],
      [
        "share",
        "分享"
      ],
      [
        "glass",
        "玻璃；玻璃杯"
      ],
      [
        "young",
        "幼小的；年轻的"
      ],
      [
        "after",
        "一个接着一个；在……后"
      ],
      [
        "turn",
        "（使）转动；超过（某一年龄或时间）"
      ],
      [
        "turn off",
        "关掉"
      ],
      [
        "light",
        "灯；点燃"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-6a-u5",
    "name": "六年级上册 Unit 5 (Holiday fun)",
    "grade": "小学",
    "unit": "六年级上册 · Unit 5 Holiday fun",
    "pairs": [
      [
        "man",
        "成年男子（复数men）"
      ],
      [
        "bring",
        "带来"
      ],
      [
        "card",
        "贺卡；卡片"
      ],
      [
        "top",
        "顶端；顶部"
      ],
      [
        "welcome",
        "欢迎"
      ],
      [
        "dress",
        "穿衣服"
      ],
      [
        "dress up",
        "穿上盛装"
      ],
      [
        "tomato",
        "番茄；西红柿"
      ],
      [
        "yesterday",
        "昨天"
      ],
      [
        "shop",
        "商店；购物"
      ],
      [
        "candy",
        "糖果；一块糖"
      ],
      [
        "tomorrow",
        "明天"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-6a-u6",
    "name": "六年级上册 Unit 6 (Chinese festivals)",
    "grade": "小学",
    "unit": "六年级上册 · Unit 6 Chinese festivals",
    "pairs": [
      [
        "put up",
        "张贴"
      ],
      [
        "sea",
        "海洋"
      ],
      [
        "wake",
        "醒"
      ],
      [
        "wake up",
        "醒来"
      ],
      [
        "door",
        "门"
      ],
      [
        "woman",
        "成年女子（复数women）"
      ],
      [
        "busy",
        "忙碌的"
      ],
      [
        "lion",
        "狮"
      ],
      [
        "visit",
        "拜访"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-6b-u1",
    "name": "六年级下册 Unit 1 (Sports)",
    "grade": "小学",
    "unit": "六年级下册 · Unit 1 Sports",
    "pairs": [
      [
        "sport",
        "运动"
      ],
      [
        "football",
        "足球"
      ],
      [
        "any",
        "任一；一些"
      ],
      [
        "some",
        "一些"
      ],
      [
        "wear",
        "穿"
      ],
      [
        "or",
        "或者；还是"
      ],
      [
        "basketball",
        "篮球"
      ],
      [
        "try",
        "试；尝试"
      ],
      [
        "heavy",
        "重的"
      ],
      [
        "difficult",
        "困难的；费力的"
      ],
      [
        "easy",
        "容易的"
      ],
      [
        "hand",
        "手"
      ],
      [
        "game",
        "比赛；游戏"
      ],
      [
        "ask",
        "问"
      ],
      [
        "very",
        "很；非常"
      ],
      [
        "answer",
        "回答；答案"
      ],
      [
        "policeman",
        "警察"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-6b-u2",
    "name": "六年级下册 Unit 2 (Good Health to You!)",
    "grade": "小学",
    "unit": "六年级下册 · Unit 2 Good Health to You!",
    "pairs": [
      [
        "healthy",
        "健康的"
      ],
      [
        "strong",
        "强壮的；有力的"
      ],
      [
        "before",
        "在……之前"
      ],
      [
        "after",
        "在……之后"
      ],
      [
        "bad",
        "有害的；糟糕的"
      ],
      [
        "next",
        "紧接着；下一个的"
      ],
      [
        "often",
        "常常；经常"
      ],
      [
        "exercise",
        "锻炼；练习"
      ],
      [
        "minute",
        "分(钟)"
      ],
      [
        "hour",
        "小时"
      ],
      [
        "high",
        "高；高的；在高处"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-6b-u3",
    "name": "六年级下册 Unit 3 (What Will You Do This Summer?)",
    "grade": "小学",
    "unit": "六年级下册 · Unit 3 What Will You Do This Summer?",
    "pairs": [
      [
        "fan",
        "风扇；扇子；扇"
      ],
      [
        "close",
        "关；关闭；合上"
      ],
      [
        "angry",
        "发怒的；生气的"
      ],
      [
        "lake",
        "湖"
      ],
      [
        "swim",
        "游泳(过去式为swam)"
      ],
      [
        "ship",
        "船；舰"
      ],
      [
        "visit",
        "拜访；参观"
      ],
      [
        "clever",
        "聪明的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-6b-u4",
    "name": "六年级下册 Unit 4 (Li Ming Comes Home)",
    "grade": "小学",
    "unit": "六年级下册 · Unit 4 Li Ming Comes Home",
    "pairs": [
      [
        "find",
        "发现，找到(过去式为found)"
      ],
      [
        "get",
        "开始；得到(过去式为got)"
      ],
      [
        "party",
        "聚会；晚会"
      ],
      [
        "tell",
        "告诉；讲述"
      ],
      [
        "begin",
        "开始"
      ],
      [
        "late",
        "晚的；迟到的"
      ],
      [
        "early",
        "早的；早到的"
      ],
      [
        "cake",
        "蛋糕"
      ],
      [
        "every",
        "每个(人或物)"
      ],
      [
        "all",
        "全部；所有的"
      ],
      [
        "good-bye",
        "再见"
      ],
      [
        "hear",
        "听见；听到"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7a-u1",
    "name": "七年级上册 Unit 1 (New school, new beginning!)",
    "grade": "初中",
    "unit": "七年级上册 · Unit 1 New school, new beginning!",
    "pairs": [
      [
        "same",
        "adj. 相同的；同一的"
      ],
      [
        "everyone",
        "pron. 每人；人人"
      ],
      [
        "around",
        "adv. 四周；大约；prep. 围绕；到处"
      ],
      [
        "building",
        "n. 楼房；建筑物"
      ],
      [
        "borrow",
        "v. 借；借用"
      ],
      [
        "lab",
        "n. （=laboratory）实验室"
      ],
      [
        "together",
        "adv. 一起；共同"
      ],
      [
        "join",
        "v. 加入；参加；连接"
      ],
      [
        "fun",
        "n. 乐趣；玩笑；adj. 有趣的"
      ],
      [
        "date",
        "n. 日期；约会"
      ],
      [
        "p.m.",
        "abbr. 下午；午后"
      ],
      [
        "grade",
        "n. 年级；等级；程度"
      ],
      [
        "other",
        "adj. & pron. 另外；其他"
      ],
      [
        "enjoy",
        "v. 喜爱；欣赏；享受"
      ],
      [
        "language",
        "n. 语言"
      ],
      [
        "culture",
        "n. 文化，文明"
      ],
      [
        "both",
        "det. & pron. ……和……都；两个都"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7a-u2",
    "name": "七年级上册 Unit 2 (Learning English is fun!)",
    "grade": "初中",
    "unit": "七年级上册 · Unit 2 Learning English is fun!",
    "pairs": [
      [
        "amazing",
        "adj. 令人惊奇的"
      ],
      [
        "true",
        "adj. 确实的；真正的"
      ],
      [
        "tip",
        "n. 提示；指点；端；小费"
      ],
      [
        "example",
        "n. 例子；典型( Ⅰ )"
      ],
      [
        "meaning",
        "n. 意义；含义"
      ],
      [
        "mean",
        "v. 意思是；意味着"
      ],
      [
        "more",
        "det. & pron. 更多的；adv. 更；更多"
      ],
      [
        "only",
        "adv. 只有；仅仅；adj. 唯一的；仅有的"
      ],
      [
        "than",
        "prep. & conj. 比"
      ],
      [
        "million",
        "num. 一百万"
      ],
      [
        "level",
        "n. 水平；标准；级别"
      ],
      [
        "therein",
        "adv. 在那里，在其中"
      ],
      [
        "even",
        "adv. 甚至"
      ],
      [
        "need",
        "v. & n. 需要；必需"
      ],
      [
        "phrase",
        "n. 短语；词组"
      ],
      [
        "piece",
        "n. 片；碎片；一件"
      ],
      [
        "sentence",
        "n. 句子"
      ],
      [
        "quick",
        "adj. 快的；迅速的"
      ],
      [
        "fox",
        "n. 狐狸"
      ],
      [
        "lazy",
        "adj. 懒惰的"
      ],
      [
        "fact",
        "n. 事实；现实"
      ],
      [
        "would",
        "aux. 愿意"
      ],
      [
        "pot",
        "n. 锅"
      ],
      [
        "cabbage",
        "n. 卷心菜；洋白菜"
      ],
      [
        "eggplant",
        "n. 茄子"
      ],
      [
        "mushroom",
        "n. 蘑菇"
      ],
      [
        "maybe",
        "adv. 大概，也许，可能"
      ],
      [
        "tofu",
        "n. 豆腐"
      ],
      [
        "correct",
        "adj. 正确的；合适的"
      ],
      [
        "line",
        "n. 歌词；字行；线；路线"
      ],
      [
        "feeling",
        "n. 感觉；想法；态度"
      ],
      [
        "sick",
        "adj. 生病的；厌恶的"
      ],
      [
        "scared",
        "adj. 害怕；担心"
      ],
      [
        "ocean",
        "n. 海洋；大海"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7a-u3",
    "name": "七年级上册 Unit 3 (All about me)",
    "grade": "初中",
    "unit": "七年级上册 · Unit 3 All about me",
    "pairs": [
      [
        "metre",
        "n. 米"
      ],
      [
        "camera",
        "n. 照相机；摄像机"
      ],
      [
        "smell",
        "v. 嗅，闻（气味）"
      ],
      [
        "slim",
        "adj. 纤细的；苗条的"
      ],
      [
        "neck",
        "n. 脖子；颈"
      ],
      [
        "housework",
        "n. 家务劳动"
      ],
      [
        "finger",
        "n. 手指"
      ],
      [
        "player",
        "n. 运动员；参赛选手"
      ],
      [
        "homework",
        "n. 家庭作业"
      ],
      [
        "matter",
        "n. 事情；问题；物质"
      ],
      [
        "cough",
        "v. 咳嗽"
      ],
      [
        "headache",
        "n. 头痛"
      ],
      [
        "fever",
        "n. 发烧；发热；狂热"
      ],
      [
        "medicine",
        "n. 药；医学"
      ],
      [
        "rest",
        "n. 休息时间；剩余部分；v. 休息；放松"
      ],
      [
        "average",
        "adj. 平均的；普通的"
      ],
      [
        "height",
        "n. （人或物的）身高；高度"
      ],
      [
        "blond",
        "adj. 金黄色的"
      ],
      [
        "different",
        "adj. 不同的"
      ],
      [
        "saying",
        "n. 格言；警句"
      ],
      [
        "hobby",
        "n. 业余爱好"
      ],
      [
        "as",
        "prep. 像；如同；作为"
      ],
      [
        "chess",
        "n. 国际象棋"
      ],
      [
        "creative",
        "adj. 创造性的"
      ],
      [
        "useful",
        "adj. 有用的"
      ],
      [
        "club",
        "n. 俱乐部；社团"
      ],
      [
        "weekend",
        "n. 周末"
      ],
      [
        "match",
        "n. 比赛；火柴；v. 相配；匹敌"
      ],
      [
        "discuss",
        "v. 讨论；谈论"
      ],
      [
        "skill",
        "n. 技巧；技艺；技能"
      ],
      [
        "life",
        "n. （pl. lives）生活；生命"
      ],
      [
        "without",
        "prep. 没有"
      ],
      [
        "just",
        "adv. 正好；仅仅是"
      ],
      [
        "salt",
        "n. 盐；食盐"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7a-u4",
    "name": "七年级上册 Unit 4 (My family)",
    "grade": "初中",
    "unit": "七年级上册 · Unit 4 My family",
    "pairs": [
      [
        "member",
        "n. 成员"
      ],
      [
        "handsome",
        "adj. 英俊的"
      ],
      [
        "everything",
        "pron. 一切"
      ],
      [
        "lady",
        "n. 女士"
      ],
      [
        "ready",
        "adj. 准备好"
      ],
      [
        "grandparent",
        "n. 祖父；祖母；外祖父；外祖母"
      ],
      [
        "outdoors",
        "adv. 在户外；在野外；n. 野外；郊外"
      ],
      [
        "picnic",
        "n. 野餐"
      ],
      [
        "cookie",
        "n. 曲奇饼"
      ],
      [
        "salad",
        "n. 沙拉"
      ],
      [
        "tablecloth",
        "n. 桌布"
      ],
      [
        "sandwich",
        "n. 三明治"
      ],
      [
        "steal",
        "v. 偷；窃取"
      ],
      [
        "paint",
        "v. 用颜料画；n. 油漆；绘画颜料"
      ],
      [
        "special",
        "adj. 特别的；特殊的"
      ],
      [
        "laugh",
        "v. 笑；大笑；n. 笑声"
      ],
      [
        "present",
        "n. 礼物；礼品"
      ],
      [
        "smile",
        "v. & n. 微笑；笑"
      ],
      [
        "away",
        "adv. 去别处；离开"
      ],
      [
        "set",
        "v. 放置；设置"
      ],
      [
        "point",
        "v. 指向；瞄准；n. 要点；观点"
      ],
      [
        "secret",
        "n. 秘密；诀窍；奥妙"
      ],
      [
        "end",
        "n. & v. 结束；末端"
      ],
      [
        "finally",
        "adv. 终于；最终"
      ],
      [
        "tiny",
        "adj. 微小的；极小的"
      ],
      [
        "crayon",
        "n. 蜡笔"
      ],
      [
        "cover",
        "n. 封皮；覆盖物；v. 遮盖；覆盖"
      ],
      [
        "something",
        "pron. 某物；某事"
      ],
      [
        "rose",
        "n. 玫瑰花；蔷薇花"
      ],
      [
        "sky",
        "n. 天；天空"
      ],
      [
        "poem",
        "n. 诗"
      ],
      [
        "riddle",
        "n. 谜；谜语"
      ],
      [
        "soft",
        "adj. 软的；细滑的；柔和的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7a-u5",
    "name": "七年级上册 Unit 5 (Animal friends)",
    "grade": "初中",
    "unit": "七年级上册 · Unit 5 Animal friends",
    "pairs": [
      [
        "sofa",
        "n. 长沙发"
      ],
      [
        "business",
        "n. 商务；商业"
      ],
      [
        "donut",
        "n. 甜甜圈"
      ],
      [
        "pity",
        "n. 可惜；遗憾；同情"
      ],
      [
        "friendly",
        "adj. 友好的"
      ],
      [
        "loyal",
        "adj. 忠诚的；忠实的"
      ],
      [
        "rhino",
        "n. 犀牛"
      ],
      [
        "egret",
        "n. 鹭"
      ],
      [
        "team",
        "n. 队；组"
      ],
      [
        "each",
        "pron. & det. 各自；每个"
      ],
      [
        "skin",
        "n. 毛皮；皮肤；皮"
      ],
      [
        "stay",
        "v. 保持；待；暂住"
      ],
      [
        "sound",
        "n. 声音；响声；v. 听起来好像"
      ],
      [
        "dangerous",
        "adj. 有危险的"
      ],
      [
        "thing",
        "n. 事情；东西"
      ],
      [
        "nearby",
        "adv. 在附近；不远；adj. 附近的；邻近的"
      ],
      [
        "scare",
        "v. 惊吓；使害怕"
      ],
      [
        "insect",
        "n. 昆虫"
      ],
      [
        "cheese",
        "n. 奶酪"
      ],
      [
        "butter",
        "n. 黄油；奶油"
      ],
      [
        "feed",
        "v. 喂养；饲养"
      ],
      [
        "sign",
        "n. 标牌；标志；迹象；v. 署名；签字；打手势"
      ],
      [
        "giraffe",
        "n. 长颈鹿"
      ],
      [
        "bamboo",
        "n. 竹；竹子"
      ],
      [
        "instead",
        "adv. 代替；反而"
      ],
      [
        "carrot",
        "n. 胡萝卜"
      ],
      [
        "funny",
        "adj. 滑稽的；好笑的"
      ],
      [
        "dinosaur",
        "n. 恐龙"
      ],
      [
        "report",
        "n. & v. 报告；报道"
      ],
      [
        "fat",
        "adj. 肥的；肥胖的"
      ],
      [
        "hairy",
        "adj. 多毛的"
      ],
      [
        "most",
        "pron. & det. 大多数；最多；adv. 最；最多；非常"
      ],
      [
        "climb",
        "v. 爬；攀登"
      ],
      [
        "grey",
        "adj. & n. 灰色（的）"
      ],
      [
        "group",
        "n. 群；组"
      ],
      [
        "leaf",
        "n. （pl. leaves）叶子"
      ],
      [
        "usually",
        "adv. 通常地"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7a-u6",
    "name": "七年级上册 Unit 6 (Let's go!)",
    "grade": "初中",
    "unit": "七年级上册 · Unit 6 Let's go!",
    "pairs": [
      [
        "bookstore",
        "n. 书店"
      ],
      [
        "underground",
        "n. 地铁"
      ],
      [
        "station",
        "n. 站；车站"
      ],
      [
        "direction",
        "n. 方位；指导"
      ],
      [
        "excuse",
        "v. 原谅；宽恕；n. 借口；理由"
      ],
      [
        "madam",
        "n. 女士；夫人"
      ],
      [
        "east",
        "adj. 东方的；向东的；n. 东；东方；东边"
      ],
      [
        "road",
        "n. 路；方法"
      ],
      [
        "traffic",
        "n. 交通；运输"
      ],
      [
        "museum",
        "n. 博物馆"
      ],
      [
        "straight",
        "adv. 径直；直接；坦率地；adj. 直的；准的"
      ],
      [
        "ancient",
        "adj. 古代的；古老的"
      ],
      [
        "hall",
        "n. 大厅；礼堂；门厅"
      ],
      [
        "history",
        "n. 历史；历史课"
      ],
      [
        "gentleman",
        "n. （称呼或指男子，尤其是不认识的）先生"
      ],
      [
        "clerk",
        "n. 接待员；职员；售货员"
      ],
      [
        "stair",
        "n. 楼梯；梯级"
      ],
      [
        "pass",
        "v. 走过；沿某方向前进"
      ],
      [
        "miss",
        "v. 错过；思念"
      ],
      [
        "jade",
        "n. 玉；玉制品"
      ],
      [
        "dragon",
        "n. 龙"
      ],
      [
        "second",
        "n. 秒（时间单位）"
      ],
      [
        "shopping",
        "n. 购物"
      ],
      [
        "list",
        "n. 清单；名单；v. 列举；列清单"
      ],
      [
        "lamp",
        "n. 灯"
      ],
      [
        "pear",
        "n. 梨"
      ],
      [
        "strawberry",
        "n. 草莓"
      ],
      [
        "watermelon",
        "n. 西瓜"
      ],
      [
        "storybook",
        "n. 儿童故事书"
      ],
      [
        "chocolate",
        "n. 巧克力"
      ],
      [
        "checkout",
        "n. （超市的）付款台"
      ],
      [
        "lunchtime",
        "n. 午餐时间"
      ],
      [
        "restaurant",
        "n. 餐馆"
      ],
      [
        "waitress",
        "n. 女服务员"
      ],
      [
        "dumpling",
        "n. 饺子"
      ],
      [
        "order",
        "v. 点餐；命令；订购；n. 顺序；秩序；命令"
      ],
      [
        "cell",
        "n. 小隔室；细胞"
      ],
      [
        "code",
        "n. 密码；行为规范"
      ],
      [
        "pleasure",
        "n. 乐事；快乐"
      ],
      [
        "menu",
        "n. 菜单"
      ],
      [
        "bowl",
        "n. 碗"
      ],
      [
        "beef",
        "n. 牛肉"
      ],
      [
        "problem",
        "n. 难题；困难"
      ],
      [
        "snack",
        "n. 点心；小吃；快餐"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7a-u7",
    "name": "七年级上册 Unit 7 (Days and months)",
    "grade": "初中",
    "unit": "七年级上册 · Unit 7 Days and months",
    "pairs": [
      [
        "smart",
        "adj. 智能的；聪明的"
      ],
      [
        "topic",
        "n. 话题；题目"
      ],
      [
        "really",
        "adv. 真正地；确实"
      ],
      [
        "foggy",
        "adj. 有雾的"
      ],
      [
        "fog",
        "n. 雾"
      ],
      [
        "clear",
        "v. 放晴；变明朗；adj. 无云（或雾）的"
      ],
      [
        "noon",
        "n. 中午；正午"
      ],
      [
        "camp",
        "v. 野营"
      ],
      [
        "tent",
        "n. 帐篷；帐棚"
      ],
      [
        "lunar",
        "adj. 农历的；月亮的"
      ],
      [
        "calendar",
        "n. 日历；挂历"
      ],
      [
        "festival",
        "n. 节日"
      ],
      [
        "temperature",
        "n. 温度"
      ],
      [
        "drop",
        "v. 降低；（使）落下；n. 水滴；下降"
      ],
      [
        "degree",
        "n. 度；程度；学位"
      ],
      [
        "below",
        "prep. 低于；在……下面"
      ],
      [
        "into",
        "prep. 到……里"
      ],
      [
        "snowman",
        "n.（pl. snowmen）雪人"
      ],
      [
        "snowball",
        "n. 雪球"
      ],
      [
        "fight",
        "n. 打斗；斗争；v. 打仗；极力反对"
      ],
      [
        "skate",
        "v. 滑冰"
      ],
      [
        "ski",
        "v. 滑雪"
      ],
      [
        "castle",
        "n. 城堡"
      ],
      [
        "cartoon",
        "n. 动画片；漫画"
      ],
      [
        "sculpture",
        "n. 雕像；雕塑品"
      ],
      [
        "activity",
        "n. 活动；活跃"
      ],
      [
        "offer",
        "v. 提供；提出"
      ],
      [
        "experience",
        "n. & v. 经历；体验"
      ],
      [
        "notebook",
        "n. 笔记本；笔记本电脑"
      ],
      [
        "forget",
        "v. 忘记；遗忘"
      ],
      [
        "mark",
        "v. 做记号；做标记；n. 污点；记号；分数"
      ],
      [
        "important",
        "adj. 重要的"
      ],
      [
        "Christmas",
        "n. 圣诞节"
      ],
      [
        "such",
        "det. & pron. 如此（的）；（指上文）这样（的）"
      ],
      [
        "snowy",
        "adj. 下雪多的"
      ],
      [
        "hers",
        "pron. 她的；属于她的"
      ],
      [
        "during",
        "prep. 在……的期间"
      ],
      [
        "probably",
        "adv. 或许；大概"
      ],
      [
        "volleyball",
        "n. 排球"
      ],
      [
        "sand",
        "n. 沙滩；沙子"
      ],
      [
        "tide",
        "n. 潮汐；潮；趋势"
      ],
      [
        "hope",
        "v. & n. 希望，期望"
      ],
      [
        "plan",
        "n. 计划；方案；v. 计划；打算；安排"
      ],
      [
        "merry",
        "adj. 愉快的；高兴的"
      ],
      [
        "yours",
        "pron. 你的；你们的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7a-u8",
    "name": "七年级上册 Unit 8 (Knowing the world)",
    "grade": "初中",
    "unit": "七年级上册 · Unit 8 Knowing the world",
    "pairs": [
      [
        "invite",
        "v. 邀请；请求"
      ],
      [
        "suppose",
        "v. 认为；假定；设想"
      ],
      [
        "country",
        "n. 国；国家"
      ],
      [
        "known",
        "adj. 知名的；已知的"
      ],
      [
        "baguette",
        "n. （法国）脆皮白面包棒"
      ],
      [
        "yummy",
        "adj. 很好吃的"
      ],
      [
        "beet",
        "n. 甜菜；糖萝卜"
      ],
      [
        "popular",
        "adj. 流行的；广受欢迎的；大众的"
      ],
      [
        "tasty",
        "adj. 美味的；可口的"
      ],
      [
        "pie",
        "n. 馅饼；派"
      ],
      [
        "sweet",
        "adj. 甜的；可爱的；n. 甜食；糖果"
      ],
      [
        "normal",
        "adj. 正常的；典型的"
      ],
      [
        "meal",
        "n. 一顿饭"
      ],
      [
        "dessert",
        "n. （饭后）甜点，甜食"
      ],
      [
        "chip",
        "n. 炸薯条"
      ],
      [
        "rich",
        "adj. 丰富多彩的；富有的"
      ],
      [
        "capital",
        "n. 首都；资金"
      ],
      [
        "across",
        "prep. 横过；遍及；adv. 横过"
      ],
      [
        "large",
        "adj. 大的；众多的"
      ],
      [
        "area",
        "n. 面积；地区；领域"
      ],
      [
        "Russian",
        "n. 俄语；俄罗斯人；adj. 俄罗斯的"
      ],
      [
        "national",
        "adj. 国家的"
      ],
      [
        "south",
        "n. 南；南方；adj. 南方的；向南的"
      ],
      [
        "southern",
        "adj. 南方的"
      ],
      [
        "African",
        "adj. 非洲的；n. 非洲人"
      ],
      [
        "north",
        "adj. 北方的；向北的；n. 北；北方"
      ],
      [
        "American",
        "adj. 美洲的；美国的；n. 美洲人；美国人"
      ],
      [
        "buffalo",
        "n. 水牛"
      ],
      [
        "landscape",
        "n. 风景；景色"
      ],
      [
        "mountain",
        "n. 山；山脉"
      ],
      [
        "forest",
        "n. 森林"
      ],
      [
        "waterfall",
        "n. 瀑布"
      ],
      [
        "desert",
        "n. 沙漠；荒原"
      ],
      [
        "kilometre",
        "n. 千米；公里"
      ],
      [
        "tour",
        "v. 旅行；n. 旅游；观光"
      ],
      [
        "fall",
        "n. 瀑布；下落；失败；v. 下落；跌倒；被打败"
      ],
      [
        "exciting",
        "adj. 使人激动的；令人兴奋的"
      ],
      [
        "dry",
        "adj. 干的；干燥的；口渴的；v. （使）变干"
      ],
      [
        "rainfall",
        "n. 降雨量；下雨"
      ],
      [
        "ride",
        "v. 骑；乘坐"
      ],
      [
        "camel",
        "n. 骆驼"
      ],
      [
        "through",
        "prep. 穿过；直至；凭借；adv. 通过"
      ],
      [
        "rainforest",
        "n.（热带）雨林"
      ],
      [
        "foreign",
        "adj. 外国的"
      ],
      [
        "video",
        "n. 视频；录像"
      ],
      [
        "guess",
        "v. 猜测；估计；n. 猜测；猜想"
      ],
      [
        "T-shirt",
        "n. T 恤衫"
      ],
      [
        "heavily",
        "adv. 大量地；沉重地"
      ],
      [
        "scarf",
        "n. 围巾"
      ],
      [
        "glove",
        "n. （分手指的）手套"
      ],
      [
        "boot",
        "n. 靴子"
      ],
      [
        "indeed",
        "adv. 的确；真正地"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7b-u1",
    "name": "七年级下册 Unit 1 (A trip to the Silk Road)",
    "grade": "初中",
    "unit": "七年级下册 · Unit 1 A trip to the Silk Road",
    "pairs": [
      [
        "silk",
        "n. 丝绸；（蚕）丝"
      ],
      [
        "term",
        "n. 学期；术语"
      ],
      [
        "along",
        "prep. 沿着；顺着"
      ],
      [
        "lead",
        "v. 领路；导致"
      ],
      [
        "trip",
        "n. 旅行"
      ],
      [
        "note",
        "n. 正式文件；记录；注释；v. 注意；指出"
      ],
      [
        "chance",
        "n. 机会；可能性；风险"
      ],
      [
        "news",
        "n. 消息；新闻"
      ],
      [
        "classmate",
        "n. 同学"
      ],
      [
        "start",
        "v. 起程；开始；着手；启动；n. 开端；开始"
      ],
      [
        "warrior",
        "n. （尤指旧时的）武士；勇士；斗士"
      ],
      [
        "dream",
        "n. 梦想；梦；v. 做梦；梦见"
      ],
      [
        "forward",
        "adv. 向将来；adj. 向前的"
      ],
      [
        "cave",
        "n. 山洞；洞穴"
      ],
      [
        "painting",
        "n. 绘画；油画"
      ],
      [
        "enough",
        "det. 足够的；充足的；adv. 足够地；相当"
      ],
      [
        "part",
        "n. 部分；角色；零件；v. 分开；分离"
      ],
      [
        "drum",
        "n. 鼓"
      ],
      [
        "tower",
        "n. 塔；高架子"
      ],
      [
        "bell",
        "n. 钟（声）；铃（声）"
      ],
      [
        "later",
        "adv. 随后；后来；adj. 后来的；以后的"
      ],
      [
        "wild",
        "adj. 野生的；荒凉的"
      ],
      [
        "goose",
        "n. (pl. geese) 鹅；鹅肉"
      ],
      [
        "pagoda",
        "n. 佛塔"
      ],
      [
        "delicious",
        "adj. 美味的；可口的"
      ],
      [
        "dish",
        "n. 菜肴；盘；盘状物"
      ],
      [
        "bridge",
        "n. 桥"
      ],
      [
        "main",
        "adj. 主要的；最重要的"
      ],
      [
        "discover",
        "v. 发现；发觉"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7b-u2",
    "name": "七年级下册 Unit 2 (School life)",
    "grade": "初中",
    "unit": "七年级下册 · Unit 2 School life",
    "pairs": [
      [
        "almost",
        "adv. 差不多；几乎"
      ],
      [
        "geography",
        "n. 地理（学）"
      ],
      [
        "twice",
        "adv. 两次；两倍"
      ],
      [
        "social",
        "adj. 社会的；社交的"
      ],
      [
        "shop",
        "n. 手艺课（学校科目）；商店；v. 购物"
      ],
      [
        "success",
        "n. 成功的人（或事物）"
      ],
      [
        "event",
        "n. 比赛项目；大事"
      ],
      [
        "high",
        "adj. 高的；上层的"
      ],
      [
        "throw",
        "v. & n. 投；扔"
      ],
      [
        "winner",
        "n. 优胜者；成功者"
      ],
      [
        "champion",
        "n. 冠军；拥护者"
      ],
      [
        "teammate",
        "n. 同队队员"
      ],
      [
        "village",
        "n. 村庄；村民"
      ],
      [
        "education",
        "n. 教育"
      ],
      [
        "difference",
        "n. 差别；差异"
      ],
      [
        "yourself",
        "pron. (pl. yourselves) 你自己；你们自己"
      ],
      [
        "anyone",
        "pron. 任何人"
      ],
      [
        "possible",
        "adj. 可能存在的"
      ],
      [
        "future",
        "n. 将来；前景；前途；adj. 将来的"
      ],
      [
        "monitor",
        "n. 班长；课代表；v. 监视；检查"
      ],
      [
        "primary",
        "adj. 小学教育的；主要的；基本的"
      ],
      [
        "choose",
        "v. 选择；挑选；选取"
      ],
      [
        "better",
        "adj. 更好的（good 的比较级）；adv. 更好（well 的比较级）"
      ],
      [
        "junior",
        "n. 青少年"
      ],
      [
        "progress",
        "n. 进步；进展"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7b-u3",
    "name": "七年级下册 Unit 3 (After-school activities)",
    "grade": "初中",
    "unit": "七年级下册 · Unit 3 After-school activities",
    "pairs": [
      [
        "practice",
        "v. 练习；训练；n. 练习；实践；惯例"
      ],
      [
        "teach",
        "v. 教；讲授；教导"
      ],
      [
        "nothing",
        "pron. 没有什么；没有一件东西"
      ],
      [
        "tonight",
        "adv. 在今晚；在今夜；n. 今夜；今晚"
      ],
      [
        "countryside",
        "n. 乡村"
      ],
      [
        "pick",
        "v. 摘；采；选择"
      ],
      [
        "afraid",
        "adj. 害怕；担心"
      ],
      [
        "quickly",
        "adv. 很快地；迅速地"
      ],
      [
        "survey",
        "n. 民意调查；v. （对……）做民意调查"
      ],
      [
        "relax",
        "v. 放松；（使）冷静"
      ],
      [
        "seldom",
        "adv. 不常；很少"
      ],
      [
        "mind",
        "n. 思考能力；头脑；心思；v. 介意；注意"
      ],
      [
        "active",
        "adj. 活跃的；积极的；起作用的"
      ],
      [
        "instrument",
        "n. 乐器；器具"
      ],
      [
        "still",
        "adj. 安静的；静止的；adv. 仍然；更"
      ],
      [
        "inside",
        "adv. 在（或向）里面；prep. 在……内"
      ],
      [
        "anywhere",
        "adv. 在任何地方"
      ],
      [
        "earphone",
        "n. 耳机；听筒"
      ],
      [
        "bored",
        "adj. 厌倦的；烦闷的"
      ],
      [
        "acting",
        "n. 表演；演艺业"
      ],
      [
        "improve",
        "v. 改善；改进"
      ],
      [
        "role-play",
        "n. 角色扮演"
      ],
      [
        "act",
        "v. 扮演（戏剧、电影中的角色）；行动；起作用"
      ],
      [
        "theatre",
        "n. 剧场；电影院"
      ],
      [
        "if",
        "conj. 如果；当；是否；即使"
      ],
      [
        "fill",
        "v. 填满；装满；（使）充满"
      ],
      [
        "form",
        "n. 表格；形式；类型；v. 组成；产生"
      ],
      [
        "weekday",
        "n. 周工作日"
      ],
      [
        "shape",
        "n. 外形；形状；情况；v. 塑造；影响……的发展"
      ],
      [
        "gym",
        "n. 体育馆；健身房"
      ],
      [
        "pool",
        "n. 游泳池；水塘"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7b-u4",
    "name": "七年级下册 Unit 4 (My friends)",
    "grade": "初中",
    "unit": "七年级下册 · Unit 4 My friends",
    "pairs": [
      [
        "chalk",
        "n. 粉笔"
      ],
      [
        "self",
        "n. （指一个人）自己；自我"
      ],
      [
        "interest",
        "n. 兴趣；趣味；利益"
      ],
      [
        "agree",
        "v. 同意；赞成；商定"
      ],
      [
        "care",
        "v. 关心；关注；担忧；n. 照顾；小心；忧虑"
      ],
      [
        "understand",
        "v. 理解；谅解"
      ],
      [
        "friendship",
        "n. 友谊；友好"
      ],
      [
        "argument",
        "n. 争论；争吵"
      ],
      [
        "hit",
        "v. （用手或器具）击，打"
      ],
      [
        "decide",
        "v. 决定；选定"
      ],
      [
        "bath",
        "n. 洗浴；浴缸"
      ],
      [
        "sudden",
        "adj. 突然的"
      ],
      [
        "could",
        "modal v. 能"
      ],
      [
        "trouble",
        "n. 困难；麻烦；问题；v. 使苦恼；使忧虑"
      ],
      [
        "breathe",
        "v. 呼吸；呼出"
      ],
      [
        "luckily",
        "adv. 幸运地"
      ],
      [
        "save",
        "v. 救；挽救；储蓄；保存"
      ],
      [
        "flat",
        "adj. 平滑的；平坦的；n. 公寓"
      ],
      [
        "stone",
        "n. 石头；石块"
      ],
      [
        "someone",
        "pron. 某人"
      ],
      [
        "hurtful",
        "adj. 伤感情的"
      ],
      [
        "wind",
        "n. 风；气流"
      ],
      [
        "blow",
        "v. 吹；破裂；n. 猛击；打击"
      ],
      [
        "erase",
        "v. 清除；擦掉；抹去"
      ],
      [
        "terrible",
        "adj. 可怕的；非常严重的"
      ],
      [
        "happen",
        "v. （尤指偶然）发生；（作为结果）出现；碰巧"
      ],
      [
        "lose",
        "v. 失去；遗失"
      ],
      [
        "donate",
        "v. 捐赠；赠送；捐献"
      ],
      [
        "lucky",
        "adj. 幸运的；有好运的"
      ],
      [
        "raise",
        "v. 筹募；提升；养育"
      ],
      [
        "change",
        "v. 变化；改变；交换；n. 变化；替代"
      ],
      [
        "shy",
        "adj. 羞怯的；胆小的"
      ],
      [
        "once",
        "adv. 曾经；一次；conj. 一旦；一……就"
      ],
      [
        "lonely",
        "adj. 孤独的；偏僻的"
      ],
      [
        "develop",
        "v. 发展；开发；研制"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7b-u5",
    "name": "七年级下册 Unit 5 (Our neighbourhood)",
    "grade": "初中",
    "unit": "七年级下册 · Unit 5 Our neighbourhood",
    "pairs": [
      [
        "neighbourhood",
        "n. 街区；城区"
      ],
      [
        "neighbour",
        "n. 邻居；邻国"
      ],
      [
        "seem",
        "v. 似乎；看来"
      ],
      [
        "everywhere",
        "adv. & pron. 处处；到处；所有地方"
      ],
      [
        "square",
        "n. 广场；正方形；平方；adj. 正方形的"
      ],
      [
        "deal",
        "n. 协议；（尤指）交易；大量"
      ],
      [
        "project",
        "n. 专题研究；项目"
      ],
      [
        "interview",
        "v. 采访；面试；n. 面试；访谈"
      ],
      [
        "tailor",
        "n. 裁缝"
      ],
      [
        "another",
        "det. & pron. 又一；另一"
      ],
      [
        "bakery",
        "n. 面包店"
      ],
      [
        "full",
        "adj. 充满的；丰富的；完整的"
      ],
      [
        "treat",
        "n. 款待；乐事；v. 款待；治疗"
      ],
      [
        "a.m.",
        "abbr. 上午"
      ],
      [
        "polite",
        "adj. 有礼貌的；客气的"
      ],
      [
        "grocery",
        "n. 食品杂货店"
      ],
      [
        "store",
        "n. 商店；仓库；贮存物；v. 贮存；保存"
      ],
      [
        "clothing",
        "n. 衣服；服装"
      ],
      [
        "town",
        "n. 镇；城镇；市镇"
      ],
      [
        "snake",
        "v. 蛇行；蜿蜒伸展；n. 蛇"
      ],
      [
        "simple",
        "adj. 简单的；一般的"
      ],
      [
        "farming",
        "n. 务农"
      ],
      [
        "field",
        "n. 田地；领域；行业"
      ],
      [
        "hen",
        "n. 母鸡"
      ],
      [
        "circle",
        "n. 圆圈；圆"
      ],
      [
        "grow",
        "v. （使）生长；增加"
      ],
      [
        "own",
        "adj. & pron. 自己的；本人的；v. 拥有；承认"
      ],
      [
        "fresh",
        "adj. 新鲜的；清新的"
      ],
      [
        "knee",
        "n. 膝盖；膝部"
      ],
      [
        "lift",
        "n. 电梯；上升；v. （被）提起；提高"
      ],
      [
        "apartment",
        "n. 公寓套房"
      ],
      [
        "wide",
        "adj. 宽的；广泛的"
      ],
      [
        "narrow",
        "adj. 狭窄的；有限的；v. 缩小；变窄"
      ],
      [
        "past",
        "n. 过去；过去的经历；adj. 过去的；从前的"
      ],
      [
        "corner",
        "n. 街角；拐角"
      ],
      [
        "mall",
        "n. 商场"
      ],
      [
        "subway",
        "n. 地铁"
      ],
      [
        "railway",
        "n. 铁路"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7b-u6",
    "name": "七年级下册 Unit 6 (Being creative)",
    "grade": "初中",
    "unit": "七年级下册 · Unit 6 Being creative",
    "pairs": [
      [
        "wood",
        "n. 木料；木；木头"
      ],
      [
        "DIY",
        "n. 自己动手（do-it-yourself）"
      ],
      [
        "penguin",
        "n. 企鹅"
      ],
      [
        "human",
        "n. 人；adj. 人的"
      ],
      [
        "anything",
        "pron. 任何东西；任何事物"
      ],
      [
        "else",
        "adv. 别的；其他的；另外的"
      ],
      [
        "magic",
        "adj. 有魔力的；神奇的；n. 魔术；魔法"
      ],
      [
        "lively",
        "adj. 充满趣味的；生机勃勃的"
      ],
      [
        "scissors",
        "n. 剪刀"
      ],
      [
        "paper-cut",
        "n. 剪纸"
      ],
      [
        "luck",
        "n. 运气；幸运"
      ],
      [
        "happiness",
        "n. 幸福"
      ],
      [
        "imagination",
        "n. 想象力；想象；创造力"
      ],
      [
        "costume",
        "n. 服装；装束"
      ],
      [
        "clay",
        "n. 黏土；陶土"
      ],
      [
        "myself",
        "pron. 我自己；亲自"
      ],
      [
        "cloth",
        "n. 布；布料"
      ],
      [
        "ahead",
        "adv. 向前；领先；提前"
      ],
      [
        "king",
        "n. ……之王；君主；国王"
      ],
      [
        "ourselves",
        "pron. 我们自己"
      ],
      [
        "traditional",
        "adj. 传统的；习俗的；惯例的"
      ],
      [
        "pattern",
        "n. 图案；模型；模式"
      ],
      [
        "including",
        "prep. 包括……在内"
      ],
      [
        "express",
        "v. 表达；表示；代表"
      ],
      [
        "able",
        "adj. 能；有才能的"
      ],
      [
        "material",
        "n. 材料；布料；adj. 物质的"
      ],
      [
        "string",
        "n. 细绳；线；一串"
      ],
      [
        "stick",
        "n. 条状物；枝条；v. 插入；粘住"
      ],
      [
        "glue",
        "n. 胶；胶水"
      ],
      [
        "connect",
        "v. （使）连接；沟通"
      ],
      [
        "butterfly",
        "n. 蝴蝶；蝶泳"
      ],
      [
        "award",
        "n. 奖；奖品；奖金；v. 授予；判给"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7b-u7",
    "name": "七年级下册 Unit 7 (Ways to be healthy)",
    "grade": "初中",
    "unit": "七年级下册 · Unit 7 Ways to be healthy",
    "pairs": [
      [
        "surprising",
        "adj. 出人意料的；令人吃惊的；奇怪的"
      ],
      [
        "truth",
        "n. 事实；真相；真实"
      ],
      [
        "habit",
        "n. 习惯；习性"
      ],
      [
        "usual",
        "adj. 通常的；寻常的"
      ],
      [
        "health",
        "n. 健康；医疗"
      ],
      [
        "become",
        "v. 变成；开始变得"
      ],
      [
        "awful",
        "adj. 可怕的；很坏的"
      ],
      [
        "poor",
        "adj. 可怜的；贫穷的"
      ],
      [
        "balanced",
        "adj. 保持平衡的"
      ],
      [
        "diet",
        "n. 日常饮食；规定饮食；v. 节食"
      ],
      [
        "weight",
        "n. 重量；重物；重任；v. 使负重"
      ],
      [
        "couch",
        "n. 长沙发；长榻"
      ],
      [
        "arrive",
        "v. 到达；送到；发生"
      ],
      [
        "badminton",
        "n. 羽毛球运动"
      ],
      [
        "tennis",
        "n. 网球"
      ],
      [
        "refresh",
        "v. 使恢复精力；刷新"
      ],
      [
        "sleepy",
        "adj. 困倦的；安静的"
      ],
      [
        "spend",
        "v. 花（时间）；花（钱）；n. 花销；花费"
      ],
      [
        "brain",
        "n. 脑；智力；聪明的人"
      ],
      [
        "calm",
        "v. 使平静；使镇静；adj. 镇静的；沉着的"
      ],
      [
        "screen",
        "n. 屏幕；荧光屏"
      ],
      [
        "awake",
        "adj. 醒着；v. （使）醒来；唤起"
      ],
      [
        "bedtime",
        "n. 就寝时间"
      ],
      [
        "dark",
        "adj. 黑暗的；忧郁的；n. 黑暗；暗色"
      ],
      [
        "remember",
        "v. 记住；纪念"
      ],
      [
        "rise",
        "v. 起床；上升；n. 上升；增加"
      ],
      [
        "wealthy",
        "adj. 富有的"
      ],
      [
        "wise",
        "adj. 明智的；英明的"
      ],
      [
        "lifestyle",
        "n. 生活方式；工作方式"
      ],
      [
        "diary",
        "n. 日记；记事簿"
      ],
      [
        "build",
        "v. 建筑；建造"
      ],
      [
        "thanks",
        "n. 感谢"
      ],
      [
        "effort",
        "n. 努力；尽力；成就"
      ],
      [
        "physical",
        "adj. 身体的；物质的"
      ],
      [
        "include",
        "v. 包括；包含"
      ],
      [
        "plenty",
        "pron. 大量；充足；adv. 大量；非常"
      ],
      [
        "single",
        "adj. 单一的；单身的"
      ],
      [
        "pizza",
        "n. 比萨饼"
      ],
      [
        "less",
        "adv. 较少；较小"
      ],
      [
        "choice",
        "n. 选择；挑选；选择权"
      ],
      [
        "huge",
        "adj. 巨大的；极多的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-7b-u8",
    "name": "七年级下册 Unit 8 (I love nature!)",
    "grade": "初中",
    "unit": "七年级下册 · Unit 8 I love nature!",
    "pairs": [
      [
        "cycle",
        "n. 循环；自行车"
      ],
      [
        "soil",
        "n. 土壤；土地"
      ],
      [
        "carry",
        "v. 携带；拿；运送"
      ],
      [
        "garden",
        "v. 种植花木；n. 花园；庭园；园子"
      ],
      [
        "channel",
        "n. 电视台；方法"
      ],
      [
        "advice",
        "n. 建议；劝告；忠告"
      ],
      [
        "gardener",
        "n. 园丁"
      ],
      [
        "enjoyable",
        "adj. 令人愉快的；有乐趣的"
      ],
      [
        "dig",
        "v. 挖；寻找"
      ],
      [
        "website",
        "n. 网站"
      ],
      [
        "post",
        "v. 发布；寄；公布；n. 邮件；邮寄"
      ],
      [
        "journey",
        "n. 行程；旅行"
      ],
      [
        "police officer",
        "n. 警察"
      ],
      [
        "officer",
        "n. 警察；官员"
      ],
      [
        "protect",
        "v. 保护；防护"
      ],
      [
        "endangered",
        "adj. 濒临灭绝的；濒危的"
      ],
      [
        "professor",
        "n. 教授"
      ],
      [
        "university",
        "n. 大学"
      ],
      [
        "engineering",
        "n. 工程；工程学"
      ],
      [
        "development",
        "n. 发展；开发"
      ],
      [
        "however",
        "adv. 然而；无论如何；不管多么"
      ],
      [
        "provide",
        "v. 提供"
      ],
      [
        "protection",
        "n. 保护；防卫"
      ],
      [
        "giant",
        "adj. 巨大的；伟大的；n. 巨人；伟人"
      ],
      [
        "province",
        "n. 省份；领域"
      ],
      [
        "loss",
        "n. 丧失；损失；去世"
      ],
      [
        "wildlife",
        "n. 野生动物"
      ],
      [
        "naturally",
        "adv. 自然地；天然地；合理地"
      ],
      [
        "die",
        "v. 灭亡；死；死亡"
      ],
      [
        "expand",
        "v. 扩展；增加"
      ],
      [
        "housing",
        "n. 住房；住房供给"
      ],
      [
        "industry",
        "n. 工业；行业"
      ],
      [
        "harm",
        "v. & n. 损害；伤害"
      ],
      [
        "nearly",
        "adv. 差不多；几乎"
      ],
      [
        "risk",
        "n. 危险；风险；v. 冒……的危险"
      ],
      [
        "hunt",
        "v. 打猎；搜索；追捕"
      ],
      [
        "disease",
        "n. 病；疾病"
      ],
      [
        "southeast",
        "n. 东南；东南方；adj. 东南的"
      ],
      [
        "habitat",
        "n. 栖息地"
      ],
      [
        "pollution",
        "n. 污染；污染物"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8a-u1",
    "name": "八年级上册 Unit 1 (Me and my class)",
    "grade": "初中",
    "unit": "八年级上册 · Unit 1 Me and my class",
    "pairs": [
      [
        "chat",
        "v. & n. 聊天；闲聊"
      ],
      [
        "online",
        "adv. 在网上；adj. 线上的；联网的"
      ],
      [
        "introduce",
        "v. 介绍；引进"
      ],
      [
        "interested",
        "adj. 感兴趣的"
      ],
      [
        "similar",
        "adj. 类似的；相像的"
      ],
      [
        "physics",
        "n. 物理学"
      ],
      [
        "perhaps",
        "adv. 可能；大概"
      ],
      [
        "consider",
        "v. 考虑；认为"
      ],
      [
        "talented",
        "adj. 有才能的"
      ],
      [
        "yet",
        "adv. 还；conj. 但是；然而"
      ],
      [
        "engineer",
        "n. 工程师"
      ],
      [
        "require",
        "v. 需要；要求"
      ],
      [
        "exactly",
        "adv. 正是如此；正确地"
      ],
      [
        "exact",
        "adj. 准确的；严谨的"
      ],
      [
        "few",
        "adj. 有些；很少"
      ],
      [
        "airplane",
        "n. 飞机"
      ],
      [
        "pilot",
        "n. 飞行员"
      ],
      [
        "reunion",
        "n. 团聚；相聚"
      ],
      [
        "though",
        "adv. 可是，然而；conj. 虽然；尽管；即使"
      ],
      [
        "fear",
        "n. 害怕；担心"
      ],
      [
        "step",
        "n. 步骤，措施；步"
      ],
      [
        "overcome",
        "v. 克服；战胜"
      ],
      [
        "realise",
        "v. 实现；意识到；理解"
      ],
      [
        "model",
        "n. 模型；样式"
      ],
      [
        "design",
        "v. & n. 设计"
      ],
      [
        "type",
        "n. 类型；种类"
      ],
      [
        "someday",
        "adv. 总有一天"
      ],
      [
        "wing",
        "n. 翅膀；翼；侧面"
      ],
      [
        "burn",
        "v. 燃烧；着火；烧毁"
      ],
      [
        "fuel",
        "n. 燃料"
      ],
      [
        "pea",
        "n. 豌豆"
      ],
      [
        "pod",
        "n. 荚；豆荚"
      ],
      [
        "copy",
        "v. 抄写；复制；复印；n. 复印件，复制品"
      ],
      [
        "surprise",
        "n. 意外；惊奇；v. 使感到意外"
      ],
      [
        "lend",
        "v. 借给；提供"
      ],
      [
        "cheat",
        "v. 作弊；欺骗"
      ],
      [
        "following",
        "adj. 接着的；下述的"
      ],
      [
        "immediately",
        "adv. 立即；马上"
      ],
      [
        "hold",
        "v. 使保持（在某位置）；拿着"
      ],
      [
        "embarrassed",
        "adj. 尴尬的；害羞的"
      ],
      [
        "break",
        "n. 假期；休息；间断；v. 打破；中断"
      ],
      [
        "postcard",
        "n. 明信片"
      ],
      [
        "volunteer",
        "v. 自愿做；无偿做；n. 志愿者"
      ],
      [
        "guitar",
        "n. 吉他"
      ],
      [
        "concert",
        "n. 演奏会；音乐会"
      ],
      [
        "vacation",
        "n. 假期"
      ],
      [
        "super",
        "adv. 特别；格外；adj. 超级的"
      ],
      [
        "tie",
        "n. 平局；领带；v. 系；连接"
      ],
      [
        "until",
        "conj. & prep. 到……时；直到……为止"
      ],
      [
        "score",
        "v. & n. 得分"
      ],
      [
        "experiment",
        "n. 实验；尝试；v. 做试验"
      ],
      [
        "wonder",
        "n. 奇妙之处；奇观；v. 想知道"
      ],
      [
        "fantastic",
        "adj. 极好的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8a-u2",
    "name": "八年级上册 Unit 2 (Festivals and holidays)",
    "grade": "初中",
    "unit": "八年级上册 · Unit 2 Festivals and holidays",
    "pairs": [
      [
        "quite",
        "adv. 相当；的确"
      ],
      [
        "lantern",
        "n. 灯笼"
      ],
      [
        "mid-",
        "combining form 在中间；居中"
      ],
      [
        "double",
        "adj. 双重的；两倍的"
      ],
      [
        "research",
        "n. & v. 研究；调查"
      ],
      [
        "firework",
        "n. 烟火；烟花"
      ],
      [
        "labour",
        "n. 劳动；劳动力"
      ],
      [
        "national",
        "adj. 国家的；民族的"
      ],
      [
        "flag",
        "n. 旗；旗帜"
      ],
      [
        "ceremony",
        "n. 仪式；典礼"
      ],
      [
        "believe",
        "v. 认为；相信"
      ],
      [
        "round",
        "adj. 圆形的"
      ],
      [
        "bright",
        "adj. 明亮的；鲜艳夺目的"
      ],
      [
        "thousand",
        "num. 一千"
      ],
      [
        "celebrate",
        "v. 庆祝；庆贺"
      ],
      [
        "harvest",
        "n. 收成；收获"
      ],
      [
        "gain",
        "v. 增添；获得"
      ],
      [
        "cultural",
        "adj. 文化的"
      ],
      [
        "symbol",
        "n. 象征；符号"
      ],
      [
        "gratitude",
        "n. 感激之情；感谢"
      ],
      [
        "whole",
        "adj. 全部的；整体的"
      ],
      [
        "while",
        "conj. 当……的时候；然而"
      ],
      [
        "poet",
        "n. 诗人"
      ],
      [
        "mirror",
        "v. 反映；映照；n. 镜子"
      ],
      [
        "apart",
        "adv. 分离；分开"
      ],
      [
        "moment",
        "n. 片刻；某个时刻"
      ],
      [
        "legend",
        "n. 传说；传奇故事"
      ],
      [
        "monster",
        "n. 怪兽；庞然大物"
      ],
      [
        "loud",
        "adj. 大声的；吵闹的"
      ],
      [
        "noise",
        "n. 响声；噪声"
      ],
      [
        "firecracker",
        "n. 爆竹；鞭炮"
      ],
      [
        "hang",
        "v. 悬挂"
      ],
      [
        "couplet",
        "n. 对联"
      ],
      [
        "drive",
        "v. 驱赶；开车"
      ],
      [
        "custom",
        "n. 风俗；习俗；习惯"
      ],
      [
        "prepare",
        "v. 做（饭）；使做好准备"
      ],
      [
        "northern",
        "adj. 北方的"
      ],
      [
        "eve",
        "n. 前夜，前夕"
      ],
      [
        "midnight",
        "n. 午夜；子夜"
      ],
      [
        "temple",
        "n. 庙宇；寺院；神殿"
      ],
      [
        "fair",
        "n. 集市；商品交易会；adj. 公正的；合理的"
      ],
      [
        "opportunity",
        "n. 机会；时机"
      ],
      [
        "gather",
        "v. 聚集；搜集"
      ],
      [
        "local",
        "adj. 当地的；地方的"
      ],
      [
        "pork",
        "n. 猪肉"
      ],
      [
        "race",
        "n. 赛跑；竞争；种族"
      ],
      [
        "colourful",
        "adj. 颜色鲜艳的；丰富多彩的"
      ],
      [
        "beat",
        "n. 击鼓声；节拍；v. 击打"
      ],
      [
        "bank",
        "n. 岸；河畔；银行"
      ],
      [
        "cheer",
        "v. 为……加油；欢呼"
      ],
      [
        "wave",
        "v. 挥动；招手；摇晃；n. 海浪；波；招手"
      ],
      [
        "admire",
        "v. 钦佩；欣赏"
      ],
      [
        "pay",
        "v. 付出；支付"
      ],
      [
        "respect",
        "n. & v. 尊敬；尊重"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8a-u3",
    "name": "八年级上册 Unit 3 (Better you, better me!)",
    "grade": "初中",
    "unit": "八年级上册 · Unit 3 Better you, better me!",
    "pairs": [
      [
        "unique",
        "adj. 独特的；唯一的"
      ],
      [
        "describe",
        "v. 描述；形容"
      ],
      [
        "bit",
        "n. 有点；小量"
      ],
      [
        "challenging",
        "adj. 挑战性的"
      ],
      [
        "personal",
        "adj. 个人的；私人的"
      ],
      [
        "strength",
        "n. 长处；力量；强度"
      ],
      [
        "talent",
        "n. 才能；天资"
      ],
      [
        "proud",
        "adj. 自豪的；骄傲的"
      ],
      [
        "person",
        "n. 人"
      ],
      [
        "musical",
        "adj. 音乐的"
      ],
      [
        "championship",
        "n. 锦标赛"
      ],
      [
        "perfect",
        "adj. 完美的；极好的"
      ],
      [
        "born",
        "v. 出生；形成"
      ],
      [
        "nobody",
        "pron. 没有人"
      ],
      [
        "advantage",
        "n. 优势"
      ],
      [
        "strict",
        "adj. 要求严格的；严厉的"
      ],
      [
        "shoot",
        "v. 投篮；发射"
      ],
      [
        "ability",
        "n. 能力；才能；本领"
      ],
      [
        "gradually",
        "adv. 逐渐地"
      ],
      [
        "shooter",
        "n. 射手；射击武器"
      ],
      [
        "against",
        "prep. 反对；违反"
      ],
      [
        "basket",
        "n. 篮；筐"
      ],
      [
        "net",
        "n. 网"
      ],
      [
        "final",
        "adj. 最后的；决定性的"
      ],
      [
        "Olympic",
        "adj. 奥林匹克运动会的"
      ],
      [
        "continue",
        "v. 继续做；持续"
      ],
      [
        "opera",
        "n. 歌剧；歌剧院"
      ],
      [
        "organise",
        "v. 组织；安排"
      ],
      [
        "confident",
        "adj. 自信的"
      ],
      [
        "nervous",
        "adj. 担忧的"
      ],
      [
        "mistake",
        "n. 错误；失误"
      ],
      [
        "alone",
        "adv. & adj. 独自；单独"
      ],
      [
        "encourage",
        "v. 鼓励；激励"
      ],
      [
        "perform",
        "v. 表演；履行"
      ],
      [
        "heart",
        "n. 心脏；心"
      ],
      [
        "central",
        "adj. 在中心的；首要的"
      ],
      [
        "stage",
        "n. 舞台；阶段；步骤"
      ],
      [
        "finish",
        "v. 完成；结束；用完"
      ],
      [
        "performance",
        "n. 表演；表现"
      ],
      [
        "teenage",
        "adj. 十几岁的"
      ],
      [
        "except",
        "prep. 除……之外"
      ],
      [
        "although",
        "conj. 虽然；尽管"
      ],
      [
        "impossible",
        "adj. 不可能的"
      ],
      [
        "weak",
        "adj. （能力）弱的"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8a-u4",
    "name": "八年级上册 Unit 4 (Being a good learner)",
    "grade": "初中",
    "unit": "八年级上册 · Unit 4 Being a good learner",
    "pairs": [
      [
        "flu",
        "n. 流行性感冒；流感"
      ],
      [
        "ground",
        "n. 地面"
      ],
      [
        "challenge",
        "n. 挑战；质疑；v. 向（某人）挑战"
      ],
      [
        "concept",
        "n. 概念；观念"
      ],
      [
        "focus",
        "v. 集中（注意力）"
      ],
      [
        "key",
        "adj. 关键的；主要的；n. 钥匙；关键；键"
      ],
      [
        "gravity",
        "n. 地球引力；重力"
      ],
      [
        "force",
        "n. 力；权利；v. 强迫"
      ],
      [
        "pull",
        "v. 拉；拽；拖"
      ],
      [
        "towards",
        "prep. 朝；向；趋向"
      ],
      [
        "centre",
        "n. 中心；正中"
      ],
      [
        "compare",
        "v. 比较；比作为"
      ],
      [
        "related",
        "adj. 相关的；有联系的"
      ],
      [
        "similarity",
        "n. 相似点"
      ],
      [
        "reasonable",
        "adj. 合理的"
      ],
      [
        "mine",
        "pron. 我的"
      ],
      [
        "sunflower",
        "n. 向日葵"
      ],
      [
        "deep",
        "adj. 深的"
      ],
      [
        "remind",
        "v. 使想起；提醒"
      ],
      [
        "add",
        "v. 补充说；加；增加"
      ],
      [
        "jasmine",
        "n. 茉莉"
      ],
      [
        "amaze",
        "v. 使惊奇；使惊诧"
      ],
      [
        "fully",
        "adv. 充分地；完全地"
      ],
      [
        "comb",
        "v. 梳，梳理；搜寻；n. 梳子"
      ],
      [
        "surprised",
        "adj. 惊奇的；惊讶的；感觉意外的"
      ],
      [
        "explain",
        "v. 解释；说明"
      ],
      [
        "graduate",
        "v. 毕业；逐渐发展；n. 毕业生"
      ],
      [
        "translator",
        "n. 译者"
      ],
      [
        "confidence",
        "n. 信心；自信心"
      ],
      [
        "follow",
        "v. 接受，听从（忠告、指示等）；跟随；沿着"
      ],
      [
        "passage",
        "n. 章节；段落"
      ],
      [
        "aloud",
        "adv. 出声地；大声地"
      ],
      [
        "actually",
        "adv. 实际上；事实上"
      ],
      [
        "newspaper",
        "n. 报纸"
      ],
      [
        "magazine",
        "n. 杂志；期刊"
      ],
      [
        "ad",
        "n. (=advertisement) 广告"
      ],
      [
        "daily",
        "adj. 每日的；日常的"
      ],
      [
        "movie",
        "n. 电影"
      ],
      [
        "least",
        "pron. & det. 最小的；最少的；adv. 最不……"
      ],
      [
        "explore",
        "v. 探索；探究"
      ],
      [
        "task",
        "n. 任务；工作"
      ],
      [
        "forum",
        "n. 论坛；讨论会"
      ],
      [
        "thought",
        "n. 想法；思想；思考"
      ],
      [
        "contest",
        "n. 比赛；竞赛；竞争"
      ],
      [
        "argue",
        "v. 论证；争论"
      ],
      [
        "completely",
        "adv. 完全地"
      ],
      [
        "attention",
        "n. 注意力；注意"
      ],
      [
        "understanding",
        "n. 理解；谅解；adj. 善解人意的"
      ],
      [
        "respectfully",
        "adv. 恭敬地"
      ],
      [
        "disagree",
        "v. 不同意；不一致"
      ],
      [
        "allow",
        "v. 允许；认可"
      ],
      [
        "control",
        "n. 控制（或操纵）能力；v. 限制；控制"
      ],
      [
        "environment",
        "n. 环境"
      ],
      [
        "prefer",
        "v. 较喜欢"
      ],
      [
        "besides",
        "adv. 此外；prep. 除……之外还"
      ],
      [
        "direct",
        "v. 把……对准（某目标）；指示；adj. 直接的；径直的"
      ],
      [
        "motivate",
        "v. 激励"
      ],
      [
        "debate",
        "n. & v. 辩论"
      ],
      [
        "reason",
        "n. 原因；解释；道理"
      ],
      [
        "suit",
        "v. 适合"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8a-u5",
    "name": "八年级上册 Unit 5 (Work education)",
    "grade": "初中",
    "unit": "八年级上册 · Unit 5 Work education",
    "pairs": [
      [
        "leave",
        "v. 离开"
      ],
      [
        "corn",
        "n. 玉米；谷物；谷粒"
      ],
      [
        "bean",
        "n. 豆；豆荚；豆科植物"
      ],
      [
        "cucumber",
        "n. 黄瓜"
      ],
      [
        "onion",
        "n. 洋葱；葱头"
      ],
      [
        "chop",
        "v. 切碎；砍"
      ],
      [
        "knife",
        "n. (pl. knives) 刀"
      ],
      [
        "soon",
        "adv. 早；立刻；不久"
      ],
      [
        "porridge",
        "n. 粥；面糊；麦片粥"
      ],
      [
        "role",
        "n. 作用；职能；角色"
      ],
      [
        "mental",
        "adj. 精神的；思想的"
      ],
      [
        "growth",
        "n. 成长；增加"
      ],
      [
        "overall",
        "adj. 全面的；总体的"
      ],
      [
        "well-being",
        "n. 健康；康乐"
      ],
      [
        "value",
        "n. 价值；价格；重要性"
      ],
      [
        "sense",
        "n. 感觉；感官；意义"
      ],
      [
        "responsibility",
        "n. 责任"
      ],
      [
        "beneficial",
        "adj. 有利的"
      ],
      [
        "muscle",
        "n. 肌肉；体力"
      ],
      [
        "cooperate",
        "v. 合作"
      ],
      [
        "result",
        "n. 后果；结果；成果；v. （因……）发生"
      ],
      [
        "character",
        "n. 性格；字；角色"
      ],
      [
        "communication",
        "n. 表达；交流"
      ],
      [
        "teenager",
        "n. 青少年"
      ],
      [
        "whether",
        "conj. 不论；是否"
      ],
      [
        "household",
        "n. 家庭"
      ],
      [
        "fitness",
        "n. 健康；健壮"
      ],
      [
        "sickle",
        "n. 镰刀"
      ],
      [
        "bend",
        "v. （使四肢等）弯曲"
      ],
      [
        "stem",
        "n. 茎；柄"
      ],
      [
        "centimetre",
        "n. 厘米"
      ],
      [
        "above",
        "prep. 在……上面；超过"
      ],
      [
        "patient",
        "adj. 有耐心的；能容忍的；n. 病人，患者"
      ],
      [
        "basic",
        "adj. 基本的；基础的"
      ],
      [
        "shower",
        "n. 淋浴"
      ],
      [
        "taste",
        "v. 尝；尝出；n. 味道；爱好"
      ],
      [
        "combine",
        "v. （使）结合"
      ],
      [
        "training",
        "n. 锻炼；培训"
      ],
      [
        "pride",
        "n. 自豪；骄傲"
      ],
      [
        "postman",
        "n. (pl. postmen) 邮递员；邮差"
      ],
      [
        "county",
        "n. 县"
      ],
      [
        "messenger",
        "n. 送信人"
      ],
      [
        "mail",
        "n. 邮件；邮政"
      ],
      [
        "total",
        "n. 总数；总计；adj. 总计的；全部的"
      ],
      [
        "valley",
        "n. 山谷；流域"
      ],
      [
        "Celsius",
        "adj. 摄氏的"
      ],
      [
        "deliver",
        "v. 投递；传送；发表"
      ],
      [
        "package",
        "n. 包；袋；v. 将……包装好"
      ],
      [
        "serve",
        "v. 可用作；提供；服务"
      ],
      [
        "expect",
        "v. 期待；预料；盼望"
      ],
      [
        "service",
        "n. 服务；兵役"
      ],
      [
        "touch",
        "n. 触；碰；v. 触碰；接触"
      ],
      [
        "outside",
        "adj. 外部的；adv. 在外面；向外面"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8a-u6",
    "name": "八年级上册 Unit 6 (Natural wonders of the world)",
    "grade": "初中",
    "unit": "八年级上册 · Unit 6 Natural wonders of the world",
    "pairs": [
      [
        "natural",
        "adj. 自然的"
      ],
      [
        "imagine",
        "v. 想象；设想"
      ],
      [
        "stunning",
        "adj. 令人震惊的"
      ],
      [
        "explorer",
        "n. 探险者"
      ],
      [
        "plateau",
        "n. 高原"
      ],
      [
        "beauty",
        "n. 美丽；美好的东西；美人"
      ],
      [
        "ecological",
        "adj. 生态的"
      ],
      [
        "importance",
        "n. 重要性"
      ],
      [
        "enter",
        "v. 进入；进来；参加"
      ],
      [
        "heritage",
        "n. 遗产"
      ],
      [
        "major",
        "adj. 主要的；大的"
      ],
      [
        "headwaters",
        "n. 上游；河源"
      ],
      [
        "breathtaking",
        "adj. 令人赞叹的；激动人心的；惊人的"
      ],
      [
        "wetland",
        "n. 湿地；沼泽地"
      ],
      [
        "heaven",
        "n. 天堂；极乐之地"
      ],
      [
        "wolf",
        "n. (pl. wolves) 狼"
      ],
      [
        "eagle",
        "n. 雕"
      ],
      [
        "antelope",
        "n. 羚；羚类动物"
      ],
      [
        "creature",
        "n. 生物；动物"
      ],
      [
        "locate",
        "v. 找出……的准确位置；把……安置在"
      ],
      [
        "check",
        "v. & n. 检查"
      ],
      [
        "minus",
        "prep. 减；减去；零下"
      ],
      [
        "number",
        "n. 数字；数量"
      ],
      [
        "civilization",
        "n. 文明"
      ],
      [
        "throughout",
        "prep. & adv. 自始至终；各处；遍及"
      ],
      [
        "adventure",
        "n. 冒险"
      ],
      [
        "playful",
        "adj. 爱嬉戏的；有趣的"
      ],
      [
        "float",
        "v. 漂流；浮动"
      ],
      [
        "search",
        "v. 搜寻；搜索"
      ],
      [
        "hidden",
        "adj. 隐藏的；秘密的"
      ],
      [
        "treasure",
        "n. 宝藏；金银财宝"
      ],
      [
        "jungle",
        "n. （热带）丛林，密林"
      ],
      [
        "island",
        "n. 岛"
      ],
      [
        "market",
        "n. 集市；市场"
      ],
      [
        "professional",
        "adj. 专业的；职业的"
      ],
      [
        "hotel",
        "n. 旅馆；饭店"
      ],
      [
        "expert",
        "adj. 经验（或知识）丰富的；n. 专家；能手"
      ],
      [
        "guide",
        "n. 导游；指南；v. 带领；引导"
      ],
      [
        "transportation",
        "n. 公共交通运输系统；运输业"
      ],
      [
        "create",
        "v. 创建；创造；创作"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8a-u7",
    "name": "八年级上册 Unit 7 (Let's volunteer!)",
    "grade": "初中",
    "unit": "八年级上册 · Unit 7 Let's volunteer!",
    "pairs": [
      [
        "valuable",
        "adj. 宝贵的；很有用的"
      ],
      [
        "purpose",
        "n. 目的；用途"
      ],
      [
        "community",
        "n. 社区；社会"
      ],
      [
        "collect",
        "v. 收集；采集；收藏"
      ],
      [
        "rubbish",
        "n. 垃圾；废弃物"
      ],
      [
        "side",
        "n. 一侧，一边；旁边"
      ],
      [
        "shelter",
        "n. 庇护所；遮蔽"
      ],
      [
        "elderly",
        "adj. 年纪较大的"
      ],
      [
        "nursing",
        "n. 护理；看护"
      ],
      [
        "apply",
        "v. 申请；应用"
      ],
      [
        "voluntary",
        "adj. 自愿性的；志愿的"
      ],
      [
        "sincerely",
        "adv. 真诚地"
      ],
      [
        "program",
        "n. 活动安排；课程"
      ],
      [
        "preparation",
        "n. 准备；预备"
      ],
      [
        "grammar",
        "n. 语法"
      ],
      [
        "vocabulary",
        "n. 词汇"
      ],
      [
        "pronunciation",
        "n. 发音"
      ],
      [
        "greet",
        "v. 迎接；欢迎"
      ],
      [
        "donor",
        "n. 捐赠者；捐赠机构"
      ],
      [
        "responsible",
        "adj. 负责的；有责任的；可靠的"
      ],
      [
        "information",
        "n. 信息；通知"
      ],
      [
        "favourable",
        "adj. 有利的"
      ],
      [
        "interpersonal",
        "adj. 人际的"
      ],
      [
        "scan",
        "v. 扫描；察看；浏览"
      ],
      [
        "characteristic",
        "n. 特点"
      ],
      [
        "garbage",
        "n. 垃圾；废物"
      ],
      [
        "conversation",
        "n. 谈话"
      ],
      [
        "comfortable",
        "adj. 舒适的"
      ],
      [
        "notice",
        "v. 看（或听）到；注意到；n. 注意；通知"
      ],
      [
        "host",
        "n. 主持人；主人；东道主；v. 主办，主持"
      ],
      [
        "radio",
        "n. 无线电广播节目；收音机"
      ],
      [
        "briefly",
        "adv. 简短地；短暂地"
      ],
      [
        "exam",
        "n. 考试；检查"
      ],
      [
        "senior",
        "n. 较……年长的人；adj. 年纪大的"
      ],
      [
        "communicate",
        "v. 交流；沟通"
      ],
      [
        "support",
        "v. & n. 帮助；支持"
      ],
      [
        "wisdom",
        "n. 知识；智慧"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8a-u8",
    "name": "八年级上册 Unit 8 (Protecting the environment)",
    "grade": "初中",
    "unit": "八年级上册 · Unit 8 Protecting the environment",
    "pairs": [
      [
        "shark",
        "n. 鲨鱼"
      ],
      [
        "plastic",
        "n. 塑料；adj. 塑料的；可塑的"
      ],
      [
        "bottle",
        "n. 瓶子；一瓶（的量）"
      ],
      [
        "bin",
        "n. 垃圾箱；大储藏箱"
      ],
      [
        "recycle",
        "v. 回收利用；再利用"
      ],
      [
        "behaviour",
        "n. 行为；举止"
      ],
      [
        "harmful",
        "adj. 有害的"
      ],
      [
        "whale",
        "n. 鲸"
      ],
      [
        "gun",
        "n. 枪；炮"
      ],
      [
        "kilo",
        "n. 千克；公斤"
      ],
      [
        "stomach",
        "n. 胃；腹部"
      ],
      [
        "situation",
        "n. 状况；形势"
      ],
      [
        "worse",
        "adj. 更糟的；更坏的（bad 的比较级）"
      ],
      [
        "global",
        "adj. 全球的；全世界的"
      ],
      [
        "produce",
        "v. 生产；制造"
      ],
      [
        "ton",
        "n. 吨；大量；许多"
      ],
      [
        "goods",
        "n. 商品；货品"
      ],
      [
        "product",
        "n. 产品；结果"
      ],
      [
        "waste",
        "n. 垃圾；浪费；v. 浪费"
      ],
      [
        "affect",
        "v. 影响；使感染"
      ],
      [
        "kill",
        "v. 导致死亡；杀死；破坏"
      ],
      [
        "pollute",
        "v. 污染；弄脏"
      ],
      [
        "suffer",
        "v. 变差；遭受；受苦"
      ],
      [
        "cheap",
        "adj. 便宜的"
      ],
      [
        "option",
        "n. 选项；选择权"
      ],
      [
        "reusable",
        "adj. 可再次使用的"
      ],
      [
        "properly",
        "adv. 恰当地；正确地"
      ],
      [
        "solution",
        "n. 解决办法；溶液"
      ],
      [
        "impact",
        "n. 巨大影响；v. 有作用；冲击"
      ],
      [
        "reduce",
        "v. 减少；降低"
      ],
      [
        "miracle",
        "n. 奇迹"
      ],
      [
        "hardly",
        "adv. 几乎不"
      ],
      [
        "government",
        "n. 政府"
      ],
      [
        "dead",
        "adj. 死气沉沉的；无生命的"
      ],
      [
        "land",
        "n. 土地；陆地；v. 着陆"
      ],
      [
        "forester",
        "n. 林务员；护林人"
      ],
      [
        "beginning",
        "n. 开端；开头"
      ],
      [
        "condition",
        "n. 条件；状况"
      ],
      [
        "harsh",
        "adj. 恶劣的；严酷的"
      ],
      [
        "generation",
        "n. 一代；一辈"
      ],
      [
        "technology",
        "n. 技术；工艺"
      ],
      [
        "survive",
        "v. 存活；幸存；艰难度过"
      ],
      [
        "century",
        "n. 世纪；百年"
      ],
      [
        "spirit",
        "n. 精神；心灵"
      ],
      [
        "inspire",
        "v. 鼓舞"
      ],
      [
        "complete",
        "v. 完成；结束；adj. 完全的"
      ],
      [
        "environmental",
        "adj. 自然环境的；生态环境的"
      ],
      [
        "scenery",
        "n. 风景；景色"
      ],
      [
        "gas",
        "n. 天然气；气体"
      ],
      [
        "oil",
        "n. 石油；原油；油"
      ],
      [
        "coal",
        "n. 煤"
      ],
      [
        "planet",
        "n. 地球；行星"
      ],
      [
        "increase",
        "n. & v. 增加；增长"
      ],
      [
        "effect",
        "n. 影响；效果；结果；v. 引起；使发生"
      ],
      [
        "serious",
        "adj. 严重的；严肃的"
      ],
      [
        "pole",
        "n. （行星的）极；极端"
      ],
      [
        "melt",
        "v. 融化；（使）熔化"
      ],
      [
        "cause",
        "v. 造成；引起；导致；n. 原因；理由；事业"
      ],
      [
        "flood",
        "n. 洪水；大量"
      ],
      [
        "storm",
        "n. 暴风雨"
      ],
      [
        "thankfully",
        "adv. 幸亏；感激地"
      ],
      [
        "action",
        "n. 行动；行为"
      ],
      [
        "device",
        "n. 设备；仪器；方法"
      ],
      [
        "address",
        "v. 设法解决；演讲；n. 地址；演讲"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8b-u1",
    "name": "八年级下册 Unit 1 (Spring is coming!)",
    "grade": "初中",
    "unit": "八年级下册 · Unit 1 Spring is coming!",
    "pairs": [
      [
        "duty",
        "n. 执勤；责任；义务"
      ],
      [
        "reach",
        "v. 达到；到达；实现"
      ],
      [
        "hole",
        "n. 坑；洞；孔"
      ],
      [
        "seedling",
        "n. 树苗；秧苗，幼苗"
      ],
      [
        "root",
        "n. 根；根源"
      ],
      [
        "press",
        "v. 压，按；催促；n. 报刊；出版社；印刷"
      ],
      [
        "excellent",
        "adj. 太好了；杰出的"
      ],
      [
        "prevent",
        "v. 防止；阻止"
      ],
      [
        "dust",
        "n. 沙土；尘土；灰尘"
      ],
      [
        "spread",
        "v. 扩散；传播；展开"
      ],
      [
        "solar",
        "adj. 太阳的；日光的"
      ],
      [
        "awaken",
        "v. （使）醒来；唤起"
      ],
      [
        "thunder",
        "n. 雷；雷声"
      ],
      [
        "nature",
        "n. 大自然；本性"
      ],
      [
        "blossom",
        "v. 开花；n. 花朵，花簇"
      ],
      [
        "announce",
        "v. 宣布，宣告"
      ],
      [
        "band",
        "n. 乐队"
      ],
      [
        "classic",
        "adj. 传统的；典型的"
      ],
      [
        "budding",
        "adj. 开始发展的"
      ],
      [
        "neither",
        "adv. 也不；det. & pron. 两者都不"
      ],
      [
        "nor",
        "adv. & conj. 也不"
      ],
      [
        "shine",
        "v. 照耀；发光"
      ],
      [
        "remain",
        "v. 仍然是；保持不变"
      ],
      [
        "pleasant",
        "adj. 宜人的；愉快的"
      ],
      [
        "sunshine",
        "n. 阳光；欢乐"
      ],
      [
        "millimetre",
        "n. 毫米"
      ],
      [
        "hundred",
        "num. 一百"
      ],
      [
        "scenic",
        "adj. 风景优美的"
      ],
      [
        "spot",
        "n. 地点；场所"
      ],
      [
        "tourist",
        "n. 游客；观光者"
      ],
      [
        "abroad",
        "adv. 在国外；到国外"
      ],
      [
        "rock",
        "n. 岩石；礁石；v. 摇动；使摇晃"
      ],
      [
        "warmth",
        "n. 热情；温暖；暖和"
      ],
      [
        "low",
        "adj. 低的；矮的"
      ],
      [
        "soccer",
        "n. 足球运动"
      ],
      [
        "jacket",
        "n. 夹克衫；短上衣"
      ],
      [
        "jeans",
        "n. 牛仔裤"
      ],
      [
        "cycling",
        "n. 骑自行车运动"
      ],
      [
        "hike",
        "v. & n. 远足；徒步旅行"
      ],
      [
        "groundhog",
        "n. 土拨鼠"
      ],
      [
        "sugar",
        "n. 糖；食糖"
      ],
      [
        "bush",
        "n. 灌木；丛林，荒野"
      ],
      [
        "maple",
        "n. 槭树；枫树"
      ],
      [
        "syrup",
        "n. 糖浆；糖水"
      ],
      [
        "biology",
        "n. 生物学；生理"
      ],
      [
        "yard",
        "n. 院子；园圃；场地"
      ],
      [
        "purple",
        "adj. 紫色的；n. 紫色"
      ],
      [
        "stake",
        "n. 桩；篱笆桩"
      ],
      [
        "several",
        "pron. 几个；数个"
      ],
      [
        "might",
        "modal v. 可能；也许"
      ],
      [
        "honour",
        "v. 尊敬，尊重（某人）；n. 荣幸；荣誉；尊敬"
      ],
      [
        "relationship",
        "n. 关系；联系"
      ],
      [
        "upon",
        "prep. 与 on 同义"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8b-u2",
    "name": "八年级下册 Unit 2 (Safety)",
    "grade": "初中",
    "unit": "八年级下册 · Unit 2 Safety",
    "pairs": [
      [
        "decorate",
        "v. 装饰；布置"
      ],
      [
        "ceiling",
        "n. 天花板；上限"
      ],
      [
        "tape",
        "n. 胶带；磁带；带子"
      ],
      [
        "ladder",
        "n. 梯子；阶梯；途径"
      ],
      [
        "lie",
        "v. 躺；存在；说谎"
      ],
      [
        "sore",
        "adj. 疼痛的；酸痛的"
      ],
      [
        "voice",
        "n. 声音；嗓音"
      ],
      [
        "sir",
        "n. 老师；先生，阁下"
      ],
      [
        "opposite",
        "n. 对立面；反面；adj. 相反的；对面的"
      ],
      [
        "ambulance",
        "n. 救护车"
      ],
      [
        "necessary",
        "adj. 必要的；必需的"
      ],
      [
        "broken",
        "adj. 伤残的；破坏了的"
      ],
      [
        "X-ray",
        "n. X 光照片；X 射线"
      ],
      [
        "case",
        "n. 情况；实例；案件"
      ],
      [
        "safety",
        "n. 安全；安全处所"
      ],
      [
        "emergency",
        "n. 紧急情况"
      ],
      [
        "firefighter",
        "n. 消防队员"
      ],
      [
        "exit",
        "n. 出口；通道"
      ],
      [
        "drill",
        "n. & v. 训练"
      ],
      [
        "alarm",
        "n. 警报器；警报；v. 使惊恐；使担心"
      ],
      [
        "ring",
        "v. 发出铃声；给……打电话；n. 铃声；戒指；环状物"
      ],
      [
        "wet",
        "adj. 湿的；下雨的"
      ],
      [
        "towel",
        "n. 毛巾；手巾；纸巾"
      ],
      [
        "extinguisher",
        "n. 灭火器"
      ],
      [
        "aid",
        "n. & v. 帮助；援助"
      ],
      [
        "CPR",
        "abbr. (=cardiopulmonary resuscitation) 心肺复苏"
      ],
      [
        "crowd",
        "n. 人群；群众；v. 挤满；涌入"
      ],
      [
        "avoid",
        "v. 避免；防止；避开"
      ],
      [
        "drown",
        "v. 淹死；溺死；淹没"
      ],
      [
        "baseball",
        "n. 棒球运动；棒球"
      ],
      [
        "wham",
        "exclam. 砰，嘭"
      ],
      [
        "blood",
        "n. 血，血液"
      ],
      [
        "bleed",
        "v. 流血；给（某人）放血"
      ],
      [
        "ugly",
        "adj. 难看的"
      ],
      [
        "pain",
        "n. （身体上的）疼痛"
      ],
      [
        "helmet",
        "n. 头盔"
      ],
      [
        "sharp",
        "adj. 锋利的；急剧的"
      ],
      [
        "pretty",
        "adv. 相当；颇；非常；adj. 漂亮的；美观的"
      ],
      [
        "scary",
        "adj. 吓人的；恐怖的"
      ],
      [
        "shout",
        "v. 呼喊；喊叫；大声说"
      ],
      [
        "truck",
        "n. 卡车；手推车"
      ],
      [
        "hug",
        "n. & v. 拥抱"
      ],
      [
        "kiss",
        "n. & v. 吻"
      ],
      [
        "careless",
        "adj. 粗心的"
      ],
      [
        "accident",
        "n. 事故；意外"
      ],
      [
        "reporter",
        "n. 记者"
      ],
      [
        "roll",
        "v. 滚动，转动；翻转"
      ],
      [
        "chemistry",
        "n. 化学"
      ],
      [
        "fault",
        "n. 责任；错误；缺点"
      ],
      [
        "icy",
        "adj. 结满冰的；冰冷的"
      ],
      [
        "shock",
        "n. 震惊；休克；剧烈震动；v. 使震惊；使气愤"
      ],
      [
        "shoulder",
        "n. 肩，肩膀"
      ],
      [
        "wound",
        "n. 伤口，创伤；v. 使受伤"
      ],
      [
        "recover",
        "v. 康复；痊愈"
      ],
      [
        "return",
        "v. 返回；退还；n. 返回；回报"
      ],
      [
        "bathroom",
        "n. 浴室；卫生间"
      ],
      [
        "certain",
        "adj. 某事，某人；肯定的；pron. 某些"
      ],
      [
        "boiling",
        "adj. 炽热的；很热的"
      ],
      [
        "smoke",
        "n. 烟；吸烟；v. 吸（烟）；冒烟"
      ],
      [
        "oven",
        "n. 烤箱；烤炉"
      ],
      [
        "electric",
        "adj. 电的；用电的"
      ],
      [
        "company",
        "n. 公司；陪伴"
      ],
      [
        "danger",
        "n. 危险；风险"
      ],
      [
        "media",
        "n. 大众传播媒介"
      ],
      [
        "send",
        "v. 发送；邮寄；派遣"
      ],
      [
        "click",
        "v. & n. 点击"
      ],
      [
        "virus",
        "n. 病毒；病毒性疾病"
      ],
      [
        "era",
        "n. 时代；年代；纪元"
      ],
      [
        "publish",
        "v. 发表；出版；公布"
      ],
      [
        "view",
        "n. （个人的）看法，意见；v. 把……视为"
      ],
      [
        "bully",
        "v. 恐吓；伤害；胁迫"
      ],
      [
        "message",
        "n. 信息，消息"
      ],
      [
        "private",
        "adj. 私人的；个人的"
      ],
      [
        "block",
        "v. 拉黑，屏蔽；阻碍；n. 街区；大楼；障碍物"
      ],
      [
        "trust",
        "n. & v. 信任；信赖；相信"
      ],
      [
        "adult",
        "n. 成年人；成年动物"
      ],
      [
        "especially",
        "adv. 尤其；特别"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8b-u3",
    "name": "八年级下册 Unit 3 (Amazing sports)",
    "grade": "初中",
    "unit": "八年级下册 · Unit 3 Amazing sports",
    "pairs": [
      [
        "benefit",
        "n. 好处；利益；v. 有用，对……有益"
      ],
      [
        "stress",
        "n. 压力；重要性；v. 强调；使紧张"
      ],
      [
        "coordination",
        "n. 协调；配合"
      ],
      [
        "athlete",
        "n. 运动员"
      ],
      [
        "joy",
        "n. 快乐；乐趣；愉快"
      ],
      [
        "historical",
        "adj. 历史（学）的"
      ],
      [
        "fast-paced",
        "adj. 步调快的；节奏快的"
      ],
      [
        "memory",
        "n. 记忆力；记忆"
      ],
      [
        "since",
        "conj. & prep. 自……以来"
      ],
      [
        "gold",
        "adj. 金的，金制的；金色的；n. 金；黄金；金色"
      ],
      [
        "medal",
        "n. 奖章；勋章；纪念章"
      ],
      [
        "victory",
        "n. 胜利；成功"
      ],
      [
        "achievement",
        "n. 成就；完成"
      ],
      [
        "already",
        "adv. 已经；早已"
      ],
      [
        "nowadays",
        "adv. 现今；目前"
      ],
      [
        "refer",
        "v. 指；提到；涉及"
      ],
      [
        "hockey",
        "n. 冰球；曲棍球"
      ],
      [
        "diving",
        "n. 跳水运动；潜水"
      ],
      [
        "coach",
        "n. 教练"
      ],
      [
        "courage",
        "n. 勇气；勇敢"
      ],
      [
        "influence",
        "v. & n. 影响"
      ],
      [
        "shed",
        "v. 流，洒；落；去除"
      ],
      [
        "tear",
        "n. 眼泪；泪珠；泪水"
      ],
      [
        "glory",
        "n. 光荣；辉煌；荣誉"
      ],
      [
        "nation",
        "n. 国家；民族"
      ],
      [
        "determination",
        "n. 决心"
      ],
      [
        "teamwork",
        "n. 团队合作"
      ],
      [
        "tough",
        "adj. 困难的；坚韧的"
      ],
      [
        "shot",
        "n. 击球；射击；发射"
      ],
      [
        "blame",
        "v. 责备；归咎于；n. 责备；指责"
      ],
      [
        "encouragement",
        "n. 鼓励"
      ],
      [
        "positive",
        "adj. 积极的；正面的"
      ],
      [
        "atmosphere",
        "n. 气氛；大气"
      ],
      [
        "court",
        "n. 球场；法院；宫廷"
      ],
      [
        "rope",
        "n. 绳；绳索"
      ],
      [
        "sit-up",
        "n. 仰卧起坐"
      ],
      [
        "push-up",
        "n. 俯卧撑"
      ],
      [
        "compete",
        "v. 竞争；参加比赛"
      ],
      [
        "balance",
        "v. 使平衡；相抵；n. 平衡；余额"
      ],
      [
        "chopstick",
        "n. 筷子"
      ],
      [
        "modern",
        "adj. 现代的；先进的"
      ],
      [
        "meeting",
        "n. 会议；集会"
      ],
      [
        "international",
        "adj. 国际的"
      ],
      [
        "found",
        "v. 创建；创办；建立"
      ],
      [
        "background",
        "n. 底色；背景"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8b-u4",
    "name": "八年级下册 Unit 4 (Rules make for a better life!)",
    "grade": "初中",
    "unit": "八年级下册 · Unit 4 Rules make for a better life!",
    "pairs": [
      [
        "mobile",
        "adj. 移动式的"
      ],
      [
        "entrance",
        "n. 入口；进入"
      ],
      [
        "likely",
        "adj. 很可能的；似乎合适的；adv. 很可能"
      ],
      [
        "record",
        "v. 录制；记录；记载；n. 记录；唱片"
      ],
      [
        "copyright",
        "n. 版权；著作权"
      ],
      [
        "law",
        "n. 法律；法规；法学"
      ],
      [
        "download",
        "v. 下载"
      ],
      [
        "public",
        "adj. 公共的；公众的"
      ],
      [
        "silence",
        "n. 沉默；寂静"
      ],
      [
        "golden",
        "adj. 珍贵的；金的"
      ],
      [
        "footprint",
        "n. 脚印；足迹"
      ],
      [
        "promote",
        "v. 促进；提升；促销"
      ],
      [
        "rule",
        "n. 规则；规章；统治"
      ],
      [
        "common",
        "adj. 共同的；普通的"
      ],
      [
        "citizen",
        "n. 公民；市民"
      ],
      [
        "regulate",
        "v. 约束；调节；控制"
      ],
      [
        "pedestrian",
        "n. 行人；步行者"
      ],
      [
        "cyclist",
        "n. 骑自行车的人"
      ],
      [
        "therefore",
        "adv. 因此；所以"
      ],
      [
        "signal",
        "n. 标志；指示灯；信号"
      ],
      [
        "lane",
        "n. 车道；小路"
      ],
      [
        "passenger",
        "n. 乘客；旅客"
      ],
      [
        "seat",
        "n. 座位；席位"
      ],
      [
        "belt",
        "n. 带；腰带"
      ],
      [
        "zebra",
        "n. 斑马"
      ],
      [
        "crossing",
        "n. 人行横道"
      ],
      [
        "cross",
        "v. 横过；越过"
      ],
      [
        "according to",
        "prep. 根据"
      ],
      [
        "suitable",
        "adj. 合适的；适当的"
      ],
      [
        "spoken",
        "adj. 口头的；口语的"
      ],
      [
        "somewhere",
        "adv. 在某处"
      ],
      [
        "yell",
        "v. 大叫；叫喊；n. 喊声；喊叫"
      ],
      [
        "hallway",
        "n. 走廊；过道"
      ],
      [
        "test",
        "n. & v. 测试；检验"
      ],
      [
        "recognise",
        "v. 接受；认识；认出"
      ],
      [
        "disrespectful",
        "adj. 无礼的；不尊敬的"
      ],
      [
        "western",
        "adj. 西方的；西部的"
      ],
      [
        "distance",
        "n. 距离；间隔；远方"
      ],
      [
        "rude",
        "adj. 无礼的；粗鲁的"
      ],
      [
        "depend",
        "v. 取决于；依靠"
      ],
      [
        "shake",
        "v. 摇；摇动"
      ],
      [
        "hide",
        "v. 隐藏；躲藏"
      ],
      [
        "hood",
        "n. 兜帽；折叠式车篷"
      ],
      [
        "boundary",
        "n. 界限；分界线"
      ],
      [
        "warn",
        "v. 警告；提醒"
      ],
      [
        "nod",
        "v. 点头；打盹"
      ],
      [
        "society",
        "n. 社会；社团"
      ],
      [
        "ever",
        "adv. 从来；曾经；始终"
      ],
      [
        "false",
        "adj. 假的；错误的"
      ],
      [
        "negative",
        "adj. 有害的；消极的"
      ],
      [
        "litter",
        "v. 乱扔；使乱七八糟；n. 垃圾；乱放的杂物"
      ],
      [
        "mess",
        "n. 肮脏；杂乱；混乱"
      ],
      [
        "strange",
        "adj. 奇怪的；陌生的"
      ],
      [
        "within",
        "prep. 在……之内"
      ],
      [
        "airport",
        "n. 机场；航空站"
      ],
      [
        "board",
        "v. 上船（或火车、飞机等）；n. 板；木板"
      ],
      [
        "either",
        "adv. 也（用于否定词组后）；det. & pron. （两者中的）任何一个"
      ],
      [
        "punish",
        "v. 处罚；惩罚"
      ],
      [
        "pack",
        "v. 备有；收拾（行李）；装（箱）；n. 大背包；一捆；一包"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8b-u5",
    "name": "八年级下册 Unit 5 (Great inventions)",
    "grade": "初中",
    "unit": "八年级下册 · Unit 5 Great inventions",
    "pairs": [
      [
        "invention",
        "n. 发明；创造"
      ],
      [
        "greatly",
        "adv. 大大地；非常；很"
      ],
      [
        "telephone",
        "n. 电话；电话机"
      ],
      [
        "easily",
        "adv. 容易地；不费力地"
      ],
      [
        "bulb",
        "n. 电灯泡"
      ],
      [
        "machine",
        "n. 机器；机械装置"
      ],
      [
        "powered",
        "adj. 由……驱动的"
      ],
      [
        "knowledge",
        "n. 知识；信息"
      ],
      [
        "entertainment",
        "n. 娱乐"
      ],
      [
        "absolutely",
        "adv. 当然；完全地"
      ],
      [
        "invent",
        "v. 发明；创造；虚构"
      ],
      [
        "period",
        "n. 时期；阶段"
      ],
      [
        "fascinating",
        "adj. 极有吸引力的"
      ],
      [
        "creativity",
        "n. 创造力；创造性"
      ],
      [
        "wheel",
        "n. 轮子；车轮；方向盘"
      ],
      [
        "wagon",
        "n. 四轮载重马车（或牛车）；小推车"
      ],
      [
        "power",
        "n. 动力；能力；权力；电力；v. 驱动；推动"
      ],
      [
        "compass",
        "n. 指南针；罗盘"
      ],
      [
        "canal",
        "n. 运河；灌溉渠"
      ],
      [
        "waterway",
        "n. 水路；航道"
      ],
      [
        "speed",
        "n. 速度；速率；v. 加速；促进"
      ],
      [
        "eco-friendly",
        "adj. 环保的"
      ],
      [
        "spaceship",
        "n. （航天）飞船"
      ],
      [
        "widely",
        "adv. 广泛地；普遍地"
      ],
      [
        "tool",
        "n. 工具；方法"
      ],
      [
        "spell",
        "v. 拼写；拼成"
      ],
      [
        "print",
        "v. 印刷；打印；发表"
      ],
      [
        "dictionary",
        "n. 词典；字典"
      ],
      [
        "simply",
        "adv. 简单地；仅仅"
      ],
      [
        "AI",
        "abbr. (=artificial intelligence) 人工智能"
      ],
      [
        "definition",
        "n. 释义；解释"
      ],
      [
        "application",
        "n. (=app) 应用程序；应用；申请；请求"
      ],
      [
        "pour",
        "v. 倒；下大雨"
      ],
      [
        "pasteurize",
        "v. 用巴氏杀菌法消毒"
      ],
      [
        "process",
        "n. 过程；流程；v. 处理；加工"
      ],
      [
        "heat",
        "v. 加热；（使）变暖；n. 热；温度"
      ],
      [
        "raw",
        "adj. 未经加工的；生的"
      ],
      [
        "bacteria",
        "n. 细菌"
      ],
      [
        "germ",
        "n. 病菌；细菌；微生物"
      ],
      [
        "dairy",
        "n. 牛奶场；乳品店；乳制品；adj. 牛奶的；乳品业的"
      ],
      [
        "scientist",
        "n. 科学家"
      ],
      [
        "microbiologist",
        "n. 微生物学家"
      ],
      [
        "toast",
        "n. 干杯；敬酒；烤面包片；v. 为……干杯；烤"
      ],
      [
        "freeze",
        "v. （使）冻结；结冰"
      ],
      [
        "refrigerator",
        "n. (=fridge) 冰箱"
      ],
      [
        "energy",
        "n. 能量；能源"
      ],
      [
        "emperor",
        "n. 皇帝"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8b-u6",
    "name": "八年级下册 Unit 6 (I love literature!)",
    "grade": "初中",
    "unit": "八年级下册 · Unit 6 I love literature!",
    "pairs": [
      [
        "literature",
        "n. 文学；文学作品"
      ],
      [
        "fable",
        "n. 寓言；寓言故事；谎言"
      ],
      [
        "fairy tale",
        "n. 童话故事"
      ],
      [
        "meaningful",
        "adj. 意味深长的"
      ],
      [
        "moral",
        "n. 寓意；品行"
      ],
      [
        "fiction",
        "n. 小说；虚构的事"
      ],
      [
        "novel",
        "n. （长篇）小说；adj. 新颖的；与众不同的"
      ],
      [
        "quarter",
        "n. 四分之一；一刻钟"
      ],
      [
        "underwater",
        "adj. 水下的"
      ],
      [
        "discovery",
        "n. 发现；发觉"
      ],
      [
        "familiar",
        "adj. 熟悉的"
      ],
      [
        "inspiration",
        "n. 灵感"
      ],
      [
        "honest",
        "adj. 诚实的；老实的"
      ],
      [
        "woodcutter",
        "n. 樵夫"
      ],
      [
        "axe",
        "n. 斧"
      ],
      [
        "appear",
        "v. 出现；似乎；抵达"
      ],
      [
        "suddenly",
        "adv. 突然；忽然"
      ],
      [
        "silver",
        "n. 银；银币；银白色；adj. 银色的；银白色的"
      ],
      [
        "honesty",
        "n. 诚实；老实"
      ],
      [
        "policy",
        "n. 为人之道；政策"
      ],
      [
        "empty",
        "adj. 空的；无意义的"
      ],
      [
        "wonderland",
        "n. 仙境；奇境"
      ],
      [
        "mad",
        "adj. 很生气；疯的"
      ],
      [
        "frightened",
        "adj. 害怕的；受惊的"
      ],
      [
        "dare",
        "v. 敢于"
      ],
      [
        "frozen",
        "adj. 冰封的；封冻的"
      ],
      [
        "musician",
        "n. 乐师；音乐家"
      ],
      [
        "tranquil",
        "adj. 安静的"
      ],
      [
        "hoar frost",
        "n. 霜；冰霜"
      ],
      [
        "bow",
        "v. 低（头）；鞠躬"
      ],
      [
        "homesickness",
        "n. 思乡"
      ],
      [
        "tune",
        "n. 曲调；曲子；v. 调音；调整"
      ],
      [
        "weigh",
        "v. 认真考虑；权衡；称重量"
      ],
      [
        "poetry",
        "n. 诗歌；诗"
      ],
      [
        "dollar",
        "n. 元（美国、加拿大、澳大利亚等国的货币单位）"
      ],
      [
        "office",
        "n. 办公室；办公楼"
      ],
      [
        "lawyer",
        "n. 律师"
      ],
      [
        "cash",
        "n. 现金；金钱"
      ],
      [
        "packet",
        "n. 小袋；小包；小盒"
      ],
      [
        "forever",
        "adv. 永远"
      ],
      [
        "smooth",
        "adj. 光滑的；平整的"
      ],
      [
        "refuse",
        "v. 拒绝；回绝"
      ],
      [
        "attack",
        "v. & n. 攻击"
      ],
      [
        "brave",
        "adj. 勇敢的；无畏的"
      ],
      [
        "mention",
        "v. 提到；写到；说到"
      ],
      [
        "palace",
        "n. 王宫；宫殿；总统府"
      ],
      [
        "himself",
        "pron. 他自己"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8b-u7",
    "name": "八年级下册 Unit 7 (The value of money)",
    "grade": "初中",
    "unit": "八年级下册 · Unit 7 The value of money",
    "pairs": [
      [
        "bedroom",
        "n. 卧室"
      ],
      [
        "collection",
        "n. 收藏品；作品集"
      ],
      [
        "stamp",
        "n. 邮票；印；印记"
      ],
      [
        "shell",
        "n. 贝壳；壳；壳体"
      ],
      [
        "currency",
        "n. 货币"
      ],
      [
        "spade",
        "n. 锹；铲"
      ],
      [
        "BCE",
        "abbr. (=before the Common Era) 公元前"
      ],
      [
        "coin",
        "n. 金属货币；硬币"
      ],
      [
        "dynasty",
        "n. 朝代"
      ],
      [
        "trading",
        "n. 交易；贸易"
      ],
      [
        "digital",
        "adj. 数字式的；数码的"
      ],
      [
        "patent",
        "n. 专利；专利证书；adj. 有专利的"
      ],
      [
        "transfer",
        "n. 转让；转移"
      ],
      [
        "female",
        "adj. 女性的；雌的"
      ],
      [
        "paratrooper",
        "n. 空降兵"
      ],
      [
        "husband",
        "n. 丈夫"
      ],
      [
        "medical",
        "adj. 医学的；医疗的"
      ],
      [
        "prescription",
        "n. 处方；药方"
      ],
      [
        "military",
        "adj. 军事的；军队的"
      ],
      [
        "uniform",
        "n. 制服；统一服装；adj. 一致的"
      ],
      [
        "savings",
        "n. 存款"
      ],
      [
        "exchange",
        "n. & v. 交换；交流"
      ],
      [
        "trade",
        "v. 交换；交易；n. 交易；贸易"
      ],
      [
        "afford",
        "v. 买得起；承担得起"
      ],
      [
        "achieve",
        "v. 达到；完成"
      ],
      [
        "goal",
        "n. 目标；目的；球门"
      ],
      [
        "college",
        "n. 大学；学院"
      ],
      [
        "peace",
        "n. 和平；安静"
      ],
      [
        "wisely",
        "adv. 聪明地；明智地"
      ],
      [
        "responsibly",
        "adv. 认真负责地；明事理地；可信赖地"
      ],
      [
        "grateful",
        "adj. 感激的"
      ],
      [
        "sale",
        "n. 特价销售；销售；销售量"
      ],
      [
        "cotton",
        "n. 棉；棉花；棉织物"
      ],
      [
        "blouse",
        "n. （女士）衬衫"
      ],
      [
        "disappointed",
        "adj. 失望的"
      ],
      [
        "expensive",
        "adj. 昂贵的"
      ],
      [
        "price",
        "n. 价格；代价；v. 给……定价；标价"
      ],
      [
        "curious",
        "adj. 求知欲强的；好奇的"
      ],
      [
        "patiently",
        "adv. 耐心地"
      ],
      [
        "desire",
        "v. 渴望；期望；n. 愿望；渴望；欲望"
      ],
      [
        "manage",
        "v. 明智地使用（金钱、时间、信息等）；管理"
      ],
      [
        "decision",
        "n. 决定；抉择"
      ],
      [
        "none",
        "pron. 没有一个；毫无"
      ],
      [
        "pocket",
        "n. 口袋"
      ],
      [
        "cent",
        "n. 分；分币"
      ],
      [
        "violin",
        "n. 小提琴"
      ],
      [
        "population",
        "n. 人口"
      ],
      [
        "standard",
        "adj. （符合）标准的；n. 标准，规范"
      ],
      [
        "unit",
        "n. 单位；单元"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-8b-u8",
    "name": "八年级下册 Unit 8 (Natural disasters)",
    "grade": "初中",
    "unit": "八年级下册 · Unit 8 Natural disasters",
    "pairs": [
      [
        "disaster",
        "n. 灾难；灾害"
      ],
      [
        "earthquake",
        "n. 地震"
      ],
      [
        "typhoon",
        "n. 台风"
      ],
      [
        "wildfire",
        "n. 野火"
      ],
      [
        "powerful",
        "adj. 力量大的"
      ],
      [
        "object",
        "n. 物体；目标；宾语；v. 反对"
      ],
      [
        "indoors",
        "adv. 在室内"
      ],
      [
        "shut",
        "v. 关闭；（使）关门；adj. 关闭；停业"
      ],
      [
        "lightning",
        "n. 闪电"
      ],
      [
        "authority",
        "n. 官方；权力"
      ],
      [
        "advise",
        "v. 建议；劝告"
      ],
      [
        "throat",
        "n. 喉咙；咽喉"
      ],
      [
        "lung",
        "n. 肺"
      ],
      [
        "occur",
        "v. 发生；出现"
      ],
      [
        "anytime",
        "adv. 在任何时候"
      ],
      [
        "survival",
        "n. 生存；幸存"
      ],
      [
        "secondary",
        "adj. 次生的"
      ],
      [
        "landslide",
        "n. 滑坡，崩塌"
      ],
      [
        "destruction",
        "n. 破坏；毁灭"
      ],
      [
        "tsunami",
        "n. 海啸"
      ],
      [
        "coastal",
        "adj. 沿海的"
      ],
      [
        "damage",
        "v. & n. 损害；毁坏"
      ],
      [
        "nuclear",
        "adj. 原子能的；核能的"
      ],
      [
        "explosion",
        "n. 爆炸"
      ],
      [
        "radioactivity",
        "n. 放射线；放射性"
      ],
      [
        "highlight",
        "v. 突出；强调；n. 最精彩的部分"
      ],
      [
        "chain",
        "n. 一连串（人或事）；链子"
      ],
      [
        "per",
        "prep. 每；每一"
      ],
      [
        "amount",
        "n. 数量；数额"
      ],
      [
        "overflow",
        "v. & n. 漫出"
      ],
      [
        "destroy",
        "v. 破坏；消灭"
      ],
      [
        "troop",
        "n. 军队；士兵；连队"
      ],
      [
        "successfully",
        "adv. 成功地"
      ],
      [
        "grassland",
        "n. 草原；草地"
      ],
      [
        "badly",
        "adv. 严重地；非常"
      ],
      [
        "real",
        "adj. 真实的；实在的"
      ],
      [
        "gate",
        "n. 闸门；大门；大门口"
      ],
      [
        "aim",
        "v. 力求达到；目的是；瞄准；n. 目的；目标；瞄准"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-9a-u1",
    "name": "九年级上册 Unit 1 (Staying healthy)",
    "grade": "初中",
    "unit": "九年级上册 · Unit 1 Staying healthy",
    "pairs": [
      [
        "congratulation",
        "n. 祝贺"
      ],
      [
        "ache",
        "v. & n. 疼痛"
      ],
      [
        "hamburger",
        "n. 汉堡"
      ],
      [
        "biscuit",
        "n. 饼干"
      ],
      [
        "stomachache",
        "n. 胃痛；腹痛"
      ],
      [
        "thirsty",
        "adj. 渴的；干旱的"
      ],
      [
        "iced",
        "adj. 冰镇的；装冰的"
      ],
      [
        "pill",
        "n. 药丸；药片"
      ],
      [
        "forehead",
        "n. 前额，额头"
      ],
      [
        "pale",
        "adj. 苍白的；暗淡的"
      ],
      [
        "sensible",
        "adj. 合理的；明智的"
      ],
      [
        "dietary",
        "adj. 饮食的"
      ],
      [
        "guideline",
        "n. 指南；参考；准则"
      ],
      [
        "bottom",
        "n. 底部，最下部；adj. 底部的；最后的"
      ],
      [
        "grain",
        "n. 谷物；颗粒"
      ],
      [
        "cereal",
        "n. 谷物；谷类食物"
      ],
      [
        "based",
        "adj. 以……为重要部分；（以某事）为基础（或根据）"
      ],
      [
        "mutton",
        "n. 羊肉"
      ],
      [
        "soybean",
        "n. 大豆"
      ],
      [
        "nut",
        "n. 坚果；螺母"
      ],
      [
        "base",
        "n. 根基；基底；基础；v. 以……为据点"
      ],
      [
        "regular",
        "adj. 频繁的；有规律的"
      ],
      [
        "pressure",
        "n. 压力；压强"
      ],
      [
        "energetic",
        "adj. 精力充沛的"
      ],
      [
        "unable",
        "adj. 不能的；无能力的"
      ],
      [
        "brush",
        "v. 刷；拂；n. 刷子；画笔"
      ],
      [
        "tooth",
        "n. (pl. teeth) 牙齿"
      ],
      [
        "wheelchair",
        "n. 轮椅"
      ],
      [
        "laptop",
        "n. 笔记本电脑"
      ],
      [
        "married",
        "adj. 已婚的；结婚的"
      ],
      [
        "son",
        "n. 儿子；孩子"
      ],
      [
        "kick",
        "v. 踢；踹"
      ],
      [
        "daughter",
        "n. 女儿"
      ],
      [
        "keyboard",
        "n. 键盘式电子乐器；键盘"
      ],
      [
        "disabled",
        "adj. 残疾的；无能力的"
      ],
      [
        "cloud",
        "n. 云；一团；阴影"
      ],
      [
        "lining",
        "n. 内衬；衬层"
      ],
      [
        "jog",
        "v. 慢跑"
      ],
      [
        "bone",
        "n. 骨；骨骼"
      ],
      [
        "mood",
        "n. 情绪；心情"
      ],
      [
        "belonging",
        "n. 归属"
      ],
      [
        "belong",
        "v. 适应；属于"
      ],
      [
        "judgment",
        "n. 评价；看法"
      ],
      [
        "bat",
        "n. 球板；球拍"
      ],
      [
        "relaxed",
        "adj. 放松的；自在的"
      ],
      [
        "illness",
        "n. 疾病；病"
      ],
      [
        "cancer",
        "n. 癌；癌症"
      ],
      [
        "whenever",
        "conj. 无论何时"
      ],
      [
        "somebody",
        "pron. (=someone) 某人；重要人物"
      ],
      [
        "account",
        "n. 解释；账目；描述"
      ],
      [
        "tradition",
        "n. 传统；传统的信仰（或风俗）"
      ],
      [
        "fit",
        "adj. 健康的；适合的；v. 适合"
      ],
      [
        "kung fu",
        "n. 功夫（中国武术）"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-9a-u2",
    "name": "九年级上册 Unit 2 (Communication)",
    "grade": "初中",
    "unit": "九年级上册 · Unit 2 Communication",
    "pairs": [
      [
        "misunderstanding",
        "n. 误会；误解"
      ],
      [
        "fix",
        "v. 修理；安装"
      ],
      [
        "difficulty",
        "n. 困难；困境"
      ],
      [
        "partner",
        "n. 伙伴；搭档"
      ],
      [
        "succeed",
        "v. 成功；继承"
      ],
      [
        "satisfied",
        "adj. 满意的"
      ],
      [
        "hate",
        "n. & v. 憎恨；厌恶"
      ],
      [
        "anger",
        "n. 怒；怒火"
      ],
      [
        "seriously",
        "adv. 严重地；严肃地"
      ],
      [
        "hopefully",
        "adv. 有希望地"
      ],
      [
        "president",
        "n. 主席；总统"
      ],
      [
        "council",
        "n. 委员会；理事会"
      ],
      [
        "opinion",
        "n. 意见；想法"
      ],
      [
        "successful",
        "adj. 成功的"
      ],
      [
        "bake",
        "n. 烘烤食品；v. 烘烤；烘焙"
      ],
      [
        "divide",
        "v. （使）分开；分配"
      ],
      [
        "charity",
        "n. 慈善；慈善机构"
      ],
      [
        "agreement",
        "n. （意见或看法）一致；协定"
      ],
      [
        "satisfy",
        "v. 使满意；使满足"
      ],
      [
        "proper",
        "adj. 恰当的；正确的"
      ],
      [
        "joke",
        "n. 笑话；玩笑；笑柄；v. 开玩笑；说笑话"
      ],
      [
        "listener",
        "n. 听者；听众"
      ],
      [
        "contact",
        "n. 接触；联系；v. 联系；联络"
      ],
      [
        "promise",
        "n. & v. 承诺"
      ],
      [
        "cancel",
        "v. 取消；终止"
      ],
      [
        "leader",
        "n. 领导者；首领"
      ],
      [
        "disappointment",
        "n. 失望"
      ],
      [
        "absent",
        "adj. 缺席的"
      ],
      [
        "paragraph",
        "n. 段；段落"
      ],
      [
        "shame",
        "n. 羞耻；耻辱"
      ],
      [
        "silly",
        "adj. 愚蠢的；傻的"
      ],
      [
        "solve",
        "v. 解决；解答"
      ],
      [
        "instruction",
        "n. 指示；命令"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-9a-u3",
    "name": "九年级上册 Unit 3 (Arts enrich our life)",
    "grade": "初中",
    "unit": "九年级上册 · Unit 3 Arts enrich our life",
    "pairs": [
      [
        "playwright",
        "n. 剧作家"
      ],
      [
        "translate",
        "v. 被翻译；翻译"
      ],
      [
        "enrich",
        "v. 充实；使丰富"
      ],
      [
        "alive",
        "adj. 继续存在；活着；有活力"
      ],
      [
        "worth",
        "adj. 值得，有价值"
      ],
      [
        "artwork",
        "n. 艺术作品；插图"
      ],
      [
        "calligraphy",
        "n. 书法"
      ],
      [
        "drama",
        "n. 戏剧；戏剧艺术"
      ],
      [
        "legendary",
        "adj. 传奇的；著名的；传说的"
      ],
      [
        "ink",
        "n. 墨水；墨汁；油墨"
      ],
      [
        "slab",
        "n. 厚板，厚块；厚片"
      ],
      [
        "lay",
        "v. 放置；铺放；产（卵）"
      ],
      [
        "grind",
        "v. 磨碎；碾碎"
      ],
      [
        "immerse",
        "v. 使浸没于；沉浸在"
      ],
      [
        "grab",
        "v. 抓住；攫取；n. 夺取；抓取"
      ],
      [
        "harmony",
        "n. 和谐；协调"
      ],
      [
        "rhythm",
        "n. 节奏；韵律"
      ],
      [
        "source",
        "n. 来源；起源；原因"
      ],
      [
        "distinct",
        "adj. 独特的；有区别的"
      ],
      [
        "calligrapher",
        "n. 书法家"
      ],
      [
        "mix",
        "v. 混和"
      ],
      [
        "emotion",
        "n. 情感；情绪"
      ],
      [
        "stroke",
        "n. 笔画"
      ],
      [
        "angle",
        "n. 角度；立场"
      ],
      [
        "appreciate",
        "v. 欣赏；感激"
      ],
      [
        "impressive",
        "adj. 令人赞叹的；给人印象深刻的"
      ],
      [
        "artistic",
        "adj. 艺术的"
      ],
      [
        "position",
        "n. 地位；位置"
      ],
      [
        "audience",
        "n. 观众，听众"
      ],
      [
        "dialogue",
        "n. 对话，对白"
      ],
      [
        "couple",
        "n. 数个；一对"
      ],
      [
        "complex",
        "adj. 复杂的；难懂的"
      ],
      [
        "actor",
        "n. 演员"
      ],
      [
        "actress",
        "n. 女演员"
      ],
      [
        "director",
        "n. 导演；经理"
      ],
      [
        "involve",
        "v. 包含；涉及"
      ],
      [
        "budget",
        "n. 预算"
      ],
      [
        "comedy",
        "n. 喜剧；诙谐"
      ],
      [
        "humour",
        "n. 幽默；幽默感"
      ],
      [
        "wander",
        "n. & v. 游荡"
      ],
      [
        "war",
        "n. 战争；斗争"
      ],
      [
        "battle",
        "n. 战役；战斗"
      ],
      [
        "contribution",
        "n. 贡献；捐款"
      ],
      [
        "painter",
        "n. 画家；油漆匠"
      ],
      [
        "itself",
        "pron. 它本身；它自己"
      ],
      [
        "artist",
        "n. 艺术家；画家；大师"
      ],
      [
        "exception",
        "n. 例外"
      ],
      [
        "lifetime",
        "n. 一生；终生"
      ],
      [
        "master",
        "n. 绘画大师；能手"
      ],
      [
        "among",
        "prep. 在（三者或以上）中"
      ],
      [
        "dwell",
        "v. 居住；栖身"
      ],
      [
        "masterpiece",
        "n. 杰作"
      ],
      [
        "surround",
        "v. 环绕；包围"
      ],
      [
        "size",
        "n. 大小；尺寸"
      ],
      [
        "closely",
        "adv. 接近地；亲密地"
      ],
      [
        "detail",
        "n. 细微之处；局部"
      ],
      [
        "peaceful",
        "adj. 平静的；和平的"
      ],
      [
        "significant",
        "adj. 有重大意义的；重要的；显著的"
      ],
      [
        "wife",
        "n. (pl. wives) 妻子"
      ],
      [
        "hat",
        "n. （常指带檐的）帽子"
      ],
      [
        "prince",
        "n. 王子"
      ],
      [
        "whatever",
        "pron. 无论什么；任何"
      ],
      [
        "god",
        "n. 神；上帝；极崇拜的人"
      ],
      [
        "honey",
        "n. 宝贝；蜂蜜"
      ],
      [
        "marry",
        "v. （和某人）结婚"
      ],
      [
        "fool",
        "n. 傻瓜；蠢人；v. 欺骗；戏弄"
      ],
      [
        "ours",
        "pron. 我们的"
      ],
      [
        "coast",
        "n. 海岸；海滨"
      ],
      [
        "quality",
        "n. 特征；质量；品质"
      ],
      [
        "style",
        "n. 风格；方式；样式"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-9a-u4",
    "name": "九年级上册 Unit 4 (Great people)",
    "grade": "初中",
    "unit": "九年级上册 · Unit 4 Great people",
    "pairs": [
      [
        "hero",
        "n. 英雄；偶像"
      ],
      [
        "hybrid",
        "n. 杂交植物；杂种动物"
      ],
      [
        "gifted",
        "adj. 有天赋的；有才华的"
      ],
      [
        "rocket",
        "n. 火箭；火箭武器"
      ],
      [
        "spare",
        "v. 不吝惜（时间、金钱）；adj. 闲置的；备用的"
      ],
      [
        "rocketry",
        "n. 火箭学；火箭技术"
      ],
      [
        "mathematician",
        "n. 数学家"
      ],
      [
        "extend",
        "v. 扩展；延伸；给予"
      ],
      [
        "decimal",
        "adj. 小数的；十进位的"
      ],
      [
        "army",
        "n. 陆军部队；陆军"
      ],
      [
        "pirate",
        "n. 海盗"
      ],
      [
        "sail",
        "v. & n. 航行"
      ],
      [
        "voyage",
        "n. 航行；航海"
      ],
      [
        "glad",
        "adj. 高兴的；乐意的"
      ],
      [
        "intelligence",
        "n. 智慧"
      ],
      [
        "universe",
        "n. 宇宙；世界"
      ],
      [
        "theory",
        "n. 理论；学说；原理"
      ],
      [
        "relativity",
        "n. 相对论；相对性"
      ],
      [
        "article",
        "n. 文章；条款；物品"
      ],
      [
        "pioneer",
        "n. 先驱；先锋"
      ],
      [
        "receive",
        "v. 收到；接纳"
      ],
      [
        "prize",
        "n. 奖；奖品；奖赏"
      ],
      [
        "weapon",
        "n. 武器；兵器"
      ],
      [
        "conclusion",
        "n. 结论；结尾"
      ],
      [
        "course",
        "n. 进展；课程"
      ],
      [
        "planetary",
        "adj. 行星的"
      ],
      [
        "writer",
        "n. 作家；作者"
      ],
      [
        "educator",
        "n. 教育家"
      ],
      [
        "blind",
        "adj. 瞎的；失明的"
      ],
      [
        "deaf",
        "adj. 聋的"
      ],
      [
        "essay",
        "n. 文章；短文"
      ],
      [
        "peanut",
        "n. 花生"
      ],
      [
        "shade",
        "n. 树荫；阴凉处；阴影"
      ],
      [
        "agriculture",
        "n. 农学；农业"
      ],
      [
        "variety",
        "n. 种类；多样化"
      ],
      [
        "introduction",
        "n. 引进；介绍"
      ],
      [
        "production",
        "n. 产量；生产"
      ],
      [
        "tirelessly",
        "adv. 不知厌倦地"
      ],
      [
        "soldier",
        "n. 士兵；军人"
      ],
      [
        "socialism",
        "n. 社会主义"
      ],
      [
        "pancake",
        "n. 薄饼；烙饼"
      ],
      [
        "worst",
        "adv. 最坏（badly 的最高级）；adj. 最坏的（bad 的最高级）"
      ],
      [
        "operate",
        "v. 动手术；经营；（使）运转；操作"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-9a-u5",
    "name": "九年级上册 Unit 5 (Culture shapes us!)",
    "grade": "初中",
    "unit": "九年级上册 · Unit 5 Culture shapes us!",
    "pairs": [
      [
        "Chinatown",
        "n. 唐人街；中国城"
      ],
      [
        "crowded",
        "adj. 拥挤的；充满的"
      ],
      [
        "balloon",
        "n. 气球"
      ],
      [
        "chili",
        "n. 辣椒"
      ],
      [
        "pepper",
        "n. 胡椒粉；甜椒"
      ],
      [
        "spicy",
        "adj. 加有香料的；辛辣的"
      ],
      [
        "spoon",
        "n. 勺子；匙"
      ],
      [
        "fork",
        "n. 餐叉；叉"
      ],
      [
        "ant",
        "n. 蚂蚁"
      ],
      [
        "collapse",
        "v. （突然）倒塌，坍塌"
      ],
      [
        "dyke",
        "n. 堤；坝"
      ],
      [
        "mile",
        "n. 英里"
      ],
      [
        "penny",
        "n. 便士"
      ],
      [
        "pound",
        "n. 英镑；磅"
      ],
      [
        "foolish",
        "adj. 愚蠢的；傻的"
      ],
      [
        "image",
        "n. 形象；印象；图像"
      ],
      [
        "being",
        "n. 存在；生存；生物"
      ],
      [
        "pronounce",
        "v. 发音；读音"
      ],
      [
        "manner",
        "n. 习俗；方式"
      ],
      [
        "Canadian",
        "adj. 加拿大的；n. 加拿大人"
      ],
      [
        "modest",
        "adj. 谦虚的；适度的"
      ],
      [
        "virtue",
        "n. 美德；德行；优点"
      ],
      [
        "praise",
        "v. & n. 称赞；表扬；赞扬"
      ],
      [
        "cost",
        "n. & v. 花费；损失"
      ],
      [
        "guest",
        "n. 客人；宾客；嘉宾"
      ],
      [
        "plate",
        "n. 盘子；碟子"
      ],
      [
        "extra",
        "adj. 额外的；附加的"
      ],
      [
        "waiter",
        "n. 服务员"
      ],
      [
        "Australian",
        "adj. 澳大利亚的；澳大利亚人的；n. 澳大利亚人"
      ],
      [
        "accept",
        "v. 接受；同意；承认"
      ],
      [
        "lemon",
        "n. 柠檬；柠檬汁"
      ],
      [
        "coffee",
        "n. 咖啡；咖啡色"
      ],
      [
        "themselves",
        "pron. 他们（或她们、它们）自己"
      ],
      [
        "overnight",
        "adv. 在夜间；在晚上；adj. 晚上的"
      ],
      [
        "suggestion",
        "n. 建议；提议"
      ],
      [
        "noisy",
        "adj. 吵闹的；嘈杂的"
      ],
      [
        "thick",
        "adj. 厚的；浓的；粗的"
      ],
      [
        "method",
        "n. 方法；措施"
      ]
    ]
  },
  {
    "id": "builtin-jj2022-9a-u6",
    "name": "九年级上册 Unit 6 (Looking into science)",
    "grade": "初中",
    "unit": "九年级上册 · Unit 6 Looking into science",
    "pairs": [
      [
        "jar",
        "n. 罐子；一罐（的量）"
      ],
      [
        "cardboard",
        "n. 硬纸板"
      ],
      [
        "upside",
        "n. 正面"
      ],
      [
        "shall",
        "aux. （在疑问句中同 I 和 we 连用，表示提出或征求意见）；将要"
      ],
      [
        "raincoat",
        "n. 雨衣"
      ],
      [
        "tightly",
        "adv. 紧紧地；牢固地"
      ],
      [
        "conclude",
        "v. 得出结论；结束"
      ],
      [
        "tablet",
        "n. 碑；匾；药片"
      ],
      [
        "text",
        "n. 文本；文章；文稿"
      ],
      [
        "widespread",
        "adj. 普遍的"
      ],
      [
        "movable",
        "adj. 可移动的"
      ],
      [
        "printing",
        "n. 印刷；印刷术"
      ],
      [
        "quantity",
        "n. 数量；大量"
      ],
      [
        "accessible",
        "adj. 可使用的"
      ],
      [
        "general",
        "adj. 全体的；普遍的"
      ],
      [
        "available",
        "adj. 可获得的；有空的"
      ],
      [
        "industrial",
        "adj. 工业的；产业的"
      ],
      [
        "revolution",
        "n. 革命；巨变"
      ],
      [
        "further",
        "adv. 进一步；较远（far 的比较级）；此外；adj. 更进一步的"
      ],
      [
        "lower",
        "v. 降低；减少；把……放低；adj. 下方的"
      ],
      [
        "electronic",
        "adj. 电子的"
      ],
      [
        "increasingly",
        "adv. 越来越多地；不断增加地"
      ],
      [
        "reader",
        "n. 读者；读本"
      ],
      [
        "access",
        "v. 使用；进入；访问；n. 通道；入径"
      ],
      [
        "blueprint",
        "n. 蓝图；方案"
      ],
      [
        "complicated",
        "adj. 复杂的"
      ],
      [
        "living",
        "adj. 活着的；居住的"
      ],
      [
        "strongly",
        "adv. 深刻地；强地"
      ],
      [
        "twin",
        "n. 双胞胎之一"
      ],
      [
        "repeat",
        "v. 重复；重做"
      ],
      [
        "identify",
        "v. 确认；找到"
      ],
      [
        "relative",
        "n. 亲戚；亲属；adj. 比较的；相关联的"
      ],
      [
        "distant",
        "adj. 遥远的；不同的"
      ],
      [
        "gene",
        "n. 基因"
      ],
      [
        "interact",
        "v. 相互作用；交流"
      ],
      [
        "edit",
        "v. 编辑；编纂"
      ],
      [
        "genetic",
        "adj. 基因的；遗传学的"
      ],
      [
        "booking",
        "n. 预订；预约"
      ],
      [
        "platform",
        "n. 平台；舞台"
      ],
      [
        "navigation",
        "n. 导航；航行"
      ],
      [
        "bill",
        "n. 账单；纸币；法案"
      ],
      [
        "regardless",
        "adv. 不顾"
      ],
      [
        "review",
        "v. 回顾；复查；温习"
      ],
      [
        "climate",
        "n. 气候；风气"
      ]
    ]
  }
];

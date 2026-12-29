/* Chenggong scene index. Public UI data only. No save editing or hidden milestones. */
(()=>{
'use strict';
if(window.kust32)return;
const rows=[["shell","蜗牛的书房","奇遇","iris","uncial24","shell","拖动仰望穹顶，WASD 漫游","蜗牛内部 蜗牛壳 羽毛笔 书架 图书馆"],["loop","把路骑成一个环","奇遇","pedal","band24","loop","W 骑行，V 切视角","单车 自行车 莫比乌斯 圆形地图 双子楼 环道"],["nebula","宇宙的一生","奇遇","epoch","hall25","nebula","R 调速，空格暂停，F 切视野","公教楼 南廊 宇宙 起源 毁灭 热寂 大爆炸 星空 星云"],["train","山海线","列车","range","lime24","train","从西窗上车，看山海变换","列车 车站 火车 雪山 风景 第二条路线"],["eye","借蝴蝶的眼睛","奇遇","glide","dawn25","eye","拖动看四周，C 归还视角","第一视角 蝴蝶 视野 化蝶"],["cloudTowers","双塔间的星海","云上来信","passage","","","T 登船，Y 切换云境","云镜 云境 双子楼 星门 云境 · 星河入塔"],["station","还早站 · 西窗号","列车","rail","lime24","station","走到发光的踏板前，按 E 上车","火车 站台 车站 玻璃窗 还早 列车"],["pale","回望地球","星际","scene","","pale","空格暂停，Y 重放","暗淡蓝点 月球 地月"],["ridebird","骑单车的鹈鹕","操场","pelican","","","沿跑道跟它跑一圈","自行车 体育场 鹈鹕骑行"],["relay","晴昼空间站","奇遇","deck","airside","relay","走向观景窗，两侧可互动","空间站 太空 轨道站 天空 画画 温室 观景台"],["bank","坡道旁的两把椅子","奇遇","bank","palm3","bank","E 坐下，可以在两地接着画","草地 憬园 湖边 画画 休息 速写 地球 水边"],["lift","太空电梯","奇遇","skycar","airside","ascend","面对玻璃舱按 E，随时可以返回","太空 电梯 轨道站 空间站 飞机对面 地月港 飞升 旅行"],["airside","智华号 · 飞机草坪","飞机草坪","apron","","","靠近舷梯，按提示登机","飞机 起飞 飞行 驾驶 智华号 · 飞机草坪"],["cafe","奶蛙的晴间咖啡","遇见","hut","","","靠近奶蛙听一会儿歌","耳机 奶娃 云朵 晴间咖啡"],["dock","地月港 · 北港","星际","terminal","","land:home","沿灯带到联运台，E 登船或上楼","地月 码头 地面 飞船"],["skyharbor","地月港 · 天际候船厅","星际","terminal","","land:home","窗前放行 09 号，转身乘梯回到地面","地月港 上楼 观景 航站楼 候机厅 北港 09 发射"],["gate","图书馆 · 两位门神","遇见","gate","","","从正门进馆","猫咪 耄耋 架子 猴子 图书馆 · 两位门神"],["reading","4F　山岚阅览室","灯下万卷","reader","","",""," 4F　山岚阅览室"],["cloudLake","锦鲤游过天空","云上来信","fish","","","Y 回到写实校园","云镜 红土会堂 水池 云境 · 锦鲤入天"],["run","操场 · 追风接力","操场","track","","","","撞飞 田径场 跑步 三人组 恒园田径场 · 追风接力"],["glassWing","温室 · 追蝶","奇观","butterfly","","",""," 温室 · 追蝶"],["classMoon27","G5 · 观测课","公教楼","model","","",""," G5 · 观测课"],["riseN27","双子楼 · 上楼顶","双子楼","climb","","","E 搭乘观景梯","天台 望远镜 电梯 北楼 · 观景梯"],["dawn25","西坪花房","明天","greenhouse","","",""," 西坪 · 花房"],["sill25","白鹭湖 · 雨具铺","明天","wader","","","","伞 兔子 雨伞 小鸟 雨具铺"],["museum21","穹顶美术馆","灯下万卷","visitor","","","走近展品按 E","看画 图书馆 内部 美术展 1F　穹顶美术馆"],["tree","风向树 · 茶垄","花野","awake","","",""," 风向树 · 茶垄"],["moonCourt","月照花桥","奇观","garden","","",""," 月照花桥"],["cloudWing","云端航线","云上来信","balloons","","","","热气球 云镜 云境 · 云端航线"],["cloudGate","鹤起书山","云上来信","wings","","","","纸鹤 云镜 云境 · 鹤起书山"],["gable","公教楼 · 三重拱门","飞机草坪","colonnade","","",""," 公教楼 · 三重拱门"],["hongtu","红土会堂","书灯映水","lake","","","对准门按 E 入场","舞台 大礼堂 水池 红土会堂 · 前广场"],["whaleSide","星庭 · 听海露台","奇观","whale","","",""," 星庭 · 听海露台"],["twin","双子楼 · 雨后中轴","双子楼","square","","",""," 双子楼 · 雨后中轴"],["glassIsle","花时温室","奇观","greenhouse","","",""," 花时温室"],["shelf","左门神 · 耄耋","遇见","gate","","",""," 左门神 · 耄耋"],["loopEast","从憬园骑到另一面","奇遇","spoke","bound24","loop","W 骑行，V 切视角","第二个圆环 单车 反面 自行车"],["balloon","热气球之旅","奇遇","balloons","greenWalk","voyage20","跟随气球出发","天空 飞行"],["film","云上短片","奇遇","wings","mingde","skyfilm","切入云端镜头","短片 纸鹤"],["sat","继续我的星际旅程","星际","wide","","resume","读取原有的旅程存档","飞船 星际 继续"],["orbit","地月港 · 轨道","星际","luna","","orbit:home","F 着陆，Y 回望地球","太空 月球 地球"],["visit-binary","双晷 · 双星湖岸","星际","","","land:binary","F 升空","binary 星球 宇宙 星图"],["visit-reef","溟屿 · 深水聚落","星际","","","land:reef","F 升空","reef 星球 宇宙 星图"],["visit-grove","荧木 · 树冠之间","星际","","","land:grove","F 升空","grove 星球 宇宙 星图"],["visit-cloud","风帆 · 云上锚地","星际","","","land:cloud","F 升空","cloud 星球 宇宙 星图"],["visit-dusk","缝昼 · 沿晨昏线","星际","","","land:dusk","F 升空","dusk 星球 宇宙 星图"],["visit-ice","白潮 · 冰壳研究站","星际","","","land:ice","F 升空","ice 星球 宇宙 星图"],["visit-rogue","夜炉 · 地下热井","星际","","","land:rogue","F 升空","rogue 星球 宇宙 星图"],["visit-ring","弦田 · 旋转内壁","星际","","","land:ring","F 升空","ring 星球 宇宙 星图"],["visit-seed","雨壤 · 长期气候工程","星际","","","land:seed","F 升空","seed 星球 宇宙 星图"],["visit-echo","远响 · 非人类聚落","星际","","","land:echo","F 升空","echo 星球 宇宙 星图"],["visit-cradle","初明 · 恒星形成区","星际","","","orbit:cradle","拖动环顾，滚轮拉近","cradle 星球 宇宙 星图"],["visit-flare","焰弓 · 恒星与采光阵列","星际","","","orbit:flare","拖动环顾，滚轮拉近","flare 星球 宇宙 星图"],["visit-pair","潮伴 · 双星演化","星际","","","orbit:pair","拖动环顾，滚轮拉近","pair 星球 宇宙 星图"],["visit-pulse","守时 · 中子星与脉冲","星际","","","orbit:pulse","拖动环顾，滚轮拉近","pulse 星球 宇宙 星图"],["visit-nova","迟光 · 超新星光抵达","星际","","","orbit:nova","拖动环顾，滚轮拉近","nova 星球 宇宙 星图"],["visit-well","背光 · 引力透镜与吸积盘","星际","","","orbit:well","拖动环顾，滚轮拉近","well 星球 宇宙 星图"],["visit-belt","长尾 · 小行星与彗星","星际","","","orbit:belt","拖动环顾，滚轮拉近","belt 星球 宇宙 星图"],["visit-rings","碎玉 · 行星环内侧","星际","","","orbit:rings","拖动环顾，滚轮拉近","rings 星球 宇宙 星图"],["visit-galaxy","回眸 · 银河系外视角","星际","","","orbit:galaxy","拖动环顾，滚轮拉近","galaxy 星球 宇宙 星图"],["visit-merger","相遇 · 星系引力相互作用","星际","","","orbit:merger","拖动环顾，滚轮拉近","merger 星球 宇宙 星图"],["visit-web","织野 · 星系团与宇宙空洞","星际","","","orbit:web","拖动环顾，滚轮拉近","web 星球 宇宙 星图"],["story-a","被退回的星期四","故事","","prints","story:a","进入校园故事","失物招领处、迷宫、球场、图书馆、晴间咖啡 剧情"],["story-f","相框外的末班车","故事","","prints","story:f","进入校园故事","毕业照相台、末班车站 剧情"],["story-g","免费的九分钟","故事","","prints","story:g","进入校园故事","广播室、毕业典礼彩排 剧情"],["story-i","三个第一志愿","故事","","prints","story:i","进入校园故事","就业中心、制图室、迎新处 剧情"],["story-j","一星好评","故事","","prints","story:j","进入校园故事","夜间食堂 剧情"],["play-park","林间迷宫","游乐","","park","pick:maze","选择难度后开始","小游戏 比赛 AI 对战"],["play-shuttle","羽毛球","游乐","","shuttle","pick:bird","选择难度后开始","小游戏 比赛 AI 对战"],["play-chess","中国象棋","游乐","","chess","pick:chess","选择难度后开始","小游戏 比赛 AI 对战"],["tower","双子楼 · 听云的奶蛙","遇见","small","","",""," 双子楼 · 听云的奶蛙"],["mascot","右门神 · 小猴","遇见","","","",""," 右门神 · 小猴"],["belly","抱肚子的奶蛙","遇见","gate","","",""," 抱肚子的奶蛙"],["palm0","西入口 · 第 1 掌","十掌","","","",""," 西入口 · 第 1 掌"],["palm1","明德大道 · 第 2 掌","十掌","","","",""," 明德大道 · 第 2 掌"],["palm2","红土会堂 · 第 3 掌","十掌","","","",""," 红土会堂 · 第 3 掌"],["palm3","憬园坡路 · 第 4 掌","十掌","","","",""," 憬园坡路 · 第 4 掌"],["palm4","怡园 · 第 5 掌","十掌","","","",""," 怡园 · 第 5 掌"],["palm5","恒园 · 第 6 掌","十掌","","","",""," 恒园 · 第 6 掌"],["palm6","公教草坪 · 第 7 掌","十掌","","","",""," 公教草坪 · 第 7 掌"],["palm7","建工楼 · 第 8 掌","十掌","","","",""," 建工楼 · 第 8 掌"],["palm8","体育场外 · 第 9 掌","十掌","","","",""," 体育场外 · 第 9 掌"],["palm9","北区 · 第 10 掌","十掌","","","",""," 北区 · 第 10 掌"],["signal","路口 · 对焦手势","操场","","","",""," 路口 · 对焦手势"],["willow","湖畔垂柳","花野","","","",""," 湖畔垂柳"],["lilac","花楹步道","花野","","","",""," 花楹步道"],["cedar","雪松林","花野","","","",""," 雪松林"],["public","公教楼 · 拱廊","教室","facade","","",""," 公教楼 · 拱廊"],["score","足球场 · 滑跪和庆祝","操场","","","",""," 足球场 · 滑跪和庆祝"],["run2","北区田径场 · 追风接力","操场","","","",""," 北区田径场 · 追风接力"],["court","北区篮球 · 终场三人组","操场","","","",""," 北区篮球 · 终场三人组"],["hang","攀岩社 · 倒挂挑战","操场","","","",""," 攀岩社 · 倒挂挑战"],["park","林间迷宫","游乐","","","",""," 林间迷宫"],["shuttle","恒园 · 羽毛球场","游乐","","","",""," 恒园 · 羽毛球场"],["chess","图书馆 · 棋桌","游乐","","","",""," 图书馆 · 棋桌"],["daisy","白花坡 · 等云走过","花野","","","",""," 白花坡 · 等云走过"],["nap","金盏草甸 · 午睡","花野","","","",""," 金盏草甸 · 午睡"],["v01","林间迷宫 · 夏禾","同学","","","",""," 林间迷宫 · 夏禾"],["v02","图书馆 · 林序","同学","","","",""," 图书馆 · 林序"],["v03","恒园 · 阿川","同学","","","",""," 恒园 · 阿川"],["v04","双子楼 · 林序","同学","","","",""," 双子楼 · 林序"],["v05","公教楼 · 夏禾","同学","","","",""," 公教楼 · 夏禾"],["v06","体育场 · 阿川","同学","","","",""," 体育场 · 阿川"],["twinTree","双子楼 · 蓝花楹下","双子楼","","","",""," 双子楼 · 蓝花楹下"],["twinWindow","北楼 · 玻璃转角","双子楼","screen","","",""," 北楼 · 玻璃转角"],["twinPost","北楼 · 檐下","双子楼","","","",""," 北楼 · 檐下"],["twinLawn","双子楼 · 草坪边","双子楼","","","",""," 双子楼 · 草坪边"],["twinHedge","西门 · 林下碎光","双子楼","","","",""," 西门 · 林下碎光"],["twinWalk","西门 · 雨后小径","双子楼","","","",""," 西门 · 雨后小径"],["twinPath","北楼 · 林荫道","双子楼","","","",""," 北楼 · 林荫道"],["twinSouth","南楼 · 柱廊","双子楼","","","",""," 南楼 · 柱廊"],["twinHall","北楼 · 学生事务中心","双子楼","service","","",""," 北楼 · 学生事务中心"],["twinHallS","南楼 · 服务厅","双子楼","","","",""," 南楼 · 服务厅"],["twinArc","北楼 · 红砖廊道","双子楼","red","","",""," 北楼 · 红砖廊道"],["twinBench","北楼 · 等候区","双子楼","","","",""," 北楼 · 等候区"],["twinBike","双子楼 · 放学后","双子楼","","","",""," 双子楼 · 放学后"],["starPath","西广场 · 星庭小径","奇观","","","",""," 西广场 · 星庭小径"],["orrery","洄游星庭","奇观","whale","","",""," 洄游星庭"],["callWhale","星鲸 · 池畔","奇观","","","",""," 星鲸 · 池畔"],["harbor","晴间咖啡 · 星鲸店","奇观","","","",""," 晴间咖啡 · 星鲸店"],["moonLane","花桥 · 桃花径","奇观","","","",""," 花桥 · 桃花径"],["moonLight","月桥 · 花灯","奇观","garden","","",""," 月桥 · 花灯"],["moonShore","月桥 · 听水","奇观","","","",""," 月桥 · 听水"],["moonTea","晴间咖啡 · 月庭店","奇观","","","",""," 晴间咖啡 · 月庭店"],["glassSignal","温室 · 转动花钟","奇观","dew","","",""," 温室 · 转动花钟"],["glassTrail","温室 · 蓝羽廊","奇观","blue","","",""," 温室 · 蓝羽廊"],["glassTea","晴间咖啡 · 蝶园店","奇观","","","",""," 晴间咖啡 · 蝶园店"],["mail","图书馆 · 下一封信","遇见","","","",""," 图书馆 · 下一封信"],["prints","图书馆 · 五篇放映廊","遇见","","","",""," 图书馆 · 五篇放映廊"],["ticket","图书馆 · 第六张票","遇见","","","",""," 图书馆 · 第六张票"],["westHall","图书馆 · 西门","书灯映水","","","",""," 图书馆 · 西门"],["southCourt","图书馆 · 南庭","书灯映水","","","",""," 图书馆 · 南庭"],["cascade","图书馆 · 叠水","书灯映水","","","",""," 图书馆 · 叠水"],["northCourt","图书馆 · 北庭","书灯映水","","","",""," 图书馆 · 北庭"],["libraryEast","图书馆 · 东门","书灯映水","","","",""," 图书馆 · 东门"],["hongtuSide","红土会堂 · 水廊","书灯映水","","","",""," 红土会堂 · 水廊"],["hongtuTower","红土会堂 · 斜塔","书灯映水","","","",""," 红土会堂 · 斜塔"],["hongtuCafe","红土会堂 · 书亭","书灯映水","","","",""," 红土会堂 · 书亭"],["lilyClose","湖岸 · 红蜻点水","书灯映水","","","",""," 湖岸 · 红蜻点水"],["mirrorLake","湖岸 · 倒影","书灯映水","","","",""," 湖岸 · 倒影"],["willowBank","柳堤","书灯映水","","","",""," 柳堤"],["reedWalk","芦汀","书灯映水","","","",""," 芦汀"],["pier","湖心栈台","书灯映水","","","",""," 湖心栈台"],["paperLight","借一盏灯 · 上卷","书灯映水","","","",""," 借一盏灯 · 上卷"],["lampDesk","借一盏灯 · 下卷","书灯映水","","","",""," 借一盏灯 · 下卷"],["mingde","明德大道 · 草坪与红楼","明德大道","","","",""," 明德大道 · 草坪与红楼"],["science","理学楼 · 红砖塔","明德大道","","","",""," 理学楼 · 红砖塔"],["bowen","博文楼 · 午后窗影","明德大道","","","",""," 博文楼 · 午后窗影"],["greenWalk","大草坪 · 回望双子楼","明德大道","axis","","",""," 大草坪 · 回望双子楼"],["palmWalk","海枣树下","明德大道","","","",""," 海枣树下"],["redArch","红土长廊 · 框景","明德大道","","","",""," 红土长廊 · 框景"],["dialYard","理学楼 · 仰观庭","明德大道","","","",""," 理学楼 · 仰观庭"],["verseYard","博文楼 · 开卷庭","明德大道","","","",""," 博文楼 · 开卷庭"],["iKust","我爱昆工 · 立字","明德大道","letters","","",""," 我爱昆工 · 立字"],["stairN","理学楼 · 景观楼梯","明德大道","","","",""," 理学楼 · 景观楼梯"],["stairS","博文楼 · 景观楼梯","明德大道","","","",""," 博文楼 · 景观楼梯"],["sketch18","海枣树下 · 课间写生","明德大道","","","",""," 海枣树下 · 课间写生"],["terraceN","理学楼 · 五楼外廊","明德大道","","","",""," 理学楼 · 五楼外廊"],["terraceS","博文楼 · 五楼外廊","明德大道","","","",""," 博文楼 · 五楼外廊"],["vaultWalk","公教楼 · 九穹顶","飞机草坪","dome","","",""," 公教楼 · 九穹顶"],["studyRide","公教楼 · 下课以后","飞机草坪","","","",""," 公教楼 · 下课以后"],["airShed","机尾 · 地勤器材间","飞机草坪","","","",""," 机尾 · 地勤器材间"],["archClass","公教楼 · 拱窗教室","飞机草坪","","","",""," 公教楼 · 拱窗教室"],["plazaRose","公教楼 · 纸飞机罗盘","飞机草坪","","","",""," 公教楼 · 纸飞机罗盘"],["longDesk21","4F　南窗长桌","灯下万卷","","","",""," 4F　南窗长桌"],["libraryDesk","4F　南窗读信","灯下万卷","page","","",""," 4F　南窗读信"],["woodBridge","4F　等一场雨","灯下万卷","window","","",""," 4F　等一场雨"],["flowerBook","4F　五月的标本","灯下万卷","","","",""," 4F　五月的标本"],["homeLetter","4F　周六早班","灯下万卷","","","",""," 4F　周六早班"],["lantern21","4F　天光回廊","灯下万卷","","","",""," 4F　天光回廊"],["verse21","3F　周四的诗","灯下万卷","","","",""," 3F　周四的诗"],["notes21","3F　读者留言板","灯下万卷","","","",""," 3F　读者留言板"],["returns21","3F　归还的书","灯下万卷","","","",""," 3F　归还的书"],["stacks21","3F　四时书廊","灯下万卷","","","",""," 3F　四时书廊"],["paperSky","2F　一页入云","灯下万卷","paper","","",""," 2F　一页入云"],["redGallery","2F　绛色画廊","灯下万卷","","","",""," 2F　绛色画廊"],["missing21","2F　失物招领","灯下万卷","","","",""," 2F　失物招领"],["rain21","2F　借一把伞","灯下万卷","","","",""," 2F　借一把伞"],["notice21","2F　值班手记","灯下万卷","","","",""," 2F　值班手记"],["bindery21","1F　旧书修补","灯下万卷","","","",""," 1F　旧书修补"],["cart21","1F　等待上架","灯下万卷","","","",""," 1F　等待上架"],["read23","1F　课间 · 窗外单车","铃声以外","","","",""," 1F　课间 · 窗外单车"],["glass22","4F　南窗 · 斜阳与灯影","铃声以外","window","","",""," 4F　南窗 · 斜阳与灯影"],["eastGlass22","4F　东窗 · 长街","铃声以外","","","",""," 4F　东窗 · 长街"],["bloom22","3F　转角 · 蓝花楹","铃声以外","","","",""," 3F　转角 · 蓝花楹"],["skyline22","2F　西窗 · 树梢","铃声以外","","","",""," 2F　西窗 · 树梢"],["well22","1F　阶下 · 竹影","铃声以外","","","",""," 1F　阶下 · 竹影"],["lane22","1F　街边 · 树荫","铃声以外","","","",""," 1F　街边 · 树荫"],["meadow23","香樟 · 花间草穗","铃声以外","","","",""," 香樟 · 花间草穗"],["walk23","图书馆 · 池畔散步","铃声以外","","","",""," 图书馆 · 池畔散步"],["cycle23","林荫路 · 下课的人","铃声以外","","","",""," 林荫路 · 下课的人"],["orchid22","物候温室 · 林中花房","铃声以外","","","",""," 物候温室 · 林中花房"],["iris22","温室手记 · 第一朵鸢尾","铃声以外","","","",""," 温室手记 · 第一朵鸢尾"],["swap23","憬园 · 换书亭","铃声以外","","","",""," 憬园 · 换书亭"],["charrette22","建筑学院 · 纸上城市","铃声以外","","","",""," 建筑学院 · 纸上城市"],["bridge22","斜拉桥 · 白模展台","铃声以外","","","",""," 斜拉桥 · 白模展台"],["birds22","白鹭栈台 · 一叶小舟","铃声以外","","","",""," 白鹭栈台 · 一叶小舟"],["egret22","白鹭栈台 · 浅水边","铃声以外","","","",""," 白鹭栈台 · 浅水边"],["wind22","风的刻度 · 五座风轮","铃声以外","","","",""," 风的刻度 · 五座风轮"],["meadow22","花丛 · 风轮下的夏天","铃声以外","","","",""," 花丛 · 风轮下的夏天"],["woods22","林间 · 草木深处","铃声以外","","","",""," 林间 · 草木深处"],["grove22","林间 · 蓝花楹坡地","铃声以外","","","",""," 林间 · 蓝花楹坡地"],["wheels22","憬园 · 树下修车铺","铃声以外","","","",""," 憬园 · 树下修车铺"],["tools22","修车铺 · 工具台","铃声以外","","","",""," 修车铺 · 工具台"],["camphor22","大樟树 · 一树浓荫","铃声以外","","","",""," 大樟树 · 一树浓荫"],["swing22","坡上 · 秋千和纸鹤","铃声以外","","","",""," 坡上 · 秋千和纸鹤"],["evening22","憬园 · 晚归的小路","铃声以外","","","",""," 憬园 · 晚归的小路"],["balcony22","宿舍楼 · 窗边花架","铃声以外","","","",""," 宿舍楼 · 窗边花架"],["day24","西坪 · 晒场","只有一天","","","",""," 西坪 · 晒场"],["sun24","西坪 · 拱下","只有一天","","","",""," 西坪 · 拱下"],["key24","西坪 · 上弦台","只有一天","","","",""," 西坪 · 上弦台"],["door24","西坪 · 晒蓝室","只有一天","","","",""," 西坪 · 晒蓝室"],["studio24","西坪 · 室内","只有一天","","","",""," 西坪 · 室内"],["line24","西坪 · 晒架","只有一天","","","",""," 西坪 · 晒架"],["tide24","柳岸 · 纸船渡","只有一天","","","",""," 柳岸 · 纸船渡"],["air24","双子楼 · 日漏（云境）","只有一天","","","",""," 双子楼 · 日漏（云境）"],["hush24","香樟坡 · 风停的地方","只有一天","","","",""," 香樟坡 · 风停的地方"],["bike24","憬园 · 暮归","只有一天","","","",""," 憬园 · 暮归"],["maple24","憬园 · 末班车","只有一天","","","",""," 憬园 · 末班车"],["lime24","西窗 · 路的那一边","只有一天","pane","","",""," 西窗 · 路的那一边"],["share24","西窗 · 右手边","只有一天","","","",""," 西窗 · 右手边"],["rain24","白鹭湖 · 借雨处","只有一天","","","",""," 白鹭湖 · 借雨处"],["slit24","公教楼 · 立体几何","只有一天","","","",""," 公教楼 · 立体几何"],["skyPen24","明德大道 · 野餐布","只有一天","","","",""," 明德大道 · 野餐布"],["glint24","西窗外 · 反面","只有一天","","","",""," 西窗外 · 反面"],["century24","西坪 · 另一侧","只有一天","","","",""," 西坪 · 另一侧"],["band24","双子楼 · 路那边","只有一天","","","",""," 双子楼 · 路那边"],["bound24","憬园 · 路那边","只有一天","","","",""," 憬园 · 路那边"],["uncial24","馆前 · 右手边","只有一天","doorkeeper","","",""," 馆前 · 右手边"],["chase24","西坪 · 日影","只有一天","","","",""," 西坪 · 日影"],["noon25","檐下的长桌","明天","","","",""," 檐下的长桌"],["pair25","露天戏台","明天","","","",""," 露天戏台"],["desk25","灯架边","明天","","","",""," 灯架边"],["step0m25","西台 · 等风处","明天","","","",""," 西台 · 等风处"],["step1m25","东台 · 道具侧","明天","","","",""," 东台 · 道具侧"],["court25","公教楼 · 长椅","明天","","","",""," 公教楼 · 长椅"],["deskInk25","长案","明天","","","",""," 长案"],["hall25","公教楼 · 南廊","明天","colonnade","","",""," 公教楼 · 南廊"],["riseS27","南楼 · 观景梯","双子楼","","","",""," 南楼 · 观景梯"],["askN27","学生事务 · 导览笺","双子楼","","","",""," 学生事务 · 导览笺"],["askS27","南楼 · 取笺","双子楼","","","",""," 南楼 · 取笺"],["classSeat27","G5 · 课间","公教楼","class","","",""," G5 · 课间"]];
const all=rows.map(([id,title,group,art,base,action,hint,terms])=>({id,title,group,art,base,action,hint,terms})),byId=new Map(all.map(v=>[v.id,v]));
const groupNames={
 '片中奇遇':['skyharbor','shell','loop','nebula','train','eye','cloudTowers','lift','station','pale','relay','ridebird','airside','cafe','dock','cloudLake','run','gate','classMoon27','reading','tree','hongtu','glassWing','dawn25','moonCourt','sill25','museum21','riseN27','balloon','whaleSide','cloudGate','cloudWing'],
 '校园':['双子楼','公教楼','书灯映水','灯下万卷','明德大道','飞机草坪','教室','铃声以外'],
 '奇观':['奇遇','奇观','花野','云上来信','十掌','遇见'],
 '故事与游戏':['明天','同学','故事','游乐','只有一天','操场'],
 '列车与星际':['列车','星际']
};
let ui,grid,find,body,count,filter,stats,old,world,focus,active='片中奇遇',origin,kind='',tick=0,job,last,opener;
let recent=[],stars=new Set();
function favorites(){try{stars=new Set(JSON.parse(localStorage.getItem('cg.pins.v1')||'[]').filter(id=>byId.has(id)))}catch{stars=new Set()}}
const firstSet=()=>origin?new URL('views/',origin):null;
const url=q=>new URL(q+'.webp',firstSet()).href;
const $=s=>ui.querySelector(s);
const params=new URL(location.href).searchParams;
const isHttp=/^https?:/.test(location.protocol);
const homeView=()=>document.documentElement.hasAttribute('data-index32');
function remember(id){
 recent=[id,...recent.filter(k=>k!==id)].slice(0,10);
 try{localStorage.setItem('cg.atlas.v1',JSON.stringify(recent))}catch{}
}
function recall(){try{recent=JSON.parse(localStorage.getItem('cg.atlas.v1')||'[]').filter(id=>byId.has(id)).slice(0,10)}catch{recent=[]}}
function list(group){
 if(group==='全部')return all;
 if(group==='收藏')return Array.from(stars,id=>byId.get(id)).reverse();
  if(group==='最近')return recent.map(k=>byId.get(k));
 if(group==='片中奇遇')return groupNames[group].map(k=>byId.get(k));
 return all.filter(k=>groupNames[group]?.includes(k.group));
}
function stop(e){e.preventDefault();e.stopImmediatePropagation()}
function keep(v){return (v||'').toLowerCase().replace(/[\s·\-，、]/g,'').replaceAll('奶娃','奶蛙').replaceAll('云镜','云境').replaceAll('公交楼','公教楼')}
function fill(){
 const term=keep(find.value),src=term?all.filter(x=>keep([x.title,x.group,x.terms,x.hint,x.id].join(' ')).includes(term)):list(active);
 for(const b of filter.children)b.setAttribute('aria-pressed',String(!term&&b.textContent===active));
 count.textContent=term?'找到 '+src.length+' 处':src.length+' 个入口';
 grid.replaceChildren();const nodes=document.createDocumentFragment();
 for(const x of src){
  const a=document.createElement('button');a.type='button';a.dataset.scene=x.id;a.className='go32'+(x.art?'':' compact32');
  a.title=x.hint||x.title;a.setAttribute('aria-label',x.title+(x.hint?'，'+x.hint:''));
  let pic=x.art?'<img decoding="async" loading="lazy" src="'+url(x.art)+'" alt="">':'';
  a.innerHTML=pic+'<span class="ins32"><small></small><b></b></span><span class="arrow32" aria-hidden="true">↗</span>';
  a.querySelector('small').textContent=x.group==='星际'&&x.action.includes(':')?'星际 · 独立漫游':x.group;
  a.querySelector('b').textContent=x.title;
  a.onclick=()=>go(x);
  a.onfocus=a.onpointerenter=()=>{stats.textContent=x.hint||x.title};
  const box=document.createElement('div');box.className='tile32';
  const fav=document.createElement('button');fav.type='button';fav.className='fav32';
  const label=()=>{
    const on=stars.has(x.id);fav.title=(on?'取消收藏':'收藏')+' · '+x.title;
    fav.setAttribute('aria-label',fav.title);fav.setAttribute('aria-pressed',String(on));fav.textContent=on?'★':'☆'
  };
  label();
  fav.onclick=e=>{
    e.stopPropagation();const on=stars.has(x.id);
    if(on)stars.delete(x.id);else stars.add(x.id);
    let msg=(on?'已取消收藏':'已收藏')+' · '+x.title;
    try{localStorage.setItem('cg.pins.v1',JSON.stringify([...stars]))}catch{msg+='（仅本次）'}
    label();
    if(on&&active==='收藏'&&!term){
      const index=[...grid.children].indexOf(box),top=grid.scrollTop;
      fill();grid.scrollTop=top;
      (grid.children[Math.max(0,Math.min(index,grid.children.length-1))]?.querySelector('.fav32')||filter.querySelector('[aria-pressed=true]'))?.focus({preventScroll:true})
    }
    stats.textContent=msg
  };
  box.append(a,fav);nodes.append(box)
 }
 if(!src.length){const note=document.createElement('p');note.className='nothing32';note.textContent=term?'换个词试试，比如「车站」「蜗牛」「骑行」':active==='收藏'?'点一下场景右上角的星星，下次就能从这里出发。':'去过的地方，会留在这里。';nodes.append(note)}
 grid.append(nodes);grid.scrollTop=0;stats.textContent='点选即可前往，按 J 随时再选。';
}
function init(){
 if(ui)return;
 recall();
 const css=document.createElement('style');css.textContent=`
#atlas32,#atlas32 *{box-sizing:border-box;pointer-events:auto;letter-spacing:normal;text-shadow:none;text-align:left;white-space:normal}
#atlas32{--ink:#fff6e0;--gold:#ffdc94;--water:#9abdb1;--edge:#96c9bd35;color-scheme:dark;position:fixed;inset:0;width:min(1210px,94vw);height:min(884px,90vh,90dvh);max-width:none;max-height:none;padding:0;margin:auto;overflow:hidden;border:1px solid #acd2b84a;border-radius:22px;background:linear-gradient(126deg,#153c37 0,#102c2a 25%,#0a1f22 73%,#0a1a20);color:var(--ink);box-shadow:0 32px 110px #030e12ae;font:15px/1.45 "Microsoft YaHei UI",system-ui,sans-serif;cursor:default;isolation:isolate}
#atlas32:not([open]),#atlas32 [hidden]{display:none!important}
#atlas32::backdrop{background:#051714a8;backdrop-filter:blur(5px)}
#atlas32 .glass32{height:100%;display:flex;flex-direction:column;padding:0 clamp(16px,2.35vw,36px)}
#atlas32 button{background:none;border:none;box-shadow:none;font:inherit;color:inherit;min-width:0;margin:0;padding:0;position:relative;cursor:pointer;text-transform:none;display:inline-flex;justify-content:center;align-items:center;height:auto;line-height:1.5;flex:none;transition:background .18s,border-color .18s}
#atlas32 button:focus-visible,#atlas32 input:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
#atlas32 .top32,#atlas32 .foot32,#atlas32 .row32,#atlas32 nav,#atlas32 .query32{display:flex;align-items:center;position:static;gap:14px;flex:none}
#atlas32 .top32{padding:clamp(16px,3vh,28px) 0 10px}
#atlas32 .eyebrow32{font:600 10px/1.35 Georgia,serif;color:var(--gold);letter-spacing:.28em}
#atlas32 h2{margin:5px 0 0;font:600 clamp(26px,2.2vw,33px)/1.3 'Songti SC',STZhongsong,'Microsoft YaHei',sans-serif;color:var(--ink);letter-spacing:.035em}
#atlas32 .query32{margin-left:auto;gap:9px;height:42px;border-radius:24px;padding:0 15px;width:min(31vw,328px);background:#09191480;border:1px solid #d1fbdc3b;color:var(--water)}
#atlas32 .query32:focus-within{border-color:var(--gold)}
#atlas32 .query32 input{background:none;border:none;margin:0;outline:none;padding:0;color:#fff5e3;flex:1;min-width:0;font:inherit;text-align:left;width:100%;user-select:text;touch-action:auto}
#atlas32 input::placeholder{color:#acc4b9}
#atlas32 .close32{width:42px;height:42px;line-height:1;font-size:24px;border-radius:50%;background:#f0fff30c;border:1px solid var(--edge)}
#atlas32 .close32:hover{background:#9ec9b22c}
#atlas32 .row32{justify-content:space-between;gap:3px;margin-bottom:14px;border-bottom:1px solid var(--edge)}
#atlas32 nav{background:transparent;min-width:0;flex:auto;overflow-x:auto;gap:clamp(14px,2.1vw,32px);scrollbar-width:none;touch-action:pan-x}
#atlas32 nav button{font-size:14px;white-space:nowrap;color:#b9d3c8;padding:12px 0;border-radius:0;border-bottom:2px solid transparent}
#atlas32 nav button[aria-pressed=true],#atlas32 nav button:hover{color:var(--gold);border-color:var(--gold)}
#atlas32 nav button:focus-visible{outline:none;background:#fcfae509}
#atlas32 .count32{font-size:13px;white-space:nowrap;color:var(--water);margin-left:15px}
#atlas32 .grid32{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));align-items:start;align-content:start;grid-auto-flow:row;grid-auto-rows:max-content;container-type:inline-size;gap:14px;flex:1;overflow:auto;min-height:0;overscroll-behavior:contain;padding:5px 9px 16px 5px;margin-left:-5px;scrollbar-width:thin;scrollbar-color:#93cbb86b transparent;touch-action:pan-y}
#atlas32 .go32{width:100%;min-height:76px;height:calc((100cqw - 42px)/6.74);display:flex;align-items:end;justify-content:start;isolation:isolate;overflow:hidden;border:1px solid #daffe327;border-radius:12px;background:linear-gradient(115deg,#1d4741,#19332e);touch-action:pan-y}
#atlas32 .go32 img{position:absolute;inset:0;object-fit:cover;width:100%;height:100%;z-index:-2;transition:transform .35s;pointer-events:none}
#atlas32 .go32:not(.compact32):before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 23%,#0613152b 45%,#061315e6 98%);z-index:-1}
#atlas32 .ins32{padding:12px 14px;min-width:0;margin-right:20px;display:block}
#atlas32 .ins32 b,#atlas32 .ins32 small{display:block;margin:0;padding:0;line-height:1.4}
#atlas32 .ins32 b{color:#fff9ea;font-size:clamp(14px,1.27vw,19px);font-weight:600;overflow-wrap:anywhere;max-width:100%}
#atlas32 .ins32 small{font-size:11px;letter-spacing:.11em;color:#ffdf9e;margin-bottom:3px}
#atlas32 .arrow32{position:absolute;right:13px;bottom:14px;font-size:17px;line-height:1.4;color:#ffecb8}
#atlas32 .compact32{height:auto;align-self:stretch;align-items:center;min-height:84px;background:linear-gradient(126deg,#bceaca12,#94d9c405);overflow:visible}
#atlas32 .compact32 b{font-weight:500;font-size:15px}
#atlas32 .go32:focus-visible,#atlas32 .go32:hover{border-color:#f3d68e;background-color:#2a5548}
#atlas32 .go32:hover img{transform:scale(1.044)}
#atlas32 .foot32{padding:13px 0;min-height:52px;border-top:1px solid var(--edge);font-size:13px;color:#bbd8cd}
#atlas32 .foot32 span{flex:auto;min-width:0}
#atlas32 .foot32 button{color:var(--gold);padding:4px}
#atlas32 .foot32 .back32{max-width:37%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#atlas32 .foot32 button:hover{text-decoration:underline}
#atlas32 .nothing32{grid-column:1/-1;color:var(--water);padding:30px 0}
#transfer32,#atlas32-space{position:fixed;z-index:2147483500;top:14%;left:50%;transform:translateX(-50%);color:#ffdea2;font:14px/1.4 'Microsoft YaHei',sans-serif;pointer-events:none;background:#0d2b28ed;box-shadow:0 3px 23px #0003;border:1px solid #cbe4be30;border-radius:30px;padding:10px 20px;max-width:88vw}
#atlas32-space{pointer-events:auto;cursor:pointer;top:12px;left:50%;font-size:13px;padding:7px 15px;opacity:.84}
body:has(#atlas32[open]) #atlas32-space,body:has(#panels:not([hidden])) #atlas32-space,body.bare #atlas32-space,body:has(#look30) #atlas32-space{display:none}
@media(max-width:1040px){#atlas32 .grid32{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}#atlas32 .go32:not(.compact32){height:calc((100cqw - 20px)/5.055)}#atlas32 .count32{display:none}}
@media(max-width:680px){#atlas32{width:97vw;height:94dvh;font-size:14px;border-radius:16px}#atlas32 .glass32{padding:0 12px}#atlas32 .grid32{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;padding-right:5px}#atlas32 .ins32{padding:9px;margin-right:0}#atlas32 .arrow32{display:none}#atlas32 .ins32 b,#atlas32 .compact32 b{font-size:13px}#atlas32 .ins32 small{font-size:10px}#atlas32 .go32:not(.compact32){height:calc((100cqw - 9px)/2.72)}#atlas32 .query32{padding:0 8px;width:41vw;height:38px;gap:4px}#atlas32 .query32 svg{width:15px}#atlas32 .close32{width:35px;height:35px}#atlas32 .top32{gap:6px}#atlas32 .eyebrow32{font-size:8px;letter-spacing:.08em}#atlas32 h2{font-size:21px}#atlas32 .foot32{font-size:11px;gap:5px}#atlas32 .foot32 span{max-height:42px;overflow:hidden}#atlas32 .top32>div:first-child{flex-shrink:0}#atlas32-space{top:76px}}
@media(max-height:530px){#atlas32 .eyebrow32,#atlas32 .foot32 span{display:none}#atlas32 .top32{padding:6px 0 0}#atlas32 .foot32{min-height:28px;padding:2px 0;justify-content:flex-end}#atlas32 .row32{margin-bottom:3px}#atlas32 nav button{padding:6px 0}#atlas32 .top32 h2{font-size:21px}#atlas32 .query32,#atlas32 .close32{height:32px}#atlas32 .close32{width:32px}}
@media(prefers-reduced-motion:reduce){#atlas32 *{transition:none!important}}

#atlas32 .tile32{position:relative;min-width:0}
#atlas32 .fav32{position:absolute;right:5px;top:5px;z-index:2;border:1px solid #f9f7dc40;background:#031b20aa;border-radius:50%;width:30px;height:30px;line-height:1;padding:0;font-size:18px;color:#fffce3;display:grid;place-items:center;cursor:pointer;touch-action:manipulation;text-align:center}
#atlas32 .fav32:hover,#atlas32 .fav32:focus-visible,#atlas32 .fav32[aria-pressed=true]{background:#133d3e;color:#ffdc89;border-color:#ffdc8999}
#atlas32 .tile32 .compact32 .arrow32{display:none}#atlas32 .tile32 .compact32 .ins32{margin-right:34px}
#touch32{display:none;position:fixed;z-index:3200;top:max(env(safe-area-inset-top),9px);left:50%;transform:translateX(-50%);color:#ffe6ac;background:#0b2627e3;font:600 14px/1.2 'Microsoft YaHei',sans-serif;padding:10px 17px;border-radius:24px;border:1px solid #f3cb7c80;touch-action:manipulation}
@media(pointer:coarse),(max-width:740px){body:not(.immersive8):not(:has(dialog[open])):not(:has(#threshold17:not([hidden]):not([style*="display: none"]))) #touch32{display:block}
#atlas32 .fav32{height:34px;width:34px;right:3px;top:3px}#atlas32 .fav32:after{content:'';position:absolute;inset:-4px}}
`;document.head.append(css);
 ui=document.createElement('dialog');ui.id='atlas32';ui.setAttribute('aria-labelledby','scene32-title');
 ui.innerHTML=`<div class="glass32"><div class="top32"><div><div class="eyebrow32">KUST　 /　 CHENGGONG</div><h2 id="scene32-title">想去哪儿？</h2></div><div class="query32"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg><input type="search" aria-label="搜索所有场景" placeholder="搜场景、地点或玩法" autocomplete="off" maxlength="48" spellcheck="false"></div><button type="button" class="close32" aria-label="关闭场景册">×</button></div>
  <div class="row32"><nav aria-label="场景分组"></nav><span class="count32" aria-live="polite"></span></div>
  <div class="grid32"></div>
  <div class="foot32"><span></span><button type="button" class="back32">上次到达</button><button class="old32" type="button"></button></div></div>`;
 document.body.append(ui);grid=$('.grid32');find=$('input');filter=$('nav');stats=$('.foot32 span');count=$('.count32');old=$('.old32');
 for(const g of ['片中奇遇','收藏','最近',...Object.keys(groupNames).slice(1),'全部']){
   const b=document.createElement('button');b.textContent=g;b.type='button';filter.append(b);
   b.onclick=()=>{find.value='';active=g;fill();b.scrollIntoView({block:'nearest',inline:'nearest'})}
 }
 old.onclick=()=>{close();world?.old?.()};$('.close32').onclick=close;
 $('.back32').onclick=()=>{if(last)go(last)};
 find.oninput=fill;ui.oncancel=e=>{e.preventDefault();close()};
 ui.addEventListener('click',e=>{if(e.target===ui)close()});
 for(const k of ['wheel','pointerdown','pointermove','pointerup','mousedown','mouseup','touchstart','touchmove','touchend'])ui.addEventListener(k,e=>e.stopPropagation(),{passive:true});
}
function open(){
 if(!kind||!document.body)return;
 if(ui?.open){close();return}
 if(document.querySelector('dialog[open]')){world?.warn?.('请先完成当前操作或按 Esc 返回');return}
 if(document.pointerLockElement)document.exitPointerLock?.();
 if(kind!=='index'&&world?.ready&&!world.ready())return;
 init();abort();world?.pause?.();focus=document.activeElement;
 old.hidden=!world?.old;old.textContent=kind==='space'?'旅程手记　⇧ J':'奇遇手册　⇧ J';
 $('.back32').hidden=!last;$('.back32').textContent=last?'返回 · '+last.title:'';
 favorites();find.value='';active='片中奇遇';fill();filter.scrollLeft=0;
 ui.showModal();filter.scrollLeft=0;filter.firstElementChild.focus({preventScroll:true});
}
function close(){
 if(!ui?.open)return;
 ui.close();if(focus?.isConnected&&!focus?.closest('input,textarea'))focus.focus?.({preventScroll:true});
 focus=null;world?.pause?.()
}
function key(e){
 const editable=e.target.closest?.('input,select,textarea,[contenteditable=true],[role=textbox]')||e.isComposing;
 if(ui?.open){
   if(e.type==='keyup'){e.stopImmediatePropagation();return}
   if(e.key==='Escape'||(!editable&&e.code==='KeyJ'&&!e.repeat)){stop(e);close();return}
   if(e.key==='/'&&!editable){stop(e);find.focus();return}
   if(e.key==='Enter'&&e.target===find&&!e.isComposing){stop(e);grid.querySelector('button')?.click();return}
   if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key)&&(!editable||e.key==='ArrowDown')){
    const cards=[...grid.querySelectorAll('.go32')];let k=cards.indexOf(e.target),cols=getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    const step={ArrowDown:cols,ArrowUp:-cols,ArrowLeft:-1,ArrowRight:1}[e.key];
    if(k<0&&e.key==='ArrowDown'){stop(e);cards[0]?.focus();return}
    if(k>=0){stop(e);if(k+step<0)filter.querySelector('[aria-pressed=true]')?.focus();else cards[Math.min(cards.length-1,k+step)]?.focus();return}
   }
   e.stopImmediatePropagation();return
 }
 if(e.type!=='keydown'||editable||e.altKey||e.ctrlKey||e.metaKey||!kind)return;
 if(e.code==='KeyJ'&&!e.shiftKey){stop(e);if(!e.repeat)open();return}
 if(e.code==='KeyJ'&&e.shiftKey&&kind==='campus'&&world.old){stop(e);if(!e.repeat)world.old();return}
 if(e.code==='Escape'&&job){abort()}
}
for(const name of ['keydown','keyup'])window.addEventListener(name,key,true);
window.addEventListener('wheel',e=>{if(ui?.open)e.stopImmediatePropagation()},{passive:true,capture:true});
function abort(){tick++;if(job){job.remove();job=null}}
function route(x){
 let dest;
 if(x.group==='星际'){
    dest=new URL(isHttp?'orbit.html':params.get('cut')==='899q'?'预检.html':'远行.html',origin);
    if(x.action==='pale')dest.searchParams.set('view','earth');
    if(x.action.includes(':'))dest.searchParams.set('tour',x.id);
 }else{
    const campus=isHttp?'outputs/index.html':'outputs/呈贡校园漫游.html';
    dest=new URL(campus,origin);
    if(!isHttp)dest.searchParams.set('cut',params.get('cut')==='899q'||decodeURIComponent(location.pathname).includes('预检')?'899q':'800u');
    if(x.action)dest.searchParams.set('visit',x.id);
    dest.hash='place='+(x.base||x.id)
 }
 if(isHttp)dest.searchParams.set('release','17');
 return dest.href
}
async function go(x,arriving=false){
 if(typeof x==='string')x=byId.get(x);
 if(!x)return;
 abort();close();
 if(!arriving&&kind!=='index'&&world?.exit&&!world.exit(x))return;
 remember(x.id);
 if(!arriving&& (kind!=='campus'||x.group==='星际')){
   const target=route(x);if(kind==='index'){location.href=target}else{location.replace(target)}return
 }
 if(kind!=='campus')return;
 const id=tick,live=()=>tick===id;
 function note(s){
  if(!live())return;
  if(!job){job=document.createElement('div');job.id='transfer32';job.setAttribute('role','status');document.body.append(job)}
  job.textContent=s
 }
 const wait=async(test,seconds=18)=>{
   const end=performance.now()+seconds*1000;
   while(live()&&!test()){
     await new Promise(r=>setTimeout(r,100));
     if(performance.now()>end)throw Error('timeout')
   }
   if(!live())throw Error('cancel')
 };
 const delay=ms=>new Promise((ok,no)=>setTimeout(()=>live()?ok():no(Error('cancel')),ms));
 if(!arriving&&world.location&&world.location.id!==x.id)last=world.location;
 world.location=x;
 try{
   if(x.action)note('正在前往　'+x.title+'　·　Esc 取消');
   await world.play(x,{wait,delay,note,live,arriving});
 }catch(e){
   if(live())world.warn?.('已停在入口。等场景就绪后按 E，或按 J 重新选择。');
   if(!['cancel','timeout'].includes(e.message))console.warn('scene',x.id,e.message)
 }finally{if(live())abort()}
}
function attach(where,adapter){
 if(kind)return;kind=where;world=adapter;
 origin=new URL(kind==='campus'?'../':'./',document.baseURI);
 const mount=()=>{
  init();
  if(kind==='campus'){
    const a=document.getElementById('adventure16');
    if(a){a.title='场景直达 · J　/　奇遇手册 · Shift + J';if(a.firstChild?.nodeType===3)a.firstChild.textContent='场景 ';
     a.addEventListener('click',e=>{if(!e.isTrusted)return;stop(e);e.shiftKey?world.old():open()},true)}
    const x=byId.get(params.get('visit'));if(x&&x.group!=='星际'&&x.action&&x.base&&location.hash==='#place='+x.base)go(x,true);
  }
  if(kind==='campus'){
    const b=document.createElement('button');b.id='touch32';b.type='button';b.textContent='场景';b.setAttribute('aria-label','打开场景合集');b.onclick=()=>{b.blur();open()};
    document.body.append(b)
  }
  if(kind==='space'){
    const b=document.createElement('button');b.id='atlas32-space';b.textContent='场景　J';b.type='button';b.onclick=open;document.body.append(b);
  }
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount()
}
window.kust32={open,attach,go,byId,all,route,get active(){return !!ui?.open},get moving(){return !!job}};
if(homeView())attach('index',{});
})();

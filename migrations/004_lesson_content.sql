-- Chinese Listening Lab - Lesson Content (MC Questions + Reference Summaries)
-- Updates questions and reference_summary for all 30 lessons

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What does 小明 ask when meeting 小华 for the first time?", "options": ["你叫什么名字?", "你是哪里人?", "你多大?", "你做什么工作?"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What time of day is indicated by 早上好?", "options": ["Afternoon", "Morning", "Evening", "Night"], "correctAnswer": 1},
  {"id": "q3", "type": "factual", "question": "How does 小华 respond when asked where she is from?", "options": ["我是北京人", "我是上海人", "我是美国人", "我是日本人"], "correctAnswer": 1},
  {"id": "q4", "type": "factual", "question": "What does 再见 mean?", "options": ["Hello", "Goodbye", "Thank you", "Sorry"], "correctAnswer": 1},
  {"id": "q5", "type": "factual", "question": "Which phrase means ''nice to meet you'' in this conversation?", "options": ["你好", "再见", "很高兴认识你", "请多关照"], "correctAnswer": 2}
]' WHERE id = 'a1e3c7b2-8f4d-4e5a-9c6b-1d2e3f4a5b6c';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Two people meeting for the first time, (2) Exchange of names (小明 and 小华), (3) Discussion of origin - 小华 is from Shanghai, (4) Time-based greetings appropriate to the time of day, (5) Polite farewell phrases. The summary should demonstrate understanding of basic self-introduction patterns and geographic origin questions.' WHERE id = 'a1e3c7b2-8f4d-4e5a-9c6b-1d2e3f4a5b6c';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "How much do the apples cost according to the vendor?", "options": ["五块钱一斤", "十块钱一斤", "十五块钱一斤", "二十块钱一斤"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What does 太贵了 mean?", "options": ["Very cheap", "Very expensive", "Very good", "Very bad"], "correctAnswer": 1},
  {"id": "q3", "type": "factual", "question": "How does the customer pay for the items?", "options": ["用现金", "用信用卡", "用手机支付", "用支票"], "correctAnswer": 2},
  {"id": "q4", "type": "factual", "question": "What number is 一百?", "options": ["10", "100", "1000", "10000"], "correctAnswer": 1},
  {"id": "q5", "type": "factual", "question": "What does the vendor say when giving change back?", "options": ["谢谢光临", "找您二十块", "一共五十块", "便宜点卖"], "correctAnswer": 1}
]' WHERE id = 'b2f4d8c3-9a5e-4f6b-0d7c-2e3f4a5b6c7d';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) A market shopping scenario with price negotiation, (2) Key prices mentioned for items (apples at 5 yuan per jin), (3) Customer''s reaction that prices are too expensive (太贵了), (4) The counting and monetary expressions used (一百, 两百), (5) The payment method used (mobile payment), (6) The change given back to the customer.' WHERE id = 'b2f4d8c3-9a5e-4f6b-0d7c-2e3f4a5b6c7d';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "How many people are in the diner''s party?", "options": ["一位", "两位", "三位", "四位"], "correctAnswer": 1},
  {"id": "q2", "type": "factual", "question": "What does the waiter ask about spice level?", "options": ["要不要辣?", "要不要冰?", "要不要糖?", "要不要盐?"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What does the diner request with 一杯水?", "options": ["A cup of tea", "A glass of water", "A cup of coffee", "A glass of juice"], "correctAnswer": 1},
  {"id": "q4", "type": "factual", "question": "How does the diner ask for the bill?", "options": ["买单", "结账", "付款", "收费"], "correctAnswer": 1},
  {"id": "q5", "type": "factual", "question": "What is today''s special (今天推荐)?", "options": ["红烧肉", "糖醋排骨", "宫保鸡丁", "鱼香肉丝"], "correctAnswer": 0}
]' WHERE id = 'c3a5e9d4-0b6f-5a7c-1e8d-3f4a5b6c7d8e';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) A restaurant dining experience with a waiter serving a party of two, (2) Menu discussion including the daily special (红烧肉), (3) The diner''s question about spice level (有没有辣的), (4) Request for water (一杯水), (5) The bill payment process (买单/结账), (6) Restaurant etiquette and polite request patterns used.' WHERE id = 'c3a5e9d4-0b6f-5a7c-1e8d-3f4a5b6c7d8e';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "Where does the tourist want to go?", "options": ["天安门", "故宫", "长城", "颐和园"], "correctAnswer": 1},
  {"id": "q2", "type": "factual", "question": "Which direction should the tourist turn first?", "options": ["往左", "往右", "直走", "倒车"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What landmark is mentioned along the way?", "options": ["医院", "银行", "学校", "超市"], "correctAnswer": 1},
  {"id": "q4", "type": "factual", "question": "How long does the local say it takes to walk?", "options": ["五分钟", "十分钟", "十五分钟", "二十分钟"], "correctAnswer": 1},
  {"id": "q5", "type": "factual", "question": "Which phrase does the tourist use to ask politely?", "options": ["请问", "谢谢", "对不起", "不客气"], "correctAnswer": 0}
]' WHERE id = 'd4b6f0e5-1c7a-6b8d-2f9e-4a5b6c7d8e9f';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) A tourist asking for directions to the Forbidden City (故宫), (2) The local''s directions using cardinal directions (往左/往右/直走), (3) Landmarks mentioned along the way (bank at the intersection), (4) Estimated walking time of about 10 minutes, (5) Use of polite phrases (请问, 谢谢), (6) Common directional vocabulary for navigation.' WHERE id = 'd4b6f0e5-1c7a-6b8d-2f9e-4a5b6c7d8e9f';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What size is the customer looking for?", "options": ["小号", "中号", "大号", "特大号"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What color does the customer ask about?", "options": ["黑色", "白色", "蓝色", "红色"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "Where is the fitting room?", "options": ["左边", "右边", "试衣间在哪", "没有试衣间"], "correctAnswer": 2},
  {"id": "q4", "type": "factual", "question": "What discount is offered?", "options": ["八折", "七折", "六折", "五折"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "What does the customer say they want to buy?", "options": ["我想买衣服", "我想买鞋子", "我想买帽子", "我想买包"], "correctAnswer": 0}
]' WHERE id = 'e5c7a1f6-2d8b-7c9e-3a0f-5b6c7d8e9f0a';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) A shopping scenario in a clothing store with a shop assistant, (2) Customer asking about small size (小号) and black color, (3) Location of the fitting room (试衣间), (4) Discussion of prices and discount (八折), (5) Shopping vocabulary and polite requests, (6) Outcome of the shopping interaction.' WHERE id = 'e5c7a1f6-2d8b-7c9e-3a0f-5b6c7d8e9f0a';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "Does 小华 have any brothers or sisters?", "options": ["有一个哥哥", "有一个姐姐", "没有兄弟姐妹", "有两个哥哥"], "correctAnswer": 2},
  {"id": "q2", "type": "factual", "question": "What is 小华''s father''s occupation?", "options": ["医生", "老师", "工程师", "商人"], "correctAnswer": 1},
  {"id": "q3", "type": "factual", "question": "What do they do on weekends as a family?", "options": ["去公园", "去超市", "去医院", "去学校"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "How would you describe 小华''s sister?", "options": ["很漂亮", "很聪明", "很高", "很矮"], "correctAnswer": 1},
  {"id": "q5", "type": "factual", "question": "What family activity is mentioned?", "options": ["做饭", "看电视", "去公园", "买东西"], "correctAnswer": 2}
]' WHERE id = 'f6d8b2a7-3e9c-8d0f-4b1a-6c7d8e9f0a1b';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Discussion between friends about their families, (2) 小华 mentions having no siblings (没有兄弟姐妹), (3) Father is a teacher (老师), (4) Weekend family activities including going to the park (去公园), (5) Description of the sister as clever (聪明), (6) Family relationship terms and descriptive adjectives used in conversation.' WHERE id = 'f6d8b2a7-3e9c-8d0f-4b1a-6c7d8e9f0a1b';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What time does the first person wake up?", "options": ["六点", "七点", "八点", "九点"], "correctAnswer": 1},
  {"id": "q2", "type": "factual", "question": "What morning activity is mentioned?", "options": ["跑步", "游泳", "打球", "睡觉"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "Who cooks dinner?", "options": ["第一个人", "第二个人", "一起去外面吃", "点外卖"], "correctAnswer": 2},
  {"id": "q4", "type": "factual", "question": "Who is supposed to wash dishes today?", "options": ["第一个人", "第二个人", "都不是", "一起洗"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "What time does the first person go to sleep?", "options": ["十点", "十一点", "十二点", "一点"], "correctAnswer": 1}
]' WHERE id = 'a7e9c3b8-4f0d-9e1a-5c2b-7d8e9f0a1b2c';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Daily routines of two roommates discussing their schedules, (2) Wake-up time of 7 AM and morning running habit, (3) Discussion of household chores - who washes dishes today, (4) Evening meal arrangements (eating out or ordering takeout), (5) Bedtime of 11 PM, (6) Common time expressions and daily activity vocabulary used.' WHERE id = 'a7e9c3b8-4f0d-9e1a-5c2b-7d8e9f0a1b2c';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What is the weather like today?", "options": ["晴天", "阴天", "下雨", "下雪"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "Will it rain this week?", "options": ["会", "不会", "不确定", "下雪"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What should they bring according to the forecast?", "options": ["伞", "外套", "帽子", "水"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "What weekend plan is suggested if weather is good?", "options": ["去爬山", "去游泳", "去购物", "在家休息"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "What is the temperature likely to be?", "options": ["十度左右", "二十度左右", "三十度左右", "零度左右"], "correctAnswer": 1}
]' WHERE id = 'b8f0d4c9-5a1e-0f2b-6d3c-8e9f0a1b2c3d';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Weather forecast discussion for today (sunny) and this week (rain expected), (2) Suggestion to bring an umbrella (带伞), (3) Temperature around 20 degrees, (4) Weekend plan to go hiking (爬山) if weather is good, (5) Weather vocabulary and temperature expressions, (6) Making plans based on weather conditions.' WHERE id = 'b8f0d4c9-5a1e-0f2b-6d3c-8e9f0a1b2c3d';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What transportation does the student take first?", "options": ["地铁", "公交车", "出租车", "自行车"], "correctAnswer": 1},
  {"id": "q2", "type": "factual", "question": "Where does the student transfer to the subway?", "options": ["公交站", "学校", "商场", "医院"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "How long does the total commute take?", "options": ["十分钟", "二十分钟", "半小时", "一小时"], "correctAnswer": 2},
  {"id": "q4", "type": "factual", "question": "How much is the bus fare?", "options": ["两块钱", "三块钱", "四块钱", "五块钱"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "Which subway line does the student take?", "options": ["一号线", "二号线", "三号线", "四号线"], "correctAnswer": 1}
]' WHERE id = 'c9a1e5d0-6b2f-1a3c-7e4d-9f0a1b2c3d4e';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) A student asking a passerby for directions to university, (2) Taking bus first (公交车) then transferring to subway, (3) Route involves taking Line 2 subway after the bus, (4) Total travel time of about 30 minutes, (5) Bus fare of 2 yuan, (6) Public transportation vocabulary and route planning.' WHERE id = 'c9a1e5d0-6b2f-1a3c-7e4d-9f0a1b2c3d4e';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What is 小李''s role?", "options": ["新来的员工", "经理", "客户", "学生"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "How many people are in the department?", "options": ["五个人", "八个人", "十个人", "十二个人"], "correctAnswer": 2},
  {"id": "q3", "type": "factual", "question": "Where is 小李''s seat?", "options": ["靠窗", "靠门", "在会议室", "还没安排"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "Does 小李 go to the cafeteria for lunch?", "options": ["是的, 一起去", "不去, 自己带饭", "看情况", "从来没去过"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "What phrase does 小李 use to ask for guidance?", "options": ["请多关照", "谢谢帮助", "请指教", "多联系"], "correctAnswer": 0}
]' WHERE id = 'd0b2f6e1-7c3a-2b4d-8f5e-0a1b2c3d4e5f';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) First day at a new job scenario with new employee 小李 and colleague 小王, (2) Self-introduction as new employee (我是新来的), (3) Department has 10 people, (4) Desk location by the window (靠窗), (5) Lunch arrangement to go to cafeteria together (中午一起去食堂), (6) Use of 请多关照 as polite first-day expression.' WHERE id = 'd0b2f6e1-7c3a-2b4d-8f5e-0a1b2c3d4e5f';

-- World B Lessons
UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What symptom does the patient mention first?", "options": ["发烧", "头疼", "咳嗽", "胃疼"], "correctAnswer": 1},
  {"id": "q2", "type": "factual", "question": "What is the patient''s name?", "options": ["王明", "李华", "张伟", "陈强"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What day is the appointment scheduled for?", "options": ["周二", "周三", "周四", "周五"], "correctAnswer": 1},
  {"id": "q4", "type": "factual", "question": "What time slot is suggested?", "options": ["上午", "下午", "中午", "晚上"], "correctAnswer": 1},
  {"id": "q5", "type": "factual", "question": "Does the patient need to bring ID?", "options": ["是的, 身份证", "不需要", "医保卡", "护照"], "correctAnswer": 0}
]' WHERE id = 'e1c3a7f2-8d4b-3c5e-9f6a-1b2c3d4e5f6a';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) A phone call to schedule a medical appointment, (2) Patient describes symptoms of persistent headache (头疼), (3) Patient provides name (王明) and ID number for registration, (4) Appointment scheduled for Wednesday afternoon, (5) Request to arrive on time (请周三点准时来), (6) Formal phone etiquette and medical appointment vocabulary used.' WHERE id = 'e1c3a7f2-8d4b-3c5e-9f6a-1b2c3d4e5f6a';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "How long has the patient been coughing?", "options": ["几天", "一周", "两周", "一个月"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "Does the patient have a fever?", "options": ["是的, 发烧", "没有", "不确定", "有时候"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What is the doctor''s diagnosis?", "options": ["感冒", "肺炎", "过敏", "胃炎"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "What advice does the doctor give about water?", "options": ["多喝水", "少喝水", "不喝水", "喝热水"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "Does the patient have appetite?", "options": ["没有胃口", "有一点", "很正常", "胃口很好"], "correctAnswer": 0}
]' WHERE id = 'f2d4b8a3-9e5c-4d6f-0a7b-2c3d4e5f6a7b';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) A medical consultation where patient describes symptoms (coughing for days, fever), (2) Doctor asks follow-up questions about appetite and sleep, (3) Physical examination including listening to heart and lungs, (4) Diagnosis of common cold (感冒), (5) Medical advice: drink more water, rest, take medicine on time, (6) Medical vocabulary and symptom description patterns.' WHERE id = 'f2d4b8a3-9e5c-4d6f-0a7b-2c3d4e5f6a7b';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "Where do they decide to go for the trip?", "options": ["海边", "爬山", "城市", "乡村"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What transportation do they choose?", "options": ["开车", "坐高铁", "坐飞机", "坐火车"], "correctAnswer": 1},
  {"id": "q3", "type": "factual", "question": "What is their accommodation preference?", "options": ["酒店", "民宿", "朋友家", "露营"], "correctAnswer": 1},
  {"id": "q4", "type": "factual", "question": "What is their total budget?", "options": ["五百", "一千", "两千", "三千"], "correctAnswer": 1},
  {"id": "q5", "type": "factual", "question": "When do they plan to leave on Saturday?", "options": ["早上", "中午", "下午", "晚上"], "correctAnswer": 0}
]' WHERE id = 'a3e5c9b4-0f6d-5e7a-1b8c-3d4e5f6a7b8c';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Two friends (小伟 and 小芳) planning a weekend trip, (2) Decision to go to the seaside (海边) rather than hiking, (3) Transportation choice of high-speed rail (高铁), (4) Accommodation preference for boutique hotels (民宿) over standard hotels, (5) Budget discussion around 1000 yuan total, (6) Itinerary planning with Saturday morning departure, (7) Travel planning vocabulary and opinion expressions.' WHERE id = 'a3e5c9b4-0f6d-5e7a-1b8c-3d4e5f6a7b8c';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What is the candidate''s previous work experience?", "options": ["互联网公司", "金融机构", "教育机构", "制造企业"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What is the candidate''s major?", "options": ["计算机", "金融", "市场营销", "英语"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What is the candidate''s strength?", "options": ["技术能力强", "沟通能力强", "管理能力强", "语言能力强"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "What is the expected salary?", "options": ["八千", "一万", "一万五", "两万"], "correctAnswer": 2},
  {"id": "q5", "type": "factual", "question": "When can the candidate start working?", "options": ["下周", "两周后", "一个月后", "随时"], "correctAnswer": 2}
]' WHERE id = 'b4f6d0c5-1a7e-6f8b-2c9d-4e5f6a7b8c9d';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) A professional job interview between interviewer and candidate, (2) Discussion of work experience at internet/tech companies, (3) Candidate''s educational background in computer science, (4) Candidate mentions technical skills as their strength, (5) Salary expectation of around 15,000 yuan monthly, (6) Availability to start in one month, (7) Formal interview language and professional register.' WHERE id = 'b4f6d0c5-1a7e-6f8b-2c9d-4e5f6a7b8c9d';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What sport does 小张 like to play?", "options": ["篮球", "足球", "网球", "乒乓球"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What is 小张 currently reading?", "options": ["小说", "技术书", "历史书", "杂志"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What movie did they watch recently?", "options": ["动作片", "喜剧片", "科幻片", "爱情片"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "What does 小张 like to cook on weekends?", "options": ["川菜", "粤菜", "家常菜", "西餐"], "correctAnswer": 2},
  {"id": "q5", "type": "factual", "question": "What are their plans for this weekend?", "options": ["去爬山", "去看电影", "在家休息", "没安排"], "correctAnswer": 3}
]' WHERE id = 'c5a7e1d6-2b8f-7a9c-3d0e-5f6a7b8c9d0e';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Conversation between coworkers (小张 and 小刘) about hobbies, (2) 小张 enjoys playing basketball in spare time, (3) Currently reading novels, watched a good movie recently, (4) Likes cooking homemade food (家常菜) on weekends, (5) No specific plans yet for this weekend, (6) Leisure activity vocabulary and casual conversation patterns.' WHERE id = 'c5a7e1d6-2b8f-7a9c-3d0e-5f6a7b8c9d0e';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "Where is the apartment located?", "options": ["市中心", "地铁站附近", "学校旁边", "医院对面"], "correctAnswer": 1},
  {"id": "q2", "type": "factual", "question": "How much is the monthly rent?", "options": ["两千", "两千五", "三千", "三千五"], "correctAnswer": 1},
  {"id": "q3", "type": "factual", "question": "Are utilities included in the rent?", "options": ["包水电", "不包水电", "包水不包电", "不确定"], "correctAnswer": 1},
  {"id": "q4", "type": "factual", "question": "Does the apartment have air conditioning?", "options": ["有", "没有", "要另外加钱", "不确定"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "How long is the lease term?", "options": ["三个月", "半年", "一年", "两年"], "correctAnswer": 2}
]' WHERE id = 'd6b8f2e7-3c9a-8b0d-4e1f-6a7b8c9d0e1f';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Phone conversation between prospective tenant and landlord about renting an apartment, (2) Apartment location near subway station (地铁站附近), (3) Monthly rent of 2500 yuan, utilities not included, (4) Has air conditioning, (5) Parking available, (6) One-year lease term, (7) Housing and rental vocabulary and negotiation patterns.' WHERE id = 'd6b8f2e7-3c9a-8b0d-4e1f-6a7b8c9d0e1f';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What is the product the customer is returning?", "options": ["手机", "电脑", "相机", "平板"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "How long has the customer had the product?", "options": ["三天", "一周", "两周", "一个月"], "correctAnswer": 1},
  {"id": "q3", "type": "factual", "question": "What problem does the customer describe?", "options": ["屏幕坏了", "电池不耐用", "声音有问题", "无法开机"], "correctAnswer": 3},
  {"id": "q4", "type": "factual", "question": "Does the customer have the receipt?", "options": ["有, 在这里", "没有丢了", "电子发票", "不记得"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "What does the customer want: refund or exchange?", "options": ["退货退款", "换货", "维修", "赔偿"], "correctAnswer": 0}
]' WHERE id = 'e7c9a3f8-4d0b-9c1e-5f2a-7b8c9d0e1f2a';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Customer service complaint at a store about a defective phone, (2) Phone stopped working after one week (一周就坏了), (3) Customer has receipt (购买小票) and shows it, (4) Customer expresses frustration about serious quality issues (质量问题太严重了), (5) Customer demands refund or exchange (退货/换货), (6) Manager apologizes and handles the situation professionally, (7) Complaint vocabulary and formal dispute resolution language.' WHERE id = 'e7c9a3f8-4d0b-9c1e-5f2a-7b8c9d0e1f2a';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "When is 小美''s birthday party?", "options": ["周六晚上七点", "周五晚上七点", "周六下午三点", "周六晚上八点"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "Where is the party held?", "options": ["小美家", "餐厅", "酒吧", "KTV"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "Should guests bring gifts?", "options": ["不用带礼物", "可以带花", "带蛋糕", "带酒"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "Can 小强 bring a friend?", "options": ["可以", "不可以", "提前告诉小美", "无所谓"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "Does 小强 have any dietary restrictions?", "options": ["没有", "不吃辣", "不吃肉", "素食主义"], "correctAnswer": 0}
]' WHERE id = 'f8d0b4a9-5e1c-0d2f-6a3b-8c9d0e1f2a3b';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) 小美 inviting 小强 to her birthday party, (2) Party details: Saturday 7 PM at 小美''s home (我家), (3) RSVP question asking if 小强 can come (你能来吗?), (4) Gift policy: no need to bring gifts (不用带礼物), (5) Permission to bring friends (可以带朋友), (6) Question about dietary restrictions (有什么忌口), (7) Invitation vocabulary and polite response patterns.' WHERE id = 'f8d0b4a9-5e1c-0d2f-6a3b-8c9d0e1f2a3b';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What trending topic are they discussing?", "options": ["996工作制", "房价问题", "教育政策", "环境保护"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "How does 老陈 feel about 996?", "options": ["支持", "反对", "中立", "无所谓"], "correctAnswer": 1},
  {"id": "q3", "type": "factual", "question": "What does 小孙 cite as personal experience?", "options": ["在那种公司工作过", "自己创业", "刚毕业", "经常加班"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "What do they agree on?", "options": ["都希望改变", "都支持996", "都反对加班", "都无所谓"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "What social issue do they connect it to?", "options": ["年轻人压力大", "经济发展", "国际竞争", "教育改革"], "correctAnswer": 0}
]' WHERE id = 'a9e1c5b0-6f2d-1e3a-7b4c-9d0e1f2a3b4c';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) A heated but respectful debate about 996 work culture (996工作制), (2) 老陈 strongly opposes it citing health and life quality concerns, (3) 小孙 shares personal experience working at such companies (我以前在那种公司干过), (4) Discussion of work-life balance (生活不只是工作), (5) Debate about economic system pressures on young people (年轻人为什么压力大), (6) Both eventually find common ground that they want improvement, (7) Argumentative vocabulary and nuanced expression patterns.' WHERE id = 'a9e1c5b0-6f2d-1e3a-7b4c-9d0e1f2a3b4c';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "How long has the order been delayed?", "options": ["五天", "十天", "两周", "三周"], "correctAnswer": 1},
  {"id": "q2", "type": "factual", "question": "What is the order number?", "options": ["123456789", "987654321", "456789123", "654321789"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What does the customer want if it doesn''t arrive?", "options": ["退款", "重新发货", "赔偿", "优惠券"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "What compensation does the customer ask about?", "options": ["赔偿", "优惠券", "免运费", "积分"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "Which shipping company is mentioned?", "options": ["顺丰", "圆通", "中通", "韵达"], "correctAnswer": 0}
]' WHERE id = 'b0f2d6c1-7a3e-2f4b-8c5d-0e1f2a3b4c5d';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Customer service phone call about a delayed online order, (2) Order has been 10 days without delivery, (3) Customer provides order number 123456789 for tracking, (4) Customer requests refund if order doesn''t arrive (如果要退款), (5) Discussion of compensation (赔偿), (6) E-commerce vocabulary and customer service interaction patterns.' WHERE id = 'b0f2d6c1-7a3e-2f4b-8c5d-0e1f2a3b4c5d';

-- World C Lessons
UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What is the main negotiation topic?", "options": ["价格", "数量", "代理权", "交货时间"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What discount does company A request for larger orders?", "options": ["九折", "八五折", "八折", "七五折"], "correctAnswer": 2},
  {"id": "q3", "type": "factual", "question": "What payment terms are proposed?", "options": ["月结", "预付全款", "交货后付款", "分期付款"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "Does company A request exclusive distribution rights?", "options": ["是的", "不是", "还在商量", "不需要"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "Can delivery schedule be moved up?", "options": ["可以商量", "不行", "需要加班费", "不确定"], "correctAnswer": 0}
]' WHERE id = 'c1a3e7d2-8b4f-3a5c-9d6e-1f2a3b4c5d6e';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Business negotiation between executives 王总 (Company A) and 李总 (Company B), (2) Main negotiation focuses on pricing (价格需要再商量), (3) Discussion of quantity discounts - if order increases, can offer 20% off (八折), (4) Payment terms of monthly settlement (月结), (5) Company A requests exclusive distribution rights (独家代理权), (6) Delivery schedule discussion - whether it can be moved up with overtime costs, (7) Formal business vocabulary and persuasive negotiation language.' WHERE id = 'c1a3e7d2-8b4f-3a5c-9d6e-1f2a3b4c5d6e';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What controversial topic are they debating?", "options": ["996工作制", "房贷压力", "教育内卷", "环境污染"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What personal experience does one person share?", "options": ["在996公司工作过", "自己创业失败", "刚毕业找工作", "经常生病"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What do they agree is more important than work?", "options": ["生活质量", "工资高低", "晋升机会", "工作稳定"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "What economic issue do they blame for the problem?", "options": ["资本家剥削", "年轻人需求高", "房价太高", "教育成本"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "What common ground do they find?", "options": ["都希望改变现状", "都支持加班", "都反对改革", "都觉得无所谓"], "correctAnswer": 0}
]' WHERE id = 'd2b4f8e3-9c5a-4b6d-0e7f-2a3b4c5d6e7f';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Heated but respectful debate between 老陈 and 小孙 about 996 work culture, (2) Strong opposing views with passionate arguments, (3) 小孙 cites personal experience of having worked at such companies (我以前在那种公司干过), (4) Discussion of work-life balance - life is not just work (生活不只是工作), (5) Blaming capitalist exploitation for young people''s pressures (资本家剥削), (6) Finding common ground that both want change (我们都希望改变现状), (7) Argumentative vocabulary, nuanced expressions, and conflict resolution.' WHERE id = 'd2b4f8e3-9c5a-4b6d-0e7f-2a3b4c5d6e7f';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What traditional festival is discussed first?", "options": ["春节", "中秋节", "端午节", "清明节"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What food is traditionally eaten during the festival?", "options": ["饺子", "汤圆", "粽子", "月饼"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What traditional value is mentioned?", "options": ["孝道", "诚信", "友谊", "爱国"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "How are traditions changing according to the conversation?", "options": ["年轻人不太重视了", "越来越重视", "保持不变", "完全消失了"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "What is the Mid-Autumn Festival about?", "options": ["家人团聚", "纪念诗人", "驱除邪祟", "庆祝丰收"], "correctAnswer": 0}
]' WHERE id = 'e3c5a9f4-0d6b-5c7e-1f8a-3b4c5d6e7f8a';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Cultural exchange between foreign student 马克 and Chinese friend 小陈, (2) Discussion of Spring Festival traditions - what to eat (饺子/dumplings), (3) Dragon Boat Festival activities including making zongzi (包粽子), (4) Mid-Autumn Festival meaning of family reunion (家人团聚), (5) Traditional value of filial piety (孝道), (6) How traditions are changing among young people in modern China, (7) Cultural vocabulary and explanatory phrases.' WHERE id = 'e3c5a9f4-0d6b-5c7e-1f8a-3b4c5d6e7f8a';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What hurt feeling does one friend mention?", "options": ["上次的言语伤害", "被放鸽子", "借钱没还", "背后说坏话"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "How does the other friend respond?", "options": ["我不是那个意思", "我很抱歉", "你想太多了", "对不起"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What do they decide about communication?", "options": ["应该早点谈", "以后不说了", "找共同朋友评理", "暂时冷静"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "What does the apology include?", "options": ["对不起我错了", "请原谅我", "我不是故意的", "以后会注意"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "How do they describe their friendship?", "options": ["对我很重要", "多年的朋友", "难能可贵", "值得珍惜"], "correctAnswer": 0}
]' WHERE id = 'f4d6b0a5-1e7c-6d8f-2a9b-4c5d6e7f8a9b';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Emotionally honest conversation between friends 大伟 and 阿强 addressing a misunderstanding, (2) One friend feels hurt by words said last time (你上次说的那句话让我很难过), (3) Other friend explains and apologizes (我不是那个意思...对不起我错了), (4) Discussion that they should have talked earlier (我们应该早点谈), (5) Sincere apology and commitment to better communication, (6) Recognition that the friendship is important (我们的友谊对我来说很重要), (7) Emotional vocabulary and conflict resolution phrases.' WHERE id = 'f4d6b0a5-1e7c-6d8f-2a9b-4c5d6e7f8a9b';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What is the graduate student''s thesis topic?", "options": ["人工智能对教育的影响", "机器学习算法", "自然语言处理", "计算机视觉"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What does the professor ask about literature review?", "options": ["读了多少文献", "用什么语言", "从哪里获取", "谁推荐的"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What methodology is being considered?", "options": ["定量研究", "定性研究", "混合方法", "还没决定"], "correctAnswer": 2},
  {"id": "q4", "type": "factual", "question": "What is the main difficulty mentioned?", "options": ["数据收集很难", "经费不足", "导师太忙", "时间不够"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "What needs adjustment according to the professor?", "options": ["论文框架", "研究问题", "参考文献", "研究方法"], "correctAnswer": 0}
]' WHERE id = 'a5e7c1b6-2f8d-7e9a-3b0c-5d6e7f8a9b0c';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Academic dialogue between professor 刘教授 and graduate student 小林, (2) Student''s thesis direction: impact of AI on education (人工智能对教育的影响), (3) Professor asks about literature review (读了多少文献), (4) Discussion of mixed methodology (混合方法) - quantitative and qualitative, (5) Main obstacle is difficulty collecting data (数据收集很难), (6) Professor suggests the framework needs adjustment (这个框架需要调整), (7) Academic vocabulary and formal register.' WHERE id = 'a5e7c1b6-2f8d-7e9a-3b0c-5d6e7f8a9b0c';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What is the workload issue?", "options": ["任务分配不均", "加班太多", "请假被拒", "工资太低"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What communication problem is mentioned?", "options": ["不听别人意见", "说话太直接", "不回复消息", "开会迟到"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What does the manager facilitate?", "options": ["让双方表达想法", "直接做决定", "惩罚一方", "调换部门"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "What do they work toward?", "options": ["找到解决方案", "惩罚责任人", "更换团队", "终止合作"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "What professional respect issue is raised?", "options": ["不尊重工作方式", "抢别人功劳", "背后批评", "不配合团队"], "correctAnswer": 0}
]' WHERE id = 'b6f8d2c7-3a9e-8f0b-4c1d-6e7f8a9b0c1d';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Manager 赵总 mediating conflict between team members 小周 and 小吴, (2) Workload distribution issue - one always pushes tasks to others (他总是把任务推给我), (3) Communication issue - not listening to others'' opinions (他不听别人的意见), (4) Professional respect concerns (我不尊重他的工作方式), (5) Manager facilitates discussion to let each party express concerns, (6) Guided toward resolution and improved working relationship, (7) Conflict resolution vocabulary and professional mediation language.' WHERE id = 'b6f8d2c7-3a9e-8f0b-4c1d-6e7f8a9b0c1d';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What is the patient''s main complaint?", "options": ["工作压力大失眠", "胃不舒服", "头痛", "焦虑症"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What physical symptom does the patient mention?", "options": ["经常失眠", "食欲不振", "体重下降", "心慌"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What does the therapist suggest for coping?", "options": ["尝试冥想", "换工作", "多运动", "吃安眠药"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "What negative thought pattern does the patient have?", "options": ["总觉得做得不够好", "觉得自己很失败", "觉得世界不公平", "觉得没人理解"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "Does the therapist recommend professional help?", "options": ["是的, 考虑心理咨询", "不需要", "先试试自己调节", "吃药就行了"], "correctAnswer": 0}
]' WHERE id = 'c7a9e3d8-4b0f-9c1a-5d2e-7f8a9b0c1d2e';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Therapy session between therapist 陈医生 and patient discussing mental health, (2) Patient describes excessive work stress leading to insomnia (工作压力太大了, 我经常失眠), (3) Constant worry about many things (我总是担心很多事情), (4) Negative thought pattern - feeling never good enough (我总觉得做得不够好), (5) Therapist validates feelings and introduces coping strategies like meditation (可以尝试冥想), (6) Discussion of professional help options, (7) Mental health vocabulary and therapeutic language patterns.' WHERE id = 'c7a9e3d8-4b0f-9c1a-5d2e-7f8a9b0c1d2e';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "When did the symptoms first start?", "options": ["三个月前", "一个月前", "半年前", "一年前"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What did the CT scan show?", "options": ["有阴影", "没有异常", "需要进一步检查", "无法确定"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What are the two treatment options discussed?", "options": ["手术或保守治疗", "放疗或化疗", "中医或西医", "吃药或不吃药"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "What risks does surgery carry?", "options": ["手术风险很大", "费用太高", "需要长期住院", "恢复期很长"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "Does the patient want a second opinion?", "options": ["是的, 想听听其他医生建议", "不需要", "还没决定", "相信第一位医生"], "correctAnswer": 0}
]' WHERE id = 'd8b0f4e9-5c1a-0d2b-6e3f-8a9b0c1d2e3f';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Complex medical consultation with patient 老张 meeting with doctors about a serious diagnosis, (2) Symptoms started three months ago, detailed description of condition, (3) CT scan results showing a shadow/abnormality, (4) Two treatment options discussed: surgery vs. conservative treatment (手术还是保守治疗), (5) Risks and benefits of each option explained in detail, (6) Patient wants second opinion (我想听听其他医生的建议), (7) Complex medical terminology and careful diagnostic language.' WHERE id = 'd8b0f4e9-5c1a-0d2b-6e3f-8a9b0c1d2e3f';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "What legal issue does the client face?", "options": ["合同违约", "欠款不还", "商标侵权", "劳动纠纷"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What evidence does the lawyer need?", "options": ["合同原件", "转账记录", "邮件往来", "证人证词"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What are the two main options the lawyer presents?", "options": ["谈判或起诉", "仲裁或调解", "和解或判决", "上诉或申诉"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "How long might the case take?", "options": ["一年左右", "三个月", "两年", "半年"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "What is the estimated litigation cost?", "options": ["诉讼费用大概多少", "几万", "十几万", "几十万"], "correctAnswer": 0}
]' WHERE id = 'e9c1a5f0-6d2b-1e3c-7f4a-9b0c1d2e3f4a';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Lawyer-client consultation with 马律师 explaining legal options for a business dispute, (2) The other party breached contract terms (对方违反了合同条款), (3) Evidence requirements - original contract needed (需要提供什么证据), (4) Two main options: negotiation first or direct litigation (先谈判还是直接起诉), (5) Litigation timeline estimate of about one year, (6) Cost discussion and settlement options (是否可以调解), (7) Legal vocabulary and formal consultation language.' WHERE id = 'e9c1a5f0-6d2b-1e3c-7f4a-9b0c1d2e3f4a';

UPDATE lessons SET questions = '[
  {"id": "q1", "type": "factual", "question": "How long has it been since the two friends last met?", "options": ["二十年", "十年", "五年", "三年"], "correctAnswer": 0},
  {"id": "q2", "type": "factual", "question": "What career regret does one friend mention?", "options": ["如果重新选择会不同", "应该更努力工作", "不应该创业", "应该早点结婚"], "correctAnswer": 0},
  {"id": "q3", "type": "factual", "question": "What do they agree they spent too much time on?", "options": ["工作", "赚钱", "应酬", "追求地位"], "correctAnswer": 0},
  {"id": "q4", "type": "factual", "question": "What do they value most now?", "options": ["家庭和健康", "事业成功", "财务自由", "社会地位"], "correctAnswer": 0},
  {"id": "q5", "type": "factual", "question": "What advice do they give to younger generation?", "options": ["平衡工作和生活", "努力工作", "早点存钱", "追求梦想"], "correctAnswer": 0}
]' WHERE id = 'f0d2b6a1-7e3c-2f4d-8a5b-0c1d2e3f4a5b';

UPDATE lessons SET reference_summary = 'A good summary should cover: (1) Deep philosophical conversation between old university friends 老杨 and 老周 reuniting after 20 years, (2) Career regrets - if they could choose again, they would make different choices (如果重新选择, 我会...), (3) Lesson about spending too much time on work (我把太多时间花在工作上), (4) What they value now: family and health (家庭和健康最重要), (5) Acceptance of failure and life''s uncertainties, (6) Advice for younger generation about work-life balance (给年轻人的建议), (7) Philosophical vocabulary and reflective expressions about life meaning and mortality.' WHERE id = 'f0d2b6a1-7e3c-2f4d-8a5b-0c1d2e3f4a5b';

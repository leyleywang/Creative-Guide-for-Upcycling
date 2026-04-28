const mockData = {
    itemTypes: [
        { id: 1, name: '旧木椅', category: 'wood', icon: '🪑', 
          suggestions: [
            { title: '改造为花架', description: '拆卸座面，安装多层木板，摆放盆栽' },
            { title: '改造成边桌', description: '打磨上漆，更换座面为木板，作为小边桌使用' },
            { title: '创意书架', description: '倒置椅子，加装搁板，成为悬挂式书架' }
          ]
        },
        { id: 2, name: '旧衣服', category: 'textile', icon: '👕',
          suggestions: [
            { title: '布艺收纳袋', description: '裁剪缝制，做成各种尺寸的收纳袋' },
            { title: '抱枕靠垫', description: '填充棉花，做成舒适的抱枕' },
            { title: '布艺地毯', description: '剪成布条，编织成漂亮的地毯' }
          ]
        },
        { id: 3, name: '玻璃瓶', category: 'glass', icon: '🍶',
          suggestions: [
            { title: '创意花瓶', description: '彩绘装饰，插上鲜花' },
            { title: '许愿瓶/星空瓶', description: '内部填充发光材料，做成装饰灯' },
            { title: '调料瓶套装', description: '贴上标签，用来装调料' }
          ]
        },
        { id: 4, name: '塑料瓶', category: 'plastic', icon: '🧴',
          suggestions: [
            { title: '自动浇水花盆', description: '对半切开，做成自吸水花盆' },
            { title: '收纳盒', description: '裁剪后做成收纳小物件的盒子' },
            { title: '创意笔筒', description: '装饰后用来放文具' }
          ]
        },
        { id: 5, name: '旧木箱', category: 'wood', icon: '📦',
          suggestions: [
            { title: '复古茶几', description: '加装轮子和玻璃面，做成移动茶几' },
            { title: '收纳柜', description: '堆叠安装，做成抽屉式收纳' },
            { title: '宠物窝', description: '内部铺垫，给宠物一个温馨的家' }
          ]
        },
        { id: 6, name: '旧窗帘/床单', category: 'textile', icon: '🛏️',
          suggestions: [
            { title: '购物袋', description: '裁剪缝制，做成环保购物袋' },
            { title: '桌布/椅套', description: '重新裁剪，做成新的家居装饰' },
            { title: '手工布艺品', description: '做成玩偶、装饰挂件等' }
          ]
        },
        { id: 7, name: '易拉罐', category: 'metal', icon: '🥫',
          suggestions: [
            { title: '创意花盆', description: '裁剪装饰，做成小花盆' },
            { title: '金属风铃', description: '剪成条片，做成风铃' },
            { title: '笔筒/收纳', description: '裁剪后做成文具收纳' }
          ]
        },
        { id: 8, name: '旧轮胎', category: 'plastic', icon: '🛞',
          suggestions: [
            { title: '户外座椅', description: '加垫装饰，做成庭院座椅' },
            { title: '大型花盆', description: '填充土壤，种上大型植物' },
            { title: '秋千吊椅', description: '悬挂起来，做成吊椅' }
          ]
        }
    ],

    tutorials: [
        {
            id: 1,
            title: '旧木椅变身花架',
            category: 'wood',
            icon: '🪑',
            difficulty: 'easy',
            time: '60分钟',
            tags: ['木质家具', '花架', '园艺'],
            description: '将闲置的旧木椅改造成漂亮的多层花架，让阳台焕然一新。',
            steps: [
                { title: '准备材料', content: '旧木椅、砂纸、环保漆、木板、螺丝钉、螺丝刀' },
                { title: '清洁打磨', content: '用砂纸打磨椅子表面，去除旧漆和毛刺' },
                { title: '拆卸座面', content: '将椅子的座面拆除，保留框架' },
                { title: '安装搁板', content: '在椅子框架上安装多层木板作为花架层' },
                { title: '上漆装饰', content: '给整个花架涂上喜欢的颜色' },
                { title: '摆放植物', content: '将盆栽摆放在各层搁板上，享受你的创意成果' }
            ],
            materialsNeeded: ['旧木椅', '砂纸', '环保漆', '木板', '螺丝钉']
        },
        {
            id: 2,
            title: '旧T恤改造抱枕',
            category: 'textile',
            icon: '👕',
            difficulty: 'easy',
            time: '30分钟',
            tags: ['纺织品', '抱枕', '布艺'],
            description: '用闲置的T恤制作舒适的抱枕，既环保又有纪念意义。',
            steps: [
                { title: '准备材料', content: '旧T恤、剪刀、针线/缝纫机、填充棉' },
                { title: '裁剪T恤', content: '将T恤对折，剪出抱枕的形状（如方形或心形）' },
                { title: '缝制三边', content: '将两片布料正面相对，缝制三边，留一边作为填充口' },
                { title: '翻面填充', content: '将布袋翻面，填入填充棉' },
                { title: '封口完成', content: '用藏针法将最后一边缝好' },
                { title: '装饰点缀', content: '可以用扣子、绣线等进行装饰' }
            ],
            materialsNeeded: ['旧T恤', '剪刀', '针线', '填充棉']
        },
        {
            id: 3,
            title: '玻璃瓶彩绘花瓶',
            category: 'glass',
            icon: '🍶',
            difficulty: 'easy',
            time: '45分钟',
            tags: ['玻璃制品', '花瓶', '彩绘'],
            description: '将普通玻璃瓶变成独一无二的艺术花瓶，为家居增添色彩。',
            steps: [
                { title: '准备材料', content: '干净的玻璃瓶、丙烯颜料、画笔、酒精棉' },
                { title: '清洁瓶子', content: '用酒精棉擦拭瓶子表面，确保干净无油污' },
                { title: '设计图案', content: '在纸上先设计好你想要的图案' },
                { title: '开始彩绘', content: '用丙烯颜料在瓶身上绘制图案' },
                { title: '等待干燥', content: '让颜料自然干燥，如需多层效果可重复上色' },
                { title: '完成装饰', content: '插上鲜花，展示你的作品' }
            ],
            materialsNeeded: ['玻璃瓶', '丙烯颜料', '画笔', '酒精棉']
        },
        {
            id: 4,
            title: '塑料瓶自吸水花盆',
            category: 'plastic',
            icon: '🧴',
            difficulty: 'medium',
            time: '40分钟',
            tags: ['塑料制品', '花盆', '园艺'],
            description: '利用塑料瓶制作自动浇水花盆，出差也不用担心植物缺水。',
            steps: [
                { title: '准备材料', content: '大塑料瓶、剪刀、棉绳、土壤、植物' },
                { title: '切割瓶子', content: '将塑料瓶从中间横向切开' },
                { title: '制作吸水装置', content: '在瓶盖上打孔，穿入棉绳' },
                { title: '组装花盆', content: '上半部分倒过来放入下半部分，棉绳浸入水中' },
                { title: '种植植物', content: '在上半部分填入土壤，种植植物' },
                { title: '加水养护', content: '在下半部分加入水，观察吸水效果' }
            ],
            materialsNeeded: ['塑料瓶', '剪刀', '棉绳', '土壤', '植物']
        },
        {
            id: 5,
            title: '旧木箱改造茶几',
            category: 'wood',
            icon: '📦',
            difficulty: 'medium',
            time: '90分钟',
            tags: ['木质家具', '茶几', '复古'],
            description: '将旧木箱改造成带滚轮的复古茶几，兼具收纳功能。',
            steps: [
                { title: '准备材料', content: '旧木箱、砂纸、清漆/木蜡油、万向轮、玻璃（可选）' },
                { title: '清洁打磨', content: '用砂纸彻底打磨木箱表面' },
                { title: '上漆保护', content: '涂上清漆或木蜡油，保护木材' },
                { title: '安装轮子', content: '在木箱底部安装四个万向轮' },
                { title: '添加玻璃面', content: '可在顶部加装玻璃，提升质感' },
                { title: '收纳使用', content: '内部可以收纳物品，顶部作为茶几使用' }
            ],
            materialsNeeded: ['旧木箱', '砂纸', '清漆', '万向轮', '玻璃（可选）']
        },
        {
            id: 6,
            title: '易拉罐制作风铃',
            category: 'metal',
            icon: '🥫',
            difficulty: 'easy',
            time: '50分钟',
            tags: ['金属制品', '风铃', '装饰'],
            description: '用废弃易拉罐制作漂亮的风铃，微风吹过，铃声悠扬。',
            steps: [
                { title: '准备材料', content: '易拉罐、剪刀、细铁丝/钓鱼线、珠子、木棍' },
                { title: '处理易拉罐', content: '将易拉罐清洗干净，去除标签' },
                { title: '裁剪造型', content: '将易拉罐剪成条状或片状，设计风铃叶片' },
                { title: '组装叶片', content: '用细铁丝或钓鱼线将叶片穿起，加入珠子装饰' },
                { title: '悬挂系统', content: '将所有叶片悬挂在木棍上，调整长度' },
                { title: '安装完成', content: '悬挂在窗边，等待微风带来悦耳铃声' }
            ],
            materialsNeeded: ['易拉罐', '剪刀', '细铁丝', '珠子', '木棍']
        }
    ],

    samplePosts: [
        {
            id: 1,
            title: '我的旧木椅花架改造完成！',
            itemType: 'wood',
            image: null,
            description: '花了一个周末的时间，把家里闲置的旧木椅改造成了漂亮的花架。打磨上漆的过程很治愈，看着成品特别有成就感！现在阳台的植物们有新家了~',
            author: '改造达人小王',
            date: '2024-04-25',
            likes: 42,
            comments: [
                { author: '创意新手', text: '太漂亮了！请问用的是什么颜色的漆？', date: '2024-04-25' },
                { author: '改造达人小王', text: '用的是浅木色的环保漆，味道不大~', date: '2024-04-25' }
            ]
        },
        {
            id: 2,
            title: '旧牛仔裤变身时尚背包',
            itemType: 'textile',
            image: null,
            description: '这条牛仔裤穿了快5年了，一直舍不得扔。参考了网上的教程，自己动手改成了背包。牛仔裤的口袋都保留了下来，特别实用！',
            author: '手工爱好者小美',
            date: '2024-04-24',
            likes: 68,
            comments: [
                { author: '布艺新手', text: '求教程！太厉害了！', date: '2024-04-24' }
            ]
        },
        {
            id: 3,
            title: '玻璃瓶灯盏，夜空中最亮的星',
            itemType: 'glass',
            image: null,
            description: '用废弃的玻璃瓶做了个小夜灯。在瓶身画上星空图案，里面装上LED串灯，晚上开灯特别有氛围！材料成本几乎为零，但效果超级好~',
            author: '星空收藏家',
            date: '2024-04-23',
            likes: 95,
            comments: [
                { author: '夜猫子', text: '太治愈了！我也要做一个！', date: '2024-04-23' },
                { author: 'DIY达人', text: '请问LED灯是哪里买的？', date: '2024-04-23' },
                { author: '星空收藏家', text: '淘宝上搜LED串灯，很便宜的~', date: '2024-04-23' }
            ]
        },
        {
            id: 4,
            title: '塑料瓶打造垂直花园',
            itemType: 'plastic',
            image: null,
            description: '用20个塑料瓶在阳台做了个垂直花园。每个瓶子都种上了香草和多肉，节省空间又环保。现在每天都能看着这些小植物长大，心情特别好！',
            author: '绿植控阿绿',
            date: '2024-04-22',
            likes: 124,
            comments: [
                { author: '阳台党', text: '请问是怎么固定在墙上的？', date: '2024-04-22' }
            ]
        }
    ],

    materials: [
        {
            id: 1,
            name: '环保水性木漆',
            category: 'paint',
            icon: '🎨',
            price: 45.00,
            description: '环保无异味，适合木质家具翻新改色',
            stock: '现货',
            unit: '桶/500ml'
        },
        {
            id: 2,
            name: '丙烯颜料套装',
            category: 'paint',
            icon: '🖌️',
            price: 38.00,
            description: '12色基础套装，适合玻璃、塑料、金属等多种材质',
            stock: '现货',
            unit: '套'
        },
        {
            id: 3,
            name: '粗棉麻布',
            category: 'fabric',
            icon: '🧵',
            price: 25.00,
            description: '复古风格，适合抱枕、收纳袋等布艺改造',
            stock: '现货',
            unit: '米'
        },
        {
            id: 4,
            name: '缝纫线套装',
            category: 'fabric',
            icon: '🧶',
            price: 18.00,
            description: '24色缝纫线，包含常用颜色',
            stock: '现货',
            unit: '套'
        },
        {
            id: 5,
            name: '手工DIY工具套装',
            category: 'tools',
            icon: '🔧',
            price: 68.00,
            description: '包含剪刀、镊子、美工刀、螺丝刀等基础工具',
            stock: '现货',
            unit: '套'
        },
        {
            id: 6,
            name: '万向轮套装',
            category: 'tools',
            icon: '🛞',
            price: 22.00,
            description: '4个装，带刹车，适合家具改造',
            stock: '现货',
            unit: '套'
        },
        {
            id: 7,
            name: '热熔胶枪套装',
            category: 'adhesive',
            icon: '💧',
            price: 29.00,
            description: '送10根胶棒，适合多种材质粘合',
            stock: '现货',
            unit: '套'
        },
        {
            id: 8,
            name: '强力双面胶',
            category: 'adhesive',
            icon: '📎',
            price: 12.00,
            description: '高强度无痕双面胶，适用多种表面',
            stock: '现货',
            unit: '卷'
        },
        {
            id: 9,
            name: '装饰铆钉套装',
            category: 'decorative',
            icon: '✨',
            price: 16.00,
            description: '复古金属铆钉，适合皮革、布艺装饰',
            stock: '现货',
            unit: '套'
        },
        {
            id: 10,
            name: 'LED串灯',
            category: 'decorative',
            icon: '💡',
            price: 15.00,
            description: '暖白色，2米20灯，电池款',
            stock: '现货',
            unit: '串'
        },
        {
            id: 11,
            name: '填充棉',
            category: 'fabric',
            icon: '☁️',
            price: 20.00,
            description: '高弹PP棉，适合抱枕、玩偶填充',
            stock: '现货',
            unit: '斤'
        },
        {
            id: 12,
            name: '砂纸套装',
            category: 'tools',
            icon: '🪵',
            price: 10.00,
            description: '多种粗细规格，适合打磨翻新',
            stock: '现货',
            unit: '套'
        }
    ]
};

const itemTypeMap = {
    '木椅': 1, '椅子': 1, '木凳': 1,
    'T恤': 2, '衣服': 2, '衬衫': 2, '牛仔裤': 2, '裤子': 2,
    '瓶子': 3, '玻璃瓶': 3, '酒瓶': 3,
    '塑料瓶': 4, '饮料瓶': 4, '矿泉水瓶': 4,
    '木箱': 5, '木盒': 5, '木箱子': 5,
    '窗帘': 6, '床单': 6, '被单': 6,
    '易拉罐': 7, '铁罐': 7, '铝罐': 7,
    '轮胎': 8, '旧轮胎': 8
};

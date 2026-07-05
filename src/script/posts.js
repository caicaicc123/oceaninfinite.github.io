// ========== 博客文章数据 ==========
var posts = [
  {
    title: '欢迎来到我的博客',
    date: '2026-07-06',
    excerpt: '这是我的第一篇博客文章，简单聊聊搭建这个网站的想法和后续计划。',
    tags: ['网站', '随笔'],
    content: '<p>你好！欢迎来到我的个人博客。</p><p>这个网站是我用纯 HTML + CSS + JavaScript 搭建的，参考了一些优秀个人网站的设计，融合了玻璃拟态风格和流畅动画。</p><h3>为什么要搭个人网站？</h3><p>在这个社交媒体泛滥的时代，拥有一个属于自己的独立空间越来越重要。在这里，我可以：</p><ul><li>自由地表达想法，不受平台算法限制</li><li>记录学习和成长的过程</li><li>展示自己的项目和作品</li><li>结识志同道合的朋友</li></ul><h3>后续计划</h3><p>接下来我打算逐步完善这个网站，包括：</p><ul><li>添加更多博客文章</li><li>完善相册功能</li><li>添加评论系统</li><li>优化移动端体验</li></ul><p>感谢你的来访，希望你能在这里找到有趣的内容~ 🌸</p>'
  },
  {
    title: '如何使用这个网站模板',
    date: '2026-07-05',
    excerpt: '一份简单的指南，教你如何快速自定义这个个人网站，替换成你自己的内容。',
    tags: ['教程', '前端'],
    content: '<p>拿到这个网站模板后，你可能想知道怎么把它变成自己的。这篇指南会告诉你需要修改哪些地方。</p><h3>修改基本信息</h3><p>打开 <code>index.html</code>：</p><ul><li><strong>网站标题</strong>：修改 <code>&lt;title&gt;</code> 标签</li><li><strong>首页欢迎语</strong>：修改 <code>.intro-screen</code> 里的文字</li><li><strong>社交链接</strong>：搜索替换各个平台链接</li><li><strong>邮箱地址</strong>：在邮箱弹窗中替换 <code>your@email.com</code></li><li><strong>微信号</strong>：在微信弹窗中替换 <code>your_wechat_id</code></li></ul><h3>修改主题色</h3><p>打开 <code>src/style.css</code>，找到 <code>:root</code> 块：</p><pre><code>--primary-color: light-dark(#007aff, #0a84ff);</code></pre><p>自定义光斑颜色</h3><p>在 CSS 中修改四个光斑颜色即可。</p><p>祝你玩得开心！💫</p>'
  },
  {
    title: '周末折腾了一台迷你主机做 Homelab',
    date: '2026-07-03',
    excerpt: '入手了一台 N100 迷你主机，装了个 Proxmox 虚拟化平台，跑起了 NAS、软路由和自己的小服务器。',
    tags: ['Homelab', '硬件', '折腾'],
    content: '<p>最近一直想在家里搭一个迷你服务器，用来跑一些自托管的服务和实验环境。对比了一圈后，最终入手了一台搭载 Intel N100 处理器的小主机。</p><h3>为什么选 N100？</h3><ul><li><strong>功耗极低</strong>：TDP 只有 6W，24 小时开机毫无负担</li><li><strong>性能够用</strong>：4 核 4 线程，比树莓派强太多</li><li><strong>价格友好</strong>：准系统 600 左右，配内存硬盘后千元搞定</li><li><strong>静音</strong>：被动散热，完全没噪音</li></ul><h3>安装 Proxmox VE</h3><p>选了 Proxmox 作为虚拟化平台，基于 Debian，免费开源。安装过程很顺利：</p><ol><li>用 Ventoy 做个启动 U 盘，把 Proxmox ISO 丢进去</li><li>接上显示器和键鼠，一路下一步</li><li>设置静态 IP，就能通过 Web 界面管理了</li></ol><p>Web 管理界面在 <code>https://你的IP:8006</code>，所有虚拟机/LXC 容器都在浏览器里操作，非常方便。</p><h3>跑了哪些服务？</h3><ul><li>🐳 <strong>CasaOS</strong>：轻量 NAS 系统，文件管理和 Docker 应用商店</li><li>📁 <strong>Samba 共享</strong>：局域网文件共享</li><li>🌐 <strong>Nginx Proxy Manager</strong>：反向代理 + SSL 证书自动续签</li><li>📝 <strong>这个博客</strong>：静态页面直接跑在 Nginx 上</li></ul><h3>踩的坑</h3><ul><li>Proxmox 默认存储 <code>local-lvm</code> 是精简置备，容器装多了要留意磁盘空间</li><li>N100 的 IOMMU 分组不太理想，直通硬件有点麻烦</li><li>被动散热在夏天压力测试时会到 80°C，最好加个小风扇</li></ul><h3>总结</h3><p>N100 + Proxmox 的组合非常适合入门 Homelab。功耗低、静音、够用，几百块就能拥有一个 24 小时运行的私人服务器。不管你想搭 NAS、软路由、开发环境还是自托管各种服务，这都是一块很好的敲门砖。</p><p>后续计划试试 PVE 集群、Kubernetes，以及把我的相册服务也迁上去。敬请期待~ 🚀</p>'
  },
  {
    title: 'Web 开发学习路线分享',
    date: '2026-06-28',
    excerpt: '分享一下我的前端学习路线，从 HTML/CSS 入门到现代框架，希望对初学者有帮助。',
    tags: ['前端', '学习', '分享'],
    content: '<p>学习 Web 开发不需要一口气吃成胖子，循序渐进才是关键。以下是我推荐的学习路线：</p><h3>第一阶段：基础三件套（2-4 周）</h3><ul><li><strong>HTML</strong>：语义化标签、表单、SEO 基础</li><li><strong>CSS</strong>：盒模型、Flexbox、Grid、响应式设计、动画</li><li><strong>JavaScript 基础</strong>：变量、函数、DOM 操作、事件、异步</li></ul><h3>第二阶段：进阶（4-8 周）</h3><ul><li><strong>Git & GitHub</strong>：版本控制基本功</li><li><strong>CSS 预处理器</strong>：Sass/Less 选一个</li><li><strong>构建工具</strong>：了解 Vite/Webpack 的作用</li><li><strong>TypeScript</strong>：给 JS 加上类型约束</li></ul><h3>第三阶段：框架（8-12 周）</h3><ul><li><strong>React</strong> 或 <strong>Vue</strong>：二选一深入</li><li>状态管理、路由、组件设计</li><li>API 对接与数据流</li></ul><h3>第四阶段：全栈（12+ 周）</h3><ul><li><strong>Node.js</strong> + Express/Koa</li><li><strong>数据库</strong>：MySQL 或 MongoDB</li><li>部署与运维基础</li></ul><p>最重要的是：<strong>边学边做项目</strong>。光看不练等于白学。</p>'
  }
];

// All page content lives here. Edit this file; no other file needs to change.
// Numbers set to null render as "TBD". An empty video `src` shows a "coming soon" tile.
window.SITE = {
  title: 'OpenSauce',
  subtitle: 'From My Robot to Yours: Turning Local Experience into Transferable Robot Skills',
  tagline: 'Coding agents distill what one lab learned about a robot task into a readable skill, and adapt it to a different robot with no demonstrations and no training.',

  byline: 'OpenSauce Team',

  links: [
    { label: 'arXiv', icon: 'arxiv', url: 'https://arxiv.org/pdf/2612.17072' },
    { label: 'Hugging Face', icon: 'hf', url: 'https://huggingface.co/papers/2612.17072' },
    { label: 'Report', icon: 'paper', url: 'assets/report/OpenSauce_1210.pdf' },
    { label: 'Skill Hub', icon: 'hub', url: 'https://robot-opensauce.com/' },
    { label: 'Community', icon: 'chat', url: '#community' },
    { label: 'RedNote', icon: 'rednote', url: 'https://www.xiaohongshu.com/explore/6b1ed221000000000b006423?xsec_token=CBW3RokMVcQAk7JMByRL0-OMGMBntIbxktINFRaEYsHNo=&xsec_source=app_share' },
    { label: 'BibTeX', icon: 'quote', url: '#bibtex' },
  ],

  // Opening video. Put a real-robot clip at this path (muted, ~10–20 s, 1920×1080 H.264).
  // While the file is missing, the animated transfer scene plays instead.
  heroVideo: 'assets/videos/hero.mp4',
  heroPoster: '',

  // ---------- 01 Overview ----------
  tldr: [
    { k: 'Problem', v: 'How to order actions, when a strategy applies, how to recover from a failure: this experience rarely leaves the lab that earned it. It sits in code and logs tied to one setup, or inside policy weights that need new demonstrations and fine-tuning on every robot.' },
    { k: 'Idea', v: 'Write the experience down like a recipe. A coding agent distills it into a task skill while developing on a source robot; on another robot, a local coding agent adapts the skill through that platform’s environment MCP.' },
    { k: 'Result', v: 'Across sim-to-sim, sim-to-real and real-to-real transfer, skills cut adaptation time and tokens by about a third to a half and raise test success to roughly 90%. They also beat VLA and WAM baselines trained on thousands of demonstrations.' },
  ],

  // Shown as large counters. `from` adds a "from X%" line under the number.
  headline: [
    { label: 'Sim-to-sim success', value: 93.3, decimals: 1, unit: '%', prefix: '', note: 'from 41.1% without a skill' },
    { label: 'Sim-to-real success', value: 89.4, decimals: 1, unit: '%', prefix: '', note: 'from 30.0% without a skill' },
    { label: 'Real-to-real success', value: 94.4, decimals: 1, unit: '%', prefix: '', note: 'from 30.0% without a skill' },
    { label: 'Demos · training', value: 0, unit: '', prefix: '', note: 'needed to adapt a skill' },
  ],

  // Cooking analogy from the paper's introduction.
  analogy: [
    { k: 'Recipe', v: 'Task skill', text: 'strategy, applicability conditions, failure modes and fixes, reference code' },
    { k: 'Kitchen', v: 'Environment MCP', text: 'the robot’s sensors, interfaces, calibration and operating limits' },
    { k: 'Cook', v: 'Coding agent', text: 'reads the recipe and writes a program for the kitchen at hand' },
  ],

  // ---------- 02 Beyond learned policies (hard demos) ----------
  hardDemos: {
    title: 'Tasks that are hard to learn are easy to write.',
    lede: 'Because the coding agent solves a task by writing code, OpenSauce can readily complete many tasks that learning-based policies such as VLAs and WAMs find very hard. Below, the robot assembles a tangram puzzle and draws a human portrait.',
    items: [
      {
        title: 'Tangram assembly',
        tag: 'Precise multi-piece placement',
        text: 'Seven pieces must be placed, rotated and fitted edge to edge into a target silhouette. A program can work out the geometry explicitly, while a learned policy has to infer it from demonstrations.',
        src: 'assets/videos/hard/tangram-assembly.mp4',
        poster: '',
      },
      {
        title: 'Human portrait drawing',
        tag: 'Long-horizon, open-ended trajectories',
        text: 'Turning a face into strokes and drawing it with a pen is a different trajectory for every person, so demonstration data cannot cover it. A program can generate the strokes from the image and execute them.',
        src: 'assets/videos/hard/portrait-drawing.mp4',
        poster: '',
      },
    ],
  },

  // ---------- 03 Demos ----------
  routesFigure: {
    src: 'assets/images/transfer-routes.jpg',
    caption: 'Where skills travel in our experiments. Yellow: sim-to-sim across RoboDojo, RoboSuite, RLBench, RoboCasa, LIBERO, RoboLab and RoboTwin. Teal: sim-to-real, RoboDojo → NERO. Coral: real-to-real, ARX LIFT3 → NERO.',
  },

  // Demo cards use `src`; paired rows use `clips.from` and `clips.to`. Empty paths show placeholders.
  demoFilters: ['Sim → Real', 'Real → Real', 'Sim → Sim'],
  demos: [
    { type: 'Sim → Real', title: 'General pick & place · 8 unseen objects', from: 'RoboDojo', to: 'NERO', clips: { from: 'assets/videos/sim2real/pick-place-source.mp4', to: 'assets/videos/sim2real/pick-place-target.mp4' }, speed: { from: '8×', to: '19×' } },
    { type: 'Sim → Real', title: 'Push, then grasp', from: 'RoboDojo', to: 'NERO', clips: { from: 'assets/videos/sim2real/push-grasp-source.mp4', to: 'assets/videos/sim2real/push-grasp-target.mp4' }, speed: { from: '1.4×', to: '1.5×' } },
    { type: 'Sim → Real', title: 'Pour water', from: 'RoboDojo', to: 'NERO', clips: { from: 'assets/videos/sim2real/pour-source.mp4', to: 'assets/videos/sim2real/pour-target.mp4' }, speed: { from: '1.6×', to: '4×' } },
    { type: 'Real → Real', title: 'Push T', from: 'ARX LIFT3', to: 'NERO', clips: { from: 'assets/videos/real2real/push-t-source.mp4', to: 'assets/videos/real2real/push-t-target.mp4' }, speed: { from: '6×', to: '8×' } },
    { type: 'Real → Real', title: 'General pick & place', from: 'ARX LIFT3', to: 'NERO', clips: { from: 'assets/videos/real2real/pick-place-source.mp4', to: 'assets/videos/real2real/pick-place-target.mp4' }, speed: { from: '19×', to: '12×' } },
    { type: 'Real → Real', title: 'Pour water', from: 'ARX LIFT3', to: 'NERO', clips: { from: 'assets/videos/real2real/pour-source.mp4', to: 'assets/videos/real2real/pour-target.mp4' }, speed: { from: '3×', to: '3×' } },
    { type: 'Sim → Sim', title: 'Nut assembly', from: 'RoboDojo', to: 'RoboSuite', clips: { from: 'assets/videos/sim2sim/nut-assembly-source.mp4', to: 'assets/videos/sim2sim/nut-assembly-target.mp4' }, speed: { from: '3×', to: '4×' } },
    { type: 'Sim → Sim', title: 'Stack blocks', from: 'RoboDojo', to: 'RoboSuite', clips: { from: 'assets/videos/sim2sim/stack-blocks-source.mp4', to: 'assets/videos/sim2sim/stack-blocks-target.mp4' }, speed: { from: '1×', to: '1.9×' } },
    { type: 'Sim → Sim', title: 'Sort objects', from: 'RoboDojo', to: 'RoboSuite', clips: { from: 'assets/videos/sim2sim/sort-objects-source.mp4', to: 'assets/videos/sim2sim/sort-objects-target.mp4' }, speed: { from: '5×', to: '6×' } },
    { type: 'Sim → Sim', title: 'Hang mugs', from: 'RoboDojo', to: 'RLBench', clips: { from: 'assets/videos/sim2sim/hang-mugs-source.mp4', to: 'assets/videos/sim2sim/hang-mugs-target.mp4' }, speed: { from: '1×', to: '7×' } },
    { type: 'Sim → Sim', title: 'Press buttons', from: 'RoboDojo', to: 'RLBench', clips: { from: 'assets/videos/sim2sim/press-buttons-source.mp4', to: 'assets/videos/sim2sim/press-buttons-target.mp4' }, speed: { from: '1×', to: '1×' } },
    { type: 'Sim → Sim', title: 'Close lid', from: 'RoboDojo', to: 'RLBench', clips: { from: 'assets/videos/sim2sim/close-lid-source.mp4', to: 'assets/videos/sim2sim/close-lid-target.mp4' }, speed: { from: '2×', to: '1×' } },
    { type: 'Sim → Sim', title: 'Drawer', from: 'RoboCasa', to: 'LIBERO', clips: { from: 'assets/videos/sim2sim/drawer-source.mp4', to: 'assets/videos/sim2sim/drawer-target.mp4' }, speed: { from: '1.9×', to: '1×' } },
    { type: 'Sim → Sim', title: 'Mug', from: 'RoboCasa', to: 'LIBERO', clips: { from: 'assets/videos/sim2sim/mug-source.mp4', to: 'assets/videos/sim2sim/mug-target.mp4' }, speed: { from: '1.7×', to: '1.5×' } },
    { type: 'Sim → Sim', title: 'Kettle', from: 'RoboCasa', to: 'LIBERO', clips: { from: 'assets/videos/sim2sim/kettle-source.mp4', to: 'assets/videos/sim2sim/kettle-target.mp4' }, speed: { from: '1.2×', to: '1×' } },
  ],

  // Agent-in-the-loop walkthrough: one long clip with chapter markers (seconds).
  walkthrough: {
    src: 'assets/videos/walkthrough.mp4',
    poster: 'assets/videos/walkthrough.jpg',
    chapters: [
      { t: 3, label: 'Find and download the skill' },
      { t: 11, label: 'Set the task and connect the robot' },
      { t: 18, label: 'first pick and place run' },
      { t: 39, label: 'Swap the objects and run again' },
      { t: 70, end: 71.5, label: 'View the final result' },
    ],
  },

  // ---------- 04 Method ----------
  methodFigure: {
    src: 'assets/images/overview.png',
    caption: '(a) Learned policies need new demonstrations and fine-tuning for each setup; OpenSauce needs neither. (b) A source lab distills a task skill, and a receiving lab adapts it with its own environment MCP and coding agent. (c) Headline results.',
  },

  method: [
    { step: '01', name: 'Develop', text: 'On the source platform, a coding agent writes code, runs it, observes what fails and revises, until the task first succeeds.' },
    { step: '02', name: 'Distill', text: 'The agent turns that development record into a task skill. Platform details stay out of it and go into the environment MCP.' },
    { step: '03', name: 'Adapt', text: 'On a new robot, a coding agent in a fresh context combines the frozen skill with the local environment MCP and develops a program.' },
    { step: '04', name: 'Deploy & share', text: 'The program runs the rollout itself, with at most one agent call before it starts. Reproduction records flow back to the skill on the Hub.' },
  ],

  split: {
    skill: {
      title: 'Task skill',
      sub: 'platform-agnostic · shared',
      items: ['Task strategy', 'Applicability conditions', 'Failure modes & remedies', 'Reference code'],
    },
    mcp: {
      title: 'Environment MCP',
      sub: 'platform-bound · local',
      items: ['Observations & control interfaces', 'Configuration & calibration', 'Operating limits'],
    },
  },

  // ---------- 05 Results ----------
  protocol: 'Independent deployment protocol: skills are frozen after distillation. A coding agent in a fresh context receives only the skill, the target environment MCP and the task description, with no help from the skill’s authors. The baseline is the same agent developing from scratch under matched conditions. Each program is frozen at its first target success and scored on independent test trials.',

  transferTable: {
    columns: ['Adapt. time (s)', 'Tokens (M)', 'Cost ($)', 'Success (%)'],
    groups: [
      { type: 'Sim → Sim', n: '9 task pairs', rows: [
        { method: 'No skill', values: [831, 3.50, 0.80, 41.1] },
        { method: 'OpenSauce', values: [553, 1.83, 0.44, 93.3], deltas: ['−33.5%', '−47.7%', '−45%', ''], ours: true },
      ] },
      { type: 'Sim → Real', n: 'RoboDojo → NERO', rows: [
        { method: 'No skill', values: [1217, 6.34, 1.25, 30.0] },
        { method: 'OpenSauce', values: [651, 3.57, 0.73, 89.4], deltas: ['−46.5%', '−44%', '−42%', ''], ours: true },
      ] },
      { type: 'Real → Real', n: 'ARX LIFT3 → NERO', rows: [
        { method: 'No skill', values: [1217, 6.34, 1.25, 30.0] },
        { method: 'OpenSauce', values: [672, 4.45, 0.94, 94.4], deltas: ['−45%', '−30%', '−25%', ''], ours: true },
      ] },
    ],
  },

  // Comparison with learning-based adaptation (success %, null = TBD).
  comparison: {
    columns: ['RoboDojo → RoboSuite · cross-platform', 'LIBERO → LIBERO-Plus · perturbations'],
    rows: [
      { method: 'π0.5', note: 'VLA · trained on target demos', values: [61.3, 70.7], ours: false },
      { method: 'FastWAM', note: 'WAM · trained on target demos', values: [53.3, 60.5], ours: false },
      { method: 'OpenSauce', note: 'no demos · no training', values: [100.0, 83.3], ours: true },
    ],
    footnote: 'On RoboSuite, each baseline used 1,000 demonstrations per task (3,000 in total) and up to 406 GPU-hours (≈ $230). OpenSauce adapted the frozen RoboDojo skills for $0.88 in API cost. Pre-training the baselines on the same RoboDojo source tasks did not close the gap.',
  },

  models: {
    title: 'Distill once with a strong model, adapt with a cheap one',
    lede: 'Mean over 11 target tasks in four simulators. Both models adapt the same frozen skills.',
    columns: ['Cost / task', 'Success'],
    rows: [
      { name: 'GPT-6.1-sol', note: 'proprietary', values: ['$0.377', '90.9%'] },
      { name: 'DeepSeek V4.1 Flash', note: 'open-weight', values: ['$0.099', '83.6%'], ours: true },
    ],
    callout: '−73.9% adaptation cost',
  },

  // ---------- 06 Findings ----------
  findingsLede: 'While distilling skills, we found that the distillation process itself shapes cost and transfer, in ways that echo familiar questions from model training. These are empirical findings on a limited set of tasks, not universal laws.',
  principles: [
    { name: 'When to freeze a skill', analogy: '≈ early stopping', stat: 'No single best point', text: 'The best freeze point depends on the transfer. For RoboCasa → LIBERO, skills frozen at the first source success transferred best. For the harder RoboLab → RoboTwin transfer, validating on 5/5 source trials first was better (73.3%).' },
    { name: 'Distill jointly, not separately', analogy: '≈ multi-task training', stat: '4/4 vs 0–3/4 tasks', text: 'One skill revised on four tasks at once solved all four on each of three platforms. Merging four separately distilled skills did not, and took 54–74% more tokens.' },
    { name: 'Hard before easy', analogy: '≈ reverse curriculum', stat: '−58% cost', text: 'Going from hard to easy variants cut development time by 51% and cost by 58% across six tasks, with equal or higher final success. Rules learned on the hardest variant cover the easier ones.' },
    { name: 'Build on an existing skill', analogy: '≈ pre-train → fine-tune', stat: '78.4% → 85.6%', text: 'Starting from a general pick-and-place skill helped on strongly related RLBench tasks. On unrelated tasks it could hurt, as familiar but ill-fitting operations carried over.' },
    { name: 'A sentence of human guidance', analogy: '≈ human-in-the-loop learning', stat: '−40% adaptation time', text: 'A brief object description in the source prompt (e.g. “the bowls nest”) shortened source distillation by 25%, sped target adaptation by 40% and raised test success by 10 points.' },
  ],

  // ---------- 07 Open source ----------
  openSource: {
    statement: [
      'OpenSauce is an academic, community-oriented open-source project. We release the platform and the skill packages used in our experiments under the Apache License 2.0. Skills contributed by the community carry the license chosen by their authors.',
      'Anyone is welcome to upload skills, download and adapt them, and contribute reproduction records, failed deployments included. Every contribution stays attributed to its author. Our goal is simple: experience gained in one lab should help developers everywhere.',
    ],
    pillars: [
      { name: 'Upload', text: 'Share a skill distilled in your lab. You stay credited on every version.' },
      { name: 'Download', text: 'Pull a frozen version for any coding agent, such as Claude Code or Codex.' },
      { name: 'Reproduce', text: 'Report how it went on your robot. Failures are contributions too.' },
      { name: 'Improve', text: 'Fixes become new versions; old reports keep pointing at what they tested.' },
    ],
    // Empty url renders as plain text.
    info: [
      { k: 'Report', v: 'OpenSauce_1210.pdf', url: 'assets/report/OpenSauce_1210.pdf' },
      { k: 'arXiv', v: 'arXiv:2612.17072', url: 'https://arxiv.org/pdf/2612.17072' },
      { k: 'Skill Hub', v: 'robot-opensauce.com', url: 'https://robot-opensauce.com/' },
      { k: 'License', v: 'Apache 2.0', url: 'https://www.apache.org/licenses/LICENSE-2.0' },
      { k: 'Contact', v: 'robot.opensauce@gmail.com', url: 'mailto:robot.opensauce@gmail.com' },
      { k: 'Community', v: 'WeChat · Feishu · Discord', url: '#community' },
    ],
  },

  // ---------- 08 Community ----------
  community: {
    title: 'Join the community.',
    lede: 'Share the skills you have distilled, ask how a skill behaves on your robot, and meet the developers behind each reproduction.',
    // One card per channel. `qr`: image path (a placeholder shows while the file is missing).
    // `url`: invite link, shown as a button (leave empty to hide). Either or both may be set.
    // WeChat group QR codes expire after 7 days and stop working past 200 members:
    // a long-lived assistant-account QR (who invites people in) avoids weekly updates.
    // Feishu group QR codes and links can be set to never expire in the group settings.
    // Discord: create an invite with "Expire after: Never".
    channels: [
      {
        id: 'wechat',
        title: 'WeChat',
        titleZh: '微信交流群',
        qr: 'assets/images/wechat-qr.png',
        url: '',
        note: 'Scan with WeChat to join.',
        updated: '2026-12-14',
      },
      {
        id: 'feishu',
        title: 'Feishu / Lark',
        titleZh: '飞书交流群',
        qr: 'assets/images/feishu-qr.png',
        url: '',
        cta: 'Open in Feishu',
        note: 'Scan with Feishu to join.',
        updated: '2026-12-15',
      },
      {
        id: 'discord',
        title: 'Discord',
        titleZh: 'Discord 社区',
        qr: '',
        url: 'https://discord.gg/BPsNSDj6Ja',
        cta: 'Join on Discord',
        note: 'For the international community.',
      },
    ],
    asks: [
      { name: 'Upload a skill', text: 'Got a task working on your robot? Share it, and the group will help you package it.' },
      { name: 'Try a skill', text: 'Pick a skill from the Hub, run it on your setup, and report what happened.' },
      { name: 'Get help', text: 'Stuck adapting a skill? Ask the author and other reproducers directly.' },
    ],
  },

  // ---------- 09 Team ----------
  // Names are listed by role; each name links to its entry in `homepages`.
  // A role with `links: false` lists its names as plain text.
  team: [
    { role: 'Project Leader', people: ['Peiyan Li'] },
    { role: 'Core Contributors', people: ['Peiyan Li', 'Tianyi Xia', 'Yunfan Lou', 'Yutao Wang', 'Xiyu Zhu'] },
    { role: 'Contributors', links: false, people: ['Tianle Jin', 'Chengdong Xu', 'Zihan Wang', 'Zeding Li', 'Junjian Chi', 'Qisen Ma', 'Wenke Xia', 'Zhi Wang', 'Wen Ye', 'Yixiang Chen', 'Jiabing Yang', 'Yuan Xu', 'Yuze Zhu', 'Yide Guan', 'Wenxuan Song', 'Qiwei Li', 'Jun Guo', 'Pinxin Liu', 'Yingdong Hu', 'Dong An', 'Keji He', 'Chenyang Si', 'Shiyu Huang', 'Zhibo Pang', 'Sizhe An'] },
    { role: 'Advisors', people: ['Shanghang Zhang', 'Hanwu Liu', 'Yan Huang', 'Liang Wang', 'Tao Kong', 'Baoqiu Cui', 'Tieniu Tan'] },
    { role: 'Sponsor', links: false, people: ['Baoqiu Cui'] },
  ],
  // Personal homepage for each name (one entry per person, used in every role they appear in).
  // An empty value links to `teamDefaultUrl`.
  homepages: {
    'Peiyan Li': 'https://lpy1219.github.io/',
    'Tianyi Xia': '',
    'Yunfan Lou': 'https://scholar.google.com/citations?user=m_LgKM0AAAAJ&hl=en',
    'Yutao Wang': '',
    'Xiyu Zhu': '',
    'Tianle Jin': '',
    'Chengdong Xu': '',
    'Zihan Wang': '',
    'Zeding Li': '',
    'Junjian Chi': 'https://junjianchi.com/',
    'Qisen Ma': 'https://scholar.google.com/citations?user=-uQT630AAAAJ&hl=en',
    'Wenke Xia': 'https://scholar.google.com/citations?user=v69hlTUAAAAJ&hl=en',
    'Zhi Wang': 'https://tx-leo.github.io/',
    'Wen Ye': 'https://scholar.google.com/citations?user=1esn7E8AAAAJ&hl=zh-CN',
    'Yixiang Chen': 'https://yixiang-chen.cn/',
    'Jiabing Yang': 'https://jiabingyang01.github.io/',
    'Yuan Xu': 'https://scholar.google.com/citations?user=vzUBE0oAAAAJ&hl=zh-TW',
    'Yuze Zhu': 'https://zhuyuze-ai.github.io/',
    'Yide Guan': '',
    'Wenxuan Song': 'https://songwxuan.github.io/',
    'Qiwei Li': 'https://qiweili00.github.io/',
    'Jun Guo': 'https://scholar.google.com/citations?user=tuoTR7YAAAAJ&hl=zh-TW',
    'Pinxin Liu': 'https://andypinxinliu.github.io/',
    'Yingdong Hu': 'https://yingdong-hu.github.io/',
    'Dong An': 'https://marsaki.github.io/',
    'Keji He': 'https://scholar.google.com/citations?user=RHPI-NQAAAAJ&hl=en',
    'Chenyang Si': 'https://chenyangsi.top/',
    'Shiyu Huang': 'https://mm-lab.cn/hsy',
    'Zhibo Pang': 'https://scholar.google.com/citations?user=S14M7yMAAAAJ&hl=en',
    'Sizhe An': 'https://scholar.google.com/citations?user=l0XPLQcAAAAJ&hl=zh-CN',
    'Shanghang Zhang': 'https://pkuhmi.com/lab',
    'Hanwu Liu': '',
    'Yan Huang': 'https://yanrockhuang.github.io/',
    'Liang Wang': 'https://scholar.google.com/citations?user=8kzzUboAAAAJ&hl=zh-CN',
    'Tao Kong': 'https://www.taokong.org/',
    'Baoqiu Cui': 'https://www.linkedin.com/in/cbaoqiu',
    'Tieniu Tan': 'https://ia.cas.cn/rcdw/jcqn/202404/t20240422_7129881.html',
  },
  // Where a name without a homepage links. Empty means this project page itself.
  teamDefaultUrl: '',

  // Affiliation logos for the institutions listed in the paper. A missing file shows the name instead.
  affiliations: {
    schools: [
      ['CASIA', 'school/CASIA.png', 'lift-ink'], ['Tsinghua University', 'school/THU.png'], ['Peking University', 'school/PKU.png'],
      ['UC Berkeley', 'school/UCB.png'], ['University of Cambridge', 'school/Cambridge.png'],
      ['National University of Singapore', 'school/NUS.png'], ['University of Maryland, College Park', 'school/UMD.png'],
      ['University of Chinese Academy of Sciences', 'school/UCAS.png'], ['Nanjing University', 'school/NJU.png'],
      ['Renmin University of China', 'school/RUC.png'], ['Tianjin University', 'school/TJU.png'],
      ['Nankai University', 'school/NKU.png'], ['China Agricultural University', 'school/CAU.png'],
      ["Xi'an Jiaotong University", 'school/XJTU.png'], ['UESTC', 'school/UESTC.png'], ['MBZUAI', 'school/MBZUAI.png', 'lift-ink'],
      ['Shandong University', 'school/SDU.png'], ['HKUST', 'school/HKUST.png', 'lift-ink'],
    ],
    companies: [
      ['Roban AI', 'company/RobanAI.png', 'light-wordmark'], ['Xiaomi', 'company/Xiaomi.png'],
      ['NVIDIA', 'company/NVIDIA-dark.svg'], ['Rhoda AI', 'company/RhodaAI-dark.svg'], ['Amazon', 'company/Amazon-dark.svg'],
      ['Spirit AI', 'company/Spirit.png', 'reverse'], ['FiveAges', 'company/FiveAges.png'], ['AGIBOT', 'company/AGIBOT-dark.png'],
      ['Meituan', 'company/Meituan.png', 'light-wordmark'], ['Alibaba Group', 'company/AlibabaGroup.png'],
    ],
  },
  acknowledgement: 'We especially thank Roban AI for their generous support of this project, including AI tokens, real robots, experimental venues and computing resources.',

  bibtex: `@misc{opensauce,
  title = {{From My Robot to Yours: Turning Local Experience into Transferable Robot Skills}},
  author = {Li, Peiyan and Xia, Tianyi and Lou, Yunfan and Wang, Yutao and Zhu, Xiyu
    and Jin, Tianle and Xu, Chengdong and Wang, Zihan and Li, Zeding and Chi, Junjian
    and Ma, Qisen and Xia, Wenke and Wang, Zhi and Ye, Wen and Chen, Yixiang and Yang, Jiabing
    and Xu, Yuan and Zhu, Yuze and Guan, Yide and Song, Wenxuan and Li, Qiwei and Guo, Jun
    and Liu, Pinxin and Hu, Yingdong and An, Dong and He, Keji and Si, Chenyang
    and Huang, Shiyu and Pang, Zhibo and An, Sizhe and Zhang, Shanghang and Liu, Hanwu
    and Huang, Yan and Wang, Liang and Kong, Tao and Cui, Baoqiu and Tan, Tieniu},
  year = {2026},
  eprint = {2612.17072},
  archivePrefix = {arXiv},
  primaryClass = {cs.RO},
  url = {https://arxiv.org/abs/2612.17072}
}`,
};

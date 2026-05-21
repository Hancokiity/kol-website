"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Database,
  Eye,
  FileText,
  Flame,
  Globe2,
  Handshake,
  Link2,
  MailPlus,
  MessageCircle,
  MousePointerClick,
  PlayCircle,
  Radar,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Video,
  WalletCards,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const kpiCards = [
  {
    label: "截止今日已建联",
    value: "1,286",
    change: "+72 / 今日",
    icon: MailPlus,
    desc: "已触达 KOL、达人、MCN、社区主理人",
  },
  {
    label: "已上线 KOL 合作人数",
    value: "84",
    change: "+12 / 本周",
    icon: CheckCircle2,
    desc: "已发布内容并进入实时数据监控",
  },
  {
    label: "历史 KOL 合作人数",
    value: "326",
    change: "+38 / 本月",
    icon: Handshake,
    desc: "覆盖 TikTok / YouTube / X / TG / Instagram",
  },
  {
    label: "邀请链接进站用户量",
    value: "18,420",
    change: "+21.6%",
    icon: MousePointerClick,
    desc: "来自 KOL 专属链接、邀请码与落地页",
  },
];

const liveKols = [
  {
    name: "Crypto Leo",
    platform: "YouTube",
    region: "SEA",
    type: "交易教学",
    views: "286K",
    likes: "18.6K",
    comments: "2.1K",
    users: "832",
    status: "爆发中",
    score: "A",
  },
  {
    name: "Trade Nana",
    platform: "TikTok",
    region: "India",
    type: "短视频转化",
    views: "421K",
    likes: "31.4K",
    comments: "3.8K",
    users: "1,120",
    status: "稳定转化",
    score: "A+",
  },
  {
    name: "Web3 Hunter",
    platform: "X / TG",
    region: "Global",
    type: "社群扩散",
    views: "96K",
    likes: "7.2K",
    comments: "860",
    users: "318",
    status: "待复投",
    score: "B+",
  },
  {
    name: "Alpha Club",
    platform: "Discord",
    region: "EU",
    type: "交易社群",
    views: "62K",
    likes: "4.8K",
    comments: "540",
    users: "206",
    status: "观察中",
    score: "B",
  },
];

const performanceData = [
  { day: "05/15", views: 320000, likes: 19000, comments: 2100, users: 820 },
  { day: "05/16", views: 410000, likes: 26000, comments: 2800, users: 1100 },
  { day: "05/17", views: 360000, likes: 22000, comments: 2400, users: 980 },
  { day: "05/18", views: 520000, likes: 33000, comments: 3900, users: 1460 },
  { day: "05/19", views: 640000, likes: 42000, comments: 5100, users: 1890 },
  { day: "05/20", views: 580000, likes: 37000, comments: 4600, users: 1720 },
  { day: "今日", views: 720000, likes: 51000, comments: 6300, users: 2380 },
];

const pipeline = [
  { title: "资源筛选", value: "420", desc: "按地区、平台、内容类型筛选", icon: Search },
  { title: "初步建联", value: "188", desc: "Telegram / Discord / Email 触达", icon: Send },
  { title: "报价谈判", value: "96", desc: "CPM、CPI、CPA、代理分成", icon: WalletCards },
  { title: "内容审核", value: "53", desc: "Brief、脚本、口播、封面确认", icon: ClipboardCheck },
  { title: "上线发布", value: "31", desc: "内容发布、链接追踪、数据回收", icon: Rocket },
];

const platformData = [
  { name: "TikTok", value: 32 },
  { name: "YouTube", value: 26 },
  { name: "X", value: 18 },
  { name: "Telegram", value: 14 },
  { name: "Instagram", value: 10 },
];

const cases = [
  {
    title: "交易大赛 Launch Campaign",
    tag: "Trading Contest",
    metric: "3.55M+ 播放",
    desc: "通过 KOL 参赛、社群讲解、排行榜更新、短视频露出，放大活动讨论度。",
    icon: Trophy,
  },
  {
    title: "Web3 社群冷启动",
    tag: "Telegram / Discord / X",
    metric: "18.4K 进站用户",
    desc: "从行业 KOC 和社区主理人切入，先做可信背书，再推动用户报名与转化。",
    icon: Users,
  },
  {
    title: "短视频 KOL 转化模型",
    tag: "TikTok / YouTube Shorts",
    metric: "6.4% 平均互动率",
    desc: "拆分内容钩子、平台节奏、口播 CTA 与邀请链接，形成可复投的达人池。",
    icon: Flame,
  },
];

const secondPages = [
  { title: "KOL 资源库", desc: "达人名单、报价、地区、粉丝画像、合作备注", icon: Database, link: "./kol-database" },
  { title: "建联进度", desc: "触达状态、回复情况、谈判进展、下一步动作", icon: Radar, link: "./outreach" },
  { title: "合作内容库", desc: "Brief、脚本、口播、封面、Banner、素材包", icon: Video, link: "./content" },
  { title: "上线数据监控", desc: "播放量、评论、点赞、进站用户、转化质量", icon: BarChart3, link: "./dashboard" },
  { title: "复盘案例", desc: "高转化案例、失败样本、复投判断、ROI 复盘", icon: FileText, link: "./cases" },
  { title: "合作资源管理", desc: "合作方资料、商务信息、历史报价与排期", icon: Link2, link: "./partners" },
];

function formatNumber(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${Math.round(value / 1000)}K`;
  return value;
}

function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div>
      <div className="mb-2 text-sm font-black uppercase tracking-[0.22em] text-[#9a7a45]">{eyebrow}</div>
      <h2 className="text-3xl font-black tracking-tight text-[#201a14] md:text-4xl">{title}</h2>
      {desc && <p className="mt-3 max-w-2xl text-sm leading-7 text-[#7a6a57]">{desc}</p>}
    </div>
  );
}

function KpiCard({ card }) {
  const Icon = card.icon;
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      className="rounded-[2rem] border border-[#2c2118]/10 bg-[#fffaf2]/80 p-6 shadow-xl shadow-[#bea071]/10 backdrop-blur"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#201a14] text-[#fff7ea]">
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full bg-[#e7b45a]/20 px-3 py-1 text-xs font-black text-[#7b5513]">{card.change}</span>
      </div>
      <div className="mt-8 text-4xl font-black tracking-tight text-[#201a14] md:text-5xl">{card.value}</div>
      <div className="mt-3 text-sm font-black text-[#201a14]">{card.label}</div>
      <p className="mt-4 text-xs leading-5 text-[#7a6a57]">{card.desc}</p>
    </motion.div>
  );
}

function PlatformBadge({ name }) {
  const Icon = name.includes("YouTube") || name.includes("TikTok") ? PlayCircle : Globe2;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#f6efe5] px-3 py-1 text-xs font-black text-[#7a6a57]">
      <Icon className="h-3.5 w-3.5" /> {name}
    </span>
  );
}

function PageCard({ page }) {
  const Icon = page.icon;
  return (
    <motion.a
      href={page.link}
      whileHover={{ y: -4 }}
      className="group flex min-h-[150px] flex-col justify-between rounded-[2rem] border border-[#2c2118]/10 bg-white/70 p-5 shadow-sm transition hover:bg-white"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#201a14] text-[#f6efe5]">
          <Icon className="h-5 w-5" />
        </div>
        <ChevronRight className="h-5 w-5 text-[#7a6a57] opacity-40 transition group-hover:translate-x-1 group-hover:opacity-100" />
      </div>
      <div className="mt-6">
        <h3 className="text-lg font-black text-[#201a14]">{page.title}</h3>
        <p className="mt-2 text-sm leading-6 text-[#7a6a57]">{page.desc}</p>
      </div>
    </motion.a>
  );
}

function KolMarketingPersonalWebsite() {
  return (
    <div className="min-h-screen bg-[#f6efe5] text-[#201a14]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-24 left-10 h-72 w-72 rounded-full bg-[#e7b45a]/30 blur-3xl" />
        <div className="absolute right-0 top-80 h-96 w-96 rounded-full bg-[#ff6b35]/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-[#201a14]/5 blur-3xl" />
      </div>

      <main className="relative mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-10">
        <section className="py-4">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              eyebrow="KOL Growth Dashboard"
              title="核心数据概览"
              desc="展示 KOL 建联、合作上线、历史合作和邀请链接进站用户量。"
            />
            <div className="rounded-full border border-[#2c2118]/10 bg-[#fffaf2]/80 px-4 py-2 text-sm font-black text-[#7a6a57] shadow-sm">
              今日数据已更新
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {kpiCards.map((card) => (
              <KpiCard key={card.label} card={card} />
            ))}
          </div>
        </section>

        <section className="grid gap-7 py-6 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="rounded-[2.5rem] border border-[#2c2118]/10 bg-[#fffaf2]/80 p-6 shadow-xl shadow-[#bea071]/10 backdrop-blur md:p-7">
            <div className="mb-6 flex items-center justify-between gap-4">
              <SectionTitle eyebrow="Active KOLs" title="已上线 KOL 合作榜" desc="当前正在跑数据的 KOL 合作情况。" />
              <Users className="hidden h-6 w-6 text-[#9a7a45] md:block" />
            </div>

            <div className="space-y-4">
              {liveKols.map((kol, index) => (
                <motion.div whileHover={{ scale: 1.01 }} key={kol.name} className="rounded-[2rem] border border-[#2c2118]/10 bg-white/70 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#201a14] text-sm font-black text-[#f6efe5]">{index + 1}</div>
                      <div>
                        <div className="font-black">{kol.name}</div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <PlatformBadge name={kol.platform} />
                          <span className="rounded-full bg-[#e7b45a]/20 px-3 py-1 text-xs font-black text-[#7b5513]">{kol.region}</span>
                        </div>
                      </div>
                    </div>
                    <div className="rounded-full bg-[#201a14] px-3 py-1 text-xs font-black text-[#f6efe5]">{kol.score}</div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
                    <div className="rounded-2xl bg-[#f6efe5] p-3"><span className="text-[#7a6a57]">播放</span><b className="ml-2">{kol.views}</b></div>
                    <div className="rounded-2xl bg-[#f6efe5] p-3"><span className="text-[#7a6a57]">点赞</span><b className="ml-2">{kol.likes}</b></div>
                    <div className="rounded-2xl bg-[#f6efe5] p-3"><span className="text-[#7a6a57]">评论</span><b className="ml-2">{kol.comments}</b></div>
                    <div className="rounded-2xl bg-[#f6efe5] p-3"><span className="text-[#7a6a57]">用户</span><b className="ml-2">{kol.users}</b></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="rounded-[2.5rem] border border-[#2c2118]/10 bg-[#fffaf2]/80 p-6 shadow-xl shadow-[#bea071]/10 backdrop-blur md:p-7">
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
              <SectionTitle eyebrow="Performance Board" title="播放 / 点赞 / 评论 / 邀请链接用户趋势图" desc="用于观察上线 KOL 的内容热度与真实进站效果。" />
              <div className="flex items-center gap-2 rounded-full bg-[#201a14] px-4 py-2 text-sm font-black text-[#f6efe5]">
                <Eye className="h-4 w-4" /> Total Views 3.55M
              </div>
            </div>

            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <CartesianGrid stroke="rgba(32,26,20,0.08)" vertical={false} />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#7a6a57", fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#7a6a57", fontSize: 12 }} tickFormatter={formatNumber} />
                  <Tooltip contentStyle={{ border: "1px solid rgba(32,26,20,0.12)", borderRadius: 18 }} formatter={(value) => formatNumber(value)} />
                  <Area type="monotone" dataKey="views" stroke="#201a14" strokeWidth={3} fill="#201a14" fillOpacity={0.08} name="播放量" />
                  <Area type="monotone" dataKey="likes" stroke="#9a7a45" strokeWidth={2} fill="#e7b45a" fillOpacity={0.12} name="点赞" />
                  <Line type="monotone" dataKey="comments" stroke="#7a6a57" strokeWidth={2} dot={false} name="评论" />
                  <Line type="monotone" dataKey="users" stroke="#ff6b35" strokeWidth={2} dot={false} name="邀请链接用户" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-4">
              <div className="rounded-3xl bg-white/70 p-5"><Eye className="mb-4 h-5 w-5" /><div className="text-2xl font-black">3.55M</div><div className="text-xs text-[#7a6a57]">累计播放</div></div>
              <div className="rounded-3xl bg-white/70 p-5"><Sparkles className="mb-4 h-5 w-5" /><div className="text-2xl font-black">230K</div><div className="text-xs text-[#7a6a57]">累计点赞</div></div>
              <div className="rounded-3xl bg-white/70 p-5"><MessageCircle className="mb-4 h-5 w-5" /><div className="text-2xl font-black">26.8K</div><div className="text-xs text-[#7a6a57]">累计评论</div></div>
              <div className="rounded-3xl bg-white/70 p-5"><TrendingUp className="mb-4 h-5 w-5" /><div className="text-2xl font-black">18.4K</div><div className="text-xs text-[#7a6a57]">链接进站</div></div>
            </div>
          </div>
        </section>

        <section className="grid gap-7 py-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2.5rem] border border-[#2c2118]/10 bg-[#fffaf2]/80 p-6 shadow-xl shadow-[#bea071]/10 backdrop-blur md:p-7">
            <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
              <SectionTitle eyebrow="Outreach Pipeline" title="KOL 建联转化流程" desc="从资源筛选到上线发布，展示每一步的数量和进度。" />
            </div>

            <div className="grid gap-4 md:grid-cols-5">
              {pipeline.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div key={step.title} whileHover={{ y: -4 }} className="rounded-[2rem] border border-[#2c2118]/10 bg-white/70 p-5">
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#201a14] text-[#f6efe5]"><Icon className="h-5 w-5" /></div>
                    </div>
                    <div className="text-3xl font-black">{step.value}</div>
                    <div className="mt-2 text-sm font-black">{step.title}</div>
                    <p className="mt-3 text-xs leading-5 text-[#7a6a57]">{step.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[2.5rem] border border-[#2c2118]/10 bg-[#201a14] p-6 text-[#fff7ea] shadow-2xl shadow-[#201a14]/20 md:p-7">
            <div className="mb-7 flex items-center justify-between gap-4">
              <div>
                <div className="mb-2 text-sm font-black uppercase tracking-[0.22em] text-[#e7b45a]">Channel Split</div>
                <h2 className="text-3xl font-black tracking-tight md:text-4xl">渠道合作占比</h2>
              </div>
              <Target className="h-6 w-6 text-[#e7b45a]" />
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformData} layout="vertical">
                  <CartesianGrid stroke="rgba(255,247,234,0.08)" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,247,234,0.72)", fontSize: 12 }} width={90} />
                  <Tooltip contentStyle={{ background: "#201a14", border: "1px solid rgba(255,247,234,0.16)", borderRadius: 18, color: "#fff7ea" }} />
                  <Bar dataKey="value" fill="#e7b45a" radius={[0, 14, 14, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-5 rounded-[2rem] border border-[#fff7ea]/10 bg-[#fff7ea]/10 p-5">
              <div className="flex items-center gap-2 text-sm font-black text-[#e7b45a]"><ShieldCheck className="h-4 w-4" /> 渠道判断标准</div>
              <p className="mt-3 text-sm leading-7 text-[#fff7ea]/65">
                重点看内容垂直度、社群号召力、互动质量、过往转化案例和是否能持续配合活动节奏。
              </p>
            </div>
          </div>
        </section>

        <section className="py-6">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow="Case Studies" title="重点项目 / 复盘案例" desc="展示活动怎么起量、内容怎么扩散、数据怎么回收。" />
            <a href="./cases" className="inline-flex items-center gap-2 rounded-full bg-[#201a14] px-5 py-3 text-sm font-black text-[#f6efe5]">
              查看全部案例 <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {cases.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} whileHover={{ y: -5 }} className="rounded-[2.5rem] border border-[#2c2118]/10 bg-[#fffaf2]/80 p-6 shadow-xl shadow-[#bea071]/10 backdrop-blur">
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#201a14] text-[#f6efe5]"><Icon className="h-5 w-5" /></div>
                    <span className="rounded-full bg-[#e7b45a]/20 px-3 py-1 text-xs font-black text-[#7b5513]">{item.metric}</span>
                  </div>
                  <div className="text-xs font-black uppercase tracking-[0.18em] text-[#9a7a45]">{item.tag}</div>
                  <h3 className="mt-3 text-2xl font-black tracking-tight">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#7a6a57]">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="py-6 pb-12">
          <div className="rounded-[2.5rem] border border-[#2c2118]/10 bg-[#fffaf2]/80 p-6 shadow-xl shadow-[#bea071]/10 backdrop-blur md:p-7">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <SectionTitle eyebrow="Website Map" title="二级页面入口" desc="首页展示核心结果，细节通过二级页面展开。" />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {secondPages.map((page) => (
                <PageCard key={page.title} page={page} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default KolMarketingPersonalWebsite;

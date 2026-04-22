import Link from 'next/link';

const lectures = [
  {
    num: 1,
    title: '经典 NLP 任务',
    tags: ['文本表示', '分词', '序列标注', '生成与评估'],
    desc: '从词向量到序列标注再到生成任务，建立现代 NLP 任务的统一视角与评估方法。',
  },
  {
    num: 2,
    title: 'Transformer 的基本原理与应用',
    tags: ['Self-Attention', 'Positional Encoding', 'BERT/GPT/T5', '预训练范式'],
    desc: '由 RNN/CNN 的局限出发推导 Self-Attention，系统理解 Encoder/Decoder 架构与现代预训练范式。',
  },
  {
    num: 3,
    title: '提示词',
    tags: ['Zero/Few-shot', 'CoT', 'Tree of Thoughts', 'DSPy', 'TextGrad'],
    desc: '掌握提示工程的原则与前沿方法，用 DSPy/TextGrad 把 prompt 作为可优化对象。',
  },
  {
    num: 4,
    title: 'RAG：检索增强生成',
    tags: ['BM25/向量检索', '分块索引', '评估', 'PKU 手册 QA'],
    desc: '从检索到生成到评估，完整构建北大研究生手册问答系统。',
  },
  {
    num: 5,
    title: '数据工程',
    tags: ['低资源合成', 'SFT 数据准备', '数据来源', '质量过滤'],
    desc: '为大模型准备数据——从低资源语言合成到 SFT 格式规范，再到数据来源、质量过滤与合成扩增。',
  },
  {
    num: 6,
    title: '大模型微调',
    tags: ['SFT', 'LoRA/QLoRA', 'TRL/LLaMA-Factory', '扩展到 RLHF'],
    desc: '动手完成一次 LoRA 微调，理解何时微调、如何微调，以及与 RAG/提示词的取舍。',
  },
  {
    num: 7,
    title: 'Agent',
    tags: ['经典架构', 'LLM Agent', '规划与工具', '多 Agent 协作'],
    desc: '从经典 Agent 架构过渡到 LLM 驱动的自主系统，构建带工具与记忆的 Agent。',
  },
  {
    num: 8,
    title: 'LLM as Judge',
    tags: ['Judge 范式', '偏差与缓解', '评估基准', '应用案例'],
    desc: '把 LLM 作为评估器使用：方法、偏差、可靠性，以及如何为自家系统搭 Judge 基线。',
  },
  {
    num: 9,
    title: 'GEO：生成引擎优化',
    tags: ['GEO 基础', '优化策略', '效果评估', '案例分析'],
    desc: '面向生成式搜索的内容优化新学科——策略、度量和真实案例。',
  },
];

const outcomes = [
  {
    icon: '🧩',
    title: '打通 NLP 全景',
    desc: '从经典任务到 Transformer，再到提示词、RAG、Agent，建立完整技术栈',
  },
  {
    icon: '🔍',
    title: '会做真实 RAG',
    desc: '以北大研究生手册为数据源，独立构建可交付的问答系统',
  },
  {
    icon: '🛠️',
    title: '会做微调',
    desc: '准备 SFT 数据、LoRA 微调、评估并诊断失败案例',
  },
  {
    icon: '🤖',
    title: '会构建 Agent 与 Judge',
    desc: '用工具调用与 LLM-as-Judge 把小想法做成可运行的智能体与评估器',
  },
];

const stack = [
  'Hugging Face Transformers',
  'PyTorch',
  'LangChain / LlamaIndex',
  'FAISS / Qdrant',
  'TRL',
  'LLaMA-Factory',
  'DSPy',
  'vLLM',
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b bg-fd-background py-20 md:py-28">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <div className="mb-4 inline-block rounded-full border border-fd-primary/20 bg-fd-primary/5 px-4 py-1.5 text-sm font-medium text-fd-primary">
            北京大学软件与微电子学院 · 高志军 · 研究生课程
          </div>
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            人工智能实践
            <br />
            <span className="text-fd-primary">语言智能</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-fd-muted-foreground">
            从经典 NLP 到大模型实践——9 讲系统梳理语言智能的原理、方法与工程落地。
          </p>
          <div className="mb-10 flex flex-wrap items-center justify-center gap-3 text-sm text-fd-muted-foreground">
            <span className="rounded-md bg-fd-muted px-3 py-1">研究生选修</span>
            <span className="rounded-md bg-fd-muted px-3 py-1">9 讲 · 每讲配实验</span>
            <span className="rounded-md bg-fd-muted px-3 py-1">讲授 + 动手实践</span>
            <span className="rounded-md bg-fd-muted px-3 py-1">面向工程落地</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/docs"
              className="inline-flex items-center rounded-lg bg-fd-primary px-6 py-3 text-sm font-medium text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
            >
              开始学习
            </Link>
            <Link
              href="/docs/resources/environment"
              className="inline-flex items-center rounded-lg border border-fd-border px-6 py-3 text-sm font-medium transition-colors hover:bg-fd-accent"
            >
              环境配置
            </Link>
          </div>
        </div>
      </section>

      {/* Course Highlights */}
      <section className="border-b py-16 md:py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-4 text-center text-3xl font-bold">课程内容</h2>
          <p className="mb-12 text-center text-fd-muted-foreground">
            9 讲课程，从经典任务到 Transformer，再到提示词、RAG、Agent、GEO
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {lectures.map((l) => (
              <Link
                key={l.num}
                href={`/docs/lecture-${l.num}`}
                className="group rounded-xl border border-fd-border bg-fd-card p-6 transition-all hover:border-fd-primary/40 hover:shadow-md"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-fd-primary/10 text-lg font-bold text-fd-primary">
                    {l.num}
                  </span>
                  <h3 className="font-semibold group-hover:text-fd-primary">
                    {l.title}
                  </h3>
                </div>
                <p className="mb-4 text-sm text-fd-muted-foreground">{l.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {l.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-fd-muted px-2 py-0.5 text-xs text-fd-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Outcomes */}
      <section className="border-b bg-fd-muted/30 py-16 md:py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-4 text-center text-3xl font-bold">学习收获</h2>
          <p className="mb-12 text-center text-fd-muted-foreground">
            让"语言智能"从抽象概念变成可交付的工程能力
          </p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((o) => (
              <div key={o.title} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-fd-primary/10 text-3xl">
                  {o.icon}
                </div>
                <h3 className="mb-2 font-semibold">{o.title}</h3>
                <p className="text-sm text-fd-muted-foreground">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="border-b py-16 md:py-20">
        <div className="container mx-auto max-w-6xl px-4">
          <h2 className="mb-4 text-center text-3xl font-bold">技术栈</h2>
          <p className="mb-12 text-center text-fd-muted-foreground">
            课程实验统一使用主流开源生态，聚焦原理而非框架差异
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {stack.map((name) => (
              <div
                key={name}
                className="rounded-xl border border-fd-border bg-fd-card px-6 py-3 text-sm font-medium"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto max-w-6xl px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold">准备好开始了吗？</h2>
          <p className="mb-8 text-fd-muted-foreground">
            从第 1 讲「经典 NLP 任务」开始，建立你的语言智能基础
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/docs/lecture-1"
              className="inline-flex items-center rounded-lg bg-fd-primary px-6 py-3 text-sm font-medium text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
            >
              进入第 1 讲
            </Link>
            <Link
              href="/docs/grading"
              className="inline-flex items-center rounded-lg border border-fd-border px-6 py-3 text-sm font-medium transition-colors hover:bg-fd-accent"
            >
              评分标准
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

// 参考来源 / 原始出处链接。键为词条的中文名(term)。
// 仅收录高置信度的权威来源：arXiv 原论文、官方博客/发布页、权威长文。
// 部分通用概念无单一出处，故未列链接。
window.REFS = {
  // 基础概念
  "大语言模型": [{ t: "A Survey of LLMs (arXiv:2303.18223)", u: "https://arxiv.org/abs/2303.18223" }],
  "基础模型": [{ t: "On the Opportunities and Risks of Foundation Models (arXiv:2108.07258)", u: "https://arxiv.org/abs/2108.07258" }],
  "分词/子词切分": [{ t: "Neural MT of Rare Words with Subword Units / BPE (arXiv:1508.07909)", u: "https://arxiv.org/abs/1508.07909" }],
  "缩放定律": [{ t: "Scaling Laws for Neural LMs, Kaplan et al. (arXiv:2001.08361)", u: "https://arxiv.org/abs/2001.08361" }],
  "Chinchilla 最优": [{ t: "Training Compute-Optimal LLMs, Hoffmann et al. (arXiv:2203.15556)", u: "https://arxiv.org/abs/2203.15556" }],
  "涌现能力": [{ t: "Emergent Abilities of LLMs, Wei et al. (arXiv:2206.07682)", u: "https://arxiv.org/abs/2206.07682" }],
  "对齐税": [{ t: "InstructGPT, Ouyang et al. (arXiv:2203.02155)", u: "https://arxiv.org/abs/2203.02155" }],

  // 模型架构
  "Transformer": [{ t: "Attention Is All You Need (arXiv:1706.03762)", u: "https://arxiv.org/abs/1706.03762" }],
  "自注意力机制": [{ t: "Attention Is All You Need (arXiv:1706.03762)", u: "https://arxiv.org/abs/1706.03762" }],
  "旋转位置编码": [{ t: "RoFormer / RoPE, Su et al. (arXiv:2104.09864)", u: "https://arxiv.org/abs/2104.09864" }],
  "分组查询注意力": [{ t: "GQA, Ainslie et al. (arXiv:2305.13245)", u: "https://arxiv.org/abs/2305.13245" }],
  "多查询注意力": [{ t: "Fast Transformer Decoding / MQA, Shazeer (arXiv:1911.02150)", u: "https://arxiv.org/abs/1911.02150" }],
  "混合专家": [{ t: "Outrageously Large Neural Networks / MoE (arXiv:1701.06538)", u: "https://arxiv.org/abs/1701.06538" }],
  "多头潜在注意力": [{ t: "DeepSeek-V2 (arXiv:2405.04434)", u: "https://arxiv.org/abs/2405.04434" }],
  "Mamba": [{ t: "Mamba, Gu & Dao (arXiv:2312.00752)", u: "https://arxiv.org/abs/2312.00752" }],
  "深度混合": [{ t: "Mixture-of-Depths (arXiv:2404.02258)", u: "https://arxiv.org/abs/2404.02258" }],

  // 训练与对齐
  "监督微调": [{ t: "InstructGPT, Ouyang et al. (arXiv:2203.02155)", u: "https://arxiv.org/abs/2203.02155" }],
  "指令微调": [{ t: "Finetuned LMs Are Zero-Shot Learners / FLAN (arXiv:2109.01652)", u: "https://arxiv.org/abs/2109.01652" }],
  "人类反馈强化学习": [{ t: "InstructGPT, Ouyang et al. (arXiv:2203.02155)", u: "https://arxiv.org/abs/2203.02155" }],
  "奖励模型": [{ t: "InstructGPT, Ouyang et al. (arXiv:2203.02155)", u: "https://arxiv.org/abs/2203.02155" }],
  "近端策略优化": [{ t: "Proximal Policy Optimization, Schulman et al. (arXiv:1707.06347)", u: "https://arxiv.org/abs/1707.06347" }],
  "直接偏好优化": [{ t: "DPO, Rafailov et al. (arXiv:2305.18290)", u: "https://arxiv.org/abs/2305.18290" }],
  "宪法式 AI": [{ t: "Constitutional AI, Bai et al. (arXiv:2212.08073)", u: "https://arxiv.org/abs/2212.08073" }],
  "群体相对策略优化": [{ t: "DeepSeekMath / GRPO (arXiv:2402.03300)", u: "https://arxiv.org/abs/2402.03300" }],
  "可验证奖励强化学习": [{ t: "Tülu 3 (arXiv:2411.15124)", u: "https://arxiv.org/abs/2411.15124" }],
  "KTO 对齐": [{ t: "KTO (arXiv:2402.01306)", u: "https://arxiv.org/abs/2402.01306" }],
  "ORPO": [{ t: "ORPO (arXiv:2403.07691)", u: "https://arxiv.org/abs/2403.07691" }],

  // 微调技术
  "低秩适配": [{ t: "LoRA, Hu et al. (arXiv:2106.09685)", u: "https://arxiv.org/abs/2106.09685" }],
  "量化低秩适配": [{ t: "QLoRA, Dettmers et al. (arXiv:2305.14314)", u: "https://arxiv.org/abs/2305.14314" }],
  "适配器": [{ t: "Parameter-Efficient Transfer Learning, Houlsby et al. (arXiv:1902.00751)", u: "https://arxiv.org/abs/1902.00751" }],
  "前缀微调": [{ t: "Prefix-Tuning, Li & Liang (arXiv:2101.00190)", u: "https://arxiv.org/abs/2101.00190" }],

  // 提示与推理
  "上下文学习": [{ t: "GPT-3 / Language Models are Few-Shot Learners (arXiv:2005.14165)", u: "https://arxiv.org/abs/2005.14165" }],
  "零样本/少样本": [{ t: "GPT-3 (arXiv:2005.14165)", u: "https://arxiv.org/abs/2005.14165" }],
  "思维链": [{ t: "Chain-of-Thought Prompting, Wei et al. (arXiv:2201.11903)", u: "https://arxiv.org/abs/2201.11903" }],
  "自洽性": [{ t: "Self-Consistency, Wang et al. (arXiv:2203.11171)", u: "https://arxiv.org/abs/2203.11171" }],
  "思维树": [{ t: "Tree of Thoughts, Yao et al. (arXiv:2305.10601)", u: "https://arxiv.org/abs/2305.10601" }],
  "ReAct": [{ t: "ReAct, Yao et al. (arXiv:2210.03629)", u: "https://arxiv.org/abs/2210.03629" }],
  "反思": [{ t: "Reflexion (arXiv:2303.11366)", u: "https://arxiv.org/abs/2303.11366" }, { t: "Self-Refine (arXiv:2303.17651)", u: "https://arxiv.org/abs/2303.17651" }],
  "测试时计算": [{ t: "Scaling LLM Test-Time Compute, Snell et al. (arXiv:2408.03314)", u: "https://arxiv.org/abs/2408.03314" }],
  "长思维链": [{ t: "DeepSeek-R1 (arXiv:2501.12948)", u: "https://arxiv.org/abs/2501.12948" }],
  "上下文工程": [{ t: "Anthropic: Effective context engineering for AI agents", u: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" }],

  // 检索增强
  "检索增强生成": [{ t: "RAG, Lewis et al. (arXiv:2005.11401)", u: "https://arxiv.org/abs/2005.11401" }],
  "假设文档嵌入": [{ t: "HyDE, Gao et al. (arXiv:2212.10496)", u: "https://arxiv.org/abs/2212.10496" }],
  "图谱增强检索": [{ t: "From Local to Global / GraphRAG (arXiv:2404.16130)", u: "https://arxiv.org/abs/2404.16130" }],

  // 智能体
  "AutoGPT": [{ t: "AutoGPT (GitHub)", u: "https://github.com/Significant-Gravitas/AutoGPT" }],
  "模型上下文协议": [{ t: "Anthropic: Introducing MCP", u: "https://www.anthropic.com/news/model-context-protocol" }, { t: "MCP 官方规范", u: "https://modelcontextprotocol.io" }],
  "计算机使用": [{ t: "Anthropic: Claude 3.5 & Computer Use", u: "https://www.anthropic.com/news/3-5-models-and-computer-use" }],
  "护栏工程": [{ t: "Martin Fowler / Böckeler: Harness engineering", u: "https://martinfowler.com/articles/harness-engineering.html" }, { t: "Addy Osmani: Agent Harness Engineering", u: "https://addyosmani.com/blog/agent-harness-engineering/" }],

  // 多模态
  "视觉语言模型": [{ t: "LLaVA, Liu et al. (arXiv:2304.08485)", u: "https://arxiv.org/abs/2304.08485" }],
  "CLIP": [{ t: "Learning Transferable Visual Models / CLIP (arXiv:2103.00020)", u: "https://arxiv.org/abs/2103.00020" }],
  "扩散模型": [{ t: "Denoising Diffusion Probabilistic Models, Ho et al. (arXiv:2006.11239)", u: "https://arxiv.org/abs/2006.11239" }],
  "潜在扩散模型": [{ t: "High-Resolution Image Synthesis / LDM (arXiv:2112.10752)", u: "https://arxiv.org/abs/2112.10752" }],
  "文生视频": [{ t: "OpenAI: Sora", u: "https://openai.com/index/sora/" }],
  "全模态模型": [{ t: "OpenAI: Hello GPT-4o", u: "https://openai.com/index/hello-gpt-4o/" }],
  "视觉-语言-动作模型": [{ t: "RT-2, Google DeepMind (arXiv:2307.15818)", u: "https://arxiv.org/abs/2307.15818" }],

  // 推理优化与部署
  "GPTQ / AWQ": [{ t: "GPTQ (arXiv:2210.17323)", u: "https://arxiv.org/abs/2210.17323" }, { t: "AWQ (arXiv:2306.00978)", u: "https://arxiv.org/abs/2306.00978" }],
  "知识蒸馏": [{ t: "Distilling the Knowledge in a NN, Hinton et al. (arXiv:1503.02531)", u: "https://arxiv.org/abs/1503.02531" }],
  "FlashAttention": [{ t: "FlashAttention, Dao et al. (arXiv:2205.14135)", u: "https://arxiv.org/abs/2205.14135" }],
  "分页注意力/vLLM": [{ t: "PagedAttention / vLLM, Kwon et al. (arXiv:2309.06180)", u: "https://arxiv.org/abs/2309.06180" }],
  "投机解码": [{ t: "Fast Inference via Speculative Decoding, Leviathan et al. (arXiv:2211.17192)", u: "https://arxiv.org/abs/2211.17192" }],

  // 评估与安全
  "基准测试": [{ t: "MMLU, Hendrycks et al. (arXiv:2009.03300)", u: "https://arxiv.org/abs/2009.03300" }],
  "大模型充当裁判": [{ t: "Judging LLM-as-a-Judge / MT-Bench (arXiv:2306.05685)", u: "https://arxiv.org/abs/2306.05685" }],
  "竞技场/Elo 评分": [{ t: "Chatbot Arena (arXiv:2403.04132)", u: "https://arxiv.org/abs/2403.04132" }, { t: "LMArena", u: "https://lmarena.ai" }],
  "谄媚": [{ t: "Towards Understanding Sycophancy, Anthropic (arXiv:2310.13548)", u: "https://arxiv.org/abs/2310.13548" }],
  "对齐伪装": [{ t: "Alignment Faking in LLMs, Anthropic (arXiv:2412.14093)", u: "https://arxiv.org/abs/2412.14093" }],
  "机制可解释性": [{ t: "Anthropic: Transformer Circuits", u: "https://transformer-circuits.pub" }],
  "水印": [{ t: "A Watermark for LLMs, Kirchenbauer et al. (arXiv:2301.10226)", u: "https://arxiv.org/abs/2301.10226" }],

  // 前沿趋势
  "推理模型": [{ t: "OpenAI: Learning to Reason with LLMs (o1)", u: "https://openai.com/index/learning-to-reason-with-llms/" }, { t: "DeepSeek-R1 (arXiv:2501.12948)", u: "https://arxiv.org/abs/2501.12948" }],
  "推理时扩展": [{ t: "Scaling LLM Test-Time Compute, Snell et al. (arXiv:2408.03314)", u: "https://arxiv.org/abs/2408.03314" }],
  "深度研究": [{ t: "OpenAI: Introducing Deep Research", u: "https://openai.com/index/introducing-deep-research/" }],
  "小语言模型": [{ t: "Phi-3 Technical Report (arXiv:2404.14219)", u: "https://arxiv.org/abs/2404.14219" }],
  "氛围编程": [{ t: "Andrej Karpathy 原帖 (X, 2025-02-02)", u: "https://x.com/karpathy/status/1886192184808149383" }],
  "数据墙": [{ t: "Will we run out of data? Villalobos et al. (arXiv:2211.04325)", u: "https://arxiv.org/abs/2211.04325" }],
  "智能体互联网": [{ t: "Google: Agent2Agent (A2A) Protocol", u: "https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/" }],
  "超级对齐": [{ t: "OpenAI: Introducing Superalignment", u: "https://openai.com/index/introducing-superalignment/" }],

  // 代表性模型
  "ChatGPT": [{ t: "OpenAI: Introducing ChatGPT", u: "https://openai.com/index/chatgpt/" }],
  "GPT-4": [{ t: "GPT-4 Technical Report (arXiv:2303.08774)", u: "https://arxiv.org/abs/2303.08774" }],
  "o 系列推理模型": [{ t: "OpenAI: Learning to Reason with LLMs", u: "https://openai.com/index/learning-to-reason-with-llms/" }],
  "LLaMA 系列": [{ t: "LLaMA (arXiv:2302.13971)", u: "https://arxiv.org/abs/2302.13971" }, { t: "Llama 2 (arXiv:2307.09288)", u: "https://arxiv.org/abs/2307.09288" }],
  "Claude 系列": [{ t: "Anthropic: The Claude 3 Model Family", u: "https://www.anthropic.com/news/claude-3-family" }],
  "Gemini 系列": [{ t: "Gemini: A Family of Highly Capable Multimodal Models (arXiv:2312.11805)", u: "https://arxiv.org/abs/2312.11805" }],
  "Mistral / Mixtral": [{ t: "Mixtral of Experts (arXiv:2401.04088)", u: "https://arxiv.org/abs/2401.04088" }],
  "通义千问 Qwen": [{ t: "Qwen Technical Report (arXiv:2309.16609)", u: "https://arxiv.org/abs/2309.16609" }],
  "DeepSeek 系列": [{ t: "DeepSeek-V3 (arXiv:2412.19437)", u: "https://arxiv.org/abs/2412.19437" }, { t: "DeepSeek-R1 (arXiv:2501.12948)", u: "https://arxiv.org/abs/2501.12948" }],
  "Grok 系列": [{ t: "xAI", u: "https://x.ai" }],
  "Phi 系列": [{ t: "Phi-3 Technical Report (arXiv:2404.14219)", u: "https://arxiv.org/abs/2404.14219" }],
  "Stable Diffusion": [{ t: "High-Resolution Image Synthesis with Latent Diffusion (arXiv:2112.10752)", u: "https://arxiv.org/abs/2112.10752" }],
  "Sora": [{ t: "OpenAI: Sora", u: "https://openai.com/index/sora/" }],

  // 新增补充
  "模型崩溃": [{ t: "The Curse of Recursion, Shumailov et al. (arXiv:2305.17493)", u: "https://arxiv.org/abs/2305.17493" }],
  "滑动窗口注意力": [{ t: "Mistral 7B (arXiv:2310.06825)", u: "https://arxiv.org/abs/2310.06825" }],
  "过程奖励模型": [{ t: "Let's Verify Step by Step, OpenAI (arXiv:2305.20050)", u: "https://arxiv.org/abs/2305.20050" }],
  "自学习/自我改进": [{ t: "STaR: Self-Taught Reasoner (arXiv:2203.14465)", u: "https://arxiv.org/abs/2203.14465" }],
  "权重分解低秩适配": [{ t: "DoRA (arXiv:2402.09353)", u: "https://arxiv.org/abs/2402.09353" }],
  "程序辅助语言模型": [{ t: "PAL: Program-Aided Language Models (arXiv:2211.10435)", u: "https://arxiv.org/abs/2211.10435" }],
  "声明式提示优化": [{ t: "DSPy (arXiv:2310.03714)", u: "https://arxiv.org/abs/2310.03714" }],
  "提示缓存": [{ t: "Anthropic: Prompt caching", u: "https://www.anthropic.com/news/prompt-caching" }],
  "上下文检索": [{ t: "Anthropic: Introducing Contextual Retrieval", u: "https://www.anthropic.com/news/contextual-retrieval" }],
  "智能体开发套件": [{ t: "Anthropic: Building agents with the Claude Agent SDK", u: "https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk" }],
  "语音识别": [{ t: "Robust Speech Recognition / Whisper (arXiv:2212.04356)", u: "https://arxiv.org/abs/2212.04356" }],
  "扩散变换器": [{ t: "Scalable Diffusion Models with Transformers / DiT (arXiv:2212.09748)", u: "https://arxiv.org/abs/2212.09748" }],
  "流匹配": [{ t: "Flow Matching for Generative Modeling (arXiv:2210.02747)", u: "https://arxiv.org/abs/2210.02747" }],
  "ControlNet": [{ t: "Adding Conditional Control to Diffusion Models / ControlNet (arXiv:2302.05543)", u: "https://arxiv.org/abs/2302.05543" }],
  "环形注意力": [{ t: "Ring Attention with Blockwise Transformers (arXiv:2310.01889)", u: "https://arxiv.org/abs/2310.01889" }],
  "SWE-bench": [{ t: "SWE-bench (arXiv:2310.06770)", u: "https://arxiv.org/abs/2310.06770" }],
  "睡眠者智能体": [{ t: "Sleeper Agents, Anthropic (arXiv:2401.05566)", u: "https://arxiv.org/abs/2401.05566" }],
  "负责任扩展政策": [{ t: "Anthropic: Responsible Scaling Policy", u: "https://www.anthropic.com/news/anthropics-responsible-scaling-policy" }],
  "ARC-AGI": [{ t: "On the Measure of Intelligence / ARC (arXiv:1911.01547)", u: "https://arxiv.org/abs/1911.01547" }, { t: "ARC Prize", u: "https://arcprize.org" }],
  "测试时训练": [{ t: "The Surprising Effectiveness of Test-Time Training (arXiv:2411.07279)", u: "https://arxiv.org/abs/2411.07279" }],
  "复合 AI 系统": [{ t: "BAIR: The Shift from Models to Compound AI Systems", u: "https://bair.berkeley.edu/blog/2024/02/18/compound-ai-systems/" }],
  "GPT-5 系列": [{ t: "OpenAI: Introducing GPT-5", u: "https://openai.com/index/introducing-gpt-5/" }],
  "GPT-OSS": [{ t: "OpenAI: gpt-oss", u: "https://openai.com/index/introducing-gpt-oss/" }],
  "Llama 4 系列": [{ t: "Meta: The Llama 4 herd", u: "https://ai.meta.com/blog/llama-4-multimodal-intelligence/" }],
  "Whisper": [{ t: "Robust Speech Recognition / Whisper (arXiv:2212.04356)", u: "https://arxiv.org/abs/2212.04356" }],

  // 第二批补充：通用概念与更多词条
  "生成式人工智能": [{ t: "Wikipedia: Generative artificial intelligence", u: "https://en.wikipedia.org/wiki/Generative_artificial_intelligence" }],
  "预训练": [{ t: "BERT, Devlin et al. (arXiv:1810.04805)", u: "https://arxiv.org/abs/1810.04805" }],
  "自回归生成": [{ t: "GPT-3 / Language Models are Few-Shot Learners (arXiv:2005.14165)", u: "https://arxiv.org/abs/2005.14165" }],
  "词元": [{ t: "Hugging Face: Summary of the tokenizers", u: "https://huggingface.co/docs/transformers/tokenizer_summary" }],
  "嵌入向量": [{ t: "word2vec, Mikolov et al. (arXiv:1301.3781)", u: "https://arxiv.org/abs/1301.3781" }],
  "上下文窗口": [{ t: "Lost in the Middle (arXiv:2307.03172)", u: "https://arxiv.org/abs/2307.03172" }],
  "困惑度": [{ t: "Wikipedia: Perplexity", u: "https://en.wikipedia.org/wiki/Perplexity" }],
  "温度与核采样": [{ t: "The Curious Case of Neural Text Degeneration / Nucleus Sampling (arXiv:1904.09751)", u: "https://arxiv.org/abs/1904.09751" }],

  "状态空间模型": [{ t: "Efficiently Modeling Long Sequences with S4 (arXiv:2111.00396)", u: "https://arxiv.org/abs/2111.00396" }],
  "线性注意力": [{ t: "Transformers are RNNs (arXiv:2006.16236)", u: "https://arxiv.org/abs/2006.16236" }],
  "仅解码器架构": [{ t: "GPT-3 (arXiv:2005.14165)", u: "https://arxiv.org/abs/2005.14165" }],
  "扩散语言模型": [{ t: "Large Language Diffusion Models / LLaDA (arXiv:2502.09992)", u: "https://arxiv.org/abs/2502.09992" }],

  "AI 反馈强化学习": [{ t: "RLAIF, Lee et al. (arXiv:2309.00267)", u: "https://arxiv.org/abs/2309.00267" }],
  "合成数据": [{ t: "Best Practices and Lessons on Synthetic Data (arXiv:2404.07503)", u: "https://arxiv.org/abs/2404.07503" }],
  "拒绝采样": [{ t: "Llama 2 (arXiv:2307.09288)", u: "https://arxiv.org/abs/2307.09288" }],
  "偏好对齐": [{ t: "InstructGPT, Ouyang et al. (arXiv:2203.02155)", u: "https://arxiv.org/abs/2203.02155" }],
  "奖励黑客": [{ t: "Concrete Problems in AI Safety (arXiv:1606.06565)", u: "https://arxiv.org/abs/1606.06565" }],
  "持续预训练": [{ t: "Simple and Scalable Strategies to Continually Pre-train LLMs (arXiv:2403.08763)", u: "https://arxiv.org/abs/2403.08763" }],
  "灾难性遗忘": [{ t: "Overcoming Catastrophic Forgetting / EWC (arXiv:1612.00796)", u: "https://arxiv.org/abs/1612.00796" }],

  "参数高效微调": [{ t: "Hugging Face PEFT", u: "https://github.com/huggingface/peft" }],
  "模型合并": [{ t: "Editing Models with Task Arithmetic (arXiv:2212.04089)", u: "https://arxiv.org/abs/2212.04089" }],

  "提示工程": [{ t: "Prompt Engineering Guide", u: "https://www.promptingguide.ai/" }],
  "结构化输出": [{ t: "OpenAI: Introducing Structured Outputs in the API", u: "https://openai.com/index/introducing-structured-outputs-in-the-api/" }],
  "受限解码": [{ t: "Efficient Guided Generation for LLMs / Outlines (arXiv:2307.09702)", u: "https://arxiv.org/abs/2307.09702" }],

  "向量数据库": [{ t: "Billion-scale similarity search / FAISS (arXiv:1702.08734)", u: "https://arxiv.org/abs/1702.08734" }],
  "语义检索": [{ t: "Dense Passage Retrieval (arXiv:2004.04906)", u: "https://arxiv.org/abs/2004.04906" }],
  "重排序": [{ t: "Passage Re-ranking with BERT (arXiv:1901.04085)", u: "https://arxiv.org/abs/1901.04085" }],
  "智能体式检索": [{ t: "Self-RAG (arXiv:2310.11511)", u: "https://arxiv.org/abs/2310.11511" }],
  "长上下文与RAG之争": [{ t: "Retrieval meets Long Context LLMs (arXiv:2310.03025)", u: "https://arxiv.org/abs/2310.03025" }],
  "大海捞针": [{ t: "Needle In A Haystack, Greg Kamradt (GitHub)", u: "https://github.com/gkamradt/LLMTest_NeedleInAHaystack" }],

  "AI 智能体": [{ t: "Anthropic: Building effective agents", u: "https://www.anthropic.com/engineering/building-effective-agents" }, { t: "Lilian Weng: LLM Powered Autonomous Agents", u: "https://lilianweng.github.io/posts/2023-06-23-agent/" }],
  "函数调用/工具使用": [{ t: "Toolformer (arXiv:2302.04761)", u: "https://arxiv.org/abs/2302.04761" }],
  "智能体工作流": [{ t: "Anthropic: Building effective agents", u: "https://www.anthropic.com/engineering/building-effective-agents" }],
  "多智能体系统": [{ t: "AutoGen (arXiv:2308.08155)", u: "https://arxiv.org/abs/2308.08155" }],
  "智能体编码": [{ t: "SWE-agent (arXiv:2405.15793)", u: "https://arxiv.org/abs/2405.15793" }],
  "编排": [{ t: "LangGraph", u: "https://langchain-ai.github.io/langgraph/" }],
  "智能体记忆": [{ t: "MemGPT (arXiv:2310.08560)", u: "https://arxiv.org/abs/2310.08560" }],
  "智能体循环": [{ t: "Anthropic: Building effective agents", u: "https://www.anthropic.com/engineering/building-effective-agents" }],
  "子智能体": [{ t: "Anthropic: Building a multi-agent research system", u: "https://www.anthropic.com/engineering/built-multi-agent-research-system" }],
  "规则文件": [{ t: "AGENTS.md", u: "https://agents.md" }],
  "智能体技能": [{ t: "Anthropic: Introducing Agent Skills", u: "https://www.anthropic.com/news/skills" }],

  "多模态大模型": [{ t: "A Survey on Multimodal LLMs (arXiv:2306.13549)", u: "https://arxiv.org/abs/2306.13549" }],
  "文生图": [{ t: "Hierarchical Text-Conditional Image Generation / DALL·E 2 (arXiv:2204.06125)", u: "https://arxiv.org/abs/2204.06125" }],
  "任意到任意": [{ t: "NExT-GPT: Any-to-Any Multimodal LLM (arXiv:2309.05519)", u: "https://arxiv.org/abs/2309.05519" }],
  "实时语音交互": [{ t: "OpenAI: Hello GPT-4o", u: "https://openai.com/index/hello-gpt-4o/" }],
  "原生图像生成": [{ t: "OpenAI: Introducing 4o Image Generation", u: "https://openai.com/index/introducing-4o-image-generation/" }],

  "量化": [{ t: "LLM.int8() (arXiv:2208.07339)", u: "https://arxiv.org/abs/2208.07339" }],
  "剪枝": [{ t: "SparseGPT (arXiv:2301.00774)", u: "https://arxiv.org/abs/2301.00774" }],
  "端侧/边缘 AI": [{ t: "llama.cpp (GitHub)", u: "https://github.com/ggerganov/llama.cpp" }],
  "混合精度训练": [{ t: "Mixed Precision Training (arXiv:1710.03740)", u: "https://arxiv.org/abs/1710.03740" }],
  "显存分片并行": [{ t: "ZeRO (arXiv:1910.02054)", u: "https://arxiv.org/abs/1910.02054" }],
  "并行策略": [{ t: "Megatron-LM (arXiv:1909.08053)", u: "https://arxiv.org/abs/1909.08053" }],
  "分离式推理": [{ t: "DistServe (arXiv:2401.09670)", u: "https://arxiv.org/abs/2401.09670" }],
  "模型路由": [{ t: "RouteLLM (arXiv:2406.18665)", u: "https://arxiv.org/abs/2406.18665" }],

  "幻觉": [{ t: "Survey of Hallucination in LLMs (arXiv:2311.05232)", u: "https://arxiv.org/abs/2311.05232" }],
  "越狱": [{ t: "Universal and Transferable Adversarial Attacks / GCG (arXiv:2307.15043)", u: "https://arxiv.org/abs/2307.15043" }],
  "提示注入": [{ t: "Simon Willison: Prompt injection attacks", u: "https://simonwillison.net/2022/Sep/12/prompt-injection/" }],
  "红队测试": [{ t: "Red Teaming Language Models (arXiv:2202.03286)", u: "https://arxiv.org/abs/2202.03286" }],
  "护栏": [{ t: "NeMo Guardrails (arXiv:2310.10501)", u: "https://arxiv.org/abs/2310.10501" }],

  "世界模型": [{ t: "World Models, Ha & Schmidhuber (arXiv:1803.10122)", u: "https://arxiv.org/abs/1803.10122" }],
  "具身智能": [{ t: "PaLM-E (arXiv:2303.03378)", u: "https://arxiv.org/abs/2303.03378" }],
  "通用人工智能": [{ t: "Sparks of AGI: Early experiments with GPT-4 (arXiv:2303.12712)", u: "https://arxiv.org/abs/2303.12712" }],

  "连续批处理": [{ t: "Orca: A Distributed Serving System (OSDI'22)", u: "https://www.usenix.org/conference/osdi22/presentation/yu" }],
  "Kimi 系列": [{ t: "Moonshot AI: Kimi K2 (GitHub)", u: "https://github.com/MoonshotAI/Kimi-K2" }],
  "GLM 系列": [{ t: "ChatGLM Technical Report (arXiv:2406.12793)", u: "https://arxiv.org/abs/2406.12793" }]
};

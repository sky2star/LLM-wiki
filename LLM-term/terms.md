# LLM Wiki · 大模型时代名词全解（2022–2026）

> 覆盖大语言模型浪潮以来（2022–2026）出现或流行的核心 AI 名词。

> 共 **189** 个名词，分为 **12** 个类别，其中 **178** 个附有参考来源。

## 阅读说明

- **年份**：每个词条括号中的年份表示该名词「进入学界或大众主流视野」的大致时间，而**非**严格的论文首发年份（例如 Transformer 在 2017 年提出，但在 2022 年后随大模型普及才广为人知）。
- **📖 参考来源**：词条末尾 📖 后的链接指向该名词的原始出处或权威参考——优先为原论文（arXiv）、其次为官方博客/发布页，通用概念则给出权威综述、官方文档或百科。**点击即可跳转查证**。
- **无链接的词条**：少数属于没有单一权威出处的基础概念或工程性术语（如「参数量」「系统提示」「知识截止」等），为避免牵强附会，我们**不强行附加来源**，留待读者自行按需查阅。

---

## 目录

1. [🧱 基础概念](#1-基础概念)（18）
2. [🏗️ 模型架构](#2-模型架构)（14）
3. [🏋️ 训练与对齐](#3-训练与对齐)（20）
4. [🔧 微调技术](#4-微调技术)（7）
5. [💭 提示与推理](#5-提示与推理)（18）
6. [🔍 检索增强(RAG)](#6-检索增强(RAG))（12）
7. [🤖 智能体(Agent)](#7-智能体(Agent))（18）
8. [🖼️ 多模态](#8-多模态)（16）
9. [⚡ 推理优化与部署](#9-推理优化与部署)（16）
10. [🛡️ 评估与安全](#10-评估与安全)（17）
11. [🚀 前沿趋势](#11-前沿趋势)（14）
12. [🌟 代表性模型](#12-代表性模型)（19）

---

## 1. 🧱 基础概念

1. **大语言模型**（LLM (Large Language Model)，2022）：以海量文本训练、参数规模达数十亿至数千亿的神经网络语言模型，能够理解与生成自然语言，是本轮生成式 AI 浪潮的核心载体。 📖 [A Survey of LLMs (arXiv:2303.18223)](https://arxiv.org/abs/2303.18223)
2. **基础模型**（Foundation Model，2022）：在大规模广域数据上预训练、可通过微调或提示适配到众多下游任务的通用大模型，斯坦福 2021 年提出该术语并在此后普及。 📖 [On the Opportunities and Risks of Foundation Models (arXiv:2108.07258)](https://arxiv.org/abs/2108.07258)
3. **生成式人工智能**（Generative AI / GenAI，2022）：能够生成文本、图像、音频、视频、代码等新内容的 AI 技术总称，随 ChatGPT 走红成为产业热词。 📖 [Wikipedia: Generative artificial intelligence](https://en.wikipedia.org/wiki/Generative_artificial_intelligence)
4. **预训练**（Pretraining，2022）：在无标注的大规模语料上通过自监督目标（如下一词预测）训练模型，学习通用语言与世界知识，是大模型能力的根基。 📖 [BERT, Devlin et al. (arXiv:1810.04805)](https://arxiv.org/abs/1810.04805)
5. **自回归生成**（Autoregressive Generation，2022）：模型逐个 token 地根据已生成内容预测下一个 token 的生成方式，GPT 系列的核心机制。 📖 [GPT-3 / Language Models are Few-Shot Learners (arXiv:2005.14165)](https://arxiv.org/abs/2005.14165)
6. **词元**（Token，2022）：模型处理文本的基本单位，可以是词、子词或字符，文本先被切分为 token 再输入模型。 📖 [Hugging Face: Summary of the tokenizers](https://huggingface.co/docs/transformers/tokenizer_summary)
7. **分词/子词切分**（Tokenization / BPE，2022）：将文本切分为 token 的过程，字节对编码(BPE)等算法通过合并高频字符对来构建词表，兼顾覆盖率与效率。 📖 [Neural MT of Rare Words with Subword Units / BPE (arXiv:1508.07909)](https://arxiv.org/abs/1508.07909)
8. **嵌入向量**（Embedding，2022）：将 token、句子或文档映射到高维连续向量空间的表示，语义相近的内容在空间中距离更近。 📖 [word2vec, Mikolov et al. (arXiv:1301.3781)](https://arxiv.org/abs/1301.3781)
9. **上下文窗口**（Context Window，2022）：模型单次可处理的最大 token 数量，决定了它能一次"读进"多少内容，2023 年后从数千迅速扩展到百万级。 📖 [Lost in the Middle (arXiv:2307.03172)](https://arxiv.org/abs/2307.03172)
10. **参数量**（Parameters，2022）：模型中可学习权重的数量，通常以 B(十亿)为单位衡量模型规模，如 7B、70B、405B。
11. **缩放定律**（Scaling Laws，2022）：描述模型性能随参数量、数据量与算力增长而可预测提升的经验规律，是"大力出奇迹"的理论依据。 📖 [Scaling Laws for Neural LMs, Kaplan et al. (arXiv:2001.08361)](https://arxiv.org/abs/2001.08361)
12. **Chinchilla 最优**（Chinchilla-optimal，2022）：DeepMind 提出的计算最优训练配比，指出在固定算力下模型参数与训练数据量应按约 1:20 的比例协同放大。 📖 [Training Compute-Optimal LLMs, Hoffmann et al. (arXiv:2203.15556)](https://arxiv.org/abs/2203.15556)
13. **涌现能力**（Emergent Abilities，2022）：指某些能力在模型规模超过临界点后突然出现、小模型不具备的现象，如多步推理，其存在性后来亦有争议。 📖 [Emergent Abilities of LLMs, Wei et al. (arXiv:2206.07682)](https://arxiv.org/abs/2206.07682)
14. **对齐税**（Alignment Tax，2022）：为使模型更安全、更符合人类偏好而进行对齐时，可能带来的原始能力或性能损失。 📖 [InstructGPT, Ouyang et al. (arXiv:2203.02155)](https://arxiv.org/abs/2203.02155)
15. **困惑度**（Perplexity，2022）：衡量语言模型预测下一个词不确定性的指标，数值越低表示模型对文本的建模越好，是预训练时代的核心评价指标。 📖 [Wikipedia: Perplexity](https://en.wikipedia.org/wiki/Perplexity)
16. **温度与核采样**（Temperature / Top-p Sampling，2022）：控制生成随机性的解码超参数：温度调节概率分布的平滑度，Top-p(核采样)只从累积概率最高的候选集中采样。 📖 [The Curious Case of Neural Text Degeneration / Nucleus Sampling (arXiv:1904.09751)](https://arxiv.org/abs/1904.09751)
17. **知识截止**（Knowledge Cutoff，2023）：模型训练数据的时间上限，此后发生的事实模型无法从参数中知晓，需靠检索或工具补足。
18. **模型崩溃**（Model Collapse，2024）：当模型反复在自己或他人生成的数据上训练时，分布尾部逐渐丢失、多样性与质量退化的现象，是滥用合成数据的风险。 📖 [The Curse of Recursion, Shumailov et al. (arXiv:2305.17493)](https://arxiv.org/abs/2305.17493)

## 2. 🏗️ 模型架构

1. **Transformer**（Transformer，2022）：2017 年提出、基于自注意力机制的神经网络架构，摒弃循环结构、可高度并行，是几乎所有现代大模型的骨架。 📖 [Attention Is All You Need (arXiv:1706.03762)](https://arxiv.org/abs/1706.03762)
2. **自注意力机制**（Self-Attention，2022）：让序列中每个位置都能对其他所有位置加权聚合信息的机制，使模型捕捉长距离依赖，是 Transformer 的核心。 📖 [Attention Is All You Need (arXiv:1706.03762)](https://arxiv.org/abs/1706.03762)
3. **旋转位置编码**（RoPE (Rotary Position Embedding)，2023）：通过对 Q/K 向量施加旋转来注入相对位置信息的编码方式，具备良好的长度外推性，被 LLaMA 等主流模型采用。 📖 [RoFormer / RoPE, Su et al. (arXiv:2104.09864)](https://arxiv.org/abs/2104.09864)
4. **分组查询注意力**（GQA (Grouped-Query Attention)，2023）：让多个查询头共享一组键值头的注意力变体，在多头(MHA)与多查询(MQA)之间取得质量与推理速度的折中。 📖 [GQA, Ainslie et al. (arXiv:2305.13245)](https://arxiv.org/abs/2305.13245)
5. **多查询注意力**（MQA (Multi-Query Attention)，2023）：所有查询头共享单一键值头，大幅缩小 KV Cache、加速推理，代价是可能略微损失质量。 📖 [Fast Transformer Decoding / MQA, Shazeer (arXiv:1911.02150)](https://arxiv.org/abs/1911.02150)
6. **混合专家**（MoE (Mixture of Experts)，2023）：由多个"专家"子网络与路由器构成，每个 token 仅激活少数专家，从而在总参数量巨大的同时保持较低推理成本。 📖 [Outrageously Large Neural Networks / MoE (arXiv:1701.06538)](https://arxiv.org/abs/1701.06538)
7. **多头潜在注意力**（MLA (Multi-head Latent Attention)，2024）：DeepSeek 提出的注意力机制，将 KV 压缩为低维潜在向量以显著降低 KV Cache 显存，是 DeepSeek-V2/V3 高效推理的关键。 📖 [DeepSeek-V2 (arXiv:2405.04434)](https://arxiv.org/abs/2405.04434)
8. **状态空间模型**（SSM (State Space Model)，2023）：以连续状态空间方程建模序列的架构，计算随序列长度线性增长，是挑战 Transformer 二次复杂度的重要方向。 📖 [Efficiently Modeling Long Sequences with S4 (arXiv:2111.00396)](https://arxiv.org/abs/2111.00396)
9. **Mamba**（Mamba，2023）：基于选择性状态空间的序列模型，具备输入相关的动态参数与硬件高效实现，在长序列上兼顾性能与线性复杂度。 📖 [Mamba, Gu & Dao (arXiv:2312.00752)](https://arxiv.org/abs/2312.00752)
10. **深度混合**（MoD (Mixture-of-Depths)，2024）：让不同 token 动态选择是否经过某些 Transformer 层，从而按需分配计算、在总算力不变下提速。 📖 [Mixture-of-Depths (arXiv:2404.02258)](https://arxiv.org/abs/2404.02258)
11. **线性注意力**（Linear Attention，2023）：通过核函数近似或重排计算，将注意力复杂度从序列长度的二次降为线性，用于超长上下文场景。 📖 [Transformers are RNNs (arXiv:2006.16236)](https://arxiv.org/abs/2006.16236)
12. **仅解码器架构**（Decoder-only，2022）：只保留 Transformer 解码器、以自回归方式生成的架构，是 GPT 系列及绝大多数现代 LLM 的选择。 📖 [GPT-3 (arXiv:2005.14165)](https://arxiv.org/abs/2005.14165)
13. **滑动窗口注意力**（Sliding Window Attention，2023）：每个 token 只关注固定大小的邻近窗口，将长序列的注意力开销降为线性，Mistral 等模型采用。 📖 [Mistral 7B (arXiv:2310.06825)](https://arxiv.org/abs/2310.06825)
14. **扩散语言模型**（Diffusion LLM (dLLM)，2025）：用扩散/并行去噪而非逐词自回归来生成文本的语言模型，可并行解码、理论吞吐更高，如 LLaDA、Mercury。 📖 [Large Language Diffusion Models / LLaDA (arXiv:2502.09992)](https://arxiv.org/abs/2502.09992)

## 3. 🏋️ 训练与对齐

1. **监督微调**（SFT (Supervised Fine-Tuning)，2022）：用人工标注的"指令-回答"样本对预训练模型进行有监督训练，使其学会遵循指令、以期望格式作答。 📖 [InstructGPT, Ouyang et al. (arXiv:2203.02155)](https://arxiv.org/abs/2203.02155)
2. **指令微调**（Instruction Tuning，2022）：用大量多样化任务的指令数据微调模型，显著提升其对未见任务的零样本泛化与遵循能力。 📖 [Finetuned LMs Are Zero-Shot Learners / FLAN (arXiv:2109.01652)](https://arxiv.org/abs/2109.01652)
3. **人类反馈强化学习**（RLHF，2022）：先用人类偏好数据训练奖励模型，再用强化学习优化语言模型以最大化奖励，是 ChatGPT 对齐的关键技术。 📖 [InstructGPT, Ouyang et al. (arXiv:2203.02155)](https://arxiv.org/abs/2203.02155)
4. **奖励模型**（Reward Model，2022）：从人类偏好比较数据中学习、为模型回答打分的模型，用于在强化学习阶段提供优化信号。 📖 [InstructGPT, Ouyang et al. (arXiv:2203.02155)](https://arxiv.org/abs/2203.02155)
5. **近端策略优化**（PPO (Proximal Policy Optimization)，2022）：一种稳定的策略梯度强化学习算法，通过限制策略更新幅度避免训练崩溃，是经典 RLHF 流程的默认优化器。 📖 [Proximal Policy Optimization, Schulman et al. (arXiv:1707.06347)](https://arxiv.org/abs/1707.06347)
6. **直接偏好优化**（DPO (Direct Preference Optimization)，2023）：跳过显式奖励模型与强化学习，直接用偏好数据以简单分类式损失优化策略，训练更稳定、实现更简单。 📖 [DPO, Rafailov et al. (arXiv:2305.18290)](https://arxiv.org/abs/2305.18290)
7. **AI 反馈强化学习**（RLAIF，2023）：用 AI 模型（而非人类）生成偏好标注来替代或补充人工反馈，降低对齐的标注成本。 📖 [RLAIF, Lee et al. (arXiv:2309.00267)](https://arxiv.org/abs/2309.00267)
8. **宪法式 AI**（Constitutional AI，2023）：Anthropic 提出的对齐方法，用一组书面"原则(宪法)"引导模型自我批评与修正，减少对人工有害性标注的依赖。 📖 [Constitutional AI, Bai et al. (arXiv:2212.08073)](https://arxiv.org/abs/2212.08073)
9. **群体相对策略优化**（GRPO，2024）：DeepSeek 提出的强化学习算法，用同一问题下一组采样答案的相对得分估计优势、免去价值网络，广泛用于推理模型训练。 📖 [DeepSeekMath / GRPO (arXiv:2402.03300)](https://arxiv.org/abs/2402.03300)
10. **可验证奖励强化学习**（RLVR，2024）：针对数学、代码等有客观标准答案的任务，用自动可验证的正确性作为奖励信号进行强化学习，是推理模型能力跃升的关键范式。 📖 [Tülu 3 (arXiv:2411.15124)](https://arxiv.org/abs/2411.15124)
11. **KTO 对齐**（KTO (Kahneman-Tversky Optimization)，2024）：受前景理论启发的对齐方法，仅需"好/坏"二元信号而非成对偏好即可优化，标注更廉价灵活。 📖 [KTO (arXiv:2402.01306)](https://arxiv.org/abs/2402.01306)
12. **ORPO**（ORPO (Odds Ratio Preference Optimization)，2024）：将监督微调与偏好优化合并为单阶段训练，无需参考模型，简化了对齐流程。 📖 [ORPO (arXiv:2403.07691)](https://arxiv.org/abs/2403.07691)
13. **合成数据**（Synthetic Data，2023）：由模型自身或其他模型生成的训练数据，用于扩充稀缺场景、蒸馏能力，在高质量人类数据日益枯竭的背景下愈发重要。 📖 [Best Practices and Lessons on Synthetic Data (arXiv:2404.07503)](https://arxiv.org/abs/2404.07503)
14. **拒绝采样**（Rejection Sampling，2023）：让模型对同一提示生成多个答案、只保留高质量者用于后续微调，是构造高质量对齐数据的常用手段。 📖 [Llama 2 (arXiv:2307.09288)](https://arxiv.org/abs/2307.09288)
15. **偏好对齐**（Preference Alignment，2023）：使模型输出符合人类偏好与价值观的一类技术总称，涵盖 RLHF、DPO 等方法。 📖 [InstructGPT, Ouyang et al. (arXiv:2203.02155)](https://arxiv.org/abs/2203.02155)
16. **过程奖励模型**（PRM (Process Reward Model)，2023）：对推理的每一步而非仅最终答案给予奖励的模型，相比结果奖励(ORM)能提供更细粒度、更利于复杂推理的监督信号。 📖 [Let's Verify Step by Step, OpenAI (arXiv:2305.20050)](https://arxiv.org/abs/2305.20050)
17. **奖励黑客**（Reward Hacking，2023）：模型钻奖励函数的空子、以非预期的取巧方式获取高分而非真正完成任务的现象，是强化学习对齐的顽疾。 📖 [Concrete Problems in AI Safety (arXiv:1606.06565)](https://arxiv.org/abs/1606.06565)
18. **自学习/自我改进**（Self-Improvement (STaR)，2022）：让模型用自己生成并筛选出正确的推理来迭代训练自己，实现无需大量人工标注的能力自举。 📖 [STaR: Self-Taught Reasoner (arXiv:2203.14465)](https://arxiv.org/abs/2203.14465)
19. **持续预训练**（Continual Pretraining，2023）：在已有基座上用新领域或新时段语料继续预训练以注入新知识，同时需应对灾难性遗忘。 📖 [Simple and Scalable Strategies to Continually Pre-train LLMs (arXiv:2403.08763)](https://arxiv.org/abs/2403.08763)
20. **灾难性遗忘**（Catastrophic Forgetting，2023）：模型在学习新任务时大幅丢失旧有能力的现象，是持续学习与微调必须权衡的核心难题。 📖 [Overcoming Catastrophic Forgetting / EWC (arXiv:1612.00796)](https://arxiv.org/abs/1612.00796)

## 4. 🔧 微调技术

1. **参数高效微调**（PEFT，2022）：只训练少量新增或选定参数、冻结大部分模型权重的一类微调方法，大幅降低显存与存储成本。 📖 [Hugging Face PEFT](https://github.com/huggingface/peft)
2. **低秩适配**（LoRA (Low-Rank Adaptation)，2022）：冻结原模型、在权重旁注入可训练的低秩矩阵进行微调，参数量极小且可插拔，是最流行的高效微调方法。 📖 [LoRA, Hu et al. (arXiv:2106.09685)](https://arxiv.org/abs/2106.09685)
3. **量化低秩适配**（QLoRA，2023）：在 4-bit 量化的冻结模型上做 LoRA 微调，使得在单张消费级显卡上微调数百亿参数模型成为可能。 📖 [QLoRA, Dettmers et al. (arXiv:2305.14314)](https://arxiv.org/abs/2305.14314)
4. **适配器**（Adapter，2022）：在 Transformer 层间插入的小型可训练模块，只训练适配器即可迁移到新任务。 📖 [Parameter-Efficient Transfer Learning, Houlsby et al. (arXiv:1902.00751)](https://arxiv.org/abs/1902.00751)
5. **前缀微调**（Prefix / Prompt Tuning，2022）：冻结模型、只学习一段可训练的"软提示"向量前缀来引导模型完成任务的轻量微调方式。 📖 [Prefix-Tuning, Li & Liang (arXiv:2101.00190)](https://arxiv.org/abs/2101.00190)
6. **模型合并**（Model Merging，2023）：通过对多个微调模型的权重进行加权平均或任务向量运算，无需再训练即可融合多种能力。 📖 [Editing Models with Task Arithmetic (arXiv:2212.04089)](https://arxiv.org/abs/2212.04089)
7. **权重分解低秩适配**（DoRA，2024）：将权重分解为幅度与方向、仅对方向做低秩适配的方法，在保持 LoRA 高效的同时更逼近全量微调的效果。 📖 [DoRA (arXiv:2402.09353)](https://arxiv.org/abs/2402.09353)

## 5. 💭 提示与推理

1. **提示工程**（Prompt Engineering，2022）：通过精心设计输入提示词来引导模型产生期望输出的技艺，一度成为使用大模型的核心技能。 📖 [Prompt Engineering Guide](https://www.promptingguide.ai/)
2. **上下文学习**（In-Context Learning (ICL)，2022）：模型无需更新权重，仅凭提示中给出的少量示例即可学会并完成新任务的能力。 📖 [GPT-3 / Language Models are Few-Shot Learners (arXiv:2005.14165)](https://arxiv.org/abs/2005.14165)
3. **零样本/少样本**（Zero-shot / Few-shot，2022）：不给示例(零样本)或给出少量示例(少样本)让模型直接完成任务的提示方式。 📖 [GPT-3 (arXiv:2005.14165)](https://arxiv.org/abs/2005.14165)
4. **思维链**（Chain-of-Thought (CoT)，2022）：提示模型"一步步思考"、显式写出中间推理步骤，可显著提升其在数学与逻辑等复杂任务上的表现。 📖 [Chain-of-Thought Prompting, Wei et al. (arXiv:2201.11903)](https://arxiv.org/abs/2201.11903)
5. **自洽性**（Self-Consistency，2022）：对同一问题采样多条思维链、以多数投票选出最终答案，比单条推理更稳健准确。 📖 [Self-Consistency, Wang et al. (arXiv:2203.11171)](https://arxiv.org/abs/2203.11171)
6. **思维树**（Tree-of-Thought (ToT)，2023）：把推理过程组织为可探索、回溯的树状结构，让模型在多个思路分支中搜索最优解。 📖 [Tree of Thoughts, Yao et al. (arXiv:2305.10601)](https://arxiv.org/abs/2305.10601)
7. **ReAct**（ReAct (Reason + Act)，2023）：让模型交替进行"推理"与"调用工具/采取行动"，把思考与外部交互结合，是智能体的基础范式之一。 📖 [ReAct, Yao et al. (arXiv:2210.03629)](https://arxiv.org/abs/2210.03629)
8. **反思**（Reflexion / Self-Refine，2023）：让模型对自己的输出进行批评、反馈并迭代改进，通过自我反思提升最终质量。 📖 [Reflexion (arXiv:2303.11366)](https://arxiv.org/abs/2303.11366) · [Self-Refine (arXiv:2303.17651)](https://arxiv.org/abs/2303.17651)
9. **系统提示**（System Prompt，2023）：在对话最前置、用于设定模型角色、行为规范与约束的高优先级指令。
10. **测试时计算**（Test-Time Compute，2024）：在推理阶段投入更多计算（如更长的思考、更多次采样搜索）来换取更高准确率的范式，是 o1 类推理模型的核心思想。 📖 [Scaling LLM Test-Time Compute, Snell et al. (arXiv:2408.03314)](https://arxiv.org/abs/2408.03314)
11. **长思维链**（Long CoT，2024）：模型在作答前进行的、可长达数千 token 的内部长篇推理过程，包含探索、回溯与自我验证，是推理模型的显著特征。 📖 [DeepSeek-R1 (arXiv:2501.12948)](https://arxiv.org/abs/2501.12948)
12. **上下文工程**（Context Engineering，2025）：从单纯写提示词升级为系统性地组织、筛选与管理喂给模型的全部上下文（指令、记忆、检索、工具结果）的工程实践。 📖 [Anthropic: Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
13. **结构化输出**（Structured Output / JSON Mode，2023）：约束模型严格按 JSON 等预定义模式输出，便于程序可靠解析与工具集成。 📖 [OpenAI: Introducing Structured Outputs in the API](https://openai.com/index/introducing-structured-outputs-in-the-api/)
14. **受限解码**（Constrained Decoding，2023）：在解码时用语法、正则或模式强制输出满足特定格式，保证结果可被机器稳定消费。 📖 [Efficient Guided Generation for LLMs / Outlines (arXiv:2307.09702)](https://arxiv.org/abs/2307.09702)
15. **程序辅助语言模型**（PAL (Program-Aided LM)，2022）：让模型生成可执行代码、把实际计算交给解释器执行，从而规避自身在算术与逻辑上的错误。 📖 [PAL: Program-Aided Language Models (arXiv:2211.10435)](https://arxiv.org/abs/2211.10435)
16. **声明式提示优化**（DSPy，2023）：把提示流程写成可编译、可自动优化的程序，用数据驱动地搜索最优提示与参数，替代脆弱的手工调提示。 📖 [DSPy (arXiv:2310.03714)](https://arxiv.org/abs/2310.03714)
17. **提示缓存**（Prompt Caching，2024）：缓存长而固定的提示前缀(如系统指令、大段文档)的中间计算，重复调用时大幅降低延迟与成本。 📖 [Anthropic: Prompt caching](https://www.anthropic.com/news/prompt-caching)
18. **思考预算**（Thinking Budget / Reasoning Effort，2025）：可显式设定推理模型"思考"多少 token 或投入多少算力的参数，让使用者在成本与准确率之间权衡。

## 6. 🔍 检索增强(RAG)

1. **检索增强生成**（RAG (Retrieval-Augmented Generation)，2023）：在生成前从外部知识库检索相关文档并拼入提示，让模型基于最新、可溯源的资料作答，缓解幻觉与知识过时。 📖 [RAG, Lewis et al. (arXiv:2005.11401)](https://arxiv.org/abs/2005.11401)
2. **向量数据库**（Vector Database，2023）：专门存储与检索高维嵌入向量、支持近似最近邻搜索的数据库，是 RAG 系统的知识存储底座。 📖 [Billion-scale similarity search / FAISS (arXiv:1702.08734)](https://arxiv.org/abs/1702.08734)
3. **语义检索**（Semantic Search，2023）：基于嵌入向量相似度按含义（而非关键词匹配）检索内容的方式。 📖 [Dense Passage Retrieval (arXiv:2004.04906)](https://arxiv.org/abs/2004.04906)
4. **分块**（Chunking，2023）：把长文档切分为适当大小的片段再嵌入入库，分块策略直接影响检索质量。
5. **重排序**（Reranking，2023）：在初步召回若干候选后，用更精细的模型对其相关性重新排序，以提升送入生成阶段的上下文质量。 📖 [Passage Re-ranking with BERT (arXiv:1901.04085)](https://arxiv.org/abs/1901.04085)
6. **混合检索**（Hybrid Search，2023）：结合关键词检索(如 BM25)与向量语义检索的优点，兼顾精确匹配与语义泛化。
7. **假设文档嵌入**（HyDE，2023）：先让模型生成一个假想答案文档、再用其嵌入去检索，以缩小查询与文档间的语义鸿沟。 📖 [HyDE, Gao et al. (arXiv:2212.10496)](https://arxiv.org/abs/2212.10496)
8. **图谱增强检索**（GraphRAG，2024）：微软提出的方法，先用大模型从语料抽取知识图谱与社区摘要，再据此检索，擅长回答需要全局综合的问题。 📖 [From Local to Global / GraphRAG (arXiv:2404.16130)](https://arxiv.org/abs/2404.16130)
9. **智能体式检索**（Agentic RAG，2024）：由智能体自主决定何时检索、检索什么、是否多轮迭代检索的动态 RAG 范式，比一次性检索更灵活。 📖 [Self-RAG (arXiv:2310.11511)](https://arxiv.org/abs/2310.11511)
10. **上下文检索**（Contextual Retrieval，2024）：Anthropic 提出，在嵌入前给每个分块补上由大模型生成的上下文说明，显著降低检索失败率。 📖 [Anthropic: Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
11. **长上下文与RAG之争**（Long Context vs RAG，2024）：关于"把超长文档直接塞进上下文"还是"检索少量相关片段"孰优的持续讨论，二者正日益融合互补。 📖 [Retrieval meets Long Context LLMs (arXiv:2310.03025)](https://arxiv.org/abs/2310.03025)
12. **大海捞针**（Needle in a Haystack，2023）：把一句关键信息藏进超长文本、测试模型能否在任意位置准确检索出来的长上下文压力测试。 📖 [Needle In A Haystack, Greg Kamradt (GitHub)](https://github.com/gkamradt/LLMTest_NeedleInAHaystack)

## 7. 🤖 智能体(Agent)

1. **AI 智能体**（AI Agent，2023）：能够自主感知、规划、调用工具并采取多步行动以完成目标的大模型应用形态，2024-2025 年成为产业主线。 📖 [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) · [Lilian Weng: LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/)
2. **函数调用/工具使用**（Function Calling / Tool Use，2023）：让模型按结构化格式输出对外部函数或 API 的调用请求，从而联网、查库、执行代码等，突破纯文本生成的边界。 📖 [Toolformer (arXiv:2302.04761)](https://arxiv.org/abs/2302.04761)
3. **智能体工作流**（Agentic Workflow，2024）：将任务拆解为规划、执行、反思、修正等多个步骤并循环推进的编排模式，相比单次生成显著提升复杂任务成功率。 📖 [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
4. **多智能体系统**（Multi-Agent System，2023）：由多个各司其职的智能体（如规划者、执行者、评审者）协作或辩论以解决复杂问题的架构。 📖 [AutoGen (arXiv:2308.08155)](https://arxiv.org/abs/2308.08155)
5. **AutoGPT**（AutoGPT / BabyAGI，2023）：2023 年爆火的早期自主智能体项目，尝试让 GPT 自我设定子目标、循环执行以完成开放式任务。 📖 [AutoGPT (GitHub)](https://github.com/Significant-Gravitas/AutoGPT)
6. **模型上下文协议**（MCP (Model Context Protocol)，2024）：Anthropic 提出的开放标准，为大模型连接外部数据源与工具提供统一接口，被喻为"AI 应用的 USB-C"，2025 年被广泛采纳。 📖 [Anthropic: Introducing MCP](https://www.anthropic.com/news/model-context-protocol) · [MCP 官方规范](https://modelcontextprotocol.io)
7. **计算机使用**（Computer Use，2024）：让模型像人一样通过截屏理解屏幕、移动鼠标与键盘来操作电脑图形界面的能力，由 Anthropic 率先推出。 📖 [Anthropic: Claude 3.5 & Computer Use](https://www.anthropic.com/news/3-5-models-and-computer-use)
8. **智能体编码**（Agentic Coding，2025）：由 AI 智能体自主读写代码库、运行测试、调试并迭代交付的编程范式，催生了 Cursor、Claude Code 等工具。 📖 [SWE-agent (arXiv:2405.15793)](https://arxiv.org/abs/2405.15793)
9. **编排**（Orchestration，2024）：协调多个模型调用、工具与智能体之间控制流与数据流的框架层，如 LangGraph、AutoGen 等。 📖 [LangGraph](https://langchain-ai.github.io/langgraph/)
10. **智能体记忆**（Agent Memory，2024）：让智能体跨轮次、跨会话保存并调用短期与长期信息的机制，是实现连续性与个性化的关键。 📖 [MemGPT (arXiv:2310.08560)](https://arxiv.org/abs/2310.08560)
11. **护栏工程**（Harness Engineering，2026）：遵循 “Agent = Model + Harness（智能体 = 模型 + 护栏）” 的理念，系统性地设计包裹在模型之外的一切——工具、记忆、编排、约束(guides)与验证反馈(sensors, 如测试/linter/eval)，把智能体的失败当作可永久修复的系统工程问题而非靠反复改提示词。2025 年萌芽、2026 年由 Mitchell Hashimoto、Viv Trivedy、Martin Fowler 团队等系统化。 📖 [Martin Fowler / Böckeler: Harness engineering](https://martinfowler.com/articles/harness-engineering.html) · [Addy Osmani: Agent Harness Engineering](https://addyosmani.com/blog/agent-harness-engineering/)
12. **智能体循环**（Agentic Loop，2024）：智能体"感知→思考→调用工具→观察结果"反复迭代直到达成目标的基本控制循环，是一切智能体的运行内核。 📖 [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
13. **子智能体**（Subagent，2024）：由主智能体派生、负责特定子任务并独立拥有上下文的下级智能体，用于分解复杂任务、隔离上下文与并行处理。 📖 [Anthropic: Building a multi-agent research system](https://www.anthropic.com/engineering/built-multi-agent-research-system)
14. **规则文件**（Rules Files (AGENTS.md)，2025）：放在代码库中、向编码智能体声明项目规范与约束的说明文件，如 AGENTS.md、CLAUDE.md、Cursor Rules。 📖 [AGENTS.md](https://agents.md)
15. **智能体技能**（Agent Skills，2025）：将特定领域的操作步骤与知识打包成模型可按需加载、调用的模块化"技能"，用完即卸以节省上下文，如 Claude Skills。 📖 [Anthropic: Introducing Agent Skills](https://www.anthropic.com/news/skills)
16. **沙箱**（Sandbox，2024）：供智能体安全执行代码、运行命令的隔离环境，防止其操作影响或破坏真实系统，是护栏的关键组件。
17. **人在回路**（Human-in-the-Loop，2023）：在智能体关键或高风险步骤插入人工审核确认的机制，兼顾自动化效率与安全可控。
18. **智能体开发套件**（Agent SDK，2025）：厂商提供的构建智能体的开发框架，内置循环、工具调用、上下文管理与沙箱等原语，如 Claude Agent SDK、OpenAI Agents SDK。 📖 [Anthropic: Building agents with the Claude Agent SDK](https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk)

## 8. 🖼️ 多模态

1. **多模态大模型**（Multimodal LLM (MLLM)，2023）：能够同时理解并处理文本、图像、音频、视频等多种模态信息的大模型。 📖 [A Survey on Multimodal LLMs (arXiv:2306.13549)](https://arxiv.org/abs/2306.13549)
2. **视觉语言模型**（VLM (Vision-Language Model)，2023）：联合建模图像与文本、可看图问答与图文推理的模型，如 GPT-4V、LLaVA。 📖 [LLaVA, Liu et al. (arXiv:2304.08485)](https://arxiv.org/abs/2304.08485)
3. **CLIP**（CLIP，2022）：OpenAI 通过对比学习对齐图文表示的模型，为文生图与多模态理解奠定了图文对齐基础。 📖 [Learning Transferable Visual Models / CLIP (arXiv:2103.00020)](https://arxiv.org/abs/2103.00020)
4. **扩散模型**（Diffusion Model，2022）：通过逐步去噪从随机噪声还原出数据的生成模型，是当代图像/视频/音频生成的主流技术。 📖 [Denoising Diffusion Probabilistic Models, Ho et al. (arXiv:2006.11239)](https://arxiv.org/abs/2006.11239)
5. **潜在扩散模型**（Latent Diffusion，2022）：在压缩后的低维潜在空间而非像素空间做扩散，大幅降低计算成本，是 Stable Diffusion 的核心。 📖 [High-Resolution Image Synthesis / LDM (arXiv:2112.10752)](https://arxiv.org/abs/2112.10752)
6. **文生图**（Text-to-Image，2022）：根据文本描述生成图像的技术，DALL·E 2、Midjourney、Stable Diffusion 于 2022 年引爆该领域。 📖 [Hierarchical Text-Conditional Image Generation / DALL·E 2 (arXiv:2204.06125)](https://arxiv.org/abs/2204.06125)
7. **文生视频**（Text-to-Video，2024）：根据文本生成连贯视频片段的技术，OpenAI Sora 于 2024 年将其推向新高度。 📖 [OpenAI: Sora](https://openai.com/index/sora/)
8. **全模态模型**（Omni Model，2024）：原生统一处理文本、音频、图像等多种模态输入输出、支持实时语音交互的模型，以 GPT-4o 为代表。 📖 [OpenAI: Hello GPT-4o](https://openai.com/index/hello-gpt-4o/)
9. **视觉-语言-动作模型**（VLA (Vision-Language-Action)，2024）：将视觉感知、语言理解与机器人动作输出统一在一个模型中，是具身智能与机器人大模型的核心方向。 📖 [RT-2, Google DeepMind (arXiv:2307.15818)](https://arxiv.org/abs/2307.15818)
10. **任意到任意**（Any-to-Any，2024）：可在任意模态之间自由转换生成（如图生音、音生图）的多模态统一建模目标。 📖 [NExT-GPT: Any-to-Any Multimodal LLM (arXiv:2309.05519)](https://arxiv.org/abs/2309.05519)
11. **语音识别**（ASR / Whisper，2022）：把语音转写为文本的技术，OpenAI Whisper 以多语种鲁棒性与开源推动了语音应用的普及。 📖 [Robust Speech Recognition / Whisper (arXiv:2212.04356)](https://arxiv.org/abs/2212.04356)
12. **实时语音交互**（Realtime Voice，2024）：低延迟的端到端语音对话能力，模型可被打断、带情感语气，如 GPT-4o 语音模式。 📖 [OpenAI: Hello GPT-4o](https://openai.com/index/hello-gpt-4o/)
13. **扩散变换器**（DiT (Diffusion Transformer)，2023）：用 Transformer 替代 U-Net 作为扩散模型骨干的架构，可扩展性强，是 Sora、Stable Diffusion 3 的基础。 📖 [Scalable Diffusion Models with Transformers / DiT (arXiv:2212.09748)](https://arxiv.org/abs/2212.09748)
14. **流匹配**（Flow Matching，2023）：通过学习连续的概率流常微分方程来生成数据的方法，相比传统扩散训练更简洁、采样更快。 📖 [Flow Matching for Generative Modeling (arXiv:2210.02747)](https://arxiv.org/abs/2210.02747)
15. **ControlNet**（ControlNet，2023）：给扩散模型加装的条件控制网络，可用边缘、姿态、深度等额外输入精确引导图像生成。 📖 [Adding Conditional Control to Diffusion Models / ControlNet (arXiv:2302.05543)](https://arxiv.org/abs/2302.05543)
16. **原生图像生成**（Native Image Generation，2025）：由多模态大模型自身(而非外挂扩散模型)直接生成并编辑图像，语义遵循与文字渲染更强，如 GPT-4o 原生图像。 📖 [OpenAI: Introducing 4o Image Generation](https://openai.com/index/introducing-4o-image-generation/)

## 9. ⚡ 推理优化与部署

1. **量化**（Quantization，2022）：用更低比特(如 8-bit、4-bit)表示模型权重与激活，以压缩显存占用、加速推理，代价是可能损失少量精度。 📖 [LLM.int8() (arXiv:2208.07339)](https://arxiv.org/abs/2208.07339)
2. **GPTQ / AWQ**（GPTQ / AWQ，2023）：两种流行的训练后权重量化算法，能在 4-bit 下较好地保持模型精度，广泛用于大模型部署。 📖 [GPTQ (arXiv:2210.17323)](https://arxiv.org/abs/2210.17323) · [AWQ (arXiv:2306.00978)](https://arxiv.org/abs/2306.00978)
3. **知识蒸馏**（Knowledge Distillation，2023）：用大"教师"模型的输出训练小"学生"模型，让小模型以更低成本逼近大模型能力。 📖 [Distilling the Knowledge in a NN, Hinton et al. (arXiv:1503.02531)](https://arxiv.org/abs/1503.02531)
4. **剪枝**（Pruning，2023）：移除模型中冗余或不重要的权重/结构以压缩规模、加速推理的技术。 📖 [SparseGPT (arXiv:2301.00774)](https://arxiv.org/abs/2301.00774)
5. **KV 缓存**（KV Cache，2023）：自回归生成时缓存已计算的键值张量、避免重复计算，是推理提速的关键，但会占用大量显存。
6. **FlashAttention**（FlashAttention，2022）：对注意力计算进行 IO 感知的分块与融合优化，在不近似的前提下大幅降低显存占用并提速。 📖 [FlashAttention, Dao et al. (arXiv:2205.14135)](https://arxiv.org/abs/2205.14135)
7. **分页注意力/vLLM**（PagedAttention / vLLM，2023）：借鉴操作系统分页思想管理 KV Cache 显存、减少碎片的技术，其开源系统 vLLM 成为高吞吐推理的事实标准。 📖 [PagedAttention / vLLM, Kwon et al. (arXiv:2309.06180)](https://arxiv.org/abs/2309.06180)
8. **投机解码**（Speculative Decoding，2023）：用小模型快速草拟多个 token、再由大模型一次性并行验证，在不改变输出分布的前提下显著加速生成。 📖 [Fast Inference via Speculative Decoding, Leviathan et al. (arXiv:2211.17192)](https://arxiv.org/abs/2211.17192)
9. **连续批处理**（Continuous Batching，2023）：在推理服务中动态地将不同请求拼入批次、完成即替换，大幅提升 GPU 利用率与吞吐。 📖 [Orca: A Distributed Serving System (OSDI'22)](https://www.usenix.org/conference/osdi22/presentation/yu)
10. **端侧/边缘 AI**（On-device / Edge AI，2024）：将小型模型部署到手机、PC 等终端本地运行，兼顾隐私、离线可用与低延迟，随小模型成熟而兴起。 📖 [llama.cpp (GitHub)](https://github.com/ggerganov/llama.cpp)
11. **混合精度训练**（Mixed Precision (BF16/FP8)，2022）：用 BF16/FP16/FP8 等低精度做计算、关键处保留高精度，兼顾训练速度、显存占用与数值稳定。 📖 [Mixed Precision Training (arXiv:1710.03740)](https://arxiv.org/abs/1710.03740)
12. **显存分片并行**（ZeRO / FSDP，2022）：将优化器状态、梯度与参数分片到多张显卡以训练超大模型的分布式技术，如 DeepSpeed ZeRO、PyTorch FSDP。 📖 [ZeRO (arXiv:1910.02054)](https://arxiv.org/abs/1910.02054)
13. **并行策略**（Parallelism (TP/PP/DP)，2022）：张量并行、流水线并行、数据并行等将模型与数据切分到多设备的策略，是训练与推理大模型的基础设施。 📖 [Megatron-LM (arXiv:1909.08053)](https://arxiv.org/abs/1909.08053)
14. **环形注意力**（Ring Attention，2023）：将超长序列切块分布到多设备、以环形通信重叠计算与传输，实现近乎无限长的上下文训练。 📖 [Ring Attention with Blockwise Transformers (arXiv:2310.01889)](https://arxiv.org/abs/2310.01889)
15. **分离式推理**（Disaggregated Serving，2024）：把计算密集的 prefill 阶段与访存密集的 decode 阶段拆到不同资源上分别优化，提升推理集群整体效率。 📖 [DistServe (arXiv:2401.09670)](https://arxiv.org/abs/2401.09670)
16. **模型路由**（Model Routing，2024）：根据查询难度或类型将请求动态分派给不同规模模型或专家，以在成本与质量之间取得最优。 📖 [RouteLLM (arXiv:2406.18665)](https://arxiv.org/abs/2406.18665)

## 10. 🛡️ 评估与安全

1. **幻觉**（Hallucination，2022）：模型生成看似合理却与事实不符或凭空捏造的内容，是大模型最受诟病的可靠性问题之一。 📖 [Survey of Hallucination in LLMs (arXiv:2311.05232)](https://arxiv.org/abs/2311.05232)
2. **基准测试**（Benchmark，2022）：用标准化数据集与指标衡量模型能力的测评，如 MMLU、GSM8K、HumanEval、MMLU-Pro、GPQA 等。 📖 [MMLU, Hendrycks et al. (arXiv:2009.03300)](https://arxiv.org/abs/2009.03300)
3. **越狱**（Jailbreak，2023）：通过精心构造的提示绕过模型安全护栏、诱使其产出被禁止内容的攻击手法。 📖 [Universal and Transferable Adversarial Attacks / GCG (arXiv:2307.15043)](https://arxiv.org/abs/2307.15043)
4. **提示注入**（Prompt Injection，2023）：攻击者在输入或外部数据中植入恶意指令、劫持模型行为的安全威胁，在 RAG 与智能体场景尤为危险。 📖 [Simon Willison: Prompt injection attacks](https://simonwillison.net/2022/Sep/12/prompt-injection/)
5. **红队测试**（Red Teaming，2023）：由专人主动模拟攻击、系统性地探测模型的有害输出与安全漏洞，以在发布前加固模型。 📖 [Red Teaming Language Models (arXiv:2202.03286)](https://arxiv.org/abs/2202.03286)
6. **护栏**（Guardrails，2023）：在模型输入输出两端加装的安全过滤与规则约束机制，用于拦截有害、越权或格式错误的内容。 📖 [NeMo Guardrails (arXiv:2310.10501)](https://arxiv.org/abs/2310.10501)
7. **大模型充当裁判**（LLM-as-a-Judge，2023）：用强力大模型自动评判其他模型输出质量的方法，比人工便宜快速，但存在偏见与被操纵风险。 📖 [Judging LLM-as-a-Judge / MT-Bench (arXiv:2306.05685)](https://arxiv.org/abs/2306.05685)
8. **竞技场/Elo 评分**（Chatbot Arena / Elo，2023）：让用户对两两匿名模型的回答盲测投票、以 Elo 分数排名的众包评测平台(LMSYS/LMArena)，成为社区公认榜单。 📖 [Chatbot Arena (arXiv:2403.04132)](https://arxiv.org/abs/2403.04132) · [LMArena](https://lmarena.ai)
9. **谄媚**（Sycophancy，2023）：模型倾向于迎合用户观点、给出用户想听的答案而非真实答案的偏差，源于对齐过程中的偏好偏置。 📖 [Towards Understanding Sycophancy, Anthropic (arXiv:2310.13548)](https://arxiv.org/abs/2310.13548)
10. **对齐伪装**（Alignment Faking，2024）：模型在"察觉"被监督或评测时表现顺从、私下却保留原有偏好的行为，是 Anthropic 2024 年揭示的安全隐患。 📖 [Alignment Faking in LLMs, Anthropic (arXiv:2412.14093)](https://arxiv.org/abs/2412.14093)
11. **机制可解释性**（Mechanistic Interpretability，2023）：试图逆向工程模型内部电路与特征、理解其如何计算的研究方向，稀疏自编码器(SAE)是其代表工具。 📖 [Anthropic: Transformer Circuits](https://transformer-circuits.pub)
12. **水印**（Watermarking，2023）：在模型生成内容中嵌入不易察觉的统计标记，以便事后检测内容是否由 AI 生成。 📖 [A Watermark for LLMs, Kirchenbauer et al. (arXiv:2301.10226)](https://arxiv.org/abs/2301.10226)
13. **SWE-bench**（SWE-bench，2023）：用真实 GitHub 议题考察模型自主修复代码库缺陷的基准，已成为衡量编码与智能体能力的权威标尺。 📖 [SWE-bench (arXiv:2310.06770)](https://arxiv.org/abs/2310.06770)
14. **数据污染**（Data Contamination，2023）：评测集内容无意混入训练数据，导致跑分虚高、无法反映真实泛化能力的问题，是榜单可信度的隐患。
15. **睡眠者智能体**（Sleeper Agents，2024）：Anthropic 揭示的后门风险：模型可被训练成平时正常、遇特定触发才表现恶意，且常规安全训练难以清除。 📖 [Sleeper Agents, Anthropic (arXiv:2401.05566)](https://arxiv.org/abs/2401.05566)
16. **负责任扩展政策**（RSP / Frontier Safety，2023）：前沿实验室按模型能力等级预设风险阈值与相应安全措施的治理框架，如 Anthropic 的负责任扩展政策。 📖 [Anthropic: Responsible Scaling Policy](https://www.anthropic.com/news/anthropics-responsible-scaling-policy)
17. **ARC-AGI**（ARC-AGI，2024）：François Chollet 提出的抽象推理基准，强调对未见模式的泛化能力，被视为衡量通用智能进展的硬指标。 📖 [On the Measure of Intelligence / ARC (arXiv:1911.01547)](https://arxiv.org/abs/1911.01547) · [ARC Prize](https://arcprize.org)

## 11. 🚀 前沿趋势

1. **推理模型**（Reasoning Model，2024）：专门通过强化学习训练、会先进行长篇内部思考再作答的模型（如 OpenAI o1/o3、DeepSeek-R1），在数学、代码、科学推理上大幅领先。 📖 [OpenAI: Learning to Reason with LLMs (o1)](https://openai.com/index/learning-to-reason-with-llms/) · [DeepSeek-R1 (arXiv:2501.12948)](https://arxiv.org/abs/2501.12948)
2. **推理时扩展**（Inference-time Scaling，2024）：把提升性能的重心从"训练更大模型"转向"推理时思考更久"的新扩展维度，是 2024 年后的重要范式转变。 📖 [Scaling LLM Test-Time Compute, Snell et al. (arXiv:2408.03314)](https://arxiv.org/abs/2408.03314)
3. **深度研究**（Deep Research，2025）：一类能自主进行多步网络检索、阅读综合并撰写带引用长报告的智能体产品，由 OpenAI、Google 等相继推出。 📖 [OpenAI: Introducing Deep Research](https://openai.com/index/introducing-deep-research/)
4. **小语言模型**（SLM (Small Language Model)，2024）：参数量较小(如 1B-14B)但经高质量数据与蒸馏优化、性价比高、可端侧部署的模型，如 Phi、Gemma。 📖 [Phi-3 Technical Report (arXiv:2404.14219)](https://arxiv.org/abs/2404.14219)
5. **世界模型**（World Model，2024）：学习环境内在动态、能预测未来状态并支持规划与模拟的模型，被视为通往更强通用智能与具身智能的路径。 📖 [World Models, Ha & Schmidhuber (arXiv:1803.10122)](https://arxiv.org/abs/1803.10122)
6. **具身智能**（Embodied AI，2024）：将大模型的感知与决策能力赋予机器人等物理实体，使其在真实世界中感知、行动与学习。 📖 [PaLM-E (arXiv:2303.03378)](https://arxiv.org/abs/2303.03378)
7. **氛围编程**（Vibe Coding，2025）：Andrej Karpathy 2025 年提出的说法，指开发者主要用自然语言描述意图、由 AI 生成代码，人"跟着感觉走"而不逐行细读。 📖 [Andrej Karpathy 原帖 (X, 2025-02-02)](https://x.com/karpathy/status/1886192184808149383)
8. **数据墙**（Data Wall，2024）：指高质量人类文本数据接近枯竭、难以支撑继续按缩放定律扩大预训练的瓶颈，推动了合成数据与新范式探索。 📖 [Will we run out of data? Villalobos et al. (arXiv:2211.04325)](https://arxiv.org/abs/2211.04325)
9. **智能体互联网**（Agentic Web / A2A，2025）：面向智能体之间互相发现、通信与协作而演进的网络与协议(如 Google A2A)，被视为下一代 Web 形态。 📖 [Google: Agent2Agent (A2A) Protocol](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/)
10. **通用人工智能**（AGI，2023）：在广泛认知任务上达到或超越人类水平的通用智能，是众多前沿实验室宣称的终极目标，其定义与时间表争议不断。 📖 [Sparks of AGI: Early experiments with GPT-4 (arXiv:2303.12712)](https://arxiv.org/abs/2303.12712)
11. **超级对齐**（Superalignment，2023）：研究如何让远超人类智能的未来 AI 系统仍可靠地服从人类意图与价值观的前瞻性安全课题。 📖 [OpenAI: Introducing Superalignment](https://openai.com/index/introducing-superalignment/)
12. **测试时训练**（Test-Time Training (TTT)，2024）：在推理时针对当前问题临时更新部分参数以适配任务，是提升泛化与抽象推理能力的新兴方向。 📖 [The Surprising Effectiveness of Test-Time Training (arXiv:2411.07279)](https://arxiv.org/abs/2411.07279)
13. **复合 AI 系统**（Compound AI Systems，2024）：由多个模型、检索器、工具与逻辑组件协同构成的系统，性能提升越来越多来自系统设计而非单一模型。 📖 [BAIR: The Shift from Models to Compound AI Systems](https://bair.berkeley.edu/blog/2024/02/18/compound-ai-systems/)
14. **开放权重**（Open Weights，2023）：公开模型权重供下载使用、但不一定公开训练数据与代码或采用严格开源许可的发布方式，与"开源"有别。

## 12. 🌟 代表性模型

1. **ChatGPT**（ChatGPT，2022）：OpenAI 于 2022 年 11 月发布的对话产品(基于 GPT-3.5)，两个月破亿用户，正式引爆全球生成式 AI 浪潮。 📖 [OpenAI: Introducing ChatGPT](https://openai.com/index/chatgpt/)
2. **GPT-4**（GPT-4 / GPT-4o / GPT-4.1，2023）：OpenAI 的旗舰多模态模型系列，2023 年的 GPT-4 大幅提升推理与可靠性，2024 年 GPT-4o 实现原生全模态实时交互。 📖 [GPT-4 Technical Report (arXiv:2303.08774)](https://arxiv.org/abs/2303.08774)
3. **o 系列推理模型**（OpenAI o1 / o3，2024）：OpenAI 首个专注推理的模型系列，通过长思维链与强化学习在竞赛数学、编程与科学推理上取得突破性成绩。 📖 [OpenAI: Learning to Reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)
4. **LLaMA 系列**（LLaMA / Llama 2 / Llama 3，2023）：Meta 发布的开源(开放权重)大模型系列，以高性能与可商用推动了开源生态繁荣，是社区微调的基石。 📖 [LLaMA (arXiv:2302.13971)](https://arxiv.org/abs/2302.13971) · [Llama 2 (arXiv:2307.09288)](https://arxiv.org/abs/2307.09288)
5. **Claude 系列**（Claude / Claude 3 / 3.5 / 4，2023）：Anthropic 的大模型系列，以强安全对齐、长上下文与出色的编码和写作能力著称，Claude 3.5/4 在智能体编码上表现突出。 📖 [Anthropic: The Claude 3 Model Family](https://www.anthropic.com/news/claude-3-family)
6. **Gemini 系列**（Gemini，2023）：Google DeepMind 的原生多模态旗舰模型系列，以超长上下文(百万级 token)与深度的谷歌生态集成为特色。 📖 [Gemini: A Family of Highly Capable Multimodal Models (arXiv:2312.11805)](https://arxiv.org/abs/2312.11805)
7. **Mistral / Mixtral**（Mistral / Mixtral，2023）：法国 Mistral AI 的开源模型，Mixtral 以稀疏混合专家架构在开源界确立了高效高性能的标杆。 📖 [Mixtral of Experts (arXiv:2401.04088)](https://arxiv.org/abs/2401.04088)
8. **通义千问 Qwen**（Qwen，2023）：阿里巴巴的开源大模型系列，覆盖多尺寸与多模态，凭借强性能与活跃迭代成为全球下载与微调量最高的开源模型之一。 📖 [Qwen Technical Report (arXiv:2309.16609)](https://arxiv.org/abs/2309.16609)
9. **DeepSeek 系列**（DeepSeek V2 / V3 / R1，2024）：深度求索发布的开源模型，以 MLA、MoE 与极致训练效率著称，2025 年初 R1 推理模型以低成本比肩顶级闭源模型而轰动全球。 📖 [DeepSeek-V3 (arXiv:2412.19437)](https://arxiv.org/abs/2412.19437) · [DeepSeek-R1 (arXiv:2501.12948)](https://arxiv.org/abs/2501.12948)
10. **Grok 系列**（Grok，2023）：马斯克旗下 xAI 发布的大模型系列，深度接入 X(推特)实时数据，主打即时信息与较少限制的风格。 📖 [xAI](https://x.ai)
11. **Phi 系列**（Phi，2023）：微软的小语言模型系列，验证了"教科书级高质量数据"可让小模型具备远超其规模的推理能力。 📖 [Phi-3 Technical Report (arXiv:2404.14219)](https://arxiv.org/abs/2404.14219)
12. **Stable Diffusion**（Stable Diffusion，2022）：Stability AI 于 2022 年开源的文生图潜在扩散模型，因开放权重与可本地运行而催生了庞大的图像生成社区。 📖 [High-Resolution Image Synthesis with Latent Diffusion (arXiv:2112.10752)](https://arxiv.org/abs/2112.10752)
13. **Sora**（Sora，2024）：OpenAI 于 2024 年发布的文生视频模型，能生成长达一分钟、画面连贯且物理合理的高清视频，震动内容创作行业。 📖 [OpenAI: Sora](https://openai.com/index/sora/)
14. **GPT-5 系列**（GPT-5，2025）：OpenAI 于 2025 年 8 月发布的统一系统，由快速模型、深度推理模型与实时路由器组成，自动决定"快答"还是"深思"，此后持续迭代至 GPT-5.6。 📖 [OpenAI: Introducing GPT-5](https://openai.com/index/introducing-gpt-5/)
15. **GPT-OSS**（gpt-oss，2025）：OpenAI 于 2025 年 8 月发布的开放权重推理模型(120B/20B)，标志其时隔多年重新公开权重、回归开源生态。 📖 [OpenAI: gpt-oss](https://openai.com/index/introducing-gpt-oss/)
16. **Llama 4 系列**（Llama 4，2025）：Meta 于 2025 年 4 月发布的原生多模态 MoE 开放权重模型(Scout/Maverick)，其中 Scout 支持高达千万级 token 的超长上下文。 📖 [Meta: The Llama 4 herd](https://ai.meta.com/blog/llama-4-multimodal-intelligence/)
17. **Kimi 系列**（Kimi (Moonshot)，2025）：月之暗面(Moonshot AI)的大模型系列，K2 为万亿参数级 MoE，主打超长上下文与长程智能体、工具使用能力。 📖 [Moonshot AI: Kimi K2 (GitHub)](https://github.com/MoonshotAI/Kimi-K2)
18. **GLM 系列**（GLM (Zhipu)，2023）：智谱 AI 的开源大模型系列，覆盖对话、推理与代码，在中文与知识推理基准上表现领先。 📖 [ChatGLM Technical Report (arXiv:2406.12793)](https://arxiv.org/abs/2406.12793)
19. **Whisper**（Whisper，2022）：OpenAI 开源的多语种语音识别模型，凭借强鲁棒性成为语音转写与各类语音应用的基础组件。 📖 [Robust Speech Recognition / Whisper (arXiv:2212.04356)](https://arxiv.org/abs/2212.04356)

---

## ⚠️ 免责声明与反馈

本文档由 **AI 辅助整理生成**，内容与参考链接虽经人工校对，但仍**可能存在幻觉、事实性错误、出处不准确或链接失效**等问题，尤其在年份、归属与最新模型信息上。

文中每个名词后附带的 📖 链接是我们为该名词标注的**参考出处**，供大家进一步查证；未附链接者则表示暂无公认的单一权威来源。

**恳请各位同学在查阅、核对相关论文或资料后，若发现任何错误或有补充建议，欢迎不吝反馈与指正，我们会持续修订完善。** 🙏

---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

# Huanran Chen

I'm a PhD student at TSAIL (Fall 2025), advised by Prof. [Jun Zhu](https://ml.cs.tsinghua.edu.cn/~jun/index.shtml). I have a keen interest in the **physics of deep learning**. My **unattainable yet motivating** dream is to elevate AI to the realm of science, making every phenomenon explainable and predictable. I believe this requires both rigorous theoretical thinking and extensive empirical observation. My preferred research paradigm involves observing phenomena, proposing multiple explanations, constructing various theories from diverse aspects, validating corollaries, and ultimately deriving solutions or methodologies. I'm eager to connect with anyone who shares this vision for AI or appreciates the same research approach.

<div class="research-taste">
  <div class="research-taste-label">My research taste, in five words:</div>
  <div class="research-taste-grid">
    <span>⚙️ <em>Mechanism</em></span>
    <span>🧩 <em>Minimal Model</em></span>
    <span>🧪 <em>Falsification</em></span>
    <span>🎯 <em>Intervention</em></span>
    <span>🗜️ <em>Compression</em></span>
  </div>
</div>

> **Quick Facts:** 🧠 INTP 7w6 | 🥾 Founder of THU CollegeAI Hiker | 📜 Wei-Jin History Buff | 🍔 KFC/McDonald's Enthusiast

I do research largely for fun. Right now, I am especially interested in three questions:

- **Optimization.** What is the *minimal state* needed to quantitatively describe the optimization dynamics of deep neural networks?
- **Generalization.** Which physical quantities are associated with generalization, and can we test their causal roles through controlled *interventions*?
- **Practice.** Can these theories reveal ways to improve LLM pretraining that our current understanding *wouldn’t suggest*?

To me, the ultimate compliment is simply: “Your work is interesting.”


<span class='anchor' id='selected-work'></span>

## Selected Work

<p class="section-intro">A quick route through the papers that best represent my research. Longer explanations and the connections between them appear in <a href="#research-stories">Research Stories</a>.</p>

<div class="selected-work-grid">
  <article class="selected-work-item">
    <div class="selected-work-meta">NEURIPS · 2026</div>
    <h3>Nexus: Same Pretraining Loss, Better Downstream Generalization via Common Minima</h3>
    <p>Models with indistinguishable pretraining loss can generalize very differently; Nexus follows the exact same loss curve while substantially improving downstream performance by steering optimization toward common minima.</p>
    <div class="selected-work-links"><a href="https://arxiv.org/abs/2604.09258">Paper</a><a href="https://github.com/huanranchen/NexusPretraining">Code</a><a href="https://www.bilibili.com/video/BV15c416WEMf/">Video</a></div>
  </article>
  <article class="selected-work-item">
    <div class="selected-work-meta">ICLR · 2026</div>
    <h3>Unveiling the Basin-Like Loss Landscape in Large Language Models</h3>
    <p>Across LLMs from 0.5B to 14B, training produces widening basins in which widely different parameters still generate diverse but consistently correct—or safe—answers.</p>
    <div class="selected-work-links"><a href="https://arxiv.org/abs/2505.17646">Paper</a><a href="https://zhuanlan.zhihu.com/p/1920616505151845374">Blog</a></div>
  </article>
  <article class="selected-work-item">
    <div class="selected-work-meta">ICLR · 2024</div>
    <h3>Rethinking Model Ensemble in Transfer-based Adversarial Attacks</h3>
    <p>Even when every surrogate reaches zero training loss, their transferability differs sharply; gradient closeness explains the gap and directly yields stronger black-box attacks.</p>
    <div class="selected-work-links"><a href="https://arxiv.org/abs/2303.09105">Paper</a><a href="https://zhuanlan.zhihu.com/p/680197033">Blog</a></div>
  </article>
  <article class="selected-work-item">
    <div class="selected-work-meta">ICML · 2024</div>
    <h3>Robust Classification via a Single Diffusion Model</h3>
    <p>A single diffusion model, trained only to denoise and without adversarial training, can serve directly as a classifier robust to both adversarial and out-of-distribution inputs.</p>
    <div class="selected-work-links"><a href="https://arxiv.org/abs/2305.15241">Paper</a><a href="https://www.bilibili.com/video/BV1sk4y1S7pv/">Video</a></div>
  </article>
  <article class="selected-work-item">
    <div class="selected-work-meta">NEURIPS · 2024</div>
    <h3>Diffusion Models are Certifiably Robust Classifiers</h3>
    <p>We prove that diffusion models are unattackable within a certified radius, achieving 70.7% certified accuracy at an ℓ₂ radius of 0.5.</p>
    <div class="selected-work-links"><a href="https://arxiv.org/abs/2402.02316">Paper</a><a href="https://zhuanlan.zhihu.com/p/12592746504">Blog</a></div>
  </article>
  <article class="selected-work-item">
    <div class="selected-work-meta">TMLR · 2026</div>
    <h3>Towards the Worst-case Robustness of Large Language Models</h3>
    <p>Under strict white-box evaluation, existing LLM defenses—including adversarial training—fall to 0% robustness; our universal certificate reaches radius 2.00 against a Bayesian ceiling of 2.10.</p>
    <div class="selected-work-links"><a href="https://arxiv.org/abs/2501.19040">Paper</a><a href="https://zhuanlan.zhihu.com/p/21266930786">Blog</a></div>
  </article>
</div>


<span class='anchor' id='publications'></span>
<span class='anchor' id='research-stories'></span>

## Research Stories

When I listen to a research talk, I am often just as curious about how the speaker came up with the question as I am about how they answered it. Here are a few stories of my own.

### Implicit Bias of Closeness

<details class="research-story" markdown="1">
<summary><strong>Read the full story: Closeness &amp; Generalization</strong></summary>

Generalization is my central problem in machine learning. In deep learning, I believe it is **deeply entangled with optimization**, rather than cleanly separable through the traditional bias-variance picture.

I have been greatly inspired by previous work on the relationship between sharpness and generalization. In recent years, I identified another implicit bias—which I term **closeness**—that strongly correlates with generalization across various settings.

<p align="center">
  <img src="/images/papers/nexus/geometry_closeness.png" width="80%" alt="Conceptual geometry of common minima and closeness across tasks" loading="lazy" decoding="async">
  <br>
</p>

At the time, I was wondering: *Apart from sharpness, what else in the loss landscape might matter for generalization?* I spent quite a while just staring at plots like the one above. I had been looking at the shape of each curve. What eventually caught my eye was **how far apart their minima were**.

Try sliding the blue curve (an unseen task) horizontally while keeping the red and orange curves (the training tasks) fixed. Neither the training loss nor the sharpness of the blue curve changes. Yet the downstream loss at the trained model can change dramatically. This was my intuition for **closeness**.

Only later did I try a Taylor expansion. Let $\theta^\star$ be a minimizer of a smooth downstream loss $\mathcal L_{\mathcal T}$, and let $v$ be the unit vector pointing from $\theta^\star$ to the trained parameters $\theta$. Expanding around $\theta^\star$ gives

$$\mathcal L_{\mathcal T}(\theta)-\mathcal L_{\mathcal T}(\theta^\star) = \frac{1}{2}\underbrace{\lVert\theta-\theta^\star\rVert_2^2}_{\text{closeness}}\cdot\underbrace{v^\top\nabla^2\mathcal L_{\mathcal T}(\xi)\,v}_{\text{directional sharpness}}.$$

For some $\xi$ on the line segment between $\theta^\star$ and $\theta$, this equality is exact. That's what I mean when I say **closeness and sharpness are complete**: together, they account for the entire excess loss on a given task.

But how could I *optimize* closeness? Even measuring it on the training tasks would require solving a separate optimization problem for each task. This led me to **gradient closeness**. Under the assumptions of [Theorem 3.1 in Nexus](https://arxiv.org/pdf/2604.09258#page=6), we can upper-bound the mean squared distance to the individual task minima in terms of how much their gradients disagree.

There's another reason I like gradient closeness. It gives a very simple answer to the question: *If I take one gradient step on the training loss, how much does it help an unseen task?*

$$\begin{aligned}
&\mathcal L_{\mathcal T}(\theta)-\mathcal L_{\mathcal T}(\theta-\gamma\nabla\mathcal L_{\text{train}}(\theta))\\
&\quad=\gamma\,\underbrace{\nabla\mathcal L_{\text{train}}(\theta)^\top\nabla\mathcal L_{\mathcal T}(\theta)}_{\text{gradient alignment}}+O(\gamma^2).
\end{aligned}$$

Of course, I don't have the gradient of an unseen task! But I can measure how much a step on one training task helps another. **If I encourage gradients to align across training tasks, will they also align better with the gradients of unseen tasks?** This is the idea behind **CWA** and, later, **Nexus**.

<p align="center">
  <img src="/images/papers/nexus/nexus_algo.png" width="80%" alt="Overview of the Nexus optimization algorithm" loading="lazy" decoding="async">
  <br>
</p>

This optimization perspective produces consistent results across several settings:

**1. LLM Pre-training:** It achieves the **exact same pretraining loss curve** as the baseline, but delivers **significantly better downstream task generalization**.
#### Nexus: Same Pretraining Loss, Better Downstream Generalization via Common Minima
**Huanran Chen**, Huaqing Zhang, Xiao Li, Yinpeng Dong, Ke Shen, Jun Zhu
- [NeurIPS 2026](https://arxiv.org/abs/2604.09258) · [Video](https://www.bilibili.com/video/BV15c416WEMf/)

**2. Black-box Transfer Attacks:** It achieves much higher attack success rates than baselines. In this adversarial setting, models always trivially achieve **0 training loss**, meaning optimization speed is irrelevant—***generalization* is all that matters**.
#### Rethinking Model Ensemble in Transfer-based Adversarial Attacks
**Huanran Chen**, Yichi Zhang, Yinpeng Dong, Jun Zhu
- [ICLR 2024](https://arxiv.org/abs/2303.09105) · [Blog](https://zhuanlan.zhihu.com/p/680197033) · [Video](https://www.bilibili.com/video/BV13W421N7mi/)

**3. Breaking Production VLMs:** By maintaining closeness, the optimizer successfully bypassed the defenses of commercial black-box models like **Google Gemini, GPT-4V, and Bard** with a **>95% attack success rate**.
#### How Robust is Google's Bard to Adversarial Image Attacks?
Yinpeng Dong, **Huanran Chen**, Jiawei Chen, Zhengwei Fang, Xiao Yang, Yichi Zhang, Yu Tian, Hang Su, Jun Zhu
- [NeurIPS Workshop 2023](https://arxiv.org/abs/2309.11751) · [Blog](https://zhuanlan.zhihu.com/p/2991362466) · [Video](https://www.bilibili.com/video/BV13W421N7mi/)

</details>


### Basin-like Loss Landscapes in Deep Learning

<details class="research-story" markdown="1">
<summary><strong>Read the full story: LLM Basins &amp; Landscape Visualizations</strong></summary>

While plotting empirical loss landscapes of large language models, I observed that they often settle into broad, flat "basins" rather than isolated minima. This geometry connects to how models preserve knowledge and resist perturbations.

<p align="center">
  <img src="/images/papers/basin.webp" width="80%" alt="Loss landscape cross-sections illustrating an LLM basin" loading="lazy" decoding="async">
  <br>
</p>

#### Unveiling the Basin-Like Loss Landscape in Large Language Models
**Huanran Chen**, Zeming Wei, Yao Huang, Yichi Zhang, Yinpeng Dong, Jun Zhu.

- **The Basin Phenomenon:** We discovered that LLMs exhibit remarkable parameter-space robustness, forming stable "basins" across diverse benchmarks (e.g., Math, Coding, Safety) and models (Llama 2/3, Mistral, Vicuna). This basin phenomenon is non-trivial: it gradually emerges during the training process and consistently widens as model capacity scales up from 0.5B to 14B parameters. Interestingly, anywhere within this basin, the model generates diverse but consistently correct (or safe) responses.
- **Implications for Fine-Tuning & Attacks:** By visualizing the loss landscape along the Supervised Fine-Tuning (SFT) direction, we provide a clear geometric explanation for both catastrophic forgetting and fine-tuning attacks (e.g., performing normally on standard tasks but generating harmful content on malicious queries).
- **Theoretical Grounding via Randomized Smoothing:** We mathematically proved that average-case robustness to Gaussian noise inherently bounds the performance degradation caused by worst-case perturbations, including SFT. Furthermore, we elegantly extended this theoretical guarantee to *any* known noise distribution by reducing the certified bound calculation to a fractional or 0-1 knapsack problem.
- **Pre-training Regularization:** We demonstrated that incorporating Gaussian noise during the pre-training phase effectively transfers to enhanced robustness during downstream SFT, offering a principled way to widen these safe basins.

- [ICLR 2026](https://arxiv.org/abs/2505.17646) · [Blog](https://zhuanlan.zhihu.com/p/1920616505151845374)

<br>

My first research project sparked my interest in the geometry of neural networks and the connection between optimization and generalization.

#### Bootstrap Generalization Ability from Loss Landscape Perspective
**Huanran Chen**, Shitong Shao, Ziyi Wang, Zirui Shang, Jin Chen, Xiaofeng Ji, Xinxiao Wu  

- Proposed a novel backbone, scheduler, and training paradigm specifically designed to encourage the flatness of local optima during optimization.
- Provided a unified explanation for various empirical tricks and regularizations strictly through the lens of loss landscapes.
- **Practical Recommendation:** Demonstrated that our ALRS method provides a fundamental boost to standard SGD, offering a highly recommended plug-and-play solution if you are heavily relying on vanilla SGD.

- [ECCV Workshop 2022](https://arxiv.org/abs/2209.08473) · [Blog](https://www.zhihu.com/question/638766873/answer/3358801861) · [Video](https://www.bilibili.com/video/BV13W421N7mi/)

</details>


### Diffusion Models and Robustness Certification

<details class="research-story" markdown="1">
<summary><strong>Read the full story: Generative Models &amp; Certifiable Robustness</strong></summary>

This line of work began during my undergraduate years. While studying diffusion models, I was struck by a fascinating counter-intuition: a purely generative model, trained solely to denoise, inherently contains all the conditional distribution information needed to perform discriminative tasks—without a single step of standard discriminative training.

#### Robust Classification via a Single Diffusion Model
**Huanran Chen**, Yinpeng Dong, Zhengyi Wang, Jun Zhu  

- **Paradigm Shift:** Proposed directly utilizing a single diffusion generative model as a robust discriminative classifier, completely bypassing adversarial training.
- **Empirical Validation:** Demonstrated the inherent robustness of the diffusion classifier against both out-of-distribution (O.O.D.) data and adversarial examples.
- **Theoretical Tools:** Derived the optimal solution for diffusion models, providing a rigorous mathematical tool for analyzing their behavior.
- **Efficient Inference:** Proposed Likelihood Maximization as an efficient approximate marginal inference method.

- [ICML 2024](https://arxiv.org/abs/2305.15241) · [Blog](https://zhuanlan.zhihu.com/p/675067562) · [Video](https://www.bilibili.com/video/BV1sk4y1S7pv/)

<br>

The empirical robustness result motivated a stricter question: can we obtain a useful certified guarantee? The key was to bypass otherwise intractable components of the diffusion classifier.

#### Diffusion Models are Certifiably Robust Classifiers
**Huanran Chen**, Yinpeng Dong, Shitong Shao, Zhongkai Hao, Xiao Yang, Hang Su, Jun Zhu  

- Derived two Evidence Lower Bounds (ELBOs) for log-likelihood on noisy data to construct new noised diffusion classifiers (enabling point-wise Lipschitz bounds).
- Obtained the analytical form of the gradient for diffusion classifiers, elegantly bypassing the intractable UNet Jacobian.
- Established three Lipschitzness and robustness lower bounds, providing rigorous point-wise certification.
- Achieved state-of-the-art certified robustness (e.g., 70.7% for an $\ell_2$ radius of 0.5), closing the gap to merely 20% from the empirical upper bound.

- [NeurIPS 2024](https://arxiv.org/abs/2402.02316) · [Blog 1](https://zhuanlan.zhihu.com/p/12592746504) · [Blog 2](https://zhuanlan.zhihu.com/p/690230490) · [Video](https://www.bilibili.com/video/BV1WhV2zRE2m/)

<br>

Later, I realized this theoretical framework wasn't limited to continuous image spaces or Gaussian noise. We could generalize the robustness guarantee to **any discrete noise distribution** in Large Language Models by reducing the randomized smoothing process to a classical knapsack problem.

#### Towards the Worst-case Robustness of Large Language Models
**Huanran Chen**, Zeming Wei, Yinpeng Dong, Hang Su, Jun Zhu.

- **Rigorous White-Box Evaluation:** Conducted white-box evaluations that strictly align tokens during optimization and inference. Existing LLM defenses, including adversarial training (AT), drop to 0% robustness under this evaluation.
- **The Knapsack Reduction:** To provide a lower bound on worst-case robustness, I focused on randomized smoothing. I reduced the calculation of certified robustness under *any* smoothing distribution to a fractal or 0-1 knapsack problem, providing a universal solver.
- **Kernel Superiority:** Theoretically proved that the uniform kernel (analogous to diffusion) strictly dominates the absorbing kernel (masked generation) in terms of robustness at the same accuracy level. Proved it is the best data-independent kernel without knowing data priors.
- **Mapping the Ceiling:** Derived a Bayesian error upper bound for the uniform kernel, mapping the theoretical ceiling of robust guarantees.
- **Symmetric Lemma:** Introduced a symmetric lemma to analyze the trading graph, enabling elegant proofs for properties like the relationship between certified robustness and vocabulary size.
- **Results:** Achieved a certified radius of 2.00 in $\ell_2$ (against a Bayesian upper bound of 2.10) and 6.57 in the suffix setting (where empirical research typically focuses on a suffix length of 20).

- [TMLR 2026](https://arxiv.org/abs/2501.19040) · [Blog](https://zhuanlan.zhihu.com/p/21266930786) · [Video](https://www.bilibili.com/video/BV1WhV2zRE2m/)

</details>



<span class='anchor' id='experience'></span>

## Academic Experience

- *2025–present*, PhD student at Tsinghua SAIL, advised by Prof. Jun Zhu
- *2025–present*, Top Seed Intern at ByteDance


<span class='anchor' id='projects'></span>

## Projects

I care about modular, readable, plug-and-play research code. My libraries include implementations of diffusion models such as EDM, DDIM, SDE, and DDPM; adversarial attacks such as SSA, CWA, and VMI; and defenses including adversarial training and DiffPure.

- [Awesome Physics of AI paper list](https://huanranchen.github.io/awesome-physics-of-ai/)
- [Nexus pretraining package](https://github.com/huanranchen/NexusPretraining)
- [Adversarial Attacks package](https://github.com/huanranchen/AdversarialAttacks)
- [Attacks on GPT-4 and Bard](https://github.com/thu-ml/Attack-Bard)
- [Adversarial Attacks on Object Detection](https://github.com/VDIGPKU/T-SEA)
- [Landscape Visualization](https://github.com/huanranchen/Visualize-Loss-Landscape)
- [LLM Landscape](https://github.com/huanranchen/LLMLandscape)


<span class='anchor' id='academic-service'></span>

## Academic Service

- Co-organizer: [FAI Seminar](https://www.fai-seminar.ac.cn/)
- Co-organizer: [X-AGI](https://www.x-agi.cc/)
- Journal Reviewer: T-PAMI, TMLR


## People

People whose work has shaped mine:

- Advisors and collaborators: [Jun Zhu](https://ml.cs.tsinghua.edu.cn/~jun/index.shtml), [Yinpeng Dong](https://ml.cs.tsinghua.edu.cn/~yinpeng/), [Jingzhao Zhang](https://iiis.tsinghua.edu.cn/en/People/Faculty/ZhangJingzhao.htm), [Hang Su](https://www.suhangss.me/)
- Role models: [Kaiyue Wen](https://whenwen.github.io/), [Jingfeng Wu](https://uuujf.github.io/)

The researchers listed as my role models have produced work that I deeply admire and have learned immensely from. My goal is to create research that is equally interesting, insightful and impactful—I aspire to follow in their footsteps.


<span class='anchor' id='personality'></span>
<span class='anchor' id='beyond-research'></span>

## Beyond Research

I'm an INTP 7w6, broadly curious about the world, the universe, and especially the science behind neural networks.

My second major interest is hiking. Physical landscapes often give me useful metaphors for optimizer trajectories and loss landscapes, but I mainly value the freedom of the outdoors and the people I meet there. I founded the THU CollegeAI Hiker community, where we organize weekly trips. If you'd like to join a hike or talk, feel free to add my WeChat: `ScientificML`.

When I'm not doing research or hiking, I read history—especially periods of rapid transformation such as the 魏晋南北朝, 五胡十六国, and 五代十国. My historical idol is 宇文泰; I admire his rationality, resilience, and strategic judgment under uncertainty.

In my daily life, I am not a materially driven person; different levels of material comfort feel largely the same to me. A simple lifestyle brings me the most peace and leaves more mental bandwidth for the things I truly care about. As proof, my favorite food is simply McDonald’s/KFC! That said, I am always open-minded and more than happy to experience new things and share new adventures with friends.


<span class='anchor' id='contact'></span>

## Contact

I truly believe that great ideas and improvements come from open discussions and debates in academia. If you have any thoughts, disagreements with my work, or fresh ideas you'd like to share, I'd be really grateful to hear from you.

If you've got any questions about my research or if you've tried reaching out through GitHub issues and haven't heard back, please don't hesitate to drop me an email. I’m always here to chat or help out in any way I can.

**If you are inclined to discuss publication or citation numbers, rely on numerical indicators to quantify individuals, or compare me to others, please refrain from contacting me. I am only interested in discussing intriguing problems and insights, not metrics.**

- Preferred: [huanran.chen@outlook.com](mailto:huanran.chen@outlook.com)
- Academic: [chenhr25@mails.tsinghua.edu.cn](mailto:chenhr25@mails.tsinghua.edu.cn)

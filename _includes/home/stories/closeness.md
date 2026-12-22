<h3 id="implicit-bias-of-closeness"><span aria-hidden="true">📝</span> Implicit Bias of Closeness</h3>

<details class="research-story" markdown="1">
<summary><strong>Read the full story: Closeness &amp; Generalization</strong></summary>

Generalization is my central problem in machine learning. In deep learning, I believe it is **deeply entangled with optimization**, rather than cleanly separable through the traditional bias-variance picture.

I have been greatly inspired by previous work on the relationship between sharpness and generalization. In recent years, I identified another implicit bias—which I term **closeness**—that strongly correlates with generalization across various settings.

<div id="closeness-demo" markdown="0">
  <img src="/images/papers/nexus/geometry_closeness.png" alt="From left to right, all three task minima move closer together and higher. At x = 0, pretraining loss stays at 1 while downstream loss falls." loading="lazy" decoding="async">
</div>
<script defer src="/assets/js/closeness.js"></script>

At the time, I was wondering: *Apart from sharpness, what else in the loss landscape might matter for generalization?* I spent quite a while just staring at plots like the one above. I had been looking at the shape of each curve. What eventually caught my eye was **how far apart their minima were**.

Watch the red star as you bring the three minima closer together. All three minima go *up*, yet the expected loss on an unseen task goes *down*! Meanwhile, the red and orange curves both move, but their average—the pretraining loss—stays exactly the same at *every* point.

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

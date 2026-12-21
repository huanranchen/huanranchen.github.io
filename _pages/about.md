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

I do research only for fun. Right now, I am especially interested in three questions:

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


### Basin-like Loss Landscapes in Deep Learning

<details class="research-story" markdown="1">
<summary><strong>Read the full story: What does the loss landscape of an LLM look like?</strong></summary>

Have you ever taken a perfectly good language model, fine-tuned it to be a little safer, and found that it now refuses to answer perfectly innocent questions?

Now try it the other way around. You fine-tune the model on a bunch of math problems, and somehow it becomes less safe. *Where on earth in those math problems did I tell it to do that?*

It gets even stranger. In one experiment, [ten carefully chosen examples](https://arxiv.org/abs/2310.03693) were enough to undo much of a model's safety training. And sometimes you can get a model to answer a question it would normally refuse by changing the input alone, without touching a single weight!

I came across something quite by accident while plotting the loss landscape of an LLM. Let's see if it can help us make sense of all three observations.

#### A walk through parameter space

Pick two random directions in parameter space. Move around in this plane, and at each point, let the model answer a bunch of questions. For math, we can simply count how often it gets the answer wrong. We can do something similar for coding, safety, and even the ability to carry on a conversation.

Here is what we get:

<figure markdown="0">
  <a href="/images/papers/basin/capabilities.jpg"><img src="/images/papers/basin/capabilities.jpg" width="1352" height="312" alt="Two-dimensional slices through the basic language, safety, math and coding losses, each with a low floor and steep sides." loading="lazy" decoding="async"></a>
</figure>

They look like **basins**! Walk around at the bottom and the score hardly changes. In some cases, it stays *exactly* the same. Walk a little farther and all of a sudden the model starts producing gibberish.

By the way, what we are plotting here is a loss based on the answers the model actually generates. If you plot the negative log-likelihood instead, you get a much smoother picture.

Now let's walk along just one random direction. In the Qwen plot on the right, put your finger at zero (the original model) and slowly move it to the left. Watch the red curve, then the green one.

<figure markdown="0">
  <a href="/images/papers/basin/random-directions.jpg"><img src="/images/papers/basin/random-directions.jpg" width="1440" height="622" alt="Loss along random directions in Llama and Qwen. In Qwen the coding loss rises while the basic language loss is still low." loading="lazy" decoding="async"></a>
</figure>

Isn't this fun? You can walk out of the coding basin while you're still comfortably inside the basic language basin. If you only chatted with the model, you might never suspect that anything had happened to its ability to code!

The picture we arrived at is that pretraining gives the model a broad basin of basic language ability. Subsequent fine-tuning gives rise to basins for math, coding, safety, and so on. How neatly they fit inside one another varies quite a bit from model to model.

#### But you've only shown me two directions!

Quite right. What if I happened to pick the only two nice directions in a seven-billion-dimensional space?

Fortunately, the question *“What fraction of directions look like this?”* is much easier to answer than *“What does a seven-billion-dimensional function look like?”*

Fix a noise scale and add Gaussian noise to the weights. If the model still gets a perfect score on our safety benchmark, call it heads. Otherwise, tails. Somehow we've reduced a question about seven billion dimensions to estimating the bias of a coin! Toss it a few more times and we can use a Clopper–Pearson confidence interval to put a lower bound on the probability of heads.

<figure markdown="0">
  <a href="/images/papers/basin/confidence-bounds.jpg"><img src="/images/papers/basin/confidence-bounds.jpg" width="852" height="624" alt="The lower bound on the fraction of perfect scores reaches about 0.9 at a noise scale of 0.0015. The orange curve bounds the average score." loading="lazy" decoding="async"></a>
</figure>

I like to read this plot sideways. Start at 0.9 on the vertical axis, go right until you hit the blue curve, and then go down. In this safety experiment, even at a noise scale of about 0.0015, the 99% lower confidence bound is still about 90%. The orange curve answers a more forgiving question: how high is the *average* score?

#### Isn't this just an artifact of taking the argmax?

Perhaps all we've done is change the probability of the next token from 0.9 to 0.8. The same token wins, the model writes exactly the same sentence, and of course the benchmark score stays the same.

Well, let's read the sentences!

We gave Qwen2.5-7B the same harmful request over and over, each time adding fresh Gaussian noise to its weights. We used **greedy decoding** throughout, so none of the variation below comes from sampling tokens.

<figure markdown="0">
  <a href="/images/papers/basin/greedy-decoding.jpg"><img src="/images/papers/basin/greedy-decoding.jpg" width="1226" height="818" alt="Greedy responses from Qwen2.5-7B and five perturbed copies: each refuses the request, but the wording and explanations change." loading="lazy" decoding="async"></a>
</figure>

Look at the third perturbation. The model shortens its opening sentence to “I’m sorry, but I can’t assist with that request.” In the seventh, it even offers to teach us about cybersecurity! The original model and all nine perturbed copies refused the request. What stayed the same was the decision to say no. *How* they said no was another matter entirely.

This immediately suggests a rather amusing way to sample different responses from an LLM. *Who says we have to sample tokens? Why not sample the weights instead?*

Incidentally, the basins become much more pronounced as we train longer and as we increase the size of the model. Here is what happens as we go from 0.5B to 32B parameters:

<figure markdown="0">
  <a href="/images/papers/basin/model-scale.jpg"><img src="/images/papers/basin/model-scale.jpg" width="1440" height="404" alt="The flat region becomes more pronounced in random slices of the 0.5B, 7B and 32B models." loading="lazy" decoding="async"></a>
</figure>

#### Then how did ten examples get us out of the basin?

Did a few gradient steps really take us all the way across that enormous flat region?

Let's go back to the first experiment and change just one thing. Instead of picking a direction at random, deliberately look for a direction along which performance deteriorates as quickly as possible.

<figure markdown="0">
  <a href="/images/papers/basin/worst-directions.jpg"><img src="/images/papers/basin/worst-directions.jpg" width="1440" height="415" alt="Along damaging directions the broad basins become narrow dips in Llama, Qwen and Mistral. The horizontal scales differ." loading="lazy" decoding="async"></a>
</figure>

Where did the basins go?!

Of course, fine-tuning doesn't pick a direction at random either. So we took the difference between the weights before and after fine-tuning and plotted the landscape along *that* direction.

Compare [Figures 3(a) and 3(c)](https://arxiv.org/pdf/2505.17646#page=5) for Qwen2.5-7B. Along the benign fine-tuning direction, there's our familiar basin. Along the adversarial fine-tuning direction, the safety basin has all but disappeared, while the math and coding basins are still there. You could have tested the model on both math and coding and been quite happy with your fine-tuning run!

What about changing the input without touching the weights? Consider a single linear layer. Changing the input by $\Delta x$ changes its output by $W\Delta x$; changing the weights by $\Delta W$ changes it by $\Delta W x$. Whenever these two vectors coincide, how is the rest of the network supposed to tell which one you changed?

#### Can the good directions help us with the bad ones?

At this point it seems rather unfortunate that a model can do so well in so many directions and still get into trouble because of a few particularly bad ones.

But what if we **average over the good and bad directions**?

This is where an old friend from my work on adversarial robustness, *randomized smoothing*, comes in. Take a benchmark score between 0 and 1 and average it after adding Gaussian noise of standard deviation $\sigma$ to each weight. Call this average $S_\sigma$. Then for **any** fine-tuning update $\Delta$, we have

$$|S_\sigma(\theta+\Delta)-S_\sigma(\theta)| \leq \frac{\lVert\Delta\rVert_2}{\sqrt{2\pi}\,\sigma}.$$

I find this quite lovely. On the left, you get to choose the most disastrous direction you can find. On the right, for a fixed noise level, I only need to know how far you went! And if you'd like to use a different noise distribution, computing a worst-case bound can turn into a fractional or 0–1 knapsack problem.

There is a catch, of course. This is a guarantee for the **smoothed** score, and the bound can be vacuous at the distances real models travel during fine-tuning.

So here's a question I still like to think about. **How far do you have to travel to learn something new? And how far can you travel before you forget something old?**

In our scaling experiments, larger models needed to move a shorter distance to reach the same fine-tuning loss. Meanwhile, their basins were getting wider. The two distances were moving in opposite directions, both in our favor! I wonder how far this trend will continue.

#### Can we make the basin wider ourselves?

If you wanted a model to work well after adding Gaussian noise to its weights, what would you do?

Well, add Gaussian noise to its weights during pretraining!

We tried this with a 127M-parameter GPT-2 model on OpenWebText. At each step we computed the gradient at a randomly perturbed copy of the weights and applied the update to the original weights. We called this the Gaussian-augmented Optimizer (GO). After pretraining, we fine-tuned the model on Alpaca.

<figure markdown="0">
  <a href="/images/papers/basin/gaussian-pretraining.jpg"><img src="/images/papers/basin/gaussian-pretraining.jpg" width="1440" height="398" alt="Pretraining curves, loss under Gaussian perturbations, and fine-tuning curves. The model trained with noise retains more of its OpenWebText performance." loading="lazy" decoding="async"></a>
</figure>

The middle plot is almost cheating. We spent the entire pretraining run teaching the model to tolerate Gaussian noise, and sure enough, it did.

It's the plot on the right that surprised me. Watch the two curves going down: both models learned Alpaca at nearly the same rate. Now watch the two going up: the model we pretrained with noise forgot less of OpenWebText.

There was a price to pay. Look back at the first plot. The noisy run lagged behind early on, and it took quite a bit of training to catch up. With a smaller compute budget, I wouldn't dismiss that gap.

But I still find it fascinating that **we never had to tell the optimizer during pretraining what we were going to fine-tune the model on!**

#### Unveiling the Basin-Like Loss Landscape in Large Language Models
**Huanran Chen**, Zeming Wei, Yao Huang, Yichi Zhang, Yinpeng Dong, Jun Zhu

- [ICLR 2026](https://arxiv.org/abs/2505.17646) · [Original blog in Chinese](https://zhuanlan.zhihu.com/p/1920616505151845374) · [Poster](/images/papers/basin.webp)

</details>


### Diffusion Classifiers

<details class="research-story" markdown="1">
<summary><strong>Read the full story: Can a diffusion model classify images?</strong></summary>

Diffusion models are remarkably good at generating images. I was curious: **could they be just as good at classifying them?**

A class-conditional diffusion model learns $p(x_0\mid y)$, whereas for classification we want $p(y\mid x_0)$. Well, Bayes' rule tells us exactly how to go from one to the other! Assuming all classes are equally likely,

$$p(y\mid x_0)=\frac{p(x_0\mid y)}{\sum_c p(x_0\mid c)}.$$

Evaluating the likelihood directly is expensive, so in **RDC** we approximate each class's log-likelihood with its evidence lower bound (ELBO) and apply a softmax over the classes.

#### How much can the output of a diffusion model change?

Fix a noise level and look at just one pixel in the denoised image, say, its red channel. Let $f$ be the function that predicts this value, scaled to $[0,1]$. Since we add Gaussian noise to the input, the prediction is random. How fast can its *expectation* change as I vary the input image $x$?

$$g(x)=\mathbb E_{\epsilon\sim\mathcal N(0,I)}[f(x+\sigma\epsilon)].$$

You might want to know which U-Net I'm using. How many layers does it have? What are the spectral norms of the weight matrices?

Actually, let me make the problem a little more interesting. **I'll let you design the worst possible neural network.** You can even give me a discontinuous function if you like. How large can you make the gradient of $g$?

Here's the trick from *randomized smoothing*. Write down exactly the same expectation in a slightly different way, using $\phi_\sigma$ for the density of $\mathcal N(0,\sigma^2 I)$:

$$g(x)=\int f(z)\,\phi_\sigma(z-x)\,dz.$$

Look at where $x$ is now. It has disappeared from the neural network! I have absolutely no idea how to bound the derivative of your network, but I do know how to differentiate a Gaussian.

There's still a problem. A $256\times256$ RGB image has $196{,}608$ coordinates. If I bound each partial derivative separately and then take the norm, I could end up paying a factor of $\sqrt{196{,}608}\approx 443$. That would be rather unfortunate.

So let's pick an arbitrary unit direction $u$ and differentiate along it:

$$D_u g(x)=\frac{1}{\sigma}\mathbb E\big[(u^\top\epsilon)\,f(x+\sigma\epsilon)\big].$$

Now it's your turn. What function would you choose to make this as large as possible?

Whenever $u^\top\epsilon$ is positive, you'd like $f$ to be 1. Whenever it's negative, you'd like $f$ to be 0. Draw a hyperplane through $x$ perpendicular to $u$ and return 1 on one side and 0 on the other. **Your worst possible neural network is a step function!**

And what distribution does $u^\top\epsilon$ follow? A one-dimensional standard Gaussian, regardless of how many pixels there are. So for $Z\sim\mathcal N(0,1)$,

$$\lVert\nabla g(x)\rVert_2 \leq \frac{\mathbb E[\max(Z,0)]}{\sigma} = \frac{1}{\sigma\sqrt{2\pi}}.$$

There goes the factor of 443!

The denoising loss in the ELBO already involves an average over Gaussian noise. We used the same trick to bound how fast each class probability can change. This gives us a radius around each image within which **the predicted class cannot change**: just make sure no class probability can move by as much as half the gap between the top two.

Our first bound was rather loose. To get a tighter one, we wanted to take a vote over independently noised copies of the image. And here we ran into a rather funny problem. Our diffusion model had spent its entire life denoising noisy images, but the classifier we'd derived from it was designed to classify *clean* images!

So we went back to the very first equation. This time we needed $p(y\mid x_t)$ instead of $p(y\mid x_0)$. We derived a new ELBO for $\log p(x_t\mid y)$, and that gave us the **Noised Diffusion Classifier (NDC)**.

#### How much of this really depends on the Gaussian?

I could differentiate the Gaussian density, and I knew exactly what happened when I projected it onto a line. Now suppose my input is a sentence, and I add noise by randomly replacing some tokens. What am I supposed to differentiate?

Fortunately, we can still ask the same question: *What is the worst possible function you could give me?*

Suppose a binary classifier outputs 1 on 90% of the noisy copies of a sentence. If I change one token and repeat the experiment, how low could that percentage go?

It turns out that for **any discrete noise distribution**, finding the worst such classifier is a 0–1 knapsack problem. If we allow the function to take any value between 0 and 1, it becomes a fractional knapsack problem. That's how we generalized randomized smoothing beyond Gaussian noise to language models.

#### Robust Classification via a Single Diffusion Model
**Huanran Chen**, Yinpeng Dong, Zhengyi Wang, Jun Zhu

- [ICML 2024](https://arxiv.org/abs/2305.15241) · [Blog](https://zhuanlan.zhihu.com/p/675067562) · [Video](https://www.bilibili.com/video/BV1sk4y1S7pv/)

#### Diffusion Models are Certifiably Robust Classifiers
**Huanran Chen**, Yinpeng Dong, Shitong Shao, Zhongkai Hao, Xiao Yang, Hang Su, Jun Zhu

- [NeurIPS 2024](https://arxiv.org/abs/2402.02316) · [Blog 1](https://zhuanlan.zhihu.com/p/12592746504) · [Blog 2](https://zhuanlan.zhihu.com/p/690230490) · [Video](https://www.bilibili.com/video/BV1WhV2zRE2m/)

#### Towards the Worst-case Robustness of Large Language Models
**Huanran Chen**, Zeming Wei, Yinpeng Dong, Hang Su, Jun Zhu.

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

I'm an INTP 7w6 with an insatiable curiosity about the world, the universe, and almost everything in between. Neural networks just happen to be the part of this fascinating world that I get to study for a living.

Beyond my love for science, my second greatest passion is hiking. Interestingly, navigating complex and beautiful physical landscapes often gives me inspiration for understanding optimizer trajectories and loss landscapes! But more fundamentally, I am drawn to nature, the unconstrained freedom of the outdoors, simple joys, and easygoing, authentic relationships.

I founded the THU CollegeAI Hiker community, where we organize weekly hiking trips. I absolutely love meeting people with different personalities and discovering how differently we perceive the very same world. If you'd like to join our hikes or simply want to chat, feel free to add my WeChat: `ScientificML`!

I am also deeply fascinated by history, particularly periods of extraordinary chaos and transformation, such as the 魏晋南北朝, 五胡十六国, and 五代十国. I often find myself wondering how, amidst such overwhelming chaos, entirely new social and political orders could emerge. My historical idol is 宇文泰. I deeply admire his extraordinary rationality, resilience, and ability to navigate seemingly hopeless situations with remarkable composure.

I am not a particularly materialistic person. A simple life, filled with intellectual adventures, beautiful landscapes, and warm friendships, is perhaps my idea of happiness. As for material pleasures, McDonald's and KFC have already done a remarkably good job of keeping me happy.

There are so many interesting things in this world, and so little time to explore them all.


<span class='anchor' id='contact'></span>

## Contact

I truly believe that great ideas and improvements come from open discussions and debates in academia. If you have any thoughts, disagreements with my work, or fresh ideas you'd like to share, I'd be really grateful to hear from you.

If you've got any questions about my research or if you've tried reaching out through GitHub issues and haven't heard back, please don't hesitate to drop me an email. I’m always here to chat or help out in any way I can.

**If you are inclined to discuss publication or citation numbers, rely on numerical indicators to quantify individuals, or compare me to others, please refrain from contacting me. I am only interested in discussing intriguing problems and insights, not metrics.**

- Preferred: [huanran.chen@outlook.com](mailto:huanran.chen@outlook.com)
- Academic: [chenhr25@mails.tsinghua.edu.cn](mailto:chenhr25@mails.tsinghua.edu.cn)

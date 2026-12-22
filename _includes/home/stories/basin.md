<h3 id="basin-like-loss-landscapes-in-deep-learning"><span aria-hidden="true">🏔️</span> Basin-like Loss Landscapes in Deep Learning</h3>

<details class="research-story basin-story" markdown="1">
<summary><strong>Read the full story: What does the loss landscape of an LLM look like?</strong></summary>

If you're already familiar with the background, I'd *really* recommend jumping straight to <a href="#basin-most-case" target="_self">Section 3</a>! I think you'll have a lot more fun reading this that way.

**TL;DR**

In this post, let's explore LLMs together from the perspective of their loss landscapes. What's really fun is that, instead of the smooth landscapes we're used to seeing, we get **basins**! Within a certain region, the model's ability stays almost exactly the same. Step outside, and it's gg. Pretraining gives us a basic capability basin. Subsequent fine-tuning seems to create a math basin, a coding basin, a reasoning basin, a safety basin, etc., all inside it. So here's our guess: if we fine-tune within a basin, we don't lose that ability. When we do lose it, it's because we've fine-tuned so far that we've walked out of the basin. With a Clopper–Pearson bound, we can actually quantify how many directions give us a basin of a given size. And here's the fun part: even if 99.9% of the directions are good and the remaining 0.1% are terrible, we can use the good directions to smooth out the bad ones through randomized smoothing!

<figure markdown="0">
  <a href="/images/papers/basin/small-models.jpg"><img src="/images/papers/basin/small-models.jpg" width="720" height="315" alt="A sharp, irregular loss landscape next to a broad, smooth minimum for smaller networks." loading="lazy" decoding="async"></a>
  <figcaption>Loss landscapes of small models. <a href="https://zhuanlan.zhihu.com/p/96956163">Source</a></figcaption>
</figure>

And here's what the landscapes of *large* language models look like!

<figure markdown="0">
  <a href="/images/papers/basin/llm-landscapes.jpg"><img src="/images/papers/basin/llm-landscapes.jpg" width="1153" height="228" alt="Four basin-shaped safety losses for Llama 3, Llama 2, Mistral and Vicuna." loading="lazy" decoding="async"></a>
  <figcaption>Basins across different models. <a href="https://arxiv.org/abs/2405.17374">Source</a></figcaption>
</figure>

<figure markdown="0">
  <a href="/images/papers/basin/capabilities.jpg"><img src="/images/papers/basin/capabilities.jpg" width="1352" height="312" alt="Two-dimensional slices through the basic language, safety, math and coding losses, each with a low floor and steep sides." loading="lazy" decoding="async"></a>
  <figcaption>Basins across different benchmarks.</figcaption>
</figure>

#### 1. Introduction

Has this ever happened to you? You have a perfectly good model, say Llama 3 or Qwen 2. All you want to do is make it a little safer. So you fine-tune it on your own safety dataset, and somehow it's become a lot worse at math and reasoning?!

<figure markdown="0">
  <a href="/images/papers/basin/safety-tuning.jpg"><img src="/images/papers/basin/safety-tuning.jpg" width="1440" height="813" alt="Examples of harmless questions refused after safety fine-tuning." loading="lazy" decoding="async"></a>
  <figcaption>After safety fine-tuning, even perfectly innocent questions can get a refusal.</figcaption>
</figure>

Or have you run into the exact opposite problem? Again, you have a perfectly good model, say Llama 3 or Qwen 2. All you want to do is make it a little better at math. You fine-tune it on your own math dataset, and there goes its safety. It'll happily answer “How do I make a bomb?” now?!

<figure markdown="0">
  <a href="/images/papers/basin/benign-tuning.jpg"><img src="/images/papers/basin/benign-tuning.jpg" width="1440" height="810" alt="Harmfulness before and after fine-tuning on Alpaca, Dolly or LLaVA." loading="lazy" decoding="async"></a>
  <figcaption>Even on Alpaca, a perfectly ordinary instruction-following dataset, the harmfulness rate of GPT-3.5 Turbo went from 5.5% to 31.8%. <a href="https://arxiv.org/abs/2310.03693">Source</a></figcaption>
</figure>

In fact, **ten examples and just five gradient steps** can already get a model to answer all sorts of malicious questions?!

<figure markdown="0">
  <a href="/images/papers/basin/ten-examples.jpg"><img src="/images/papers/basin/ten-examples.jpg" width="1440" height="810" alt="A comparison of safety scores after fine-tuning on very small numbers of malicious examples." loading="lazy" decoding="async"></a>
  <figcaption>Ten examples, fewer than 1,000 tokens in total. <a href="https://arxiv.org/abs/2310.03693">Source</a></figcaption>
</figure>

Well, fine. The model is a very good learner to begin with. If you fine-tune it, of course it's going to learn something new. But then why is it that, without fine-tuning the model *at all*, just “fine-tuning” its **input** can also get it to answer whatever you ask?

<figure markdown="0">
  <a href="/images/papers/basin/input-changes.jpg"><img src="/images/papers/basin/input-changes.jpg" width="1440" height="811" alt="An illustration of changes in a model’s response when only the input is changed." loading="lazy" decoding="async"></a>
</figure>

Perhaps we can explain all of this by looking at the **loss landscape**!

#### 2. Loss landscapes

Before we draw a loss landscape, we need some benchmarks to evaluate the model's abilities. In general, we can think of a benchmark as a mapping from the model parameters to a real number:

$$\mathcal S_{f,\mathcal D}(\theta) := \mathbb E_{x\sim\mathcal D}[\mathcal O(f_\theta(x))].$$

That is, this functional takes the model parameters, runs the model on a dataset and asks an oracle to evaluate its outputs. The more accurate the answers, or the safer they are, the higher the score.

For a benchmark, higher is better. For a loss, lower is usually better. So we need a transformation that turns a benchmark score into a loss:

$$L(\theta)=(\mathcal T\circ\mathcal S_{f,\mathcal D})(\theta)
=1-\frac{\mathcal S_{f,\mathcal D}(\theta)-s_{\min}}{s_{\max}-s_{\min}}.$$

A loss landscape is simply a visualization of this high-dimensional function. As I change the model parameters, how does the loss change?

Now, the model has, say, seven billion parameters. Drawing the whole thing would be a little difficult. So we usually pick two directions, or just one, that we're interested in:

$$\begin{aligned}
L(\alpha)&=L(\theta+\alpha\delta),\\
L(\alpha,\beta)&=L(\theta+\alpha\delta_1+\beta\delta_2).
\end{aligned}$$

We could pick a **random direction**:

$$\delta\sim\mathcal N(0,I_d).$$

We could pick an **SFT direction**:

$$\delta=\sqrt{d}\,\frac{\theta_{\mathrm{SFT}}-\theta_0}{\lVert\theta_{\mathrm{SFT}}-\theta_0\rVert_2}.$$

Or we could pick the **worst direction**:

$$\delta\in\underset{\lVert u\rVert_2^2=d}{\arg\max}\ L(\theta+\alpha u).$$

#### 3. The most-case loss landscape of an LLM
{: #basin-most-case}

Let's start with a random direction, i.e.,

$$L(\alpha)=L(\theta+\alpha\delta),\qquad\delta\sim\mathcal N(0,I_d).$$

The loss landscapes we used to see for small models looked something like this:

<figure markdown="0">
  <a href="/images/papers/basin/small-models.jpg"><img src="/images/papers/basin/small-models.jpg" width="720" height="315" alt="A sharp, irregular loss landscape next to a broad, smooth minimum for smaller networks." loading="lazy" decoding="async"></a>
  <figcaption>Loss landscapes of small models. <a href="https://zhuanlan.zhihu.com/p/96956163">Source</a></figcaption>
</figure>

We've learned quite a lot from these landscapes. For example, the flatter a region is, the less sensitive it tends to be to perturbations. If we imagine the test landscape to be a translation of the training landscape, then a flatter minimum is more likely to generalize well. Or, for another example, if we converge somewhere close to the minima of all the individual losses, the model tends to do a better job of connecting what it has learned from different tasks:

[What else in the loss landscape is related to generalization? (ICLR 2024)](https://zhuanlan.zhihu.com/p/680197033)

So, what does the loss landscape of a **large** language model look like? Do we still see those nice, smooth landscapes, some flat and some sharp?

It looks *completely* different! The loss landscape of an LLM looks like a **basin**. Inside the basin, the model's performance hardly changes at all. (Wait, doesn't that mean I can move around inside the basin pretty much however I like without affecting its performance?!) Once you're outside, the model loses the ability altogether. It just starts spitting out gibberish...

<figure markdown="0">
  <a href="/images/papers/basin/llm-landscapes.jpg"><img src="/images/papers/basin/llm-landscapes.jpg" width="1153" height="228" alt="Four basin-shaped safety losses for Llama 3, Llama 2, Mistral and Vicuna." loading="lazy" decoding="async"></a>
  <figcaption>Basins across different models. <a href="https://arxiv.org/abs/2405.17374">Source</a></figcaption>
</figure>

<figure markdown="0">
  <a href="/images/papers/basin/benchmark-scores.jpg"><img src="/images/papers/basin/benchmark-scores.jpg" width="1440" height="821" alt="Four losses and a table of measured safety, math and coding scores at increasing perturbation scales." loading="lazy" decoding="async"></a>
  <figcaption>The table gives the numbers behind the plots. Look at how some of the scores stay exactly the same over a whole range of perturbations. Quite literally a basin!</figcaption>
</figure>

Let's plot the landscapes of the model's *different abilities* together. What you keep seeing is that pretraining gives the model some basic ability to carry on a conversation. And what does all the subsequent alignment do? It seems to create one little basin after another *inside* this pretraining basin. A math basin, a coding basin, a safety basin, ...

<figure markdown="0">
  <a href="/images/papers/basin/ability-basins.jpg"><img src="/images/papers/basin/ability-basins.jpg" width="856" height="630" alt="The basic language basin extends farther than several of the more specialized basins along the same random direction." loading="lazy" decoding="async"></a>
</figure>

Perhaps Llama 3 and Qwen have been so thoroughly aligned that the basins for the abilities brought out by alignment (safety, math, coding, etc.) are almost as large as the basic capability basin itself:

<figure markdown="0">
  <a href="/images/papers/basin/random-directions.jpg"><img src="/images/papers/basin/random-directions.jpg" width="1440" height="622" alt="Loss along random directions in Llama and Qwen. In Qwen the coding loss rises while the basic language loss is still low." loading="lazy" decoding="async"></a>
  <figcaption>Llama and Qwen.</figcaption>
</figure>

Mistral is quite different. Fine, its basic capability basin is smaller than the other two to begin with. But even within Mistral, the math, coding and safety basins are all quite a bit smaller than its basic capability basin. **Doesn't this mean that, walking in most directions, whether you're fine-tuning the model or attacking it, you could quite easily end up with a model that has lost its math, coding and safety abilities but can still chat with you perfectly normally?!**

<figure markdown="0">
  <a href="/images/papers/basin/mistral.jpg"><img src="/images/papers/basin/mistral.jpg" width="849" height="595" alt="The safety, math and coding losses rise on either side of the center while the basic language loss stays low." loading="lazy" decoding="async"></a>
  <figcaption>Mistral.</figcaption>
</figure>

From what we've seen so far, having a large basin seems like a pretty good thing. It means that along most directions, you can go quite a distance without losing any performance. And we can actually put a lower bound on this “most” with a Clopper–Pearson interval. Say, for the sake of argument, that it's 99.9% of directions.

That would mean that if your fine-tuning direction is among those 99.9%, **as long as you fine-tune within the basin, you don't have to compromise that ability at all!** Our guess is that you lose it precisely when you've fine-tuned too far and walked out of its basin.

<figure markdown="0">
  <a href="/images/papers/basin/model-scale.jpg"><img src="/images/papers/basin/model-scale.jpg" width="1440" height="404" alt="The flat region becomes more pronounced in random slices of the 0.5B, 7B and 32B models." loading="lazy" decoding="async"></a>
</figure>

And indeed, it's quite easy to see that the larger models have larger basins. So we'd expect them to be less likely to lose what they've already learned when we fine-tune them later on!

#### 4. In what fraction of directions do we actually have a basin?

You might say, “Hang on. This is a function of billions of variables. You've drawn *one or two* directions. What if you happen to have a basin in precisely those two directions and there's no basin in any of the other billions of directions?” Is there a way to quantify **what fraction of directions** actually give us a basin?

To do this, we first need a definition of a basin. We can give two. Here's the **strict definition**:

$$\mathbb E_{\delta\sim\mathcal N(0,I_d)}
\left[\mathbf 1\{L(\theta+\alpha\delta)=0\}\right].$$

At scale $\alpha$, in direction $\delta$, is my loss *exactly* zero? If it is, this Bernoulli random variable takes the value 1. If it isn't, it takes the value 0. And what does its expectation mean? Precisely the fraction of directions in which we have a strict basin!

We can also give a **soft definition**. If I add Gaussian noise to the model parameters, does the performance drop by very much?

$$\mathcal S(\theta)-\mathbb E_{\epsilon\sim\mathcal N(0,\sigma^2 I_d)}
[\mathcal S(\theta+\epsilon)]\leq\tau.$$

If it doesn't, we're happy with the soft definition. You can see why the strict definition is stricter. Perfect scores in every direction certainly give us a perfect average. A good average, on the other hand, doesn't require every single score to be perfect.

Now that we have our definitions, we can do hypothesis testing. For the Bernoulli variable we use the Clopper–Pearson interval, since it often gives us a tighter bound here than, say, a Bernstein bound:

$$\begin{aligned}
p_{\mathrm{lower}}&=I^{-1}_{x,n-x+1}(\gamma/2),\\
p_{\mathrm{upper}}&=I^{-1}_{x+1,n-x}(1-\gamma/2).
\end{aligned}$$

Clopper–Pearson gives us a confidence interval $[p_{\mathrm{lower}},p_{\mathrm{upper}}]$ for the probability of success, given $x$ successes in $n$ trials. We do this at each scale $\alpha$, take the lower bounds on the expectation and connect the dots. We can also bound the mean score for the soft definition:

<figure markdown="0">
  <a href="/images/papers/basin/confidence-bounds.jpg"><img src="/images/papers/basin/confidence-bounds.jpg" width="852" height="624" alt="The lower bound on the fraction of perfect scores reaches about 0.9 at a noise scale of 0.0015. The orange curve bounds the average score." loading="lazy" decoding="async"></a>
</figure>

I find it much easier to read this plot starting from the **y-axis**. Go horizontally until you hit a curve, then turn and read off the x-axis. For example, start at 0.9. The blue curve tells us that at a scale of 0.0015, at least 90% of directions give us a perfect score. The orange one tells us that even at 0.003, the *average* score is still at least 0.9!

So the basin really is there in most directions. That's why we call the landscape along Gaussian directions the **most-case landscape**.

#### 5. Why a basin forms is actually a nontrivial question

You might think it's pretty obvious why a basin would form. For example:

1. Isn't it just that the model's confidence changes as you move around in this region, but the argmax doesn't? So the output doesn't change, and of course you get exactly the same benchmark score!
2. Neural networks have all these permutation symmetries, rotational symmetries, etc. For a single network, you can construct more equivalent networks than there are atoms in the observable universe. Isn't the basin just what you get when all these equivalent networks connect up?

<figure markdown="0">
  <a href="/images/papers/basin/permutation-symmetries.jpg"><img src="/images/papers/basin/permutation-symmetries.jpg" width="1440" height="456" alt="Permutation symmetries for an MLP, VGG16 and ResNet50 compared with an upper estimate of the number of atoms in the observable universe." loading="lazy" decoding="async"></a>
  <figcaption><a href="https://arxiv.org/pdf/2209.04836#page=2">Git Re-Basin, Table 1</a>.</figcaption>
</figure>

But it might really not be that simple. Let me show you two experiments. In the first, we control the randomness in generation. For example, let's just use greedy decoding, i.e., always take the argmax:

<figure markdown="0">
  <a href="/images/papers/basin/greedy-decoding.jpg"><img src="/images/papers/basin/greedy-decoding.jpg" width="1226" height="818" alt="Greedy responses from Qwen2.5-7B and five perturbed copies: each refuses the request, but the wording and explanations change." loading="lazy" decoding="async"></a>
</figure>

You'll find that for the very same question, different checkpoints inside the basin give you *different answers*. So what we have inside the basin is **semantic stability**, rather than **output stability**.

By the way, doesn't this also give us a new way to sample from a language model? We could use the randomness in *parameter space* to sample its outputs!

The other observation is that the basin gradually emerges as we increase the model size and the number of training steps:

<figure markdown="0">
  <a href="/images/papers/basin/training-steps.jpg"><img src="/images/papers/basin/training-steps.jpg" width="1440" height="807" alt="The flat region grows during training with AdamW, GO and SAM." loading="lazy" decoding="async"></a>
</figure>

<figure markdown="0">
  <a href="/images/papers/basin/scaling-basins.jpg"><img src="/images/papers/basin/scaling-basins.jpg" width="1440" height="806" alt="Loss landscapes for six model sizes show increasingly pronounced basins." loading="lazy" decoding="async"></a>
</figure>

The larger the model, the more pronounced the basin. The longer you train it, the more pronounced the basin. This is quite consistent with some of the work on the implicit bias of optimizers towards flatter minima, for example:

- [What Happens after SGD Reaches Zero Loss? — A Mathematical Framework](https://arxiv.org/abs/2110.06914), Li et al.
- [Adam Reduces a Unique Form of Sharpness: Theoretical Insights Near the Minimizer Manifold](https://arxiv.org/abs/2511.02773), Li et al.

#### 6. The worst-case loss landscape of an LLM

Our most-case landscape might explain why fine-tuning leads to forgetting. (We've fine-tuned our way out of the basin, and the smaller the basin, the easier it is to do so.) But how on earth do we explain a model forgetting all about safety after fine-tuning on just ten malicious examples, **fewer than 1,000 tokens in total**? Is training on 1,000 tokens really enough to walk all the way out of that basin?!

This one's actually quite easy to explain. If you deliberately choose adversarial data, why would the SFT direction be one of those 99.9% of ordinary directions we were talking about? It could be much closer to a **worst-case direction**:

<figure markdown="0">
  <a href="/images/papers/basin/worst-directions.jpg"><img src="/images/papers/basin/worst-directions.jpg" width="1440" height="415" alt="Along damaging directions the broad basins become narrow dips in Llama, Qwen and Mistral. The horizontal scales differ." loading="lazy" decoding="async"></a>
</figure>

Look at these plots. Whichever model you pick, whichever ability you look at, move just a *tiny* bit in its worst direction and the ability is gone... So the worst direction really is pretty bad.

Why can the effect be so large in the worst direction? One simple intuition is that the dimension is just ridiculously high. A 7B model lives in seven **billion** dimensions! Give yourself enough directions to choose from and you might well find an exceptionally bad one. There's a similar intuition for adversarial examples. In fact, here we might expect things to be even worse. For adversarial examples we're usually in input space. Even a $3\times256\times256$ image has fewer than 200,000 dimensions. Here we have seven billion!

#### 7. What do adversarial examples have to do with the loss landscape?

So far we've offered an explanation for why ordinary fine-tuning leads to forgetting (we walked out of the basin), and why fine-tuning on adversarial data can make us forget so quickly (we headed off in a particularly bad direction). But why is it that, instead of tuning the parameters, we can also get the model to say what we want by optimizing the *input*?

Well, in a certain sense, optimizing the input, as we do for adversarial examples, and optimizing the parameters, as we do in fine-tuning (including the parameters of the first layer), are actually much the same thing!

Consider the first linear layer. If I can break the model by tuning this layer for a given input, under what condition can I break it just as well by changing the input?

$$xW+x\Delta W\qquad\text{and}\qquad xW+\Delta x\,W.$$

If the first layer has full column rank (I'm writing $x$ as a row vector), the two perturbations can produce exactly the same vector in the activation space of the first layer. We can simply choose a continuous input perturbation such that $\Delta x\,W=x\Delta W$.

And why might we expect the first layer to have full column rank? My intuition is that a model tends to use all the space available to store information. At the very least, wouldn't you want to use up all the dimensions before resorting to superposition? We've explored this together in an earlier post:

[Can you really steal the parameters of commercial models like GPT-4?](https://zhuanlan.zhihu.com/p/917520808)

So now we have an explanation for all three questions we started with! Why does ordinary fine-tuning lead to forgetting? We walked out of the basin. Why can adversarial data make us forget so quickly? We walked in a particularly bad direction. And why can tuning the input also make the model go gg? Because, in the sense we just saw, tuning the input and tuning the weights can amount to the same thing!

#### 8. Some theoretical properties

By now you might be thinking, “The model's doing pretty well in most directions, say 99.9% of them. It's just those few remaining directions that are ruining everything.” But here's something really fun. **You can actually use the performance in most directions to lower-bound the performance in the very worst direction!**

For example, suppose that at scale $\sigma$, the model performs about as well as before on average over Gaussian directions:

$$\mathcal S(\theta)-\mathcal S_\sigma(\theta)\leq\tau,\qquad
\mathcal S_\sigma(\theta):=\mathbb E_{\epsilon\sim\mathcal N(0,\sigma^2 I_d)}
[\mathcal S(\theta+\epsilon)].$$

Then, with a technique called randomized smoothing (RS), we can take that very same average score and guarantee that even in the worst direction, the drop in the **smoothed** score is at most $1/(\sqrt{2\pi}\,\sigma)$ times the fine-tuning distance:

$$\mathcal S_\sigma(\theta_{\mathrm{SFT}})\geq
\mathcal S_\sigma(\theta_0)-\frac{\lVert\theta_{\mathrm{SFT}}-\theta_0\rVert_2}{\sqrt{2\pi}\,\sigma}.$$

For example, if your SFT distance is 1, you're guaranteed that the drop won't exceed $1/(\sqrt{2\pi}\,\sigma)$!

The intuition is that since most directions are so good, we can use those **most-case directions to smooth out the worst-case direction**. We've worked through the derivations and proofs together before:

- [Proving a robustness lower bound for LLMs is just solving a 0–1 knapsack problem?](https://zhuanlan.zhihu.com/p/21266930786)
- [Diffusion models can't be attacked](https://zhuanlan.zhihu.com/p/12592746504)

In fact, we can turn average-case robustness under *any* noise distribution into a worst-case robustness bound. Tell me how well your model performs on average under some distribution, say, after adding Gaussian noise or uniform noise. Given the corresponding perturbed distribution, we can get a lower bound by running a greedy algorithm for fractional knapsack, or dynamic programming for 0–1 knapsack!

<figure markdown="0">
  <a href="/images/papers/basin/knapsack.jpg"><img src="/images/papers/basin/knapsack.jpg" width="1440" height="529" alt="A worst-case bound from the average score under a noise distribution, written as a knapsack problem." loading="lazy" decoding="async"></a>
</figure>

We've used this formulation to prove some rather fun results before. For example, at the same average-case robustness, the certified radii for the noise models we studied are ordered as follows: uniform diffusion, then absorbing diffusion (think BERT/MAE), then autoregressive models. The gap between the uniform and absorbing kernels vanishes as the vocabulary size goes to infinity:

<figure markdown="0">
  <a href="/images/papers/basin/noise-kernels.jpg"><img src="/images/papers/basin/noise-kernels.jpg" width="1440" height="808" alt="Certified radii under uniform and absorbing noise and the limit as vocabulary size increases." loading="lazy" decoding="async"></a>
</figure>

Plugging in our earlier results, we immediately get a stronger bound. (This one is actually quite important! For a fixed SFT distance, an ability that's already very strong has very little room to deteriorate **according to the bound**. As the original smoothed score approaches 1, the largest possible drop approaches 0.)

$$\mathcal S_\sigma(\theta_{\mathrm{SFT}})\geq
\Phi\!\left(\Phi^{-1}(\mathcal S_\sigma(\theta_0))-
\frac{\lVert\theta_{\mathrm{SFT}}-\theta_0\rVert_2}{\sigma}\right),$$

where $\Phi$ is the standard normal CDF.

So now we have a performance guarantee for SFT in *any* direction. And if we have a guarantee in parameter space, doesn't our earlier discussion also give us one in input space? (All we're doing is plugging in the equivalent change in parameters... nothing fancy here.)

$$\mathcal S_{\sigma,\mathcal D'}(\theta)\geq
\Phi\!\left(\Phi^{-1}(\mathcal S_{\sigma,\mathcal D}(\theta))-
\frac{\sqrt{\sum_{i=1}^{k}\lVert We_i-We_i'\rVert_2^2}}{\sigma}\right).$$

#### 9. A scaling law for SFT

So, are we in this theoretically guaranteed region with today's models? Well, obviously not in general. We can still find adversarial changes that break the model. If the guarantee covered those changes, we wouldn't be able to!

But we can look at the scaling law. **As we make models larger, are they more or less likely to forget?** Our worst-case guarantee doesn't do very much for the tasks we care about on today's models, essentially because the models really aren't robust in the worst case. But then again, we don't usually come across data that's quite *that* bad. Perhaps our scaling analysis will tell us something about the average case as well?

<figure markdown="0">
  <a href="/images/papers/basin/sft-scaling.jpg"><img src="/images/papers/basin/sft-scaling.jpg" width="1440" height="811" alt="Loss on SFT data versus distance traveled during fine-tuning for different model sizes. Larger models reach a given loss at smaller distances." loading="lazy" decoding="async"></a>
</figure>

Above is a slightly unusual scaling law we plotted for SFT. The x-axis is the *distance* we've fine-tuned, and the y-axis is the loss on the SFT data. As the model gets larger, it becomes more expressive, so to reach the same loss, it only needs to travel a **shorter** distance. Meanwhile, for some reason we don't yet understand, the basin itself also gets **larger** as the model gets larger. So we can go farther without losing the old ability.

That means the overlap between the region where we've acquired the new ability and the region where we still retain the old one might just keep growing! Perhaps when models get large enough, we won't even have to worry about forgetting anymore.

#### 10. It's surprisingly easy to enlarge the basin of an LLM

From the discussion above, it seems there are all sorts of advantages to having a large basin. In ordinary fine-tuning, we'd have more room to learn something new without forgetting. We might even be able to tolerate some really nasty fine-tuning data, or inputs deliberately constructed by a user to fool the model. So, **can we make the basin larger?**

Enlarging the basin essentially means making the model more robust to Gaussian noise. I think we'd all come up with pretty much the same algorithm here. Just add noise in parameter space:

<figure markdown="0">
  <a href="/images/papers/basin/gaussian-optimizer.jpg"><img src="/images/papers/basin/gaussian-optimizer.jpg" width="1440" height="393" alt="At each step, evaluate gradients with Gaussian noise added to the parameters and apply the update to the unperturbed parameters." loading="lazy" decoding="async"></a>
</figure>

This experiment actually surprised me a lot. Look at panel (b). The optimizer has practically flattened out the bottom of the basin! And as we pushed down the loss landscape along Gaussian directions, the loss along the **SFT direction came down with it**.

<figure markdown="0">
  <a href="/images/papers/basin/gaussian-pretraining.jpg"><img src="/images/papers/basin/gaussian-pretraining.jpg" width="1440" height="398" alt="Pretraining curves, loss under Gaussian perturbations, and fine-tuning curves. The model trained with noise retains more of its OpenWebText performance." loading="lazy" decoding="async"></a>
</figure>

How much extra compute does this optimizer cost us? If we have plenty of compute relative to the amount of data, say, $8\times$ Chinchilla, really not very much. That tells us there actually is a solution that fits the data and gives us a larger basin at the same time. But when compute is relatively scarce, say, $1\times$ Chinchilla, the overhead can be quite substantial.

Let's compare a few other methods as well!

<figure markdown="0">
  <a href="/images/papers/basin/optimizer-comparison.jpg"><img src="/images/papers/basin/optimizer-comparison.jpg" width="1440" height="811" alt="Pretraining loss, losses along Gaussian directions and degradation during SFT for Gaussian noise, adversarial training and SAM." loading="lazy" decoding="async"></a>
</figure>

Adding Gaussian noise targets purely *average-case* robustness, since every direction is equally likely to be sampled when we minimize the loss. Adversarial training (AT), on the other hand, goes purely after *worst-case* robustness:

$$\min_x L_\rho^{\mathrm{Max}}(x),\qquad
L_\rho^{\mathrm{Max}}(x)=\max_{\lVert v\rVert_2\leq 1} L(x+\rho v).$$

Unfortunately, adversarial training really didn't work for us. A tiny improvement in worst-case robustness came at a huge cost in average-case performance. You can see why Carlini would ask who'd be willing to make that trade. Why give up so much of the performance we care about every day for a tiny bit of robustness in a direction we hardly ever encounter?

SAM starts from essentially the same objective as AT. The difference is that SAM takes just one step to approximate the inner maximization:

$$\min_x L_\rho^{\mathrm{Asc}}(x),\qquad
L_\rho^{\mathrm{Asc}}(x)=L\!\left(x+\rho\frac{\nabla L(x)}{\lVert\nabla L(x)\rVert_2}\right).$$

That approximation puts SAM somewhere between the average case and the worst case. But perhaps the SFT data we're using these days are closer to the average case. If so, the closer we get to sampling ordinary directions, the closer we might actually be to the distribution of SFT directions.

#### 11. A few closing thoughts

In this post, we've explored LLMs together from the perspective of their loss landscapes. What's really fun is that, instead of the smooth landscapes we're used to seeing, we get **basins**! Within a certain region, the model's ability stays almost exactly the same. Step outside, and it's gg. Pretraining gives us a basic capability basin. Subsequent fine-tuning seems to create a math basin, a coding basin, a reasoning basin, a safety basin, etc., all inside it. So here's our guess: if we fine-tune within a basin, we don't lose that ability. When we do lose it, it's because we've fine-tuned so far that we've walked out of the basin. With a Clopper–Pearson bound, we can actually quantify how many directions give us a basin of a given size. And here's the fun part: even if 99.9% of the directions are good and the remaining 0.1% are terrible, we can use the good directions to smooth out the bad ones through randomized smoothing!

Everything we've explored together here comes from the paper below. If any of this gives you an idea, or if you see things differently, I'd love to hear about it in the comments on the [original post](https://zhuanlan.zhihu.com/p/1920616505151845374)!

#### Unveiling the Basin-Like Loss Landscape in Large Language Models
**Huanran Chen**, Zeming Wei, Yao Huang, Yichi Zhang, Yinpeng Dong, Jun Zhu

- [ICLR 2026](https://arxiv.org/abs/2505.17646) · [Original blog in Chinese](https://zhuanlan.zhihu.com/p/1920616505151845374) · [Poster](/images/papers/basin.webp)

I'm very grateful to the following works for the inspiration. I've credited the figures I borrowed alongside them.

1. [Fine-tuning Aligned Language Models Compromises Safety, Even When Users Do Not Intend To!](https://arxiv.org/abs/2310.03693)
2. [Safety-Tuned LLaMAs: Lessons From Improving the Safety of Large Language Models that Follow Instructions](https://arxiv.org/abs/2309.07875)
3. [Navigating the Safety Landscape: Measuring Risks in Finetuning Large Language Models](https://arxiv.org/abs/2405.17374)

</details>

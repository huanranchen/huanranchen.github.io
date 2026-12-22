<h3 id="diffusion-classifiers"><span aria-hidden="true">🎨</span> Diffusion Classifiers</h3>

<details class="research-story" markdown="1">
<summary><strong>Read the full story: Can generative models discriminate, too?</strong></summary>

Diffusion models were already remarkably good at generating images. People would train a diffusion model on a dataset, use it to augment that very dataset, and then train a classifier on it.

To me, this already suggested that diffusion models understood the data distribution quite well. Others were using diffusion models to bring out-of-distribution images back toward the training distribution before passing them to a classifier.

In both cases, the diffusion model seems to generalize very well. **So why not let the diffusion model itself do the classification?**

Classification boils down to computing $p(y\mid x_0)$. A class-conditional diffusion model gives us $p(x_0\mid y)$. By Bayes' rule, assuming all classes are equally likely,

$$p(y\mid x_0)=\frac{p(x_0\mid y)}{\sum_c p(x_0\mid c)}
=\operatorname{softmax}_y\!\left(\log p(x_0\mid y)\right).$$

So, how do we compute the likelihood of an image with a diffusion model?

Yang Song et al. had shown how to do this with the probability flow ODE and the instantaneous change of variables formula. But this requires the trace of a Jacobian. Even estimating this trace can require quite a few backward passes at each step.

What we did in **RDC** was very simple. We already had an evidence lower bound (ELBO) on the log-likelihood! Why not just use it to approximate $\log p(x_0\mid y)$ and take a softmax over the classes?

$$p(y\mid x_0)\approx\operatorname{softmax}_y\!\left(\mathrm{ELBO}(x_0,y)\right).$$

#### How much can the output of a diffusion model change?

Consider one denoising step at a fixed noise level. Let's look at just the red channel of one pixel. Let $f$ be the function that predicts this value, scaled to $[0,1]$. Since we add Gaussian noise to the input, the prediction is random. How fast can its *expectation* change as I vary the input image $x$?

$$g(x)=\mathbb E_{\epsilon\sim\mathcal N(0,I)}[f(x+\sigma\epsilon)].$$

You might want to know which U-Net I'm using. How many layers does it have? What are the spectral norms of the weight matrices?

Actually, let me make the problem a little more interesting. **I'll let you design the worst possible neural network.** You can even give me a discontinuous function if you like. How large can you make the gradient of $g$?

If I differentiate under the expectation, I still have to differentiate your network. How am I going to get a bound that works for *every* network?

Here's the trick from *randomized smoothing*. Write down exactly the same expectation in a slightly different way, using $\phi_\sigma$ for the density of $\mathcal N(0,\sigma^2 I)$:

$$g(x)=\int f(z)\,\phi_\sigma(z-x)\,dz.$$

Look at where $x$ is now. It has disappeared from the neural network! I have absolutely no idea how to bound the derivative of your network, but I do know how to differentiate a Gaussian.

There's still a problem. A $256\times256$ RGB image has $196{,}608$ coordinates. If I bound each partial derivative separately and then take the norm, I could end up paying a factor of $\sqrt{196{,}608}\approx 443$. That would be rather unfortunate.

So let's pick an arbitrary unit direction $u$ and differentiate along it:

$$D_u g(x)=\frac{1}{\sigma}\mathbb E\big[(u^\top\epsilon)\,f(x+\sigma\epsilon)\big].$$

Let's rotate our coordinate system so that $u$ is the first axis. Now $u^\top\epsilon$ is just the first coordinate, $a_1$.

It would be really nice if we could integrate out $a_2,\ldots,a_D$ and be left with a one-dimensional integral. But wait a minute. **The neural network still takes all $D$ coordinates as input!** How are we going to integrate them out?

Well, weren't we looking for the *worst* possible $f$?

Whenever $a_1$ is positive, you'd like $f$ to be 1. Whenever it's negative, you'd like $f$ to be 0. Either way, the other coordinates don't matter! Draw a hyperplane through $x$ perpendicular to $u$ and return 1 on one side and 0 on the other. **Your worst possible neural network is a step function!**

And what distribution does $u^\top\epsilon$ follow? A one-dimensional standard Gaussian, regardless of how many pixels there are. So for $Z\sim\mathcal N(0,1)$,

$$\lVert\nabla g(x)\rVert_2 \leq \frac{\mathbb E[\max(Z,0)]}{\sigma} = \frac{1}{\sigma\sqrt{2\pi}}.$$

There goes the factor of 443!

Now look back at the ELBO we used for classification. The denoising loss at each time step already involves an expectation over Gaussian noise. **Isn't this exactly what we need for randomized smoothing?**

Our first attempt was to work out the Lipschitz constant of the diffusion classifier directly. We moved the derivative onto the Gaussian density again, bounded the gradients of the logits, and then went through the softmax. As long as each probability changes by less than half the gap between the top two, the predicted class cannot change.

With reweighted time steps, we got an average certified radius of 0.156 on CIFAR-10. Nontrivial, but still quite loose. The gradient norm varies from image to image, and we'd used a single bound for *all* of them!

Our second idea was to apply randomized smoothing to the classifier itself. And here we ran into a rather funny problem. Our diffusion model had spent its entire life denoising noisy images, but the classifier we'd derived from it was designed to classify *clean* images!

So let's go through the very same derivation again. This time we want $p(y\mid x_t)$ instead of $p(y\mid x_0)$. By Bayes' rule, we now need $\log p(x_t\mid y)$. Derive an ELBO for *that*, use it to approximate the log-likelihood, and we have our **Noised Diffusion Classifier (NDC)**.

#### How much of this really depends on the Gaussian?

Now suppose my input is a sentence, and I add noise by randomly replacing some tokens. What am I supposed to differentiate?

Let's go back to the question we were actually trying to answer. Suppose I know that the smoothed function takes the value $p_A$ at $x$. If I change $x$ to $x'$, **how small can the new value possibly be?**

Write out the two expectations. For a fixed $x'$, we're looking for the worst possible function $f$:

$$\begin{aligned}
\min_{0\leq f\leq 1}\quad &\sum_z f(z)\,p(z\mid x')\\
\text{subject to}\quad &\sum_z f(z)\,p(z\mid x)=p_A.
\end{aligned}$$

Doesn't this look familiar? Each possible noisy sentence $z$ is an item. Its weight is $p(z\mid x)$, and $f(z)$ is the fraction of the item we take. We have to fill a knapsack of capacity $p_A$ at the lowest possible cost.

It's quite easy to get confused about which way to sort the items. Here's how I like to think about it. We're **trading probability for probability**. For every unit of probability at $x$, how much probability do we get at $x'$?

$$\text{Exchange rate}=\frac{p(z\mid x')}{p(z\mid x)}.$$

We're looking for the worst case, so we want to get as little as possible! So we start with the *lowest* exchange rate and work our way up. That's **fractional knapsack**.

But what if $f$ can only output 0 or 1? Then we either take an item or leave it. We're solving a **0–1 knapsack problem**!

Did we use the Gaussian distribution anywhere in this argument? This works for *any discrete noise distribution*!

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

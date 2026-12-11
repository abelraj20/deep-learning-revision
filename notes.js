window.WEEK_NOTES = [
{
id: "d0",
label: "Intro",
title: "What this module is",
source: "Slide decks 0 and 1. History, the nesting of fields, and what the exam covers.",
html: `
<div class="callout"><b>Focus:</b> deep learning learns a hierarchy of concepts. It sits inside representation learning, which sits inside machine learning, which sits inside AI. Every formula below is followed by a question in the same notation.</div>
<h3>The nesting</h3>
<ul>
<li>AI includes systems that do not learn, such as knowledge bases with hand-written rules.</li>
<li>Machine learning fits parameters so a model predicts well. Logistic regression is the lecture example.</li>
<li>Representation learning discovers the features as well as the predictor. A shallow autoencoder is the lecture example.</li>
<li>Deep learning builds those features as a composition of simpler functions. An MLP is the lecture example.</li>
</ul>
<p>Depth is the longest path in the computational graph. A wide single layer is not deep. A stack of linear maps is still one linear map:</p>
$$W_2 W_1 x = W x, \\qquad W = W_2 W_1.$$
<div class="formula-box">
<p><b>Example Q.</b> $W_1 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix}$, $x = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$, $W_2 = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$. Compute $W_2 W_1 x$ and $W x$ with $W = W_2 W_1$.</p>
<p><b>A.</b> $W_1 x = \\begin{pmatrix} 3 \\\\ 8 \\end{pmatrix}$. Then $W_2(W_1 x) = \\begin{pmatrix} 11 \\\\ 8 \\end{pmatrix}$. And $W = \\begin{pmatrix} 1 & 2 \\\\ 0 & 2 \\end{pmatrix}$, so $Wx = \\begin{pmatrix} 11 \\\\ 8 \\end{pmatrix}$. Same vector. No nonlinearity was applied, so the second layer did not create a new kind of function.</p>
</div>
<h3>Why a linear model fails on XOR</h3>
<p>A perceptron, or any linear classifier, cuts the input with one half-plane. XOR puts the two positive points on opposite corners of the unit square.</p>
<div class="formula-box">
<p><b>Example Q.</b> Points $(0,0)$ and $(1,1)$ are class 0. Points $(0,1)$ and $(1,0)$ are class 1. Why is there no $w, b$ with $w^\\top x + b$ positive on class 1 and negative on class 0?</p>
<p><b>A.</b> The two class-1 points are diagonally opposite. Any half-plane that contains both also contains a class-0 corner, or it misses one class-1 point. That is the Minsky and Papert limitation on the slides. A hidden layer with a nonlinearity can bend the boundary.</p>
</div>
<h3>Dates the deck uses</h3>
<table>
<tr><th>When</th><th>What the deck uses it for</th></tr>
<tr><td>1940–1960</td><td>Cybernetics. McCulloch–Pitts: weights set by a person. ADALINE: a special case of stochastic gradient descent.</td></tr>
<tr><td>1957</td><td>Rosenblatt perceptron.</td></tr>
<tr><td>1960s</td><td>Linear models cannot learn XOR.</td></tr>
<tr><td>1980–1995</td><td>Backprop, MLP, Neocognitron, LSTM in 1997.</td></tr>
<tr><td>2006</td><td>Layer-wise pretraining makes deeper nets trainable again.</td></tr>
<tr><td>2012</td><td>AlexNet. The slide quotes about a 37% relative error cut on ImageNet (1,431,167 images, 1,000 classes).</td></tr>
<tr><td>2017</td><td>The Transformer.</td></tr>
</table>
<p>Speech, around 2010 (Dahl et al.): about a 30% relative error cut. Since the MLP, the slides say network size has roughly doubled every 2.4 years. Supervised deep models: about 5,000 labels per class for acceptable performance, about 10,000 per class past human level.</p>
<div class="formula-box">
<p><b>Example Q.</b> Which of these is the 2012 vision result, and which is the speech result?</p>
<p><b>A.</b> Vision is AlexNet, Krizhevsky et al. 2012, about 37% relative. Speech is Dahl et al. around 2010, about 30% relative. VGG is 16 or 19 layers of $3\\times 3$ convolutions, GoogLeNet is 22 inception layers, ResNet-152 is the residual network.</p>
</div>
`
},
{
id: "d2",
label: "Foundations",
title: "Representations and features",
source: "Slide deck 2. Why hand-built features are the bottleneck.",
html: `
<div class="callout"><b>Focus:</b> classical ML optimises weights on features a person designed. Deep learning optimises the features and the predictor together.</div>
<p>An autoencoder is the running example of a learned code. An encoder $f$ maps the input to the code, a decoder $g$ maps the code back, and training minimises reconstruction:</p>
$$\\min_{f,g} \\; \\| x - g(f(x)) \\|^2.$$
<div class="formula-box">
<p><b>Example Q.</b> You replace pixels by HOG features, then train logistic regression. Does that match the display above?</p>
<p><b>A.</b> No. HOG was chosen by hand, so $f$ was not trained. Logistic regression only fits weights on a fixed code. Representation learning adjusts $f$ as part of the minimisation.</p>
</div>
<p>Factors of variation (pose, lighting, identity) usually touch every pixel, so they are tangled in $x$. Higher layers are meant to untangle them: edges, then corners, then parts, then objects.</p>
<div class="formula-box">
<p><b>Example Q.</b> A code as wide as $x$, with no other penalty in the display above, can reach zero reconstruction. Why is that a bad representation?</p>
<p><b>A.</b> $f$ and $g$ can be inverses of each other, including the identity. Nothing then forces the code to drop nuisance variation. A bottleneck, noise, or a penalty is what makes the code keep the factors that matter.</p>
</div>
`
},
{
id: "d3",
label: "Supervised",
title: "The learning setup",
source: "Slide deck 3. Loss, parameters, and the three datasets.",
html: `
<div class="callout"><b>Focus:</b> supervised learning is an optimisation problem. You never tune that optimisation on the test set.</div>
<h3>Notation from the deck</h3>
<p>Input $x = (x_1,\\ldots,x_n)$, target $y$. Model $y = f_\\theta(x)$. The training set is $M$ pairs. The loss $\\mathcal{L}(\\theta)$ is a scalar, smaller when the map is better. Training solves</p>
$$\\hat\\theta = \\arg\\min_\\theta \\mathcal{L}(\\theta).$$
<div class="formula-box">
<p><b>Example Q.</b> Two candidate parameter vectors give $\\mathcal{L}(\\theta_A) = 0.4$ and $\\mathcal{L}(\\theta_B) = 1.1$ on the training set. Which one does the display select, and what is $\\theta$ made of on the slides?</p>
<p><b>A.</b> $\\theta_A$, because the objective is a minimum. $\\theta$ is the weights and biases, usually matrices and scalars. The learning rate is not part of $\\theta$. It is a hyperparameter.</p>
</div>
<h3>Three splits</h3>
<table>
<tr><th>Set</th><th>Used for</th></tr>
<tr><td>Train</td><td>The loss and the gradient that update $\\theta$.</td></tr>
<tr><td>Validation</td><td>Learning rate, depth, width, dropout, when to stop.</td></tr>
<tr><td>Test</td><td>One report of generalisation, after those choices are frozen.</td></tr>
</table>
<div class="formula-box">
<p><b>Example Q.</b> Training accuracy is 99% and test accuracy is 70%. Bias or variance? What changes if both are about 60% and chance is 10%?</p>
<p><b>A.</b> The first gap is variance: the model fitted peculiarities of the training sample. Both poor is bias: the model class is too weak, or training has not fitted it. Choosing the learning rate on the test set would make the reported test number optimistic. That choice belongs on the validation set.</p>
</div>
`
},
{
id: "d4",
label: "Backprop",
title: "Computational graphs and the chain rule",
source: "Slide deck 4. Local gradients, then gradient descent on an MLP.",
html: `
<div class="callout"><b>Focus:</b> backprop is the chain rule on a graph, from the loss backwards. Each node needs a local gradient. The step is then against $\\partial \\mathcal{L}/\\partial \\theta$.</div>
<h3>The slide graph</h3>
$$f(a,b,c) = (a+b)\\,c.$$
<p>With $(a,b,c) = (8,-5,-2)$ the add gives $s = a+b = 3$ and the multiply gives $f = sc = -6$. Local derivatives: $\\partial s/\\partial a = \\partial s/\\partial b = 1$, $\\partial f/\\partial s = c = -2$, $\\partial f/\\partial c = s = 3$.</p>
<div class="formula-box">
<p><b>Example Q.</b> On that same graph and those values, what are $\\partial f/\\partial a$ and $\\partial f/\\partial c$?</p>
<p><b>A.</b> $\\partial f/\\partial a = (\\partial f/\\partial s)(\\partial s/\\partial a) = (-2)(1) = -2$. The same $-2$ lands on $b$, because an add distributes the upstream gradient. $\\partial f/\\partial c = s = 3$.</p>
</div>
<h3>Patterns of gradient flow</h3>
<table>
<tr><th>Gate</th><th>Rule</th></tr>
<tr><td>Add</td><td>Same upstream gradient on every input.</td></tr>
<tr><td>Multiply</td><td>Gradient on one input is the other input, times the upstream gradient.</td></tr>
<tr><td>Copy</td><td>Add the upstream gradients that come back along each branch.</td></tr>
<tr><td>Max</td><td>Upstream gradient goes to the winner. The others get 0.</td></tr>
</table>
<div class="formula-box">
<p><b>Example Q.</b> A multiply has inputs $u=3$, $v=4$ and upstream gradient $2$. What arrives at $u$ and at $v$? If the node had been an add, what would arrive instead?</p>
<p><b>A.</b> Multiply: $4 \\times 2 = 8$ on $u$, and $3 \\times 2 = 6$ on $v$. An add would have sent $2$ to both, ignoring the values 3 and 4.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> A max compares $3$ and $8$ with upstream gradient $5$. A copy sends gradients $3$ and $2$ back to one value. What does each gate do?</p>
<p><b>A.</b> Max routes $5$ to the input $8$ and $0$ to the input $3$. Copy adds the two branches: $3+2 = 5$ on the copied value.</p>
</div>
<h3>Sigmoid and ReLU</h3>
$$\\sigma(z) = \\frac{1}{1+e^{-z}}, \\qquad \\sigma'(z) = \\sigma(z)\\,(1-\\sigma(z)).$$
$$\\mathrm{ReLU}(z) = \\max(0,z), \\qquad \\mathrm{ReLU}'(z) = \\begin{cases} 1 & z > 0 \\\\ 0 & z < 0. \\end{cases}$$
<div class="formula-box">
<p><b>Example Q.</b> $\\sigma(z) = 0.8$. What is $\\sigma'(z)$? What is it at $z = 0$? What weight gradient does a ReLU get if $z < 0$ on every sample in the batch?</p>
<p><b>A.</b> $0.8 \\times 0.2 = 0.16$. At $0$, $\\sigma = 0.5$ and the derivative is $0.25$, the steepest point. A negative ReLU has derivative $0$, so the chain rule kills the weight gradient. That unit is dead. A saturated sigmoid, far from $0$, does the same thing for a different reason: $\\sigma(1-\\sigma)$ collapses.</p>
</div>
<h3>The MLP code</h3>
<p>Forward: $z = W y_{\\mathrm{prev}}$, $y = f(z)$. Squared-error backprop in the sample code:</p>
$$\\delta^{(K)} = (d-y) \\odot f'(z), \\qquad \\delta^{(i-1)} = (W^{(i)})^\\top \\delta^{(i)} \\odot f'(z^{(i-1)}).$$
<p>The weight gradient is the outer product $\\delta^{(i)} (y^{(i-1)})^\\top$. The step is</p>
$$\\Delta w = -\\eta \\frac{\\partial \\mathcal{L}}{\\partial w}.$$
<div class="formula-box">
<p><b>Example Q.</b> Output $y = 0.8$, target $d = 1$, and $f'(z) = 0.16$. What is the output error $\\delta$? If that error is a scalar $0.5$, the previous activation is $(1, 3)$, and you form the outer product, what is the shape of the weight gradient?</p>
<p><b>A.</b> $\\delta = (1-0.8)\\times 0.16 = 0.032$. The outer product of a length-1 error with a length-2 activation is a $1 \\times 2$ matrix, $\\begin{pmatrix} 0.5 & 1.5 \\end{pmatrix}$, which is the shape of a weight row that produced one unit from two inputs.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> $w = 4$, $\\partial \\mathcal{L}/\\partial w = -2$, $\\eta = 0.5$. One gradient step?</p>
<p><b>A.</b> $4 - 0.5 \\times (-2) = 5$. A negative partial means the loss falls if $w$ grows, so the minus sign in the update increases $w$. Too large an $\\eta$ overshoots. Too small an $\\eta$ crawls.</p>
</div>
`
},
{
id: "d5",
label: "Losses",
title: "Log, squared error, softmax, cross-entropy",
source: "Slide deck 5. Which scalar you minimise.",
html: `
<div class="callout"><b>Focus:</b> squared error matches a real target. Cross-entropy matches class probabilities. Softmax turns scores into a distribution.</div>
<h3>The two log rules on the opening slide</h3>
$$\\log(e^{z}) = z, \\qquad \\log(ab) = \\log a + \\log b.$$
<div class="formula-box">
<p><b>Example Q.</b> A likelihood is a product of four probabilities, each $0.2$. Why do you train on the log of that product rather than the product itself?</p>
<p><b>A.</b> $0.2^4 = 0.0016$, and a long product underflows. The second identity turns it into a sum, $4\\log 0.2$, which is stable, and the derivative of $\\log p$ is simple. Minimising the negative log likelihood is the same as maximising the likelihood. The first identity is why a Gaussian negative log likelihood becomes a square.</p>
</div>
<h3>Squared error</h3>
$$\\mathcal{L} = \\tfrac{1}{2}(y-d)^2, \\qquad \\frac{\\partial \\mathcal{L}}{\\partial y} = y-d.$$
<div class="formula-box">
<p><b>Example Q.</b> $y = 3$, $d = 1$. What is $\\partial \\mathcal{L}/\\partial y$, and why is this a poor loss for a class probability?</p>
<p><b>A.</b> $3-1 = 2$. The $\\tfrac{1}{2}$ cancels the $2$ from differentiating the square. A class label wants a distribution and a log loss. A prediction of $1.2$ is not a meaningful probability, and the gradient is not $p-y$.</p>
</div>
<h3>Softmax and cross-entropy</h3>
$$p_k = \\frac{e^{z_k}}{\\sum_j e^{z_j}}, \\qquad \\mathcal{L} = -\\log p_{\\mathrm{true}}.$$
<p>Adding a constant to every score does not change $p$. Implementations subtract $\\max_k z_k$ before the exponential. For softmax followed by cross-entropy the gradient on the scores is $p - y$, with $y$ one-hot. You do not expand the fraction by hand.</p>
<div class="formula-box">
<p><b>Example Q.</b> Scores are $0$ and $\\ln 3$, and the true class is the second. Probabilities, cross-entropy, and what happens if you subtract $10$ from both scores first?</p>
<p><b>A.</b> $e^0 = 1$, $e^{\\ln 3} = 3$, sum $4$, so $p = (1/4,\\, 3/4)$. Cross-entropy is $-\\log(3/4)$. Subtracting $10$ multiplies every exponential by $e^{-10}$, which cancels in the fraction, so $p$ is unchanged. That cancellation is why subtracting the max is safe.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> $p = (0.7,\\, 0.3)$ and $y = (1,\\, 0)$. Gradient of cross-entropy with respect to the scores?</p>
<p><b>A.</b> $p-y = (0.7-1,\\, 0.3-0) = (-0.3,\\, 0.3)$. The true class is pushed up, the other class is pushed down, and the two entries sum to $0$.</p>
</div>
`
},
{
id: "d6",
label: "Optim",
title: "SGD, momentum, RMSProp, Adam",
source: "Slide deck 6, and the mini-batch loop at the start of deck 9.",
html: `
<div class="callout"><b>Focus:</b> the five-step loop is fixed. Momentum, RMSProp and Adam change the step, not the loss.</div>
<p>The loop is: sample a mini-batch, forward, loss, backprop, update. Full-batch gradient descent takes one step per epoch. Mini-batch SGD takes many noisy steps per epoch.</p>
$$\\theta \\leftarrow \\theta - \\eta g.$$
<div class="formula-box">
<p><b>Example Q.</b> $\\theta = 4$, $g = -2$, $\\eta = 0.5$. New $\\theta$? What does a learning-rate schedule do to $\\eta$ later in training?</p>
<p><b>A.</b> $4 - 0.5\\times(-2) = 5$. Decay reduces $\\eta$ so later steps refine instead of overshooting. $\\eta$ is chosen on the validation set. It is not a weight.</p>
</div>
<p>One momentum form used in these notes, stated in full so the arithmetic is fixed:</p>
$$v \\leftarrow \\mu v - \\eta g, \\qquad \\theta \\leftarrow \\theta + v.$$
<div class="formula-box">
<p><b>Example Q.</b> $\\mu = 0.9$, $v = 1$, $g = 2$, $\\eta = 0.1$, $\\theta = 3$. One step of that pair of updates?</p>
<p><b>A.</b> $v = 0.9\\times 1 - 0.1\\times 2 = 0.7$, then $\\theta = 3 + 0.7 = 3.7$. The $0.9$ keeps most of the old direction. A component of $g$ that flips every step is averaged down. A steady component builds.</p>
</div>
<p>RMSProp divides by the square root of a decaying average of squared gradients. A raw sum of squares only grows, so the step can die while $g$ is still nonzero.</p>
$$\\theta \\leftarrow \\theta - \\eta \\, \\frac{g}{\\sqrt{v}+\\epsilon}.$$
<div class="formula-box">
<p><b>Example Q.</b> $\\eta = 0.1$, $g = 0.2$, $\\epsilon = 0$. Compare $v = 0.04$ with $v = 4$.</p>
<p><b>A.</b> $\\sqrt{0.04} = 0.2$, so the step is $0.1 \\times 0.2 / 0.2 = 0.1$. $\\sqrt{4} = 2$, so the step is $0.1 \\times 0.2 / 2 = 0.01$. The larger accumulated square has almost stopped the weight. Decay lets old squares be forgotten. That is the difference from a sum that only grows.</p>
</div>
<p>Adam keeps both averages, then corrects the zero initialisation:</p>
$$\\hat m_t = \\frac{m_t}{1-\\beta_1^{t}}, \\qquad \\hat v_t = \\frac{v_t}{1-\\beta_2^{t}}.$$
<div class="formula-box">
<p><b>Example Q.</b> $\\beta_1 = 0.9$, $t = 1$, and the raw first moment is $m_1 = 0.1\\, g$ because it started at $0$. What is $\\hat m_1$?</p>
<p><b>A.</b> $1-\\beta_1^1 = 0.1$, so $\\hat m_1 = 0.1 g / 0.1 = g$. Without the correction the first step would use a moment that is still mostly the zero initialisation.</p>
</div>
`
},
{
id: "d7",
label: "Regularise",
title: "Closing the generalisation gap",
source: "Slide deck 7. Weight decay, dropout, batch norm, early stopping.",
html: `
<div class="callout"><b>Focus:</b> technically, regularisation is an extra term in the loss. Colloquially it is any trick that shrinks the train–test gap, including dropout and early stopping.</div>
<h3>L2</h3>
$$\\mathcal{L}_{\\mathrm{total}} = \\mathcal{L}_{\\mathrm{data}} + \\frac{\\lambda}{2}\\|w\\|^2, \\qquad \\frac{\\partial}{\\partial w}\\frac{\\lambda}{2}\\|w\\|^2 = \\lambda w.$$
<div class="formula-box">
<p><b>Example Q.</b> $\\lambda = 0.2$, $w = 3$, and the data gradient is $0$. One SGD step with $\\eta = 0.5$. What if $\\lambda$ is enormous?</p>
<p><b>A.</b> Extra gradient $\\lambda w = 0.6$. New weight $3 - 0.5\\times 0.6 = 2.7$. A huge $\\lambda$ pulls $w$ to $0$ and the model underfits. A tiny $\\lambda$ barely changes the data fit.</p>
</div>
<h3>Dropout</h3>
<p>Keep a unit with probability $1-p$. Inverted dropout multiplies the kept activation by $1/(1-p)$ in training. At test time every unit is kept and nothing is rescaled.</p>
<div class="formula-box">
<p><b>Example Q.</b> $p = 0.2$, kept activation $10$. What is passed forward in training, and what is passed at test time?</p>
<p><b>A.</b> $1/(1-0.2) = 1.25$, so training passes $12.5$. Test time passes $10$, because the unit is always on and the $1.25$ was only the training correction.</p>
</div>
<h3>Batch normalisation</h3>
$$\\hat x = \\frac{x - \\mu_{\\mathcal{B}}}{\\sqrt{\\sigma_{\\mathcal{B}}^2+\\epsilon}}, \\qquad y = \\gamma \\hat x + \\beta.$$
<div class="formula-box">
<p><b>Example Q.</b> A batch is $\\{2, 4\\}$. Use the mean of squared deviations as the variance, $\\epsilon = 0$, $\\gamma = 2$, $\\beta = 0.5$. What are the two outputs in training? What mean and variance do you use for a single test image?</p>
<p><b>A.</b> $\\mu = 3$. Squared deviations are both $1$, so the variance is $1$ and $\\hat x$ is $-1$ and $+1$. Then $y = 2\\hat x + 0.5$, so $-1.5$ and $2.5$. At test time use the running mean and variance stored during training, not the statistics of one image.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Early stopping and input normalisation are on this deck too. What does each watch?</p>
<p><b>A.</b> Early stopping halts when validation loss stops improving. The number of steps is a capacity control. You do not stop because training loss hit zero. Input normalisation puts features on a similar scale so a coordinate in the thousands does not force a tiny learning rate on a coordinate near $1$.</p>
</div>
`
},
{
id: "d8",
label: "ConvNets",
title: "Convolution, stride, padding, pooling",
source: "Slide deck 8. Shared weights on a grid.",
html: `
<div class="callout"><b>Focus:</b> one kernel is reused at every location. The spatial size after a layer is a formula you evaluate. Pooling has no learned weights.</div>
<p>A fully connected layer gives each pixel its own weight. A convolution shares one kernel, so an edge detector learned in one place is the same detector elsewhere. Output length on one axis:</p>
$$\\frac{N + 2P - K}{S} + 1.$$
<p>It needs to come out whole. $P = (K-1)/2$ and $S = 1$ keeps length $N$. Parameters of one conv layer, with bias:</p>
$$K \\times K \\times C_{\\mathrm{in}} \\times C_{\\mathrm{out}} + C_{\\mathrm{out}}.$$
<div class="formula-box">
<p><b>Example Q.</b> Input $32\\times 32$, one channel, $5\\times 5$ kernel, stride $1$, padding $0$, $6$ filters, bias on. Spatial size and parameter count?</p>
<p><b>A.</b> $(32 - 5)/1 + 1 = 28$, so six maps of $28\\times 28$. This is the LeNet-style step on the slides. Parameters $5\\times 5\\times 1\\times 6 + 6 = 156$.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Input length $16$, kernel $3$, stride $1$, padding $1$. Output length? A $1\\times 1$ convolution, stride $1$, padding $0$, on an image of length $N$?</p>
<p><b>A.</b> $(16 + 2 - 3)/1 + 1 = 16$. That is “same” padding. A $1\\times 1$ kernel gives $(N - 1) + 1 = N$. It does not change the grid. It mixes channels: one weight per input channel per output filter.</p>
</div>
<h3>Pooling and receptive field</h3>
<p>Max pooling routes the upstream gradient to the winning position, the same max gate as in backprop, and it has no kernel to train. A $2\\times 2$ window with stride $2$ halves each side.</p>
<div class="formula-box">
<p><b>Example Q.</b> $2\\times 2$ max pool, stride $2$, on a $28\\times 28$ map. Output size? Two stacked $3\\times 3$ convolutions, both stride $1$: receptive field?</p>
<p><b>A.</b> $(28-2)/2 + 1 = 14$. The first $3\\times 3$ sees $3\\times 3$. The second adds one pixel on each side, so the field is $5\\times 5$. A third $3\\times 3$ would make $7\\times 7$. Each extra $3\\times 3$ adds $2$.</p>
</div>
`
},
{
id: "d9",
label: "Train CNNs",
title: "Residuals, transfer, and the same training loop",
source: "Slide deck 9. The conv net is trained by the same five-step loop.",
html: `
<div class="callout"><b>Focus:</b> depth is made trainable by a skip. Transfer learning reuses early filters.</div>
<p>A residual block learns $F(x)$ and outputs</p>
$$y = F(x) + x.$$
<div class="formula-box">
<p><b>Example Q.</b> $F(x) = 0$. What is $y$, and what is $\\partial y/\\partial x$ along the skip?</p>
<p><b>A.</b> $y = x$. The skip has derivative $1$, so the gradient still crosses the block when $F$ is weak. That is the uninterrupted path the LSTM slides compare to the cell state. ResNet-152 is this idea at ImageNet depth. VGG stacked $3\\times 3$ convolutions without that skip.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> You have 200 labelled images and an ImageNet ResNet. What do you train, and what does overfitting look like if you train every weight from scratch?</p>
<p><b>A.</b> Keep the early filters, replace the 1,000-way head, and fine-tune the later stages. From scratch, a deep net can drive training loss to zero by memorising 200 images. Validation loss will not follow.</p>
</div>
`
},
{
id: "d10",
label: "RNNs",
title: "Sequences, BPTT, LSTM, GRU",
source: "Slide deck 10. One set of weights through time.",
html: `
<div class="callout"><b>Focus:</b> the same parameters at every step, a hidden state as memory, and a change of architecture when the gradient dies.</div>
<table>
<tr><th>Pattern</th><th>Lecture example</th></tr>
<tr><td>one-to-one</td><td>Ordinary classification.</td></tr>
<tr><td>one-to-many</td><td>Image captioning. CNN encodes, RNN writes words, from a start token to an end token.</td></tr>
<tr><td>many-to-one</td><td>Sentiment from the final state.</td></tr>
<tr><td>many-to-many, aligned</td><td>A label on every video frame.</td></tr>
<tr><td>many-to-many, lengths differ</td><td>Translation: encoder into one vector, then a decoder.</td></tr>
</table>
<h3>Vanilla recurrence</h3>
$$h_t = \\tanh(W_{hh} h_{t-1} + W_{hx} x_t), \\qquad y_t = W_{yh} h_t.$$
<p>Ignoring bias, hidden size $H$, input size $X$, output size $V$:</p>
$$H^2 + HX + VH.$$
<div class="formula-box">
<p><b>Example Q.</b> $H = 4$, $X = 3$, $V = 4$, no biases. How many parameters? Are the matrices different at each time?</p>
<p><b>A.</b> $W_{hh}$ is $4\\times 4 = 16$, $W_{hx}$ is $4\\times 3 = 12$, $W_{yh}$ is $4\\times 4 = 16$. Total $44$. The same three matrices are used at every step. Backprop through time sums the gradient of each shared matrix over the steps where it was used.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> Vocabulary $\\{e,h,l,o\\}$, training string “hello”. Target when the input is $h$? What does truncated BPTT change?</p>
<p><b>A.</b> Next-character pairs are $h\\to e$, $e\\to l$, $l\\to l$, $l\\to o$. The target is $e$. Truncated BPTT still carries $h_t$ forward, but it only backpropagates through a shorter window.</p>
</div>
<h3>Vanishing and exploding</h3>
<p>$\\partial h_t / \\partial h_0$ multiplies many copies of $W_{hh}$ and many copies of the $\\tanh$ derivative, which is at most $1$. Largest singular value above $1$: the product explodes. Below $1$: it vanishes. Clipping rescales a gradient whose norm exceeds a threshold. Clipping does not restore a product that has already gone to zero.</p>
<div class="formula-box">
<p><b>Example Q.</b> The gradient has norm $10$ and the clip threshold is $4$. What is the new vector’s norm, and which failure does this fix?</p>
<p><b>A.</b> Multiply the gradient by $4/10$. The new norm is $4$. That is the fix for exploding gradients. Vanishing gradients are why the slides change the recurrence.</p>
</div>
<h3>LSTM and GRU</h3>
$$c_t = f \\odot c_{t-1} + i \\odot g, \\qquad h_t = o \\odot \\tanh(c_t).$$
<p>$f$ forgets, $i$ writes, $g$ is the candidate, $o$ reveals the cell. The path from $c_t$ back to $c_{t-1}$ multiplies by $f$ elementwise. It does not multiply by $W_{hh}$.</p>
<div class="formula-box">
<p><b>Example Q.</b> $f = 0.5$, $c_{t-1} = 4$, $i = 0.5$, $g = 2$, and $o = 0$. New cell, and new hidden state?</p>
<p><b>A.</b> $c_t = 0.5\\times 4 + 0.5\\times 2 = 3$. $h_t = 0 \\cdot \\tanh(3) = 0$. The cell still holds $3$. The output gate hid it. If $f$ stays near $1$ and $i$ stays small, the cell mostly keeps its old value, which is the uninterrupted path.</p>
</div>
<div class="formula-box">
<p><b>Example Q.</b> What does a GRU drop, relative to those four LSTM roles, and when is a bidirectional RNN illegal?</p>
<p><b>A.</b> A GRU has a reset gate and an update gate. The update gate merges forget and input, so there are fewer parameters. A bidirectional net has already seen the future. That is legal for an offline sentence and illegal if you must predict at time $t$ before $x_{t+1}$ arrives.</p>
</div>
`
},
{
id: "d11",
label: "Transformers",
title: "Attention, positions, blocks",
source: "Slide deck 11, plus the scaled-dot-product code on the recap deck.",
html: `
<div class="callout"><b>Focus:</b> attention compares positions directly. Order is no longer implied by a recurrence, so you add a position.</div>
<h3>Scaled dot-product</h3>
$$\\mathrm{scores} = \\frac{Q K^\\top}{\\sqrt{d_k}}, \\qquad \\mathrm{output} = \\mathrm{softmax}(\\mathrm{scores})\\, V.$$
<p>A mask writes $-\\infty$ into forbidden scores before the softmax, so those weights become $0$. Self-attention builds $Q$, $K$ and $V$ from the same sequence.</p>
<div class="formula-box">
<p><b>Example Q.</b> $d_k = 64$ and one query-key dot product is $8$. What number enters the softmax? What enters if that position is masked?</p>
<p><b>A.</b> $\\sqrt{64} = 8$, so $8/8 = 1$. A masked position is set to $-\\infty$, and the softmax weight is $0$. Dividing by $\\sqrt{d_k}$ stops the dots growing with dimension and saturating the softmax.</p>
</div>
<h3>Heads and the block</h3>
<p>Multi-head attention splits $d_{\\mathrm{model}}$ into $h$ equal heads, each of width $d_{\\mathrm{model}}/h$. The block on the recap diagram is multi-head attention, add and norm, a position-wise feed-forward with a ReLU, add and norm. Decoder self-attention is causal. Encoder self-attention sees the whole source.</p>
<div class="formula-box">
<p><b>Example Q.</b> $d_{\\mathrm{model}} = 512$, $h = 8$. Width of one head? Why add a positional encoding to the token embeddings instead of relying on the recurrence?</p>
<p><b>A.</b> $512/8 = 64$. There is no recurrence, so a shuffle of the token embeddings would look the same. The encoding puts order back. A seq2seq RNN that compresses the source into one vector $h_T$ drops information on a long sentence. Attention lets each output step look at every source position.</p>
</div>
`
},
{
id: "d12",
label: "Generative",
title: "Autoencoders, VAEs, GANs, diffusion",
source: "Slide deck 12. The training signal is $x$, not a separate label.",
html: `
<div class="callout"><b>Focus:</b> four families on the overview slide. Only one of them writes an exact likelihood with no bound.</div>
<h3>Chain rule density</h3>
$$p(x) = \\prod_i p(x_i \\mid x_1,\\ldots,x_{i-1}).$$
<div class="formula-box">
<p><b>Example Q.</b> Two binary coordinates. $p(x_1 = 1) = 1/2$ and $p(x_2 = 1 \\mid x_1 = 1) = 1/5$. What is $p(x_1 = 1, x_2 = 1)$, and which model on the slide is this?</p>
<p><b>A.</b> $(1/2)\\times(1/5) = 1/10$. That product is the joint, with no bound. It is a fully visible belief network. Sampling draws $x_1$, then $x_2$ given $x_1$.</p>
</div>
<h3>Autoencoder and VAE</h3>
<p>A plain autoencoder minimises reconstruction and has no prior. A VAE encoder outputs $\\mu$ and $\\sigma$, and the sample is</p>
$$z = \\mu + \\sigma \\odot \\varepsilon, \\qquad \\varepsilon \\sim \\mathcal{N}(0, I).$$
<p>The loss is reconstruction plus a KL term that pulls the encoder’s distribution toward the prior, usually $\\mathcal{N}(0,I)$. That objective is a lower bound, not the chain-rule joint above.</p>
<div class="formula-box">
<p><b>Example Q.</b> $\\mu = 1$, $\\sigma = 2$, $\\varepsilon = 0.5$. What is $z$, and why is the randomness written as $\\varepsilon$ rather than “draw $z$ from $\\mathcal{N}(\\mu,\\sigma^2)$” inside the graph?</p>
<p><b>A.</b> $z = 1 + 2\\times 0.5 = 2$. $\\varepsilon$ does not depend on the weights, so the gradient reaches $\\mu$ and $\\sigma$. A draw with no path back to $\\mu$ and $\\sigma$ would block the update. New images are made by drawing $z$ from the prior and decoding. A plain autoencoder has no such prior.</p>
</div>
<h3>GAN and diffusion</h3>
<p>A generator maps noise to a fake. A discriminator scores real versus fake. There is no $\\log p(x)$ in the training objective. Diffusion adds noise in a long forward chain and trains the reverse denoising step. Sampling starts from noise.</p>
<div class="formula-box">
<p><b>Example Q.</b> You need both new images and an exact numerical likelihood. VAE, GAN, or the chain-rule model? What goes wrong if a GAN discriminator becomes perfect?</p>
<p><b>A.</b> The chain-rule model. A VAE optimises a lower bound. A GAN does not train a likelihood. If the discriminator is perfect, every fake is confidently rejected and the generator’s gradient flattens. Mode collapse is the other failure: the generator emits only a few kinds of sample.</p>
</div>
`
}
];

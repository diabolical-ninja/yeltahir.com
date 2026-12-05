---
title: "Why offshoring is always bigger than you think"
date: 2026-12-05T00:00:00+11:00
draft: false

resources:
  - name: featured-image
    src: offshoring-cover.jpg

toc:
  auto: false

math:
  enable: true
---

There's been a lot of talk lately regarding big companies offshoring. Lots of reasons are given; access to talent, preparing for AI transformation and others. But the core reason is always cost. Reducing cost.

When these announcements are made, other than the general dislike, there's often quite a large surprise at the size and scale of the offshoring.

I'm often quite surprised at the surprise! The maths is clear. It only works with large numbers.

Let's set up the model. We start with an entirely onshore workforce, keep total headcount constant, and replace each role moved offshore one-for-one. Obviously there are other costs involved in running a business but typically people represent the largest cost.

If our total workforce is *N* people, earning an average onshore salary of $S_{\text{on}}$, our starting total cost is:

$$
C_0=N\times S_{\text{on}}
$$

We'd like to reduce salary cost by $X\\%$:

$$
C_{\text{target}}=C_0\left(1-\frac{X}{100}\right)
$$

To get there, we move a proportion $p$ of the workforce offshore. The proportion remaining onshore is $1-p$. Our new cost is therefore:

$$
C_1=N(1-p)S_{\text{on}}+NpS_{\text{off}}
$$

Let's assume the average offshore salary is $Y\\%$ of an equivalent onshore role. We can represent this as:

$$
S_{\text{off}}=\frac{Y}{100}S_{\text{on}}
$$

Substituting this in & cleaning it up a bit, we get:

$$
C_1=C_0\left[1-p\left(1-\frac{Y}{100}\right)\right]
$$

We aren’t just interested in a new cost though, we’re specifically interested in our target cost, which means:

$$
C_1=C_{\text{target}}
$$

Or represented another way:

$$
C_0\left[1-p\left(1-\frac{Y}{100}\right)\right]=C_0\left(1-\frac{X}{100}\right)
$$

Wriggling things around and cleaning it up gives a formula for the cost reduction. The savings % is equal to the proportion of roles moved multiplied by the savings per role.

$$
\frac{X}{100}=p\left(1-\frac{Y}{100}\right)
$$

Or rearranging for $p$:

$$
p=\frac{X/100}{1-Y/100}
$$

For example if we want to save 5% and offshore roles cost 50% of onshore we get:

$$
p = \frac{0.05}{1 - 0.5} = 10\\%
$$

| Target Savings | $S_{\text{off}}$ | Workforce required offshore |
| --- | --- | --- |
| 5% | 30% | 7.1% |
| 10% | 50% | 20% |
| 25% | 75% | 100% |

{{< image src="offshoring-savings-targets.png" alt="Lines for 5%, 15%, and 30% total salary savings. When offshore roles pay 50% less, 10%, 30%, and 60% of the workforce must move offshore, respectively. Each line starts where 100% of roles must move." linked=false >}}

{{< image src="offshoring-savings.png" alt="Share of the workforce that must move offshore to cut salary costs by 30%: 37.5%, 50%, or 75% when offshore salaries are 20%, 40%, or 60% of onshore salaries, respectively." linked=false >}}

This tells us two things:

1. As the discount on offshore relative to onshore shrinks, the proportion required to obtain a given saving grows exponentially.
2. We can never move more than 100% of the workforce, ignoring redundancies, and thus the maximum saving is exactly the wage gap.

In order to achieve meaningful savings, a sizeable portion of the workforce must move. This is largely why, when you hear company announcements about offshoring, it's never a few jobs here or a few jobs there it’s “...this many thousand to move…”. Anything less and it's not worth it.

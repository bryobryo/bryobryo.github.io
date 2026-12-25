---
title: 4.3_解析函数的Taylor展开式
date: 2026-12-25 20:22:03
categories:
  - [ComplexAnalysis,Chapter4]
mathjax: true
---

# §4.3 解析函数的 Taylor 展开式

## Taylor 定理

**Taylor（泰勒）定理** 设 $f(z)$ 在区域 $D$ 内解析，$a\in D$，且圆 $K:|z-a|<R$ 包含于 $D$，则 $f(z)$ 在 $K$ 内可以唯一地展开为幂级数

$$
f(z)=\sum_{n=0}^{\infty}c_n(z-a)^n,
$$

其中系数为

$$
c_n=\frac{1}{2\pi i}\oint_{\Gamma_\rho}
\frac{f(\zeta)}{(\zeta-a)^{n+1}}\,d\zeta
=\frac{f^{(n)}(a)}{n!},
\qquad n=0,1,2,\ldots.
$$

$\Gamma_\rho$ 为逆时针圆周 $|\zeta-a|=\rho$，其中 $0<\rho<R$。

**证明** 固定圆 $K$ 内任意一点 $z$，选取满足 $|z-a|<\rho<R$ 的圆周 $\Gamma_\rho$。由柯西积分公式，

$$
f(z)=\frac{1}{2\pi i}\oint_{\Gamma_\rho}
\frac{f(\zeta)}{\zeta-z}\,d\zeta.
$$

将被积函数改写为

$$
\frac{f(\zeta)}{\zeta-z}
=\frac{f(\zeta)}{\zeta-a}
\cdot\frac{1}{1-\frac{z-a}{\zeta-a}}.
$$

当 $\zeta\in\Gamma_\rho$ 时，

$$
\left|\frac{z-a}{\zeta-a}\right|
=\frac{|z-a|}{\rho}<1,
$$

由等比级数可得

$$
\frac{1}{1-\frac{z-a}{\zeta-a}}
=\sum_{n=0}^{\infty}\left(\frac{z-a}{\zeta-a}\right)^n.
$$

右侧级数关于 $\zeta$ 在圆周上一致收敛；乘以有界连续函数 $\frac{f(\zeta)}{\zeta-a}$ 后仍一致收敛。因此可以逐项积分：

$$
\begin{aligned}
f(z)
&=\sum_{n=0}^{\infty}
\left[\frac{1}{2\pi i}\oint_{\Gamma_\rho}
\frac{f(\zeta)}{(\zeta-a)^{n+1}}\,d\zeta\right](z-a)^n\\
&=\sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(z-a)^n.
\end{aligned}
$$

由幂级数系数的唯一性，展开式唯一。

## 在收敛圆周上的情况

**定理** 设幂级数 $\sum c_n(z-a)^n$ 的收敛半径为 $0<R<+\infty$，和函数为 $f(z)$。则在收敛圆周 $|z-a|=R$ 上至少存在一个不能解析延拓的点。

**证明** 反设 $f(z)$ 可解析延拓到收敛圆周上的每一点。利用圆周的紧性，可选取有限个解析邻域覆盖圆周，且这些局部延拓在重叠处相容。于是 $f(z)$ 可解析延拓到一个更大的同心圆 $|z-a|<R+\delta$（$\delta>0$）内。

延拓后的函数在 $a$ 处各阶导数与原函数相同，因而在 $a$ 处的 Taylor 展开式也相同。这样原级数的收敛半径至少为 $R+\delta$，与 $R$ 是其收敛半径矛盾。

**推论** 求 Taylor 展开式的收敛半径，可寻找从展开中心 $a$ 出发，在该解析分支上不能解析延拓的最近点 $b$：

$$
R=|b-a|.
$$

若该函数为整函数，则 $R=+\infty$。

**注意** 即使幂级数在收敛圆周上处处收敛，和函数也仍可能在圆周上有奇点。

> **例（收敛圆周上的奇点）**
>
> $$
> f(z)=\sum_{n=1}^{\infty}\frac{z^n}{n^2},\qquad R=1.
> $$

**解** 在 $|z|=1$ 上，$\sum \left|\frac{z^n}{n^2}\right|=\sum \frac{1}{n^2}$ 收敛，故原级数在闭圆 $|z|\leq1$ 上绝对且一致收敛。但是在圆内

$$
f'(z)=1+\frac{z}{2}+\frac{z^2}{3}+\cdots
=\sum_{n=1}^{\infty}\frac{z^{n-1}}{n}.
$$

当 $z$ 沿实轴在单位圆内趋于 $1$ 时，$f'(z)\to+\infty$，故 $z=1$ 是阻碍 $f$ 解析延拓的奇点。

## 常用函数的 Taylor 展开式

> **例 4.6（指数函数）**
>
> $$
> e^z=\sum_{n=0}^{\infty}\frac{z^n}{n!}
> =1+z+\frac{z^2}{2!}+\cdots,\qquad |z|<+\infty.
> $$

<!-- -->

> **例 4.7（三角函数）** 由 Euler 公式，
>
> $$
> \begin{aligned}
> \cos z
> &=\frac{e^{iz}+e^{-iz}}{2}\\
> &=\sum_{n=0}^{\infty}\frac{(-1)^nz^{2n}}{(2n)!},\\[4pt]
> \sin z
> &=\frac{e^{iz}-e^{-iz}}{2i}\\
> &=\sum_{n=0}^{\infty}\frac{(-1)^nz^{2n+1}}{(2n+1)!}.
> \end{aligned}
> $$
>
> 两者的收敛半径均为 $+\infty$。

<!-- -->

> **例 4.8（对数函数）** $\ln(1+z)$ 的分支点为 $-1$ 与 $\infty$。将复平面沿实轴从 $-1$ 向负无穷远处割开，在所得区域内可取无穷多个单值解析分支。先取主值分支 $\operatorname{Log}(1+z)$，使 $\operatorname{Log}1=0$。
>
> 其 Taylor 系数为
>
> $$
> c_n=\frac{(-1)^{n-1}}{n},\qquad n=1,2,\ldots,
> $$
>
> 故
>
> $$
> \operatorname{Log}(1+z)=z-\frac{z^2}{2}+\frac{z^3}{3}-\cdots+
> \frac{(-1)^{n-1}}{n}z^n+\cdots,\qquad |z|<1.
> $$
>
> 各解析分支的展开式为
>
> $$
> [\ln(1+z)]_k=2k\pi i+
> \sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n} z^n,
> \quad |z|<1,\quad k\in\mathbb Z.
> $$

<!-- -->

> **例（广义二项式展开）** 取在 $z=0$ 处函数值为 $1$ 的解析分支：
>
> $$
> \begin{aligned}
> (1+z)^\alpha
> &=\sum_{n=0}^{\infty}\binom{\alpha}{n}z^n\\
> &=1+\alpha z+\frac{\alpha(\alpha-1)}{2!}z^2+\cdots,
> \qquad |z|<1,
> \end{aligned}
> $$
>
> 其中 $\binom{\alpha}{0}=1$，$\binom{\alpha}{n}=\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}$。

## Taylor 展开的例题

> **例 4.10** 将 $\frac{e^z}{1-z}$ 展开为 $z$ 的幂级数。

**解** 最近奇点为 $z=1$，故 $R=1$。在 $|z|<1$ 内，

$$
e^z=\sum_{n=0}^{\infty}\frac{z^n}{n!},
\qquad
\frac{1}{1-z}=\sum_{n=0}^{\infty}z^n.
$$

两个绝对收敛级数作柯西积：

$$
\begin{aligned}
\frac{e^z}{1-z}
&=\sum_{n=0}^{\infty}\left(\sum_{k=0}^n\frac{1}{k!}\right)z^n\\
&=1+\left(1+\frac{1}{1!}\right)z
+\left(1+\frac{1}{1!}+\frac{1}{2!}\right)z^2\\
&\quad+\left(1+\frac{1}{1!}+\frac{1}{2!}+\frac{1}{3!}\right)z^3+\cdots.
\end{aligned}
$$

> **例 4.11** 将 $\sqrt{z+i}$ 的主值分支展开为 $z$ 的幂级数。

**解** 最近分支点为 $z=-i$，取 $\sqrt{i}=\frac{1+i}{\sqrt{2}}$。在 $|z|<1$ 内，

$$
\begin{aligned}
\sqrt{z+i}
&=\sqrt{i}\left(1+\frac{z}{i}\right)^{\frac{1}{2}}\\
&=\frac{1+i}{\sqrt2}\left[1+\frac{1}{2}\frac{z}{i}
+\frac{\frac{1}{2}(-\frac{1}{2})}{2!}\left(\frac{z}{i}\right)^2+\cdots\right]\\
&=\frac{1+i}{\sqrt2}\left(1-\frac{i}{2}z+\frac{1}{8}z^2+\cdots\right).
\end{aligned}
$$

其收敛半径 $R=1$。

> **例 4.13** 将 $f(z)=\frac{z}{z+2}$ 展开为 $z-1$ 的幂级数。

**解**

$$
\begin{aligned}
f(z)
&=1-\frac{2}{z+2}\\
&=1-\frac{2}{3}\cdot\frac{1}{1+\frac{z-1}{3}}\\
&=1-\frac{2}{3}\sum_{n=0}^{\infty}(-1)^n\left(\frac{z-1}{3}\right)^n\\
&=\frac{1}{3}+\frac{2}{3}\sum_{n=1}^{\infty}
(-1)^{n-1}\frac{(z-1)^n}{3^n}.
\end{aligned}
$$

最近奇点为 $z=-2$，所以 $R=|-2-1|=3$，收敛域为 $|z-1|<3$。

> **例 4.14** 设
>
> $$
> \frac{1}{1-z-z^2}=\sum_{n=0}^{\infty}c_nz^n.
> $$
>
> 1. 证明 $c_n=c_{n-1}+c_{n-2}$（$n\geq2$）。
> 2. 求展开式的前五项。
> 3. 求收敛域。

**解**

(1) **方法一：系数积分公式。** 取充分小的正向圆周 $\Gamma_\rho$，则

$$
c_n=\frac{1}{2\pi i}\oint_{\Gamma_\rho}
\frac{1}{(1-\zeta-\zeta^2)\zeta^{n+1}}\,d\zeta.
$$

当 $n\geq2$ 时，

$$
\begin{aligned}
c_{n-1}+c_{n-2}
&=\frac{1}{2\pi i}\oint_{\Gamma_\rho}
\frac{\zeta+\zeta^2}{(1-\zeta-\zeta^2)\zeta^{n+1}}\,d\zeta\\
&=c_n-\frac{1}{2\pi i}\oint_{\Gamma_\rho}\frac{d\zeta}{\zeta^{n+1}}\\
&=c_n.
\end{aligned}
$$

**方法二：待定系数法。**

$$
\begin{aligned}
1&=(1-z-z^2)(c_0+c_1z+c_2z^2+\cdots)\\
&=c_0+(c_1-c_0)z
+\sum_{n=2}^{\infty}(c_n-c_{n-1}-c_{n-2})z^n.
\end{aligned}
$$

比较同次幂系数，得所需递推关系，且 $c_0=c_1=1$。

(2) 由递推式依次得到 $c_2=2$、$c_3=3$、$c_4=5$，故

$$
\frac{1}{1-z-z^2}=1+z+2z^2+3z^3+5z^4+\cdots.
$$

(3) 解 $1-z-z^2=0$，得 $z=\frac{-1\pm\sqrt{5}}{2}$。与原点最近的奇点为 $\frac{\sqrt{5}-1}{2}$，故

$$
|z|<\frac{\sqrt5-1}{2}.
$$

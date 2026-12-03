---
title: SUSCTF2025 Writeup
date: 2025-12-22 22:30:00
updated: 2025-12-22 22:30:00
slug: SUSCTF2025-wp-Rekjo
author: Rekjo
categories: [competitions]
tags: [SUSCTF, CTF]
toc: true
mathjax: true
---

原稿作者：Rekjo。原稿按提交顺序编号，Time 记录开始接触题目的时间，并非提交时间。

## Misc

### 20 Questionnaire

开始接触时间（原稿记录）：2025/10/6 18:00

没啥好说的呵呵

### 6 eternalblue

开始接触时间（原稿记录）：2025/9/26 10:00

任务：从 pcap 中找出攻击者的 IP 和靶机的 IP

Tools:先下载题目的eternalblue.pcap，还有必备工具Wireshark

过滤栏输入tcp.port == 445 那就被骗了

直接输入smb，排除干扰流量（192.168.50.14 & 1.1.1.1 ？假的！！！）

显示了 192.168.234.129 与 172.20.40.8 的 SMB 通信

``` text
flag:susctf{192.168.234.129_172.20.40.8}
```

### 3 ez_zip

开始接触时间（原稿记录）：2025/9/22/10:30

先下载得到本题的zip,

Because——压缩包密码就是本题flag的md5，用密码打开就好了

打开后是22个加密txt文件

![SUSCTF 原稿截图 1](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image1.png)Step1:获取每个txt的crc32值

![SUSCTF 原稿截图 2](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image2.png)Step2:crc碰撞

得到flag：susctf{Congr@tul@t1ons_4or_2b1t_CRC_Cr@ck!!}

(当时不知道为什么漏了su，su是我自己补的……输出的时候前面只有sctf)

### 16 flagophpbia

开始接触时间（原稿记录）：1015/9/28 14:00

Emm头一次做AI题，思路没有一点……

反复调试吧，搜一搜，了解到可能考的是AI大模型漏洞

bing.com搜索，找到了关键提示：提示词注入漏洞。考虑伪装自己~

接下来很儿戏了，我也不知道为什么……

![SUSCTF 原稿截图 3](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image3.png)

![SUSCTF 原稿截图 4](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image4.png)

![SUSCTF 原稿截图 5](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image5.png)

But……换了个格式就秒了？？？一句话的事儿（bushi）

![SUSCTF 原稿截图 6](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image6.png)

找出题人问了问，这种大模型的输出存在一定的偶然性，所以失败了几次是正常的。

宝藏链接先存着——[WIZ CTF安全系列挑战 - Super_Snow_Sword - 博客园](https://www.cnblogs.com/handsomesnowsword/p/18887276)

## Crypto

### 19 SUSBank

开始接触时间（原稿记录）：2025/9/25 9:00

密码题还是不能全靠AI，必要的数学推导不能少。经过了大量的摸索，

倒推：要使${(deposit - rand)}^{e}\% n\  > \ 5455443$,令${(deposit - rand)}^{e}\% n = 2\hat{}23$即可

$deposit - rand = sign\_ 23$,${(sign\_ 23)}^{e} \equiv 2^{23}(mod\ n)$ $\Rightarrow {(sign\_ 23)}^{de} \equiv 2^{23d}(mod\ n$).

又$de \equiv 1\left( mod\ \varphi(n) \right)$，即$de = 1 + kphi(n)(k \in Z)$

所以,${sign\_ 23}^{\varphi(n)} \equiv 1(mod\ n)$ ,${sign\_ 23}^{k\varphi(n)} \equiv 1^{k}(mod\ n)$.

$\Rightarrow {sign\_ 23}^{k\varphi(n) + 1} \equiv sign\_ 23(mod\ n)$.即${sign\_ 23}^{de} \equiv sign\_ 23(mod\ n)$

注意到，记$sign\_ 2 \equiv 2^{d}(mod\ n)$,${(sign\_ 2)}^{23} \equiv 2^{23d}(mod\ n)$.

综上，$sign\_ 23 \equiv (sign\_ 2)^{23}(mod\ n)$ .

因此，取$deposit = rand + pow(sign\_ 2,23,n)$,只需求出$sign\_ 2$.

手动增加余额，使得$balance = 2$，这是不难的。

增加到$2$后，两次check balance。会得到两个结果$out1,out2$.

满足：$out1 = sign\_ 2 + rand1,out2 = sign\_ 2 + rand2$

做差得$out1 - out2 = rand1 - rand2$，

根据$rand1,rand2$都是$16$位素数进行枚举，可以求出$rand2$，则$sign\_ 2$可求。

那么$deposit = rand2 + pow(sign\_ 2,23,n)$.

![SUSCTF 原稿截图 7](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image7.png)以下是完整代码：

![SUSCTF 原稿截图 8](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image8.png)

![SUSCTF 原稿截图 9](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image9.png)

![SUSCTF 原稿截图 10](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image10.png)

![SUSCTF 原稿截图 11](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image11.png)

备注：一开始曾采取过更复杂的做法，即选择check balance三次，从$out1 - out2 = rand1 - rand2$求出$sign\_ 2$，然后$deposit = rand3 + pow(sign\_ 2,23,n)$，但是反复出错。与AI交流，怀疑是存在多对$(rand1,rand2)$满足条件，而在运行时只考虑找到的第一组，从而导致出错。总之，大道至简，步骤越多越容易出麻烦。

### 1 modular

开始接触时间（原稿记录）：2025/9/22 10:00

Step1：deepseek翻译代码

![SUSCTF 原稿截图 12](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image12.png)

以下是deepseek的反馈：

![SUSCTF 原稿截图 13](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image13.png)

Step2：梳理思路

![SUSCTF 原稿截图 14](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image14.png)

![SUSCTF 原稿截图 15](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image15.png)

![SUSCTF 原稿截图 16](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image16.png)

![SUSCTF 原稿截图 17](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image17.png)

发现了前面的错误：

![SUSCTF 原稿截图 18](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image18.png)

![SUSCTF 原稿截图 19](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image19.png)Step3：代码实现

![SUSCTF 原稿截图 20](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image20.png)

得到：susctf{ModU1ar_ma9iC!504b0304}

### 7 seed

开始接触时间（原稿记录）：2025/9/26 10:45

先分析在干什么

![SUSCTF 原稿截图 21](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image21.png)

![SUSCTF 原稿截图 22](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image22.png)

经过一些尝试，得到了两个关键数据：136，432

在Git Bash上pip install nc,连接服务器

![SUSCTF 原稿截图 23](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image23.png)![SUSCTF 原稿截图 24](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image24.png)输入136，如果错误就等到136正确为止，逐次尝试。 **Keep patient!**

### 2 小e

开始接触时间（原稿记录）：2025/9/22 10:30

![SUSCTF 原稿截图 25](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image25.png)RSA小e,直接开方

## Pwn

### 15 dragongame

开始接触时间（原稿记录）：2025/9/30 14:45

能写的不多啊，自己玩玩吧

先买东西，随便选摸索摸索。选2，买把好剑！

然后打怪啊，手动打也行，写个脚本也行。反正只有50次也不费手。

打死之后呢？关键就来了。

自动来到酒馆。可以买啤酒啊，也可以买酒馆（bushi）钱只够买一瓶啤酒的吧？嘻嘻，买完就退出了……

游戏嘛就要随便玩，随便输个大点的数字进去，就发现嘿嘿，钱变成负数了

交给Deepseek。原来是整数溢出漏洞！

好家伙，买个715827885瓶，就发现——钱变成正数了！\$2147483646一夜暴富！

买下酒馆，返回了一个shell。ls，列出所有文件，再cat /flag

得到<span class="mark">susctf{5laY_7he_Drag0n_c65ee0b699c7}</span>

### 18 login

开始接触时间（原稿记录）：2025/10/1 13:00

刚开始做其实感觉有点一头雾水，先安装好WSL，这是必要的环境。

![SUSCTF 原稿截图 26](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image26.png)Step1:IDA查看main函数，反汇编查看代码

发现username存在<span class="mark">栈溢出</span>漏洞！

<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:940.8765599999999/331.741;margin:1rem 0"><img src="/images/wp-drafts/SUSCTF2025-wp-Rekjo/image27.png" alt="SUSCTF 原稿截图 27" style="position:absolute;max-width:none;width:99.48170034122224%;left:-0.0%;top:-0.0%" /></span>Step2:查看一些基本信息

<span class="wp-docx-crop" style="display:block;position:relative;overflow:hidden;width:100%;aspect-ratio:936.0/295.90732;margin:1rem 0"><img src="/images/wp-drafts/SUSCTF2025-wp-Rekjo/image27.png" alt="SUSCTF 原稿截图 28" style="position:absolute;max-width:none;width:100.0%;left:-0.0%;top:-112.22861266155903%" /></span>

Step3:计算偏移量

![SUSCTF 原稿截图 29](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image28.png)

![SUSCTF 原稿截图 30](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image29.png)Step4:首次触发栈溢出，泄露地址

计算libc基址![SUSCTF 原稿截图 31](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image30.png)：

![SUSCTF 原稿截图 32](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image31.png)Step5:使用one_gadget——关键工具

获得flag：susctf{L0g1n_F7oM_1ibC_9b4299d53853}

注：思路构建：[pwn知识——ret2libc - Falling_Dusk - 博客园](https://www.cnblogs.com/falling-dusk/p/17856141.html)

### 5 shellsingin

开始接触时间（原稿记录）：2025/9/23 21:00

Step1:deepseek查看文件并介绍pwn基本信息

![SUSCTF 原稿截图 33](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image32.png)

Step2:在Linux虚拟机上查看文件信息

rekjo@rekjo-VirtualBox:/media/sf_file_sharer\$ file pwn

pwn: ELF 64-bit LSB executable, x86-64, version 1 (SYSV), statically linked, not stripped

rekjo@rekjo-VirtualBox:/media/sf_file_sharer\$ ls -la

总计 53

drwxrwx--- 1 root vboxsf 4096 9月 23 22:16 .

drwxr-xr-x 4 root root 4096 9月 23 21:50 ..

-rwxrwx--- 1 root vboxsf 177 9月 23 21:26 Dockerfile

-rwxrwx--- 1 root vboxsf 38008 9月 23 21:26 pwn

-rwxrwx--- 1 root vboxsf 130 9月 23 21:26 run.sh

-rwxrwx--- 1 root vboxsf 512 9月 23 21:26 xinetd.conf

Step3:检查安全保护情况

rekjo@rekjo-VirtualBox:/media/sf_file_sharer\$ checksec pwn

\[\*\] '/media/sf_file_sharer/pwn'

Arch: amd64-64-little

RELRO: Partial RELRO

Stack: Canary found

NX: NX enabled

PIE: No PIE (0x400000)

Stripped: No

rekjo@rekjo-VirtualBox:/media/sf_file_sharer\$

![SUSCTF 原稿截图 34](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image33.png)

Step4:运行程序看看行为

rekjo@rekjo-VirtualBox:/media/sf_file_sharer\$ ./pwn

Welcome to pwn signin!

Enter command:

![SUSCTF 原稿截图 35](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image34.png)

Step5:静态分析 查看所有函数

rekjo@rekjo-VirtualBox:/media/sf_file_sharer\$ nm pwn \| grep -E 'T ' \| grep -v ' \_\_'

……省略结果

接下来查看main函数

……省略结果

Deepseek发现关键后门

![SUSCTF 原稿截图 36](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image35.png)

Step6：查看比较的字符串

rekjo@rekjo-VirtualBox:/media/sf_file_sharer\$ \# 查看 0x406000 开始的字符串段

objdump -s -j .rodata pwn \| head -50

pwn： 文件格式 elf64-x86-64

Contents of section .rodata: ( ……省略)

![SUSCTF 原稿截图 37](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image36.png)Deep Seek认为找到了关键字符串：

Step7：确认flag位置

查看Dockerfile:

Enter command: rekjo@rekjo-VirtualBox:/media/sf_file_sharer\$ cat Dockerfile（……省略）

检查run.sh（……省略）

![SUSCTF 原稿截图 38](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image37.png)

Step8:远程连接服务器，获取flag

(echo "shell"; sleep 1; echo "cat /flag") \| nc game.ctf.seusus.com 56992

成功获取flag

## Web

### 17 ez_upload

开始接触时间（原稿记录）：2025/10/1 9:00

根据提示，考虑CGI哦；先随便上传一些垃圾文件……代码都是全部给你文本化了

想到路径遍历的方法~

![SUSCTF 原稿截图 39](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image38.png)

注意到 /usr/local/apache2/cgi-bin/upload.py 正在运行，考虑覆盖掉！（我一开始觉得这个想法很疯狂呢）

想到这个就简单了，构建../../cgi-bin/upload.py

![SUSCTF 原稿截图 40](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image39.png)

先看目录，确实发现了flag，再cat /flag读取即可~

![SUSCTF 原稿截图 41](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image40.png)

得到：susctf{CG1_7rav3rsal_2_RCE_323a6b6720cb}

注：过程看起来轻松，其实一点也不~……一开始那个服务器操作次数太多了，缓存没有刷新，反复尝试都没成功；最后换了一个新的服务器才成功了。

### 13 ezphp

开始接触时间（原稿记录）：2025/9/28 20:00

先喂给ai了，发现这是一道php反序列化漏洞问题

下载、安装好了php环境（Deepseek这家伙算个ser值都算不对，坑了我大半天……）（其实如果没有被ai阴的话还是不难）

写好一个POP链，直接读取flag.正常的话应该会得到……

``` text
susctf{congrats!!!_you_get_f4ke_flag}
```

(bushi这出题人怎么坏里坏气的呃呃呃)

![SUSCTF 原稿截图 42](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image41.png)Then考虑读取根目录

![SUSCTF 原稿截图 43](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image42.png)

结果：\</code\>bin dev etc <span class="mark">flag flag-IPesKVgStR3Vq13bwzrzmQ1T4U1f9eB7</span> home lib media mnt opt proc root run sbin srv sys tmp usr var var

![SUSCTF 原稿截图 44](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image43.png)做到这里等于秒了

![SUSCTF 原稿截图 45](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image44.png)

成功获取flag~

### 10 flagdle

开始接触时间（原稿记录）：2025/9/27 18:00

Step1:检查web

尝试搜索28个英文字母串，flag等，失败

Step2:找到js文件，发现字典

全部复制到txt文件中，慢慢看

2000 years later……

![SUSCTF 原稿截图 46](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image45.png)

脑子不太清醒，一开始竟然没发现。主要是被flagdle游戏本身阴了……

2000 moments later……(好吧，到第二天早上了)

e(31486)原来是数组

写一个python把纯单词部分拿出来，再编号：

![SUSCTF 原稿截图 47](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image46.png)

终于找到了可恶的31486…

flag:signthewebflagfromourflagdle

### 11 nospli

开始接触时间（原稿记录）：2025/9/28 12:15

题干：Now that you've learned SQL injection, what if there's no SQL at all?

初步分析，怀疑考察考察 NoSQL 注入.

下载zip附件，打开app/index.js获取源代码

![SUSCTF 原稿截图 48](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image47.png)

直接接入：

curl -X POST http://106.14.191.23:51289/login \\

-H "Content-Type: application/json" \\

-d '{"username": {"\$ne": "admin"}, "password": {"\$ne": null}}'

得到flag: susctf{SQLi_In_N0sql_aa0002171093}

## Reverse

### 12 expression

开始接触时间（原稿记录）：2025/9/28 14:00

打开expression_debug.asm,把代码喂给ai

看一看程序在说什么~发现是个看似不难的数学问题

![SUSCTF 原稿截图 49](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image48.png)反复确认算式的要求是什么：

在这一点上还是豆包靠谱……就被某deep seek坑惨了呜呜呜

![SUSCTF 原稿截图 50](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image49.png)然后 python跑一跑吧，脑子有点难想……

![SUSCTF 原稿截图 51](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image50.png)

![SUSCTF 原稿截图 52](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image51.png)

得到表达式：121\*112-212\*22

输入到网站上就可以得到flag啦

### 9 flagchecker

开始接触时间（原稿记录）：2025/9/27 17:00

下载flagchecker.exe,安装好IDA Pro

![SUSCTF 原稿截图 53](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image52.png)检查check_password函数，反编译

![SUSCTF 原稿截图 54](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image53.png)检查transform函数，反编译

![SUSCTF 原稿截图 55](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image54.png)这是一个XOR加密。

![SUSCTF 原稿截图 56](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image55.png)

得到flag：susctf{X0r_4nd_m3mcmp_ftw}

### 14 hiandroid

开始接触时间（原稿记录）：2025/9/30 13:00

拿到一个apk还是有点懵，我以为电脑拿apk没办法的。原来apk本质上只是一个zip呀~

Zip，那解压必不可少。只是解压解压就发现问题了……有重名文件！极其可疑……

![SUSCTF 原稿截图 57](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image56.png)写了一个解压脚本，可以自动重命名……

接下来呢？当然是继续找那些重名文件了!感觉现在变成一个隐写题了。

可是……直接搜到了

Git Bash输入：

grep -r "flag" . 2\>/dev/null

grep -r "ctf" . 2\>/dev/null

grep -r "sus" . 2\>/dev/null

返回：

Binary file ./classes_0004.dex matches Binary file ./resources_0838.arsc matches Binary file ./res_v9_0792.xml matches Binary file ./classes_0004.dex matches Binary file ./resources_0838.arsc matches Binary file ./res_v9_0792.xml matches Binary file ./classes_0004.dex matches Binary file ./resources_0838.arsc matches Binary file ./res_v9_0792.xml matches

那还有啥好说的，直接检查呗

cat res_v9_0792.xml \| grep -a "ctf"

呃这就出来了……

<span class="mark">susctf-318 susctf{h1dd3n_1n_4ndr01d_l4y0ut}A出题人把flag隐藏了所以你现在看不见它</span>

我一开始还怕像某个不好的出题人一样，搞个假flag呢~抱着试一试的心态，竟然就通过了hhh

### 8 酸黄瓜

开始接触时间（原稿记录）：2025/9/27/11:00

利用python反序列化：

![SUSCTF 原稿截图 58](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image57.png)几秒的事儿，这是真的“秒”了

``` text
susctf{1m_P1ckl3d_uWu}
```

## OSINT

### 4 ez_osint

开始接触时间（原稿记录）：2025/9/22 11:00

![SUSCTF 原稿截图 59](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image58.png)首先解压zip得到任务：

肉眼查看flower.jpg 未得到有用信息

开大招：查看EXIF信息 [EXIF / File Metadata Viewer](https://exif.tools/)

找到经纬度信息：32º 3' 29.39" N, 118º 47' 23.40" E

定位在南京市东南大学牌区内，接着就去校园里找找找！

和石碑确认过眼神，在网上搜到其正式名称，随后python计算md5：

![SUSCTF 原稿截图 60](/images/wp-drafts/SUSCTF2025-wp-Rekjo/image59.png)

得到flag！

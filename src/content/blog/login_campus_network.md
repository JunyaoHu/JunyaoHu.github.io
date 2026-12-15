---
title: linux通过命令行远程连接校园网
publishedDate: 2023-10-14 15:00:00
tags: [Networking]
category: Self-Study
---

在使用校园服务器时，我们可能会遇到一些棘手的问题，比如远程校园服务器已经连接到内网，具有内网ip，但却无法ping通外网，这可能导致无法联网更新、创建不了新的conda虚拟环境、安装不了各种python第三方库等各种各样的问题，总之限制很多......这种情况下，我们应该如何处理呢？本文将详细解析这个问题，并提供我亲测使用可行的一个解决方案。

1. 使用 `ipconfig` 命令获取远程服务器的内网ip

2. 注销本地电脑校园网，进入校园网登录界面，如南开校园网 http://202.113.18.106/a70.htm

3. 按 `F12` 打开浏览器审查元素，进入“网络”页签，勾选“保留日志”

4. 填写好用户名和密码，点击登录，观察“网络”页签下的GET请求

   <img src="https://s2.loli.net/2023/10/14/qvu9lw2NBJsKQxD.png" alt="image-20231014152106180" style="zoom: 80%;" />

5. 右键该行日志，选择“复制为cURL（bash）”。网上很多方法就说加上用户名和密码参数就可以了，似乎不行，还不如直接全部参数都复制过去，这样更加方便一些。

   <img src="https://s2.loli.net/2023/10/14/zUwuKLvkEZdpABW.png" alt="image-20231014151552198" style="zoom:80%;" />

6. 在远程服务器终端粘贴该命令，并将 `wlanuserip` 参数修改为远程服务器的ip（如果不行，就对 `wlanuserip` 和 `ip` 参数都进行修改），然后就能ping通了。

   <img src="https://s2.loli.net/2023/10/14/VRD3iBIlpuLZnAX.png" alt="image-20231014151904446" style="zoom:80%;" />

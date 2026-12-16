---
title: 博客功能示例（Demo）
description: 一篇用来测试本博客全部 Markdown 渲染功能的示例文章：基础排版、代码块、数学公式、提醒框、图片、GitHub 卡片、剧透和视频嵌入。
publishedDate: 1970-01-01
updatedDate: 2026-12-16
heroImage: '../../assets/blog-placeholder-1.jpg'
category: Examples
tags: [Markdown, Demo]
comment: false
lang: zh
---

这篇文章只用来检查博客的渲染效果，改了样式或插件之后打开它看一遍即可。日期写成 1970 年，是为了让它始终排在文章列表的最后。

## 基础排版

### 文字样式

普通文字、**粗体**、*斜体*、***粗斜体***、~~删除线~~、`行内代码`、<kbd>Ctrl</kbd> + <kbd>K</kbd>、H<sub>2</sub>O、x<sup>2</sup>。

这是一个[站内链接](/blog)，这是一个[外部链接](https://astro.build)，这是一个自动链接：https://junyaohu.github.io 。

中英文混排 mixed text with English，数字 1234567890，标点「」《》——……

### 标题层级

#### 四级标题

##### 五级标题

###### 六级标题

### 列表

无序列表：

- 第一项
- 第二项
  - 嵌套项 A
  - 嵌套项 B
    - 再嵌套一层
- 第三项

有序列表：

1. 第一步
2. 第二步
   1. 子步骤
   2. 子步骤
3. 第三步

任务列表：

- [x] 已完成的任务
- [ ] 未完成的任务

### 引用

> 这是一段引用。
>
> > 这是嵌套引用。
>
> 引用里也可以有 **粗体** 和 `代码`。

### 表格

| 左对齐 | 居中 | 右对齐 |
| :--- | :---: | ---: |
| 苹果 | 红色 | 1.50 |
| 香蕉 | 黄色 | 0.80 |
| 一个内容比较长的单元格，用来看看表格换行的效果 | 绿色 | 12.00 |

### 分隔线

---

### 脚注

这句话带有一个脚注[^1]，这句话带有另一个脚注[^note]。

[^1]: 这是第一个脚注的内容。
[^note]: 脚注的名字可以是文字，渲染后会自动编号。

### 折叠内容

<details>
<summary>点击展开</summary>

这里是被折叠起来的内容，里面同样可以写 **Markdown**。

</details>

## 代码块

代码块由 [Expressive Code](https://expressive-code.com/) 渲染。

### 语法高亮

```python
def fibonacci(n: int) -> int:
    """返回第 n 个斐波那契数。"""
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a


print(fibonacci(10))
```

### 文件名标题与终端

```js title="my-test-file.js"
console.log('带文件名标题的代码块')
```

```bash title="安装依赖"
npm install
npm run dev
```

### 行标记

```js title="line-markers.js" del={2} ins={3-4} {6}
function demo() {
  console.log('此行标记为已删除')
  // 此行和下一行标记为已插入
  console.log('这是第二个插入行')

  return '此行使用中性默认标记类型'
}
```

### 行内文本标记

```js "return true;" ins="inserted" del="deleted"
function demo() {
  console.log('这些是 inserted 和 deleted 的标记类型');
  return true;
}
```

### Diff

```diff lang="js"
  function thisIsJavaScript() {
    // 整个块以 JavaScript 高亮，同时带有 diff 标记
-   console.log('要删除的旧代码')
+   console.log('新的代码')
  }
```

### 行号

```js showLineNumbers startLineNumber=5
console.log('来自第 5 行的问候')
console.log('我在第 6 行')
```

```js showLineNumbers=false
// 此块不显示行号
console.log('你好')
```

### 可折叠部分

```js collapse={1-5, 12-14}
// 这些样板代码默认折叠
import { someBoilerplateEngine } from '@example/some-boilerplate'
import { evenMoreBoilerplate } from '@example/even-more-boilerplate'

const engine = someBoilerplateEngine(evenMoreBoilerplate())

// 这部分代码默认可见
engine.doSomething(1, 2, 3, calcFn)

function calcFn() {
  // 可以有多个折叠部分
  const a = 1
  const b = 2
  const c = a + b

  console.log(`计算结果: ${a} + ${b} = ${c}`)
  return c
}
```

### 长行与自动换行

```js
// 默认不换行，超出宽度时横向滚动
const longString = '这是一个非常长的字符串，除非容器极宽，否则很可能无法适应可用空间，这时代码块应该出现横向滚动条而不是把页面撑开'
```

```js wrap
// 加上 wrap 后自动换行
const longString = '这是一个非常长的字符串，除非容器极宽，否则很可能无法适应可用空间，这时这一行应该自动折到下一行显示'
```

## 数学公式

公式由 KaTeX 渲染。行内公式用单个 `$` 包裹：欧拉公式 $e^{i\pi} + 1 = 0$，质能方程 $E = mc^2$。

块级公式用 `$$` 包裹：

$$
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
$$

矩阵：

$$
\begin{pmatrix}
a & b \\
c & d
\end{pmatrix}
\begin{pmatrix}
\alpha & \beta \\
\gamma & \delta
\end{pmatrix} =
\begin{pmatrix}
a\alpha + b\gamma & a\beta + b\delta \\
c\alpha + d\gamma & c\beta + d\delta
\end{pmatrix}
$$

多行对齐：

$$
\begin{aligned}
\mathcal{L}(\theta) &= \mathbb{E}_{x_0, \epsilon, t}\left[ \lVert \epsilon - \epsilon_\theta(x_t, t) \rVert^2 \right] \\
x_t &= \sqrt{\bar{\alpha}_t}\, x_0 + \sqrt{1 - \bar{\alpha}_t}\, \epsilon
\end{aligned}
$$

## 提醒框

### 引用语法

> [!NOTE] NOTE
> 通用的笔记块。

> [!TIP] TIP
> 实用技巧或提示。

> [!IMPORTANT] IMPORTANT
> 重要信息。

> [!WARNING] WARNING
> 警告信息。

> [!DANGER] DANGER
> 危险操作警告。

> [!FAQ] 自定义标题
> 标题可以自己写，类型还支持 `ABSTRACT`、`INFO`、`TODO`、`SUCCESS`、`QUESTION`、`FAILURE`、`BUG`、`EXAMPLE`、`QUOTE` 等。

### 指令语法

:::note
用 `:::note` 写的提醒框，效果和引用语法相同。
:::

:::tip[自定义标题]
用 `:::tip[自定义标题]` 可以改标题。
:::

## 图片

### 带图注的图片

图片的 alt 文字会显示为图注：

![这是一张带图注的图片](../../assets/blog-placeholder-2.jpg)

### 图片网格

用 `[grid]` 和 `[/grid]` 包住多张图片，可以并排展示（最多 4 列）：

[grid]
![示例图片一](../../assets/blog-placeholder-3.jpg)
![示例图片二](../../assets/blog-placeholder-4.jpg)
![示例图片三](../../assets/blog-placeholder-5.jpg)
[/grid]

## GitHub 仓库卡片

用 `::github{repo="用户名/仓库名"}` 插入卡片。卡片在构建时生成为静态内容，页面上不带脚本、不发请求：

::github{repo="JunyaoHu/academic-project-page-template-vue"}

可以用 `description` 自己写简介：

::github{repo="JunyaoHu/academic-project-page-template-vue" description="一个基于 Vue 的学术论文项目主页模板。"}

取不到仓库信息时（断网、仓库不存在），退化成只有仓库名的卡片：

::github{repo="JunyaoHu/this-repo-does-not-exist"}

## 剧透

内容 :spoiler[被隐藏了 **哈哈**]，悬停或点击后显示。

```markdown
内容 :spoiler[被隐藏了 **哈哈**]，悬停或点击后显示。
```

## 视频嵌入

把视频平台给的嵌入代码直接粘贴进来即可。

### Bilibili

<iframe width="100%" height="468" src="//player.bilibili.com/player.html?bvid=BV1RGpP6FEk8&p=1&autoplay=0" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"></iframe>

### YouTube

<iframe width="100%" height="468" src="https://www.youtube.com/embed/5gIf0_xpFPI" title="YouTube video player" frameborder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

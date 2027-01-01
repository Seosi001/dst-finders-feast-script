# DST Finder's Feast 全自动通关脚本

《饥荒：联机版》冬季盛宴网页活动 [Finder's Feast](https://findersfeast.klei.com/)（2026-12-02 ~ 2027-01-01，共 31 期，网页开放至 2027 年 2 月底）的浏览器控制台脚本。

## 使用方法

1. 打开 <https://findersfeast.klei.com/> 并登录 Klei 账号，等待地图加载完成。
2. 按 `F12` 打开开发者工具，切到 **Console（控制台）**。
3. 首次粘贴若被拦截，先输入 `allow pasting` 并回车。
4. 复制 [`finders-feast.js`](./finders-feast.js) 的全部内容，粘贴到控制台，回车运行。
5. 运行期间不要手动点击地图或桌上的礼盒；需要暂停时在控制台输入 `STOP_FF = true`。

奖励在每期完成时自动发放，可在 <https://accounts.klei.com/account/transactions> 核对。

## 工作原理

页面没有可点击的按钮，地图物体都是 `pointer-events: none` 的图片，所有交互走两个接口：

- `POST /State`：返回全部物体的坐标、贴图和当前卷轴（`HintKey`、右箭头是否可用）。
- `POST /Clickamajob`：提交地图上的百分比坐标，服务端判定点中了谁并返回新状态。

脚本读取 `HintKey` 判断当前是哪一期，按该期规则逐个点击目标，等右箭头解锁后翻到下一期。

## 说明

- 脚本只请求活动站自身的相对路径，不向外部发送任何数据。
- 第 6 ~ 31 期在真实账号上完整跑通过；第 1 ~ 5 期依据服务端元素 ID 与官方提示词编写，未在全新账号上实测，遇到未识别关卡时脚本会暂停并打印提示。
- 非官方工具，使用风险自负。

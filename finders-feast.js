/**
 * ============================================================================
 * 《饥荒：联机版》冬季盛宴网页活动 Finder's Feast（第 1 ~ 31 期）全自动通关脚本
 * 活动网址：https://findersfeast.klei.com/
 * ============================================================================
 *
 * 【使用步骤】
 * 1. 用浏览器（推荐 Chrome / Edge）打开 https://findersfeast.klei.com/
 *    并登录你的 Klei 账号（Steam / WeGame / Epic / 主机平台均可），等待地图加载完成。
 *
 * 2. 打开浏览器开发者工具的「控制台（Console）」：
 *    - Windows / Linux：按 F12（或 Ctrl + Shift + I），然后点击顶部的「Console / 控制台」标签
 *    - macOS：按 Cmd + Option + J
 *
 * 3. 解锁控制台粘贴限制（仅首次打开控制台时需要）：
 *    - 如果粘贴代码时控制台提示黄色警告（"Warning: Don't paste code..." / "警告：请勿粘贴代码..."），
 *      请先在控制台手动敲入：
 *        allow pasting
 *      然后按回车即可解锁粘贴功能。
 *
 * 4. 运行脚本：
 *    - 全选复制本脚本全部内容 -> 粘贴到 Console 输入框 -> 按「Enter 回车键」运行。
 *
 * 5. 等待自动领完：
 *    - 控制台会实时打印每一期的完成进度（从第 1 期跑完第 31 期全程约 3 ~ 5 分钟）。
 *    - 【注意】运行期间请不要手动点击网页地图或中央桌上的礼盒（点礼盒会跳走中断脚本）。
 *    - 如需中途随时暂停，可在控制台输入：STOP_FF = true 并按回车。
 *    - 全部完成后每期奖励已自动发放到账号，可前往
 *      https://accounts.klei.com/account/transactions 核对。
 * ============================================================================
 */
(async () => {
  if (!location.hostname.includes('findersfeast.klei.com')) {
    console.error('❌ 请先打开并登录 https://findersfeast.klei.com/ 再运行本脚本！');
    return;
  }

  window.STOP_FF = false;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  // 实测验证过的核心贴图路径
  const F = {
    brokenCrate: '/static/D71124E4ABF1FD2DB398CDC0C17975E581C55537BC68984114C095CE',
    pickedBerry: '/static/A3EB41CCD2A6C321599148577CAA84C9C400EEA603E218E59F4582C4',
    filledNest: '/static/D3FE5E17BC23EAE1E173FD993E83E91E5375C9D577FFE94C4F0D4CE6',
    emptyRabbitHole: '/static/0AC3B47B6F383E329C8626432181E94C1F371D83033E39B9EDEDF3D5',
    gingerOpen1: '/static/91D710176ABC2523F906AB52A7B09687D85C876642871A3FB677D13C',
    gingerOpen2: '/static/5BA8861AA7F09F1C574A330F18D16D59E9341D78CB5B5B2820DF1D18',
    gingerOpen3: '/static/33EC4C790D5D247C47EB100911F9369AD62FD8D9B38583F2854308AA',
    gingerOpen4: '/static/D16C5185674BD4370543116B1E688CC9CD2E94F21919396FE88832D3',
    pickaxe: '/static/07F3DD65AB209411EE0CDB46B60B17C6B073D69215CEF7069C1F9E41',
    mined1: '/static/837FCF5CE4A536479945F8041DB5DFF2DF6AE164D5D65FD7405BA8E4',
    mined2: '/static/5DFEFD120466FE8FF8430D314BE295FAFE8A1274CBB5EA63AA914EF2',
    mined3: '/static/5935285F0050940AE0D2BDE8DC30A72693EC6D7821B21715D1EB4DF6',
    stump1: '/static/B18AA679DD74B3AF8DE1146461CB75968E2091FB29F8C3A458ABA7E3',
    stump2: '/static/F7AC881665A835D244E87F25AC41A1B4B1945E4D8CBCB00E2B5FD2D8',
    stump3: '/static/62DEE3DC378E60FB153E4B0ABB557132402F45113F22E444EEAF47E2',
    stump4: '/static/2BE35C88AE6E8F712069F80A12A5518ECDA3B1A0AE671D465A0963D6',
    snowbucket: '/static/24C94383ADBFF286084C94CA792E4E94556E25C6FCF558255EBBBB23',
    note: '/static/D9D5F016A43FB0DD493DC3EC7F83254EA927965BE0697E08EDBF7B34',
    pighouse: '/static/1BDBCB37AE7451A00F323E99AEF2C82CF43F8A78431A747CEB493554',
    beehive1: '/static/C79C01B0F51AD9F124069D34E408D090548FA3E17D189D1999E4EA59',
    beehive2: '/static/D7ACB8A20F409833EBEA2A752F31C0DE2E1314F3FF4E13B0C889541B',
    beehive3: '/static/D22D0024C37D427D5783D37EA67D4005C68A2BA039D23670F496556D',
    beehive4: '/static/4F1899C4467D254A64EB158E8CBA52F105E301168B5BB45FFA1AE8D5',
    mermSit: '/static/886D26E14665652A4660C82E13B4C27DF31587D90B86F398FABB86C5',
    mermLie: '/static/F4B92939A307042D19C062344887B881F91DE5964260F44ED41CEDB8',
    mermStand: '/static/A123E0993A59C3CBBF197CCB52B8D8AA9ABE0B9DCE94709091EC8666',
    houndSleep: '/static/92F59F5DB4F0FE2C28C654A6CE246443714A96CA2148B2C9E49CDC15',
    firepit: '/static/C7BC4703814B08C7D2A15C9D8A51A8C4B7E5290B901C4CD07E544C51',
    shroom1: '/static/9F8EB8B78A88661F6E4CAD804BA7586C13F70431C3FB4747230C8294',
    shroom2: '/static/E28341E0D78118CFFBA73668D873524A36D92905B7F13985A0559977',
    coconut: '/static/131F78F6F21003144DFBD9ABEFA7306A97849C047FC8C41AD454110E',
    rope: '/static/B05D443CE4BC3C2A5DCCEAE7C1614303F74B15FF6C42965F64ADBCF6',
    gunpowder: '/static/B8AE8A65887D4BCC66AC730D7C1E552B7C7FF42474FA0E3E8EB256B2',
    scimachine: '/static/0B8A5FAC75C57557DB150F8C9852533DF27D8B6467C4A6A5AA5F6D30',
    bearger: '/static/1D742BE659501C8C31460799A7EBA3CABFE1CF06B0DC391484C92F32',
    tree1: '/static/31F616EC2DBE88C9D1B78DA4B3F37FBF2971D1A0FCF812851934E345',
    tree2: '/static/4F76BC72DBE29EC387F03886211E8E9CFD2F2C971159E0A7C4979753',
    bubble1: '/static/9C4351ED09D8831FCC495C57844C55A51B6BCD0F121C6D0D6D0E4941',
    bubble2: '/static/32A547B3163C3B9D55926F39DCFE36370FDAAB6A7D5DC37B188F8D05',
    bucket: '/static/0C32E5CF7F660B4A0C9B4F78BAC75ED0C02CBEEA57F2354A8C3E563A',
    sand1: '/static/D43397093653A759491F641F15CA92A71800EF0CBFAEEFBAB113F12D',
    sand2: '/static/91B211EFFC59444150D213A3D11D92CBA43F3984175BFAFDFE19F67E',
    deerclops: '/static/445EB89FAC5ACD0DDB75417BCED89C52013C5971420DECDDC09EFAD5',
    gym1: '/static/EECE4566F30DC9EF2670F99C5C8A7D4E4D6A7A9D407B254F6751A5D5',
    gym2: '/static/A15F74BA0F19BDC8A2521B715CB20400987B0A0625F4FD716AEF93CC',
    gym3: '/static/4539ECB913DF3515D1DCB3F3BB2A26BFBABA3F3E5CD419632D256168',
    lighter: '/static/5D4BE881969E6595299F89DF01F62DD76D5CF742CB4EB006BF6EBE04',
    torch1: '/static/3E547FD1744AFF32A8FAB733D9435F71148CB0FC17061C6B91E09868',
    torch2: '/static/F0D719FD0F7BB5205CE156CFB180A6CBC4CD8ECFD0F476E1BD6D99AA',
    torch3: '/static/3C63ECD859EB224F75F39A4FA118E216FDC8AE9DD4708F1124A17F74',
    axe: '/static/3F54EECD022CE6CC033A2B47381B8C111272B7FAD5C9751E14592491',
    chopTree: '/static/7556D61F06BD1432A737BF3FE59CA0092F42D87BFE496D59D743CCB3',
    balloonDeflated: '/static/62B605D02F0E59320838CE6E5CCFEFC9CF71FB889A237FE69062017D',
    meat1: '/static/A9CE6348D24144E62249D0B65D22328FB284A23A08EBBD107D615A12',
    meat2: '/static/AD04C3A68AD27662A28D2C05022452B7EC80A6DA89C154AF7948AE92',
    woby: '/static/15480BA53EE46AADD6577D254751D8C5FE07B9FAEB60D508E2D415B0',
    clockTool: '/static/D07485853FB04C9DF40A2392591742949CC88E016206A492A6976F62',
    watch: '/static/EBA6F4CFBB44F53D363C1BC26DD52FEF33B316CBD8FA8ED65F66253B'
  };

  // 服务端固定元素 ID（不随完成状态变化）
  const IDS = {
    crates11: ['4679549460', '2785957957', '4281693508', '3467358459', '3685439872', '2370458867', '4385956923', '3748549606', '7590753761', '8247646456', '6252804290'],
    berries16: ['26526375950', '73474374337', '35784506044', '55739373778', '75737467362', '62463263633', '64363783773', '63463874800', '25252523632', '63415763623', '25265236236', '26792901352', '23638794598', '94579854736', '37485956992', '74748557548'],
    nests7: ['6670678', '5695769', '6374980', '2561617', '1789237', '7323485', '2345742'],
    rabbits9: ['26332146', '23562635', '24623874', '56058533', '57357427', '92367632', '14637488', '64636363', '53684864'],
    ginger5: ['632878983', '262845689', '467357027', '363738432', '526993748'],
    boulders12: ['82382369212', '31672358745', '46843568594', '36346357994', '32763248456', '35748536850', '93635742245', '53795769579', '53745764262', '73648459865', '31672357484', '29569854363'],
    activeBeehives5: ['57342574', '36563773', '49579421', '34673463', '15642734'],
    merms6: ['85591256546', '70533253353', '52535023560', '35535526541', '15532135868', '64568618913'],
    hounds6: ['2326340598', '3724860992', '6324640800', '2522660236', '2627910352', '7324740337'],
    grass3: ['5581920374', '7143086295', '3920471658'],
    treeguards3: ['4187302956', '1652879034', '8390215473'],
    seeds3: ['1283848716', '1977373302', '2478254889'],
    goose: '136373257',
    wxParts5: ['2637647', '3547342', '3635743', '6432463', '5216803'],
    occludedBalloon: '796231541',
    spiderDens: ['36327426847', '3627383468548', '3523476468217', '367428748834'],
    spiderQueen: '346367431114',
    targetWatch: '1762347842',
    survivors9: ['14623673', '3747848', '553723474', '3734574681', '521763724', '964970221', '2635261374325', '368354195093', '34632574'],
    wilson: '237478041101',
    finalGift: '63748522021'
  };

  // 第 6 期之后出现的已知静态贴图集合，用于第 3 期排除法定位高鸟蛋
  const KNOWN_LATER_HASHES = new Set([
    ...Object.values(F),
    '/static/A7E469FA165B6DC4148E0F88E6434891E505293CFA3E8C842A52E84C',
    '/static/D23E9F4C0B0DBC9F3D04238B169EA7334C1F6AFA0BD4A9645A2289CF',
    '/static/523724876BE8533EC242CE3A1BCB8B2BF0B9ACD0F027DE2D37C0F81C',
    '/static/77622B01C72CBEF913495284E7986F0A9E4AC809D559254A6121A2C8',
    '/static/E430AE60D53D5FAF3CA79BA265925F5BEC137F8C6BF8BED0E95D1E67',
    '/static/FF6CDE88E4C9F36BA041C6FB2484DEBEE4094F7422FA876DCB260010',
    '/static/BDE5CBE591EBAA01F5A214D9F063F5C61F545C025A354960BDE13714',
    '/static/9E18243DDB2A257DD0F36E9CD7D50D5CF0CDEE06623C6EDC41B493C1',
    '/static/F30F09CEDA22D485ADF8D953391AE1408614A7D10DA6CD24DF236B7A',
    '/static/5B121A8C8746DC4E71C5FC65E271F3248B61A8E6E217943294F8C52B',
    '/static/66EC1E1CFFE4BC7DEA9B24ED9324E8FA677053837CEA9979FAE1FAF8',
    '/static/E17848BF6171342EB72FC03AEB379E0969B26D30608CC73DDF3FFD14',
    '/static/C40DEE5C77498BFA126F5A6527FDE81CD0820625B3F5C2CF683A54C2',
    '/static/E65B8A7B060CA038FDF17F98643976FDD43551539E86187A51754368',
    '/static/99F34074F11A2ADD61A326466107FA0DCA6E0B4F30B4B9943CEEB3EA',
    '/static/12F29027D04F8AEF064F409BF843EA94436416528EB6BA714BEA34E0',
    '/static/EFB307BA9FA83D8471F9E4E32AD79FCB9DBBD37C6395337EB3FACEBD',
    '/static/12FFD228CED0D0526291EE6E772D60A54DA1342677758D02342572E6'
  ]);

  const tableCore = new Set(['table', 'candle', 'inkpot', 'quill', 'scroll', 'book']);
  const zhMap = await fetch('/Translations/zh-CN').then(r => r.json()).catch(() => ({}));
  let state = null;

  function parseScroll(st) {
    const m = ((st && st.JS) || '').match(/findersfeast2026Scroll\.render\((\{[\s\S]*?\})\);/);
    return m ? JSON.parse(m[1]) : null;
  }

  async function fetchState() {
    for (let i = 0; i < 10; i++) {
      try {
        const r = await fetch('/State', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ StateCount: null })
        });
        const d = await r.json();
        if (d && d.State) {
          state = d.State;
          return state;
        }
      } catch (_) {}
      await sleep(250 + i * 50);
    }
    throw new Error('获取 /State 状态失败，请刷新页面后重新运行脚本');
  }

  async function clickXY(x, y, delayMs = 110) {
    if (window.STOP_FF) throw new Error('已按你的指令暂停脚本（STOP_FF = true）');
    const cx = clamp(x, 0.3, 99.7);
    const cy = clamp(y, 0.3, 99.7);
    for (let i = 0; i < 10; i++) {
      try {
        const r = await fetch('/Clickamajob', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ Click: { Page: 0, PanelID: 'openmap', X: cx, Y: cy } })
        });
        const d = await r.json();
        if (d && d.State) {
          state = d.State;
          await sleep(delayMs);
          return state;
        }
      } catch (_) {}
      await sleep(250 + i * 50);
    }
    return state;
  }

  const clickEl = (el, fx = 0.5, fy = 0.5, delayMs = 110) =>
    el ? clickXY(el.X + el.W * fx, el.Y + el.H * fy, delayMs) : Promise.resolve(state);

  const els = () => (state && state.DynamicElements) || [];
  const byId = id => els().find(e => e.ID === id);
  const byFiles = files => {
    const set = new Set(Array.isArray(files) ? files : [files]);
    return els().filter(e => set.has(e.Filename));
  };
  const snapMap = () => new Map(els().map(e => [e.ID, e]));
  const dist = (a, b) => Math.hypot((a.X + a.W / 2) - (b.X + b.W / 2), (a.Y + a.H / 2) - (b.Y + b.H / 2));

  const isDay31Finished = () =>
    els().some(e =>
      e.ID === IDS.wilson ||
      e.ID === IDS.finalGift ||
      e.Filename.includes('F2DD2C75') ||
      e.Filename.includes('F4E6F01B')
    );

  async function closeScrollIfOpen() {
    for (let i = 0; i < 4; i++) {
      const sc = parseScroll(state);
      if (!sc || !sc.Visible) return;
      if (window.updatePage) window.updatePage(state);
      await sleep(200);
      const closeBtn = document.getElementById('close-button');
      if (!closeBtn) return;
      closeBtn.click();
      await sleep(500);
      await fetchState();
    }
  }

  async function flipToNextDay() {
    const sc = parseScroll(state);
    if (!sc || !sc.RightArrow || !sc.RightArrow.Enabled) return false;
    const prevHk = sc.HintKey;
    if (!sc.Visible) {
      const scrollEl = byId('scroll');
      // 点卷轴偏右下位置，避开桌子上的礼盒
      if (scrollEl) await clickEl(scrollEl, 0.75, 0.75);
    }
    if (window.updatePage) window.updatePage(state);
    await sleep(300);
    const rightBtn = document.getElementById('arrow-right');
    if (rightBtn && !rightBtn.disabled) {
      rightBtn.click();
      for (let i = 0; i < 4; i++) {
        await sleep(600);
        await fetchState();
        const cur = parseScroll(state);
        if (cur && cur.HintKey !== prevHk) break;
      }
    } else {
      await fetchState();
    }
    return true;
  }

  console.log('%c🎄 [Finder\'s Feast] 第 1~31 期全自动通关脚本已启动！（输入 STOP_FF = true 可随时暂停）', 'color:#4caf50;font-weight:bold;font-size:14px');

  await fetchState();

  for (let step = 1; step <= 40; step++) {
    if (window.STOP_FF) break;
    await fetchState();
    let sc = parseScroll(state);
    if (!sc) {
      console.warn('⚠️ 未能读取到卷轴状态，请刷新网页后重试。');
      break;
    }

    // 若停留在已完成的历史天数，持续往右翻到最新未完成的一天
    while (sc && sc.RightArrow && sc.RightArrow.Enabled) {
      console.log(`⏭️ [${sc.HintKey}] 已完成，自动翻到下一期...`);
      const prevHk = sc.HintKey;
      await flipToNextDay();
      sc = parseScroll(state);
      if (!sc || sc.HintKey === prevHk) break;
    }

    const hk = sc.HintKey || '';
    const zhHint = zhMap[hk] || '';
    const text = `${hk} | ${sc.HintText || ''} | ${zhHint}`.toLowerCase();
    const isFinalDay = text.includes('最后一位冒险家') || text.includes('挨个去串个门') || hk.includes('final') || hk.includes('survivor') || hk.includes('adventur');

    if (isFinalDay && isDay31Finished()) {
      console.log('%c✅ 检测到第 31 期（最终期）威尔逊与唱片礼盒已解锁！', 'color:#4caf50;font-weight:bold');
      break;
    }

    await closeScrollIfOpen();

    const done = () => {
      if (isFinalDay) return isDay31Finished();
      const cur = parseScroll(state);
      return !cur || cur.HintKey !== hk || Boolean(cur.RightArrow && cur.RightArrow.Enabled);
    };

    const firstLine = (zhHint || sc.HintText || hk).split('\n')[0];
    console.log(`%c▶ 正在解谜 [${hk}]：${firstLine}`, 'color:#2196f3;font-weight:bold');

    // ===== 第 1 期：打碎沙滩 11 个木箱 =====
    if (hk === 'beachcrates-hint' || text.includes('碎木片') || text.includes('splinters and planks')) {
      for (const id of IDS.crates11) {
        if (done()) break;
        for (let k = 0; k < 10 && !done(); k++) {
          const cur = byId(id);
          if (!cur || cur.Filename === F.brokenCrate) break;
          await clickEl(cur);
        }
      }
    }
    // ===== 第 2 期：采摘 16 个浆果丛 =====
    else if (hk === 'pickableberries-hint' || text.includes('圆溜溜的小球球') || text.includes('共十六')) {
      for (const id of IDS.berries16) {
        if (done()) break;
        for (let k = 0; k < 3 && !done(); k++) {
          const cur = byId(id);
          if (!cur || cur.Filename === F.pickedBerry) break;
          await clickEl(cur);
        }
      }
    }
    // ===== 第 3 期：7 颗高鸟蛋送回 7 个巢 =====
    else if (hk === 'tallbirdeggs-hint' || text.includes('躺在地上冷冰冰') || text.includes('妈妈在高处瞪眼睛')) {
      const excludedIds = new Set([...tableCore, ...IDS.nests7, ...IDS.rabbits9, ...IDS.ginger5]);
      const isTableArea = e => e.X >= 44 && e.X <= 56 && e.Y >= 45 && e.Y <= 54;
      for (let round = 0; round < 10 && !done(); round++) {
        const emptyNests = IDS.nests7.map(byId).filter(n => n && n.Filename !== F.filledNest);
        if (!emptyNests.length) break;
        const eggs = els().filter(e => !excludedIds.has(e.ID) && !isTableArea(e) && !KNOWN_LATER_HASHES.has(e.Filename));
        if (!eggs.length) break;
        const egg = eggs[0];
        emptyNests.sort((a, b) => dist(a, egg) - dist(b, egg));
        await clickEl(egg);
        for (const nest of emptyNests) {
          if (done()) break;
          await clickEl(nest);
          if (byId(nest.ID)?.Filename === F.filledNest) break;
        }
      }
    }
    // ===== 第 4 期：9 只兔子赶回兔子洞 =====
    else if (hk === 'rabbitholes-hint' || text.includes('长耳朵的小毛贼') || text.includes('回洞里住')) {
      for (const id of IDS.rabbits9) {
        if (done()) break;
        for (let k = 0; k < 3 && !done(); k++) {
          const cur = byId(id);
          if (!cur || cur.Filename === F.emptyRabbitHole) break;
          await clickEl(cur);
        }
      }
    }
    // ===== 第 5 期：5 座姜饼屋每扇门敲 3 下 =====
    else if (hk === 'gingerbread-hint' || text.includes('甜甜蜜蜜小屋子') || text.includes('每扇门要敲三声')) {
      const openSet = new Set([F.gingerOpen1, F.gingerOpen2, F.gingerOpen3, F.gingerOpen4]);
      for (const id of IDS.ginger5) {
        if (done()) break;
        for (let k = 0; k < 6 && !done(); k++) {
          const cur = byId(id);
          if (!cur || openSet.has(cur.Filename)) break;
          await clickEl(cur, 0.5, 0.5, 70);
        }
      }
    }
    // ===== 第 6 期：拾取鹤嘴锄敲完金矿 =====
    else if (hk === 'goldveins-hint' || text.includes('闪闪发光的石头') || text.includes('glittering stones')) {
      const fullyMined = new Set([F.mined2, F.mined3]);
      const visited = new Set();
      for (const id of IDS.boulders12) {
        if (done() || visited.has(id)) continue;
        visited.add(id);
        for (let hit = 0; hit < 10 && !done(); hit++) {
          const px = byFiles(F.pickaxe)[0];
          if (px) await clickEl(px);
          const cur = byId(id);
          if (!cur || fullyMined.has(cur.Filename)) break;
          const prevFn = cur.Filename;
          await clickEl(cur);
          const after = byId(id);
          if (!after || fullyMined.has(after.Filename)) break;
          if (prevFn !== F.mined1 && after.Filename === F.mined1) break;
          if (hit >= 1 && after.Filename === prevFn && prevFn === F.mined1) break;
        }
      }
    }
    // ===== 第 7 期：15 个空心木找隐藏蜘蛛 =====
    else if (hk === 'spiderlogs-hint' || text.includes('inside here is dark') || (text.includes('蜘蛛') && !text.includes('女王') && !text.includes('一打'))) {
      for (const s of byFiles([F.stump1, F.stump2, F.stump3, F.stump4])) {
        if (done()) break;
        const before = snapMap();
        await clickEl(s);
        if (!done()) {
          for (const e of els()) {
            if (!before.has(e.ID) && !tableCore.has(e.ID)) {
              await clickEl(e);
              if (done()) break;
            }
          }
        }
      }
    }
    // ===== 第 8 期：收集 9 桶雪球 =====
    else if (hk === 'snowballs-hint' || text.includes('snowball') || text.includes('雪球')) {
      for (const b of byFiles(F.snowbucket)) {
        if (done()) break;
        await clickEl(b);
      }
      if (!done() && byFiles(F.note)[0]) await clickEl(byFiles(F.note)[0]);
    }
    // ===== 第 9 期：点亮 7 座猪人房 =====
    else if (hk === 'pighouses-hint' || text.includes('pighouse') || text.includes('猪')) {
      for (const h of byFiles(F.pighouse)) {
        if (done()) break;
        await clickEl(h);
      }
    }
    // ===== 第 10 期：5 个有效大蜂窝各凑恰好 2 只蜜蜂 =====
    else if (hk === 'beehives-hint' || text.includes('biggest of combs') || text.includes('蜂')) {
      const countBees = hId =>
        els().filter(e => e.ID.startsWith(hId) && e.ID.length > hId.length).length;

      for (const hId of IDS.activeBeehives5) {
        if (done()) break;
        for (let k = 0; k < 25 && !done(); k++) {
          if (countBees(hId) === 2) break;
          const h = byId(hId);
          if (!h) break;
          await clickEl(h);
        }
        console.log(`  🐝 蜂窝 ${hId} 当前蜜蜂数：${countBees(hId)}`);
      }
    }
    // ===== 第 11 期：叫醒沼泽 6 只鱼人站直 =====
    else if (hk === 'marshmerms-hint' || hk === 'standingmerms-hint' || text.includes('沼泽味最冲') || text.includes('merm')) {
      for (let round = 0; round < 3 && !done(); round++) {
        const targets = [
          ...IDS.merms6.map(byId).filter(Boolean),
          ...byFiles([F.mermSit, F.mermLie])
        ];
        const seen = new Set();
        for (const m of targets) {
          if (done() || seen.has(m.ID)) continue;
          seen.add(m.ID);
          // 躺着熟睡的鱼人需要先点醒坐起再站直（通常需 4~8 次点击），点到站立贴图即停
          for (let k = 0; k < 25 && !done(); k++) {
            const cur = byId(m.ID);
            if (!cur || cur.Filename === F.mermStand) break;
            await clickEl(cur);
          }
        }
        if (IDS.merms6.every(id => !byId(id) || byId(id).Filename === F.mermStand)) break;
      }
    }
    // ===== 第 12 期：点醒 6 只睡觉的猎犬 =====
    else if (hk.includes('hound') || text.includes('鼻子湿漉漉') || text.includes('wettest of nose')) {
      for (let round = 0; round < 2 && !done(); round++) {
        const hounds = IDS.hounds6.map(byId).filter(Boolean);
        for (const h of (hounds.length ? hounds : byFiles(F.houndSleep))) {
          if (done()) break;
          await clickEl(h);
        }
      }
    }
    // ===== 第 13 期：点亮 8 处火堆 =====
    else if (hk === 'campfires-hint' || hk.includes('campfire') || text.includes('烤点零嘴香喷喷') || text.includes('treat to toast')) {
      for (let round = 0; round < 3 && !done(); round++) {
        const pits = byFiles(F.firepit);
        if (!pits.length) break;
        for (const p of pits) {
          if (done()) break;
          await clickEl(p);
        }
      }
    }
    // ===== 第 14 期：采集 12 处蘑菇 =====
    else if (hk === 'mushrooms-hint' || hk.includes('mushroom') || text.includes('菇里菇怪') || text.includes('strangest of rooms')) {
      for (let round = 0; round < 3 && !done(); round++) {
        const shrooms = byFiles([F.shroom1, F.shroom2]);
        if (!shrooms.length) break;
        for (const s of shrooms) {
          if (done()) break;
          await clickEl(s);
        }
      }
    }
    // ===== 第 15 期：合成并点燃椰子炸弹叫醒熊獾 =====
    else if (hk === 'bearger-hint' || hk.includes('bearger') || text.includes('cocophonous') || text.includes('shaggiest sleeper') || text.includes('熊')) {
      const before = snapMap();
      for (const fn of [F.coconut, F.rope, F.gunpowder, F.scimachine]) {
        const el = byFiles(fn)[0];
        if (el) await clickEl(el);
      }
      const bomb = byId('35478748') || els().find(e => !before.has(e.ID) && !tableCore.has(e.ID));
      if (!done() && byFiles(F.lighter)[0]) await clickEl(byFiles(F.lighter)[0]);
      if (!done() && bomb && byId(bomb.ID)) await clickEl(byId(bomb.ID));
      if (!done() && byFiles(F.lighter)[0]) await clickEl(byFiles(F.lighter)[0]);
      if (!done() && byFiles(F.bearger)[0]) await clickEl(byFiles(F.bearger)[0]);
    }
    // ===== 第 16 期：翻找 3 处草堆救出小牛 =====
    else if (hk.includes('beefalo') || hk.includes('calf') || text.includes('平原上面来闲逛') || text.includes('小牛脱困') || text.includes('beefalo') || text.includes('calf')) {
      for (const id of IDS.grass3) {
        if (done()) break;
        for (let k = 0; k < 18 && !done(); k++) {
          const cur = byId(id);
          if (!cur || cur.Filename.includes('BE779703')) break;
          await clickEl(cur);
        }
      }
    }
    // ===== 第 17 期：找到 3 只树精守卫 =====
    else if (hk === 'treeguards-hint' || hk.includes('treeguard') || text.includes('咱们又大又吓人') || text.includes('coniferous friends')) {
      const guards = IDS.treeguards3.map(byId).filter(Boolean);
      const list = guards.length ? guards : byFiles([F.tree1, F.tree2]);
      for (const tg of list) {
        if (done()) break;
        // 8390215473 位于左边界 X=-2.7%，取偏右可见树干中心 0.72；右边界树精取偏左 0.35
        const fx = tg.X < 0 ? 0.72 : (tg.X + tg.W > 100 ? 0.35 : 0.5);
        await clickEl(tg, fx, 0.5);
      }
      if (!done()) {
        for (const tg of list) {
          if (done()) break;
          await clickEl(tg, 0.5, 0.5);
        }
      }
    }
    // ===== 第 18 期：点破沼泽 9 个泡泡 =====
    else if (hk.includes('bubble') || text.includes('那些泡泡是个啥') || text.includes('快来沼泽走一趟') || text.includes('bubble')) {
      for (let round = 0; round < 3 && !done(); round++) {
        const bubbles = byFiles([F.bubble1, F.bubble2]);
        if (!bubbles.length) break;
        for (const b of bubbles) {
          if (done()) break;
          await clickEl(b);
        }
      }
    }
    // ===== 第 19 期：点击 3 颗种子引来乌鸦 =====
    else if (hk.includes('crow') || hk.includes('seed') || text.includes('我们肚子有点饿') || text.includes('一群乌鸦满天过') || text.includes('crow')) {
      for (const id of IDS.seeds3) {
        if (done()) break;
        const startCount = els().length;
        for (let k = 0; k < 15 && !done(); k++) {
          const cur = byId(id);
          if (!cur) break;
          await clickEl(cur);
          if (els().length > startCount) break;
        }
      }
    }
    // ===== 第 20 期：用红桶堆好 5 座沙堡 =====
    else if (hk === 'sandcastles-hint' || hk.includes('sandcastle') || text.includes('工具快快收集齐') || text.includes('建起堡垒高又大') || text.includes('castle')) {
      for (let round = 0; round < 3 && !done(); round++) {
        const sands = byFiles([F.sand1, F.sand2]);
        if (!sands.length) break;
        for (const s of sands) {
          if (done()) break;
          const bkt = byFiles(F.bucket)[0];
          if (bkt) await clickEl(bkt);
          await clickEl(s);
        }
      }
    }
    // ===== 第 21 期：找到独眼巨鹿 =====
    else if (hk.includes('deerclops') || text.includes('你觉得能找到我') || text.includes('满身鹿角一只眼') || text.includes('deerclops')) {
      for (let k = 0; k < 3 && !done(); k++) {
        const d = byFiles(F.deerclops)[0];
        if (!d) break;
        await clickEl(d);
      }
    }
    // ===== 第 23 期：打火机依次点亮 5 支火炬 =====
    else if (hk.includes('torch') || text.includes('比平时乖顺多了') || text.includes('地上插着根根木棒') || text.includes('torch')) {
      for (let round = 0; round < 3 && !done(); round++) {
        const torches = byFiles([F.torch1, F.torch2, F.torch3]);
        if (!torches.length) break;
        for (const t of torches) {
          if (done()) break;
          const lighter = byFiles(F.lighter)[0];
          if (lighter) await clickEl(lighter);
          await clickEl(t);
        }
      }
    }
    // ===== 第 24 期：连续追击大鹅 6 次 =====
    else if (hk.includes('goose') || text.includes('追只野鹅满场忙') || text.includes('被找到六回就累瘫') || text.includes('goose')) {
      for (let k = 0; k < 15 && !done(); k++) {
        const g = byId(IDS.goose);
        if (!g) break;
        await clickEl(g);
      }
    }
    // ===== 第 25 期：循环捡斧头砍完 6 棵褐色树 =====
    else if (text.includes('先别急着刀斧入库') || text.includes('砍光那片褐色树丛')) {
      for (let k = 0; k < 30 && !done(); k++) {
        if (!byFiles(F.chopTree).length) break;
        const ax = byFiles(F.axe)[0];
        if (ax) await clickEl(ax);
        if (byFiles(F.chopTree)[0]) await clickEl(byFiles(F.chopTree)[0]);
      }
    }
    // ===== 第 26 期：从底到顶依次拼好 WX-78 =====
    else if (text.includes('照着说明书来探索') || text.includes('从底到顶依次找')) {
      const uncollected = ['39DEE0C7', '9E992277', '202C3189', 'E34E617E', '5C521DEA'];
      for (let round = 0; round < 3 && !done(); round++) {
        for (const id of IDS.wxParts5) {
          if (done()) break;
          const part = byId(id);
          if (part && uncollected.some(h => part.Filename.includes(h))) {
            await clickEl(part);
          }
        }
      }
    }
    // ===== 第 27 期：给 11 个泄气气球充气 =====
    else if (hk.includes('balloon') || text.includes('我们个个泄了气') || text.includes('可别给我们充太满') || text.includes('balloon')) {
      const balloons = byFiles(F.balloonDeflated).map(b => b.ID);
      for (const id of balloons) {
        if (done()) break;
        // 单个气球实测最多需 9 次点击充气，贴图一旦脱离泄气状态立即停手防爆
        for (let k = 0; k < 20 && !done(); k++) {
          const cur = byId(id);
          if (!cur || cur.Filename !== F.balloonDeflated) break;
          // 796231541 的中心被遮挡，实测点下半部
          if (id === IDS.occludedBalloon) await clickEl(cur, 0.5, 0.85);
          else await clickEl(cur);
        }
      }
    }
    // ===== 第 28 期：凑齐 11+1 只蜘蛛后点女王 =====
    else if (text.includes('一切为了女王陛下') || text.includes('替她凑齐一打孩子')) {
      const getDenCounts = () => {
        const counts = {};
        for (const d of IDS.spiderDens) counts[d] = 0;
        for (const e of els()) {
          for (const d of IDS.spiderDens) {
            if (e.ID.startsWith(d) && e.ID.length > d.length) counts[d]++;
          }
        }
        return counts;
      };
      const order = ['367428748834', '36327426847', '3523476468217', '3627383468548'];
      const clickDenSafe = async dId => {
        const d = byId(dId);
        if (!d) return;
        if (dId === '3627383468548') await clickEl(d, 0.7, 0.5);
        else if (dId === '3523476468217') await clickEl(d, 0.3, 0.5);
        else await clickEl(d);
      };

      for (const targetSum of [11, 12]) {
        if (done()) break;
        for (let guard = 0; guard < 24 && !done(); guard++) {
          const counts = getDenCounts();
          const sum = Object.values(counts).reduce((a, b) => a + b, 0);
          if (sum === targetSum) break;
          if (sum > targetSum) {
            // 点满 4 只的巢第 5 下，让蜘蛛回巢
            const fullDen = order.find(d => counts[d] === 4);
            if (fullDen) await clickDenSafe(fullDen);
            else {
              const highDen = [...order].sort((a, b) => counts[b] - counts[a])[0];
              if (counts[highDen] > 0) await clickDenSafe(highDen);
              else break;
            }
          } else {
            // 优先点当前蜘蛛数最少且未满 4 只的巢，均匀出蛛避免遮挡
            const avail = order.filter(d => counts[d] < 4).sort((a, b) => counts[a] - counts[b])[0];
            if (!avail) break;
            await clickDenSafe(avail);
          }
        }
        if (byId(IDS.spiderQueen)) await clickEl(byId(IDS.spiderQueen));
      }
    }
    // ===== 第 29 期：喂沃比吃 6 块怪物肉 =====
    else if (text.includes('几份吓人的零嘴') || text.includes('吃顿怪物大餐')) {
      for (let round = 0; round < 2 && !done(); round++) {
        const meats = byFiles([F.meat1, F.meat2]);
        if (!meats.length) break;
        const woby = byFiles(F.woby)[0];
        if (woby) await clickEl(woby);
        for (const m of meats) {
          if (done()) break;
          if (!byId(m.ID)) continue;
          await clickEl(byId(m.ID));
          if (!done() && byId(m.ID) && byFiles(F.woby)[0]) {
            await clickEl(byFiles(F.woby)[0]);
            await clickEl(byId(m.ID));
          }
        }
      }
    }
    // ===== 第 30 期：用钟表匠工具修好怀表 =====
    else if (text.includes('有张脸，有几只手') || text.includes('肚里齿轮塞得满满')) {
      if (byFiles(F.clockTool)[0]) await clickEl(byFiles(F.clockTool)[0]);
      if (byId(IDS.targetWatch)) await clickEl(byId(IDS.targetWatch));
      if (!done()) {
        for (const w of byFiles(F.watch)) {
          if (done()) break;
          if (byFiles(F.clockTool)[0]) await clickEl(byFiles(F.clockTool)[0]);
          await clickEl(w);
        }
      }
    }
    // ===== 第 31 期：拜访全部 9 位冒险家 =====
    else if (isFinalDay) {
      for (let round = 0; round < 2 && !done(); round++) {
        for (const id of IDS.survivors9) {
          if (done()) break;
          const s = byId(id);
          if (s) await clickEl(s);
        }
      }
    }
    // ===== 第 22 期：点击 3 件健身器材 =====
    else if (
      hk.includes('gym') || text.includes('gym') || text.includes('weight') || text.includes('dumbbell') ||
      text.includes('kettlebell') || text.includes('哑铃') || text.includes('壶铃') || text.includes('实心球') ||
      (byFiles(F.deerclops).length === 0 && byFiles([F.gym1, F.gym2, F.gym3]).length > 0)
    ) {
      for (let round = 0; round < 3 && !done(); round++) {
        const gyms = byFiles([F.gym1, F.gym2, F.gym3]);
        if (!gyms.length) break;
        for (const g of gyms) {
          if (done()) break;
          await clickEl(g);
        }
      }
    }
    else {
      console.warn(`⚠️ 遇到未识别的关卡 [${hk}]，提示词：`, zhHint || sc.HintText);
      break;
    }

    if (window.updatePage && state) window.updatePage(state);

    if (!done()) {
      console.warn(`⚠️ 关卡 [${hk}] 执行后未检测到过关状态，已安全暂停，请重试或检查页面。`);
      break;
    }
    console.log(`✅ [${hk}] 完成！`);
  }

  if (window.updatePage && state) window.updatePage(state);
  console.log('%c🎉 全部流程执行完毕！奖励已自动发放至你的 Klei 账号，可前往 https://accounts.klei.com/account/transactions 查看领取记录。', 'color:#ff9800;font-weight:bold;font-size:14px');
})();

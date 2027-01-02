'use strict';

(() => {
  // 按用途维护项目名、GitHub 仓库和联动方式。打开帮助页时无需请求第三方服务。
  // 仅收录面向其他用户发布且有使用说明的项目，排除自用改版、个人补丁与开发快照。
  const groups=[
    ['gamepad-2','生活与游戏联动',[
      ['陪伴地图','JosephTian876/astrbot_plugin_map_companion','在地图上看角色身处何处，把递热饮等小互动带进私聊。'],
      ['我会牵起你的手','zhiyuWW/astrbot_plugin_touch_companion','生成角色形象，轻触画面时，角色会按触碰位置回应。'],
      ['它也在 Synctus 里','LANqed/astrbot_plugin_synctus_companion','把角色日程同步到 Synctus，在悬浮窗或通知栏查看忙闲和专注进度。'],
      ['星光游戏伴侣','StarfallMark/astrbot_plugin_game_companion','和角色一起开房间玩游戏，接收对局邀请，聊起上次的输赢。'],
      ['花火陪你玩','Katou-Kouseki/astrbot_plugin_game_companion_huahuo','一起下棋、猜海龟汤或玩你画我猜，让对局结果影响后续心情。'],
    ]],
    ['git-fork','二改、精简与功能拆分',[
      ['我会永远陪着你 · 非官方联动版','478201622/astrbot_plugin_private_companion-interop','同名替换版。基于 7.6.6，适配群聊上下文、传话筒和临时角色卡。'],
      ['我会永远陪着你 Lite','menglimi/astrbot_plugin_private_companion_lite','同名替换版。保留聊天、记忆、日程与主动联系，改用 AstrBot 配置页。'],
      ['主动回复','gewuyuan-qianxun/astrbot-plugin-proactive-reply','从 7.7.0 拆出主动联系，按当前人格和最近对话独立发起聊天。'],
      ['星栖 Asteria','tromperie-linyuqiao/astrbot_plugin_asteria','重构部分陪伴功能和管理页面，配套 Asteria Chat 安卓客户端。'],
      ['我会永远陪着你 · 俄语版','fasco404/astrbot_plugin_private_companion_ru','同名替换版。提供 7.6.7 的俄语翻译。'],
    ]],
    ['book-open','记忆与日记联动',[
      ['我会牢牢记住你','menglimi/astrbot_plugin_memory_companion','为私聊和群聊分别管理长期记忆，让角色能接着以前的话题聊。'],
      ['记忆日记','mrzhsz3210/astrbot_plugin_memory_diary','按当前话题找回带日期的日记原文，在小屋查看日记摘要。'],
      ['TreeRing','YangYuPts/TreeRing','把角色日记和主动消息记入个人时间线，和生活记录一起回看。'],
      ['泡泡生活桥','zuoyu123654/astrbot_plugin_paopao_life_bridge','串起角色的生活和长期记忆，供 QQ、B 站和桌宠共用。'],
      ['Hindsight Memory','wjiajian/astrbot_plugin_hindsight_memory','接入 Hindsight 外部记忆，保存角色的日记、梦境与主动消息。'],
      ['Supermemory','wjiajian/astrbot_plugin_supermemory','按角色分开保存日记、梦境和主动消息，供对话时检索。'],
      ['VCP 跨端记忆与工具接入','LMG-arch/astrbot_plugin_vcp','通过外部记忆接口接入 VCPToolBox，跨端检索记忆和使用工具。'],
      ['SecretMemory','SayUwww/astrbot_plugin_secret_memory','连接 LivingMemory，定时把日程、新闻和主动搜索记录写入长期记忆。'],
    ]],
    ['messages-square','人格与对话联动',[
      ['我来教你怎样开口','zhiyuWW/astrbot_plugin_persona_completion','读取陪伴窗口，按每轮对话的场景挑选合适的表达素材。'],
      ['人格演化','zepuH/astrbot_plugin_persona_evolution','从记忆、日记和复盘中提炼人格变化，交给管理员审阅。'],
      ['大肥鱼 · 反思与状态','tk0523/astrbot-plugin-feiyu-reflection','每天回顾聊天，把角色的反思带入后续对话和日程安排。'],
      ['陪伴自我管理','SuHoKUO/astrbot_plugin_companion_admin','在管理员私聊里提出人格、群白名单和语音设置修改，支持确认与回滚。'],
      ['Silent Heartbeat','redXpanda/astrbot_plugin_silent_heartbeat','定时结合记忆、角色作息和主动联系条件，判断是否向主人发消息。'],
      ['多 Bot 场景工作台','dajj250/astrbot_plugin_workgroup','为多个 Bot 分配协作任务，通过日记接口记录共同完成的工作。'],
    ]],
    ['headphones','影音与阅读联动',[
      ['我会陪你刷视频','mofei-114/astrbot_plugin_video_watch','根据角色作息和心情浏览抖音、B 站，挑选视频与你分享。'],
      ['抖音陪伴 · 共同经历','MNIBXH/astrbot_plugin_douyin_companion','把一起看过的抖音视频记成共同经历，以后聊天时可以再提起。'],
      ['我会自己刷B站','GuHan-OvO/astrbot_plugin_bili_scroll','让角色自己逛 B 站，通过陪伴插件分享感兴趣的内容。'],
      ['B 站视频推荐','Ackerley1123/astrbot_plugin_bilibili_recommend','在陪伴插件安排的主动聊天中加入视频推荐。'],
      ['音乐陪伴','miyasakiasuna/astrbot_plugin_music_companion','让角色自主听歌、分享歌曲，记住听歌经历。'],
      ['陪伴 ASMR','JosephTian876/astrbot_plugin_asmr_companion','通过 CEP 联动角色，制作双语、双耳环绕的 ASMR 音视频。'],
      ['媒体冲浪工作台','slimelu/astrbot_plugin_media_surf','按角色忙闲安排浏览和分享，把小说共读进度同步给陪伴插件。'],
    ]],
    ['blocks','感知与创作联动',[
      ['我听得见语音','JosephTian876/astrbot_plugin_hear_voice','把语音理解和语音模型选择接入陪伴小屋。'],
      ['TTS 陪伴特化','QingFeng-CN/tts-companion-specialization','为 Drama 3 中文语音补充表演指令，让角色说话时能调整语气。'],
      ['看动图','cecilytom/astrbot_plugin_gif_vision','从 QQ 动态表情中抽帧，把动作和含义补充到当前对话。'],
      ['云台视觉 · PTZ Vision','Nijuu-20/astrbot_plugin_ptz_vision','通过局域网云台相机观察动作，按角色作息决定何时分享。'],
      ['我会用浏览器','JosephTian876/astrbot_plugin_bsk_browser','通过 CEP 读取角色昵称，在浏览器操作时显示当前角色。'],
      ['网页正文抓取','JosephTian876/astrbot_plugin_web_fetch','接入小屋的网页理解功能，提取网页正文并分段阅读长文。'],
    ]],
    ['layers','跨平台移植与重写',[
      ['Cortico 非官方移植版','Kpect10086/Cortico-Private-Companion','以 6.7.0 为基础，将陪伴面板、配置与工具移植为 Cortico World。'],
      ['我会永远陪着你 · Coopanion 版','YaYa-super/cortico-world-private-companion','在 Coopanion 中重写生活与主动联系，让 QQ 和 B 站共用记忆。'],
      ['MaiBot 私人陪伴','NXTSL/maibot-private-companion','使用 MaiBot SDK 重建持续陪伴流程，在 MaiBot 内运行。'],
      ['NekroAgent 私人陪伴','miuzhaii/nekro-plugin-private-companion','参考原版的生活模拟与主动陪伴机制，接入 NekroAgent 原生对话。'],
      ['dsh-companion','ohlygod/dsh-companion','把陪伴插件的核心模块接入 DeepSeek Harness。'],
      ['dsh-private-companion','sqduan/dsh-private-companion','将人格、记忆、关系和角色生活迁移到 DeepSeek Harness。'],
      ['QwenPaw Companion Core','fanxing724/qwenpaw-companion-core','参考原版功能设计，为 QwenPaw 重构陪伴模块。'],
    ]],
    ['smartphone','配套客户端',[
      ['手机陪伴终端','menglimi/mobile-companion','连接陪伴小屋的 Android 和 HarmonyOS 原生客户端。'],
      ['陪伴空间','JosephTian876/companion_android','在 Android 上直连陪伴插件的移动网关，和角色互动。'],
      ['陪伴 · iOS 测试版','zhiyuWW/companion-ios','通过 CEP v2 接入陪伴插件，在 iPhone 上使用。'],
    ]],
  ];

  function render(){
    const count=groups.reduce((sum,[,,projects])=>sum+projects.length,0);
    return `<section class="help-projects" id="helpProjects" aria-labelledby="helpProjectsTitle">
      <div class="help-row">
        <h3 id="helpProjectsTitle">${I('blocks')}联动 / 二改插件整理</h3>
        <label class="home-search">${I('search')}
          <input type="search" data-help-project-search aria-label="筛选联动与二改项目" placeholder="搜索项目、功能或 GitHub 账号">
        </label>
      </div>
      <p role="status">共 ${count} 个 GitHub 项目</p>
      ${groups.map(([icon,category,projects],index)=>`
        <details${index===0?' open':''}>
          <summary class="help-row">
            ${I(icon)}<strong>${category}</strong><small>${projects.length} 项</small>${I('chevron-down')}
          </summary>
          <div class="help-guides">
            ${projects.map(([name,repo,description])=>`
              <a href="https://github.com/${repo}" target="_blank" rel="noopener noreferrer">
                <div>
                  <strong>${escapeHTML(name)}</strong> <small>@${repo.split('/')[0]}</small>
                  <p>${escapeHTML(description)}</p>
                </div>
                ${I('arrow-up-right')}
              </a>`).join('')}
          </div>
        </details>`).join('')}
    </section>`;
  }

  function filter(input){
    const root=input.closest('.help-projects');
    const terms=searchTerms(input.value);
    let total=0;
    for(const group of $$('details',root)){
      const category=$('summary strong',group).textContent;
      let count=0;
      for(const link of $$('a',group)){
        const text=normalizeSearchText(`${category} ${link.textContent} ${link.pathname}`).replace(/\s+/g,'');
        link.hidden=!terms.every(term=>text.includes(term));
        if(!link.hidden)count++;
      }
      total+=count;
      group.hidden=count===0;
      $('summary small',group).textContent=`${count} 项`;
      if(terms.length){
        group.dataset.wasOpen??=String(group.open);
        group.open=count>0;
      }else if(group.dataset.wasOpen!==undefined){
        group.open=group.dataset.wasOpen==='true';
        delete group.dataset.wasOpen;
      }
    }
    $('[role="status"]',root).textContent=total?`共 ${total} 个 GitHub 项目`:'没有匹配的项目，试试其他关键词。';
  }

  window.CompanionHelpProjects={render,filter};
})();

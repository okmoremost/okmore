
    function okmoreGetLang(){
      var l = (window.OKMORE_LANG || navigator.language || 'zh-CN').toLowerCase();
      return l.indexOf('zh') === 0 ? 'zh' : 'en';
    }
    var OKMORE_I18N = {
      zh: {
        title: '网址导航',
        empty: '没有找到匹配的网站',
        navEmpty: '暂无匹配的网站'
      },
      en: {
        title: 'Web Navigation',
        empty: 'No matching sites found',
        navEmpty: 'No matching sites'
      }
    };
    function T(k){
      var d = OKMORE_I18N[okmoreGetLang()];
      return (d && d[k] != null) ? d[k] : (OKMORE_I18N.zh[k] != null ? OKMORE_I18N.zh[k] : k);
    }
    function okmoreApplyI18n(){
      var n = document.querySelectorAll('[data-i18n]');
      for (var i = 0; i < n.length; i++){
        var key = n[i].getAttribute('data-i18n');
        if (key) n[i].textContent = T(key);
      }
    }
    document.addEventListener('DOMContentLoaded', okmoreApplyI18n);
  

  const NAV_DATA = [
    {
      "groupName": "免费在线转换",
      "groupNameEn": "Free Online Conversion",
      "webList": [
        { "name": "PDF24 Tools", "link": "https://tools.pdf24.org/zh/", "features": "PDF与Word/Excel/PPT/图片互转", "featuresEn": "PDF ↔ Word/Excel/PPT/images" },
        { "name": "PDF派", "nameEn": "PDFPai", "link": "https://www.pdfpai.com/", "features": "PDF双向转Word/PPT/图片/图片转PDF/Office转PDF", "featuresEn": "PDF ↔ Word/PPT/images, images/Office → PDF" },
        { "name": "iLovePDF", "link": "https://www.ilovepdf.com/zh-cn", "features": "PDF与Word/PPT/图片双向转换/图片合并为PDF/文档转PDF", "featuresEn": "PDF ↔ Word/PPT/images, merge/convert to PDF" },
        { "name": "RunConvert", "link": "https://www.runconvert.com/zh", "features": "PDF/Office/图片双向互转", "featuresEn": "PDF/Office/images, both ways" },
        { "name": "Convertio", "link": "https://convertio.co/zh/", "features": "文档/图片/PDF全格式互相转换", "featuresEn": "Any format: docs/images/PDF" },
        { "name": "易转换", "nameEn": "EaseConvert", "link": "https://www.easeconvert.com/", "features": "PDF与Word/PPT/图片双向转换/图片转文档/OCR识别", "featuresEn": "PDF ↔ Word/PPT/images, OCR" },
        { "name": "ONLYOFFICE", "link": "https://onlyoffice.com/online-document-converter", "features": "Word/PPT/PDF互相转换", "featuresEn": "Word/PPT/PDF interconversion" },
        { "name": "Office-Converter", "link": "https://www.office-converter.com", "features": "文档/PDF/图片/音视频等400+格式互转", "featuresEn": "400+ formats: docs/PDF/images/media" },
        { "name": "CloudConvert", "link": "https://www.cloudconvert.com", "features": "支持200+格式互转", "featuresEn": "200+ formats supported" },
        { "name": "Aconvert", "link": "https://www.aconvert.com", "features": "文档/电子书/图像/音视频互转", "featuresEn": "Docs/e-books/images/media" },
        { "name": "PDF24", "link": "https://www.pdf24.org", "features": "PDF专项", "featuresEn": "PDF only" },
        { "name": "Smallpdf", "link": "https://www.smallpdf.com", "features": "PDF专项", "featuresEn": "PDF only" },
        { "name": "PDF Candy", "link": "https://www.pdfcandy.com", "features": "PDF专项", "featuresEn": "PDF only" },
        { "name": "超级PDF", "nameEn": "SuperPDF", "link": "https://www.xpdf.net", "features": "PDF专项", "featuresEn": "PDF only" },
        { "name": "文件快转", "nameEn": "FileQuick", "link": "https://kz.ggdoc.cn", "features": "所有转换在本地完成", "featuresEn": "100% local conversion" },
        { "name": "LuxPDF", "link": "https://www.luxpdf.com", "features": "开源本地处理", "featuresEn": "Open-source, runs locally" }
      ]
    },
    {
      "groupName": "免费在线OCR提取",
      "groupNameEn": "Free Online OCR",
      "webList": [
        { "name": "PDF24 Tools", "link": "https://tools.pdf24.org/zh/", "features": "图片/扫描PDF OCR文字提取", "featuresEn": "OCR images/scanned PDFs" },
        { "name": "PearOCR", "link": "https://pearocr.com/", "features": "截图/图片/多页扫描PDF识别文字", "featuresEn": "OCR screenshots/images/multi-page PDFs" },
        { "name": "OOCCRR", "link": "https://www.ooccrr.com/zh/", "features": "图片/截图OCR识别", "featuresEn": "OCR images/screenshots" },
        { "name": "WPS在线OCR", "nameEn": "WPS Online OCR", "link": "https://pdf.wps.cn/ocr", "features": "图片/扫描PDF文字识别", "featuresEn": "OCR images/scanned PDFs" },
        { "name": "OCR.space", "link": "https://ocr.space/", "features": "图片/扫描PDF文字提取", "featuresEn": "Extract text from images/PDFs" },
        { "name": "Ocr Free", "link": "https://ocr-free.com/zh-CN", "features": "图片/PDF扫描件文字提取", "featuresEn": "Extract text from images/PDF scans" },
        { "name": "img2txt", "link": "https://img2txt.com/", "features": "图片/PDF转可编辑文字", "featuresEn": "Images/PDF → editable text" },
        { "name": "OnlineOCR", "link": "https://onlineocr.io/", "features": "扫描PDF/图片OCR识别", "featuresEn": "OCR scanned PDFs/images" },
        { "name": "ExtractPDF", "link": "https://www.extractpdf.com/zh.html", "features": "原生PDF提取纯文字/内嵌图片/文字", "featuresEn": "Pull text/images from native PDFs" },
        { "name": "DeepSeekOCR", "link": "https://deepseekocr.io/zh/deepseek-ocr-2", "features": "AI驱动的OCR工具", "featuresEn": "AI-powered OCR" },
        { "name": "ImageToText", "link": "https://toolin.ai/tools/imagetotext-info", "features": "AI图片文字提取", "featuresEn": "AI image → text" },
        { "name": "ToolMage Image to Text", "link": "https://www.toolmage.com/en/tag/image-to-text/", "features": "AI图片/文档/手写笔记提取", "featuresEn": "AI OCR for images/docs/handwriting" },
        { "name": "OCRify", "link": "https://www.koc.com.tw/archives/568360", "features": "OCR图片转文字工具", "featuresEn": "OCR image → text" },
        { "name": "永中PDF 图片文字识别", "nameEn": "Yozocloud OCR", "link": "https://pdf.yozocloud.cn/p/ocr", "features": "永中PDF/图片文字提取", "featuresEn": "Yozocloud PDF/image OCR" },
        { "name": "GroupDocs.Parser", "link": "https://products.groupdocs.app/parser", "features": "PDF/DOCX/XLSX提取文本", "featuresEn": "Text from PDF/DOCX/XLSX" },
        { "name": "Aspose PDF Parser", "link": "https://api.products-qa.aspose.app/pdf/parser", "features": "PDF解析图片和文字", "featuresEn": "Parse PDF text/images" },
        { "name": "PDF Candy", "link": "https://pdfcandy.com", "features": "OCR文本识别", "featuresEn": "OCR text recognition" },
        { "name": "PDF24", "link": "https://www.pdf24.org", "features": "PDF文本识别", "featuresEn": "PDF text recognition" }
      ]
    },
    {
      "groupName": "免费在线处理图片",
      "groupNameEn": "Free Online Image Tools",
      "webList": [
        { "name": "Imgkits", "link": "https://www.imgkits.com/zh", "features": "老照片修复上色/画质超清增强/AI无痕消除/AI图片重绘/AI背景替换/文生图AI生成", "featuresEn": "Photo restore/upscale/eraser/redraw/bg swap/text-to-image" },
        { "name": "AIEnhancer", "link": "https://aienhancer.ai", "features": "老照片修复/4K画质超分/无痕移除物体/图生图重绘/抠图换背景/文生图创作", "featuresEn": "Photo restore/4K upscale/eraser/redraw/cutout/text-to-image" },
        { "name": "Magic Eraser", "link": "https://magiceraser.org/zh/ai-image-editor/", "features": "老照片破损修复上色/画质细节增强/AI涂抹消除/画风重绘/智能换背景/AI绘画生成", "featuresEn": "Photo repair/enhance/eraser/redraw/bg swap/AI art" },
        { "name": "图叮AI", "nameEn": "Tuding AI", "link": "https://tudingai.cn", "features": "老照片修复/画质超清放大/AI无痕去杂物/背景替换", "featuresEn": "Photo restore/upscale/eraser/bg swap" },
        { "name": "Cleanup.pictures", "link": "https://cleanup.pictures/", "features": "AI无痕消除水印/路人/简易画质增强/抠图换背景", "featuresEn": "Remove watermarks/people, enhance, bg swap" },
        { "name": "Seedream AI", "link": "https://seedream.pro/zh", "features": "文生图AI生成/图片重绘改写/抠图背景替换/简易画质优化", "featuresEn": "Text-to-image/redraw/cutout/enhance" },
        { "name": "waifu2x", "link": "https://waifu2x.udp.jp", "features": "动漫图片超清降噪放大", "featuresEn": "Anime upscale & denoise" },
        { "name": "Restore Old Photos", "link": "https://restoreoldphotos.com", "features": "AI高清老照片修复", "featuresEn": "AI photo restoration" },
        { "name": "MyEdit", "link": "https://myedit.online", "features": "AI高清老照片修复/AI画质超清增强/AI背景替换", "featuresEn": "Restore/upscale/bg swap" },
        { "name": "佐糖", "nameEn": "PicWish", "link": "https://picwish.cn", "features": "AI高清老照片修复/AI画质超清增强/AI无痕消除/AI背景替换", "featuresEn": "Restore/upscale/eraser/bg swap" },
        { "name": "UnblurImage", "link": "https://unblurimage.ai", "features": "AI高清老照片修复/AI画质超清增强", "featuresEn": "Restore & upscale" },
        { "name": "ArtGuru", "link": "https://www.artguru.ai", "features": "AI高清老照片修复/AI画质超清增强/AI无痕消除", "featuresEn": "Restore/upscale/eraser" },
        { "name": "Qwen-Image-Edit", "link": "https://qwen-image-edit.com", "features": "AI图片重绘/AI无痕消除/AI背景替换", "featuresEn": "Redraw/eraser/bg swap" },
        { "name": "HiDream AI", "link": "https://hidream.org", "features": "AI图片重绘/AI图片生成", "featuresEn": "Redraw/image generation" },
        { "name": "AIUpscaler", "link": "https://aiupscaler.com", "features": "AI画质超清增强", "featuresEn": "AI upscaling" },
        { "name": "Upscale.media", "link": "https://upscale.media", "features": "AI画质超清增强", "featuresEn": "AI upscaling" },
        { "name": "Krea AI", "link": "https://www.krea.ai", "features": "AI画质超清增强", "featuresEn": "AI upscaling" },
        { "name": "Let's Enhance", "link": "https://letsenhance.io", "features": "AI画质超清增强", "featuresEn": "AI upscaling" },
        { "name": "Photoroom", "link": "https://www.photoroom.com", "features": "AI无痕消除/AI背景替换", "featuresEn": "Eraser/bg swap" },
        { "name": "PicTextRemover Object Remover", "link": "https://pictextremover.com/object-remover", "features": "AI无痕消除", "featuresEn": "AI eraser" },
        { "name": "Kapwing", "link": "https://www.kapwing.com", "features": "AI无痕消除/AI背景替换", "featuresEn": "Eraser/bg swap" },
        { "name": "Nero AI", "link": "https://ai.nero.com", "features": "AI画质超清增强/AI背景替换", "featuresEn": "Upscale/bg swap" },
        { "name": "Tensor Art", "link": "https://tensor.art", "features": "AI图片生成/AI背景替换", "featuresEn": "Image generation/bg swap" },
        { "name": "Stable Diffusion AI", "link": "https://stabledifffusion.com", "features": "AI图片生成", "featuresEn": "Image generation" },
        { "name": "Z-Image-Turbo", "link": "https://z-image.app", "features": "AI图片生成", "featuresEn": "Image generation" },
        { "name": "Dreamifly", "link": "https://dreamifly.com", "features": "AI图片生成", "featuresEn": "Image generation" },
        { "name": "BgSub", "link": "https://bgsub.com", "features": "AI背景替换", "featuresEn": "AI bg swap" },
        { "name": "Raphael AI", "link": "https://raphaelai.org", "features": "AI背景替换", "featuresEn": "AI bg swap" },
        { "name": "Nano Banana Pro", "link": "https://nanobanana-pro.studio", "features": "AI背景替换/AI无痕消除/AI画质超清增强", "featuresEn": "Bg swap/eraser/upscale" }
      ]
    },
    {
      "groupName": "免费在线证件",
      "groupNameEn": "Free Online ID Photo",
      "webList": [
         {
           "name": "佐糖",
           "nameEn": "PicWish",
           "link": "https://zuotang.com",
           "features": "AI抠图/一键换底色和AI换装",
           "featuresEn": "AI cutout, one-tap bg & outfit swap"
         },
         {
           "name": "搜狐简单AI",
           "nameEn": "Sohu Simple AI",
           "link": "https://ai.sohu.com",
           "features": "海量西装、衬衫等模板可一键换装",
           "featuresEn": "One-tap outfit swap, tons of templates"
         },
         {
           "name": "证件照大师",
           "nameEn": "ID Photo Master",
           "link": "https://id-photo.cn/maker/",
           "features": "适合考试、签证等严格场景",
           "featuresEn": "Good for exams, visas, strict rules"
         },
         {
           "name": "帮小忙",
           "nameEn": "BangXiaoMang",
           "link": "https://tool.browser.qq.com/id_photo.html",
           "features": "一键换底色及美颜",
           "featuresEn": "One-tap bg color change & beautify"
         },
         {
           "name": "珍彩证件照",
           "nameEn": "Zhencai ID Photo",
           "link": "https://zhengjianzhao.com/index.php",
           "features": "海量规格尺寸任选",
           "featuresEn": "Wide range of photo sizes"
         },
         {
           "name": "智能证件照",
           "nameEn": "Smart ID Photo",
           "link": "https://id.zhengzhaopai.com",
           "features": "数百种证件照尺寸及底色/AI智能抠图",
           "featuresEn": "Hundreds of sizes & bg colors, AI cutout"
         },
         {
           "name": "Fotor",
           "link": "https://www.fotor.com",
           "features": "证件照",
           "featuresEn": "ID photos"
         },
         {
           "name": "Cutout",
           "link": "https://www.cutout.pro",
           "features": "AI自动抠图",
           "featuresEn": "Auto AI cutout"
         },
         {
           "name": "photo4you",
           "link": "https://www.photo4you.com",
           "features": "AI自动去除背景/护照/签证等多种官方尺寸。",
           "featuresEn": "Auto bg removal, passport/visa sizes"
         },
         {
           "name": "拍点点证件照",
           "nameEn": "Paidiandian ID Photo",
           "link": "https://tool.idphoto.cn",
           "features": "换底色/换服装/处理回执签证照片。",
           "featuresEn": "Swap bg/outfit, visa photos"
         },
         {
           "name": "Pixfit",
           "link": "https://pix-fit.com/zh-Hans",
           "features": "本地AI处理，证件照裁剪/换底色/压缩/打印排版",
           "featuresEn": "Local AI: crop/bg swap/compress/print"
         },
         {
           "name": "凡人AI",
           "nameEn": "Fanren AI",
           "link": "https://www.fanrenai.com/zhengjianzhao/",
           "features": "四六级/教资/公务员/签证所有考试尺寸",
           "featuresEn": "Covers all exam & visa sizes"
         },
         {
           "name": "可立图",
           "nameEn": "ClipImg",
           "link": "https://www.clipimg.com/",
           "features": "一键换底色/基础美颜/A4排版打印",
           "featuresEn": "One-tap bg swap/beautify/A4 print"
         }
      ]
    }
  ];

  /* ===== 站点导航数据：国内 / 国外，一级分类下含多个二级分类（热门搜索网站） ===== */
  const SITE_NAV = {
    // 国内
    cn: [
      {
        "cat": "资讯",
        "subs": [
          {
            "cat": "新闻",
            "sites": [
              { "name": "腾讯新闻", "link": "https://news.qq.com" },
              { "name": "新浪新闻", "link": "https://news.sina.cn/?from=wap" },
              { "name": "搜狐新闻", "link": "https://news.sohu.com" },
              { "name": "凤凰网", "link": "https://www.ifeng.com" },
              { "name": "环球网", "link": "https://www.huanqiu.com" }
            ]
          },
          {
            "cat": "体育",
            "sites": [
              { "name": "新浪体育", "link": "https://sports.sina.cn/?from=wap" },
              { "name": "虎扑", "link": "https://m.hupu.com" },
              { "name": "腾讯体育", "link": "https://sports.qq.com" },
              { "name": "球探体育", "link": "https://www.win007.com" },
              { "name": "懂球帝", "link": "https://www.dongqiudi.com" },
              { "name": "直播吧", "link": "https://www.zhibo8.cc" }
            ]
          },
          {
            "cat": "军事",
            "sites": [
              { "name": "搜狐军事", "link": "https://mil.sohu.com" },
              { "name": "新浪军事", "link": "https://mil.news.sina.cn/?from=wap" },
              { "name": "中华网军事", "link": "https://military.china.com" },
              { "name": "铁血网", "link": "https://www.tiexue.net" },
              { "name": "环球军事", "link": "https://mil.huanqiu.com" }
            ]
          },
          {
            "cat": "财经",
            "sites": [
              { "name": "东方财富", "link": "https://wap.eastmoney.com/" },
              { "name": "新浪财经", "link": "https://finance.sina.cn/?from=redirect" },
              { "name": "同花顺", "link": "https://m.10jqka.com.cn" },
              { "name": "搜狐财经", "link": "https://business.sohu.com" },
              { "name": "雪球", "link": "https://xueqiu.com" },
              { "name": "和讯网", "link": "https://www.hexun.com" }
            ]
          },
          {
            "cat": "科技",
            "sites": [
              { "name": "36氪", "link": "https://36kr.com" },
              { "name": "IT之家", "link": "https://www.ithome.com" },
              { "name": "虎嗅网", "link": "https://www.huxiu.com" },
              { "name": "cnBeta", "link": "https://www.cnbeta.com.tw" },
              { "name": "少数派", "link": "https://sspai.com" }
            ]
          },
          {
            "cat": "汽车",
            "sites": [
              { "name": "汽车之家", "link": "https://www.autohome.com.cn" },
              { "name": "太平洋汽车", "link": "https://www.pcauto.com.cn" },
              { "name": "易车网", "link": "https://www.yiche.com" },
              { "name": "懂车帝", "link": "https://www.dongchedi.com" },
              { "name": "爱卡汽车", "link": "https://www.xcar.com.cn" }
            ]
          }
        ]
      },
      {
        "cat": "休闲",
        "subs": [
          {
            "cat": "视频",
            "sites": [
              { "name": "哔哩哔哩", "link": "https://www.bilibili.com" },
              { "name": "爱奇艺", "link": "https://www.iqiyi.com" },
              { "name": "腾讯视频", "link": "https://v.qq.com" },
              { "name": "优酷", "link": "https://www.youku.com" },
              { "name": "芒果TV", "link": "https://www.mgtv.com" },
              { "name": "抖音", "link": "https://www.douyin.com" },
              { "name": "快手", "link": "https://www.kuaishou.com" }
            ]
          },
          {
            "cat": "直播",
            "sites": [
              { "name": "斗鱼", "link": "https://www.douyu.com" },
              { "name": "虎牙", "link": "https://www.huya.com" },
              { "name": "YY直播", "link": "https://www.yy.com" },
              { "name": "央视频", "link": "https://www.yangshipin.cn" },
              { "name": "CCTV", "link": "https://tv.cctv.com" }
            ]
          },
          {
            "cat": "音乐",
            "sites": [
              { "name": "QQ音乐", "link": "https://y.qq.com" },
              { "name": "网易云音乐", "link": "https://music.163.com" },
              { "name": "酷狗音乐", "link": "https://www.kugou.com" },
              { "name": "酷我音乐", "link": "https://www.kuwo.cn" },
              { "name": "虾米音乐", "link": "https://www.xiami.com" },
              { "name": "咪咕音乐", "link": "https://music.migu.cn" }
            ]
          },
          {
            "cat": "小说",
            "sites": [
              { "name": "起点中文网", "link": "https://www.qidian.com" },
              { "name": "晋江文学城", "link": "https://www.jjwxc.net" },
              { "name": "纵横中文网", "link": "https://www.zongheng.com" },
              { "name": "番茄小说", "link": "https://fanqienovel.com" },
              { "name": "七猫免费小说", "link": "https://www.qimao.com" },
              { "name": "潇湘书院", "link": "https://www.xxsy.net" }
            ]
          },
          {
            "cat": "社区",
            "sites": [
              { "name": "微博", "link": "https://weibo.com" },
              { "name": "知乎", "link": "https://www.zhihu.com" },
              { "name": "贴吧", "link": "https://tieba.baidu.com" },
              { "name": "豆瓣", "link": "https://www.douban.com" },
              { "name": "小红书", "link": "https://www.xiaohongshu.com" },
              { "name": "天涯社区", "link": "https://www.tianya.cn" }
            ]
          },
          {
            "cat": "游戏",
            "sites": [
              { "name": "游民星空", "link": "https://www.gamersky.com" },
              { "name": "3DM", "link": "https://www.3dmgame.com" },
              { "name": "17173", "link": "https://www.17173.com" },
              { "name": "TapTap", "link": "https://www.taptap.cn" },
              { "name": "NGA", "link": "https://bbs.nga.cn" }
            ]
          },
          {
            "cat": "兴趣爱好",
            "sites": [
              { "name": "蜂鸟网", "link": "https://www.fengniao.com" },
              { "name": "色影无忌", "link": "https://www.xitek.com" },
              { "name": "图虫", "link": "https://tuchong.com" },
              { "name": "Keep", "link": "https://www.gotokeep.com" },
              { "name": "咕咚", "link": "https://www.codoon.com" },
              { "name": "手工客", "link": "https://www.shougongke.com" },
              { "name": "堆糖", "link": "https://www.duitang.com" },
              { "name": "花瓣网", "link": "https://huaban.com" },
              { "name": "站酷", "link": "https://www.zcool.com.cn" },
              { "name": "波奇网", "link": "https://www.boqii.com" },
              { "name": "华夏收藏网", "link": "https://www.cang.com" }
            ]
          }
        ]
      },
      {
        "cat": "生活",
        "subs": [
          {
            "cat": "购物",
            "sites": [
              { "name": "淘宝", "link": "https://www.taobao.com" },
              { "name": "天猫", "link": "https://www.tmall.com" },
              { "name": "京东", "link": "https://www.jd.com" },
              { "name": "拼多多", "link": "https://www.pinduoduo.com" },
              { "name": "唯品会", "link": "https://www.vip.com" },
              { "name": "苏宁易购", "link": "https://www.suning.com" }
            ]
          },
          {
            "cat": "美食",
            "sites": [
              { "name": "美团", "link": "https://www.meituan.com" },
              { "name": "大众点评", "link": "https://www.dianping.com" },
              { "name": "饿了么", "link": "https://www.ele.me" },
              { "name": "下厨房", "link": "https://www.xiachufang.com" },
              { "name": "豆果美食", "link": "https://www.douguo.com" }
            ]
          },
          {
            "cat": "出行",
            "sites": [
              { "name": "携程", "link": "https://www.ctrip.com" },
              { "name": "去哪儿", "link": "https://www.qunar.com" },
              { "name": "飞猪", "link": "https://www.fliggy.com" },
              { "name": "12306", "link": "https://www.12306.cn" },
              { "name": "高德地图", "link": "https://www.amap.com" },
              { "name": "百度地图", "link": "https://map.baidu.com" }
            ]
          },
          {
            "cat": "房产",
            "sites": [
              { "name": "安居客", "link": "https://www.anjuke.com" },
              { "name": "贝壳找房", "link": "https://www.ke.com" },
              { "name": "房天下", "link": "https://www.fang.com" },
              { "name": "58同城", "link": "https://www.58.com" },
              { "name": "链家", "link": "https://www.lianjia.com" }
            ]
          },
          {
            "cat": "健康",
            "sites": [
              { "name": "丁香园", "link": "https://www.dxy.cn" },
              { "name": "好大夫在线", "link": "https://www.haodf.com" },
              { "name": "39健康网", "link": "https://www.39.net" },
              { "name": "寻医问药", "link": "https://www.xywy.com" }
            ]
          },
          {
            "cat": "求职招聘",
            "sites": [
              { "name": "智联招聘", "link": "https://www.zhaopin.com" },
              { "name": "前程无忧", "link": "https://www.51job.com" },
              { "name": "BOSS直聘", "link": "https://www.zhipin.com" },
              { "name": "猎聘", "link": "https://www.liepin.com" },
              { "name": "拉勾网", "link": "https://www.lagou.com" },
              { "name": "脉脉", "link": "https://maimai.cn" },
              { "name": "实习僧", "link": "https://www.shixiseng.com" },
              { "name": "应届生求职网", "link": "https://www.yingjiesheng.com" }
            ]
          }
        ]
      },
      {
        "cat": "学习",
        "subs": [
          {
            "cat": "课程平台",
            "sites": [
              { "name": "中国大学MOOC", "link": "https://www.icourse163.org" },
              { "name": "学堂在线", "link": "https://www.xuetangx.com" },
              { "name": "网易公开课", "link": "https://open.163.com" },
              { "name": "超星尔雅", "link": "https://erya.mooc.chaoxing.com" },
              { "name": "智慧树", "link": "https://www.zhihuishu.com" }
            ]
          },
          {
            "cat": "网课",
            "sites": [
              { "name": "B站学习区", "link": "https://www.bilibili.com/v/knowledge" },
              { "name": "国家高等教育智慧教育平台", "link": "https://www.chinaooc.com.cn" },
              { "name": "国家职业教育智慧教育平台", "link": "https://vocational.smartedu.cn" },
              { "name": "国家中小学智慧教育平台", "link": "https://basic.smartedu.cn" },
              { "name": "国家终身教育平台", "link": "https://le.ouchn.cn" },
              { "name": "中国就业网", "link": "https://www.chinajob.gov.cn" },
              { "name": "淘宝教育", "link": "https://jiaoyu.taobao.com" },
              { "name": "网易云课堂", "link": "https://study.163.com" },
              { "name": "荔枝微课", "link": "https://www.lizhiweike.com" },
              { "name": "千聊", "link": "https://www.qlchat.com" }
            ]
          },
          {
            "cat": "编程学习",
            "sites": [
              { "name": "菜鸟教程", "link": "https://www.runoob.com" },
              { "name": "W3School", "link": "https://www.w3school.com.cn" },
              { "name": "慕课网", "link": "https://www.imooc.com" },
              { "name": "牛客网", "link": "https://www.nowcoder.com" },
              { "name": "力扣", "link": "https://leetcode.cn" },
              { "name": "CSDN", "link": "https://www.csdn.net" }
            ]
          },
          {
            "cat": "语言学习",
            "sites": [
              { "name": "沪江网校", "link": "https://www.hujiang.com" },
              { "name": "扇贝", "link": "https://www.shanbay.com" },
              { "name": "百词斩", "link": "https://www.baicizhan.com" },
              { "name": "可可英语", "link": "https://www.kekenet.com" },
              { "name": "多邻国", "link": "https://www.duolingo.cn" }
            ]
          },
          {
            "cat": "考试题库",
            "sites": [
              { "name": "中国教育考试网", "link": "https://www.neea.edu.cn" },
              { "name": "学信网", "link": "https://www.chsi.com.cn" },
              { "name": "考试吧", "link": "https://www.exam8.com" },
              { "name": "题库网", "link": "https://www.tiku.com" },
              { "name": "粉笔网", "link": "https://www.fenbi.com" }
            ]
          },
          {
            "cat": "读书阅读",
            "sites": [
              { "name": "国家图书馆", "link": "https://www.nlc.cn" },
              { "name": "Z-Library", "link": "https://zlibrary.to" },
              { "name": "微信读书", "link": "https://weread.qq.com" },
              { "name": "豆瓣读书", "link": "https://book.douban.com" }
            ]
          }
        ]
      },
      {
        "cat": "AI",
        "subs": [
          {
            "cat": "对话",
            "sites": [
              { "name": "DeepSeek", "link": "https://chat.deepseek.com" },
              { "name": "Kimi", "link": "https://kimi.moonshot.cn" },
              { "name": "智谱清言", "link": "https://chatglm.cn" },
              { "name": "千问", "link": "https://tongyi.aliyun.com" },
              { "name": "豆包", "link": "https://www.doubao.com" },
              { "name": "腾讯元宝", "link": "https://yuanbao.tencent.com" },
              { "name": "文心一言", "link": "https://yiyan.baidu.com" },
              { "name": "讯飞星火", "link": "https://xinghuo.xfyun.cn" }
            ]
          },
          {
            "cat": "AI绘画",
            "sites": [
              { "name": "即梦AI", "link": "https://jimeng.jianying.com" },
              { "name": "通义万相", "link": "https://tongyi.aliyun.com/wanxiang" },
              { "name": "可灵AI", "link": "https://klingai.kuaishou.com" },
              { "name": "无界AI", "link": "https://www.wujieai.com" },
              { "name": "文心一格", "link": "https://yige.baidu.com" }
            ]
          },
          {
            "cat": "AI编程",
            "sites": [
              { "name": "通义灵码", "link": "https://lingma.aliyun.com" },
              { "name": "CodeGeeX", "link": "https://codegeex.cn" },
              { "name": "腾讯云AI代码助手", "link": "https://cloud.tencent.com/product/acc" },
              { "name": "文心快码", "link": "https://comate.baidu.com" }
            ]
          },
          {
            "cat": "AI办公",
            "sites": [
              { "name": "WPS AI", "link": "https://ai.wps.cn" },
              { "name": "飞书智能伙伴", "link": "https://www.feishu.cn/product/ai" },
              { "name": "讯飞智文", "link": "https://zhiwen.xfyun.cn" },
              { "name": "百度文库AI", "link": "https://wenku.baidu.com" }
            ]
          }
        ]
      },
      {
        "cat": "工具",
        "subs": [
          {
            "cat": "邮箱",
            "sites": [
              { "name": "QQ邮箱", "link": "https://mail.qq.com" },
              { "name": "新浪邮箱", "link": "https://mail.sina.cn" },
              { "name": "阿里邮箱", "link": "https://mail.aliyun.com" },
              { "name": "163邮箱", "link": "https://mail.163.com" },
              { "name": "139邮箱", "link": "https://mail.10086.cn" }
            ]
          },
          {
            "cat": "网盘",
            "sites": [
              { "name": "百度网盘", "link": "https://pan.baidu.com" },
              { "name": "阿里云盘", "link": "https://www.alipan.com" },
              { "name": "腾讯微云", "link": "https://www.weiyun.com" },
              { "name": "夸克网盘", "link": "https://pan.quark.cn" },
              { "name": "迅雷云盘", "link": "https://pan.xunlei.com" }
            ]
          },
          {
            "cat": "翻译",
            "sites": [
              { "name": "百度翻译", "link": "https://fanyi.baidu.com" },
              { "name": "腾讯翻译君", "link": "https://fanyi.qq.com" },
              { "name": "彩云小译", "link": "https://www.caiyunapp.com" },
              { "name": "有道翻译", "link": "https://fanyi.youdao.com" }
            ]
          },
          {
            "cat": "查询",
            "sites": [
              { "name": "天气预报", "link": "https://www.weather.com.cn" },
              { "name": "快递100", "link": "https://www.kuaidi100.com" },
              { "name": "天眼查", "link": "https://www.tianyancha.com" },
              { "name": "企查查", "link": "https://www.qcc.com" },
              { "name": "123查", "link": "https://www.123cha.com" },
              { "name": "国家企业信用", "link": "https://www.gsxt.gov.cn" }
            ]
          },
          {
            "cat": "政务",
            "sites": [
              { "name": "中国政府网", "link": "https://www.gov.cn" },
              { "name": "国家政务服务平台", "link": "https://gjzwfw.www.gov.cn" },
              { "name": "12345政务服务", "link": "https://www.12345.gov.cn" },
              { "name": "国家税务总局", "link": "https://www.chinatax.gov.cn" },
              { "name": "社保查询", "link": "https://si.12333.gov.cn" }
            ]
          }
        ]
      }
    ],
    // 国外
    en: [
      {
        "cat": "News",
        "subs": [
          {
            "cat": "News",
            "sites": [
              { "name": "Google News", "link": "https://news.google.com" },
              { "name": "BBC News", "link": "https://www.bbc.com/news" },
              { "name": "CNN", "link": "https://edition.cnn.com" },
              { "name": "Reuters", "link": "https://www.reuters.com" },
              { "name": "NYTimes", "link": "https://www.nytimes.com" },
              { "name": "The Guardian", "link": "https://www.theguardian.com" }
            ]
          },
          {
            "cat": "Sports",
            "sites": [
              { "name": "ESPN", "link": "https://www.espn.com" },
              { "name": "Sky Sports", "link": "https://www.skysports.com" },
              { "name": "Bleacher Report", "link": "https://bleacherreport.com" },
              { "name": "Sports Illustrated", "link": "https://www.si.com" },
              { "name": "BBC Sport", "link": "https://www.bbc.com/sport" }
            ]
          },
          {
            "cat": "Finance",
            "sites": [
              { "name": "Yahoo Finance", "link": "https://finance.yahoo.com" },
              { "name": "CNBC", "link": "https://www.cnbc.com" },
              { "name": "MarketWatch", "link": "https://www.marketwatch.com" },
              { "name": "Investing.com", "link": "https://www.investing.com" },
              { "name": "TradingView", "link": "https://www.tradingview.com" },
              { "name": "Forbes", "link": "https://www.forbes.com" }
            ]
          },
          {
            "cat": "Tech",
            "sites": [
              { "name": "TechCrunch", "link": "https://techcrunch.com" },
              { "name": "The Verge", "link": "https://www.theverge.com" },
              { "name": "Wired", "link": "https://www.wired.com" },
              { "name": "Ars Technica", "link": "https://arstechnica.com" },
              { "name": "Hacker News", "link": "https://news.ycombinator.com" },
              { "name": "Engadget", "link": "https://www.engadget.com" }
            ]
          }
        ]
      },
      {
        "cat": "Leisure",
        "subs": [
          {
            "cat": "Video",
            "sites": [
              { "name": "YouTube", "link": "https://www.youtube.com" },
              { "name": "Netflix", "link": "https://www.netflix.com" },
              { "name": "Twitch", "link": "https://www.twitch.tv" },
              { "name": "Vimeo", "link": "https://vimeo.com" },
              { "name": "Hulu", "link": "https://www.hulu.com" },
              { "name": "Disney+", "link": "https://www.disneyplus.com" }
            ]
          },
          {
            "cat": "Music",
            "sites": [
              { "name": "Spotify", "link": "https://www.spotify.com" },
              { "name": "SoundCloud", "link": "https://soundcloud.com" },
              { "name": "Apple Music", "link": "https://music.apple.com" },
              { "name": "Last.fm", "link": "https://www.last.fm" },
              { "name": "Bandcamp", "link": "https://bandcamp.com" }
            ]
          },
          {
            "cat": "Community",
            "sites": [
              { "name": "X (Twitter)", "link": "https://x.com" },
              { "name": "Facebook", "link": "https://www.facebook.com" },
              { "name": "Instagram", "link": "https://www.instagram.com" },
              { "name": "Reddit", "link": "https://www.reddit.com" },
              { "name": "Pinterest", "link": "https://www.pinterest.com" },
              { "name": "Discord", "link": "https://discord.com" }
            ]
          },
          {
            "cat": "Fiction",
            "sites": [
              { "name": "Wattpad", "link": "https://www.wattpad.com" },
              { "name": "Royal Road", "link": "https://www.royalroad.com" },
              { "name": "Archive of Our Own", "link": "https://archiveofourown.org" },
              { "name": "FanFiction", "link": "https://www.fanfiction.net" }
            ]
          },
          {
            "cat": "Hobbies",
            "sites": [
              { "name": "Flickr", "link": "https://www.flickr.com" },
              { "name": "500px", "link": "https://500px.com" },
              { "name": "DPReview", "link": "https://www.dpreview.com" },
              { "name": "Strava", "link": "https://www.strava.com" },
              { "name": "MyFitnessPal", "link": "https://www.myfitnesspal.com" },
              { "name": "AllTrails", "link": "https://www.alltrails.com" },
              { "name": "Instructables", "link": "https://www.instructables.com" },
              { "name": "Behance", "link": "https://www.behance.net" },
              { "name": "Dribbble", "link": "https://dribbble.com" },
              { "name": "PetMD", "link": "https://www.petmd.com" },
              { "name": "Chewy", "link": "https://www.chewy.com" }
            ]
          }
        ]
      },
      {
        "cat": "Life",
        "subs": [
          {
            "cat": "Shopping",
            "sites": [
              { "name": "Amazon", "link": "https://www.amazon.com" },
              { "name": "eBay", "link": "https://www.ebay.com" },
              { "name": "AliExpress", "link": "https://www.aliexpress.com" },
              { "name": "Walmart", "link": "https://www.walmart.com" },
              { "name": "Etsy", "link": "https://www.etsy.com" }
            ]
          },
          {
            "cat": "Travel",
            "sites": [
              { "name": "Booking", "link": "https://www.booking.com" },
              { "name": "Airbnb", "link": "https://www.airbnb.com" },
              { "name": "Expedia", "link": "https://www.expedia.com" },
              { "name": "TripAdvisor", "link": "https://www.tripadvisor.com" },
              { "name": "Skyscanner", "link": "https://www.skyscanner.net" }
            ]
          },
          {
            "cat": "Food",
            "sites": [
              { "name": "Uber Eats", "link": "https://www.ubereats.com" },
              { "name": "DoorDash", "link": "https://www.doordash.com" },
              { "name": "Yelp", "link": "https://www.yelp.com" },
              { "name": "Allrecipes", "link": "https://www.allrecipes.com" }
            ]
          },
          {
            "cat": "Jobs",
            "sites": [
              { "name": "LinkedIn", "link": "https://www.linkedin.com" },
              { "name": "Indeed", "link": "https://www.indeed.com" },
              { "name": "Glassdoor", "link": "https://www.glassdoor.com" },
              { "name": "Monster", "link": "https://www.monster.com" },
              { "name": "ZipRecruiter", "link": "https://www.ziprecruiter.com" },
              { "name": "We Work Remotely", "link": "https://weworkremotely.com" },
              { "name": "Remote OK", "link": "https://remoteok.com" },
              { "name": "Upwork", "link": "https://www.upwork.com" }
            ]
          }
        ]
      },
      {
        "cat": "Learning",
        "subs": [
          {
            "cat": "Courses",
            "sites": [
              { "name": "Coursera", "link": "https://www.coursera.org" },
              { "name": "edX", "link": "https://www.edx.org" },
              { "name": "Udemy", "link": "https://www.udemy.com" },
              { "name": "Khan Academy", "link": "https://www.khanacademy.org" },
              { "name": "Udacity", "link": "https://www.udacity.com" },
              { "name": "Skillshare", "link": "https://www.skillshare.com" }
            ]
          },
          {
            "cat": "General",
            "sites": [
              { "name": "YouTube Learning", "link": "https://www.youtube.com/learning" },
              { "name": "MasterClass", "link": "https://www.masterclass.com" },
              { "name": "LinkedIn Learning", "link": "https://www.linkedin.com/learning" },
              { "name": "Great Courses Plus", "link": "https://www.thegreatcoursesplus.com" },
              { "name": "CreativeLive", "link": "https://www.creativelive.com" },
              { "name": "Pluralsight", "link": "https://www.pluralsight.com" }
            ]
          },
          {
            "cat": "Coding",
            "sites": [
              { "name": "freeCodeCamp", "link": "https://www.freecodecamp.org" },
              { "name": "Codecademy", "link": "https://www.codecademy.com" },
              { "name": "W3Schools", "link": "https://www.w3schools.com" },
              { "name": "LeetCode", "link": "https://leetcode.com" },
              { "name": "HackerRank", "link": "https://www.hackerrank.com" },
              { "name": "Stack Overflow", "link": "https://stackoverflow.com" }
            ]
          },
          {
            "cat": "Languages",
            "sites": [
              { "name": "Duolingo", "link": "https://www.duolingo.com" },
              { "name": "Babbel", "link": "https://www.babbel.com" },
              { "name": "Busuu", "link": "https://www.busuu.com" },
              { "name": "Memrise", "link": "https://www.memrise.com" },
              { "name": "italki", "link": "https://www.italki.com" }
            ]
          },
          {
            "cat": "Knowledge",
            "sites": [
              { "name": "Wikipedia", "link": "https://www.wikipedia.org" },
              { "name": "TED", "link": "https://www.ted.com" },
              { "name": "Quora", "link": "https://www.quora.com" },
              { "name": "Medium", "link": "https://medium.com" },
              { "name": "Britannica", "link": "https://www.britannica.com" }
            ]
          },
          {
            "cat": "Reading",
            "sites": [
              { "name": "Project Gutenberg", "link": "https://www.gutenberg.org" },
              { "name": "Goodreads", "link": "https://www.goodreads.com" },
              { "name": "Scribd", "link": "https://www.scribd.com" },
              { "name": "Z-Library", "link": "https://zlibrary.to" },
              { "name": "Internet Archive", "link": "https://archive.org" }
            ]
          }
        ]
      },
      {
        "cat": "AI",
        "subs": [
          {
            "cat": "Chat",
            "sites": [
              { "name": "DeepSeek", "link": "https://chat.deepseek.com" },
              { "name": "Kimi", "link": "https://kimi.moonshot.cn" },
              { "name": "GLM", "link": "https://chatglm.cn" },
              { "name": "ChatGPT", "link": "https://chat.openai.com" },
              { "name": "Claude", "link": "https://claude.ai" },
              { "name": "Gemini", "link": "https://gemini.google.com" },
              { "name": "Copilot", "link": "https://copilot.microsoft.com" },
              { "name": "Perplexity", "link": "https://www.perplexity.ai" },
              { "name": "Grok", "link": "https://grok.com" },
              { "name": "Poe", "link": "https://poe.com" },
              { "name": "Mistral", "link": "https://chat.mistral.ai" }
            ]
          },
          {
            "cat": "Image",
            "sites": [
              { "name": "Midjourney", "link": "https://www.midjourney.com" },
              { "name": "DALL·E", "link": "https://openai.com/dall-e-3" },
              { "name": "Stable Diffusion", "link": "https://stability.ai" },
              { "name": "Leonardo AI", "link": "https://leonardo.ai" },
              { "name": "Ideogram", "link": "https://ideogram.ai" }
            ]
          },
          {
            "cat": "Video",
            "sites": [
              { "name": "Runway", "link": "https://runwayml.com" },
              { "name": "Pika", "link": "https://pika.art" },
              { "name": "Luma AI", "link": "https://lumalabs.ai" },
              { "name": "HeyGen", "link": "https://www.heygen.com" }
            ]
          },
          {
            "cat": "Coding",
            "sites": [
              { "name": "GitHub Copilot", "link": "https://github.com/features/copilot" },
              { "name": "Cursor", "link": "https://cursor.com" },
              { "name": "Replit", "link": "https://replit.com" },
              { "name": "Codeium", "link": "https://codeium.com" }
            ]
          },
          {
            "cat": "Productivity",
            "sites": [
              { "name": "Notion AI", "link": "https://www.notion.so/product/ai" },
              { "name": "Jasper", "link": "https://www.jasper.ai" },
              { "name": "Grammarly", "link": "https://www.grammarly.com" },
              { "name": "Otter.ai", "link": "https://otter.ai" }
            ]
          }
        ]
      },
      {
        "cat": "Tools",
        "subs": [
          {
            "cat": "Email",
            "sites": [
              { "name": "Gmail", "link": "https://mail.google.com" },
              { "name": "Outlook", "link": "https://outlook.live.com" },
              { "name": "Yahoo Mail", "link": "https://mail.yahoo.com" },
              { "name": "Proton Mail", "link": "https://proton.me/mail" }
            ]
          },
          {
            "cat": "Cloud",
            "sites": [
              { "name": "Google Drive", "link": "https://drive.google.com" },
              { "name": "Dropbox", "link": "https://www.dropbox.com" },
              { "name": "OneDrive", "link": "https://onedrive.live.com" },
              { "name": "iCloud", "link": "https://www.icloud.com" },
              { "name": "MEGA", "link": "https://mega.nz" }
            ]
          },
          {
            "cat": "Translate",
            "sites": [
              { "name": "Google Translate", "link": "https://translate.google.com" },
              { "name": "DeepL", "link": "https://www.deepl.com" },
              { "name": "Bing Translator", "link": "https://www.bing.com/translator" },
              { "name": "Reverso", "link": "https://www.reverso.net" }
            ]
          },
          {
            "cat": "Lookup",
            "sites": [
              { "name": "Google Maps", "link": "https://maps.google.com" },
              { "name": "Wikipedia", "link": "https://www.wikipedia.org" },
              { "name": "IMDb", "link": "https://www.imdb.com" },
              { "name": "Weather.com", "link": "https://weather.com" },
              { "name": "XE Currency", "link": "https://www.xe.com" },
              { "name": "Wolfram Alpha", "link": "https://www.wolframalpha.com" },
              { "name": "Time.is", "link": "https://time.is" },
              { "name": "Archive.org", "link": "https://archive.org" }
            ]
          }
        ]
      }
    ]
  };

  /* ===== 工具函数 ===== */
  const content = document.getElementById('content');
  const catTabs = document.getElementById('catTabs');
  const catPanel = document.getElementById('catPanel');
  // 当前语言：参考 txt.html，按系统语言自动检测（无需手动切换按钮）
  const lang = okmoreGetLang();

  // 以下静态/动态文案统一通过 head 中的 OKMORE_I18N + T() 按系统语言渲染（参考 txt.html）

  /* ===== 站点导航渲染与交互 ===== */
  // 导航内容随语言自动切换：中文显示国内导航，英文显示国外导航
  const navRegion = lang === 'en' ? 'en' : 'cn';
  let navCatIndex = 0;                           // 当前一级分类索引
  const navExpanded = { cn: {}, en: {} };        // 各二级分类行的展开状态

  // 分类标签行：各一级分类
  function renderCatTabs(cats, keyword) {
    catTabs.innerHTML = '';
    if (keyword) return;   // 搜索状态不显示分类标签
    const list = document.createElement('div');
    list.className = 'cat-list';
    cats.forEach((c, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-tab' + (i === navCatIndex ? ' active' : '');
      btn.textContent = c.cat;
      btn.addEventListener('click', () => {
        navCatIndex = i;
        renderSiteNav();
        // 选中标签滚动到可视区域（窄屏标签行可横向滑动时使用）
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      });
      list.appendChild(btn);
    });
    catTabs.appendChild(list);
  }

  // 生成单个二级分类行（左侧二级分类名 + 右侧网站名 + 可选展开按钮）
  // key 用于记录展开状态；expandedMap 为展开状态表
  function buildRow(sub, expandedMap) {
    const expanded = !!expandedMap[sub.key];
    // 收起时：桌面每行 4 个、手机每行 3 个，保证正好一行
    const perRow = window.innerWidth <= 600 ? 3 : 4;
    const visibleCount = expanded ? sub.sites.length : perRow;
    const sites = sub.sites.slice(0, visibleCount);

    const row = document.createElement('div');
    row.className = 'site-row';

    const label = document.createElement('div');
    label.className = 'row-label';
    label.textContent = sub.cat;
    row.appendChild(label);

    const links = document.createElement('div');
    links.className = 'row-links';
    sites.forEach(s => {
      const a = document.createElement('a');
      a.className = 'site-link';
      a.href = s.link;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.title = s.name;
      a.textContent = s.name;
      links.appendChild(a);
    });
    row.appendChild(links);

    // 展开 / 收起按钮（仅当该二级分类网站超过一行时显示）
    if (sub.sites.length > perRow) {
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'row-toggle' + (expanded ? ' expanded' : '');
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.setAttribute('aria-label', sub.cat);
      toggle.innerHTML = '<span class="arrow">▾</span>';
      toggle.addEventListener('click', () => {
        expandedMap[sub.key] = !expandedMap[sub.key];
        renderSiteNav();
      });
      row.appendChild(toggle);
    }
    return row;
  }

  // 将一级分类数组拍平成二级分类列表（key = 一级/二级，保证唯一）
  function flattenSubs(cats) {
    const out = [];
    cats.forEach(c => {
      (c.subs || []).forEach(s => {
        out.push({ key: c.cat + '/' + s.cat, cat: s.cat, sites: s.sites });
      });
    });
    return out;
  }

  // 渲染二级分类行集合；无数据时显示空提示
  function renderRows(subs, expandedMap) {
    catPanel.innerHTML = '';
    if (!subs.length) {
      const empty = document.createElement('div');
      empty.className = 'nav-empty';
      empty.textContent = T('navEmpty');
      catPanel.appendChild(empty);
      return;
    }
    subs.forEach(sub => catPanel.appendChild(buildRow(sub, expandedMap)));
  }

  // 渲染站点导航：单分类视图（各二级分类各一行，可展开）+ 搜索过滤
  function renderSiteNav(kw = '') {
    const keyword = kw.trim().toLowerCase();
    const cats = SITE_NAV[navRegion] || [];
    renderCatTabs(cats, keyword);
    const expandedMap = navExpanded[navRegion];

    // 搜索状态：跨全部二级分类收集匹配网站（保留二级分类名）
    if (keyword) {
      const subs = [];
      flattenSubs(cats).forEach(sub => {
        const sites = sub.sites.filter(s =>
          s.name.toLowerCase().includes(keyword) ||
          s.link.toLowerCase().includes(keyword));
        if (sites.length) subs.push({ key: sub.key, cat: sub.cat, sites });
      });
      renderRows(subs, expandedMap);
      return;
    }

    // 单分类视图：仅展示所选一级分类下的二级分类
    const parent = cats[navCatIndex];
    const subs = parent ? (parent.subs || []).map(s => ({
      key: parent.cat + '/' + s.cat, cat: s.cat, sites: s.sites
    })) : [];
    renderRows(subs, expandedMap);
  }

  // 渲染分组与卡片
  function render() {
    content.innerHTML = '';
    let hasAny = false;

    NAV_DATA.forEach(group => {
      const items = group.webList;
      if (items.length === 0) return;

      hasAny = true;

      const groupEl = document.createElement('section');
      groupEl.className = 'group';

      const title = document.createElement('div');
      title.className = 'group-title';
      title.setAttribute('role', 'button');
      title.setAttribute('aria-expanded', 'true');
      // 根据当前语言选择分组名（中文 groupName / 英文 groupNameEn）
      const groupLabel = lang === 'en' ? (group.groupNameEn || group.groupName) : group.groupName;
      title.innerHTML = `<span>${escapeHtml(groupLabel)}</span>` +
        `<span class="badge">${items.length}</span>` +
        `<span class="arrow">▾</span>`;
      // 点击标题：展开/收缩该分组
      title.addEventListener('click', () => {
        const collapsed = groupEl.classList.toggle('collapsed');
        title.setAttribute('aria-expanded', String(!collapsed));
      });
      groupEl.appendChild(title);

      const grid = document.createElement('div');
      grid.className = 'grid';

      items.forEach(item => {
        const a = document.createElement('a');
        a.className = 'card';
        a.href = item.link;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        // 根据当前语言选择名称与功能描述（中文 name/features / 英文 nameEn/featuresEn）
        const nameLabel = lang === 'en' ? (item.nameEn || item.name) : item.name;
        const featLabel = lang === 'en' ? (item.featuresEn || item.features) : item.features;
        a.innerHTML =
          `<div class="name">${escapeHtml(nameLabel)}</div>` +
          `<div class="features">${formatFeatures(featLabel)}</div>`;
        grid.appendChild(a);
      });

      groupEl.appendChild(grid);
      content.appendChild(groupEl);
    });

    if (!hasAny) {
      content.innerHTML = `<div class="empty">${T('empty')}</div>`;
    }
  }

  // 防止 HTML 注入
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // 功能描述排版：在分隔符（/ 、 → ↔ + ，等）处插入零宽断行机会，
  // 让文本优先在分隔符处换行，避免把词/短语从中间拆断，换行更整齐好看。
  function formatFeatures(str) {
    var s = escapeHtml(str);
    // 分隔符后追加 <wbr>，作为可断行点（不显示任何字符）
    s = s.replace(/([\/、，,；;·|+→↔＆])\s*/g, '$1<wbr>');
    // 空格处同样允许断行
    s = s.replace(/\s+/g, '<wbr> ');
    return s;
  }

  /* ===== 事件绑定 ===== */
  okmoreApplyI18n();   // 按系统语言初始化标题等文案（参考 txt.html）
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
  renderSiteNav();
  render();

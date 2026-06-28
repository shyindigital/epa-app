import { useState } from "react";

// ─── 색상 & 아이콘 ───────────────────────────────────────────────────────────
const STRENGTH_COLORS = {
  executing:   { bg:"#FFF3E0", accent:"#FF6D00", text:"#E65100" },
  influencing: { bg:"#E8F5E9", accent:"#00C853", text:"#1B5E20" },
  relating:    { bg:"#E3F2FD", accent:"#2979FF", text:"#0D47A1" },
  thinking:    { bg:"#F3E5F5", accent:"#AA00FF", text:"#4A148C" },
};
const DRAIN_COLORS = {
  social:      { bg:"#FFF8E1", accent:"#F9A825", text:"#F57F17" },
  operational: { bg:"#FCE4EC", accent:"#E91E63", text:"#880E4F" },
  cognitive:   { bg:"#E0F7FA", accent:"#00ACC1", text:"#006064" },
};
const S_ICONS = { executing:"⚡", influencing:"🌟", relating:"🤝", thinking:"🧠" };
const D_ICONS = { social:"⏱️", operational:"🧰", cognitive:"📣" };

// 도메인별 한 단어 키워드 + 부연 설명 (언어별)
const S_KEYWORDS = {
  ko: {
    executing:   { word:"실행 운영형", desc:"아이디어를 실제 상품, 일정, 루틴으로 바꾸는 힘이 강합니다. 스마트스토어, 디지털 파일 판매, 자동화형 부업처럼 꾸준한 운영이 필요한 일과 잘 맞습니다." },
    influencing: { word:"콘텐츠 확산형", desc:"생각을 말과 콘텐츠로 풀어내고 사람의 관심을 모으는 데 강점이 있습니다. 숏폼, 블로그, 뉴스레터, 제휴 마케팅처럼 노출과 설득이 중요한 부업과 잘 맞습니다." },
    relating:    { word:"코칭 커뮤니티형", desc:"사람의 고민을 듣고 신뢰를 쌓으며 변화를 돕는 데 에너지를 얻습니다. 상담, 코칭, 클래스, 커뮤니티 운영형 부업과 잘 맞습니다." },
    thinking:    { word:"기획 분석형", desc:"정보를 구조화하고 문제를 분석해 전략으로 바꾸는 데 강합니다. 리서치, 노코드 자동화, 데이터 정리, AI 활용 서비스형 부업과 잘 맞습니다." },
  },
  en: {
    executing:   { word:"Operations Builder", desc:"Strong at turning ideas into products, routines, and repeatable systems. Fits store operations, digital product sales, and automation-based side hustles." },
    influencing: { word:"Content Growth Type", desc:"Strong at turning ideas into content and attracting attention. Fits short-form content, blogging, newsletters, and affiliate marketing." },
    relating:    { word:"Coaching Community Type", desc:"Energized by listening, building trust, and helping others change. Fits coaching, consulting, classes, and community-based side hustles." },
    thinking:    { word:"Strategy Analyst Type", desc:"Strong at structuring information and turning problems into strategy. Fits research, no-code automation, data organization, and AI-assisted services." },
  },
  ja: {
    executing:   { word:"運営実行型", desc:"アイデアを商品、予定、ルーティンに変える力があります。EC運営、デジタル商品販売、自動化型の副業に向いています。" },
    influencing: { word:"コンテンツ拡散型", desc:"考えを文章や動画にし、人の関心を集めることが得意です。ショート動画、ブログ、ニュースレター、アフィリエイトに向いています。" },
    relating:    { word:"コーチング型", desc:"悩みを聞き、信頼を築き、変化を支援することにエネルギーを得ます。コーチング、相談、講座、コミュニティ運営に向いています。" },
    thinking:    { word:"企画分析型", desc:"情報を整理し、問題を戦略に変えることが得意です。リサーチ、ノーコード自動化、データ整理、AI活用サービスに向いています。" },
  },
  zh: {
    executing:   { word:"运营执行型", desc:"擅长把想法变成产品、流程和稳定节奏。适合网店运营、数字产品销售、自动化型副业。" },
    influencing: { word:"内容增长型", desc:"擅长把想法表达成内容并吸引关注。适合短视频、博客、通讯、联盟营销等副业。" },
    relating:    { word:"教练社群型", desc:"通过倾听、建立信任、帮助他人改变来获得动力。适合咨询、教练、线上课程和社群运营。" },
    thinking:    { word:"策划分析型", desc:"擅长整理信息并把问题转化为策略。适合调研、无代码自动化、数据整理和AI辅助服务。" },
  },
  es: {
    executing:   { word:"Constructor Operativo", desc:"Convierte ideas en productos, rutinas y sistemas repetibles. Encaja con tiendas online, productos digitales y negocios automatizados." },
    influencing: { word:"Creador de Alcance", desc:"Convierte ideas en contenido y atrae atención. Encaja con videos cortos, blogs, newsletters y marketing de afiliados." },
    relating:    { word:"Coach Comunitario", desc:"Se energiza escuchando, generando confianza y ayudando a otros a cambiar. Encaja con coaching, consultoría, clases y comunidades." },
    thinking:    { word:"Analista Estratégico", desc:"Estructura información y convierte problemas en estrategia. Encaja con investigación, automatización no-code, datos y servicios con IA." },
  },
  ar: {
    executing:   { word:"منشئ العمليات", desc:"قوي في تحويل الأفكار إلى منتجات وروتين وأنظمة قابلة للتكرار. يناسب المتاجر الرقمية والمنتجات الرقمية والأعمال الجانبية المؤتمتة." },
    influencing: { word:"نمط نمو المحتوى", desc:"قوي في تحويل الأفكار إلى محتوى وجذب الانتباه. يناسب الفيديوهات القصيرة والمدونات والنشرات والتسويق بالعمولة." },
    relating:    { word:"نمط التدريب والمجتمع", desc:"يستمد طاقته من الاستماع وبناء الثقة ومساعدة الآخرين على التغيير. يناسب التدريب والاستشارات والدورات والمجتمعات." },
    thinking:    { word:"نمط التحليل الاستراتيجي", desc:"قوي في تنظيم المعلومات وتحويل المشكلات إلى استراتيجية. يناسب البحث والأتمتة بدون كود وتنظيم البيانات وخدمات الذكاء الاصطناعي." },
  },
};

const D_KEYWORDS = {
  ko: {
    social:      { word:"시간 제약", desc:"부업에 쓸 수 있는 시간과 체력이 제한적입니다. 짧은 루틴, 예약 발행, 자동화처럼 부담을 작게 쪼개는 방식이 필요합니다." },
    operational: { word:"기술 장벽", desc:"툴 세팅, 결제, 디자인, 자동화 같은 실행 기술에서 막힐 가능성이 있습니다. 쉬운 도구부터 익히고 템플릿을 활용하는 전략이 좋습니다." },
    cognitive:   { word:"판매 부담", desc:"노출, 설득, 가격 제안, 고객 응대에서 부담을 느낄 수 있습니다. 얼굴을 드러내지 않는 콘텐츠나 저강도 판매 구조부터 시작하는 편이 안전합니다." },
  },
  en: {
    social:      { word:"Time Constraint", desc:"Your side-hustle time and energy are limited. You need small routines, scheduled publishing, and automation." },
    operational: { word:"Tool Barrier", desc:"You may get stuck on tools, payments, design, editing, or automation. Start with simple tools and templates." },
    cognitive:   { word:"Sales Pressure", desc:"Visibility, pricing, persuasion, and customer responses may feel heavy. Start with low-pressure or faceless formats." },
  },
  ja: {
    social:      { word:"時間制約", desc:"副業に使える時間と体力が限られています。短いルーティン、予約投稿、自動化が必要です。" },
    operational: { word:"ツールの壁", desc:"ツール設定、決済、デザイン、編集、自動化で止まりやすい傾向があります。簡単なツールとテンプレートから始めましょう。" },
    cognitive:   { word:"販売プレッシャー", desc:"露出、価格提示、説得、顧客対応に負担を感じやすいです。顔出し不要や低負荷の販売導線から始めると安全です。" },
  },
  zh: {
    social:      { word:"时间限制", desc:"可投入副业的时间和精力有限。需要小步骤、定时发布和自动化来降低负担。" },
    operational: { word:"工具门槛", desc:"可能在工具设置、支付、设计、剪辑或自动化上卡住。建议从简单工具和模板开始。" },
    cognitive:   { word:"销售压力", desc:"曝光、定价、说服和客户反馈可能带来压力。可以先从低压力或不露脸的形式开始。" },
  },
  es: {
    social:      { word:"Límite de Tiempo", desc:"Tu tiempo y energía para un negocio paralelo son limitados. Necesitas rutinas pequeñas, programación y automatización." },
    operational: { word:"Barrera de Herramientas", desc:"Puedes atascarte con herramientas, pagos, diseño, edición o automatización. Empieza con herramientas simples y plantillas." },
    cognitive:   { word:"Presión de Venta", desc:"La visibilidad, el precio, la persuasión y la atención al cliente pueden pesar. Empieza con formatos de baja presión." },
  },
  ar: {
    social:      { word:"قيد الوقت", desc:"وقتك وطاقتك للعمل الجانبي محدودان. تحتاج إلى روتين صغير وجدولة وأتمتة لتقليل العبء." },
    operational: { word:"حاجز الأدوات", desc:"قد تتعثر في إعداد الأدوات أو الدفع أو التصميم أو التحرير أو الأتمتة. ابدأ بأدوات بسيطة وقوالب جاهزة." },
    cognitive:   { word:"ضغط البيع", desc:"قد يكون الظهور والتسعير والإقناع وردود العملاء أموراً مرهقة. ابدأ بصيغ منخفضة الضغط أو لا تتطلب الظهور." },
  },
};

// ─── 번역 ────────────────────────────────────────────────────────────────────
const T = {
  ko: {
    name:"한국어", flag:"🇰🇷", dir:"ltr",
    appTitle:"온라인 부업 적성 검사",
    appSubtitle:"나에게 맞는 온라인 부업 유형과\n시작할 때 조심해야 할 장벽을 함께 확인하세요",
    sectionStrength:"💼 부업 적성 검사",
    sectionDrain:"🚧 시작 장벽 검사",
    sectionDesc1:"콘텐츠, 운영, 코칭, 분석 중 어떤 부업 방식이 잘 맞는지 확인합니다 (16문항)",
    sectionDesc2:"시간, 기술, 판매 부담 중 어떤 장벽을 먼저 관리해야 하는지 확인합니다 (12문항)",
    start:"검사 시작하기", next:"다음", prev:"이전",
    toPartTwo:"시작 장벽 검사로 이동 →",
    submit:"결과 분석하기",
    analyzing:"AI가 부업 적성을 분석 중...",
    resultTitle:"나의 온라인 부업 적성",
    retake:"다시 검사하기",
    strengthSection:"💼 부업 적성 영역",
    drainSection:"🚧 시작 장벽 영역",
    aiSection:"🤖 AI 부업 코칭",
    yourType:"당신은",
    drainType:"먼저 관리해야 할 시작 장벽은",
    questionOf:(c,t)=>`${c} / ${t}`,
    agree5:"매우 그렇다", agree4:"그렇다", agree3:"보통", agree2:"아니다", agree1:"전혀 아니다",
    sDomains:{ executing:"실행·운영", influencing:"콘텐츠·브랜딩", relating:"코칭·커뮤니티", thinking:"기획·분석" },
    dDomains:{ social:"시간·체력 제약", operational:"기술·툴 장벽", cognitive:"판매·노출 부담" },
    partLabel:(p)=> p===1?"1부 · 부업 적성":"2부 · 시작 장벽",
    errorMsg:"분석 중 오류가 발생했습니다. 다시 시도해 주세요.",
    rateLimitMsg:"잠시 요청이 몰렸습니다. 1분 후 다시 시도해 주세요.",
    aiPrompt:(s,d)=>`당신은 초보자를 돕는 온라인 부업 코치입니다. 과장된 수익 약속 없이, 현실적이고 윤리적인 조언을 제공해야 합니다.

[온라인 부업 적성 결과 (1~5점)]
${s}

[온라인 부업 시작 장벽 결과 (1~5점 — 점수가 높을수록 먼저 관리가 필요함)]
${d}

위 결과를 바탕으로 다음을 분석해주세요:

## 💼 추천 온라인 부업 유형 TOP 3
가장 높은 적성 영역을 바탕으로 추천 부업 유형 3개를 제안해주세요. 예시는 블로그/뉴스레터, 숏폼 콘텐츠, 전자책/템플릿 판매, 온라인 클래스, 코칭/상담, 스마트스토어, 제휴 마케팅, 노코드 자동화, AI 활용 서비스 등에서 고르되 결과와 연결해주세요.

## 🚧 먼저 조심해야 할 시작 장벽
점수가 높은 장벽 영역을 분석하고, 초보자가 어디에서 멈추기 쉬운지 설명해주세요.

## 🗓️ 14일 시작 플랜
돈을 많이 쓰지 않고 검증할 수 있는 14일 실행 계획을 5단계로 제안해주세요.

## ⚠️ 피해야 할 부업 방식
이 사람에게 초기에는 맞지 않을 가능성이 높은 부업 방식과 이유를 설명해주세요.

## 📋 해석상 유의사항
이 검사는 자기보고식 참고 지표이며 수익을 보장하지 않습니다. 실제 적성은 작은 실험, 시장 반응, 꾸준한 실행을 통해 검증해야 한다는 점을 간결하게 안내해주세요.

친근하고 격려하는 톤으로 한국어로 답변해주세요.`,
  },
  en: {
    name:"English", flag:"🇺🇸", dir:"ltr",
    appTitle:"Online Side Hustle Fit Assessment",
    appSubtitle:"Find your best-fit online side hustle\nand the barriers to manage first",
    sectionStrength:"💼 Side Hustle Fit",
    sectionDrain:"🚧 Startup Barrier Check",
    sectionDesc1:"See whether content, operations, coaching, or analysis fits you best (16 questions)",
    sectionDesc2:"See whether time, tools, or sales pressure needs attention first (12 questions)",
    start:"Start Assessment", next:"Next", prev:"Back",
    toPartTwo:"Continue to Barriers →",
    submit:"Analyze Results",
    analyzing:"AI is analyzing your side-hustle fit...",
    resultTitle:"My Online Side Hustle Fit",
    retake:"Retake Assessment",
    strengthSection:"💼 Side Hustle Fit Areas",
    drainSection:"🚧 Startup Barrier Areas",
    aiSection:"🤖 AI Side Hustle Coaching",
    yourType:"You are",
    drainType:"The first barrier to manage is",
    questionOf:(c,t)=>`${c} of ${t}`,
    agree5:"Strongly Agree", agree4:"Agree", agree3:"Neutral", agree2:"Disagree", agree1:"Strongly Disagree",
    sDomains:{ executing:"Operations", influencing:"Content & Branding", relating:"Coaching & Community", thinking:"Strategy & Analysis" },
    dDomains:{ social:"Time & Energy Limits", operational:"Tool & Tech Barrier", cognitive:"Sales & Visibility Pressure" },
    partLabel:(p)=>p===1?"Part 1 · Side Hustle Fit":"Part 2 · Startup Barriers",
    errorMsg:"An error occurred. Please try again.",
    rateLimitMsg:"Too many requests right now. Please try again in a minute.",
    aiPrompt:(s,d)=>`You are an online side-hustle coach for beginners. Avoid exaggerated income promises and provide realistic, ethical advice.

[Online Side Hustle Fit Results (1–5)]
${s}

[Startup Barrier Results (1–5, higher = needs more management)]
${d}

Based on these results, please analyze:

## 💼 Top 3 Recommended Online Side Hustles
Recommend 3 side-hustle types based on the highest fit areas. Choose from options like blogging/newsletters, short-form content, digital products/templates, online classes, coaching/consulting, e-commerce, affiliate marketing, no-code automation, or AI-assisted services.

## 🚧 First Startup Barriers to Watch
Analyze the highest barrier areas and explain where beginners with this profile may get stuck.

## 🗓️ 14-Day Starter Plan
Suggest a low-cost 14-day validation plan in 5 steps.

## ⚠️ Side Hustles to Avoid at First
Explain which side-hustle types may not fit early on and why.

## 📋 Interpretive Note
In one concise paragraph, note that this assessment is a self-report reference and does not guarantee income. Recommend validating fit through small experiments, market response, and consistent action.

Respond in a warm, encouraging tone in English using markdown.`,
  },
  ja: {
    name:"日本語", flag:"🇯🇵", dir:"ltr",
    appTitle:"オンライン副業適性診断",
    appSubtitle:"自分に合うオンライン副業タイプと\n最初に管理すべき壁を確認しましょう",
    sectionStrength:"💼 副業適性チェック",
    sectionDrain:"🚧 開始時の壁チェック",
    sectionDesc1:"コンテンツ、運営、コーチング、分析のどれが合うか確認します（16問）",
    sectionDesc2:"時間、ツール、販売プレッシャーのどれを先に管理すべきか確認します（12問）",
    start:"テストを始める", next:"次へ", prev:"戻る",
    toPartTwo:"開始時の壁チェックへ →",
    submit:"結果を分析する",
    analyzing:"AIが副業適性を分析中...",
    resultTitle:"私のオンライン副業適性",
    retake:"もう一度受ける",
    strengthSection:"💼 副業適性領域",
    drainSection:"🚧 開始時の壁領域",
    aiSection:"🤖 AI副業コーチング",
    yourType:"あなたは",
    drainType:"最初に管理すべき壁は",
    questionOf:(c,t)=>`${c} / ${t}`,
    agree5:"強くそう思う", agree4:"そう思う", agree3:"どちらでもない", agree2:"そう思わない", agree1:"全くそう思わない",
    sDomains:{ executing:"実行・運営", influencing:"コンテンツ・ブランド", relating:"コーチング・コミュニティ", thinking:"企画・分析" },
    dDomains:{ social:"時間・体力制約", operational:"ツール・技術の壁", cognitive:"販売・露出プレッシャー" },
    partLabel:(p)=>p===1?"第1部 · 副業適性":"第2部 · 開始時の壁",
    errorMsg:"エラーが発生しました。もう一度お試しください。",
    rateLimitMsg:"リクエストが集中しています。1分後にもう一度お試しください。",
    aiPrompt:(s,d)=>`あなたは初心者向けのオンライン副業コーチです。誇張された収益保証は避け、現実的で倫理的な助言をしてください。

[オンライン副業適性結果（1〜5点）]
${s}

[開始時の壁の結果（1〜5点、高いほど先に管理が必要）]
${d}

以下を分析してください：

## 💼 おすすめオンライン副業TOP3
最も高い適性領域に基づいて、副業タイプを3つ提案してください。ブログ/ニュースレター、ショート動画、デジタル商品/テンプレート、オンライン講座、コーチング/相談、EC、アフィリエイト、ノーコード自動化、AI活用サービスなどから結果に合うものを選んでください。

## 🚧 先に注意すべき開始時の壁
点数が高い壁を分析し、初心者がどこで止まりやすいか説明してください。

## 🗓️ 14日間のスタートプラン
お金をかけすぎず検証できる14日間の実行計画を5ステップで提案してください。

## ⚠️ 最初は避けたい副業
初期段階では合わない可能性がある副業タイプと理由を説明してください。

## 📋 解釈上の留意点
この診断は自己申告に基づく参考指標であり、収益を保証するものではありません。小さな実験、市場の反応、継続的な実行を通じて適性を検証すべきだと簡潔に伝えてください。

親しみやすく励ます口調で日本語で回答してください。`,
  },
  zh: {
    name:"中文", flag:"🇨🇳", dir:"ltr",
    appTitle:"在线副业适性测评",
    appSubtitle:"找到适合你的在线副业类型\n以及最需要先管理的启动障碍",
    sectionStrength:"💼 副业适性测评",
    sectionDrain:"🚧 启动障碍测评",
    sectionDesc1:"确认内容、运营、教练或分析中哪种副业方式更适合你（16题）",
    sectionDesc2:"确认时间、工具或销售压力中哪个障碍需要优先管理（12题）",
    start:"开始测评", next:"下一题", prev:"上一题",
    toPartTwo:"进入启动障碍测评 →",
    submit:"分析结果",
    analyzing:"AI正在分析你的副业适性...",
    resultTitle:"我的在线副业适性",
    retake:"重新测评",
    strengthSection:"💼 副业适性领域",
    drainSection:"🚧 启动障碍领域",
    aiSection:"🤖 AI副业辅导",
    yourType:"你是",
    drainType:"最需要先管理的障碍是",
    questionOf:(c,t)=>`${c} / ${t}`,
    agree5:"非常同意", agree4:"同意", agree3:"一般", agree2:"不同意", agree1:"非常不同意",
    sDomains:{ executing:"执行·运营", influencing:"内容·品牌", relating:"教练·社群", thinking:"策划·分析" },
    dDomains:{ social:"时间·精力限制", operational:"工具·技术门槛", cognitive:"销售·曝光压力" },
    partLabel:(p)=>p===1?"第1部分 · 副业适性":"第2部分 · 启动障碍",
    errorMsg:"分析过程中出现错误，请重试。",
    rateLimitMsg:"请求过多，请1分钟后重试。",
    aiPrompt:(s,d)=>`你是一位面向新手的在线副业教练。请避免夸大的收入承诺，提供现实且合乎伦理的建议。

[在线副业适性结果（1-5分）]
${s}

[启动障碍结果（1-5分，分数越高越需要优先管理）]
${d}

请分析以下内容：

## 💼 推荐在线副业TOP3
根据得分最高的适性领域，推荐3种副业类型。可从博客/通讯、短视频、电子书/模板、线上课程、教练/咨询、网店、联盟营销、无代码自动化、AI辅助服务等选项中选择，并与结果连接。

## 🚧 需要先注意的启动障碍
分析得分较高的障碍领域，说明新手容易在哪些地方停下来。

## 🗓️ 14天启动计划
提出一个低成本验证的14天执行计划，分为5个步骤。

## ⚠️ 初期应避免的副业
说明哪些副业类型在初期可能不太适合，以及原因。

## 📋 解读说明
请用简洁的一段话说明，该测评是基于自我报告的参考指标，并不保证收入。建议通过小实验、市场反馈和持续执行来验证真实适性。

请用友好、鼓励的语气用中文回答，使用Markdown格式。`,
  },
  es: {
    name:"Español", flag:"🇪🇸", dir:"ltr",
    appTitle:"Evaluación de Aptitud para Negocios Online",
    appSubtitle:"Encuentra el negocio online que mejor encaja contigo\ny las barreras que debes gestionar primero",
    sectionStrength:"💼 Aptitud para Negocio Online",
    sectionDrain:"🚧 Barreras de Inicio",
    sectionDesc1:"Identifica si encajas mejor con contenido, operaciones, coaching o análisis (16 preguntas)",
    sectionDesc2:"Identifica si debes gestionar primero tiempo, herramientas o presión de venta (12 preguntas)",
    start:"Iniciar Evaluación", next:"Siguiente", prev:"Anterior",
    toPartTwo:"Continuar a Barreras →",
    submit:"Analizar Resultados",
    analyzing:"La IA está analizando tu aptitud...",
    resultTitle:"Mi Aptitud para Negocios Online",
    retake:"Repetir Evaluación",
    strengthSection:"💼 Áreas de Aptitud",
    drainSection:"🚧 Áreas de Barrera",
    aiSection:"🤖 Coaching de Negocio Online con IA",
    yourType:"Eres",
    drainType:"La primera barrera a gestionar es",
    questionOf:(c,t)=>`${c} de ${t}`,
    agree5:"Muy de acuerdo", agree4:"De acuerdo", agree3:"Neutral", agree2:"En desacuerdo", agree1:"Muy en desacuerdo",
    sDomains:{ executing:"Operaciones", influencing:"Contenido y Marca", relating:"Coaching y Comunidad", thinking:"Estrategia y Análisis" },
    dDomains:{ social:"Límites de Tiempo y Energía", operational:"Barrera de Herramientas", cognitive:"Presión de Venta y Visibilidad" },
    partLabel:(p)=>p===1?"Parte 1 · Aptitud":"Parte 2 · Barreras",
    errorMsg:"Ocurrió un error. Por favor intenta de nuevo.",
    rateLimitMsg:"Demasiadas solicitudes en este momento. Intenta de nuevo en un minuto.",
    aiPrompt:(s,d)=>`Eres un coach de negocios online para principiantes. Evita promesas exageradas de ingresos y ofrece consejos realistas y éticos.

[Resultados de Aptitud para Negocio Online (1–5)]
${s}

[Resultados de Barreras de Inicio (1–5, mayor = requiere más gestión)]
${d}

Analiza lo siguiente:

## 💼 Top 3 Negocios Online Recomendados
Recomienda 3 tipos de negocio online según las áreas de mayor aptitud. Puedes elegir entre blog/newsletter, videos cortos, productos digitales/plantillas, clases online, coaching/consultoría, tienda online, marketing de afiliados, automatización no-code o servicios con IA.

## 🚧 Barreras de Inicio a Vigilar
Analiza las barreras con mayor puntuación y explica dónde podría atascarse un principiante con este perfil.

## 🗓️ Plan de Inicio de 14 Días
Sugiere un plan de validación de bajo costo en 5 pasos.

## ⚠️ Negocios a Evitar al Principio
Explica qué tipos de negocio podrían no encajar al inicio y por qué.

## 📋 Nota Interpretativa
En un párrafo conciso, indica que esta evaluación es una referencia basada en autoinforme y no garantiza ingresos. Recomienda validar la aptitud con pequeños experimentos, respuesta del mercado y acción constante.

Responde en español con tono cálido y alentador en formato markdown.`,
  },
  ar: {
    name:"العربية", flag:"🇸🇦", dir:"rtl",
    appTitle:"تقييم ملاءمة العمل الجانبي عبر الإنترنت",
    appSubtitle:"اكتشف نوع العمل الجانبي الأنسب لك\nوالعوائق التي يجب إدارتها أولاً",
    sectionStrength:"💼 ملاءمة العمل الجانبي",
    sectionDrain:"🚧 فحص عوائق البداية",
    sectionDesc1:"اكتشف هل يناسبك المحتوى أو التشغيل أو التدريب أو التحليل أكثر (16 سؤالاً)",
    sectionDesc2:"اكتشف هل تحتاج أولاً إلى إدارة الوقت أو الأدوات أو ضغط البيع (12 سؤالاً)",
    start:"بدء التقييم", next:"التالي", prev:"السابق",
    toPartTwo:"الانتقال إلى عوائق البداية ←",
    submit:"تحليل النتائج",
    analyzing:"الذكاء الاصطناعي يحلل ملاءمتك للعمل الجانبي...",
    resultTitle:"ملاءمتي للعمل الجانبي عبر الإنترنت",
    retake:"إعادة التقييم",
    strengthSection:"💼 مجالات الملاءمة",
    drainSection:"🚧 مجالات العوائق",
    aiSection:"🤖 تدريب العمل الجانبي بالذكاء الاصطناعي",
    yourType:"أنت",
    drainType:"أول عائق يجب إدارته هو",
    questionOf:(c,t)=>`${c} من ${t}`,
    agree5:"أوافق بشدة", agree4:"أوافق", agree3:"محايد", agree2:"لا أوافق", agree1:"لا أوافق بشدة",
    sDomains:{ executing:"التشغيل والتنفيذ", influencing:"المحتوى والعلامة", relating:"التدريب والمجتمع", thinking:"الاستراتيجية والتحليل" },
    dDomains:{ social:"قيود الوقت والطاقة", operational:"حاجز الأدوات والتقنية", cognitive:"ضغط البيع والظهور" },
    partLabel:(p)=>p===1?"الجزء 1 · الملاءمة":"الجزء 2 · عوائق البداية",
    errorMsg:"حدث خطأ أثناء التحليل. يرجى المحاولة مرة أخرى.",
    rateLimitMsg:"عدد كبير جداً من الطلبات حالياً. يرجى المحاولة مرة أخرى بعد دقيقة.",
    aiPrompt:(s,d)=>`أنت مدرب أعمال جانبية عبر الإنترنت للمبتدئين. تجنب الوعود المبالغ فيها بالدخل، وقدم نصائح واقعية وأخلاقية.

[نتائج ملاءمة العمل الجانبي عبر الإنترنت (1-5)]
${s}

[نتائج عوائق البداية (1-5، كلما زاد الرقم احتاج إلى إدارة أكبر)]
${d}

يرجى تحليل ما يلي:

## 💼 أفضل 3 أعمال جانبية مقترحة عبر الإنترنت
اقترح 3 أنواع أعمال جانبية بناءً على أعلى مجالات الملاءمة. اختر من مثل المدونات/النشرات، الفيديوهات القصيرة، المنتجات الرقمية/القوالب، الدورات، التدريب/الاستشارات، التجارة الإلكترونية، التسويق بالعمولة، الأتمتة بدون كود، أو خدمات الذكاء الاصطناعي.

## 🚧 عوائق البداية التي يجب الانتباه لها
حلل العوائق الأعلى واشرح أين قد يتوقف المبتدئ صاحب هذا الملف.

## 🗓️ خطة بداية لمدة 14 يوماً
اقترح خطة تحقق منخفضة التكلفة من 5 خطوات.

## ⚠️ أعمال يفضل تجنبها في البداية
اشرح أنواع الأعمال التي قد لا تناسب هذا الشخص في البداية ولماذا.

## 📋 ملاحظة تفسيرية
في فقرة موجزة، وضّح أن هذا التقييم مرجع قائم على التقرير الذاتي ولا يضمن الدخل. أوصِ بالتحقق من الملاءمة من خلال تجارب صغيرة واستجابة السوق والاستمرار في التنفيذ.

أجب باللغة العربية بأسلوب دافئ ومشجع بتنسيق Markdown.`,
  },
};

// ─── 강점 문항 ───────────────────────────────────────────────────────────────
const STRENGTH_Q = {
  ko:[
    {id:"s1",domain:"executing",text:"정해진 시간에 꾸준히 업로드하거나 상품을 관리하는 루틴을 만들 자신이 있다."},
    {id:"s2",domain:"executing",text:"판매 페이지, 주문, 고객 문의, 정산처럼 운영 흐름을 정리하는 일이 크게 부담스럽지 않다."},
    {id:"s3",domain:"executing",text:"완벽하지 않아도 먼저 출시하고 반응을 보며 개선하는 방식이 나와 맞다."},
    {id:"s4",domain:"executing",text:"반복되는 업무를 체크리스트나 템플릿으로 만들어 효율화하는 것을 좋아한다."},
    {id:"s5",domain:"influencing",text:"내 경험이나 생각을 글, 영상, 이미지 콘텐츠로 표현하는 일이 비교적 즐겁다."},
    {id:"s6",domain:"influencing",text:"사람들이 관심 가질 제목, 썸네일, Hook을 고민하는 과정에 흥미가 있다."},
    {id:"s7",domain:"influencing",text:"좋은 제품이나 정보를 발견하면 다른 사람에게 추천하고 싶어진다."},
    {id:"s8",domain:"influencing",text:"조회수나 반응 데이터를 보며 콘텐츠 방향을 바꾸는 실험을 해볼 수 있다."},
    {id:"s9",domain:"relating",text:"누군가의 고민을 듣고 상황에 맞는 조언이나 피드백을 주는 일이 잘 맞는다."},
    {id:"s10",domain:"relating",text:"온라인 커뮤니티나 소모임에서 사람들의 참여를 이끌어내는 데 관심이 있다."},
    {id:"s11",domain:"relating",text:"내가 배운 것을 초보자 눈높이에 맞춰 설명하는 편이다."},
    {id:"s12",domain:"relating",text:"사람이 실제로 변화하거나 성장하는 과정을 볼 때 큰 보람을 느낀다."},
    {id:"s13",domain:"thinking",text:"시장, 키워드, 경쟁 상품을 조사해 기회를 찾는 과정이 흥미롭다."},
    {id:"s14",domain:"thinking",text:"여러 정보를 모아 전자책, 강의안, 체크리스트처럼 구조화하는 일을 좋아한다."},
    {id:"s15",domain:"thinking",text:"AI 도구, 노코드, 자동화 도구를 배워 업무를 줄이는 데 관심이 많다."},
    {id:"s16",domain:"thinking",text:"감으로 움직이기보다 작은 실험과 데이터를 보고 다음 행동을 정하는 편이다."},
  ],
  en:[
    {id:"s1",domain:"executing",text:"Once I set a goal, I always see it through to completion."},
    {id:"s2",domain:"executing",text:"I enjoy organizing complex tasks into structured plans."},
    {id:"s3",domain:"executing",text:"I consistently meet deadlines and commitments."},
    {id:"s4",domain:"executing",text:"I pay close attention to details and accuracy."},
    {id:"s5",domain:"influencing",text:"I enjoy persuading others to consider new ideas."},
    {id:"s6",domain:"influencing",text:"I naturally take a leading role in group situations."},
    {id:"s7",domain:"influencing",text:"I like helping others make better decisions."},
    {id:"s8",domain:"influencing",text:"I can motivate people toward ambitious goals."},
    {id:"s9",domain:"relating",text:"I connect easily with people I've just met."},
    {id:"s10",domain:"relating",text:"I am good at sensing how others are feeling."},
    {id:"s11",domain:"relating",text:"I often find myself mediating conflicts within teams."},
    {id:"s12",domain:"relating",text:"Helping others grow gives me a deep sense of fulfillment."},
    {id:"s13",domain:"thinking",text:"Before making decisions, I explore many possibilities carefully."},
    {id:"s14",domain:"thinking",text:"I find analyzing complex problems intellectually engaging."},
    {id:"s15",domain:"thinking",text:"I enjoy planning for the future with a long-term perspective."},
    {id:"s16",domain:"thinking",text:"I quickly grasp new concepts and ideas."},
  ],
  ja:[
    {id:"s1",domain:"executing",text:"目標を立てると、最後までやり遂げる方だ。"},
    {id:"s2",domain:"executing",text:"複雑なことも体系的に整理するのが好きだ。"},
    {id:"s3",domain:"executing",text:"締め切りを厳守する方だ。"},
    {id:"s4",domain:"executing",text:"細かい部分まで丁寧に確認する。"},
    {id:"s5",domain:"influencing",text:"新しいアイデアを人に納得させるのが楽しい。"},
    {id:"s6",domain:"influencing",text:"グループの中で自然とリードする役割を担う。"},
    {id:"s7",domain:"influencing",text:"他の人がより良い決断をできるよう助けるのが好きだ。"},
    {id:"s8",domain:"influencing",text:"挑戦的な目標に向けて人々を動機づけることができる。"},
    {id:"s9",domain:"relating",text:"初対面の人ともすぐに打ち解けられる。"},
    {id:"s10",domain:"relating",text:"他の人の感情を察するのが得意だ。"},
    {id:"s11",domain:"relating",text:"チーム内の対立を仲裁する役割をよく担う。"},
    {id:"s12",domain:"relating",text:"周りの人の成長を助けるときにやりがいを感じる。"},
    {id:"s13",domain:"thinking",text:"決断前にさまざまな可能性をじっくり考える。"},
    {id:"s14",domain:"thinking",text:"複雑な問題を分析するのが面白いと思う。"},
    {id:"s15",domain:"thinking",text:"長期的な視点で未来を計画するのが好きだ。"},
    {id:"s16",domain:"thinking",text:"新しい概念やアイデアをすぐに習得できる。"},
  ],
  zh:[
    {id:"s1",domain:"executing",text:"一旦设定目标，我会坚持完成。"},
    {id:"s2",domain:"executing",text:"我喜欢将复杂的事情系统地整理好。"},
    {id:"s3",domain:"executing",text:"我严格遵守截止日期。"},
    {id:"s4",domain:"executing",text:"我会仔细检查每一个细节。"},
    {id:"s5",domain:"influencing",text:"我喜欢说服别人接受新想法。"},
    {id:"s6",domain:"influencing",text:"在团队中我自然而然地承担领导角色。"},
    {id:"s7",domain:"influencing",text:"我喜欢帮助他人做出更好的决定。"},
    {id:"s8",domain:"influencing",text:"我能够激励人们朝着挑战性目标努力。"},
    {id:"s9",domain:"relating",text:"我很容易和初次见面的人建立联系。"},
    {id:"s10",domain:"relating",text:"我擅长感知他人的情绪。"},
    {id:"s11",domain:"relating",text:"我经常在团队中承担调解冲突的角色。"},
    {id:"s12",domain:"relating",text:"帮助他人成长让我感到非常有意义。"},
    {id:"s13",domain:"thinking",text:"在做决定之前，我会仔细考虑多种可能性。"},
    {id:"s14",domain:"thinking",text:"我觉得分析复杂问题很有趣。"},
    {id:"s15",domain:"thinking",text:"我喜欢从长远角度规划未来。"},
    {id:"s16",domain:"thinking",text:"我能快速掌握新概念和新想法。"},
  ],
  es:[
    {id:"s1",domain:"executing",text:"Una vez que establezco un objetivo, siempre lo llevo a cabo."},
    {id:"s2",domain:"executing",text:"Disfruto organizando tareas complejas en planes estructurados."},
    {id:"s3",domain:"executing",text:"Cumplo consistentemente los plazos y compromisos."},
    {id:"s4",domain:"executing",text:"Presto mucha atención a los detalles y la precisión."},
    {id:"s5",domain:"influencing",text:"Disfruto persuadiendo a otros para que consideren nuevas ideas."},
    {id:"s6",domain:"influencing",text:"Naturalmente asumo un papel de liderazgo en situaciones grupales."},
    {id:"s7",domain:"influencing",text:"Me gusta ayudar a otros a tomar mejores decisiones."},
    {id:"s8",domain:"influencing",text:"Puedo motivar a las personas hacia metas ambiciosas."},
    {id:"s9",domain:"relating",text:"Me conecto fácilmente con personas que acabo de conocer."},
    {id:"s10",domain:"relating",text:"Soy bueno/a detectando cómo se sienten los demás."},
    {id:"s11",domain:"relating",text:"Con frecuencia medío conflictos dentro de equipos."},
    {id:"s12",domain:"relating",text:"Ayudar a otros a crecer me da una profunda satisfacción."},
    {id:"s13",domain:"thinking",text:"Antes de tomar decisiones, exploro muchas posibilidades cuidadosamente."},
    {id:"s14",domain:"thinking",text:"Analizar problemas complejos me resulta intelectualmente estimulante."},
    {id:"s15",domain:"thinking",text:"Disfruto planeando el futuro con una perspectiva a largo plazo."},
    {id:"s16",domain:"thinking",text:"Comprendo rápidamente nuevos conceptos e ideas."},
  ],
  ar:[
    {id:"s1",domain:"executing",text:"بمجرد أن أضع هدفاً، أسعى لإتمامه حتى النهاية."},
    {id:"s2",domain:"executing",text:"أستمتع بتنظيم المهام المعقدة في خطط منظمة."},
    {id:"s3",domain:"executing",text:"أسعى دائماً إلى الالتزام بالمواعيد النهائية."},
    {id:"s4",domain:"executing",text:"أولي اهتماماً كبيراً للتفاصيل والدقة."},
    {id:"s5",domain:"influencing",text:"أستمتع بإقناع الآخرين بالنظر في أفكار جديدة."},
    {id:"s6",domain:"influencing",text:"أتولى بشكل طبيعي دور القيادة في المواقف الجماعية."},
    {id:"s7",domain:"influencing",text:"أحب مساعدة الآخرين على اتخاذ قرارات أفضل."},
    {id:"s8",domain:"influencing",text:"أستطيع تحفيز الناس نحو أهداف طموحة."},
    {id:"s9",domain:"relating",text:"أتواصل بسهولة مع الأشخاص الذين قابلتهم للتو."},
    {id:"s10",domain:"relating",text:"أتقن استشعار مشاعر الآخرين."},
    {id:"s11",domain:"relating",text:"كثيراً ما أجد نفسي وسيطاً لحل النزاعات داخل الفرق."},
    {id:"s12",domain:"relating",text:"مساعدة الآخرين على النمو تمنحني إحساساً عميقاً بالرضا."},
    {id:"s13",domain:"thinking",text:"قبل اتخاذ القرارات، أستكشف احتمالات كثيرة بعناية."},
    {id:"s14",domain:"thinking",text:"أجد في تحليل المشكلات المعقدة تحفيزاً فكرياً."},
    {id:"s15",domain:"thinking",text:"أستمتع بالتخطيط للمستقبل من منظور بعيد المدى."},
    {id:"s16",domain:"thinking",text:"أستوعب المفاهيم والأفكار الجديدة بسرعة."},
  ],
};

STRENGTH_Q.en = [
  {id:"s1",domain:"executing",text:"I can build a routine for consistently publishing content or managing products."},
  {id:"s2",domain:"executing",text:"Handling sales pages, orders, customer questions, and payments does not feel too overwhelming."},
  {id:"s3",domain:"executing",text:"I can launch before things are perfect and improve based on feedback."},
  {id:"s4",domain:"executing",text:"I like turning repeated tasks into checklists or templates."},
  {id:"s5",domain:"influencing",text:"I enjoy expressing my experience or ideas through writing, video, or images."},
  {id:"s6",domain:"influencing",text:"I am interested in creating titles, thumbnails, or hooks that attract attention."},
  {id:"s7",domain:"influencing",text:"When I find a useful product or idea, I naturally want to recommend it."},
  {id:"s8",domain:"influencing",text:"I can experiment with content direction based on views, clicks, or reactions."},
  {id:"s9",domain:"relating",text:"I enjoy listening to someone's problem and giving advice or feedback that fits their situation."},
  {id:"s10",domain:"relating",text:"I am interested in encouraging participation in an online community or small group."},
  {id:"s11",domain:"relating",text:"I often explain what I learned in a beginner-friendly way."},
  {id:"s12",domain:"relating",text:"I feel rewarded when I see people actually change or grow."},
  {id:"s13",domain:"thinking",text:"I enjoy researching markets, keywords, and competing products to find opportunities."},
  {id:"s14",domain:"thinking",text:"I like turning information into ebooks, lesson outlines, checklists, or frameworks."},
  {id:"s15",domain:"thinking",text:"I am interested in learning AI, no-code, or automation tools to reduce work."},
  {id:"s16",domain:"thinking",text:"I prefer making next moves from small experiments and data rather than only instinct."},
];

STRENGTH_Q.ja = [
  {id:"s1",domain:"executing",text:"決まった時間に継続して投稿したり商品を管理したりするルーティンを作る自信がある。"},
  {id:"s2",domain:"executing",text:"販売ページ、注文、顧客対応、決済などの運営フローを整理することに大きな抵抗はない。"},
  {id:"s3",domain:"executing",text:"完璧でなくても先に公開し、反応を見ながら改善するやり方が合っている。"},
  {id:"s4",domain:"executing",text:"繰り返し作業をチェックリストやテンプレートにして効率化するのが好きだ。"},
  {id:"s5",domain:"influencing",text:"自分の経験や考えを文章、動画、画像で表現することが比較的楽しい。"},
  {id:"s6",domain:"influencing",text:"人が関心を持つタイトル、サムネイル、導入文を考えることに興味がある。"},
  {id:"s7",domain:"influencing",text:"良い商品や情報を見つけると、他の人に勧めたくなる。"},
  {id:"s8",domain:"influencing",text:"閲覧数や反応データを見ながらコンテンツの方向を変える実験ができる。"},
  {id:"s9",domain:"relating",text:"誰かの悩みを聞き、状況に合った助言やフィードバックをすることが合っている。"},
  {id:"s10",domain:"relating",text:"オンラインコミュニティや小さなグループで参加を促すことに関心がある。"},
  {id:"s11",domain:"relating",text:"自分が学んだことを初心者目線で説明することが多い。"},
  {id:"s12",domain:"relating",text:"人が実際に変化したり成長したりする過程を見ると大きなやりがいを感じる。"},
  {id:"s13",domain:"thinking",text:"市場、キーワード、競合商品を調べて機会を探す過程が面白い。"},
  {id:"s14",domain:"thinking",text:"情報を集めて電子書籍、講座案、チェックリストのように構造化するのが好きだ。"},
  {id:"s15",domain:"thinking",text:"AIツール、ノーコード、自動化ツールを学んで作業を減らすことに関心がある。"},
  {id:"s16",domain:"thinking",text:"感覚だけで動くより、小さな実験とデータを見て次の行動を決める方だ。"},
];

STRENGTH_Q.zh = [
  {id:"s1",domain:"executing",text:"我有信心建立固定节奏，持续发布内容或管理产品。"},
  {id:"s2",domain:"executing",text:"整理销售页面、订单、客户咨询和收款流程对我来说不算太大负担。"},
  {id:"s3",domain:"executing",text:"即使不完美，我也可以先发布，再根据反馈改进。"},
  {id:"s4",domain:"executing",text:"我喜欢把重复工作做成清单或模板来提高效率。"},
  {id:"s5",domain:"influencing",text:"我比较喜欢用文字、视频或图片表达自己的经验和想法。"},
  {id:"s6",domain:"influencing",text:"我对设计吸引人的标题、封面或开头很感兴趣。"},
  {id:"s7",domain:"influencing",text:"发现好的产品或信息时，我自然想推荐给别人。"},
  {id:"s8",domain:"influencing",text:"我可以根据浏览量、点击或反馈来调整内容方向。"},
  {id:"s9",domain:"relating",text:"我适合倾听别人的问题，并给出符合情况的建议或反馈。"},
  {id:"s10",domain:"relating",text:"我对带动线上社群或小组参与感兴趣。"},
  {id:"s11",domain:"relating",text:"我常常能用适合新手的方式解释自己学到的东西。"},
  {id:"s12",domain:"relating",text:"看到别人真正改变或成长时，我会很有成就感。"},
  {id:"s13",domain:"thinking",text:"我喜欢研究市场、关键词和竞品来寻找机会。"},
  {id:"s14",domain:"thinking",text:"我喜欢把信息整理成电子书、课程大纲、清单或框架。"},
  {id:"s15",domain:"thinking",text:"我对学习AI工具、无代码工具或自动化来减少工作量很感兴趣。"},
  {id:"s16",domain:"thinking",text:"相比凭感觉行动，我更喜欢通过小实验和数据决定下一步。"},
];

STRENGTH_Q.es = [
  {id:"s1",domain:"executing",text:"Puedo crear una rutina para publicar contenido o gestionar productos de forma constante."},
  {id:"s2",domain:"executing",text:"Organizar páginas de venta, pedidos, preguntas de clientes y pagos no me abruma demasiado."},
  {id:"s3",domain:"executing",text:"Puedo lanzar algo antes de que sea perfecto y mejorarlo con la respuesta del mercado."},
  {id:"s4",domain:"executing",text:"Me gusta convertir tareas repetidas en listas de control o plantillas."},
  {id:"s5",domain:"influencing",text:"Disfruto expresar mi experiencia o ideas mediante texto, video o imágenes."},
  {id:"s6",domain:"influencing",text:"Me interesa pensar en títulos, miniaturas o ganchos que atraigan atención."},
  {id:"s7",domain:"influencing",text:"Cuando encuentro un producto o información útil, naturalmente quiero recomendarlo."},
  {id:"s8",domain:"influencing",text:"Puedo experimentar con la dirección del contenido según vistas, clics o reacciones."},
  {id:"s9",domain:"relating",text:"Me gusta escuchar problemas de otros y dar consejos o feedback según su situación."},
  {id:"s10",domain:"relating",text:"Me interesa fomentar la participación en una comunidad online o grupo pequeño."},
  {id:"s11",domain:"relating",text:"Suelo explicar lo que aprendo de una forma fácil para principiantes."},
  {id:"s12",domain:"relating",text:"Me motiva ver que las personas realmente cambian o crecen."},
  {id:"s13",domain:"thinking",text:"Disfruto investigar mercados, palabras clave y competidores para encontrar oportunidades."},
  {id:"s14",domain:"thinking",text:"Me gusta convertir información en ebooks, planes de clase, listas o marcos de trabajo."},
  {id:"s15",domain:"thinking",text:"Me interesa aprender herramientas de IA, no-code o automatización para reducir trabajo."},
  {id:"s16",domain:"thinking",text:"Prefiero decidir el siguiente paso con pequeños experimentos y datos, no solo intuición."},
];

STRENGTH_Q.ar = [
  {id:"s1",domain:"executing",text:"أستطيع بناء روتين للنشر المستمر أو إدارة المنتجات بانتظام."},
  {id:"s2",domain:"executing",text:"تنظيم صفحات البيع والطلبات وأسئلة العملاء والمدفوعات لا يبدو مرهقاً جداً لي."},
  {id:"s3",domain:"executing",text:"أستطيع الإطلاق قبل الكمال ثم التحسين بناءً على ردود الفعل."},
  {id:"s4",domain:"executing",text:"أحب تحويل المهام المتكررة إلى قوائم تحقق أو قوالب."},
  {id:"s5",domain:"influencing",text:"أستمتع بالتعبير عن خبرتي أو أفكاري عبر الكتابة أو الفيديو أو الصور."},
  {id:"s6",domain:"influencing",text:"يهتمني التفكير في عناوين أو صور مصغرة أو بدايات تجذب الانتباه."},
  {id:"s7",domain:"influencing",text:"عندما أجد منتجاً أو معلومة مفيدة، أرغب طبيعياً في توصيتها للآخرين."},
  {id:"s8",domain:"influencing",text:"أستطيع تجربة اتجاهات مختلفة للمحتوى بناءً على المشاهدات أو النقرات أو التفاعل."},
  {id:"s9",domain:"relating",text:"أحب الاستماع إلى مشكلة شخص ما وتقديم نصيحة أو ملاحظات تناسب موقفه."},
  {id:"s10",domain:"relating",text:"أهتم بتشجيع المشاركة في مجتمع إلكتروني أو مجموعة صغيرة."},
  {id:"s11",domain:"relating",text:"غالباً أشرح ما تعلمته بطريقة مناسبة للمبتدئين."},
  {id:"s12",domain:"relating",text:"أشعر بالرضا عندما أرى الناس يتغيرون أو ينمون فعلاً."},
  {id:"s13",domain:"thinking",text:"أستمتع بالبحث في الأسواق والكلمات المفتاحية والمنتجات المنافسة لاكتشاف الفرص."},
  {id:"s14",domain:"thinking",text:"أحب تحويل المعلومات إلى كتب رقمية أو خطط دروس أو قوائم أو أطر عمل."},
  {id:"s15",domain:"thinking",text:"أهتم بتعلم أدوات الذكاء الاصطناعي أو الأدوات بدون كود أو الأتمتة لتقليل العمل."},
  {id:"s16",domain:"thinking",text:"أفضل اتخاذ الخطوة التالية بناءً على تجارب صغيرة وبيانات لا على الحدس فقط."},
];

// ─── 에너지 소모 문항 ─────────────────────────────────────────────────────────
const DRAIN_Q = {
  ko:[
    {id:"d1",domain:"social",text:"평일에 부업에 쓸 수 있는 시간이 하루 30분 이하인 날이 많다."},
    {id:"d2",domain:"social",text:"퇴근 후나 집안일 후에는 새로운 일을 시작할 체력이 거의 남지 않는다."},
    {id:"d3",domain:"social",text:"꾸준히 해야 한다는 부담이 생기면 쉽게 미루게 된다."},
    {id:"d4",domain:"social",text:"부업을 하려면 가족, 직장, 생활 루틴과 충돌할 가능성이 크다."},
    {id:"d5",domain:"operational",text:"웹사이트, 결제, 디자인, 편집, 자동화 도구를 세팅하는 것이 어렵게 느껴진다."},
    {id:"d6",domain:"operational",text:"새로운 앱이나 AI 도구를 배우다가 막히면 금방 의욕이 떨어진다."},
    {id:"d7",domain:"operational",text:"상품 등록, 상세페이지 작성, 파일 정리 같은 기술적·실무적 작업이 부담스럽다."},
    {id:"d8",domain:"operational",text:"문제가 생겼을 때 검색해서 해결하거나 튜토리얼을 따라 하는 일이 익숙하지 않다."},
    {id:"d9",domain:"cognitive",text:"내 얼굴이나 이름을 드러내고 홍보하는 것이 부담스럽다."},
    {id:"d10",domain:"cognitive",text:"가격을 제안하거나 구매를 요청하는 상황이 불편하다."},
    {id:"d11",domain:"cognitive",text:"댓글, 문의, 환불 요청 같은 고객 반응을 처리하는 것이 걱정된다."},
    {id:"d12",domain:"cognitive",text:"사람들이 내 콘텐츠나 상품을 평가할까 봐 시작을 망설이게 된다."},
  ],
  en:[
    {id:"d1",domain:"social",text:"Being around large groups of people for a long time drains me."},
    {id:"d2",domain:"social",text:"Making conversation with strangers takes a lot of energy."},
    {id:"d3",domain:"social",text:"Having to respond emotionally in conflict situations is very exhausting."},
    {id:"d4",domain:"social",text:"Acting according to others' expectations causes me stress."},
    {id:"d5",domain:"operational",text:"Doing repetitive, monotonous work for long periods reduces my motivation."},
    {id:"d6",domain:"operational",text:"Detailed administrative tasks and paperwork feel very tedious to me."},
    {id:"d7",domain:"operational",text:"Adapting to sudden changes or unexpected situations is difficult for me."},
    {id:"d8",domain:"operational",text:"Having to handle multiple things at once disrupts my concentration."},
    {id:"d9",domain:"cognitive",text:"Making decisions in ambiguous situations with no clear answer drains me."},
    {id:"d10",domain:"cognitive",text:"Processing too much information at once makes my head feel heavy."},
    {id:"d11",domain:"cognitive",text:"Constantly needing to generate creative ideas feels like a burden."},
    {id:"d12",domain:"cognitive",text:"The pressure to do everything perfectly exhausts me."},
  ],
  ja:[
    {id:"d1",domain:"social",text:"大人数の場に長時間いると疲れる。"},
    {id:"d2",domain:"social",text:"初対面の人と会話するときにエネルギーを消耗する。"},
    {id:"d3",domain:"social",text:"衝突の場面で感情的に対応しなければならないときはとても辛い。"},
    {id:"d4",domain:"social",text:"他者の期待に応えて行動しなければならないときストレスを感じる。"},
    {id:"d5",domain:"operational",text:"単調な繰り返し作業を長時間こなすとやる気が下がる。"},
    {id:"d6",domain:"operational",text:"細かい事務作業や書類仕事がとても煩わしく感じる。"},
    {id:"d7",domain:"operational",text:"突然の変化や予期しない状況への適応が難しい。"},
    {id:"d8",domain:"operational",text:"複数のことを同時にこなさなければならないと集中力が乱れる。"},
    {id:"d9",domain:"cognitive",text:"答えのない曖昧な状況で決断しなければならないときに消耗する。"},
    {id:"d10",domain:"cognitive",text:"大量の情報を一度に処理しなければならないとき頭が重くなる。"},
    {id:"d11",domain:"cognitive",text:"クリエイティブなアイデアを出し続けなければならない状況がプレッシャーだ。"},
    {id:"d12",domain:"cognitive",text:"完璧にしなければならないというプレッシャーが疲弊させる。"},
  ],
  zh:[
    {id:"d1",domain:"social",text:"长时间待在人多的地方会让我感到疲惫。"},
    {id:"d2",domain:"social",text:"和陌生人交谈需要消耗大量精力。"},
    {id:"d3",domain:"social",text:"在冲突中需要情感回应时，我会感到非常疲惫。"},
    {id:"d4",domain:"social",text:"为了满足他人的期望而行动让我感到压力。"},
    {id:"d5",domain:"operational",text:"长时间做重复单调的工作会降低我的积极性。"},
    {id:"d6",domain:"operational",text:"细致的行政事务和文书工作让我感到很麻烦。"},
    {id:"d7",domain:"operational",text:"适应突如其来的变化或意外情况对我来说很难。"},
    {id:"d8",domain:"operational",text:"需要同时处理多件事情时，我的注意力会分散。"},
    {id:"d9",domain:"cognitive",text:"在没有明确答案的模糊情况下做决定会让我感到消耗。"},
    {id:"d10",domain:"cognitive",text:"需要同时处理大量信息时，我会感到头脑沉重。"},
    {id:"d11",domain:"cognitive",text:"需要不断产生创意想法让我感到压力。"},
    {id:"d12",domain:"cognitive",text:"必须做到完美的压力让我感到疲惫。"},
  ],
  es:[
    {id:"d1",domain:"social",text:"Estar rodeado de mucha gente durante mucho tiempo me agota."},
    {id:"d2",domain:"social",text:"Hablar con desconocidos requiere mucha energía de mi parte."},
    {id:"d3",domain:"social",text:"Tener que responder emocionalmente en situaciones de conflicto es muy agotador."},
    {id:"d4",domain:"social",text:"Actuar según las expectativas de otros me causa estrés."},
    {id:"d5",domain:"operational",text:"Hacer trabajo repetitivo y monótono durante mucho tiempo reduce mi motivación."},
    {id:"d6",domain:"operational",text:"Las tareas administrativas detalladas y el papeleo me parecen muy tediosos."},
    {id:"d7",domain:"operational",text:"Adaptarme a cambios repentinos o situaciones inesperadas me resulta difícil."},
    {id:"d8",domain:"operational",text:"Tener que manejar varias cosas a la vez interrumpe mi concentración."},
    {id:"d9",domain:"cognitive",text:"Tomar decisiones en situaciones ambiguas sin respuesta clara me agota."},
    {id:"d10",domain:"cognitive",text:"Procesar demasiada información a la vez hace que mi cabeza se sienta pesada."},
    {id:"d11",domain:"cognitive",text:"Tener que generar ideas creativas constantemente me resulta una carga."},
    {id:"d12",domain:"cognitive",text:"La presión de hacerlo todo perfectamente me agota."},
  ],
  ar:[
    {id:"d1",domain:"social",text:"البقاء في أماكن بها أعداد كبيرة من الناس لفترة طويلة يُرهقني."},
    {id:"d2",domain:"social",text:"التحدث مع الغرباء يستنزف الكثير من طاقتي."},
    {id:"d3",domain:"social",text:"الاستجابة عاطفياً في مواقف النزاع مرهقة للغاية بالنسبة لي."},
    {id:"d4",domain:"social",text:"التصرف وفق توقعات الآخرين يسبب لي توتراً."},
    {id:"d5",domain:"operational",text:"العمل على مهام متكررة وروتينية لفترات طويلة يقلل من حماسي."},
    {id:"d6",domain:"operational",text:"المهام الإدارية التفصيلية والأوراق تبدو مرهقة جداً بالنسبة لي."},
    {id:"d7",domain:"operational",text:"التكيف مع التغييرات المفاجئة أو المواقف غير المتوقعة أمر صعب علي."},
    {id:"d8",domain:"operational",text:"التعامل مع أشياء متعددة في وقت واحد يُشتت تركيزي."},
    {id:"d9",domain:"cognitive",text:"اتخاذ قرارات في مواقف غامضة دون إجابة واضحة يستنزفني."},
    {id:"d10",domain:"cognitive",text:"معالجة كميات كبيرة من المعلومات دفعة واحدة تجعل رأسي ثقيلاً."},
    {id:"d11",domain:"cognitive",text:"الاضطرار المستمر لتوليد أفكار إبداعية يُشعرني بالضغط."},
    {id:"d12",domain:"cognitive",text:"ضغط الكمال يُرهقني."},
  ],
};

DRAIN_Q.en = [
  {id:"d1",domain:"social",text:"On many weekdays, I have 30 minutes or less available for a side hustle."},
  {id:"d2",domain:"social",text:"After work or household responsibilities, I often have little energy left to start something new."},
  {id:"d3",domain:"social",text:"When something requires consistency, I tend to postpone it."},
  {id:"d4",domain:"social",text:"A side hustle may conflict with my family, job, or daily routine."},
  {id:"d5",domain:"operational",text:"Setting up websites, payments, design, editing, or automation feels difficult."},
  {id:"d6",domain:"operational",text:"When I get stuck while learning a new app or AI tool, I quickly lose motivation."},
  {id:"d7",domain:"operational",text:"Product uploads, sales pages, and file organization feel technically or practically burdensome."},
  {id:"d8",domain:"operational",text:"I am not used to searching for solutions or following tutorials when problems happen."},
  {id:"d9",domain:"cognitive",text:"Promoting something with my face or name attached feels uncomfortable."},
  {id:"d10",domain:"cognitive",text:"Suggesting a price or asking someone to buy feels uncomfortable."},
  {id:"d11",domain:"cognitive",text:"Handling comments, questions, refunds, or customer reactions worries me."},
  {id:"d12",domain:"cognitive",text:"I hesitate to start because people might judge my content or product."},
];

DRAIN_Q.ja = [
  {id:"d1",domain:"social",text:"平日に副業へ使える時間が30分以下の日が多い。"},
  {id:"d2",domain:"social",text:"仕事や家事の後、新しいことを始める体力がほとんど残っていない。"},
  {id:"d3",domain:"social",text:"継続しなければならないと思うと、つい先延ばしにしやすい。"},
  {id:"d4",domain:"social",text:"副業を始めると、家族、仕事、生活ルーティンと衝突しそうだ。"},
  {id:"d5",domain:"operational",text:"サイト、決済、デザイン、編集、自動化ツールの設定が難しく感じる。"},
  {id:"d6",domain:"operational",text:"新しいアプリやAIツールを学んでいて詰まると、すぐにやる気が下がる。"},
  {id:"d7",domain:"operational",text:"商品登録、販売ページ作成、ファイル整理などの実務が負担に感じる。"},
  {id:"d8",domain:"operational",text:"問題が起きたとき、検索して解決したりチュートリアルを追ったりすることに慣れていない。"},
  {id:"d9",domain:"cognitive",text:"自分の顔や名前を出して宣伝することに抵抗がある。"},
  {id:"d10",domain:"cognitive",text:"価格を提示したり購入をお願いしたりする場面が苦手だ。"},
  {id:"d11",domain:"cognitive",text:"コメント、問い合わせ、返金依頼などの顧客反応を処理することが不安だ。"},
  {id:"d12",domain:"cognitive",text:"自分のコンテンツや商品が評価されることを考えると始めるのをためらう。"},
];

DRAIN_Q.zh = [
  {id:"d1",domain:"social",text:"很多工作日里，我能用于副业的时间不到30分钟。"},
  {id:"d2",domain:"social",text:"下班或处理家务后，我常常没有精力开始新的事情。"},
  {id:"d3",domain:"social",text:"一想到需要持续做，我就容易拖延。"},
  {id:"d4",domain:"social",text:"做副业可能会和家庭、工作或日常节奏发生冲突。"},
  {id:"d5",domain:"operational",text:"设置网站、支付、设计、剪辑或自动化工具让我觉得困难。"},
  {id:"d6",domain:"operational",text:"学习新应用或AI工具时一旦卡住，我很快会失去动力。"},
  {id:"d7",domain:"operational",text:"商品上传、详情页制作、文件整理等技术或实务工作让我感到负担。"},
  {id:"d8",domain:"operational",text:"遇到问题时，我不太习惯搜索解决方案或跟着教程操作。"},
  {id:"d9",domain:"cognitive",text:"用自己的脸或名字做推广让我感到不自在。"},
  {id:"d10",domain:"cognitive",text:"提出价格或请求别人购买让我感到不舒服。"},
  {id:"d11",domain:"cognitive",text:"处理评论、咨询、退款或客户反馈让我担心。"},
  {id:"d12",domain:"cognitive",text:"想到别人会评价我的内容或产品，我就会犹豫要不要开始。"},
];

DRAIN_Q.es = [
  {id:"d1",domain:"social",text:"Muchos días entre semana tengo 30 minutos o menos para dedicar a un negocio paralelo."},
  {id:"d2",domain:"social",text:"Después del trabajo o responsabilidades del hogar, casi no me queda energía para empezar algo nuevo."},
  {id:"d3",domain:"social",text:"Cuando algo requiere constancia, tiendo a posponerlo."},
  {id:"d4",domain:"social",text:"Un negocio paralelo podría chocar con mi familia, trabajo o rutina diaria."},
  {id:"d5",domain:"operational",text:"Configurar sitios web, pagos, diseño, edición o automatización me parece difícil."},
  {id:"d6",domain:"operational",text:"Cuando me atasco aprendiendo una app o herramienta de IA, pierdo motivación rápidamente."},
  {id:"d7",domain:"operational",text:"Subir productos, crear páginas de venta u organizar archivos me parece una carga técnica o práctica."},
  {id:"d8",domain:"operational",text:"No estoy acostumbrado/a a buscar soluciones o seguir tutoriales cuando aparece un problema."},
  {id:"d9",domain:"cognitive",text:"Promocionar algo mostrando mi cara o nombre me incomoda."},
  {id:"d10",domain:"cognitive",text:"Proponer un precio o pedir que alguien compre me resulta incómodo."},
  {id:"d11",domain:"cognitive",text:"Me preocupa manejar comentarios, preguntas, reembolsos o reacciones de clientes."},
  {id:"d12",domain:"cognitive",text:"Dudo en empezar porque otras personas podrían juzgar mi contenido o producto."},
];

DRAIN_Q.ar = [
  {id:"d1",domain:"social",text:"في كثير من أيام الأسبوع، لدي 30 دقيقة أو أقل للعمل الجانبي."},
  {id:"d2",domain:"social",text:"بعد العمل أو مسؤوليات المنزل، غالباً لا تبقى لدي طاقة لبدء شيء جديد."},
  {id:"d3",domain:"social",text:"عندما يتطلب الأمر الاستمرارية، أميل إلى التأجيل."},
  {id:"d4",domain:"social",text:"قد يتعارض العمل الجانبي مع العائلة أو الوظيفة أو الروتين اليومي."},
  {id:"d5",domain:"operational",text:"إعداد المواقع أو الدفع أو التصميم أو التحرير أو الأتمتة يبدو صعباً بالنسبة لي."},
  {id:"d6",domain:"operational",text:"عندما أتعثر أثناء تعلم تطبيق جديد أو أداة ذكاء اصطناعي، أفقد الحماس بسرعة."},
  {id:"d7",domain:"operational",text:"رفع المنتجات وكتابة صفحات البيع وتنظيم الملفات تبدو مهام تقنية أو عملية مرهقة."},
  {id:"d8",domain:"operational",text:"لست معتاداً على البحث عن حلول أو اتباع الشروحات عندما تظهر مشكلة."},
  {id:"d9",domain:"cognitive",text:"الترويج لشيء ما باسمي أو وجهي يجعلني غير مرتاح."},
  {id:"d10",domain:"cognitive",text:"اقتراح سعر أو طلب الشراء من شخص ما أمر غير مريح لي."},
  {id:"d11",domain:"cognitive",text:"أشعر بالقلق من التعامل مع التعليقات أو الأسئلة أو طلبات الاسترداد أو ردود العملاء."},
  {id:"d12",domain:"cognitive",text:"أتردد في البدء لأن الناس قد يحكمون على المحتوى أو المنتج الذي أقدمه."},
];

function renderMarkdown(text) {
  return text
    .replace(/^## (.+)$/gm,'<h2 style="font-size:1.05rem;font-weight:800;margin:1.2rem 0 0.5rem;color:#1a1a2e;border-bottom:2px solid #f0f0f0;padding-bottom:0.3rem">$1</h2>')
    .replace(/^### (.+)$/gm,'<h3 style="font-size:0.95rem;font-weight:700;margin:1rem 0 0.4rem;color:#444">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/^- (.+)$/gm,'<li style="margin:0.3rem 0;padding-left:0.4rem">$1</li>')
    .replace(/(<li.*?<\/li>\n?)+/g,m=>`<ul style="padding-left:1.2rem;margin:0.4rem 0">${m}</ul>`)
    .replace(/\n\n/g,'<br/><br/>').replace(/\n/g,'<br/>');
}

export default function App() {
  const [lang, setLang]         = useState("ko");
  const [step, setStep]         = useState("lang"); // lang|intro|strength|drain|result
  const [sCurrent, setSCurrent] = useState(0);
  const [dCurrent, setDCurrent] = useState(0);
  const [sAnswers, setSAnswers] = useState({});
  const [dAnswers, setDAnswers] = useState({});
  const [result, setResult]     = useState("");
  const [loading, setLoading]   = useState(false);

  const t  = T[lang];
  const sq = STRENGTH_Q[lang] || STRENGTH_Q.ko;
  const dq = DRAIN_Q[lang]    || DRAIN_Q.ko;

  const calcScores = (questions, answers, colorMap) =>
    [...new Set(questions.map(q=>q.domain))].map(domain=>{
      const items = questions.filter(q=>q.domain===domain);
      const answered = items.filter(q=>answers[q.id]);
      const avg = answered.length ? (answered.reduce((s,q)=>s+answers[q.id],0)/answered.length).toFixed(1) : 0;
      return { domain, avg, color: colorMap[domain] };
    });

  const handleSubmit = async () => {
    setStep("result"); setLoading(true);
    const sScores = calcScores(sq, sAnswers, STRENGTH_COLORS)
      .map(s=>`${t.sDomains[s.domain]}: ${s.avg}/5`).join(", ");
    const dScores = calcScores(dq, dAnswers, DRAIN_COLORS)
      .map(s=>`${t.dDomains[s.domain]}: ${s.avg}/5`).join(", ");
    try {
      const res = await fetch("/api/analyze",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ messages:[{role:"user",content:t.aiPrompt(sScores,dScores)}] }),
      });
      if (res.status === 429) {
        setResult(t.rateLimitMsg);
        setLoading(false);
        return;
      }
      const data = await res.json();
      setResult(data.content?.map(c=>c.text||"").join("")||t.errorMsg);
    } catch { setResult(t.errorMsg); }
    setLoading(false);
  };

  const reset = () => {
    setStep("lang"); setSCurrent(0); setDCurrent(0);
    setSAnswers({}); setDAnswers({}); setResult("");
  };

  // ── 언어 선택 ─────────────────────────────────────────────────────────────
  if (step==="lang") return (
    <div style={{minHeight:"100vh",background:"linear-gradient(135deg,#667eea,#764ba2)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1.5rem",fontFamily:"'Segoe UI',sans-serif"}}>
      <div style={{background:"white",borderRadius:"1.5rem",padding:"2rem",width:"100%",maxWidth:"420px",boxShadow:"0 20px 60px rgba(0,0,0,0.2)"}}>
        <div style={{textAlign:"center",marginBottom:"1.8rem"}}>
          <div style={{fontSize:"3rem",marginBottom:"0.5rem"}}>🌍</div>
          <h1 style={{fontSize:"1.4rem",fontWeight:800,color:"#1a1a2e",margin:0}}>Select Language</h1>
          <p style={{color:"#666",margin:"0.4rem 0 0",fontSize:"0.85rem"}}>언어를 선택하세요 · Choose your language</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.75rem"}}>
          {Object.entries(T).map(([code,tr])=>(
            <button key={code} onClick={()=>{setLang(code);setStep("intro");}}
              style={{display:"flex",alignItems:"center",gap:"0.5rem",padding:"0.85rem 1rem",borderRadius:"0.75rem",border:"2px solid #e8e8f0",background:"white",cursor:"pointer",fontSize:"0.95rem",fontWeight:600,color:"#333"}}>
              <span style={{fontSize:"1.3rem"}}>{tr.flag}</span><span>{tr.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // ── 인트로 ────────────────────────────────────────────────────────────────
  if (step==="intro") return (
    <div dir={t.dir} style={{minHeight:"100vh",background:"linear-gradient(135deg,#667eea,#764ba2)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1.5rem",fontFamily:"'Segoe UI',sans-serif"}}>
      <div style={{background:"white",borderRadius:"1.5rem",padding:"2rem",width:"100%",maxWidth:"440px",boxShadow:"0 20px 60px rgba(0,0,0,0.2)"}}>
        <div style={{textAlign:"center",marginBottom:"1.5rem"}}>
          <div style={{fontSize:"3rem",marginBottom:"0.5rem"}}>💼</div>
          <h1 style={{fontSize:"1.4rem",fontWeight:900,color:"#1a1a2e",margin:"0 0 0.5rem"}}>{t.appTitle}</h1>
          <p style={{color:"#666",whiteSpace:"pre-line",lineHeight:1.6,fontSize:"0.95rem"}}>{t.appSubtitle}</p>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:"0.75rem",marginBottom:"1.5rem"}}>
          {[{icon:"💼",label:t.sectionStrength,desc:t.sectionDesc1,bg:"#f0f4ff"},{icon:"🚧",label:t.sectionDrain,desc:t.sectionDesc2,bg:"#fff0f0"}].map((s,i)=>(
            <div key={i} style={{background:s.bg,borderRadius:"1rem",padding:"1rem 1.2rem"}}>
              <div style={{fontWeight:700,marginBottom:"0.2rem"}}>{s.label}</div>
              <div style={{fontSize:"0.82rem",color:"#666"}}>{s.desc}</div>
            </div>
          ))}
        </div>
        <div style={{display:"flex",gap:"0.75rem"}}>
          <button onClick={()=>setStep("lang")} style={{flex:1,padding:"0.85rem",borderRadius:"0.75rem",border:"2px solid #e8e8f0",background:"white",cursor:"pointer",fontWeight:600,color:"#666"}}>🌍</button>
          <button onClick={()=>setStep("strength")} style={{flex:3,padding:"0.85rem",borderRadius:"0.75rem",border:"none",background:"linear-gradient(135deg,#667eea,#764ba2)",cursor:"pointer",fontWeight:700,color:"white",fontSize:"1rem"}}>{t.start}</button>
        </div>
      </div>
    </div>
  );

  // ── 강점 퀴즈 ─────────────────────────────────────────────────────────────
  if (step==="strength") {
    const q = sq[sCurrent];
    const dc = STRENGTH_COLORS[q.domain];
    const answered = sAnswers[q.id];
    const progress = (sCurrent/sq.length)*100;
    const labels = [t.agree1,t.agree2,t.agree3,t.agree4,t.agree5];
    return (
      <div dir={t.dir} style={{minHeight:"100vh",background:dc.bg,display:"flex",alignItems:"center",justifyContent:"center",padding:"1.5rem",fontFamily:"'Segoe UI',sans-serif",transition:"background 0.3s"}}>
        <div style={{width:"100%",maxWidth:"460px"}}>
          <div style={{marginBottom:"1rem"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.4rem"}}>
              <span style={{fontSize:"0.78rem",background:"#667eea",color:"white",padding:"0.2rem 0.7rem",borderRadius:"2rem",fontWeight:600}}>{t.partLabel(1)}</span>
              <span style={{fontSize:"0.78rem",color:"#999"}}>{t.questionOf(sCurrent+1,sq.length)}</span>
            </div>
            <div style={{height:"6px",background:"#e0e0e0",borderRadius:"3px"}}>
              <div style={{height:"100%",width:`${progress}%`,background:dc.accent,borderRadius:"3px",transition:"width 0.3s"}}/>
            </div>
            <div style={{fontSize:"0.75rem",color:dc.text,fontWeight:600,marginTop:"0.3rem"}}>{S_ICONS[q.domain]} {t.sDomains[q.domain]}</div>
          </div>
          <div style={{background:"white",borderRadius:"1.5rem",padding:"2rem 1.5rem",boxShadow:"0 8px 32px rgba(0,0,0,0.1)",marginBottom:"1rem"}}>
            <p style={{fontSize:"1.05rem",fontWeight:700,color:"#1a1a2e",lineHeight:1.6,marginBottom:"1.5rem",textAlign:t.dir==="rtl"?"right":"left"}}>{q.text}</p>
            <div style={{display:"flex",flexDirection:"column",gap:"0.55rem"}}>
              {[1,2,3,4,5].map((val,i)=>(
                <button key={val} onClick={()=>setSAnswers(p=>({...p,[q.id]:val}))}
                  style={{padding:"0.7rem 1rem",borderRadius:"0.75rem",border:`2px solid ${answered===val?dc.accent:"#e8e8f0"}`,background:answered===val?dc.bg:"white",cursor:"pointer",textAlign:t.dir==="rtl"?"right":"left",fontWeight:answered===val?700:500,color:answered===val?dc.text:"#555",fontSize:"0.88rem"}}>
                  {labels[i]}
                </button>
              ))}
            </div>
          </div>
          <div style={{display:"flex",gap:"0.75rem"}}>
            {sCurrent>0&&<button onClick={()=>setSCurrent(c=>c-1)} style={{flex:1,padding:"0.85rem",borderRadius:"0.75rem",border:"2px solid #e0e0e0",background:"white",cursor:"pointer",fontWeight:600,color:"#666"}}>{t.prev}</button>}
            {sCurrent<sq.length-1
              ? <button onClick={()=>{if(answered)setSCurrent(c=>c+1);}} style={{flex:2,padding:"0.85rem",borderRadius:"0.75rem",border:"none",background:answered?dc.accent:"#ccc",cursor:answered?"pointer":"not-allowed",fontWeight:700,color:"white"}}>{t.next}</button>
              : <button onClick={()=>{if(answered)setStep("drain");}} style={{flex:2,padding:"0.85rem",borderRadius:"0.75rem",border:"none",background:answered?"linear-gradient(135deg,#e91e63,#ff5722)":"#ccc",cursor:answered?"pointer":"not-allowed",fontWeight:700,color:"white"}}>{t.toPartTwo}</button>
            }
          </div>
        </div>
      </div>
    );
  }

  // ── 에너지 소모 퀴즈 ──────────────────────────────────────────────────────
  if (step==="drain") {
    const q = dq[dCurrent];
    const dc = DRAIN_COLORS[q.domain];
    const answered = dAnswers[q.id];
    const progress = (dCurrent/dq.length)*100;
    const labels = [t.agree1,t.agree2,t.agree3,t.agree4,t.agree5];
    return (
      <div dir={t.dir} style={{minHeight:"100vh",background:dc.bg,display:"flex",alignItems:"center",justifyContent:"center",padding:"1.5rem",fontFamily:"'Segoe UI',sans-serif",transition:"background 0.3s"}}>
        <div style={{width:"100%",maxWidth:"460px"}}>
          <div style={{marginBottom:"1rem"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.4rem"}}>
              <span style={{fontSize:"0.78rem",background:"#e91e63",color:"white",padding:"0.2rem 0.7rem",borderRadius:"2rem",fontWeight:600}}>{t.partLabel(2)}</span>
              <span style={{fontSize:"0.78rem",color:"#999"}}>{t.questionOf(dCurrent+1,dq.length)}</span>
            </div>
            <div style={{height:"6px",background:"#e0e0e0",borderRadius:"3px"}}>
              <div style={{height:"100%",width:`${progress}%`,background:dc.accent,borderRadius:"3px",transition:"width 0.3s"}}/>
            </div>
            <div style={{fontSize:"0.75rem",color:dc.text,fontWeight:600,marginTop:"0.3rem"}}>{D_ICONS[q.domain]} {t.dDomains[q.domain]}</div>
          </div>
          <div style={{background:"white",borderRadius:"1.5rem",padding:"2rem 1.5rem",boxShadow:"0 8px 32px rgba(0,0,0,0.1)",marginBottom:"1rem"}}>
            <p style={{fontSize:"1.05rem",fontWeight:700,color:"#1a1a2e",lineHeight:1.6,marginBottom:"1.5rem",textAlign:t.dir==="rtl"?"right":"left"}}>{q.text}</p>
            <div style={{display:"flex",flexDirection:"column",gap:"0.55rem"}}>
              {[1,2,3,4,5].map((val,i)=>(
                <button key={val} onClick={()=>setDAnswers(p=>({...p,[q.id]:val}))}
                  style={{padding:"0.7rem 1rem",borderRadius:"0.75rem",border:`2px solid ${answered===val?dc.accent:"#e8e8f0"}`,background:answered===val?dc.bg:"white",cursor:"pointer",textAlign:t.dir==="rtl"?"right":"left",fontWeight:answered===val?700:500,color:answered===val?dc.text:"#555",fontSize:"0.88rem"}}>
                  {labels[i]}
                </button>
              ))}
            </div>
          </div>
          <div style={{display:"flex",gap:"0.75rem"}}>
            {dCurrent>0
              ? <button onClick={()=>setDCurrent(c=>c-1)} style={{flex:1,padding:"0.85rem",borderRadius:"0.75rem",border:"2px solid #e0e0e0",background:"white",cursor:"pointer",fontWeight:600,color:"#666"}}>{t.prev}</button>
              : <button onClick={()=>setStep("strength")} style={{flex:1,padding:"0.85rem",borderRadius:"0.75rem",border:"2px solid #e0e0e0",background:"white",cursor:"pointer",fontWeight:600,color:"#666"}}>{t.prev}</button>
            }
            {dCurrent<dq.length-1
              ? <button onClick={()=>{if(answered)setDCurrent(c=>c+1);}} style={{flex:2,padding:"0.85rem",borderRadius:"0.75rem",border:"none",background:answered?dc.accent:"#ccc",cursor:answered?"pointer":"not-allowed",fontWeight:700,color:"white"}}>{t.next}</button>
              : <button onClick={()=>{if(answered)handleSubmit();}} style={{flex:2,padding:"0.85rem",borderRadius:"0.75rem",border:"none",background:answered?"linear-gradient(135deg,#667eea,#764ba2)":"#ccc",cursor:answered?"pointer":"not-allowed",fontWeight:700,color:"white"}}>{t.submit}</button>
            }
          </div>
        </div>
      </div>
    );
  }

  // ── 결과 ──────────────────────────────────────────────────────────────────
  const sScores = calcScores(sq, sAnswers, STRENGTH_COLORS);
  const dScores = calcScores(dq, dAnswers, DRAIN_COLORS);
  const topStrength = [...sScores].sort((a,b)=>b.avg-a.avg)[0];
  const topDrain     = [...dScores].sort((a,b)=>b.avg-a.avg)[0];
  const sKw = (S_KEYWORDS[lang]||S_KEYWORDS.ko)[topStrength.domain];
  const dKw = (D_KEYWORDS[lang]||D_KEYWORDS.ko)[topDrain.domain];

  return (
    <div dir={t.dir} style={{minHeight:"100vh",background:"linear-gradient(135deg,#667eea,#764ba2)",padding:"1.5rem 1rem",fontFamily:"'Segoe UI',sans-serif"}}>
      <div style={{maxWidth:"480px",margin:"0 auto"}}>
        <div style={{textAlign:"center",color:"white",marginBottom:"1.2rem"}}>
          <div style={{fontSize:"2.5rem"}}>💼</div>
          <h1 style={{fontSize:"1.3rem",fontWeight:800,margin:"0.4rem 0 0"}}>{t.resultTitle}</h1>
        </div>

        {/* 키워드 헤드라인 */}
        <div style={{background:"white",borderRadius:"1.2rem",padding:"1.6rem 1.3rem",marginBottom:"0.75rem",boxShadow:"0 8px 32px rgba(0,0,0,0.15)",textAlign:t.dir==="rtl"?"right":"center"}}>
          <div style={{fontSize:"0.8rem",color:"#999",fontWeight:600,marginBottom:"0.3rem"}}>{t.yourType}</div>
          <div style={{fontSize:"1.8rem",fontWeight:900,color:topStrength.color.accent,marginBottom:"0.5rem"}}>
            {S_ICONS[topStrength.domain]} {sKw.word}
          </div>
          <div style={{fontSize:"0.85rem",color:"#555",lineHeight:1.6,marginBottom:"1.1rem"}}>{sKw.desc}</div>

          <div style={{height:"1px",background:"#eee",margin:"1rem 0"}}/>

          <div style={{fontSize:"0.8rem",color:"#999",fontWeight:600,marginBottom:"0.3rem"}}>{t.drainType}</div>
          <div style={{fontSize:"1.5rem",fontWeight:900,color:topDrain.color.accent,marginBottom:"0.5rem"}}>
            {D_ICONS[topDrain.domain]} {dKw.word}
          </div>
          <div style={{fontSize:"0.85rem",color:"#555",lineHeight:1.6}}>{dKw.desc}</div>
        </div>

        {/* 강점 점수 */}
        <div style={{background:"white",borderRadius:"1.2rem",padding:"1.3rem",marginBottom:"0.75rem",boxShadow:"0 8px 32px rgba(0,0,0,0.15)"}}>
          <div style={{fontWeight:800,marginBottom:"0.8rem",color:"#1a1a2e"}}>{t.strengthSection}</div>
          {[...sScores].sort((a,b)=>b.avg-a.avg).map(s=>{
            const pct=(parseFloat(s.avg)/5)*100;
            return (
              <div key={s.domain} style={{marginBottom:"0.75rem"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:"0.25rem"}}>
                  <span style={{fontWeight:600,fontSize:"0.88rem",color:s.color.text}}>{S_ICONS[s.domain]} {t.sDomains[s.domain]}</span>
                  <span style={{fontWeight:800,fontSize:"0.88rem",color:s.color.accent}}>{s.avg}/5</span>
                </div>
                <div style={{height:"7px",background:"#f0f0f0",borderRadius:"4px"}}>
                  <div style={{height:"100%",width:`${pct}%`,background:s.color.accent,borderRadius:"4px"}}/>
                </div>
              </div>
            );
          })}
        </div>

        {/* 에너지 소모 점수 */}
        <div style={{background:"white",borderRadius:"1.2rem",padding:"1.3rem",marginBottom:"0.75rem",boxShadow:"0 8px 32px rgba(0,0,0,0.15)"}}>
          <div style={{fontWeight:800,marginBottom:"0.8rem",color:"#1a1a2e"}}>{t.drainSection}</div>
          {[...dScores].sort((a,b)=>b.avg-a.avg).map(s=>{
            const pct=(parseFloat(s.avg)/5)*100;
            return (
              <div key={s.domain} style={{marginBottom:"0.75rem"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:"0.25rem"}}>
                  <span style={{fontWeight:600,fontSize:"0.88rem",color:s.color.text}}>{D_ICONS[s.domain]} {t.dDomains[s.domain]}</span>
                  <span style={{fontWeight:800,fontSize:"0.88rem",color:s.color.accent}}>{s.avg}/5</span>
                </div>
                <div style={{height:"7px",background:"#f0f0f0",borderRadius:"4px"}}>
                  <div style={{height:"100%",width:`${pct}%`,background:s.color.accent,borderRadius:"4px"}}/>
                </div>
              </div>
            );
          })}
        </div>

        {/* AI 분석 */}
        <div style={{background:"white",borderRadius:"1.2rem",padding:"1.3rem",marginBottom:"0.75rem",boxShadow:"0 8px 32px rgba(0,0,0,0.15)"}}>
          <div style={{fontWeight:800,marginBottom:"0.8rem",color:"#1a1a2e"}}>{t.aiSection}</div>
          {loading
            ? <div style={{textAlign:"center",padding:"2rem",color:"#667eea"}}>
                <div style={{fontSize:"2rem",marginBottom:"0.5rem"}}>⚙️</div>
                <p style={{fontWeight:600,margin:0}}>{t.analyzing}</p>
              </div>
            : <div style={{fontSize:"0.88rem",lineHeight:1.75,color:"#333",textAlign:t.dir==="rtl"?"right":"left"}}
                dangerouslySetInnerHTML={{__html:renderMarkdown(result)}}/>
          }
        </div>

        <button onClick={reset} style={{width:"100%",padding:"1rem",borderRadius:"0.75rem",border:"none",background:"rgba(255,255,255,0.2)",cursor:"pointer",fontWeight:700,color:"white",fontSize:"1rem",backdropFilter:"blur(10px)"}}>
          {t.retake}
        </button>
      </div>
    </div>
  );
}

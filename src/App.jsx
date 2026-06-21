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
const D_ICONS = { social:"😓", operational:"⚙️", cognitive:"🌀" };

// 도메인별 한 단어 키워드 + 부연 설명 (언어별)
const S_KEYWORDS = {
  ko: {
    executing:   { word:"실행가", desc:"목표를 세우면 끝까지 밀어붙이고, 체계를 만들어 일을 완수할 때 가장 큰 에너지를 얻는 사람입니다." },
    influencing: { word:"설득가", desc:"사람을 움직이고 방향을 제시하며, 주도적으로 영향을 미칠 때 살아있음을 느끼는 사람입니다." },
    relating:    { word:"연결자", desc:"사람과의 관계 속에서 신뢰를 쌓고, 타인의 성장을 도울 때 가장 큰 보람을 느끼는 사람입니다." },
    thinking:    { word:"사색가", desc:"깊이 분석하고 멀리 내다보며, 새로운 개념을 탐구할 때 몰입하는 사람입니다." },
  },
  en: {
    executing:   { word:"The Executor", desc:"Energized by setting goals, building structure, and pushing things through to completion." },
    influencing: { word:"The Persuader", desc:"Comes alive when leading, motivating others, and steering direction with influence." },
    relating:    { word:"The Connector", desc:"Finds deep fulfillment in building trust and helping others grow through relationships." },
    thinking:    { word:"The Thinker", desc:"Thrives on deep analysis, long-term planning, and exploring new ideas." },
  },
  ja: {
    executing:   { word:"実行者", desc:"目標を立てて最後までやり遂げ、体系を作って物事を完遂するときに最もエネルギーを得るタイプです。" },
    influencing: { word:"説得者", desc:"人を動かし方向性を示し、主導的に影響を与えるときに生き生きするタイプです。" },
    relating:    { word:"つながり手", desc:"人との関係の中で信頼を築き、他者の成長を助けるときに最もやりがいを感じるタイプです。" },
    thinking:    { word:"思索家", desc:"深く分析し、長期的な視点を持ち、新しい概念を探求するときに没頭するタイプです。" },
  },
  zh: {
    executing:   { word:"执行者", desc:"设定目标并坚持到底，通过建立体系完成任务时获得最大能量的人。" },
    influencing: { word:"说服者", desc:"引领他人、激励团队并主导影响力时感到最有活力的人。" },
    relating:    { word:"连接者", desc:"在人际关系中建立信任、帮助他人成长时感到最有意义的人。" },
    thinking:    { word:"思考者", desc:"深度分析、长远规划、探索新概念时最容易沉浸其中的人。" },
  },
  es: {
    executing:   { word:"El Ejecutor", desc:"Se energiza estableciendo metas, creando estructura y llevando las cosas hasta el final." },
    influencing: { word:"El Persuasor", desc:"Cobra vida liderando, motivando a otros y dirigiendo con influencia." },
    relating:    { word:"El Conector", desc:"Encuentra satisfacción profunda construyendo confianza y ayudando a otros a crecer." },
    thinking:    { word:"El Pensador", desc:"Prospera con el análisis profundo, la planificación a largo plazo y la exploración de nuevas ideas." },
  },
  ar: {
    executing:   { word:"المُنفِّذ", desc:"يستمد طاقته من تحديد الأهداف وبناء الأنظمة وإنجاز الأمور حتى النهاية." },
    influencing: { word:"المُقنِع", desc:"يشعر بالحيوية عند القيادة وتحفيز الآخرين وتوجيه التأثير." },
    relating:    { word:"الرابط", desc:"يجد إشباعاً عميقاً في بناء الثقة ومساعدة الآخرين على النمو." },
    thinking:    { word:"المُفكِّر", desc:"يزدهر بالتحليل العميق والتخطيط طويل المدى واستكشاف الأفكار الجديدة." },
  },
};

const D_KEYWORDS = {
  ko: {
    social:      { word:"사람 피로", desc:"많은 사람과 어울리거나 감정적으로 대응해야 하는 상황에서 에너지가 가장 많이 빠져나갑니다." },
    operational: { word:"반복 피로", desc:"단조로운 업무, 행정·서류 작업, 갑작스러운 변화에 적응하는 과정에서 지치는 편입니다." },
    cognitive:   { word:"과부하 피로", desc:"모호한 결정, 과도한 정보, 완벽해야 한다는 압박 속에서 머리가 가장 빨리 지칩니다." },
  },
  en: {
    social:      { word:"Social Fatigue", desc:"Drained most by extended social interaction or having to respond emotionally to others." },
    operational: { word:"Routine Fatigue", desc:"Drained by repetitive work, administrative tasks, and sudden unexpected changes." },
    cognitive:   { word:"Overload Fatigue", desc:"Drained fastest by ambiguous decisions, excess information, and pressure to be perfect." },
  },
  ja: {
    social:      { word:"対人疲労", desc:"長時間の対人交流や感情的な対応を求められる場面で最もエネルギーを消耗します。" },
    operational: { word:"単調疲労", desc:"反復作業、事務・書類仕事、急な変化への対応で疲れやすいタイプです。" },
    cognitive:   { word:"過負荷疲労", desc:"曖昧な決断、過剰な情報、完璧主義のプレッシャーで頭が最も早く疲れます。" },
  },
  zh: {
    social:      { word:"社交疲劳", desc:"长时间社交互动或需要情感回应的场合最容易消耗你的能量。" },
    operational: { word:"重复疲劳", desc:"重复性工作、行政文书以及突如其来的变化最容易让你感到疲惫。" },
    cognitive:   { word:"过载疲劳", desc:"模糊的决策、信息过载和追求完美的压力最容易让你的大脑感到疲惫。" },
  },
  es: {
    social:      { word:"Fatiga Social", desc:"Te agota más la interacción social prolongada o tener que responder emocionalmente." },
    operational: { word:"Fatiga Rutinaria", desc:"Te agotan el trabajo repetitivo, las tareas administrativas y los cambios repentinos." },
    cognitive:   { word:"Fatiga por Sobrecarga", desc:"Tu mente se agota más rápido con decisiones ambiguas, exceso de información y la presión de ser perfecto." },
  },
  ar: {
    social:      { word:"الإرهاق الاجتماعي", desc:"تستنزفك أكثر التفاعلات الاجتماعية الطويلة أو الاستجابة العاطفية للآخرين." },
    operational: { word:"إرهاق الروتين", desc:"يستنزفك العمل المتكرر والمهام الإدارية والتغيرات المفاجئة." },
    cognitive:   { word:"إرهاق الحمل الزائد", desc:"يتعب ذهنك بسرعة أكبر بسبب القرارات الغامضة والمعلومات الزائدة وضغط الكمال." },
  },
};

// ─── 번역 ────────────────────────────────────────────────────────────────────
const T = {
  ko: {
    name:"한국어", flag:"🇰🇷", dir:"ltr",
    appTitle:"EPA · 에너지 프로필 검사",
    appSubtitle:"에너지를 주는 강점과\n소모하는 활동을 함께 파악하세요",
    sectionStrength:"💪 강점 검사",
    sectionDrain:"🔋 에너지 소모 검사",
    sectionDesc1:"어떤 활동이 나에게 에너지를 주는지 확인합니다 (16문항)",
    sectionDesc2:"어떤 활동이 나의 에너지를 소모시키는지 확인합니다 (12문항)",
    start:"검사 시작하기", next:"다음", prev:"이전",
    toPartTwo:"약점 검사로 이동 →",
    submit:"결과 분석하기",
    analyzing:"AI가 통합 분석 중...",
    resultTitle:"나의 EPA 프로필",
    retake:"다시 검사하기",
    strengthSection:"💪 강점 영역",
    drainSection:"🔋 에너지 소모 영역",
    aiSection:"🤖 AI 통합 코칭",
    yourType:"당신은",
    drainType:"그리고 에너지를 가장 많이 빼앗기는 순간은",
    questionOf:(c,t)=>`${c} / ${t}`,
    agree5:"매우 그렇다", agree4:"그렇다", agree3:"보통", agree2:"아니다", agree1:"전혀 아니다",
    sDomains:{ executing:"실행력", influencing:"영향력", relating:"관계력", thinking:"사고력" },
    dDomains:{ social:"사회적 소모", operational:"운영적 소모", cognitive:"인지적 소모" },
    partLabel:(p)=> p===1?"1부 · 강점":"2부 · 에너지 소모",
    errorMsg:"분석 중 오류가 발생했습니다. 다시 시도해 주세요.",
    rateLimitMsg:"잠시 요청이 몰렸습니다. 1분 후 다시 시도해 주세요.",
    aiPrompt:(s,d)=>`당신은 강점 기반 코칭 전문가입니다.

[강점 검사 결과 (1~5점)]
${s}

[에너지 소모 검사 결과 (1~5점 — 점수가 높을수록 많이 소모됨)]
${d}

위 결과를 바탕으로 다음을 분석해주세요:

## 💪 핵심 강점 TOP 3
가장 높은 강점 3개의 의미와 활용법을 설명해주세요.

## 🔋 주요 에너지 소모 패턴
점수가 높은 소모 영역을 분석하고, 왜 이것이 힘든지 설명해주세요.

## ⚡ 강점으로 약점 보완하기
강점을 활용해 에너지 소모를 줄이는 구체적인 전략을 3가지 제안해주세요.

## 🌱 지속 가능한 성장 조언
이 프로필을 가진 사람이 번아웃 없이 성장하는 방법을 조언해주세요.

## 📋 해석상 유의사항
이 결과는 자기보고식 응답에 기반한 참고 지표이며, 개인을 단일하게 규정하는 진단이 아닙니다. 실제 행동 관찰 및 정기적인 재평가를 통해 함께 검증할 것을 권장한다는 점을 간결하게 한 문단으로 안내해주세요.

친근하고 격려하는 톤으로 한국어로 답변해주세요.`,
  },
  en: {
    name:"English", flag:"🇺🇸", dir:"ltr",
    appTitle:"EPA · Energy Profile Assessment",
    appSubtitle:"Discover what energizes you\nand what drains your energy",
    sectionStrength:"💪 Strengths Assessment",
    sectionDrain:"🔋 Energy Drain Assessment",
    sectionDesc1:"Identify activities that give you energy (16 questions)",
    sectionDesc2:"Identify activities that drain your energy (12 questions)",
    start:"Start Assessment", next:"Next", prev:"Back",
    toPartTwo:"Continue to Drains →",
    submit:"Analyze Results",
    analyzing:"AI is analyzing...",
    resultTitle:"My EPA Profile",
    retake:"Retake Assessment",
    strengthSection:"💪 Strength Areas",
    drainSection:"🔋 Energy Drain Areas",
    aiSection:"🤖 AI Coaching Insights",
    yourType:"You are",
    drainType:"And what drains you most is",
    questionOf:(c,t)=>`${c} of ${t}`,
    agree5:"Strongly Agree", agree4:"Agree", agree3:"Neutral", agree2:"Disagree", agree1:"Strongly Disagree",
    sDomains:{ executing:"Executing", influencing:"Influencing", relating:"Relating", thinking:"Thinking" },
    dDomains:{ social:"Social Drain", operational:"Operational Drain", cognitive:"Cognitive Drain" },
    partLabel:(p)=>p===1?"Part 1 · Strengths":"Part 2 · Energy Drains",
    errorMsg:"An error occurred. Please try again.",
    rateLimitMsg:"Too many requests right now. Please try again in a minute.",
    aiPrompt:(s,d)=>`You are a strengths-based coaching expert.

[Strengths Assessment Results (1–5)]
${s}

[Energy Drain Assessment Results (1–5, higher = more draining)]
${d}

Based on these results, please analyze:

## 💪 Top 3 Core Strengths
Explain the meaning and application of the 3 highest-scoring strengths.

## 🔋 Main Energy Drain Patterns
Analyze the highest drain areas and explain why they feel exhausting.

## ⚡ Using Strengths to Offset Drains
Suggest 3 specific strategies using strengths to reduce energy drains.

## 🌱 Sustainable Growth Advice
Advise how someone with this profile can grow without burning out.

## 📋 Interpretive Note
In one concise paragraph, note that this result is a self-report-based reference indicator, not a definitive diagnosis of the individual, and recommend validating it through real-world observation and periodic reassessment.

Respond in a warm, encouraging tone in English using markdown.`,
  },
  ja: {
    name:"日本語", flag:"🇯🇵", dir:"ltr",
    appTitle:"EPA・エネルギープロファイル診断",
    appSubtitle:"エネルギーをくれる強みと\n消耗させる活動を把握しましょう",
    sectionStrength:"💪 強みテスト",
    sectionDrain:"🔋 エネルギー消耗テスト",
    sectionDesc1:"あなたにエネルギーを与える活動を確認します（16問）",
    sectionDesc2:"あなたのエネルギーを消耗させる活動を確認します（12問）",
    start:"テストを始める", next:"次へ", prev:"戻る",
    toPartTwo:"消耗テストへ →",
    submit:"結果を分析する",
    analyzing:"AIが分析中...",
    resultTitle:"私のEPAプロファイル",
    retake:"もう一度受ける",
    strengthSection:"💪 強み領域",
    drainSection:"🔋 エネルギー消耗領域",
    aiSection:"🤖 AI総合コーチング",
    yourType:"あなたは",
    drainType:"そして最もエネルギーを消耗するのは",
    questionOf:(c,t)=>`${c} / ${t}`,
    agree5:"強くそう思う", agree4:"そう思う", agree3:"どちらでもない", agree2:"そう思わない", agree1:"全くそう思わない",
    sDomains:{ executing:"実行力", influencing:"影響力", relating:"関係力", thinking:"思考力" },
    dDomains:{ social:"社会的消耗", operational:"運営的消耗", cognitive:"認知的消耗" },
    partLabel:(p)=>p===1?"第1部 · 強み":"第2部 · 消耗",
    errorMsg:"エラーが発生しました。もう一度お試しください。",
    rateLimitMsg:"リクエストが集中しています。1分後にもう一度お試しください。",
    aiPrompt:(s,d)=>`あなたは強みベースのコーチング専門家です。

[強みテスト結果（1〜5点）]
${s}

[エネルギー消耗テスト結果（1〜5点、高いほど消耗が大きい）]
${d}

以下を分析してください：

## 💪 核心的な強みTOP3
最も高い3つの強みの意味と活用法を説明してください。

## 🔋 主なエネルギー消耗パターン
消耗スコアが高い領域を分析し、なぜそれが辛いのかを説明してください。

## ⚡ 強みで消耗を補う方法
強みを使ってエネルギー消耗を減らす具体的な戦略を3つ提案してください。

## 🌱 持続可能な成長のアドバイス
このプロフィールを持つ人がバーンアウトせずに成長する方法をアドバイスしてください。

## 📋 解釈上の留意点
この結果は自己報告に基づく参考指標であり、個人を一義的に規定する診断ではないことを、簡潔な一段落で伝えてください。実際の行動観察と定期的な再評価を通じて検証することを推奨してください。

親しみやすく励ます口調で日本語で回答してください。`,
  },
  zh: {
    name:"中文", flag:"🇨🇳", dir:"ltr",
    appTitle:"EPA · 能量画像测评",
    appSubtitle:"了解给你能量的优势\n和消耗你能量的活动",
    sectionStrength:"💪 优势测评",
    sectionDrain:"🔋 能量消耗测评",
    sectionDesc1:"确认哪些活动给你带来能量（16题）",
    sectionDesc2:"确认哪些活动消耗你的能量（12题）",
    start:"开始测评", next:"下一题", prev:"上一题",
    toPartTwo:"进入消耗测评 →",
    submit:"分析结果",
    analyzing:"AI分析中...",
    resultTitle:"我的EPA画像",
    retake:"重新测评",
    strengthSection:"💪 优势领域",
    drainSection:"🔋 能量消耗领域",
    aiSection:"🤖 AI综合辅导",
    yourType:"你是",
    drainType:"而最消耗你能量的是",
    questionOf:(c,t)=>`${c} / ${t}`,
    agree5:"非常同意", agree4:"同意", agree3:"一般", agree2:"不同意", agree1:"非常不同意",
    sDomains:{ executing:"执行力", influencing:"影响力", relating:"关系力", thinking:"思考力" },
    dDomains:{ social:"社交消耗", operational:"运营消耗", cognitive:"认知消耗" },
    partLabel:(p)=>p===1?"第1部分 · 优势":"第2部分 · 消耗",
    errorMsg:"分析过程中出现错误，请重试。",
    rateLimitMsg:"请求过多，请1分钟后重试。",
    aiPrompt:(s,d)=>`你是一位基于优势的专业教练。

[优势测评结果（1-5分）]
${s}

[能量消耗测评结果（1-5分，分数越高消耗越大）]
${d}

请分析以下内容：

## 💪 核心优势TOP3
解释得分最高的3个优势的含义和应用方法。

## 🔋 主要能量消耗模式
分析消耗得分高的领域，解释为什么这些活动令人疲惫。

## ⚡ 用优势弥补弱点
提出3个利用优势减少能量消耗的具体策略。

## 🌱 可持续成长建议
建议拥有此档案的人如何在不倦怠的情况下持续成长。

## 📋 解读说明
请用简洁的一段话说明，该结果是基于自我报告的参考指标，并非对个人的最终诊断，建议通过实际行为观察和定期复测加以验证。

请用友好、鼓励的语气用中文回答，使用Markdown格式。`,
  },
  es: {
    name:"Español", flag:"🇪🇸", dir:"ltr",
    appTitle:"EPA · Evaluación de Perfil Energético",
    appSubtitle:"Descubre qué te da energía\ny qué te la consume",
    sectionStrength:"💪 Evaluación de Fortalezas",
    sectionDrain:"🔋 Evaluación de Desgaste",
    sectionDesc1:"Identifica actividades que te dan energía (16 preguntas)",
    sectionDesc2:"Identifica actividades que consumen tu energía (12 preguntas)",
    start:"Iniciar Evaluación", next:"Siguiente", prev:"Anterior",
    toPartTwo:"Continuar al Desgaste →",
    submit:"Analizar Resultados",
    analyzing:"La IA está analizando...",
    resultTitle:"Mi Perfil EPA",
    retake:"Repetir Evaluación",
    strengthSection:"💪 Áreas de Fortaleza",
    drainSection:"🔋 Áreas de Desgaste",
    aiSection:"🤖 Coaching con IA",
    yourType:"Eres",
    drainType:"Y lo que más te agota es",
    questionOf:(c,t)=>`${c} de ${t}`,
    agree5:"Muy de acuerdo", agree4:"De acuerdo", agree3:"Neutral", agree2:"En desacuerdo", agree1:"Muy en desacuerdo",
    sDomains:{ executing:"Ejecución", influencing:"Influencia", relating:"Relación", thinking:"Pensamiento" },
    dDomains:{ social:"Desgaste Social", operational:"Desgaste Operacional", cognitive:"Desgaste Cognitivo" },
    partLabel:(p)=>p===1?"Parte 1 · Fortalezas":"Parte 2 · Desgaste",
    errorMsg:"Ocurrió un error. Por favor intenta de nuevo.",
    rateLimitMsg:"Demasiadas solicitudes en este momento. Intenta de nuevo en un minuto.",
    aiPrompt:(s,d)=>`Eres un experto en coaching basado en fortalezas.

[Resultados de Fortalezas (1–5)]
${s}

[Resultados de Desgaste Energético (1–5, mayor = más agotador)]
${d}

Analiza lo siguiente:

## 💪 Top 3 Fortalezas Principales
Explica el significado y aplicación de las 3 fortalezas más altas.

## 🔋 Patrones de Desgaste Principales
Analiza las áreas de mayor desgaste y por qué se sienten agotadoras.

## ⚡ Usar Fortalezas para Compensar el Desgaste
Sugiere 3 estrategias específicas usando fortalezas para reducir el desgaste.

## 🌱 Consejo de Crecimiento Sostenible
Aconseja cómo alguien con este perfil puede crecer sin agotarse.

## 📋 Nota Interpretativa
En un párrafo conciso, indica que este resultado es un indicador de referencia basado en autoinforme, no un diagnóstico definitivo de la persona, y recomienda validarlo mediante la observación real y reevaluaciones periódicas.

Responde en español con tono cálido y alentador en formato markdown.`,
  },
  ar: {
    name:"العربية", flag:"🇸🇦", dir:"rtl",
    appTitle:"EPA · تقييم الملف الطاقي",
    appSubtitle:"اكتشف ما يمنحك الطاقة\nوما يستنزفها",
    sectionStrength:"💪 تقييم نقاط القوة",
    sectionDrain:"🔋 تقييم استنزاف الطاقة",
    sectionDesc1:"تحديد الأنشطة التي تمنحك الطاقة (16 سؤالاً)",
    sectionDesc2:"تحديد الأنشطة التي تستنزف طاقتك (12 سؤالاً)",
    start:"بدء التقييم", next:"التالي", prev:"السابق",
    toPartTwo:"الانتقال إلى تقييم الاستنزاف ←",
    submit:"تحليل النتائج",
    analyzing:"الذكاء الاصطناعي يحلل...",
    resultTitle:"ملف EPA الخاص بي",
    retake:"إعادة التقييم",
    strengthSection:"💪 مجالات القوة",
    drainSection:"🔋 مجالات استنزاف الطاقة",
    aiSection:"🤖 تدريب ذكاء اصطناعي",
    yourType:"أنت",
    drainType:"وما يستنزف طاقتك أكثر هو",
    questionOf:(c,t)=>`${c} من ${t}`,
    agree5:"أوافق بشدة", agree4:"أوافق", agree3:"محايد", agree2:"لا أوافق", agree1:"لا أوافق بشدة",
    sDomains:{ executing:"التنفيذ", influencing:"التأثير", relating:"العلاقات", thinking:"التفكير" },
    dDomains:{ social:"الاستنزاف الاجتماعي", operational:"الاستنزاف التشغيلي", cognitive:"الاستنزاف المعرفي" },
    partLabel:(p)=>p===1?"الجزء 1 · نقاط القوة":"الجزء 2 · الاستنزاف",
    errorMsg:"حدث خطأ أثناء التحليل. يرجى المحاولة مرة أخرى.",
    rateLimitMsg:"عدد كبير جداً من الطلبات حالياً. يرجى المحاولة مرة أخرى بعد دقيقة.",
    aiPrompt:(s,d)=>`أنت خبير في التدريب القائم على نقاط القوة.

[نتائج تقييم نقاط القوة (1-5)]
${s}

[نتائج تقييم استنزاف الطاقة (1-5، كلما زاد الرقم زاد الاستنزاف)]
${d}

يرجى تحليل ما يلي:

## 💪 أهم 3 نقاط قوة
اشرح معنى وتطبيق أعلى 3 نقاط قوة.

## 🔋 أنماط استنزاف الطاقة الرئيسية
حلل مجالات الاستنزاف الأعلى واشرح سبب إرهاقها.

## ⚡ استخدام نقاط القوة لتعويض نقاط الضعف
اقترح 3 استراتيجيات محددة لتقليل استنزاف الطاقة باستخدام نقاط القوة.

## 🌱 نصيحة للنمو المستدام
انصح الشخص ذا هذا الملف بكيفية النمو دون الإرهاق.

## 📋 ملاحظة تفسيرية
في فقرة موجزة، وضّح أن هذه النتيجة مؤشر مرجعي قائم على التقرير الذاتي وليست تشخيصاً نهائياً للفرد، وأوصِ بالتحقق منها من خلال الملاحظة الواقعية وإعادة التقييم الدوري.

أجب باللغة العربية بأسلوب دافئ ومشجع بتنسيق Markdown.`,
  },
};

// ─── 강점 문항 ───────────────────────────────────────────────────────────────
const STRENGTH_Q = {
  ko:[
    {id:"s1",domain:"executing",text:"나는 목표를 세우면 끝까지 완수하는 편이다."},
    {id:"s2",domain:"executing",text:"나는 복잡한 일도 체계적으로 정리하는 것을 즐긴다."},
    {id:"s3",domain:"executing",text:"나는 마감 기한을 철저히 지키는 편이다."},
    {id:"s4",domain:"executing",text:"나는 세부 사항까지 꼼꼼히 확인한다."},
    {id:"s5",domain:"influencing",text:"나는 사람들에게 새로운 아이디어를 설득하는 것이 즐겁다."},
    {id:"s6",domain:"influencing",text:"나는 모임에서 자연스럽게 주도적 역할을 맡는다."},
    {id:"s7",domain:"influencing",text:"나는 타인이 더 나은 결정을 내리도록 돕는 것을 좋아한다."},
    {id:"s8",domain:"influencing",text:"나는 도전적인 목표를 향해 사람들을 동기부여할 수 있다."},
    {id:"s9",domain:"relating",text:"나는 처음 만난 사람과도 쉽게 친해진다."},
    {id:"s10",domain:"relating",text:"나는 다른 사람의 감정을 잘 파악하는 편이다."},
    {id:"s11",domain:"relating",text:"나는 팀 안에서 갈등을 중재하는 역할을 자주 맡는다."},
    {id:"s12",domain:"relating",text:"나는 주변 사람들의 성장을 도울 때 보람을 느낀다."},
    {id:"s13",domain:"thinking",text:"나는 결정 전에 다양한 가능성을 오래 고민한다."},
    {id:"s14",domain:"thinking",text:"나는 복잡한 문제를 분석하는 것이 흥미롭다."},
    {id:"s15",domain:"thinking",text:"나는 장기적인 관점에서 미래를 계획하는 것을 좋아한다."},
    {id:"s16",domain:"thinking",text:"나는 새로운 개념이나 아이디어를 빠르게 습득한다."},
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

// ─── 에너지 소모 문항 ─────────────────────────────────────────────────────────
const DRAIN_Q = {
  ko:[
    {id:"d1",domain:"social",text:"많은 사람이 있는 자리에 오래 있으면 지친다."},
    {id:"d2",domain:"social",text:"처음 보는 사람과 대화를 나눠야 할 때 에너지가 소모된다."},
    {id:"d3",domain:"social",text:"갈등 상황에서 감정적으로 대응해야 할 때 매우 힘들다."},
    {id:"d4",domain:"social",text:"타인의 기대에 맞춰 행동해야 할 때 스트레스를 받는다."},
    {id:"d5",domain:"operational",text:"반복적이고 단조로운 업무를 오래 하면 의욕이 떨어진다."},
    {id:"d6",domain:"operational",text:"세세한 행정 업무나 서류 작업이 매우 번거롭게 느껴진다."},
    {id:"d7",domain:"operational",text:"갑작스러운 변화나 예상치 못한 상황에 적응하는 것이 힘들다."},
    {id:"d8",domain:"operational",text:"여러 일을 동시에 처리해야 할 때 집중력이 흐트러진다."},
    {id:"d9",domain:"cognitive",text:"정답이 없는 모호한 상황에서 결정을 내려야 할 때 소모된다."},
    {id:"d10",domain:"cognitive",text:"너무 많은 정보를 한꺼번에 처리해야 할 때 머리가 무거워진다."},
    {id:"d11",domain:"cognitive",text:"창의적인 아이디어를 계속 내야 하는 상황이 부담스럽다."},
    {id:"d12",domain:"cognitive",text:"완벽하게 해야 한다는 압박감이 나를 지치게 만든다."},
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
          <div style={{fontSize:"3rem",marginBottom:"0.5rem"}}>✨</div>
          <h1 style={{fontSize:"1.4rem",fontWeight:900,color:"#1a1a2e",margin:"0 0 0.5rem"}}>{t.appTitle}</h1>
          <p style={{color:"#666",whiteSpace:"pre-line",lineHeight:1.6,fontSize:"0.95rem"}}>{t.appSubtitle}</p>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:"0.75rem",marginBottom:"1.5rem"}}>
          {[{icon:"💪",label:t.sectionStrength,desc:t.sectionDesc1,bg:"#f0f4ff"},{icon:"🔋",label:t.sectionDrain,desc:t.sectionDesc2,bg:"#fff0f0"}].map((s,i)=>(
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
          <div style={{fontSize:"2.5rem"}}>🏆</div>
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

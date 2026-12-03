// Candidate glossary; verify localized labels against the game before treating them as official.
const LASTWAR_TERMS = {
  "連盟軍事演習": {
    "en": "Alliance Exercise",
    "id": "Latihan Aliansi",
    "zh-Hant": "聯盟軍事演習",
    "zh": "联盟军事演习",
    "ko": "연맹 군사 훈련"
  },
  "軍事演習": {
    "en": "Alliance Exercise",
    "id": "Latihan Aliansi",
    "zh-Hant": "聯盟軍事演習",
    "zh": "联盟军事演习",
    "ko": "연맹 군사 훈련"
  },
  "ゾンビ侵攻": {
    "en": "Zombie Siege",
    "id": "Pengepungan Zombie",
    "zh-Hant": "殭屍圍城",
    "zh": "僵尸围城",
    "ko": "좀비 공성전"
  },
  "連盟対決": {
    "en": "Alliance Duel",
    "id": "Duel Aliansi",
    "zh-Hant": "聯盟對決",
    "zh": "联盟对决",
    "ko": "연맹 대결"
  },
  "連盟対決戦": {
    "en": "Alliance Duel",
    "id": "Duel Aliansi",
    "zh-Hant": "聯盟對決",
    "zh": "联盟对决",
    "ko": "연맹 대결"
  },
  "戦域対決": {
    "en": "Warzone Duel",
    "id": "Duel Zona Perang",
    "zh-Hant": "戰區對決",
    "zh": "战区对决",
    "ko": "전쟁 구역 대결"
  },
  "砂漠の戦場": {
    "en": "Desert Storm",
    "id": "Badai Gurun",
    "zh-Hant": "沙漠風暴",
    "zh": "沙漠风暴",
    "ko": "사막 폭풍"
  },
  "砂漠戦": {
    "en": "Desert Storm",
    "id": "Badai Gurun",
    "zh-Hant": "沙漠風暴",
    "zh": "沙漠风暴",
    "ko": "사막 폭풍"
  },
  "雪嵐の戦場": {
    "en": "Winter Storm",
    "id": "Badai Salju",
    "zh-Hant": "暴風雪",
    "zh": "暴风雪",
    "ko": "겨울 폭풍"
  },
  "雪嵐": {
    "en": "Winter Storm",
    "id": "Badai Salju",
    "zh-Hant": "暴風雪",
    "zh": "暴风雪",
    "ko": "겨울 폭풍"
  },
  "軍拡競争": {
    "en": "Arms Race",
    "id": "Perlombaan Senjata",
    "zh-Hant": "軍備競賽",
    "zh": "军备竞赛",
    "ko": "군비 경쟁"
  },
  "終末の流浪者": {
    "en": "Doom Walker",
    "id": "Doom Walker",
    "zh-Hant": "末日行者",
    "zh": "末日行者",
    "ko": "둠 워커"
  },
  "終末精鋭": {
    "en": "Doom Elite",
    "id": "Doom Elite",
    "zh-Hant": "末日精英",
    "zh": "末日精英",
    "ko": "둠 엘리트"
  },
  "連盟集結地点": {
    "en": "Alliance Rally Point",
    "id": "Titik Kumpul Aliansi",
    "zh-Hant": "聯盟集結點",
    "zh": "联盟集结点",
    "ko": "연맹 집결지"
  },
  "連盟幹部": {
    "en": "Alliance Officer",
    "id": "Perwira Aliansi",
    "zh-Hant": "聯盟幹部",
    "zh": "联盟干部",
    "ko": "연맹 간부"
  },
  "連盟員": {
    "en": "Alliance Member",
    "id": "Anggota Aliansi",
    "zh-Hant": "聯盟成員",
    "zh": "联盟成员",
    "ko": "연맹원"
  },
  "盟主": {
    "en": "Alliance Leader",
    "id": "Pemimpin Aliansi",
    "zh-Hant": "盟主",
    "zh": "盟主",
    "ko": "연맹장"
  },
  "連盟": {
    "en": "Alliance",
    "id": "Aliansi",
    "zh-Hant": "聯盟",
    "zh": "联盟",
    "ko": "연맹"
  },
  "集結攻撃": {
    "en": "Rally Attack",
    "id": "Serangan Reli",
    "zh-Hant": "集結攻擊",
    "zh": "集结攻击",
    "ko": "집결 공격"
  },
  "集結": {
    "en": "Rally",
    "id": "Reli",
    "zh-Hant": "集結",
    "zh": "集结",
    "ko": "집결"
  },
  "基地移設": {
    "en": "Base Relocation",
    "id": "Relokasi Markas",
    "zh-Hant": "基地遷移",
    "zh": "基地迁移",
    "ko": "기지 이전"
  },
  "ピースバリア": {
    "en": "Shield",
    "id": "Perisai",
    "zh-Hant": "護盾",
    "zh": "护盾",
    "ko": "보호막"
  },
  "バリア": {
    "en": "Shield",
    "id": "Perisai",
    "zh-Hant": "護盾",
    "zh": "护盾",
    "ko": "보호막"
  },
  "増援": {
    "en": "Reinforcement",
    "id": "Bala Bantuan",
    "zh-Hant": "增援",
    "zh": "增援",
    "ko": "지원군"
  },
  "駐屯": {
    "en": "Garrison",
    "id": "Garnisun",
    "zh-Hant": "駐軍",
    "zh": "驻军",
    "ko": "주둔"
  },
  "不可侵条約": {
    "en": "Non-Aggression Pact (NAP)",
    "id": "NAP",
    "zh-Hant": "互不侵犯協議",
    "zh": "互不侵犯协议",
    "ko": "불가침 협정"
  },
  "戦域": {
    "en": "Warzone",
    "id": "Zona Perang",
    "zh-Hant": "戰區",
    "zh": "战区",
    "ko": "전쟁 구역"
  },
  "戦力": {
    "en": "Combat Power",
    "id": "Kekuatan Tempur",
    "zh-Hant": "戰力",
    "zh": "战力",
    "ko": "전투력"
  },
  "英雄のかけら": {
    "en": "Hero Shards",
    "id": "Pecahan Hero",
    "zh-Hant": "英雄碎片",
    "zh": "英雄碎片",
    "ko": "영웅 조각"
  },
  "英雄募集": {
    "en": "Hero Recruitment",
    "id": "Perekrutan Hero",
    "zh-Hant": "英雄招募",
    "zh": "英雄招募",
    "ko": "영웅 모집"
  },
  "スキルメダル": {
    "en": "Skill Medals",
    "id": "Medali Skill",
    "zh-Hant": "技能勳章",
    "zh": "技能勋章",
    "ko": "스킬 메달"
  },
  "建造加速": {
    "en": "Construction Speedup",
    "id": "Percepatan Konstruksi",
    "zh-Hant": "建造加速",
    "zh": "建造加速",
    "ko": "건설 가속"
  },
  "研究加速": {
    "en": "Research Speedup",
    "id": "Percepatan Riset",
    "zh-Hant": "研究加速",
    "zh": "研究加速",
    "ko": "연구 가속"
  },
  "訓練加速": {
    "en": "Training Speedup",
    "id": "Percepatan Pelatihan",
    "zh-Hant": "訓練加速",
    "zh": "训练加速",
    "ko": "훈련 가속"
  },
  "ドローンギア": {
    "en": "Drone Parts",
    "id": "Komponen Drone",
    "zh-Hant": "無人機零件",
    "zh": "无人机零件",
    "ko": "드론 부품"
  },
  "ドローン": {
    "en": "Drone",
    "id": "Drone",
    "zh-Hant": "無人機",
    "zh": "无人机",
    "ko": "드론"
  },
  "レーダークエスト": {
    "en": "Radar Tasks",
    "id": "Tugas Radar",
    "zh-Hant": "雷達任務",
    "zh": "雷达任务",
    "ko": "레이더 임무"
  },
  "レーダー任務": {
    "en": "Radar Tasks",
    "id": "Tugas Radar",
    "zh-Hant": "雷達任務",
    "zh": "雷达任务",
    "ko": "레이더 임무"
  },
  "秘密任務": {
    "en": "Secret Tasks",
    "id": "Tugas Rahasia",
    "zh-Hant": "秘密任務",
    "zh": "秘密任务",
    "ko": "비밀 임무"
  },
  "貿易トラック": {
    "en": "Trade Truck",
    "id": "Truk Dagang",
    "zh-Hant": "貿易卡車",
    "zh": "贸易卡车",
    "ko": "무역 트럭"
  },
  "資源採集": {
    "en": "Resource Gathering",
    "id": "Pengumpulan Sumber Daya",
    "zh-Hant": "資源採集",
    "zh": "资源采集",
    "ko": "자원 채집"
  },
  "知恵の勲章": {
    "en": "Valor Badges",
    "id": "Lencana Keberanian",
    "zh-Hant": "勇氣勳章",
    "zh": "勇气勋章",
    "ko": "용맹 배지"
  },
  "スタミナ": {
    "en": "Stamina",
    "id": "Stamina",
    "zh-Hant": "體力",
    "zh": "体力",
    "ko": "스태미나"
  },
  "サーバーリセット": {
    "en": "Server Reset",
    "id": "Reset Server",
    "zh-Hant": "伺服器重置",
    "zh": "服务器重置",
    "ko": "서버 초기화"
  },
  "元帥親衛隊": {
    "en": "Marshal Guard",
    "id": "Pengawal Marsekal",
    "zh-Hant": "元帥親衛隊",
    "zh": "元帅亲卫队",
    "ko": "원수 경호대"
  },
  "議事堂争奪戦": {
    "en": "Capitol Conquest",
    "id": "Perebutan Capitol",
    "zh-Hant": "議事堂爭奪戰",
    "zh": "议事堂争夺战",
    "ko": "의사당 쟁탈전"
  },
  "将軍の試練": {
    "en": "Vanguard Trial",
    "id": "Ujian Vanguard",
    "zh-Hant": "將軍的試煉",
    "zh": "将军的试炼",
    "ko": "장군의 시련"
  },
  "ゾンビ兄貴": {
    "en": "Zombie Boss",
    "id": "Bos Zombie",
    "zh-Hant": "殭屍首領",
    "zh": "僵尸首领",
    "ko": "좀비 보스"
  },
  "軍事拠点": {
    "en": "Stronghold",
    "id": "Benteng",
    "zh-Hant": "軍事據點",
    "zh": "军事据点",
    "ko": "군사 거점"
  },
  "基地": {
    "en": "Base",
    "id": "Markas",
    "zh-Hant": "基地",
    "zh": "基地",
    "ko": "기지"
  },
  "本部": {
    "en": "Headquarters (HQ)",
    "id": "Markas Besar (HQ)",
    "zh-Hant": "總部 (HQ)",
    "zh": "总部 (HQ)",
    "ko": "본부 (HQ)"
  },
  "戦争狂乱": {
    "en": "War Frenzy",
    "id": "Kegilaan Perang",
    "zh-Hant": "戰爭狂亂",
    "zh": "战争狂乱",
    "ko": "전쟁 광란"
  },
  "部隊": {
    "en": "Squad",
    "id": "Skuad",
    "zh-Hant": "部隊",
    "zh": "部队",
    "ko": "부대"
  },
  "戦車": {
    "en": "Tank",
    "id": "Tank",
    "zh-Hant": "戰車",
    "zh": "坦克",
    "ko": "전차"
  },
  "航空機": {
    "en": "Aircraft",
    "id": "Pesawat",
    "zh-Hant": "飛機",
    "zh": "飞机",
    "ko": "항공기"
  },
  "ロケットランチャー": {
    "en": "Missile Vehicle",
    "id": "Kendaraan Rudal",
    "zh-Hant": "飛彈車",
    "zh": "导弹车",
    "ko": "미사일 차량"
  },
  "砂漠": {
    "en": "Desert Storm",
    "id": "Badai Gurun",
    "zh-Hant": "沙漠風暴",
    "zh": "沙漠风暴",
    "ko": "사막 폭풍"
  }
};
async function translateLastWar(text, code, fn) {
  const terms = Object.keys(LASTWAR_TERMS).filter(k=>LASTWAR_TERMS[k][code]).sort((a,b)=>b.length-a.length);
  const re = new RegExp([...terms, '\\b(?:R[1-5]|VS|NAP|HQ|PvP|PvE|UR|SSR|Marshal|MG|ZS|WD|DS|WS|CC|AR|Vanguard|DW|DE|ZB|SH)\\b'].join('|'),'g');
  let last=0, out='';
  async function piece(s) {
    if (!/[\p{L}\p{N}]/u.test(s) || !/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(s)) return s;
    const m=s.match(/^(\s*)(.*?)(\s*)$/s);
    return m[1]+(await fn(m[2])).trim()+m[3];
  }
  for(const m of text.matchAll(re)) {
    const before=await piece(text.slice(last,m.index));
    const term=LASTWAR_TERMS[m[0]]?.[code]||m[0];
    if(out && before && !/\s$/.test(out) && /^[A-Za-z0-9]/.test(before) && /[A-Za-z0-9]$/.test(out)) out+=' ';
    out+=before;
    if(/[A-Za-z0-9]$/.test(out)&&/^[A-Za-z0-9]/.test(term))out+=' ';
    out+=term;last=m.index+m[0].length;
  }
  if(last===0)return fn(text);
  const tail=await piece(text.slice(last));
  return out+(/[A-Za-z0-9]$/.test(out)&&/^[A-Za-z0-9]/.test(tail)?' ':'')+tail;
}

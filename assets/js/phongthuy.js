/* =====================================================
   PHONG THỦY ENGINE — SimVip.com
   Vietnamese Feng Shui calculator for SIM numbers
   ===================================================== */
(function (global) {

  /* ===== CONSTANTS ===== */
  const CAN_ORDER   = ['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
  const CHI_ORDER   = ['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
  const CHI_SLUG    = ['ty','suu','dan','mao','thin','ti','ngo','mui','than','dau','tuat','hoi'];
  const CHI_ANIMALS = ['Chuột','Trâu','Hổ','Mèo','Rồng','Rắn','Ngựa','Dê','Khỉ','Gà','Chó','Lợn'];
  const CHI_ICONS   = ['🐭','🐂','🐯','🐱','🐲','🐍','🐴','🐑','🐵','🐓','🐶','🐷'];

  const CAN_ELEMENT = {
    'Giáp':'moc','Ất':'moc','Bính':'hoa','Đinh':'hoa',
    'Mậu':'tho','Kỷ':'tho','Canh':'kim','Tân':'kim','Nhâm':'thuy','Quý':'thuy'
  };

  // Digit → element (Hà Đồ mapping)
  const DIGIT_EL = { 0:'tho',1:'thuy',2:'hoa',3:'moc',4:'kim',5:'tho',6:'thuy',7:'hoa',8:'moc',9:'kim' };

  const EL_VI  = { kim:'Kim', moc:'Mộc', thuy:'Thủy', hoa:'Hỏa', tho:'Thổ' };
  const EL_CLR = {
    kim:  { color:'#b8860b', bg:'#fff9e6', border:'#e6cc60', icon:'⚱️' },
    moc:  { color:'#228b22', bg:'#f0fff0', border:'#6dbf6d', icon:'🌿' },
    thuy: { color:'#1e90ff', bg:'#f0f8ff', border:'#80c4ff', icon:'💧' },
    hoa:  { color:'#dc143c', bg:'#fff0f0', border:'#ff8080', icon:'🔥' },
    tho:  { color:'#8b6914', bg:'#fdf5e6', border:'#c9a03e', icon:'🏔️' },
  };

  // Tương sinh: A sinh B
  const SINH = { moc:'hoa', hoa:'tho', tho:'kim', kim:'thuy', thuy:'moc' };
  // Tương khắc: A khắc B
  const KHAC = { moc:'tho', tho:'thuy', thuy:'hoa', hoa:'kim', kim:'moc' };

  // Lo Shu magic square positions (row, col)
  const LOSHU_LAYOUT = [[4,9,2],[3,5,7],[8,1,6]];

  // Bát Quái trigrams (Lo Shu number → trigram)
  const TRIGRAMS = {
    1: { name:'Khảm', symbol:'☵', el:'thuy', dir:'Bắc',     meaning:'Trí tuệ, mưu lược, thông minh sáng suốt' },
    2: { name:'Khôn', symbol:'☷', el:'tho',  dir:'Tây Nam', meaning:'Nhu hòa, bền nhẫn, đất mẹ, khéo léo' },
    3: { name:'Chấn', symbol:'☳', el:'moc',  dir:'Đông',    meaning:'Sấm sét, quyết đoán, mạnh mẽ, thăng tiến' },
    4: { name:'Tốn',  symbol:'☴', el:'moc',  dir:'Đông Nam','meaning':'Gió, linh hoạt, thương mại, di chuyển' },
    6: { name:'Kiền', symbol:'☰', el:'kim',  dir:'Tây Bắc', meaning:'Trời, uy quyền, lãnh đạo, cương mạnh' },
    7: { name:'Đoài', symbol:'☱', el:'kim',  dir:'Tây',     meaning:'Hồ, vui vẻ, tài lộc, giao tiếp rộng' },
    8: { name:'Cấn',  symbol:'☶', el:'tho',  dir:'Đông Bắc','meaning':'Núi, vững chắc, bất động sản, kiên định' },
    9: { name:'Ly',   symbol:'☲', el:'hoa',  dir:'Nam',     meaning:'Lửa, danh vọng, sáng tạo, nhiệt huyết' },
  };

  const GIỜ_CHI = [
    { slug:'ty',   name:'Tý',   range:'23:00 – 01:00' },
    { slug:'suu',  name:'Sửu',  range:'01:00 – 03:00' },
    { slug:'dan',  name:'Dần',  range:'03:00 – 05:00' },
    { slug:'mao',  name:'Mão',  range:'05:00 – 07:00' },
    { slug:'thin', name:'Thìn', range:'07:00 – 09:00' },
    { slug:'ti',   name:'Tỵ',   range:'09:00 – 11:00' },
    { slug:'ngo',  name:'Ngọ',  range:'11:00 – 13:00' },
    { slug:'mui',  name:'Mùi',  range:'13:00 – 15:00' },
    { slug:'than', name:'Thân', range:'15:00 – 17:00' },
    { slug:'dau',  name:'Dậu',  range:'17:00 – 19:00' },
    { slug:'tuat', name:'Tuất', range:'19:00 – 21:00' },
    { slug:'hoi',  name:'Hợi',  range:'21:00 – 23:00' },
  ];

  /* ===== UTILITIES ===== */
  function digitalRoot(n) {
    if (n === 0) return 0;
    const r = n % 9;
    return r === 0 ? 9 : r;
  }

  function getDigits(simNum) {
    return simNum.replace(/\D/g, '').split('').map(Number);
  }

  /* ===== BIRTH INFO ===== */
  function getBirthInfo(year, month, day) {
    const canIdx = ((year - 4) % 10 + 10) % 10;
    const chiIdx = ((year - 4) % 12 + 12) % 12;
    const can    = CAN_ORDER[canIdx];
    const chi    = CHI_ORDER[chiIdx];
    const chiSl  = CHI_SLUG[chiIdx];
    const animal = CHI_ANIMALS[chiIdx];
    const icon   = CHI_ICONS[chiIdx];
    const element = CAN_ELEMENT[can];
    return { year, month, day, can, chi, chiSl, animal, icon, element };
  }

  function getPersonalLoShu(year, gender) {
    const sum = String(year).split('').reduce((a, d) => a + Number(d), 0);
    const dr  = digitalRoot(sum);
    let num;
    if (gender === 'nam') {
      num = ((11 - dr) % 9 + 9) % 9 || 9;
    } else {
      num = (4 + dr) % 9 || 9;
    }
    if (num === 5) num = gender === 'nam' ? 2 : 8;
    return num;
  }

  function getRelation(personEl, simEl) {
    if (personEl === simEl) return { type:'tuong_hoa', label:'Tương Hòa', score:70, desc:`Sim và mệnh cùng hành ${EL_VI[simEl]} – hài hòa, ổn định, an lành`, color:'#2196F3' };
    if (SINH[simEl] === personEl) return { type:'sinh_me', label:'Sinh Mệnh', score:92, desc:`Hành ${EL_VI[simEl]} của sim sinh hành ${EL_VI[personEl]} bản mệnh – Đại Cát, tài lộc viên mãn`, color:'#4CAF50' };
    if (SINH[personEl] === simEl) return { type:'me_sinh', label:'Mệnh Sinh', score:60, desc:`Bản mệnh ${EL_VI[personEl]} sinh hành ${EL_VI[simEl]} của sim – Hao sức nhưng vẫn phát triển`, color:'#8BC34A' };
    if (KHAC[simEl] === personEl) return { type:'khac_me', label:'Tương Khắc', score:15, desc:`Hành ${EL_VI[simEl]} của sim khắc hành ${EL_VI[personEl]} bản mệnh – Không tốt, dễ gặp trở ngại`, color:'#f44336' };
    if (KHAC[personEl] === simEl) return { type:'me_khac', label:'Mệnh Khắc', score:45, desc:`Bản mệnh ${EL_VI[personEl]} khắc hành ${EL_VI[simEl]} của sim – Uy quyền nhưng hao tâm lực`, color:'#FF9800' };
    return { type:'neutral', label:'Bình Thường', score:50, desc:'Không có tương tác đặc biệt', color:'#9E9E9E' };
  }

  /* ===== SECTION 1: ÂM DƯƠNG ===== */
  function scoreAmDuong(digits) {
    const odd  = digits.filter(d => d % 2 !== 0).length;
    const even = digits.filter(d => d % 2 === 0).length;
    const n    = digits.length;
    const ratio = odd / n;
    const diff  = Math.abs(odd - even);

    let score, verdict, desc;
    if (diff === 0) {
      score = 20; verdict = 'Hoàn Toàn Cân Bằng';
      desc  = `Có ${odd} số Dương và ${even} số Âm – Âm Dương hoàn toàn cân bằng, mang lại sự hài hòa toàn diện, cuộc sống bình ổn thịnh vượng.`;
    } else if (diff <= 2) {
      score = 15; verdict = 'Gần Cân Bằng';
      desc  = `Có ${odd} số Dương và ${even} số Âm – Tương đối cân bằng, cuộc sống thuận lợi, có chút năng động ${ratio > 0.5 ? '(thiên Dương)' : '(thiên Âm)'}.`;
    } else if (ratio > 0.6) {
      score = 9; verdict = 'Dương Vượng';
      desc  = `Có ${odd} số Dương và ${even} số Âm – Dương khí quá mạnh, người dùng dễ nóng vội, cần chú ý kiềm chế và giữ bình tĩnh trong công việc.`;
    } else {
      score = 9; verdict = 'Âm Vượng';
      desc  = `Có ${odd} số Dương và ${even} số Âm – Âm khí vượng, thiếu sức mạnh hành động, cần bổ sung thêm nghị lực, chủ động trong cuộc sống.`;
    }

    return {
      score, maxScore: 20, verdict, desc, odd, even, total: n,
      digits: digits.map(d => ({ d, type: d % 2 !== 0 ? 'duong' : 'am' })),
    };
  }

  /* ===== SECTION 2: NGŨ HÀNH ===== */
  function scoreNguHanh(digits, personEl) {
    const digitEls = digits.map(d => ({ d, el: DIGIT_EL[d] }));
    const freq = { kim:0, moc:0, thuy:0, hoa:0, tho:0 };
    digitEls.forEach(x => freq[x.el]++);

    // Dominant element of SIM
    const simEl = Object.entries(freq).sort((a,b) => b[1]-a[1])[0][0];
    const rel   = getRelation(personEl, simEl);

    // Secondary score: count digits whose element matches or generates person's
    const matchBonus = digitEls.filter(x => x.el === personEl || SINH[x.el] === personEl).length;
    const badPenalty = digitEls.filter(x => KHAC[x.el] === personEl).length;
    let extra = matchBonus - badPenalty * 2;
    const score = Math.min(25, Math.max(5, rel.score * 0.27 + extra));

    return {
      score: Math.round(score), maxScore: 25, simEl, personEl,
      rel, freq, digitEls,
      matchBonus, badPenalty,
      elStats: Object.entries(freq).map(([el, cnt]) => ({ el, cnt, pct: Math.round(cnt / digits.length * 100) }))
    };
  }

  /* ===== SECTION 3: CỬU TINH ĐỒ PHÁP ===== */
  function scoreCuuTinh(digits, loShu) {
    const freq = {1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0};
    digits.forEach(d => { if (d >= 1 && d <= 9) freq[d]++; });

    const missing     = Object.keys(freq).map(Number).filter(k => freq[k] === 0);
    const personalOk  = freq[loShu] > 0;
    const triplePaths = checkLoShuPaths(freq);

    let score = 20 - missing.length * 2 + (personalOk ? 3 : 0) + triplePaths * 2;
    score = Math.min(20, Math.max(5, score));

    const grid = LOSHU_LAYOUT.map(row =>
      row.map(num => ({ num, count: freq[num] || 0, isPersonal: num === loShu, isMissing: freq[num] === 0 }))
    );

    return { score: Math.round(score), maxScore: 20, freq, missing, personalOk, loShu, grid, triplePaths };
  }

  function checkLoShuPaths(freq) {
    // Rows, cols, diagonals of Lo Shu
    const paths = [[4,9,2],[3,5,7],[8,1,6],[4,3,8],[9,5,1],[2,7,6],[4,5,6],[2,5,8]];
    return paths.filter(p => p.every(n => freq[n] > 0)).length;
  }

  /* ===== SECTION 4: BÁT QUÁI ===== */
  function scoreBatQua(digits, loShu) {
    const totalSum    = digits.reduce((a,b) => a+b, 0);
    const simTriNum   = digitalRoot(totalSum) || 9;
    const userTriNum  = loShu;
    const simTri      = TRIGRAMS[simTriNum]  || TRIGRAMS[1];
    const userTri     = TRIGRAMS[userTriNum] || TRIGRAMS[1];

    const rel = getRelation(userTri.el, simTri.el);
    const score = Math.round(rel.score * 0.22);

    // Tứ Trụ analysis (simplified)
    const desc1 = `Quẻ chủ (${simTriNum}) Thuộc Quẻ ${simTri.name} (${simTri.symbol}): ${simTri.meaning}.`;
    const desc2 = `Quẻ hộ (${userTriNum}) Thuộc Quẻ ${userTri.name} (${userTri.symbol}): ${userTri.meaning}.`;
    const compatDesc = `${rel.label} – ${rel.desc}`;

    return {
      score: Math.min(20, Math.max(5, score)),
      maxScore: 20, simTriNum, userTriNum, simTri, userTri, rel, desc1, desc2, compatDesc, totalSum,
    };
  }

  /* ===== SECTION 5: DÂN GIAN ===== */
  function scoreDanGian(digits) {
    const str = digits.join('');
    let score = 0;
    const items = [];

    // Ending digit
    const last = digits[digits.length - 1];
    if ([8].includes(last))  { score += 6; items.push({ text:`Đuôi số ${last} – Phát tài, đại lộc`, good:true }); }
    else if ([6,9].includes(last)) { score += 4; items.push({ text:`Đuôi số ${last} – May mắn, thành công`, good:true }); }
    else if ([3,7].includes(last)) { score += 2; items.push({ text:`Đuôi số ${last} – Tương đối tốt`, good:true }); }
    else if ([4,0].includes(last)) { score -= 3; items.push({ text:`Đuôi số ${last} – Kém may mắn`, good:false }); }

    // Lucky combos
    [['888','Tam Bát Đại Phát',8],['99','Trường Thọ Viên Mãn',5],['88','Song Phát',4],
     ['68','Lộc Phát',4],['86','Phát Lộc',4],['168','Nhất Lộc Bát',5],
     ['99','Trường Cửu',3],['66','Lộc Lộc',3],['39','Tam Cửu',2]].forEach(([pat, name, pts]) => {
      if (str.includes(pat)) { score += pts; items.push({ text:`${pat}: ${name}`, good:true }); }
    });

    // Unlucky
    [['4','Số tử',3],['13','Thập tam',2]].forEach(([pat, name, pts]) => {
      const cnt = (str.match(new RegExp(pat,'g'))||[]).length;
      if (cnt > 0) { score -= pts * cnt; items.push({ text:`${pat}: ${name} (×${cnt})`, good:false }); }
    });

    // Repeat digits bonus
    const maxRepeat = Math.max(...Object.values(digits.reduce((a,d)=>{a[d]=(a[d]||0)+1;return a;},{})));
    if (maxRepeat >= 5)      { score += 8; items.push({ text:`${maxRepeat} chữ số giống nhau – Cực Quý`, good:true }); }
    else if (maxRepeat === 4){ score += 5; items.push({ text:'Tứ Quý – Rất đẹp',   good:true }); }
    else if (maxRepeat === 3){ score += 2; items.push({ text:'Tam Quý – Khá đẹp',  good:true }); }

    score = Math.min(15, Math.max(0, score));
    const verdict = score >= 12 ? 'Rất tốt' : score >= 8 ? 'Tốt' : score >= 5 ? 'Khá' : 'Trung bình';
    return { score, maxScore:15, items, verdict };
  }

  /* ===== MASTER SCORE ===== */
  function scoreSim(simNum, opts = {}) {
    const { year = 1990, month = 1, day = 1, gender = 'nam' } = opts;
    const digits = getDigits(simNum);
    const birth  = getBirthInfo(year, month, day);
    const loShu  = getPersonalLoShu(year, gender);

    const s1 = scoreAmDuong(digits);
    const s2 = scoreNguHanh(digits, birth.element);
    const s3 = scoreCuuTinh(digits, loShu);
    const s4 = scoreBatQua(digits, loShu);
    const s5 = scoreDanGian(digits);

    const total = s1.score + s2.score + s3.score + s4.score + s5.score;
    // max = 20+25+20+20+15 = 100

    let verdict, verdictCls, verdictDesc;
    if (total >= 80) {
      verdict = 'Đại Cát ✨'; verdictCls = 'dai-cat';
      verdictDesc = 'Điểm phong thủy xuất sắc – Sim rất phù hợp với bạn, mang lại tài lộc và thành công.';
    } else if (total >= 65) {
      verdict = 'Cát Tường 🌟'; verdictCls = 'cat';
      verdictDesc = 'Điểm phong thủy tốt – Sim phù hợp với bạn, thuận lợi trong công việc và cuộc sống.';
    } else if (total >= 45) {
      verdict = 'Bình Hòa ⚖️'; verdictCls = 'binh';
      verdictDesc = 'Điểm phong thủy trung bình – Sim tương đối phù hợp, không có tác động đặc biệt.';
    } else {
      verdict = 'Hung Sát ⚠️'; verdictCls = 'hung';
      verdictDesc = 'Điểm phong thủy thấp – Sim không phù hợp với bạn, nên cân nhắc lựa chọn khác.';
    }

    return { simNum, digits, birth, loShu, total, verdict, verdictCls, verdictDesc,
      sections: { s1, s2, s3, s4, s5 } };
  }

  /* ===== FIND COMPATIBLE SIMS ===== */
  function findCompatibleSims(year, month, day, gender, options = {}) {
    if (typeof SIM_DATA === 'undefined') return [];
    const results = SIM_DATA.map(sim => {
      const pt = scoreSim(sim.num, { year, month, day, gender });
      return { ...sim, ptScore: pt.total, ptVerdict: pt.verdict, ptCls: pt.verdictCls,
               ptSection2: pt.sections.s2 };
    });

    let filtered = results;
    if (options.element) filtered = filtered.filter(s => s.ptSection2.simEl === options.element);
    if (options.net)     filtered = filtered.filter(s => s.net === options.net);
    if (options.maxPrice) filtered = filtered.filter(s => s.price <= options.maxPrice);

    return filtered.sort((a, b) => b.ptScore - a.ptScore);
  }

  /* ===== QUICK SIM BEAUTY SCORE (no birth info) ===== */
  function simBeautyScore(simNum) {
    const digits = getDigits(simNum);
    const s5     = scoreDanGian(digits);
    const freq   = digits.reduce((a,d)=>{a[d]=(a[d]||0)+1;return a;}, {});
    const maxRep = Math.max(...Object.values(freq));
    let beauty = s5.score * 2;
    if (maxRep >= 5) beauty += 30;
    else if (maxRep >= 4) beauty += 20;
    else if (maxRep >= 3) beauty += 10;
    return Math.min(100, beauty);
  }

  /* ===== PUBLIC API ===== */
  global.PT = {
    // Birth helpers
    getBirthInfo,
    getPersonalLoShu,

    // Scoring
    scoreSim,
    scoreAmDuong,
    scoreNguHanh,
    scoreCuuTinh,
    scoreBatQua,
    scoreDanGian,
    simBeautyScore,

    // Finder
    findCompatibleSims,

    // Data
    EL_VI, EL_CLR, DIGIT_EL, SINH, KHAC, TRIGRAMS,
    GIỜ_CHI, CHI_ORDER, CHI_SLUG, CHI_ANIMALS, CHI_ICONS,
    CAN_ORDER, CAN_ELEMENT,

    // Utilities
    digitalRoot,
    getDigits,
  };

})(window);

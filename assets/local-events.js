// Jeonpo uses the Cheongnyangni schedule. Register major Busan festivals with
// organizer-confirmed hours and prior attendance, ordered by visitors per operating day.
// 2025 attendance reported in the 2026 festival plans: https://festival.kbizin.com/region/busan/12
// Hours and end dates below use the current organizer notices, not those preliminary plans.
(() => {
  'use strict';
  const labels = (ko,en,ja,zh,tw) => ({ko,en,ja,zh,tw});
  const daily = (visitors,days) => Math.round(visitors / days);
  const lights = labels('빛 축제','Light festival','光の祭典','灯光节','燈光節');
  const events = [
    {
      // Nov 29–Jan 18, 51 days. https://www.busan.com/view/newsunicollvill/view.php?code=2026020313474829818
      id:'haeundae', dailyVisitors:daily(3694700,51), start:'2026-11-28', end:'2027-01-10',
      title:labels('해운대 빛축제','Haeundae Light Festival','海雲台光祭り','海云台灯光节','海雲臺燈光節'),
      category:lights,
      venue:labels('해운대해수욕장','Haeundae Beach','海雲台海水浴場','海云台海水浴场','海雲臺海水浴場'),
      note:labels('구남로에서 백사장까지 이어지는 빛의 바다','Glowing sea sculptures from Gunam-ro to the sand','亀南路から砂浜まで続く海のイルミネーション','从龟南路延伸至沙滩的海洋灯饰','從龜南路延伸至沙灘的海洋燈飾'),
      destination:'해운대해수욕장',coordinates:'129.160284,35.159107',
      url:'https://www.visitbusan.net/schedule/view.do?boardId=BBS_0000009&dataSid=6503&menuCd=DOM_000000204012000000',
      sessions:() => [['18:00','23:00']]
    },
    {
      // Dec 5–Feb 22, 80 days. https://www.visitbusan.net/schedule/view.do?boardId=BBS_0000009&dataSid=5014&menuCd=DOM_000000204012000000
      id:'gwangbok', dailyVisitors:daily(3105500,80), start:'2026-12-04', end:'2027-01-31',
      title:labels('광복로 겨울빛 트리축제','Gwangbok-ro Tree Festival','光復路冬のツリー祭り','光复路冬日圣诞树节','光復路冬季聖誕樹節'),
      category:lights,
      venue:labels('광복로·광복중앙로','Gwangbok-ro & Gwangbokjungang-ro','光復路・光復中央路','光复路与光复中央路','光復路與光復中央路'),
      note:labels('대형 트리와 골목을 수놓은 조명','A giant Christmas tree and illuminated streets','大きなツリーと街路を彩る光','巨型圣诞树与街巷灯饰','巨型聖誕樹與街巷燈飾'),
      destination:'광복로 45',coordinates:'129.031304,35.099287',
      url:'https://www.visitbusan.net/schedule/view.do?boardId=BBS_0000009&dataSid=6505&menuCd=DOM_000000204012000000',
      sessions:() => [['17:30','22:30']]
    },
    {
      // 450,000 guests over 20 operating days. https://www.newsis.com/view/NISX20251230_0003459827
      id:'village', dailyVisitors:daily(450000,20), start:'2026-11-26', end:'2026-12-25',
      title:labels('크리스마스 빌리지 부산','Christmas Village Busan','クリスマスビレッジ釜山','釜山圣诞村','釜山聖誕村'),
      category:labels('겨울 마켓','Winter market','冬のマーケット','冬日市集','冬季市集'),
      fee:labels('유료','Paid','有料','收费','收費'),
      venue:labels('영화의전당 야외광장','Busan Cinema Center plaza','映画の殿堂 屋外広場','电影殿堂户外广场','電影殿堂戶外廣場'),
      note:labels('산타 마을과 눈 내리는 트리 광장','Santa’s village and a snowy tree plaza','サンタの村と雪が舞うツリー広場','圣诞村和飘雪的圣诞树广场','聖誕村與飄雪的聖誕樹廣場'),
      destination:'영화의전당',coordinates:'129.127195,35.171178',
      url:'https://www.visitbusan.net/kr/index.do?lang_cd=ko&menuCd=DOM_000000202002001000&uc_seq=3082',
      sessions(date,day) {
        if (date < '2026-12-21' && day >= 1 && day <= 3) return [];
        const early = day === 6 || day === 0 || date >= '2026-12-24';
        return [[early ? '11:00' : '16:00','22:00']];
      }
    },
    {
      // Dec 19–Feb 1, 45 days. https://www.dongnae.go.kr/index.dongnae?menuCd=DOM_000000403007000000
      id:'oncheon', dailyVisitors:daily(341700,45), start:'2026-12-18', end:'2027-02-10',
      title:labels('온천천 빛 축제','Oncheoncheon Light Festival','温泉川光祭り','温泉川灯光节','溫泉川燈光節'),
      category:lights,
      venue:labels('동래역 4번 출구 아래','Below Dongnae Station Exit 4','東莱駅4番出口の下','东莱站4号出口下方','東萊站4號出口下方'),
      note:labels('수안초등학교까지 이어지는 1.1km 빛 산책길','A 1.1 km light walk to Suan Elementary School','寿安小学校まで続く約1.1kmの光の散歩道','沿河灯光步道长约1.1公里，延伸至寿安小学','沿河燈光步道長約1.1公里，延伸至壽安國小'),
      destination:'동래역 4번 출구',coordinates:'129.078909,35.205491',
      url:'https://www.dongnae.go.kr/tour/index.dongnae?menuCd=DOM_000000403007000000',
      sessions:() => [['17:00','23:00']]
    },
    {
      // A single night. https://www.busan.go.kr/eng/bsevents/1766347
      id:'yongdusan', dailyVisitors:daily(8000,1), start:'2026-12-31', end:'2027-01-01',
      title:labels('부산 시민의 종 타종행사','Busan New Year’s Bell','釜山市民の鐘・除夜の鐘','釜山市民之钟跨年仪式','釜山市民之鐘跨年儀式'),
      category:labels('새해맞이','New Year’s Eve','年越し','迎新年','迎新年'),
      venue:labels('용두산공원','Yongdusan Park','龍頭山公園','龙头山公园','龍頭山公園'),
      note:labels('새해 카운트다운과 자정 타종','Countdown and bell ringing at midnight','カウントダウンと午前0時の鐘','跨年倒计时与午夜敲钟','跨年倒數與午夜敲鐘'),
      destination:'용두산공원',coordinates:'129.032405,35.100831',
      url:'https://bfo.or.kr/event/57',
      sessions:date => date === '2026-12-31' ? [['23:00','00:30']] : []
    }
  ].sort((a,b) => b.dailyVisitors - a.dailyVisitors);

  // Include an overnight show until it ends. A closed event keeps its rank with its next date.
  function schedule(now = Date.now()) {
    const kst = new Date(now + 9 * 3600000);
    const stamp = kst.toISOString().slice(0,16);
    const today = stamp.slice(0,10);
    const cards = [];
    for (const event of events) {
      if (today < event.start) continue;
      for (const offset of [-1,0,1]) {
        const day = new Date(kst.getTime() + offset * 86400000);
        const date = day.toISOString().slice(0,10);
        if (date < event.start || date > event.end) continue;
        const nextDay = new Date(day.getTime()+86400000).toISOString().slice(0,10);
        const sessions = event.sessions(date,day.getUTCDay()).map(([open,close,note]) => ({
          open,close,note,closeDate: close < open ? nextDay : date
        })).filter(s => s.closeDate + 'T' + s.close > stamp);
        if (!sessions.length) continue;
        cards.push({...event,date,offset,sessions,note:sessions[0].note || event.note});
        break;
      }
    }
    return cards;
  }
  window.extayEvents = {schedule};
})();

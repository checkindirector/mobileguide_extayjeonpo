// Used by the static landing page and the five-language mobile guide.
(() => {
  const D=window.EXTAY, L=D.L;
  const title=L('예약 전, 궁금한 것들.','Before you book','ご予約の前に','预订前常见问题','預訂前常見問題');
  const items=[
    [
      L('최대 몇 명까지 머물 수 있나요?','How many guests can stay?','最大何名まで泊まれますか？','最多可入住多少人？','最多可入住多少人？'),
      L('익스테이 전포는 한 팀당 최대 10명까지 머물 수 있어요. 9~10명이 방문한다면 예약 전에 호스트에게 추가 침구 구성을 확인해 주세요.',
        'EXTAY JEONPO hosts one group of up to 10. For 9 or 10 guests, check the bedding arrangements with the host before booking.',
        '一組最大10名まで宿泊できます。9〜10名の場合は予約前に追加寝具についてホストにご確認ください。',
        '每次接待一组客人，最多10人。9至10人入住时，请在预订前向房东确认额外寝具安排。',
        '每次接待一組旅客，最多10人。9至10人入住時，請在預訂前向房東確認額外寢具安排。')
    ],
    [
      L('침실과 침대는 어떻게 구성되어 있나요?','How many bedrooms and beds are there?','寝室とベッドはいくつありますか？','卧室和床位如何安排？','臥室和床位如何安排？'),
      L('침실 2개에 퀸 베드가 2개씩, 모두 4개 있어요. 8명이 오시면 침실마다 4명씩, 침대 하나에 2명씩 사용할 수 있습니다.',
        'Each of the two bedrooms has two queen beds, four in total. Eight guests can sleep four per room, two per bed.',
        '寝室は2室あり、各室にクイーンベッドが2台ずつ、計4台あります。8名なら各室4名、ベッド1台につき2名でご利用いただけます。',
        '两间卧室各有2张大床，共4张。8人入住时，每间住4人，每张床睡2人。',
        '兩間臥室各有2張雙人床，共4張。8人入住時，每間住4人，每張床睡2人。')
    ],
    [
      L('다른 투숙객과 공간을 공유하나요?','Do we share the space with other guests?','他の宿泊者と共用する場所はありますか？','需要与其他房客共用空间吗？','需要與其他房客共用空間嗎？'),
      L('한 번에 한 팀만 한 층 전체를 사용합니다. 거실과 다이닝, 주방, 침실, 욕실 2개와 테라스 모두 일행만 이용해요.',
        'The entire floor is private to your group, including the living and dining areas, kitchen, bedrooms, two bathrooms and terrace.',
        'ワンフロアを一組で貸し切れます。リビング、ダイニング、キッチン、寝室、浴室2室、テラスはすべて専用です。',
        '整层空间由您和同行人独享，包括客厅、餐厅、厨房、卧室、两间浴室及露台。',
        '整層空間由您和同行旅伴獨享，包括客廳、餐廳、廚房、臥室、兩間浴室及露臺。')
    ],
    [
      L('지하철역에서 얼마나 걸리나요?','How far is the metro station?','最寄りの地下鉄駅から徒歩何分ですか？','从地铁站步行要多久？','從地鐵站步行要多久？'),
      L('부산 도시철도 1호선 부전역 2번 출구에서 약 450m 거리예요. 익스테이 전포까지 걸어서 5~8분 정도 걸립니다.',
        'EXTAY JEONPO is about 450 m from Exit 2 of Bujeon Station on Busan Metro Line 1, a 5–8 minute walk.',
        '釜山地下鉄1号線の釜田駅2番出口から約450m、徒歩5〜8分です。',
        '从釜山地铁1号线釜田站2号出口步行约450米，约需5至8分钟。',
        '從釜山地鐵1號線釜田站2號出口步行約450公尺，約需5至8分鐘。')
    ],
    [
      L('주차장과 엘리베이터가 있나요?','Is there parking or an elevator?','駐車場とエレベーターはありますか？','有停车场和电梯吗？','有停車場和電梯嗎？'),
      L('숙소는 엘리베이터가 없는 건물 5층에 있습니다. 건물 내 주차가 불가하니 바로 옆 명성주차장 등 인근 유료 주차장을 이용해 주세요.',
        'The stay is on the fifth floor with stairs only. There is no on-site parking. Myeongseong Parking next door is a paid option.',
        'エレベーターのない建物の5階です。敷地内に駐車場はありません。隣の명성주차장など近隣の有料駐車場をご利用ください。',
        '住宿位于5楼，没有电梯。楼内无法停车，可使用旁边的명성주차장等收费停车场。',
        '住宿位於5樓，沒有電梯。樓內無法停車，可使用旁邊的명성주차장等收費停車場。')
    ],
    [
      L('숙소에서 요리할 수 있나요?','Can we cook during our stay?','料理はできますか？','可以做饭吗？','可以開伙嗎？'),
      D.faqs[4].a
    ],
    [
      L('체크인 전후에 짐을 맡길 수 있나요?','Can we store bags before check-in or after checkout?','チェックイン前やチェックアウト後に荷物を預けられますか？','入住前或退房后能寄存行李吗？','入住前或退房後能寄放行李嗎？'),
      L('체크인 전과 체크아웃 후에 1층 계단 옆 보관소를 무료로 이용할 수 있어요. 5층까지 짐 운반이 필요하다면 3일 전까지 호스트에게 요금과 가능 여부를 문의해 주세요.',
        'Free storage is available beside the ground-floor stairs before check-in and after checkout. Ask the host at least 3 days ahead about fees and availability for carrying bags upstairs.',
        'チェックイン前とチェックアウト後、1階階段横で無料で保管できます。5階への運搬をご希望の場合、3日前までに料金と空き状況をホストにご確認ください。',
        '入住前和退房后可在1楼楼梯旁免费存放行李。需要搬至5楼时，请至少提前3天询问房东费用和可用时间。',
        '入住前和退房後可在1樓樓梯旁免費寄放行李。需要搬至5樓時，請至少提前3天詢問房東費用和可用時間。')
    ]
  ].map(([q,a])=>({q,a}));
  D.bookingQuestions=items;
  D.bookingSchema=(lang='ko')=>({
    '@context':'https://schema.org','@type':'FAQPage',
    inLanguage:({zh:'zh-CN',tw:'zh-TW'})[lang]||lang,
    mainEntity:items.map(({q,a})=>({
      '@type':'Question',name:q[lang],acceptedAnswer:{'@type':'Answer',text:a[lang]}
    }))
  });
  D.renderBookingQuestions=(lang='ko')=>{
    const copy=v=>v[lang].replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    return `<section id="before-booking" class="booking-questions section" tabindex="-1" aria-labelledby="before-title">
      <p class="eyebrow">BEFORE YOU BOOK</p>
      <h2 id="before-title">${copy(title)}</h2>
      <div class="booking-answers">${items.map(({q,a})=>`
        <details name="booking-questions"><summary>${copy(q)}</summary><p>${copy(a)}</p></details>`).join('')}
      </div>
    </section>`;
  };
})();

/* Guest diagrams follow the supplied property photos and verified manufacturer materials. */
(() => {
  const D=window.EXTAY,L=D.L,cards=D.guides.appliances.cards;
  const find=id=>cards.find(c=>c.id===id);
  const link=(url,title)=>({url,title});
  Object.assign(D.ui,{
    illustratedGuide:L('사진과 그림으로 보는 사용법','A visual guide to using it','写真と図で見る使い方','图解使用方法','圖解使用方法'),
    guidePrevious:L('이전 안내 그림','Previous guide image','前の案内図','上一张图解','上一張圖解'),
    guideNext:L('다음 안내 그림','Next guide image','次の案内図','下一张图解','下一張圖解'),
    guidePage:L('안내 그림','Guide image','案内図','图解','圖解'),
    guidePhoto:L('숙소에 설치된 기기 · 리모컨','The installed device or remote','宿の機器・リモコン','住宿内的设备与遥控器','住宿內的設備與遙控器'),
    guideDiagram:L('한눈에 보는 기본 조작','Basic controls at a glance','基本操作をひと目で','基本操作一览','基本操作一覽'),
    guideEssentials:L('그림으로 기억해요','Illustrated essentials','図で覚えるポイント','图解要点','圖解重點'),
    guideManualFigure:L('공식 사용설명서 · 조작 그림','Control diagram from the official manual','公式説明書の操作図','官方说明书操作图','官方說明書操作圖'),
    guideCaution:L('사용 전 확인해 주세요','Before you use it','ご使用前にご確認を','使用前请确认','使用前請確認'),
    photoCredits:L('사진 출처','Photo credits','写真の出典','图片来源','圖片來源'),
    photoLicense:L('부산관광아카이브의 공공누리 제1유형 사진입니다. 원본 비율과 색을 유지해 크기와 파일 형식을 조정했습니다.','Busan Tourism Archive photographs under KOGL Type 1. Resized and converted with original proportions and colors preserved.','釜山観光アーカイブのKOGL第1類型の写真です。比率・色を保ってサイズと形式を変更しました。','釜山观光档案馆KOGL第1类授权照片，保留原始比例与色彩，仅调整尺寸和格式。','釜山觀光檔案館KOGL第1類授權照片，保留原始比例與色彩，僅調整尺寸和格式。')
  });
  find('living-ac').links=[link('https://www.samsungsvc.co.kr/solution/189484',L('삼성 시스템 에어컨 조작 안내','Samsung system AC controls','Samsungシステムエアコンの操作','三星中央空调操作指南','三星中央冷氣操作指南'))];
  find('bedroom-ac').links=[];
  const fan=find('fan');fan.model='DAYON REMOTE';fan.image=55;
  fan.steps=[
    ...fan.steps.slice(0,2),
    L('조명만 켜거나 끌 때는 ‘조명ON/OFF’를 누릅니다.','Press the light ON/OFF button to toggle only the light.','照明だけを操作するには照明ON/OFFを押します。','仅开关灯光时，按照明 ON/OFF 键。','僅開關燈光時，按照明 ON/OFF 鍵。'),
    L('팬과 조명을 함께 끄려면 ‘전체종료’를 누릅니다.','Press 전체종료 to turn off both the fan and the light.','ファンと照明を両方消すには「전체종료」を押します。','同时关闭吊扇和灯光时，按“전체종료”。','同時關閉吊扇和燈光時，按「전체종료」。')
  ];
  find('floor').links=[link('https://m.dwene.com/kihyun/th/DW-UTH__170.pdf',L('우리엘 UTH-170 사용설명서 PDF','Uriel UTH-170 manual PDF','Uriel UTH-170取扱説明書PDF','Uriel UTH-170说明书PDF','Uriel UTH-170說明書PDF'))];
  find('floor').location=L('거실 소파 옆 가림막 뒤 하단 벽 · 침실 1·2 전등 스위치 옆','Low on the wall behind the partition beside the sofa; beside each bedroom light switch','ソファ横の仕切り裏の壁下部・各寝室の照明スイッチ横','客厅沙发旁隔板后的墙面下方；卧室灯开关旁','客廳沙發旁隔板後的牆面下方；臥室燈開關旁');
  const tv=find('tv');tv.title=L('거실 스마트 TV','Living-room smart TV','リビングのスマートTV','客厅智能电视','客廳智慧電視');tv.model='SAMSUNG 65TU7000';tv.image=55;tv.location=L('거실','Living room','リビング','客厅','客廳');
  tv.text=L('사진 왼쪽의 검정 삼성 리모컨을 사용하세요. 별도 셋톱박스 없이 TV의 앱으로 시청합니다.','Use the black Samsung remote on the left. Watch through the TV apps; there is no separate set-top box.','写真左の黒いSamsungリモコンを使います。別のセットトップボックスはなく、TVのアプリで視聴します。','使用照片左侧黑色三星遥控器。无独立机顶盒，通过电视应用观看。','使用照片左側黑色三星遙控器。無獨立機上盒，透過電視應用程式觀看。');
  tv.steps=[L('상단 전원 버튼으로 TV를 켭니다.','Press the top power button.','上部の電源ボタンで入れます。','按顶部电源键开机。','按頂部電源鍵開機。'),L('Netflix 버튼을 누르거나 집 모양 홈 버튼에서 앱을 고릅니다.','Press Netflix, or choose an app from the house-shaped Home button.','Netflixボタン、または家のマークのホームからアプリを選びます。','按Netflix键，或按房子图标主页键选择应用。','按Netflix鍵，或按房子圖示首頁鍵選擇應用程式。'),L('방향 버튼과 가운데 확인 버튼으로 선택합니다. 개인 계정은 퇴실 전 로그아웃해 주세요.','Use the directional ring and center button. Log out of personal accounts before checkout.','方向・中央ボタンで選択。個人アカウントは退室前にログアウトを。','用方向键与中间确认键选择，退房前退出个人账号。','用方向鍵與中間確認鍵選擇，退房前登出個人帳號。')];
  tv.links=[link('https://downloadcenter.samsung.com/content/UM/202411/20241106110835014/KT2ATSCT-2.5.0_EM_KANTS_USA_ENG-US_241105.0.pdf',L('삼성 TU7000 시리즈 e-Manual PDF','Samsung TU7000 series e-Manual PDF','Samsung TU7000シリーズ e-Manual PDF','三星 TU7000 系列电子说明书 PDF','三星 TU7000 系列電子說明書 PDF'))];
  cards.splice(cards.indexOf(tv)+1,0,{id:'mobile-tv',title:L('침실 이동형 TV','Bedroom movable TV','寝室の移動型TV','卧室移动电视','臥室移動電視'),model:'WIDEVU GTWV320HD11',location:L('침실','Bedroom','寝室','卧室','臥室'),image:56,text:L('흰색 리모컨을 사용합니다. 화면은 전원선을 연결한 상태로 이용하고, 이동할 때는 바퀴와 전원선을 함께 확인해 주세요.','Use the white remote. Keep the TV connected to power and check the wheels and cable before moving it.','白いリモコンを使用。電源に接続し、移動時はキャスターとコードを確認してください。','使用白色遥控器。需连接电源，移动时注意轮子与电源线。','使用白色遙控器。需連接電源，移動時注意輪子與電源線。'),steps:[L('맨 위 빨간 전원 버튼으로 켭니다.','Press the red power button at the top.','上の赤い電源ボタンで入れます。','按顶部红色电源键开机。','按頂部紅色電源鍵開機。'),L('아래쪽 Netflix 또는 YouTube 전용 버튼을 누릅니다.','Press the Netflix or YouTube shortcut near the bottom.','下部のNetflixまたはYouTube専用ボタンを押します。','按下方Netflix或YouTube快捷键。','按下方Netflix或YouTube快捷鍵。'),L('집 모양 홈 버튼과 방향·확인 버튼으로 다른 앱을 고릅니다. 개인 계정은 퇴실 전 로그아웃해 주세요.','Use Home and the direction/OK buttons for other apps. Log out of personal accounts before checkout.','ホーム・方向・確認ボタンで他のアプリへ。退室前に個人アカウントをログアウトしてください。','用主页、方向与确认键选择其他应用，退房前退出个人账号。','用首頁、方向與確認鍵選擇其他應用程式，退房前登出個人帳號。')],links:[link('https://widevu.co.kr/product/와이드뷰-32인치-hd-화이트색상-구글-스마트-tv-gtwv320hd11-단품/77/',L('와이드뷰 공식 제품 안내','WIDEVU official product guide','WIDEVU公式製品ガイド','WIDEVU官方产品指南','WIDEVU官方產品指南'))]});
  const coffee={id:'coffee',title:L('캡슐 커피머신','Capsule coffee machine','カプセルコーヒーマシン','胶囊咖啡机','膠囊咖啡機'),model:'NESPRESSO ESSENZA MINI C30',location:L('주방','Kitchen','キッチン','厨房','廚房'),image:null,text:L('네스프레소 오리지널 규격 캡슐만 사용하며 버츄오 캡슐은 맞지 않습니다.','Use Nespresso Original-compatible capsules, not Vertuo.','ネスプレッソ・オリジナル規格のカプセルを使い、ヴァーチュオは使えません。','仅用Nespresso Original规格胶囊，不兼容Vertuo。','僅用Nespresso Original規格膠囊，不相容Vertuo。'),steps:[L('물통에 깨끗한 음용수를 채워 장착하고, 배출구 아래에 컵을 놓습니다.','Fill and fit the tank with fresh drinking water; place a cup under the outlet.','タンクに新しい飲料水を入れて装着し、抽出口にカップを置きます。','水箱加新鲜饮用水并装好，出口下放杯子。','水箱加新鮮飲用水並裝好，出口下放杯子。'),L('컵 버튼 중 하나를 눌러 켭니다. 불빛이 깜빡이는 동안 예열되고, 계속 켜지면 준비 완료입니다.','Press either cup button. Blinking means heating; a steady light means ready.','どちらかのカップボタンで電源を入れます。点滅は予熱、点灯で準備完了です。','按任一杯键开机。闪烁为预热，常亮即准备完成。','按任一杯鍵開機。閃爍為預熱，恆亮即準備完成。'),L('레버를 올려 캡슐 1개를 넣은 뒤 끝까지 닫습니다.','Lift the lever, insert one capsule and close it fully.','レバーを上げてカプセルを1個入れ、しっかり閉じます。','抬起手柄放入一颗胶囊，再完全合上。','抬起手把放入一顆膠囊，再完全合上。'),L('작은 컵(에스프레소 약 40mL) 또는 큰 컵(룽고 약 110mL)을 짧게 눌러 추출합니다. 중간에 멈추려면 같은 버튼을 다시 누릅니다.','Briefly press Espresso (about 40 mL) or Lungo (about 110 mL). Press again to stop early.','小カップ（約40mL）か大カップ（約110mL）を短く押して抽出。途中で止めるにはもう一度押します。','短按小杯约40mL或大杯约110mL萃取，再按可提前停止。','短按小杯約40mL或大杯約110mL萃取，再按可提前停止。'),L('추출이 완전히 끝난 뒤 레버를 올렸다 내려 사용한 캡슐을 배출하고, 컵 받침의 물을 정리합니다.','After extraction stops completely, lift and close the lever to eject the capsule and empty the drip tray if needed.','抽出が完全に止まってからレバーを開閉してカプセルを落とし、トレイの水を片付けます。','萃取完全结束后开合手柄排出胶囊，并清理接水盘。','萃取完全結束後開合手把排出膠囊，並清理接水盤。')],caution:L('추출 중에는 레버를 열지 마세요. 버튼을 길게 누르면 추출량 설정이 바뀔 수 있으니 짧게 눌러주세요. 캡슐이 걸렸다면 억지로 빼지 말고 호스트에게 문의해 주세요.','Keep the lever closed during extraction. Use a short press; holding a button can reprogram the volume. Ask the host if a capsule jams.','抽出中はレバーを開けず、ボタンは短く押してください。長押しで量設定が変わることがあります。詰まったら無理に取らずホストへ。','萃取中勿开手柄。短按按钮，长按可能改变杯量。胶囊卡住请联系房东，勿强行取出。','萃取中勿開手把。短按按鈕，長按可能改變杯量。膠囊卡住請聯絡房東，勿強行取出。'),links:[link('https://www.nespresso.com/shared_res/manuals/originalline/ORIGINAL_MANUAL(integrated).pdf',L('네스프레소 공식 사용설명서 PDF','Nespresso official manual PDF','Nespresso公式説明書PDF','Nespresso官方说明书PDF','Nespresso官方說明書PDF'))]};
  cards.splice(cards.indexOf(find('water')),0,coffee);
  const water=find('water');water.model='KYOWON WELLS WQ652NWR';water.text=L('이 기기는 냉수·정수 전용입니다. 뜨거운 물이 필요하면 전기포트를 이용해 주세요.','This model provides cold and ambient filtered water only. Use the kettle for hot water.','冷水・常温の浄水専用です。お湯は電気ケトルをご利用ください。','本机仅提供冷水与常温净水，热水请用电热水壶。','本機僅提供冷水與常溫淨水，熱水請用電熱水壺。');
  water.steps=[L('컵을 출수구 아래에 놓습니다.','Place a cup under the outlet.','抽出口にカップを置きます。','在出水口下放杯子。','在出水口下放杯子。'),L('냉수 또는 정수를 고르고, 본체의 정량 선택(120·250·550mL)을 확인합니다.','Select cold or ambient water and check the portion setting (120, 250 or 550 mL).','冷水・浄水を選び、定量設定（120・250・550mL）を確認。','选择冷水或常温净水，确认120、250或550mL定量。','選擇冷水或常溫淨水，確認120、250或550mL定量。'),L('출수 버튼으로 받습니다. 컵이 차기 전에 멈추고, 출수가 끝난 뒤 컵을 꺼냅니다.','Dispense, stop before the cup fills, and remove it after the flow stops.','出水し、あふれる前に止めます。水が止まってからカップを取ります。','开始出水，杯满前停止，水流停止后再取杯。','開始出水，杯滿前停止，水流停止後再取杯。')];
  water.links=[link('https://kyowonwells.com/Product/Detail?grpIdx=1406&productIdx=966',L('웰스 WQ652 공식 제품·출수 안내','Wells WQ652 official information','Wells WQ652公式案内','Wells WQ652官方指南','Wells WQ652官方指南'))];
  const microwave=find('microwave');
  microwave.links=[link('https://www.11st.co.kr/products/4510020846',L('쿠잉 공식몰 · 다이얼 조작 안내','COOING official store · dial guide','COOING公式ストア・ダイヤル操作','COOING 官方店 · 旋钮指南','COOING 官方商店 · 旋鈕指南'))];
  microwave.steps[1]=L('아래쪽 POWER 다이얼로 출력을 맞춘 다음, 위쪽 TIME 다이얼로 시간을 설정합니다. 빈 상태로 작동하지 마세요.','Set the power with the lower POWER dial, then the time with the upper TIME dial. Do not run the microwave empty.','下のPOWERダイヤルで出力を、上のTIMEダイヤルで時間を設定します。空のまま作動させないでください。','先用下方 POWER 旋钮调功率，再用上方 TIME 旋钮设时间。请勿空载运行。','先用下方 POWER 旋鈕調功率，再用上方 TIME 旋鈕設時間。請勿空轉。');
  find('kettle').model='HUBIC · DUAL HAND DRIP';find('kettle').links=[];
  const washer=D.guides.laundry.cards.find(c=>c.id==='washer');washer.links=[link('https://gscs-b2c.lge.com/open/downloadFile?fileId=GPTVVT8wITxbHeWAQIOYsA',L('LG F9WTB 공식 설명서 PDF','LG F9WTB official manual PDF','LG F9WTB公式説明書PDF','LG F9WTB官方说明书PDF','LG F9WTB官方說明書PDF'))];
  const dryer=D.guides.laundry.cards.find(c=>c.id==='dryer');dryer.links=[link('https://downloadcenter.samsung.com/content/UM/202610/20261013140944003/OID64570_IB_DV8000CK_SimpleUX_KO_261006.pdf',L('삼성 DV20CB8600BW 공식 설명서 PDF','Samsung DV20CB8600BW official manual PDF','Samsung DV20CB8600BW公式説明書PDF','三星DV20CB8600BW官方说明书PDF','三星DV20CB8600BW官方說明書PDF'))];
  washer.steps[2]=L('문을 닫고 전원을 켠 뒤 코스를 고릅니다. 시작/일시정지 버튼을 1초간 눌러 세탁을 시작합니다.','Close the door, switch on and choose a cycle. Hold Start/Pause for one second.','ドアを閉め、電源を入れてコースを選び、スタート／一時停止を1秒押します。','关门开机，选择程序，再按住启动／暂停键一秒。','關門開機，選擇行程，再按住啟動／暫停鍵一秒。');
  dryer.steps[2]=L('의류를 넣고 문을 닫은 뒤 전원을 켭니다. 다이얼로 건조 코스를 고르고 동작/일시정지 버튼을 길게 누릅니다.','Load the dryer, close the door and turn it on. Select a cycle with the dial, then press and hold Start/Pause.','洗濯物を入れてドアを閉め、電源を入れます。ダイヤルでコースを選び、運転／一時停止を長押しします。','放入衣物，关门并开机。转动旋钮选择程序，长按启动／暂停键。','放入衣物，關門並開機。轉動旋鈕選擇行程，長按啟動／暫停鍵。');
  const key=(ko,en,ja,zh,tw)=>L(ko,en,ja,zh,tw);
  const power=key('전원 켜기·끄기','Power on / off','電源入・切','开启或关闭电源','開啟或關閉電源');
  D.deviceDiagrams={
    'living-ac':[power,key('모드 선택','Select mode','モード選択','选择模式','選擇模式'),key('온도 +/− · 바람 ∧/∨','Temperature +/− · fan ∧/∨','温度+/−・風量∧/∨','温度+/−・风量∧/∨','溫度+/−・風量∧/∨')],
    'bedroom-ac':[power,key('침실 전용 리모컨으로 운전 선택','Use that bedroom’s remote','寝室専用リモコンで運転選択','使用该卧室专用遥控器','使用該臥室專用遙控器'),key('온도와 풍량 조절','Adjust temperature and airflow','温度・風量調節','调整温度与风量','調整溫度與風量')],
    fan:[key('1–6 · 팬 속도 / 정지 · 팬 끄기','1–6: fan speed / 정지: stop fan','1～6：風速／정지：停止','1–6风速／정지停止风扇','1–6風速／정지停止風扇'),key('조명 ON/OFF','Light ON/OFF','照明ON/OFF','照明ON/OFF','照明ON/OFF'),key('전체종료 · 팬과 조명 함께 끄기','전체종료: turn everything off','전체종료：ファンと照明を切る','전체종료：关闭风扇和照明','전체종료：關閉風扇和照明')],
    floor:[power,key('왼쪽 ▼/▲ · 온도 조절','Left ▼/▲: temperature','左▼/▲：温度','左侧▼/▲：调温','左側▼/▲：調溫'),key('RUN 빨간불 · 가열 중','Red RUN light: heating','赤いRUN：加熱中','RUN红灯：加热中','RUN紅燈：加熱中')],
    tv:[power,key('홈 또는 Netflix','Home or Netflix','ホームまたはNetflix','主页或Netflix','首頁或Netflix'),key('방향·가운데 확인','Directions and center OK','方向・中央確認','方向与中间确认','方向與中間確認')],
    'mobile-tv':[power,key('Netflix · YouTube','Netflix · YouTube','Netflix・YouTube','Netflix・YouTube','Netflix・YouTube'),key('홈 · 방향 · 확인','Home · direction · OK','ホーム・方向・確認','主页・方向・确认','首頁・方向・確認')],
    hob:[key('전원 약 1초','Hold Power about 1 second','電源を約1秒','按电源约1秒','按電源約1秒'),key('화구 쪽 Highlight +/−','Zone Highlight +/−','火口側Highlight +/−','炉头Highlight +/−','爐口Highlight +/−'),key('종료 후 잔열 주의','Residual heat after use','使用後の余熱に注意','结束后注意余热','結束後注意餘熱')],
    coffee:[key('물통에 음용수','Drinking water in the tank','タンクに飲料水','水箱加饮用水','水箱加飲用水'),key('레버 · 오리지널 캡슐 1개','Lever · one Original capsule','レバー・Originalカプセル1個','手柄・一颗Original胶囊','手把・一顆Original膠囊'),key('작은 컵 40mL · 큰 컵 110mL','Small cup 40 mL · large cup 110 mL','小カップ40mL・大カップ110mL','小杯40mL・大杯110mL','小杯40mL・大杯110mL')],
    water:[key('냉수 또는 정수','Cold or ambient water','冷水または浄水','冷水或常温净水','冷水或常溫淨水'),key('120 · 250 · 550mL','120 · 250 · 550 mL','120・250・550mL','120・250・550mL','120・250・550mL'),key('출수 · 멈춤','Dispense · stop','出水・停止','出水・停止','出水・停止')],
    kettle:[key('물을 MAX 이하로','Water below MAX','水はMAX以下','水位低于MAX','水位低於MAX'),key('받침대에 올리고 전원 켜기','On the base, then power on','台に置いて電源を入れる','放上底座后开启电源','放上底座後開啟電源'),key('증기·뜨거운 본체 주의','Beware of steam and hot surfaces','蒸気・熱い本体に注意','小心蒸汽与发热机身','小心蒸氣與發熱機身')],
    'hot-water':[key('온수 방향으로 수도 열기','Turn the tap toward hot','お湯側へ蛇口を開ける','向热水方向打开水龙头','向熱水方向打開水龍頭'),key('찬물과 섞어 온도 조절','Mix with cold water','水と混ぜて温度調節','混合冷水调温','混合冷水調溫'),key('보일러 전원은 그대로','Leave the boiler power as set','ボイラー電源はそのまま','保持锅炉原有电源设置','保持鍋爐原有電源設定')],
    washer:[power,key('표준 또는 빠른 세탁 코스','Standard or quick wash','標準またはスピード洗濯','标准或快速洗涤','標準或快速洗滌'),key('시작/일시정지','Start / pause','開始・一時停止','开始／暂停','開始／暫停')],
    dryer:[power,key('다이얼로 건조 코스 선택','Select a cycle with the dial','ダイヤルで乾燥コース選択','旋钮选择烘干程序','旋鈕選擇烘乾程序'),key('동작/일시정지','Start / pause','運転・一時停止','启动／暂停','啟動／暫停')]
  };
  const manuals={
    hob:[
      ['controls',696,490,D.ui.guideManualFigure],
      ['start',1051,1302,L('전원 켜기 · 가열 시작','Power on · start heating','電源・加熱開始','开机 · 开始加热','開機 · 開始加熱')],
      ['heat',1051,1303,L('화력 조절 · 작동 종료','Adjust heat · turn off','火力調節・運転終了','调节火力 · 关机','調節火力 · 關機')]
    ],
    washer:[
      ['controls',1209,416,D.ui.guideManualFigure],
      ['start',1051,452,L('코스 선택 · 세탁 시작','Select a cycle · start washing','コース選択・洗濯開始','选程序 · 开始洗涤','選行程 · 開始洗滌')]
    ],
    dryer:[
      ['controls',1393,405,D.ui.guideManualFigure],
      ['start',1051,843,L('코스 선택 · 건조 시작','Select a cycle · start drying','コース選択・乾燥開始','选程序 · 开始烘干','選行程 · 開始烘乾')],
      ['filter',1051,1303,L('먼지 필터 꺼내기','Remove the lint filter','糸くずフィルターの取り外し','取出绒毛滤网','取出棉絮濾網')]
    ]
  };
  D.deviceMedia={};
  for(const c of [...cards,...D.guides.laundry.cards].filter(c=>c.id)){
    const slides=[];
    if(c.id==='coffee'){
      slides.push({file:'assets/images/guide-coffee-c30-line-illustration.webp',width:1128,height:752,illustration:true,showCaption:false,title:L('에센자 미니 C30 · 본체 일러스트','Essenza Mini C30 · machine illustration','エッセンサ ミニ C30・本体イラスト','Essenza Mini C30 · 机身插画','Essenza Mini C30 · 機身插畫')});
      const figures=[['overview',304,235,L('공식 설명서 · 에센자 미니 C30 구성','Official manual · Essenza Mini C30 overview','公式説明書・Essenza Mini C30の構成','官方说明书・Essenza Mini C30结构','官方說明書・Essenza Mini C30結構')],['capsule',98,115,L('레버를 올리고 캡슐 1개 넣기','Lift the lever and insert one capsule','レバーを上げてカプセルを1個入れる','抬起手柄放入一颗胶囊','抬起手把放入一顆膠囊')],['cup',94,115,L('레버를 닫고 컵 놓기','Close the lever and place a cup','レバーを閉じてカップを置く','合上手柄并放好杯子','合上手把並放好杯子')],['buttons',86,62,L('작은 컵 40mL · 큰 컵 110mL','Small cup 40 mL · large cup 110 mL','小カップ40mL・大カップ110mL','小杯40mL・大杯110mL','小杯40mL・大杯110mL')]];
      for(const [name,width,height,title] of figures)slides.push({file:`assets/images/manual-coffee-${name}.svg`,width,height,title,showCaption:name!=='overview',source:c.links[0].url,manual:true});
    }else if(manuals[c.id]){
      for(const [name,width,height,title] of manuals[c.id])slides.push({file:`assets/images/manual-${c.id}-${name}.webp`,width,height,title,showCaption:title!==D.ui.guideManualFigure,source:c.links[0].url,manual:true});
    }
    if(['tv','living-ac','fan'].includes(c.id)){
      const size={tv:[315,1170],'living-ac':[415,1040],fan:[395,845]}[c.id];
      slides.push({file:`assets/images/guide-${c.id}-actual.webp`,width:size[0],height:size[1],showCaption:false,title:D.ui.guidePhoto,keys:D.deviceDiagrams[c.id]});
      slides.push({photo:55,title:L('리모컨 구분 · 왼쪽 TV / 가운데 에어컨 / 오른쪽 팬','Remote identification · TV left / AC middle / fan right','リモコンの区別・左TV／中央エアコン／右ファン','遥控器区分・左电视／中空调／右吊扇','遙控器區分・左電視／中冷氣／右吊扇')});
    }
    else if(c.image!==null)slides.push({photo:c.image,showCaption:c.id==='bedroom-ac',title:D.ui.guidePhoto,keys:manuals[c.id]?undefined:D.deviceDiagrams[c.id]});
    if(c.id==='microwave')slides.push({photo:12,title:L('위쪽 TIME · 아래쪽 POWER','TIME above · POWER below','上段 TIME・下段 POWER','上方 TIME · 下方 POWER','上方 TIME · 下方 POWER')});
    if(c.id==='kettle')slides.push({file:'assets/images/guide-kettle-illustration.webp',width:1536,height:1024,illustration:true,showCaption:false,title:L('기본 사용 예시 · 안내 일러스트','Basic use · guide illustration','基本的な使い方・案内イラスト','基本使用示意图','基本使用示意圖'),keys:D.deviceDiagrams.kettle});
    if(c.id==='water')slides.push({file:'assets/images/guide-water-official.webp',width:1000,height:1000,showCaption:false,title:L('제조사 공식 제품 사진 · 출수 조작부','Official product image · dispensing controls','メーカー公式写真・出水操作部','厂商官方产品图・出水控制区','廠商官方產品圖・出水控制區'),source:c.links[0].url,keys:D.deviceDiagrams[c.id]});
    D.deviceMedia[c.id]=slides;
  }
  D.applianceUI={
    quick:L('자주 찾는 사용법','Common appliance tasks','よく使う設備の操作','常用设备操作','常用設備操作'),
    spaces:L('공간별 가전','Appliances by room','場所別の家電','按空间查看设备','依空間查看設備'),
    shortcuts:[
      {id:'living-ac',title:find('living-ac').title},
      {id:'bedroom-ac',title:find('bedroom-ac').title},
      {id:'floor',title:L('바닥난방 조절','Floor heating','床暖房を調整','调节地暖','調節地暖')},
      {id:'hot-water',title:find('hot-water').title}
    ],
    back:L('가전·시설 목록','All devices & facilities','機器・設備一覧','设备与设施列表','設備與設施列表'),
    return:L('목록으로 돌아가기','Back to the device list','一覧に戻る','返回设备列表','返回設備列表'),
    instructions:L('사용 순서','How to use it','使い方','使用步骤','使用步驟'),
    controlLabels:{
      'living-ac':L('에어컨 리모컨','AC remote','エアコンのリモコン','空调遥控器','空調遙控器'),
      'bedroom-ac':L('침실 에어컨 사진','Bedroom AC photo','寝室のエアコン写真','卧室空调照片','臥室空調照片'),
      floor:L('난방 조절기 버튼','Heating control buttons','床暖房の操作ボタン','地暖控制按钮','地暖控制按鈕'),
      coffee:L('작은 컵 · 큰 컵 버튼','Espresso & Lungo buttons','小カップ・大カップボタン','小杯・大杯按钮','小杯・大杯按鈕'),
      'hot-water':L('욕실 수전 손잡이','Bathroom tap handle','洗面台の水栓レバー','浴室龙头手柄','浴室龍頭把手')
    },
    model:L('기기 정보','Device information','機器情報','设备信息','設備資訊'),
    manual:L('공식 사용설명서','Official manual','公式取扱説明書','官方使用说明书','官方使用說明書'),
    manufacturer:L('제조사 조작 안내','Manufacturer’s guide','メーカーの操作ガイド','厂商操作指南','廠商操作指南'),
    stayGuide:L('숙소 사용 안내','Guide for this stay','宿での使い方','住宿使用指南','住宿使用指南'),
    swipe:L('좌우로 넘겨 보기','Swipe to browse','左右にスワイプ','左右滑动查看','左右滑動查看'),
    photos:L('실물 사진','Device photos','実物写真','实物照片','實物照片'),
    illustratedManual:L('일러스트와 공식 설명서','Illustration & official manual','イラストと公式説明書','插画与官方说明书','插畫與官方說明書'),
    source:L('제조사 자료','Manufacturer references','メーカー資料','厂商资料','廠商資料'),
    hobManualNote:L('숙소에서는 2구 조작부를 사용합니다. 실제 조작부는 아래 사진에서 확인하세요.','The stay has a two-zone hob. See the installed hob in the photo below.','宿では2口コンロを使います。実際の操作部は下の写真で確認できます。','住宿内使用双灶，请参看下方实物照片。','住宿內使用雙爐，請參看下方實物照片。'),
    support:L('작동이 어렵다면','Need help using it?','操作にお困りの場合','使用遇到问题？','使用遇到問題？')
  };
  D.applianceSpaces=[
    {
      id:'living',
      title:L('거실·침실','Living & bedrooms','リビング・寝室','客厅·卧室','客廳·臥室'),
      ids:['living-ac','bedroom-ac','fan','floor','tv','mobile-tv']
    },
    {
      id:'kitchen',
      title:L('주방','Kitchen','キッチン','厨房','廚房'),
      ids:['hob','microwave','coffee','water','kettle']
    },
    {
      id:'bathroom',
      title:L('욕실','Bathroom','浴室','浴室','浴室'),
      ids:['hot-water']
    }
  ];
  // One coordinate system for the inline and enlarged artwork. The 300-unit
  // canvas includes space for labels outside the photo. The image keeps its ratio.
  // frame = [left, top, image width, canvas height]
  // mark = [instruction number (0 for a name only), label, x, y, arrow tips, above]
  const plate=(crop,frame,...marks)=>({crop,frame,marks});
  D.controlWords={
    power:L('전원','Power','電源','电源','電源'),
    mode:L('모드','Mode','モード','模式','模式'),
    temp:L('온도','Temp','温度','温度','溫度'),
    wind:L('바람','Airflow','風量','风量','風量'),
    startFan:L('정방향','Fwd','正転','正转','正轉'),
    speed:L('세기','Speed','風量','风速','風速'),
    stop:L('정지','Stop','停止','停止','停止'),
    light:L('조명','Light','照明','照明','照明'),
    off:L('전체종료','All off','全停止','全关','全關'),
    home:L('홈','Home','ホーム','主页','首頁'),
    select:L('방향·확인','Select','決定','方向键','方向鍵'),
    netflix:'Netflix',youtube:'YouTube',tv:'TV',
    ac:L('에어컨','AC','エアコン','空调','冷氣'),
    fan:L('실링팬','Fan','ファン','吊扇','吊扇'),
    time:L('시간','Time','時間','时间','時間'),
    watt:L('출력','Power','出力','功率','功率'),
    handle:L('손잡이','Handle','レバー','把手','把手'),
    water:L('물 선택','Water','水選択','选水','選水'),
    amount:L('용량','Size','水量','水量','水量'),
    pour:L('출수','Pour','出水','出水','出水'),
    cup:L('컵','Cup','カップ','杯子','杯子'),
    tank:L('물통','Tank','タンク','水箱','水箱'),
    lever:L('레버','Lever','レバー','手柄','拉桿'),
    cups:L('컵 버튼','Cups','抽出','杯量键','杯量鍵'),
    base:L('받침대','Base','台座','底座','底座'),
    cycle:L('코스','Cycle','コース','程序','行程'),
    start:L('시작','Start','開始','开始','開始'),
    heat:L('화력','Heat','火力','火力','火力'),
    timer:L('타이머','Timer','タイマー','定时','定時')
  };
  D.applianceCatalog={
    'living-ac':{
      controls:plate([24,406,368,274],[18,63,264,336],
        [1,'power',76,39,[[76,80]],true],
        [2,'mode',219,39,[[219,83]],true],
        [3,'temp',76,291,[[76,245]]],
        [3,'wind',219,291,[[219,248]]]),
      controlAlt:L('거실 에어컨 리모컨. 1 전원, 2 모드, 3 온도 +/−와 바람.','Living-room AC remote. 1 Power, 2 Mode, 3 Temperature +/− and airflow.','リビングのエアコンリモコン。1 電源、2 モード、3 温度＋／−と風量。','客厅空调遥控器。1 电源，2 模式，3 温度加减和风量。','客廳冷氣遙控器。1 電源，2 模式，3 溫度加減和風量。')
    },
    'bedroom-ac':{controlCrop:[850,40,470,300]},
    fan:{
      controls:plate([25,59,345,590],[69,10,162,320],
        [1,'startFan',35,95,[[91,62]]],
        [1,'speed',35,246,[[87,246]]],
        [2,'stop',264,267,[[210,267]],true],
        [3,'light',264,31,[[215,31]]],
        [4,'off',38,26,[[91,30]]]),
      controlAlt:L('실링팬 리모컨. 1 정방향 바람과 속도 1–6, 2 정지, 3 조명 ON/OFF, 4 전체종료.','Ceiling fan remote. 1 Forward and speeds 1–6, 2 Stop, 3 Light ON/OFF, 4 All off.','シーリングファンのリモコン。1 正回転・風速1～6、2 停止、3 照明、4 全停止。','吊扇遥控器。1 正转与1–6档，2 停止，3 照明开关，4 全部关闭。','吊扇遙控器。1 正轉與1–6檔，2 停止，3 照明開關，4 全部關閉。')
    },
    tv:{
      controls:plate([24,18,270,650],[82,5,136,346],
        [1,'power',38,24,[[98,25]]],
        [2,'netflix',38,289,[[94,289]]],
        [2,'home',260,216,[[164,216]]],
        [3,'select',256,139,[[199,139]]]),
      controlAlt:L('거실 TV 리모컨. 1 전원, 2 홈 또는 Netflix, 3 원형 방향키와 가운데 확인.','Living-room TV remote. 1 Power, 2 Home or Netflix, 3 Direction ring and center OK.','リビングのTVリモコン。1 電源、2 ホームまたはNetflix、3 方向リングと中央の決定。','客厅电视遥控器。1 电源，2 主页或Netflix，3 方向环与中间确认键。','客廳電視遙控器。1 電源，2 主頁或Netflix，3 方向環與中央確認鍵。')
    },
    floor:{
      controls:plate([335,503,610,400],[0,0,300,266],
        [1,'power',232,222,[[232,178]]],
        [2,'temp',96,222,[[68,178],[124,178]]]),
      controlAlt:L('바닥난방 조절기. 1 오른쪽 전원, 2 왼쪽 온도 내림·올림 버튼.','Floor heating controller. 1 Power at the right, 2 Temperature down and up at the left.','床暖房の操作部。1 右の電源、2 左の温度を下げる・上げるボタン。','地暖控制面板。1 右侧电源，2 左侧降温与升温键。','地暖控制面板。1 右側電源，2 左側降溫與升溫鍵。'),
      location:L('소파 옆 가림막 뒤 · 침실 스위치 옆','Behind the sofa screen · by bedroom switches','ソファ横の仕切りの裏・寝室のスイッチ横','沙发旁隔板后方 · 卧室开关旁','沙發旁隔板後方 · 臥室開關旁')
    },
    'mobile-tv':{
      controls:plate([501,125,360,1170],[94,6,112,380],
        [1,'power',40,28,[[107,28]]],
        [2,'netflix',40,340,[[107,340]],true],
        [2,'youtube',256,340,[[194,340]],true],
        [3,'select',257,194,[[188,194]]],
        [3,'home',40,157,[[141,238]]]),
      controlAlt:L('침실 이동형 TV 리모컨. 1 빨간 전원, 2 Netflix 또는 YouTube, 3 홈과 원형 방향키·가운데 확인.','Bedroom TV remote. 1 Red power button, 2 Netflix or YouTube, 3 Home, direction ring and center OK.','寝室のTVリモコン。1 赤い電源、2 NetflixまたはYouTube、3 ホーム・方向リング・中央の決定。','卧室电视遥控器。1 红色电源，2 Netflix或YouTube，3 主页、方向环与中间确认键。','臥室電視遙控器。1 紅色電源，2 Netflix或YouTube，3 主頁、方向環與中央確認鍵。'),
    },
    microwave:{controls:plate([70,800,256,438],[73,3,154,274],
      [0,'time',259,98,[[209,98]]],
      [0,'watt',37,218,[[119,218]]])},
    water:{controls:plate([660,280,335,634],[79,15,142,304],
      [1,'cup',36,258,[[130,258]]],
      [2,'water',36,89,[[117,91]]],
      [2,'amount',262,138,[[185,138]]],
      [3,'pour',36,183,[[139,185]]])},
    'hot-water':{controls:plate([475,1000,371,301],[0,0,300,245],
      [0,'handle',257,92,[[201,46]]])}
  };
  // Identify the remotes and controls without renumbering manufacturer diagrams.
  D.guidePlates={
    55:plate([100,144,1230,1310],[20,36,260,316],
      [0,'tv',59,14,[[59,55]]],
      [0,'ac',140,14,[[140,80]]],
      [0,'fan',246,14,[[246,118]]]),
    58:plate([105,90,1140,340],[0,26,300,190],
      [0,'cycle',149,145,[[149,73]]],
      [0,'power',241,145,[[252,67]]]),
    'guide-coffee-c30-line-illustration.webp':plate([0,0,1128,752],[0,47,300,255],
      [1,'tank',258,26,[[219,59]]],
      [1,'cup',35,176,[[86,191]]],
      [2,'cups',258,116,[[169,85]]],
      [3,'lever',63,31,[[128,64]]]),
    'guide-kettle-illustration.webp':plate([0,0,1536,1024],[0,0,300,220],
      [0,'base',226,202,[[226,156]]]),
    'manual-hob-controls.webp':plate([0,0,696,490],[0,0,300,291],
      [0,'heat',39,246,[[60,211]]],
      [0,'timer',123,246,[[123,211]]],
      [0,'heat',193,246,[[187,211]]],
      [0,'power',248,246,[[248,211]]]),
    'manual-washer-controls.webp':plate([0,0,1209,416],[0,18,300,210],
      [0,'cycle',76,163,[[76,122]]],
      [0,'start',179,163,[[179,122]]],
      [0,'power',251,163,[[258,122]]]),
    'manual-dryer-controls.webp':plate([0,0,1393,405],[0,32,300,192],
      [0,'power',28,157,[[18,84]]],
      [0,'cycle',99,157,[[72,102]]],
      [0,'start',170,157,[[107,84]]])
  };
  D.deviceMedia['mobile-tv'].push({photo:17,title:D.captions[17]});
  D.deviceMedia.water.push({photo:12,showCaption:false,title:L('숙소에 설치된 정수기','The water dispenser in your stay','宿に設置された浄水器','住宿内的净水器','住宿內的淨水器')});
  D.deviceMedia['bedroom-ac'][0].title=L('침실 1 · 침대 위 에어컨','Bedroom 1 · above the beds','寝室1・ベッド上のエアコン','卧室1 · 床上方的空调','臥室1 · 床上方的冷氣');
  D.deviceMedia['bedroom-ac'].push({photo:22,title:L('침실 2 · 안쪽 벽 에어컨','Bedroom 2 · on the far wall','寝室2・奥の壁のエアコン','卧室2 · 内侧墙上的空调','臥室2 · 內側牆上的冷氣')});

  // Cropped from the linked manuals and manufacturers’ illustrated operating guides.
  const excerpts={
    floor:[
      ['panel',508,853,L('조절기 전면 · UTH-170','Thermostat face · UTH-170','調節器の正面・UTH-170','温控器正面 · UTH-170','溫控器正面 · UTH-170')],
      ['display',1200,262,L('SET은 온도 설정, 빨간 RUN은 난방 중','SET for adjustment · red RUN while heating','SETは温度設定、赤いRUNは暖房中','SET 为调温，红色 RUN 为加热中','SET 為調溫，紅色 RUN 為加熱中')]
    ],
    tv:[
      ['home',1058,625,L('홈 버튼을 누르면 보이는 메뉴','The menu opened by Home','ホームボタンで開くメニュー','按主页键打开的菜单','按首頁鍵開啟的選單')],
      ['apps',953,638,L('Apps에서 사용할 앱 고르기','Choose an app in Apps','Appsからアプリを選択','在 Apps 中选择应用','在 Apps 中選擇應用程式')]
    ],
    'mobile-tv':[
      ['home',1040,600,L('구글 TV 홈에서 앱 고르기','Choose an app on Google TV Home','Google TVホームでアプリを選ぶ','在 Google TV 主页选应用','在 Google TV 首頁選擇應用程式')],
      ['apps',335,163,L('Netflix·YouTube 바로가기 버튼','Netflix and YouTube shortcut buttons','Netflix・YouTubeの専用ボタン','Netflix、YouTube 快捷键','Netflix、YouTube 快捷鍵')]
    ],
    microwave:[
      ['power',714,335,L('아래 POWER · 출력 고르기','Lower POWER dial · choose the power','下のPOWER・出力を選ぶ','下方 POWER · 选择功率','下方 POWER · 選擇功率')],
      ['timer',714,334,L('위 TIME · 시간 맞추기','Upper TIME dial · set the timer','上のTIME・時間を合わせる','上方 TIME · 设置时间','上方 TIME · 設定時間')]
    ],
    water:[
      ['indicators',512,344,L('파란색은 냉수, 초록색은 정수','Blue for cold · green for ambient','青は冷水、緑は常温水','蓝色为冷水，绿色为常温水','藍色為冷水，綠色為常溫水')],
      ['portions',755,720,L('컵에 맞춰 120·250·550mL 선택','Select 120, 250 or 550 mL for your cup','カップに合わせ120・250・550mLを選択','按杯量选择 120、250 或 550 mL','依杯量選擇 120、250 或 550 mL')]
    ]
  };
  for(const [id,figures] of Object.entries(excerpts)){
    const manual=id==='floor'||id==='tv';
    for(const [name,width,height,title] of figures){
      D.deviceMedia[id].push({file:`assets/images/manual-${id}-${name}.webp`,width,height,title,showCaption:name!=='panel',manual,manufacturer:!manual,source:find(id).links[0].url});
    }
  }

  // Guest-facing answers from the same source materials as the guide images.
  D.deviceTips={
    'living-ac':{
      title:L('바람만 나오고 시원하지 않을 때','If the air is blowing but not cool','風は出るのに涼しくないとき','有风但不凉时','有風但不涼時'),
      body:L('흰색 리모컨의 모드를 여러 번 눌러 화면에 ‘냉방’이 뜨면 멈추세요. 온도 −로 실내보다 낮게 맞추세요. 오른쪽 ‘바람’은 온도와 별개로 바람의 세기를 바꿉니다.','On the white remote, press Mode until the display shows 냉방 (Cool). Lower the target below room temperature with 온도 −. The 바람 rocker on the right changes fan speed independently.','白いリモコンのモードを繰り返し押し、「냉방」（冷房）で止めます。「온도 −」で室温より低く設定し、風量は右の「바람」で調節します。','反复按白色遥控器的模式键，直到显示「냉방」（制冷）。用「온도 −」把设定温度调到室温以下。右侧「바람」单独调节风速。','重複按白色遙控器的模式鍵，直到顯示「냉방」（冷氣）。用「온도 −」把設定溫度調到室溫以下。右側「바람」可單獨調整風速。')
    },
    floor:{
      title:L('설정한 숫자가 다시 바뀌면','When the displayed number changes back','設定した温度と違う数字に戻ったら','设好的数字又变了','設定的數字又變了'),
      body:L('▲·▼를 누를 때는 SET 표시와 함께 설정값이 뜹니다. 온도 조절 방식에서는 약 3초 뒤 현재 바닥 센서 온도로 돌아갑니다. 빨간 RUN이 켜져 있으면 가열 중입니다.','While you use ▲ or ▼, SET shows the value you are choosing. In temperature mode the display returns to the floor sensor reading after about three seconds. A red RUN light means heating.','▲・▼の操作中はSETが点灯し、設定値が表示されます。温度モードでは約3秒後に床センサーの現在温度に戻ります。赤いRUNは加熱中の印です。','按 ▲ 或 ▼ 时，SET 灯亮并显示设定值。温控模式下约三秒后会重新显示地板传感器温度。红色 RUN 灯亮表示正在加热。','按 ▲ 或 ▼ 時，SET 燈亮並顯示設定值。溫控模式下約三秒後會重新顯示地板感測器溫度。紅色 RUN 燈亮表示正在加熱。')
    },
    tv:{
      title:L('HDMI나 ‘신호 없음’이 보일 때','If HDMI or “No signal” appears','HDMIや「信号なし」が表示されたら','出现 HDMI 或“无信号”时','出現 HDMI 或「無訊號」時'),
      body:L('검정 삼성 리모컨의 집 모양 버튼을 누르면 홈 메뉴로 돌아갑니다. 하단 메뉴에서 시청할 앱을 고르세요. 찾는 앱이 보이지 않으면 Apps를 열어 보세요.','Press the house button on the black Samsung remote to return to Home. Choose an app from the bottom menu, or open Apps to find it.','黒いSamsungリモコンの家のボタンでホームに戻り、下のメニューからアプリを選びます。見つからないときはAppsを開きます。','按黑色三星遥控器的房子键返回主页。在底部菜单选择应用，找不到时打开 Apps。','按黑色三星遙控器的房子鍵回到首頁。在底部選單選擇應用程式，找不到時打開 Apps。')
    },
    'mobile-tv':{
      title:L('전용 버튼이 없는 앱을 보려면','To open an app without a shortcut button','専用ボタンのないアプリを開くには','打开没有快捷键的应用','開啟沒有快捷鍵的應用程式'),
      body:L('흰색 리모컨의 홈 버튼을 누른 뒤, 화면 상단의 ‘앱’으로 이동하세요. ‘내 앱’에서 원하는 서비스를 골라 가운데 확인 버튼을 누르세요.','Press Home on the white remote and move to Apps at the top of the screen. Under Your apps, highlight a service and press the center button.','白いリモコンのホームを押し、画面上部の「アプリ」へ。「マイアプリ」でサービスを選び、中央の決定ボタンを押します。','按白色遥控器的主页键，移到屏幕上方的“应用”。在“我的应用”中选中服务，按中间确认键。','按白色遙控器的首頁鍵，移到螢幕上方的「應用程式」。在「我的應用程式」中選好服務，按中央確認鍵。')
    },
    hob:{
      title:L('전원만 눌리고 화력이 조절되지 않을 때','If only the power button responds','電源以外のボタンが反応しないとき','只有电源键有反应时','只有電源鍵有反應時'),
      body:L('오른쪽 전원 버튼 옆에 자물쇠 표시가 켜져 있는지 보세요. 자물쇠 버튼을 약 2초 눌러 잠금을 풀고, 사용할 화구의 + 또는 −를 누르세요.','Look for the lock indicator beside the power button on the right. If lit, hold the lock for about two seconds, then adjust your cooking zone with + or −.','右端の電源の隣で鍵マークが点灯していたら、鍵ボタンを約2秒押して解除し、使うヒーターの＋・−で調節します。','查看右侧电源键旁的锁定指示灯。如果亮着，按住锁键约两秒解锁，再用对应炉区的 + 或 − 调节火力。','查看右側電源鍵旁的鎖定指示燈。如果亮著，按住鎖鍵約兩秒解鎖，再用對應爐區的 + 或 − 調整火力。')
    },
    microwave:{
      title:L('두 다이얼의 눈금 읽기','Reading the two dials','2つのダイヤルの目盛り','两个旋钮的刻度','兩個旋鈕的刻度'),
      body:L('아래 POWER의 DEFROST는 해동, M.HIGH는 일반 조리용입니다. 위 TIME의 숫자는 분 단위이고 눈금 한 칸은 2분입니다. 시간이 끝나면 종이 울리고 가열이 멈춥니다.','On the lower POWER dial use DEFROST for thawing or M.HIGH for regular cooking. The upper TIME dial is in minutes, with two minutes per marked interval. A bell rings when heating stops.','下のPOWERのDEFROSTは解凍、M.HIGHは通常の調理です。上のTIMEは分表示で1目盛りが2分です。終了するとベルが鳴り、加熱が止まります。','下方 POWER 的 DEFROST 用于解冻，M.HIGH 用于普通烹调。上方 TIME 以分钟计，每格两分钟，铃响即停止加热。','下方 POWER 的 DEFROST 用於解凍，M.HIGH 用於一般烹調。上方 TIME 以分鐘計，每格兩分鐘，鈴響即停止加熱。')
    },
    coffee:{
      title:L('한 잔 내린 뒤 전원을 끄려면','To switch off after your coffee','抽出後に電源を切るには','萃取结束后如何关机','萃取結束後如何關機'),
      body:L('커피가 다 나온 뒤 작은 컵과 큰 컵 버튼을 동시에 짧게 누르세요. 두 버튼의 불이 꺼지면 전원이 꺼진 상태입니다.','After the coffee has finished flowing, briefly press the small and large cup buttons together. Both lights go out when the machine switches off.','抽出が終わったら、小カップと大カップのボタンを同時に短く押します。両方のランプが消えたら電源は切れています。','咖啡流完后，同时短按小杯和大杯键。两个灯都熄灭即为关机。','咖啡流完後，同時短按小杯和大杯鍵。兩個燈都熄滅即為關機。')
    },
    water:{
      title:L('컵에 맞는 물 받기','Match the portion to your cup','カップに合わせて注ぐには','按杯子大小接水','依杯子大小接水'),
      body:L('파란 표시등은 냉수, 초록은 정수입니다. 작은 컵에는 120mL부터, 큰 컵이나 물병에는 용량을 확인한 뒤 250mL 또는 550mL를 선택하세요.','Blue indicates cold water and green indicates room-temperature water. Start at 120 mL for a small cup. Choose 250 or 550 mL only if your cup or bottle holds that much.','青いランプは冷水、緑は常温水です。小さなカップは120mLから。250mLや550mLは容器に入る量を確認してから選びます。','蓝灯是冷水，绿灯是常温水。小杯从120毫升开始，确认杯子或水瓶够大后再选择250或550毫升。','藍燈是冷水，綠燈是常溫水。小杯從120毫升開始，確認杯子或水瓶夠大後再選擇250或550毫升。')
    },
    washer:{
      title:L('표준과 스피드워시 중 고르기','Choosing Standard or Speed Wash','標準とスピードウォッシュの選び方','选择标准或快速洗涤','選擇標準或快速洗滌'),
      body:L('평소 세탁물은 전원을 켜면 선택되는 ‘표준’을 쓰세요. 가볍게 입은 셔츠 몇 벌처럼 오염이 적은 소량 세탁물은 ‘스피드워시’로 세탁할 수 있습니다. 이 코스는 최대 3kg입니다.','Standard is selected at power-on for everyday laundry. For a few lightly soiled items, choose 스피드워시 (Speed Wash), up to 3 kg.','普段の洗濯は電源を入れたときの「표준」（標準）で。軽い汚れのシャツ数枚なら「스피드워시」（スピードウォッシュ）が使えます。上限は3kgです。','日常衣物用开机默认的「표준」（标准）。少量轻污衣物可选「스피드워시」（快洗），此程序最多3公斤。','日常衣物可用開機預設的「표준」（標準）。少量輕污衣物可選「스피드워시」（快洗），此行程最多3公斤。')
    },
    dryer:{
      title:L('건조가 끝났는데 일부가 축축하면','If part of a garment is still damp','一部がまだ湿っていたら','衣物局部仍然潮湿时','衣物局部仍然潮濕時'),
      body:L('건조기 사용이 가능한 옷인지 라벨을 확인하세요. 축축한 부분을 바깥쪽으로 뒤집고 ‘시간건조’ 20분으로 추가 건조한 뒤 상태를 확인하세요.','Check that the garment allows tumble drying. Turn the damp part outward and select 시간건조 (Time Dry) for 20 minutes, then check again.','タンブル乾燥が可能な衣類か確認し、湿った部分を表に返します。「시간건조」（時間乾燥）を20分にして追加乾燥し、仕上がりを確認します。','确认衣物标签允许滚筒烘干。把潮湿处翻到外面，选择「시간건조」（定时烘干）20分钟，再检查干燥情况。','確認衣物標籤允許滾筒烘乾。把潮濕處翻到外面，選擇「시간건조」（定時烘乾）20分鐘，再檢查乾燥情況。')
    }
  };
})();

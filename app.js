const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const jaMarkup=$('site').innerHTML;
const STORE='reo-preferred-language';
const X='https://x.com/reo_fxEA';
const TELEGRAM='https://t.me/reo_fxea';
const TELEGRAM_NAME='Reo JAPAN';
const TELEGRAM_HANDLE='@reo_fxea';
const TELEGRAM_GROUP='https://t.me/+O5_02ikZERI5Njc1';
const TELEGRAM_GROUP_LABEL={
 "en": "Join the international Telegram group",
 "zh": "加入海外用户 Telegram 群组",
 "th": "เข้าร่วมกลุ่ม Telegram สำหรับผู้ใช้ต่างประเทศ",
 "es": "Únete al grupo internacional de Telegram",
 "pt": "Entre no grupo internacional do Telegram",
 "ar": "انضم إلى مجموعة Telegram الدولية",
 "id": "Bergabung dengan grup Telegram internasional",
 "vi": "Tham gia nhóm Telegram quốc tế",
 "tr": "Uluslararası Telegram grubuna katıl",
 "ru": "Присоединиться к международной группе Telegram",
 "fr": "Rejoindre le groupe Telegram international"
};
const ASH_LIVE_URL='https://real-trade.tech/accounts/84968';
const ASH_LIVE_LABEL={
 ja:'リアル口座の運用実績を見る',
 en:'View live trading performance',
 zh:'查看真实账户交易业绩',
 th:'ดูผลการเทรดบัญชีจริง',
 es:'Ver resultados de la cuenta real',
 pt:'Ver resultados da conta real',
 ar:'عرض نتائج التداول على الحساب الحقيقي',
 id:'Lihat hasil trading akun riil',
 vi:'Xem kết quả giao dịch tài khoản thật',
 tr:'Gerçek hesap işlem performansını görüntüle',
 ru:'Посмотреть результаты реального счёта',
 fr:'Consulter les résultats du compte réel'
};
const EA_REQUIREMENTS={
 "ja": [
  "EAをご利用になる前に必ずご確認ください",
  "以下はMT5対応EAの利用に必要な基本条件です。国や言語に関係なく共通です。",
  "MT5のExpert Advisor（EA）",
  "EAはMetaTrader 5（MT5）上で売買を自動実行するプログラムです。PC版MT5にEAを設置し、アルゴリズム取引を有効にして使用します。",
  "Windows PC または Windows VPS が必須",
  "どちらかにPC版MT5をインストールしてください。自動売買を続けるには、稼働中はMT5を起動し、インターネット接続と電源を維持する必要があります。",
  "スマートフォンだけでは稼働できません",
  "スマホ版MT5にEAをインストール・稼働させることはできません。スマホは口座や取引状況の確認、Windows VPSへの遠隔操作などに使用できます。",
  "製品サポートとご自身で調べる範囲",
  "当社EA固有の使い方・パラメータはマニュアルで丁寧にご案内します。一方、MT5の基本操作、EAの一般的な設置方法、VPSの契約や接続・設定方法については、事前にGoogle検索や公式ヘルプなどでご自身で調べ、理解してからお申し込みください。",
  "VPSの提供会社は世界各国に多数あり、料金や接続環境も国によって異なります。お住まいの国で最適なサービスを一律に判断できないため、ご自身でGoogleなどを使って比較し、Windows対応のVPSをお選びください。",
  "MT5公式ヘルプ（EAの使い方）"
 ],
 "en": [
  "Important: read before using an EA",
  "These basic requirements apply to our MT5-compatible EAs in every country and language.",
  "MetaTrader 5 Expert Advisor (EA)",
  "An EA is software that executes trades automatically in MetaTrader 5 (MT5). Install it in the desktop MT5 platform, attach it to a chart and enable algorithmic trading.",
  "Windows PC or Windows VPS required",
  "Install desktop MT5 on either a Windows computer or a Windows virtual private server (VPS). To keep the EA running, MT5 must remain open and the host must stay powered on and connected to the internet.",
  "A smartphone alone cannot run an EA",
  "You cannot install or run an EA inside the MT5 mobile app. You may use your phone to monitor your account and trades or remotely control your Windows VPS.",
  "Product support and what you must research yourself",
  "Our manuals explain how to use our specific EAs and their parameters in detail. Before applying, please use Google or the official help to learn basic MT5 operation, general EA installation, and how to subscribe to, connect to and configure a VPS yourself.",
  "There are many VPS providers worldwide, with different prices and connection conditions in each country. We cannot determine the best provider for everyone. Please compare services yourself using Google or other resources and choose a Windows-compatible VPS.",
  "Official MT5 help: Expert Advisors"
 ],
 "zh": [
  "使用EA前请务必阅读",
  "以下是使用我们的MT5兼容EA所需的基本条件，适用于所有国家和语言。",
  "MetaTrader 5 智能交易系统（EA）",
  "EA是在MetaTrader 5（MT5）中自动执行交易的程序。请在电脑版MT5安装EA、加载到图表并启用算法交易。",
  "必须使用Windows电脑或Windows VPS",
  "请在Windows电脑或Windows虚拟专用服务器（VPS）上安装电脑版MT5。若要持续自动交易，必须保持MT5运行、设备通电并连接互联网。",
  "仅使用手机无法运行EA",
  "MT5手机应用无法安装或运行EA。手机可用于查看账户和交易情况，或远程控制Windows VPS。",
  "产品支持与需要自行学习的内容",
  "我们的手册会详细说明各个EA的具体用法及参数。申请前，请通过Google搜索或官方帮助自行学习并了解MT5基本操作、EA的一般安装方法，以及VPS的购买、连接和设置方法。",
  "全球有许多VPS服务商，各国的价格与网络条件各不相同。我们无法为每个人确定最合适的服务商，请自行通过Google等渠道比较，并选择支持Windows的VPS。",
  "MT5官方帮助：EA使用方法"
 ],
 "th": [
  "โปรดอ่านก่อนใช้งาน EA",
  "ข้อกำหนดพื้นฐานเหล่านี้ใช้กับ EA ที่รองรับ MT5 ของเราในทุกประเทศและทุกภาษา",
  "Expert Advisor (EA) บน MetaTrader 5",
  "EA คือโปรแกรมที่ส่งคำสั่งซื้อขายอัตโนมัติใน MetaTrader 5 (MT5) ต้องติดตั้งใน MT5 เวอร์ชันคอมพิวเตอร์ เพิ่ม EA ลงในกราฟ และเปิดการซื้อขายอัตโนมัติ",
  "ต้องมี Windows PC หรือ Windows VPS",
  "ติดตั้ง MT5 เวอร์ชันคอมพิวเตอร์บนพีซี Windows หรือเซิร์ฟเวอร์เสมือน Windows (VPS) หากต้องการให้ EA ทำงานต่อเนื่อง ต้องเปิด MT5 และเชื่อมต่ออินเทอร์เน็ตตลอดเวลาที่ใช้งาน",
  "ใช้สมาร์ตโฟนเพียงอย่างเดียวไม่ได้",
  "แอป MT5 บนมือถือไม่สามารถติดตั้งหรือรัน EA ได้ มือถือใช้ตรวจสอบบัญชีและรายการซื้อขาย หรือควบคุม Windows VPS จากระยะไกลได้",
  "การสนับสนุนผลิตภัณฑ์และสิ่งที่ต้องศึกษาเอง",
  "คู่มือของเราอธิบายวิธีใช้ EA แต่ละตัวและการตั้งค่าพารามิเตอร์อย่างละเอียด ก่อนสมัคร กรุณาศึกษาการใช้ MT5 เบื้องต้น วิธีติดตั้ง EA ทั่วไป และการสมัคร เชื่อมต่อ และตั้งค่า VPS ด้วยตนเองผ่าน Google หรือคู่มือช่วยเหลือทางการ",
  "ผู้ให้บริการ VPS มีอยู่ทั่วโลก ราคาและการเชื่อมต่อแตกต่างกันตามประเทศ เราจึงไม่สามารถระบุผู้ให้บริการที่ดีที่สุดสำหรับทุกคนได้ กรุณาใช้ Google หรือแหล่งข้อมูลอื่นเพื่อเปรียบเทียบและเลือก VPS ที่รองรับ Windows ด้วยตนเอง",
  "คู่มือช่วยเหลือทางการของ MT5: EA"
 ],
 "es": [
  "Importante: lee antes de utilizar un EA",
  "Estos requisitos básicos se aplican a nuestros EA compatibles con MT5 en todos los países e idiomas.",
  "Expert Advisor (EA) de MetaTrader 5",
  "Un EA es un programa que ejecuta operaciones automáticamente en MetaTrader 5 (MT5). Instálalo en MT5 de escritorio, añádelo a un gráfico y habilita el trading algorítmico.",
  "Se requiere un PC Windows o un VPS Windows",
  "Instala MT5 de escritorio en un ordenador Windows o en un servidor privado virtual (VPS) con Windows. Para que el EA siga funcionando, MT5 debe permanecer abierto, con el equipo encendido y conectado a internet.",
  "No es posible ejecutar el EA solo con un teléfono",
  "No se puede instalar ni ejecutar un EA dentro de la aplicación móvil de MT5. El teléfono permite consultar la cuenta y las operaciones, o controlar un VPS Windows de forma remota.",
  "Soporte del producto y aprendizaje por tu cuenta",
  "Nuestros manuales explican detalladamente el uso y los parámetros de cada EA. Antes de solicitarlo, aprende por tu cuenta mediante Google o la ayuda oficial las funciones básicas de MT5, la instalación general de un EA y cómo contratar, conectar y configurar un VPS.",
  "Existen numerosos proveedores de VPS en todo el mundo, con precios y condiciones de conexión diferentes según el país. No podemos determinar cuál es el mejor para cada persona. Compara los servicios por tu cuenta mediante Google u otras fuentes y elige un VPS compatible con Windows.",
  "Ayuda oficial de MT5: Expert Advisors"
 ],
 "pt": [
  "Importante: leia antes de usar um EA",
  "Esses requisitos básicos se aplicam aos nossos EAs compatíveis com MT5 em todos os países e idiomas.",
  "Expert Advisor (EA) do MetaTrader 5",
  "Um EA é um programa que executa operações automaticamente no MetaTrader 5 (MT5). Instale-o no MT5 para desktop, adicione-o a um gráfico e habilite a negociação algorítmica.",
  "É necessário um PC Windows ou VPS Windows",
  "Instale o MT5 para desktop em um computador Windows ou servidor virtual privado (VPS) com Windows. Para manter o EA em funcionamento, o MT5 deve permanecer aberto e o equipamento ligado e conectado à internet.",
  "Não é possível executar o EA apenas no celular",
  "Não é possível instalar ou executar um EA no aplicativo móvel do MT5. O celular pode ser usado para monitorar a conta e as operações ou acessar remotamente seu VPS Windows.",
  "Suporte ao produto e o que estudar por conta própria",
  "Nossos manuais explicam em detalhes o uso e os parâmetros de cada EA. Antes de solicitar o produto, aprenda por conta própria, no Google ou na ajuda oficial, o funcionamento básico do MT5, a instalação geral de EAs e como contratar, conectar e configurar um VPS.",
  "Há muitos provedores de VPS pelo mundo, com preços e condições de conexão diferentes em cada país. Não conseguimos determinar o melhor provedor para todos. Compare os serviços por conta própria usando o Google ou outras fontes e escolha um VPS compatível com Windows.",
  "Ajuda oficial do MT5: Expert Advisors"
 ],
 "ar": [
  "مهم: اقرأ قبل استخدام المستشار الخبير (EA)",
  "تنطبق هذه المتطلبات الأساسية على مستشارينا الخبراء المتوافقين مع MT5 في جميع البلدان واللغات.",
  "المستشار الخبير (EA) في MetaTrader 5",
  "المستشار الخبير برنامج ينفذ الصفقات تلقائياً على MetaTrader 5 (MT5). ثبّته في نسخة سطح المكتب، وأضفه إلى الرسم البياني وفعّل التداول الآلي.",
  "يلزم حاسوب Windows أو خادم VPS بنظام Windows",
  "ثبّت نسخة سطح المكتب من MT5 على حاسوب Windows أو خادم افتراضي خاص (VPS) بنظام Windows. لاستمرار عمل المستشار، يجب إبقاء MT5 مفتوحاً والجهاز قيد التشغيل ومتصلاً بالإنترنت.",
  "لا يمكن تشغيل المستشار عبر الهاتف وحده",
  "لا يمكن تثبيت المستشار الخبير أو تشغيله داخل تطبيق MT5 للهاتف. يمكنك استخدام الهاتف لمتابعة الحساب والصفقات أو التحكم عن بُعد في خادم Windows VPS.",
  "دعم المنتج وما يجب عليك تعلّمه بنفسك",
  "تشرح أدلتنا بالتفصيل طريقة استخدام مستشارينا الخبراء وإعداداتهم الخاصة. قبل تقديم الطلب، ابحث بنفسك عبر Google أو دليل المساعدة الرسمي عن أساسيات MT5 وطريقة تثبيت المستشارين الخبراء عموماً وكيفية الاشتراك في VPS والاتصال به وإعداده.",
  "توجد شركات كثيرة تقدم خدمات VPS حول العالم، وتختلف الأسعار وظروف الاتصال حسب البلد. لا يمكننا تحديد أفضل مزود لكل شخص. يرجى مقارنة الخدمات بنفسك باستخدام Google أو مصادر أخرى واختيار خادم VPS يدعم Windows.",
  "دليل MT5 الرسمي: المستشارون الخبراء"
 ],
 "id": [
  "Penting: baca sebelum menggunakan EA",
  "Persyaratan dasar ini berlaku untuk EA kami yang kompatibel dengan MT5 di semua negara dan bahasa.",
  "Expert Advisor (EA) di MetaTrader 5",
  "EA adalah program yang menjalankan transaksi secara otomatis di MetaTrader 5 (MT5). Instal EA pada MT5 versi desktop, pasang pada grafik, lalu aktifkan perdagangan algoritmik.",
  "PC Windows atau VPS Windows wajib tersedia",
  "Instal MT5 versi desktop pada komputer Windows atau server pribadi virtual (VPS) Windows. Agar EA tetap berjalan, MT5 harus tetap terbuka, perangkat menyala dan terhubung ke internet.",
  "EA tidak dapat dijalankan hanya dengan ponsel",
  "EA tidak dapat diinstal atau dijalankan di dalam aplikasi MT5 seluler. Ponsel dapat digunakan untuk memantau akun dan transaksi atau mengakses VPS Windows dari jarak jauh.",
  "Dukungan produk dan hal yang harus dipelajari sendiri",
  "Manual kami menjelaskan secara rinci penggunaan dan parameter setiap EA kami. Sebelum mengajukan permohonan, pelajari sendiri melalui Google atau bantuan resmi mengenai penggunaan dasar MT5, cara pemasangan EA secara umum, serta cara berlangganan, menghubungkan dan mengatur VPS.",
  "Ada banyak penyedia VPS di seluruh dunia, dengan harga dan kondisi koneksi yang berbeda di setiap negara. Kami tidak dapat menentukan penyedia terbaik untuk semua orang. Bandingkan layanan sendiri melalui Google atau sumber lain dan pilih VPS yang mendukung Windows.",
  "Bantuan resmi MT5: Expert Advisor"
 ],
 "vi": [
  "Lưu ý quan trọng trước khi sử dụng EA",
  "Các yêu cầu cơ bản này áp dụng cho EA tương thích MT5 của chúng tôi ở mọi quốc gia và ngôn ngữ.",
  "Expert Advisor (EA) trên MetaTrader 5",
  "EA là chương trình thực hiện giao dịch tự động trên MetaTrader 5 (MT5). Hãy cài EA trên MT5 phiên bản máy tính, gắn vào biểu đồ và bật giao dịch thuật toán.",
  "Phải có máy tính Windows hoặc VPS Windows",
  "Cài MT5 phiên bản máy tính trên máy tính Windows hoặc máy chủ riêng ảo (VPS) chạy Windows. Để EA hoạt động liên tục, MT5 phải luôn mở, thiết bị luôn bật và có kết nối internet trong thời gian vận hành.",
  "Không thể chạy EA chỉ bằng điện thoại",
  "Không thể cài đặt hoặc chạy EA trong ứng dụng MT5 trên điện thoại. Bạn có thể dùng điện thoại để theo dõi tài khoản, giao dịch hoặc điều khiển VPS Windows từ xa.",
  "Hỗ trợ sản phẩm và những nội dung cần tự tìm hiểu",
  "Tài liệu của chúng tôi giải thích chi tiết cách sử dụng và các thông số riêng của từng EA. Trước khi đăng ký, hãy tự tìm hiểu trên Google hoặc tài liệu trợ giúp chính thức về thao tác MT5 cơ bản, cách cài đặt EA nói chung, cách thuê, kết nối và cấu hình VPS.",
  "Có nhiều nhà cung cấp VPS trên toàn thế giới, với giá cả và điều kiện kết nối khác nhau tùy quốc gia. Chúng tôi không thể xác định nhà cung cấp tốt nhất cho từng người. Hãy tự so sánh dịch vụ trên Google hoặc các nguồn khác và chọn VPS hỗ trợ Windows.",
  "Trợ giúp chính thức MT5: Expert Advisor"
 ],
 "tr": [
  "Önemli: EA kullanmadan önce okuyun",
  "Bu temel gereklilikler, MT5 uyumlu EA’larımız için tüm ülkelerde ve dillerde geçerlidir.",
  "MetaTrader 5 Expert Advisor (EA)",
  "EA, MetaTrader 5 (MT5) üzerinde otomatik olarak işlem yapan bir yazılımdır. EA’yı masaüstü MT5’e kurun, grafiğe ekleyin ve algoritmik işlemleri etkinleştirin.",
  "Windows bilgisayar veya Windows VPS gereklidir",
  "Masaüstü MT5’i bir Windows bilgisayara veya Windows sanal özel sunucuya (VPS) kurun. EA’nın çalışmaya devam etmesi için MT5 açık, cihaz çalışır durumda ve internete bağlı olmalıdır.",
  "Yalnızca akıllı telefonla EA çalıştırılamaz",
  "MT5 mobil uygulamasında EA kurulamaz veya çalıştırılamaz. Telefonunuzu hesabınızı ve işlemlerinizi izlemek ya da Windows VPS’nizi uzaktan yönetmek için kullanabilirsiniz.",
  "Ürün desteği ve kendiniz araştırmanız gereken konular",
  "Kılavuzlarımız her EA’mızın kendine özgü kullanımını ve parametrelerini ayrıntılı olarak açıklar. Başvurmadan önce temel MT5 kullanımını, genel EA kurulumunu ve VPS hizmeti satın alma, bağlantı kurma ve yapılandırma işlemlerini Google veya resmi yardım kaynaklarından kendiniz öğrenin.",
  "Dünya genelinde birçok VPS sağlayıcısı vardır. Fiyatlar ve bağlantı koşulları ülkeye göre değişir. Her kişi için en iyi sağlayıcıyı belirlememiz mümkün değildir. Google veya diğer kaynaklarla hizmetleri kendiniz karşılaştırın ve Windows uyumlu bir VPS seçin.",
  "Resmi MT5 yardımı: Expert Advisor"
 ],
 "ru": [
  "Важно: прочитайте перед использованием EA",
  "Эти основные требования действуют для наших советников, совместимых с MT5, во всех странах и на всех языках.",
  "Торговый советник (EA) для MetaTrader 5",
  "EA — программа, автоматически совершающая сделки в MetaTrader 5 (MT5). Установите советник в настольную версию MT5, добавьте его на график и разрешите алгоритмическую торговлю.",
  "Необходим компьютер или VPS с Windows",
  "Установите настольную версию MT5 на компьютер Windows или виртуальный частный сервер (VPS) с Windows. Для непрерывной работы советника MT5 должен оставаться открытым, а устройство — включённым и подключённым к интернету.",
  "Только на смартфоне запустить EA нельзя",
  "В мобильном приложении MT5 нельзя установить и запустить торговый советник. Смартфон можно использовать для контроля счёта и сделок или удалённого управления Windows VPS.",
  "Поддержка продукта и самостоятельное изучение",
  "В наших руководствах подробно описаны особенности использования и параметры каждого нашего EA. Перед подачей заявки самостоятельно изучите через Google или официальную справку основы MT5, общую установку советников, а также заказ, подключение и настройку VPS.",
  "Во всём мире работает множество VPS-провайдеров, цены и условия подключения различаются по странам. Мы не можем определить лучший сервис для каждого пользователя. Самостоятельно сравните услуги через Google или другие источники и выберите VPS с поддержкой Windows.",
  "Официальная справка MT5: торговые советники"
 ],
 "fr": [
  "Important : à lire avant d’utiliser un EA",
  "Ces conditions de base s’appliquent à nos EA compatibles avec MT5 dans tous les pays et toutes les langues.",
  "Expert Advisor (EA) dans MetaTrader 5",
  "Un EA est un programme qui exécute automatiquement des opérations de trading dans MetaTrader 5 (MT5). Installez-le dans MT5 pour ordinateur, ajoutez-le à un graphique et activez le trading algorithmique.",
  "Un PC Windows ou un VPS Windows est obligatoire",
  "Installez MT5 pour ordinateur sur un PC Windows ou sur un serveur privé virtuel (VPS) sous Windows. Pour que l’EA reste actif, MT5 doit rester ouvert et l’appareil doit être allumé et connecté à Internet.",
  "Impossible de faire fonctionner un EA uniquement sur smartphone",
  "L’application mobile MT5 ne permet pas d’installer ni d’exécuter un EA. Le smartphone permet de surveiller le compte et les transactions ou de contrôler à distance votre VPS Windows.",
  "Assistance produit et apprentissage autonome",
  "Nos manuels expliquent en détail l’utilisation et les paramètres propres à chacun de nos EA. Avant toute demande, renseignez-vous par vous-même via Google ou l’aide officielle sur les bases de MT5, l’installation générale des EA, ainsi que l’abonnement, la connexion et la configuration d’un VPS.",
  "Il existe de nombreux fournisseurs de VPS dans le monde, dont les tarifs et les conditions de connexion varient selon les pays. Nous ne pouvons pas déterminer le meilleur fournisseur pour chacun. Comparez vous-même les services sur Google ou d’autres sources et choisissez un VPS compatible avec Windows.",
  "Aide officielle MT5 : Expert Advisors"
 ]
};

function eaRequirements(compact=false){
 const c=EA_REQUIREMENTS[lang];
 const titleTag=compact?'h3':'h2', partTag=compact?'h4':'h3';
 return '<section class="ea-requirements'+(compact?' ea-requirements-compact':' container')+'"'+(compact?'':' id="ea-requirements"')+'><'+titleTag+' class="ea-requirements-title">'+esc(c[0])+'</'+titleTag+'><p class="ea-requirements-intro">'+esc(c[1])+'</p><div class="ea-requirements-grid">'+[2,4,6].map(i=>'<div class="ea-requirement'+(i===6?' ea-requirement-phone':'')+'"><'+partTag+'>'+esc(c[i])+'</'+partTag+'><p>'+esc(c[i+1])+'</p></div>').join('')+'</div><div class="ea-self-study"><'+partTag+'>'+esc(c[8])+'</'+partTag+'><p>'+esc(c[9])+'</p><p>'+esc(c[10])+'</p>'+link('https://www.metatrader5.com/en/terminal/help/algotrading/trade_robots_indicators',c[11],'ea-help-link')+'</div></section>';
}

const OVERSEAS_CONTACT={
 ...MORE_CONTACT,
 en:['International customers must contact Reo JAPAN via Telegram.','If you are in Thailand or a Chinese-speaking user and can use LINE, you may contact us via LINE instead.','Contact via Telegram','LINE (if available)'],
 zh:['海外用户请务必通过 Telegram 联系 Reo JAPAN。','泰国用户或会使用 LINE 的中文用户也可以通过 LINE 联系我们。','通过 Telegram 联系','LINE（可使用者）'],
 th:['ลูกค้าต่างประเทศต้องติดต่อ Reo JAPAN ผ่าน Telegram','ผู้ใช้ในประเทศไทยหรือผู้ใช้ภาษาจีนที่สามารถใช้ LINE ได้ สามารถติดต่อผ่าน LINE แทนได้','ติดต่อผ่าน Telegram','LINE (หากใช้งานได้)'],
 es:['Los clientes internacionales deben contactar a Reo JAPAN por Telegram.','Si estás en Tailandia o eres usuario de habla china y puedes usar LINE, también puedes contactarnos por LINE.','Contactar por Telegram','LINE (si está disponible)'],
 pt:['Clientes internacionais devem entrar em contato com Reo JAPAN pelo Telegram.','Se você estiver na Tailândia ou for um usuário de língua chinesa e puder usar o LINE, também poderá nos contatar pelo LINE.','Contato pelo Telegram','LINE (se disponível)'],
 ar:['يجب على العملاء الدوليين التواصل مع Reo JAPAN عبر Telegram.','يمكن للمستخدمين في تايلاند أو الناطقين بالصينية ممن يستطيعون استخدام LINE التواصل معنا عبر LINE بدلاً من ذلك.','التواصل عبر Telegram','LINE (إن كان متاحاً)']
};
const tc=i=>OVERSEAS_CONTACT[lang]?.[i]||'';
const BROKERS=['HFM','XS','Titan FX'];
let lang='ja',channel='すべて',limit=9,localeProducts=[],detailId=null;
const abroad=()=>lang!=='ja';
const t=k=>UI[lang][k]||UI.ja[k]||k;
const e=k=>EXTRA[lang][k]||EXTRA.ja[k]||k;
const meta=x=>META[lang]?.[x]||x;
const logo=()=>'<a class="logo" href="#top" aria-label="REO Trading Lab"><div class="logo-mark"><span></span><span></span><span></span></div><div>REO<span class="logo-sub"> TRADING LAB</span></div></a>';
const link=(href,label,cls='button secondary')=>'<a class="'+cls+'" href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
const call=(label=t('contact'),cls='button primary')=>link(abroad()?TELEGRAM:LINE,label,cls);
const telegramApply=()=>t('apply')+' · Telegram';
const contactPolicy=(showUrls=false)=>'<div class="intl-contact-policy"><p><strong>'+esc(tc(0))+'</strong></p><p>'+esc(tc(1))+'</p>'+(showUrls?'<p class="contact-address" dir="ltr">'+esc(TELEGRAM_NAME)+' · '+link(TELEGRAM,TELEGRAM_HANDLE,'')+'<br>'+link(TELEGRAM,TELEGRAM,'')+'<br>LINE: '+link(LINE,LINE,'')+'</p>':'')+'</div>';
const detailButton=(id,label=t('productDetails'),cls='button primary')=>'<button type="button" class="'+cls+'" data-detail="'+id+'">'+esc(label)+'</button>';
const chLabel=c=>({すべて:t('all'),IB:t('ib'),海外IB:t('global'),ゴゴジャン:t('gogo'),お問い合わせ:t('inquiry'),過去の提供商品:t('archive'),メンバーシップ:'メンバーシップ',note個別:'note個別購入'}[c]||c);
const isArchive=p=>p.channels.includes('過去の提供商品');
const overseasOnly=p=>p.kind==='EA'&&p.channels.includes('メンバーシップ');
function languageBand(){return '<section class="language-band" aria-label="'+esc(t('langLabel'))+'"><div class="container"><div class="language-heading"><strong>'+esc(t('langLabel'))+'</strong><span>LANGUAGE</span></div><div class="language-grid">'+LANGS.map(([code,flag,label])=>'<button class="language-tile'+(code===lang?' selected':'')+'" data-lang="'+code+'" aria-pressed="'+(code===lang)+'" lang="'+code+'" dir="ltr"><span class="flag" aria-hidden="true">'+flag+'</span><span>'+esc(label)+'</span></button>').join('')+'</div></div></section>'}
function spotlight(){return '<section class="spotlight"><div class="container spotlight-grid"><div class="spotlight-art">'+cover(localeProducts.find(p=>p.id==='bulletgold'))+'</div><div class="spotlight-content"><p class="eyebrow">'+esc(t('featuredTitle'))+'</p><h2>BulletGold</h2><p>'+esc(t('bulletIntro'))+'</p><div class="spotlight-spec">'+['bulletFeature1','bulletFeature2','bulletFeature3','bulletFeature4'].map(k=>'<span>'+esc(t(k))+'</span>').join('')+'</div><div class="inline-actions">'+detailButton('bulletgold',t('productDetails'))+(abroad()?call(telegramApply(),'button ghost'):link('https://reofx526-eng.github.io/bulletgold/',t('launch'),'button ghost'))+'</div><p class="footnote">'+esc(t('bulletRisk'))+'</p></div></div></section>'}
function transform(p){
 if(!abroad())return p;
 const d=PRODUCT_I18N[lang][p.id],archive=isArchive(p),eaOnly=overseasOnly(p);
 let channels=[];
 if(archive)channels=['過去の提供商品'];
 else{
  if(p.channels.includes('IB'))channels.push('IB');
  if(eaOnly)channels.push('海外IB');
  if(p.channels.includes('ゴゴジャン'))channels.push('ゴゴジャン');
  if(!channels.length)channels.push('お問い合わせ');
 }
 const conditions=archive?t('archiveConditions'):eaOnly?t('ibOnly')+(channels.includes('ゴゴジャン')?' '+t('gogoConditions'):''):channels.includes('IB')?t('existingIB'):channels.includes('ゴゴジャン')?t('gogoConditions'):t('inquiryConditions');
 const links=[];
 if(channels.includes('IB')||channels.includes('海外IB'))links.push([telegramApply(),TELEGRAM]);
 else links.push([tc(2),TELEGRAM]);
 const gg=p.links.find(l=>l[1].includes('gogojungle.co.jp'));
 if(gg)links.push([e('gogoLink'),gg[1]]);
 links.push([tc(3),LINE]);
 return {...p,name:INTL_NAMES[p.id]||p.name,kana:'',kind:meta(p.kind),kindId:p.kind,market:meta(p.market),platform:meta(p.platform),channels,style:d.style,short:d.short,detail:d.detail,conditions,risk:RISKS[lang][RISK_TYPE[p.id]||'general'],links};
}
const recText=i=>RECOMMEND_I18N[lang]?.[i]||'';
function livePolicy(){const p=LIVE_POLICY[lang];return p?'<div class="live-policy"><strong>'+esc(p[0])+'</strong><p>'+esc(p[1])+'</p></div>':''}
function trialMessage(){return '<div class="trial-callout"><strong>'+esc(recText(2))+'</strong><p>'+esc(recText(3))+'</p></div>'+livePolicy()}
function recommendations(){
 return '<section class="section container recommendation-section" id="recommended"><div class="section-heading"><div><h2>'+esc(recText(0))+'</h2><p>'+esc(recText(1))+'</p></div></div>'+trialMessage()+'<div class="recommend-grid">'+RECOMMENDED_IDS.map((id,i)=>{
 const p=localeProducts.find(p=>p.id===id);
 return '<article class="product-card recommend-card">'+cover(p)+'<div class="card-content"><div class="tags">'+tags(p)+'</div><h3 dir="auto">'+esc(p.name)+'</h3><p class="recommend-style">'+esc(recText(i+4))+'</p><p class="desc">'+esc(p.short)+'</p><div class="meta"><span>MT5</span><span>XAUUSD</span></div><a class="button primary guide-link" data-detail="'+id+'" href="?lang='+lang+'&amp;product='+id+'">'+esc(recText(7))+'</a></div></article>';
 }).join('')+'</div></section>'
}
function guideMetric(value){return Object.entries(GUIDE_METRIC_TERMS[lang]||{}).reduce((str,[from,to])=>str.replaceAll(from,to),value)}
function backtestEvidence(id){
 const d=BT_REPORTS[id], l=[...(BT_LABELS[lang]||[])]; if(!d||!l.length)return '';
 if(id==='bulletgold'){l[0]='BulletGold 2.00  /  '+GUIDE_LABELS[lang][17]; l[1]=GUIDE_FOOTER[lang][1]}
 const cols=d.columns.map(c=>'<th scope="col">'+esc(c)+'</th>').join('');
 const table='<div class="table-wrap bt-table" dir="ltr"><table><thead><tr><th scope="col">Metric (JPY where applicable)</th>'+cols+'</tr></thead><tbody>'+d.rows.map(row=>'<tr><th scope="row">'+esc(row[0])+'</th>'+row.slice(1).map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 const images=d.figures.map(([file,title])=>'<figure class="bt-figure" dir="ltr"><figcaption>'+esc(title)+'</figcaption><a class="bt-image-link" href="./'+esc(file)+'" target="_blank" rel="noopener noreferrer"><img src="./'+esc(file)+'" loading="lazy" decoding="async" alt="'+esc(title)+'"></a><a class="bt-open" href="./'+esc(file)+'" target="_blank" rel="noopener noreferrer">'+esc(l[2])+' ↗</a></figure>').join('');
 return '<section class="guide-section bt-section" id="backtest-report"><h3>'+esc(l[0])+'</h3><p>'+esc(l[1])+'</p><p class="bt-setup" dir="ltr" lang="en">'+esc(d.setup)+'</p>'+table+'<p dir="ltr" lang="en" class="bt-notes">'+esc(d.notes)+'</p><p class="guide-qualification">'+esc(l[3])+'</p><div class="bt-figures">'+images+'</div><p class="bt-source" dir="ltr">Source: <a href="'+esc(d.source)+'" target="_blank" rel="noopener noreferrer">'+esc(d.source)+'</a></p></section>';
}
function longGuide(p){
 const l=GUIDE_LABELS[lang],sections=GUIDE_COPY[lang]?.[p.id];
 if(!abroad()||!RECOMMENDED_IDS.includes(p.id)||!l||!sections)return '';
 const rows=GUIDE_RECORDS[p.id]||[];
 const note=p.id==='bulletgold'?'JPY  /  '+BT_REPORTS[p.id].rows[2][0]:GUIDE_FOOTER[lang]?.[p.id==='tickscalper'?0:p.id==='bulletgold'?1:2]||'';
 const table='<div class="guide-records table-wrap"><table><thead><tr><th>'+esc(l[5])+'</th><th>'+esc(l[6])+'</th><th>'+esc(l[7])+'</th><th>'+esc(l[8])+'</th></tr></thead><tbody>'+rows.map(([type,period,setup,value,metrics])=>'<tr><th><span class="guide-record-type">'+esc(type===14||type===15?l[17]+' · '+l[type]:l[type])+'</span><span>'+esc(guideMetric(period))+'</span></th><td>'+esc(guideMetric(setup))+'</td><td class="guide-result">'+esc(guideMetric(value))+'</td><td>'+esc(guideMetric(metrics))+'</td></tr>').join('')+'</tbody></table></div>';
 const evidence=p.id==='tickscalper'?link('https://www.myfxbook.com/members/reofx529/tickscalper/12142667',l[12],'button secondary')+link('https://www.youtube.com/watch?v=WlEW1jNvNIs',l[13],'button secondary'):p.id==='ash'?link(ASH_LIVE_URL,ASH_LIVE_LABEL[lang],'button secondary')+link('https://youtu.be/2Vyj46voX3M',l[13],'button secondary'):'';
 return '<article class="long-guide">'+trialMessage()+'<div class="guide-actions"><a class="button primary" href="'+TELEGRAM+'" target="_blank" rel="noopener noreferrer">'+esc(telegramApply())+'</a></div><section class="guide-section"><h3>'+esc(l[1])+'</h3><p>'+esc(sections[0])+'</p></section><section class="guide-section"><h3>'+esc(l[2])+'</h3><p>'+esc(sections[1])+'</p></section><section class="guide-section"><h3>'+esc(l[4])+'</h3>'+table+'<p class="guide-qualification">'+esc(note)+'</p><p class="guide-qualification">'+esc(l[9])+'</p>'+(evidence?'<div class="inline-actions guide-actions">'+evidence+'</div>':'')+'</section>'+backtestEvidence(p.id)+'<section class="guide-section"><h3>'+esc(l[3])+'</h3><p>'+esc(sections[2])+'</p></section><p class="guide-sources">'+esc(l[10])+': '+esc(GUIDE_SOURCES[p.id])+'</p></article>'
}
function partnerBanner(){
 const a=PARTNER_COPY[lang];if(!abroad()||!a)return '';
 return '<section class="container partner-banner" id="partners"><div class="partner-banner-inner"><div><p class="eyebrow">REO JAPAN · SUB-IB PARTNER</p><h2>'+esc(a.hero)+'</h2><p>'+esc(a.intro)+'</p></div><div class="partner-cta"><p>'+esc(a.lang)+'</p><a class="button primary" id="openPartner" href="?lang='+lang+'&amp;partner=1">'+esc(a.cta)+'</a></div></div></section>'
}
function openPartnerPage(){
 if(!abroad())return;
 const a=PARTNER_COPY[lang],dlg=$('details');detailId=null;
 const url=new URL(location.href);url.searchParams.delete('product');url.searchParams.set('lang',lang);url.searchParams.set('partner','1');history.replaceState(null,'',url);dlg.classList.add('expanded-guide');
 $('detailContent').innerHTML='<div class="partner-hero"><p class="eyebrow">REO JAPAN · SUB-IB PARTNER</p><h2>'+esc(a.title)+'</h2><p>'+esc(a.lead)+'</p>'+link(TELEGRAM,a.button,'button primary')+'</div><div class="detail-body partner-body"><section class="guide-section"><h3>'+esc(a.offer)+'</h3><p>'+esc(a.offerBody)+'</p><div class="partner-products">'+RECOMMENDED_IDS.map(id=>'<button type="button" class="record record-button" data-detail="'+id+'">'+esc(localeProducts.find(p=>p.id===id).name)+'</button>').join('')+'</div><h3>'+esc(a.brokers)+'</h3><div class="broker-list" dir="ltr">'+BROKERS.map(x=>'<span>'+x+'</span>').join('')+'</div></section><section class="guide-section"><h3>'+esc(a.role)+'</h3><p>'+esc(a.roleBody)+'</p></section><section class="guide-section"><h3>'+esc(a.stepsTitle)+'</h3><ol class="partner-steps">'+a.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><p class="guide-qualification">'+esc(a.rules)+'</p></section>'+livePolicy()+contactPolicy(true)+'<div class="inline-actions">'+link(TELEGRAM,a.button,'button primary')+link(LINE,tc(3),'button ghost')+'</div></div>';
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;document.body.classList.add('modal-open');
}
function internationalShell(){
 const nav='<nav aria-label="'+esc(t('menu'))+'" id="nav"><a href="#products">'+esc(t('navProducts'))+'</a><a href="#membership">'+esc(t('navOffer'))+'</a><a href="#compare">'+esc(t('navCompare'))+'</a><a href="#records">'+esc(t('navRecords'))+'</a><a href="#partners">'+esc(PARTNER_COPY[lang].nav)+'</a></nav>';
 const header='<header class="header"><div class="container header-inner">'+logo()+nav+link(TELEGRAM,'Telegram','header-cta')+'<button class="menu" type="button" aria-controls="nav" aria-expanded="false" aria-label="'+esc(t('menu'))+'"><i></i><i></i></button></div></header>';
 const hero='<section class="hero"><div class="hero-image"></div><div class="container hero-inner"><div class="hero-content"><p class="eyebrow"><span class="gold-dot"></span> REO TRADING LAB</p><h1>'+esc(t('hero1'))+'<br><span>'+esc(t('hero2'))+'</span></h1><p class="hero-desc">'+esc(t('heroDesc'))+'</p><div class="hero-actions"><a class="button primary" href="#recommended">'+esc(recText(0))+'</a><a class="button ghost" href="#membership">'+esc(t('offerCta'))+'</a>'+link(TELEGRAM_GROUP,TELEGRAM_GROUP_LABEL[lang],'button ghost')+'</div></div></div></section>';
 const entry=(c,icon,title,desc)=>'<button type="button" class="entry" data-filter="'+c+'"><span class="entry-icon">'+icon+'</span><span><b>'+esc(title)+'</b><small>'+esc(desc)+'</small></span></button>';
 const entryBand='<section class="entry-band"><div class="container entry-grid">'+entry('IB','IB',t('ibTitle'),t('ibDesc'))+entry('海外IB','IB',t('globalTitle'),t('globalDesc'))+entry('ゴゴジャン','G',t('gogoTitle'),t('gogoDesc'))+'</div></section>';
 const h=(title,desc='')=>'<div class="section-heading"><div><h2>'+esc(title)+'</h2>'+(desc?'<p>'+esc(desc)+'</p>':'')+'</div></div>';
 const cats=['すべて','IB','海外IB','ゴゴジャン','お問い合わせ','過去の提供商品'];
 const kinds=['すべて','EA','インジケーター','分析ツール','コピーツール','開発教材'];
 const products='<section class="section container" id="products">'+h(t('productsTitle'),t('productsDesc'))+'<div class="filter-area"><div class="tabs" id="channelTabs" aria-label="'+esc(t('channel'))+'">'+cats.map(c=>'<button class="tab" data-channel="'+c+'">'+esc(chLabel(c))+'</button>').join('')+'</div><div class="toolbar"><label class="search"><span aria-hidden="true">⌕</span><input id="query" type="search" placeholder="'+esc(t('search'))+'" aria-label="'+esc(t('search'))+'"></label><label class="select-wrapper"><span>'+esc(t('kind'))+'</span><select id="kind" aria-label="'+esc(t('kind'))+'">'+kinds.map(k=>'<option value="'+k+'">'+esc(k==='すべて'?t('all'):meta(k))+'</option>').join('')+'</select></label><div id="resultCount" aria-live="polite"></div></div></div><div class="product-grid" id="productGrid"></div><div class="load-more-wrap" id="loadMoreWrap" hidden><button type="button" class="button secondary" id="loadMore">'+esc(t('more'))+'</button></div><div id="empty" hidden>'+esc(t('empty'))+' <button class="button secondary" id="reset">'+esc(t('reset'))+'</button></div><p class="footnote">'+esc(t('productNote'))+'</p></section>';
 const steps=[1,2,3].map(i=>'<div><span class="step-num">'+i+'</span><h3>'+esc(t('step'+i))+'</h3><p>'+esc(t('step'+i+'Desc')+(i===1?' '+tc(0):''))+'</p></div>').join('');
 const offer='<section class="member-section" id="membership"><div class="container member-grid"><div class="member-main"><p class="eyebrow">'+esc(e('noMember'))+'</p><h2>'+esc(t('offerTitle'))+'</h2><p>'+esc(t('offerDesc'))+'</p><div class="broker-panel"><h3>'+esc(e('brokers'))+'</h3><div class="broker-list" dir="ltr">'+BROKERS.map(x=>'<span>'+x+'</span>').join('')+'</div><p>'+esc(e('brokerNote'))+'</p></div><p class="eligibility">'+esc(t('eligible'))+'</p>'+trialMessage()+contactPolicy(true)+'<div class="inline-actions">'+call(telegramApply())+link(LINE,tc(3),'button ghost')+'<button class="button ghost" data-filter="海外IB">'+esc(e('intlEA'))+'</button></div></div><div class="member-benefits steps">'+steps+'</div></div></section>';
 const compare='<section class="section container" id="compare">'+h(t('compareTitle'),t('compareDesc'))+'<div class="compare-controls">'+[1,2,3].map(i=>'<label>'+esc(t('item'+i))+'<select id="c'+i+'"></select></label>').join('')+'</div><div class="table-wrap"><table id="compareTable"></table></div><p class="footnote">'+esc(t('compareNote'))+'</p></section>';
 const records='<section class="section records-section" id="records"><div class="container">'+h(t('recordsTitle'),t('recordsDesc'))+'<div class="record-grid">'+['bulletgold','ash','tickscalper','reotra'].map(id=>{const p=localeProducts.find(x=>x.id===id);if(id==='ash')return '<article class="record"><span class="small-label">'+esc(t('backtest'))+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.short)+'</p>'+detailButton(id,t('recordsBtn'),'button secondary')+link(ASH_LIVE_URL,ASH_LIVE_LABEL[lang],'button secondary')+'</article>';return '<button type="button" class="record record-button" data-detail="'+id+'"><span class="small-label">'+esc(t('backtest'))+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.short)+'</p><span class="text-link">'+esc(t('recordsBtn'))+'</span></button>'}).join('')+'</div><p class="footnote">'+esc(e('recordsSummary'))+'</p></div></section>';
 const faq='<section class="section container" id="guide">'+h(t('guideTitle'))+'<div class="faq">'+[1,2,3,4,5].map(i=>'<details><summary>'+esc(t('faq'+i))+'</summary><p>'+esc(i===4?EA_REQUIREMENTS[lang][5]+' '+EA_REQUIREMENTS[lang][7]+' '+EA_REQUIREMENTS[lang][9]+' '+EA_REQUIREMENTS[lang][10]:t('ans'+i)+(i===3?' '+e('brokerNote'):''))+'</p></details>').join('')+'<details><summary>'+esc(LIVE_POLICY[lang][2])+'</summary><p>'+esc(LIVE_POLICY[lang][1])+'</p></details></div></section>';
 const manuals='<section class="manual-section"><div class="container manual-inner"><h2>'+esc(e('manualTitle'))+'</h2><p>'+esc(e('manualIntro'))+'</p><div class="manual-grid"><div><span class="manual-icon" aria-hidden="true">PDF</span><p>'+esc(e('manualPdf'))+'</p></div><div><span class="manual-icon" aria-hidden="true">AI</span><p>'+esc(e('manualParams'))+'</p></div></div><p class="footnote">'+esc(e('manualCheck'))+'</p></div></section>';
 const contact='<section class="contact"><div class="container contact-inner"><div><h2>'+esc(t('contactTitle'))+'</h2><p>'+esc(t('contactDesc'))+'</p>'+contactPolicy(true)+'</div><div class="inline-actions">'+call(tc(2))+link(LINE,tc(3),'button ghost')+link(TELEGRAM_GROUP,TELEGRAM_GROUP_LABEL[lang],'button ghost')+'</div></div></section>';
 const footer='<footer><div class="container"><div class="footer-main"><div>'+logo()+'<p>EA · Indicators · Trading tools</p></div><div class="footer-links">'+link(TELEGRAM,'Telegram · '+TELEGRAM_HANDLE,'')+link('https://www.gogojungle.co.jp/users/677082','GogoJungle','')+link(LINE,tc(3),'')+'</div></div><div class="risk"><strong>'+esc(t('riskTitle'))+'</strong><p>'+esc(t('riskBody'))+'</p><p>'+esc(t('updated'))+'</p></div><div class="copyright">© REO Trading Lab</div></div></footer>';
 return header+'<main id="top">'+languageBand()+hero+eaRequirements()+recommendations()+partnerBanner()+entryBand+products+offer+compare+records+faq+manuals+contact+'</main>'+footer+'<dialog id="details" aria-label="'+esc(t('details'))+'"><button class="close" id="close" aria-label="'+esc(t('close'))+'">×</button><div id="detailContent"></div></dialog>';
}
const BANNERS = {
  tickscalper: [1,0,'TickScalper','ゴールド専用 スキャルピングEA'],
  bulletgold: [1,1,'BulletGold','ゴールド専用 5ロジックEA'],
  reotra: [1,2,'Reotora AI','AI搭載・非ナンピンEA'],
  ash: [1,3,'AI Scalper|Hedge','AI搭載 ヘッジ型EA'],
  asg: [1,4,'AI Scalper|GOLD','ゴールド専用インジケーター'],
  aegis: [1,5,'AEGIS','AI環境認識・微裁量EA'],
  yomitore: [1,6,'よみトレ','AI相場分析ツール'],
  mtw: [1,7,'Million|Trader Watch','トレーダー監視・コピーシステム'],
  revy: [1,8,'Revy','ゴールド トレンドフォローEA'],
  trendshift: [2,0,'AI_TrendShift','トレンドフォロー 支援ツール'],
  entry: [2,1,'Entry Bands|+ Entry Gauge|+ Signalマトリックス','裁量トレード 環境認識ツール'],
  rcisign: [2,2,'RCI Sign','MT4 サインインジケーター'],
  fibovwap: [2,3,'FiboVWAP','レジサポ・VWAP分析'],
  tickspike: [2,4,'TickSpike','価格差・時間差 分析ツール'],
  latency: [2,5,'レイテンシー|アービトラージ','取引所価格差 インジケーター'],
  line: [2,6,'MT5|ラインツール','チャート分析用インジケーター'],
  ml: [2,7,'AI機械学習EA','機械学習型 自動売買'],
  reogold: [2,8,'レオゴールド','EAソースコード'],
  rw: [1,4,'RW.Signal','裁量トレード用サインツール'],
  multi: [1,0,'MULTI TRADER','複数通貨向け 自動売買EA'],
  genius: [1,5,'GeniusTRADER','FX自動売買EA'],
  zerity: [2,1,'ZERITY-SIGNAL','裁量トレード用サインツール'],
  rts: [2,2,'RTS・RS2','裁量売買サインツール'],
  'zerity-ea': [2,7,'Zerity','オリジナル自動売買EA'],
  tfield: [1,8,'T-field','トレンドフォローEA']
};
function tags(p){return p.channels.map(c=>'<span class="tag '+(c==='IB'||c==='海外IB'?'is-ib':c==='メンバーシップ'?'is-member':c==='ゴゴジャン'?'is-gogo':'')+'">'+esc(chLabel(c))+'</span>').join('')}
function cover(p,large=false){
 const [sheet,index,originalTitle,originalLabel]=BANNERS[p.id]||[1,0,p.name,p.kind];
 const name=abroad()?(INTL_NAMES[p.id]||originalTitle):originalTitle;
 const label=abroad()?p.style:originalLabel;
 const pos=(index%3)*50+'% '+Math.floor(index/3)*50+'%';
 const long=name.length>20||name.split('|').length>2||p.id==='latency';
 return '<div class="cover product-banner '+esc(p.color)+(large?' detail-cover':'')+(long?' banner-long':'')+'" aria-hidden="true"><div class="banner-art" style="background-image:url(./product-art-'+sheet+'.png);background-position:'+pos+'"></div><div class="banner-shade"></div><div class="banner-copy"><div class="banner-wordmark" dir="ltr"><i></i> REO TRADING LAB</div><div class="banner-name" dir="auto">'+name.split('|').map(esc).join('<br>')+'</div><div class="banner-label" dir="auto">'+esc(label)+'</div></div>'+(isArchive(p)?'<span class="banner-archive">'+esc(t('archive'))+'</span>':'')+'</div>';
}
function card(p){return '<article class="product-card">'+cover(p)+'<div class="card-content"><div class="tags">'+tags(p)+'</div><h3 dir="auto">'+esc(p.name)+'</h3>'+(p.kana?'<p class="product-kana">'+esc(p.kana)+'</p>':'')+'<p class="desc">'+esc(p.short)+'</p><div class="meta"><span>'+esc(p.kind)+'</span><span>'+esc(p.market)+'</span><span>'+esc(p.platform)+'</span></div>'+detailButton(p.id,t('productDetails'),'detail-btn')+'</div></article>'}
function render(){
 const q=$('query').value.trim().toLowerCase(),kind=$('kind').value;
 const ps=localeProducts.filter(p=>(channel==='すべて'||p.channels.includes(channel)||(abroad()&&channel==='IB'&&p.channels.includes('海外IB')))&&(kind==='すべて'||(p.kindId||p.kind)===kind)&&(!q||[p.name,p.kana,p.kind,p.market,p.platform,p.style,p.short,p.detail,...p.channels,...p.channels.map(chLabel)].join(' ').toLowerCase().includes(q)));
 $('productGrid').innerHTML=ps.slice(0,limit).map(card).join('');
 $('resultCount').textContent=ps.length+(lang==='ja'||lang==='zh'?'':' ')+t('result');
 $('loadMoreWrap').hidden=ps.length<=limit;$('empty').hidden=ps.length>0;
 document.querySelectorAll('.tab').forEach(x=>{x.classList.toggle('active',x.dataset.channel===channel);x.setAttribute('aria-pressed',String(x.dataset.channel===channel))});
}
function filter(c,scroll=false){channel=c;limit=9;$('query').value='';$('kind').value='すべて';render();if(scroll)document.querySelector('#products').scrollIntoView({behavior:'smooth',block:'start'})}
function bulletGuideJA(p){return "<article class=\"long-guide\"><p>上昇中の押し目買い、15秒の急変に対する逆張り、連続急変の反転、活発な時間帯の値幅拡大、従来のBulletGoldによる反転の5つを統合。新規スプレッド上限5.5 pips、許容スリッページ3.0 pips。決済後は10秒待機します。</p><p>ロジック1～5の保有期限は順に10分・5分・3分・3分・15分です。いずれも新規時に損切りを設定し、同時成立は番号が小さいものを優先します。3と4は月別モデルを使い、2027年以降は初期設定で2026年12月版を継続します。</p>\n<section class=\"guide-section bt-section\"><h3>5ロジック統合後のバックテスト</h3><p>2022年1月1日～2026年12月29日、初期100万円。実ティックを模擬端末で再生した結果です。実口座の運用実績やMT5純正テスターの出力とは異なります。</p>\n<div class=\"table-wrap bt-table\"><table><thead><tr><th>設定</th><th>件数</th><th>純損益</th><th>PF</th><th>最大DD</th></tr></thead><tbody><tr><th>初期値・固定0.01</th><td>2,784</td><td>+298,398円</td><td>1.387</td><td>1.61%</td></tr><tr><th>固定0.10</th><td>2,784</td><td>+2,983,974円</td><td>1.387</td><td>9.90%</td></tr><tr><th>10万円ごとに0.01</th><td>2,784</td><td>+14,941,136円</td><td>1.451</td><td>16.49%</td></tr><tr><th>固定0.10・悪化</th><td>2,786</td><td>+2,130,268円</td><td>1.260</td><td>14.94%</td></tr><tr><th>固定0.10・価格差厳格</th><td>2,333</td><td>+1,783,609円</td><td>1.291</td><td>10.66%</td></tr></tbody></table></div><p class=\"bt-notes\">ExnessのXAUUSD売買気配とUSDJPYを使用。各要求から100ミリ秒後以降の最初の価格で約定。基準は別途手数料・持越費用0円。悪化条件は400ミリ秒・1ロット往復7ドル。厳格条件は約定差0.30ドル超の注文を拒否し、決済は再試行。最大DDは含み損益込みです。</p>\n<h3>年別の純損益と下落率</h3><p>単利は0.10ロット固定、複利は10万円ごとに0.01ロット。年内DDは年初を起点に計算します。</p><div class=\"table-wrap bt-table\"><table class=\"details-table\"><thead><tr><th scope=\"col\">年</th><th scope=\"col\">件数</th><th scope=\"col\">単利の純損益</th><th scope=\"col\">単利の年内DD</th><th scope=\"col\">複利の純損益</th></tr></thead><tbody><tr><th scope=\"row\">2022</th><td>111</td><td class=\"down\">−47,437円</td><td>6.88%</td><td class=\"down\">−43,977円</td></tr><tr><th scope=\"row\">2023</th><td>56</td><td class=\"down\">−14,854円</td><td>5.01%</td><td class=\"down\">−13,365円</td></tr><tr><th scope=\"row\">2024</th><td>130</td><td>+118,213円</td><td>3.65%</td><td>+110,889円</td></tr><tr><th scope=\"row\">2025</th><td>680</td><td>+358,823円</td><td>7.75%</td><td>+409,280円</td></tr><tr><th scope=\"row\">2026</th><td>1,807</td><td>+2,569,229円</td><td>8.62%</td><td>+14,478,309円</td></tr></tbody></table></div>\n<p>固定0.10の純利益の約86%が2026年に集中。開発済みモデルを使用し、新版の独立したフォワード成績は未確認です。</p><a href=\"https://reofx526-eng.github.io/bulletgold/#results\" class=\"button primary\">月別残高と検証条件を見る</a></section></article>"}
function details(id){
 const p=localeProducts.find(p=>p.id===id);if(!p)return;
 detailId=id;
 const dlg=$('details');dlg.classList.toggle('expanded-guide',(abroad()&&RECOMMENDED_IDS.includes(id))||id==='bulletgold');
 if(abroad()||id==='bulletgold'){const url=new URL(location.href);url.searchParams.set('lang',lang);url.searchParams.delete('partner');url.searchParams.set('product',id);history.replaceState(null,'',url)}
 const info=((abroad()&&(p.channels.includes('IB')||p.channels.includes('海外IB')))?'<div class="detail-brokers"><strong>'+esc(e('brokers'))+'</strong><div class="broker-list" dir="ltr">'+BROKERS.map(x=>'<span>'+x+'</span>').join('')+'</div><p>'+esc(e('brokerNote'))+'</p></div>':'');
 $('detailContent').innerHTML=cover(p,true)+'<div class="detail-body"><div class="tags">'+tags(p)+'</div><h2 dir="auto">'+esc(p.name)+'</h2>'+(p.kana?'<p class="product-kana">'+esc(p.kana)+'</p>':'')+'<p class="lead">'+esc(p.short)+'</p>'+(p.id==='ash'?'<div class="inline-actions ash-live-record">'+link(ASH_LIVE_URL,ASH_LIVE_LABEL[lang],'button secondary')+'</div>':'')+'<div class="detail-spec">'+[['type','kind'],['market','market'],['platform','platform']].map(([k,field])=>'<div><small>'+esc(t(k))+'</small><b>'+esc(p[field])+'</b></div>').join('')+'</div>'+(((p.kindId||p.kind)==='EA'&&p.platform==='MT5'&&!isArchive(p))?eaRequirements(true):'')+'<h3>'+esc(t('features'))+'</h3>'+(p.id==='bulletgold'&&!abroad()?bulletGuideJA(p):(abroad()&&RECOMMENDED_IDS.includes(p.id))?longGuide(p):'<p>'+esc(p.detail)+'</p>'+(abroad()&&p.kindId==='EA'&&!isArchive(p)?trialMessage():''))+'<h3>'+esc(t('conditions'))+'</h3><p>'+esc(p.conditions)+'</p>'+info+'<h3>'+esc(t('risk'))+'</h3><p class="detail-risk">'+esc(p.risk)+'</p>'+(abroad()?contactPolicy(false):'')+'<div class="detail-links">'+p.links.map((l,i)=>link(l[1],l[0],'button '+(i===0?'primary':'secondary'))).join('')+'</div>'+(!isArchive(p)?'<button class="text-link compare-add" data-compare="'+p.id+'">'+esc(t('addCompare'))+'</button>':'')+'</div>';
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;document.body.classList.add('modal-open');
}
function clearProductURL(){const url=new URL(location.href);if(url.searchParams.has('product')||url.searchParams.has('partner')){url.searchParams.delete('product');url.searchParams.delete('partner');history.replaceState(null,'',url)}}
function closeDetails(){if($('details')?.open)$('details').close();detailId=null;clearProductURL();document.body.classList.remove('modal-open')}
function compare(){
 const ids=['c1','c2','c3'].map(id=>$(id).value).filter(Boolean),p=[...new Set(ids)].map(id=>localeProducts.find(v=>v.id===id)).filter(Boolean);
 const rows=[['type','kind'],['market','market'],['platform','platform'],['style','style'],['channel','channels'],['risk','risk']];
 $('compareTable').innerHTML='<thead><tr><th>'+esc(t('compareItem'))+'</th>'+p.map(x=>'<th><button class="table-name" data-detail="'+x.id+'">'+esc(x.name)+'</button></th>').join('')+'</tr></thead><tbody>'+rows.map(([k,f])=>'<tr><th>'+esc(t(k))+'</th>'+p.map(x=>'<td>'+esc(Array.isArray(x[f])?x[f].map(chLabel).join(' / '):x[f])+'</td>').join('')+'</tr>').join('')+'</tbody>';
}
function setLanguage(code,{persist=true}={}){
 if(!LANGS.some(x=>x[0]===code))code='ja';
 const oldDetail=detailId;closeDetails();lang=code;channel='すべて';limit=9;
 document.documentElement.lang=lang==='zh'?'zh-Hans':lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.title='REO Trading Lab | '+(lang==='ja'?'EA・インジケーター・トレードツール':t('productsTitle'));
 if(persist){try{localStorage.setItem(STORE,lang)}catch{};const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url)}
 localeProducts=PRODUCTS.map(transform);
 $('site').innerHTML=abroad()?internationalShell():jaMarkup;
 if(!abroad()){const hero=document.querySelector('.hero');hero.insertAdjacentHTML('beforebegin',languageBand());hero.insertAdjacentHTML('afterend',eaRequirements()+spotlight())}
 const opts=localeProducts.filter(p=>!isArchive(p)).map(p=>'<option value="'+p.id+'">'+esc(p.name)+'</option>').join('');
 ['c1','c2','c3'].forEach((id,i)=>{$(id).innerHTML=(i===2?'<option value="">'+esc(t('none'))+'</option>':'')+opts;$(id).value=(abroad()?RECOMMENDED_IDS:['tickscalper','bulletgold','ash'])[i]});
 $('details').addEventListener('close',()=>{document.body.classList.remove('modal-open');detailId=null;clearProductURL()});
 render();compare();
 if(oldDetail)details(oldDetail);
}
document.addEventListener('click',ev=>{
 const target=ev.target.closest('[data-lang],[data-channel],[data-filter],[data-detail],[data-compare],#loadMore,#reset,#close,#openPartner,.menu,#nav a');
 if(!target){if(ev.target===$('details'))closeDetails();return}
 if(target.dataset.lang){setLanguage(target.dataset.lang);document.querySelector('.language-band').scrollIntoView({block:'start'});return}
 if(target.dataset.channel)filter(target.dataset.channel);
 if(target.dataset.filter)filter(target.dataset.filter,true);
 if(target.dataset.detail){ev.preventDefault();details(target.dataset.detail)}
 if(target.dataset.compare){$('c1').value=target.dataset.compare;compare();closeDetails();document.querySelector('#compare').scrollIntoView({behavior:'smooth'})}
 if(target.id==='loadMore'){limit+=9;render()}
 if(target.id==='reset')filter('すべて');
 if(target.id==='openPartner'){ev.preventDefault();openPartnerPage()}
 if(target.id==='close')closeDetails();
 if(target.classList.contains('menu')){const expanded=target.getAttribute('aria-expanded')==='true';target.setAttribute('aria-expanded',String(!expanded));$('nav').classList.toggle('open',!expanded)}
 if(target.matches('#nav a')){document.querySelector('.menu').setAttribute('aria-expanded','false');$('nav').classList.remove('open')}
});
document.addEventListener('input',ev=>{if(ev.target.id==='query'){limit=9;render()}});
document.addEventListener('change',ev=>{if(ev.target.id==='kind'){limit=9;render()}if(['c1','c2','c3'].includes(ev.target.id))compare()});
let initial='ja';try{initial=new URLSearchParams(location.search).get('lang')||localStorage.getItem(STORE)||'ja'}catch{}
const initialParams=new URLSearchParams(location.search),initialProduct=initialParams.get('product'),initialPartner=initialParams.get('partner');
setLanguage(initial,{persist:false});
if(initialProduct&&(abroad()||initialProduct==="bulletgold"))details(initialProduct);else if(initialPartner==='1'&&abroad())openPartnerPage();

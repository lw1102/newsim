const NETWORKS = {
  viettel:      { name: 'Viettel',      color: '#e00000', logo: 'V', bg: '#fff0f0' },
  mobifone:     { name: 'Mobifone',     color: '#0066cc', logo: 'M', bg: '#f0f5ff' },
  vinaphone:    { name: 'Vinaphone',    color: '#009933', logo: 'Vn', bg: '#f0fff4' },
  vietnamobile: { name: 'Vietnamobile', color: '#ff6600', logo: 'Vm', bg: '#fff5f0' },
  gmobile:      { name: 'Gmobile',      color: '#9933cc', logo: 'G',  bg: '#f8f0ff' },
  itelecom:     { name: 'iTelecom',     color: '#336699', logo: 'iT', bg: '#f0f4ff' },
};

const SIM_TYPES = {
  ngu_quy:       { label: 'Ngũ Quý',         color: '#d4af37', glow: true },
  tu_quy:        { label: 'Tứ Quý',          color: '#9b59b6', glow: false },
  tam_hoa_kep:   { label: 'Tam Hoa Kép',     color: '#1abc9c', glow: false },
  loc_phat:      { label: 'Lộc Phát',        color: '#27ae60', glow: false },
  than_tai:      { label: 'Thần Tài',        color: '#e74c3c', glow: false },
  ngu_quy_giua:  { label: 'Ngũ Quý Giữa',   color: '#f39c12', glow: true },
  tu_quy_giua:   { label: 'Tứ Quý Giữa',    color: '#8e44ad', glow: false },
  sim_dep:       { label: 'Sim Đẹp',         color: '#2980b9', glow: false },
  dau_so_co:     { label: 'Đầu Số Cổ',       color: '#7f8c8d', glow: false },
};

const SIM_DATA = [
  // Ngũ Quý - top tier
  { id:1,  num:'0975.322222', price:299000000, origPrice:350000000, pts:34, net:'viettel',      type:'ngu_quy',     badge:'HOT',  isNew:false, isFlashSale:true },
  { id:2,  num:'0989.11.7799',price:139000000, origPrice:160000000, pts:60, net:'viettel',      type:'sim_dep',     badge:'SALE', isNew:false },
  { id:3,  num:'0335.666.666',price:789000000, origPrice:900000000, pts:47, net:'viettel',      type:'ngu_quy',     badge:'HOT',  isNew:false, isFlashSale:true },
  { id:4,  num:'078.333.777.5',price:2250000,  origPrice:2800000,   pts:50, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:true  },
  { id:5,  num:'0703.11.22.00',price:2250000,  origPrice:2500000,   pts:16, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:true  },
  { id:6,  num:'0792.666.244', price:900000,   origPrice:1000000,   pts:45, net:'mobifone',     type:'loc_phat',    badge:null,   isNew:false },
  { id:7,  num:'0765.82.0770', price:900000,   origPrice:1100000,   pts:42, net:'mobifone',     type:'sim_dep',     badge:'SALE', isNew:false },
  { id:8,  num:'0703.22.5858', price:1800000,  origPrice:2000000,   pts:40, net:'mobifone',     type:'tam_hoa_kep', badge:null,   isNew:false },
  { id:9,  num:'07.0440.7676', price:1300000,  origPrice:1500000,   pts:41, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:10, num:'0798.18.7755', price:750000,   origPrice:900000,    pts:57, net:'mobifone',     type:'than_tai',    badge:'SALE', isNew:false },
  { id:11, num:'070.333.0246', price:1900000,  origPrice:2200000,   pts:28, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:12, num:'078.666.111.5',price:2050000,  origPrice:2400000,   pts:41, net:'mobifone',     type:'loc_phat',    badge:null,   isNew:false },
  { id:13, num:'0708.99.11.33',price:2500000,  origPrice:2800000,   pts:41, net:'mobifone',     type:'sim_dep',     badge:'HOT',  isNew:false },
  { id:14, num:'07.9779.0066', price:1700000,  origPrice:2000000,   pts:51, net:'mobifone',     type:'sim_dep',     badge:'SALE', isNew:false },
  { id:15, num:'089.887.7447', price:1000000,  origPrice:1200000,   pts:62, net:'mobifone',     type:'than_tai',    badge:null,   isNew:false },
  { id:16, num:'0764.33.6969', price:1800000,  origPrice:2100000,   pts:53, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:17, num:'0703.27.8787', price:1150000,  origPrice:1400000,   pts:49, net:'mobifone',     type:'tam_hoa_kep', badge:null,   isNew:false },
  { id:18, num:'078.22.4994',  price:960000,   origPrice:1100000,   pts:46, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:true  },
  { id:19, num:'078.357.5252', price:1200000,  origPrice:1500000,   pts:44, net:'mobifone',     type:'tam_hoa_kep', badge:null,   isNew:false },
  { id:20, num:'070.888.3232', price:2300000,  origPrice:2700000,   pts:41, net:'mobifone',     type:'than_tai',    badge:'HOT',  isNew:false },
  { id:21, num:'07.9779.4455', price:1300000,  origPrice:1600000,   pts:57, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:22, num:'0789.92.6060', price:1150000,  origPrice:1300000,   pts:47, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:23, num:'0798.18.1991', price:4400000,  origPrice:5000000,   pts:53, net:'mobifone',     type:'ngu_quy_giua',badge:'VIP',  isNew:false },
  { id:24, num:'078.345.1515', price:1200000,  origPrice:1400000,   pts:39, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:25, num:'0703.11.6262', price:2100000,  origPrice:2400000,   pts:28, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:26, num:'0764.45.6969', price:1200000,  origPrice:1400000,   pts:48, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:27, num:'079.444.6161', price:1300000,  origPrice:1500000,   pts:42, net:'mobifone',     type:'loc_phat',    badge:null,   isNew:false },
  { id:28, num:'070.333.6775', price:1000000,  origPrice:1200000,   pts:40, net:'mobifone',     type:'sim_dep',     badge:'SALE', isNew:false },
  { id:29, num:'0783.33.55.22',price:2000000,  origPrice:2300000,   pts:38, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:30, num:'0703.11.2525', price:1500000,  origPrice:1800000,   pts:26, net:'mobifone',     type:'tam_hoa_kep', badge:null,   isNew:false },
  { id:31, num:'0783.33.00',   price:2000000,  origPrice:2400000,   pts:42, net:'mobifone',     type:'than_tai',    badge:'HOT',  isNew:false },
  { id:32, num:'0765.22.11.44',price:2100000,  origPrice:2500000,   pts:32, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:33, num:'0703.22.3131', price:950000,   origPrice:1100000,   pts:22, net:'mobifone',     type:'tam_hoa_kep', badge:'SALE', isNew:false },
  { id:34, num:'0793.88.33.22',price:2500000,  origPrice:2900000,   pts:45, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:35, num:'078.666.7755', price:2900000,  origPrice:3300000,   pts:57, net:'mobifone',     type:'loc_phat',    badge:'VIP',  isNew:false, isFlashSale:true },
  { id:36, num:'0764.22.00.88',price:2300000,  origPrice:2700000,   pts:37, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:37, num:'07.67.67.67.88',price:7800000, origPrice:9000000,   pts:58, net:'mobifone',     type:'ngu_quy',     badge:'HOT',  isNew:false, isFlashSale:true },
  { id:38, num:'0898.87.0303', price:800000,   origPrice:950000,    pts:46, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:39, num:'0898.87.4242', price:1000000,  origPrice:1200000,   pts:52, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:40, num:'0783.63.7887', price:900000,   origPrice:1100000,   pts:56, net:'mobifone',     type:'than_tai',    badge:'SALE', isNew:false },
  { id:41, num:'078.666.777.2',price:2000000,  origPrice:2400000,   pts:56, net:'mobifone',     type:'ngu_quy_giua',badge:'HOT',  isNew:false, isFlashSale:true },
  { id:42, num:'078.8337.222', price:2900000,  origPrice:3300000,   pts:37, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:43, num:'070.333.5050', price:1300000,  origPrice:1500000,   pts:26, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:44, num:'079.777.111.3',price:4500000,  origPrice:5200000,   pts:43, net:'mobifone',     type:'tu_quy',      badge:'VIP',  isNew:false },
  { id:45, num:'0765.88.5995', price:1400000,  origPrice:1700000,   pts:62, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:46, num:'0792.666.044', price:950000,   origPrice:1100000,   pts:44, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:47, num:'0792.055.077', price:1500000,  origPrice:1700000,   pts:42, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:48, num:'078.999.111.6',price:2450000,  origPrice:2800000,   pts:51, net:'mobifone',     type:'loc_phat',    badge:'HOT',  isNew:false },
  { id:49, num:'0703.33.99.22',price:2250000,  origPrice:2600000,   pts:38, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:50, num:'0898.87.1441', price:800000,   origPrice:950000,    pts:50, net:'mobifone',     type:'sim_dep',     badge:'SALE', isNew:false },
  { id:51, num:'0792.56.7272', price:1190000,  origPrice:1400000,   pts:47, net:'mobifone',     type:'tam_hoa_kep', badge:null,   isNew:false },
  { id:52, num:'0708.33.99.22',price:2250000,  origPrice:2600000,   pts:43, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:53, num:'0703.11.88.44',price:1700000,  origPrice:2000000,   pts:36, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:54, num:'0783.22.7575', price:1100000,  origPrice:1300000,   pts:46, net:'mobifone',     type:'tam_hoa_kep', badge:null,   isNew:false },
  { id:55, num:'0703.22.55.44',price:1700000,  origPrice:2000000,   pts:32, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:56, num:'0703.22.88.00',price:2250000,  origPrice:2600000,   pts:30, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:57, num:'0707.74.5959', price:1050000,  origPrice:1250000,   pts:53, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  { id:58, num:'0708.33.7272', price:1500000,  origPrice:1800000,   pts:39, net:'mobifone',     type:'tam_hoa_kep', badge:null,   isNew:false },
  { id:59, num:'078.666.3355', price:2900000,  origPrice:3400000,   pts:49, net:'mobifone',     type:'loc_phat',    badge:'HOT',  isNew:false },
  { id:60, num:'076.567.5577', price:2300000,  origPrice:2700000,   pts:55, net:'mobifone',     type:'sim_dep',     badge:null,   isNew:false },
  // Viettel
  { id:61, num:'0337.888.999', price:8500000,  origPrice:10000000,  pts:68, net:'viettel',      type:'ngu_quy',     badge:'HOT',  isNew:false },
  { id:62, num:'0362.555.444', price:4200000,  origPrice:5000000,   pts:52, net:'viettel',      type:'tu_quy',      badge:'SALE', isNew:false },
  { id:63, num:'0366.77.9999', price:12000000, origPrice:14500000,  pts:70, net:'viettel',      type:'ngu_quy',     badge:'VIP',  isNew:false},
  { id:64, num:'0382.333.666', price:3500000,  origPrice:4200000,   pts:55, net:'viettel',      type:'tam_hoa_kep', badge:null,   isNew:true  },
  { id:65, num:'0398.11.22.33',price:1800000,  origPrice:2100000,   pts:48, net:'viettel',      type:'sim_dep',     badge:null,   isNew:true  },
  // Vinaphone
  { id:66, num:'0915.888.666', price:5500000,  origPrice:6500000,   pts:63, net:'vinaphone',    type:'ngu_quy',     badge:'HOT',  isNew:false },
  { id:67, num:'0914.22.33.44',price:1600000,  origPrice:1900000,   pts:44, net:'vinaphone',    type:'sim_dep',     badge:null,   isNew:false },
  { id:68, num:'0918.66.77.88',price:2200000,  origPrice:2600000,   pts:51, net:'vinaphone',    type:'sim_dep',     badge:'SALE', isNew:false },
  // Vietnamobile
  { id:69, num:'0562.888.555', price:3200000,  origPrice:3800000,   pts:58, net:'vietnamobile', type:'tu_quy',      badge:null,   isNew:false },
  { id:70, num:'0569.11.22.00',price:950000,   origPrice:1100000,   pts:39, net:'vietnamobile', type:'sim_dep',     badge:'SALE', isNew:true  },
];

const RECENT_ORDERS = [
  { name:'Thành Thái',   phone:'0921xxxxxx', time:'31/03/2026', status:'ordered' },
  { name:'Trần Thị Ly',  phone:'0969xxxxxx', time:'31/03/2026', status:'ordered' },
  { name:'Nguyễn Văn Tâm',phone:'070xxxxxxx',time:'31/03/2026', status:'ordered' },
  { name:'Lê Đại Quân',  phone:'0785xxxxxx', time:'31/03/2026', status:'ordered' },
  { name:'Nguyễn Bà Thọ',phone:'0969xxxxxx', time:'31/03/2026', status:'hot'     },
];

const NEWS = [
  {
    id: 1,
    title: 'Kinh nghiệm chọn sim số đẹp cho doanh nhân 2026',
    slug: 'kinh-nghiem-chon-sim-so-dep-cho-doanh-nhan',
    date: '30/03/2026', category: 'Kinh nghiệm', icon: '💼', readTime: '5 phút',
    excerpt: 'Với doanh nhân, số điện thoại không chỉ là công cụ liên lạc mà còn thể hiện đẳng cấp, thu hút đối tác và mang lại tài lộc theo phong thủy.',
    content: `<p>Trong kinh doanh hiện đại, ấn tượng đầu tiên có thể quyết định một thương vụ. Và một trong những yếu tố tạo ấn tượng mạnh mẽ nhất chính là số điện thoại. Một doanh nhân thành công luôn cần một sim số đẹp, dễ nhớ và hợp phong thủy.</p>
    <h2>1. Tại sao doanh nhân cần sim số đẹp?</h2>
    <p>Một số điện thoại đẹp mang lại nhiều lợi ích thực tế:</p>
    <ul>
      <li><strong>Dễ nhớ</strong> – Khách hàng, đối tác nhớ số của bạn ngay lần đầu tiên nghe</li>
      <li><strong>Tạo uy tín</strong> – Số đẹp thể hiện sự thành công và đẳng cấp chuyên nghiệp</li>
      <li><strong>Phong thủy tốt</strong> – Số hợp mệnh mang lại may mắn, thuận lợi trong kinh doanh</li>
      <li><strong>Giá trị tài sản</strong> – Sim đẹp có thể tăng giá trị theo thời gian</li>
    </ul>
    <h2>2. Tiêu chí chọn sim cho doanh nhân</h2>
    <h3>2.1. Số dễ nhớ</h3>
    <p>Ưu tiên các số có sự lặp lại, đối xứng, hoặc có cấu trúc đặc biệt. Ví dụ: <strong>0909.33.99.99</strong>, <strong>0888.777.666</strong>.</p>
    <blockquote>Một số dễ nhớ là tài sản marketing miễn phí. Khách hàng nhớ số của bạn tức là luôn nhớ đến doanh nghiệp bạn.</blockquote>
    <h3>2.2. Phù hợp phong thủy</h3>
    <p>Theo quan niệm phong thủy, mỗi người có một <em>bản mệnh</em> tương ứng với một trong năm yếu tố: <strong>Kim, Mộc, Thủy, Hỏa, Thổ</strong>. Chọn sim có tổng nút hợp mệnh sẽ mang lại năng lượng tích cực.</p>
    <div class="highlight-box">💡 <strong>Mẹo:</strong> Sử dụng công cụ "Tra cứu phong thủy sim" trên SimVip.com để kiểm tra điểm số phong thủy của bất kỳ sim nào theo ngày sinh của bạn.</div>
    <h2>3. Top loại sim phổ biến cho doanh nhân</h2>
    <ul>
      <li>🥇 <strong>Sim Ngũ Quý</strong> (5 số giống nhau) – Uy quyền, đẳng cấp nhất</li>
      <li>🥈 <strong>Sim Tứ Quý</strong> (4 số giống nhau) – Bền vững, thịnh vượng</li>
      <li>🥉 <strong>Sim Lộc Phát</strong> (chứa 68, 86, 88) – Tài lộc phú quý</li>
      <li>🏅 <strong>Sim Thần Tài</strong> (chứa 39, 99, 999) – May mắn liên tục</li>
    </ul>
    <h2>4. Lưu ý khi mua sim</h2>
    <p>Hãy mua sim từ các đơn vị uy tín, có chính sách đổi trả rõ ràng. Kiểm tra kỹ thông tin SIM trước khi thanh toán và đảm bảo sim chưa kích hoạt, còn thời hạn hoạt động.</p>`
  },
  {
    id: 2,
    title: 'Viettel tung hàng nghìn sim đầu số 036 giá siêu rẻ',
    slug: 'viettel-tung-sim-dau-so-036-gia-re',
    date: '29/03/2026', category: 'Khuyến mãi', icon: '🎉', readTime: '3 phút',
    excerpt: 'Viettel vừa chính thức tung ra thị trường hàng nghìn sim mới mang đầu số 036 với mức giá cạnh tranh và nhiều ưu đãi hấp dẫn trong tháng 4/2026.',
    content: `<p>Trong chiến lược mở rộng thị phần, Viettel tiếp tục cung cấp thêm lượng lớn sim đầu số <strong>036</strong> với mức giá chỉ từ <strong>200.000đ</strong> – cơ hội không thể bỏ qua cho người dùng muốn sở hữu đầu số đẹp.</p>
    <h2>Ưu điểm của sim đầu số 036</h2>
    <ul>
      <li>Thuộc mạng Viettel – phủ sóng rộng nhất toàn quốc</li>
      <li>Đầu số 3x của Viettel ngày càng phổ biến và được ưa chuộng</li>
      <li>Giá từ 200k – dễ tiếp cận với mọi đối tượng khách hàng</li>
      <li>Hỗ trợ đầy đủ các gói cước 4G/5G của Viettel</li>
    </ul>
    <h2>Chương trình khuyến mãi đi kèm</h2>
    <p>Khi mua sim 036 tại SimVip.com trong tháng 4/2026, khách hàng được:</p>
    <ul>
      <li>Tặng 1 tháng gói data 30GB miễn phí</li>
      <li>Miễn phí giao hàng toàn quốc</li>
      <li>Tặng ốp lưng chống sốc cao cấp</li>
    </ul>`
  },
  {
    id: 3,
    title: 'Sim ngũ quý là gì? Tại sao được săn đón nhiều nhất?',
    slug: 'sim-ngu-quy-la-gi',
    date: '28/03/2026', category: 'Kiến thức', icon: '👑', readTime: '6 phút',
    excerpt: 'Sim ngũ quý là loại sim có 5 chữ số giống nhau liên tiếp, được coi là quý hiếm và có giá trị phong thủy rất cao. Hãy tìm hiểu chi tiết về loại sim đặc biệt này.',
    content: `<p>Trong thế giới sim số đẹp, <strong>sim ngũ quý</strong> là "ngôi vương" – loại sim được săn đón nhiều nhất và có giá trị cao nhất trên thị trường. Vậy sim ngũ quý là gì và tại sao nó lại đặc biệt đến vậy?</p>
    <h2>1. Sim ngũ quý là gì?</h2>
    <p>Sim ngũ quý (hay còn gọi là Lục Quý) là loại số điện thoại có <strong>5 chữ số giống nhau liên tiếp</strong> xuất hiện ở bất kỳ vị trí nào trong số. Ví dụ:</p>
    <ul>
      <li>0975.<strong>22222</strong> – Năm số 2 liên tiếp</li>
      <li>0335.<strong>66666</strong> – Năm số 6 liên tiếp</li>
      <li>0916.<strong>88888</strong> – Năm số 8 liên tiếp</li>
    </ul>
    <blockquote>Trên thế giới, một sim điện thoại có 5-6 số giống nhau được coi là "kim cương" của làng sim số đẹp, giá trị có thể lên đến hàng tỷ đồng.</blockquote>
    <h2>2. Ý nghĩa phong thủy</h2>
    <p>Mỗi chữ số trong ngũ quý đều mang ý nghĩa phong thủy khác nhau. Đặc biệt là:</p>
    <ul>
      <li>🟡 <strong>Ngũ quý 8 (88888)</strong> – Phát tài, sung túc, giàu có nhất</li>
      <li>🔴 <strong>Ngũ quý 9 (99999)</strong> – Trường thọ, viên mãn, hoàn hảo</li>
      <li>🟢 <strong>Ngũ quý 6 (66666)</strong> – Lộc lộc, may mắn liên tiếp</li>
      <li>🔵 <strong>Ngũ quý 2 (22222)</strong> – Đôi đôi, thuận lợi trong hợp tác</li>
    </ul>
    <h2>3. Tại sao giá sim ngũ quý cao?</h2>
    <p>Xác suất xuất hiện của 5 số giống nhau liên tiếp là rất thấp, và các nhà mạng chỉ cấp số ngẫu nhiên, không cho phép chọn số tùy ý. Do đó, những số này cực kỳ hiếm và có giá trị tài sản thực sự.</p>`
  },
  {
    id: 4,
    title: 'Top 10 đầu số may mắn theo phong thủy 2026',
    slug: 'top-10-dau-so-may-man-phong-thuy-2026',
    date: '27/03/2026', category: 'Phong thủy', icon: '🌟', readTime: '7 phút',
    excerpt: 'Theo quan niệm phong thủy học, một số đầu số điện thoại được coi là mang lại may mắn, tài lộc và thịnh vượng. Hãy khám phá top 10 đầu số may mắn nhất năm 2026.',
    content: `<p>Phong thủy học ứng dụng trong số điện thoại ngày càng được nhiều người quan tâm. Dưới đây là <strong>10 đầu số điện thoại may mắn nhất</strong> theo phong thủy năm 2026.</p>
    <h2>Các đầu số may mắn hàng đầu</h2>
    <h3>1. Đầu số 086 – Viettel</h3>
    <p>Số 0+8+6 = 14 → 1+4 = 5 (Thổ). Đây là đầu số đặc biệt của Viettel, được nhiều người tin là mang lại sự vững chắc và ổn định.</p>
    <h3>2. Đầu số 089 – Mobifone</h3>
    <p>0+8+9 = 17 → 1+7 = 8 (Mộc). Tổng nút 8 là đại lộc – đầu số này được coi là may mắn nhất trong hệ thống Mobifone.</p>
    <h3>3. Đầu số 096 – Viettel</h3>
    <p>Đầu số lâu đời nhất của Viettel, tổng nút 15 → 6. Số 6 theo quan niệm Trung Hoa là may mắn và thuận lợi.</p>
    <div class="highlight-box">🎯 <strong>Lưu ý:</strong> May mắn không chỉ đến từ đầu số mà còn phụ thuộc vào toàn bộ 10 số của sim và sự tương hợp với ngày tháng năm sinh của chủ sở hữu.</div>`
  },
  {
    id: 5,
    title: 'Mua sim trả góp 0% lãi suất – Thủ tục cực đơn giản',
    slug: 'mua-sim-tra-gop-0-lai-suat',
    date: '26/03/2026', category: 'Khuyến mãi', icon: '💳', readTime: '4 phút',
    excerpt: 'SimVip.com hiện đang hỗ trợ khách hàng mua sim số đẹp trả góp 0% lãi suất qua thẻ tín dụng, duyệt trong ngày, không cần chứng minh thu nhập.',
    content: `<p>Không cần trả toàn bộ tiền ngay, bạn vẫn có thể sở hữu sim số đẹp mơ ước với chương trình <strong>trả góp 0% lãi suất</strong> của SimVip.com – duyệt nhanh, thủ tục đơn giản.</p>
    <h2>Điều kiện tham gia</h2>
    <ul>
      <li>Có thẻ tín dụng của các ngân hàng liên kết (Vietcombank, Techcombank, BIDV, MB Bank...)</li>
      <li>Giá trị sim từ 3.000.000đ trở lên</li>
      <li>Khách hàng từ 18 tuổi trở lên, có CCCD/CMND hợp lệ</li>
    </ul>
    <h2>Các kỳ hạn trả góp</h2>
    <ul>
      <li>3 tháng – Không phí, không lãi</li>
      <li>6 tháng – Không phí, không lãi</li>
      <li>12 tháng – Không phí, không lãi</li>
    </ul>`
  },
  {
    id: 6,
    title: 'Hướng dẫn tra cứu phong thủy sim số chi tiết nhất',
    slug: 'huong-dan-tra-cuu-phong-thuy-sim',
    date: '25/03/2026', category: 'Hướng dẫn', icon: '📱', readTime: '8 phút',
    excerpt: 'Bài viết hướng dẫn chi tiết cách sử dụng công cụ tra cứu phong thủy sim số của SimVip.com để tìm ra sim phù hợp nhất với bản thân.',
    content: `<p>Công cụ <strong>Tra cứu phong thủy sim số</strong> của SimVip.com phân tích sim dựa trên 5 yếu tố phong thủy: Âm Dương, Ngũ Hành, Cửu Tinh, Bát Quái và Quan niệm dân gian.</p>
    <h2>Cách sử dụng</h2>
    <p>Bước 1: Truy cập trang <strong>Tra cứu phong thủy</strong> trên SimVip.com<br>Bước 2: Nhập số SIM muốn tra cứu<br>Bước 3: Nhập ngày sinh, giờ sinh và giới tính<br>Bước 4: Nhấn "Phân Tích" để xem kết quả chi tiết</p>`
  },
  {
    id: 7,
    title: 'Sim đầu số cổ 090, 091 – Đẳng cấp và giá trị cao',
    slug: 'sim-dau-so-co-090-091',
    date: '24/03/2026', category: 'Kiến thức', icon: '📞', readTime: '5 phút',
    excerpt: 'Các đầu số 090 (Mobifone) và 091 (Vinaphone) là những đầu số lâu đời nhất của mạng di động Việt Nam, mang giá trị lịch sử và được giới doanh nhân ưa chuộng.',
    content: `<p>Trong lịch sử mạng di động Việt Nam, <strong>090</strong> và <strong>091</strong> là những số điện thoại đầu tiên được cấp phát từ đầu những năm 2000. Sở hữu một sim 090 hay 091 đẹp ngày nay là một đặc quyền thực sự.</p>
    <h2>Tại sao sim đầu số cổ có giá cao?</h2>
    <ul>
      <li>Số lượng sim có hạn – không thể cấp thêm</li>
      <li>Gắn với uy tín và lịch sử lâu dài</li>
      <li>Được giới doanh nhân, người nổi tiếng ưa chuộng</li>
      <li>Tính nhận diện cao trong cộng đồng</li>
    </ul>`
  },
  {
    id: 8,
    title: 'Bí quyết chọn sim theo ngày sinh để đổi vận may mắn',
    slug: 'bi-quyet-chon-sim-theo-ngay-sinh',
    date: '22/03/2026', category: 'Phong thủy', icon: '🔮', readTime: '6 phút',
    excerpt: 'Theo phong thủy học, việc chọn sim điện thoại có các con số hài hòa với ngày tháng năm sinh có thể giúp thu hút may mắn, cải thiện vận khí và đời sống.',
    content: `<p>Phong thủy số học (Numerology) là môn học kết hợp giữa triết học phương Đông và khoa học về con số. Áp dụng vào sim điện thoại, nó giúp bạn lựa chọn được số máy "cộng hưởng" với năng lượng cá nhân của mình.</p>
    <h2>Nguyên tắc cơ bản</h2>
    <p>Mỗi người sinh vào năm nào đều thuộc một trong 5 hành: Kim, Mộc, Thủy, Hỏa, Thổ. Sim điện thoại cũng mang năng lượng của một trong 5 hành này, được xác định qua tổng các chữ số.</p>
    <h2>Bảng tra cứu nhanh</h2>
    <ul>
      <li>🔵 Mệnh <strong>Thủy</strong> (1976, 1977, 1986, 1987, 1996, 1997, 2006, 2007): Chọn sim có tổng nút là 1 hoặc 6</li>
      <li>🟢 Mệnh <strong>Mộc</strong> (1974, 1975, 1984, 1985, 1994, 1995, 2004, 2005): Chọn sim có tổng nút là 3 hoặc 8</li>
      <li>🔴 Mệnh <strong>Hỏa</strong> (1972, 1973, 1982, 1983, 1992, 1993, 2002, 2003): Chọn sim có tổng nút là 2 hoặc 7</li>
      <li>🟡 Mệnh <strong>Kim</strong> (1970, 1971, 1980, 1981, 1990, 1991, 2000, 2001): Chọn sim có tổng nút là 4 hoặc 9</li>
      <li>🟤 Mệnh <strong>Thổ</strong> (1978, 1979, 1988, 1989, 1998, 1999, 2008, 2009): Chọn sim có tổng nút là 5 hoặc 0</li>
    </ul>`
  },
];

const NEWS_CATEGORIES = ['Tất cả', 'Kinh nghiệm', 'Kiến thức', 'Phong thủy', 'Khuyến mãi', 'Hướng dẫn'];

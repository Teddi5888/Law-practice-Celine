(window.COURSE = window.COURSE || []).push({
  id: 'dau-tu',
  icon: '🌏',
  title: 'Đầu tư & nhà đầu tư nước ngoài',
  summary: 'Luật Đầu tư 2025 (143/2025/QH15): các hình thức đầu tư, điều kiện tiếp cận thị trường, khi nào cần IRC, NĐTNN góp vốn/mua cổ phần, BCC, tài khoản vốn đầu tư, ưu – nhược từng phương án.',
  lessons: [
    {
      title: 'Bản đồ các hình thức đầu tư',
      blocks: [
        { t: 'tldr', text: 'Nhà đầu tư có **4 hình thức chính** (+ hình thức mới do Chính phủ quy định) [[Điều 18 Luật Đầu tư 2025]]: (1) **thành lập tổ chức kinh tế**; (2) **góp vốn, mua cổ phần, mua phần vốn góp**; (3) **thực hiện dự án đầu tư**; (4) **hợp đồng BCC**. Câu hỏi đầu tiên luôn là: **khách hàng là NĐT trong nước hay NĐT nước ngoài?** – NĐTNN phải qua "cửa" **điều kiện tiếp cận thị trường** [[Điều 8]].' },
        { t: 'table', title: 'So sánh 4 hình thức', head: ['Hình thức', 'NĐTNN cần gì', 'Ưu điểm', 'Nhược điểm'], rows: [
          ['**Thành lập TCKT mới**', 'Được **thành lập TCKT trước** khi làm thủ tục cấp IRC, nhưng phải đáp ứng điều kiện tiếp cận thị trường [[Điều 19 k2]]; sau đó cấp IRC cho dự án', 'Chủ động hoàn toàn; tách bạch rủi ro', 'Vẫn phải làm thủ tục dự án; tự xây dựng thị trường'],
          ['**Góp vốn / mua cổ phần, phần vốn góp**', '**Đăng ký góp vốn** nếu thuộc [[Điều 21 k3]]; **không** phải cấp IRC [[Điều 26 k2 c]]', 'Nhanh; tận dụng giấy phép, khách hàng, mặt bằng sẵn có', 'Thừa hưởng nợ & rủi ro tiềm ẩn → cần due diligence'],
          ['**Thực hiện dự án đầu tư**', 'Chấp thuận chủ trương (nếu thuộc [[Điều 24]]) + IRC', 'Gắn với đất, dự án cụ thể', 'Thủ tục đất đai, môi trường, xây dựng phức tạp'],
          ['**Hợp đồng BCC**', '**IRC** cho BCC có bên nước ngoài [[Điều 22, 26]]', 'Không lập pháp nhân; linh hoạt phân chia lợi nhuận/sản phẩm', 'Không có tư cách pháp nhân; phải lập **ban điều phối**; dễ tranh chấp']
        ] },
        { t: 'update', text: 'Đề cương trích **Luật Đầu tư 2014** (67/2014/QH13) và NĐ 118/2015 – **hết hiệu lực**. Luật Đầu tư 2020 (61/2020/QH14) và **NĐ 31/2021** cũng đã **hết hiệu lực từ 01/3/2026**. Hiện hành: **Luật Đầu tư 2025, số 143/2025/QH15** (thông qua 11/12/2025, hiệu lực **01/3/2026**; Điều 7 + Phụ lục IV về ngành nghề có điều kiện hiệu lực 01/7/2026), hướng dẫn bởi **NĐ 96/2026/NĐ-CP** (31/3/2026). Sắp có hiệu lực: **Luật 24/2026/QH16** sửa đổi Luật Đầu tư (hiệu lực **01/3/2027**, rút gọn danh mục ngành nghề có điều kiện). Cơ quan đăng ký đầu tư ngoài các khu: **Sở Tài chính** [[Điều 27]].' },
        { t: 'table', title: 'Bảng đổi số điều 2020 → 2025 (hay bị hỏi)', head: ['Nội dung', 'Luật 2020', 'Luật 2025'], rows: [
          ['Ngành nghề cấm / có điều kiện', 'Điều 6, 7', 'Điều 6, 7'],
          ['Tiếp cận thị trường của NĐTNN', 'Điều 9', '**Điều 8**'],
          ['Hình thức đầu tư', 'Điều 21', '**Điều 18**'],
          ['Thành lập TCKT', 'Điều 22', '**Điều 19**'],
          ['TCKT có vốn ĐTNN > 50%', 'Điều 23', '**Điều 20**'],
          ['Góp vốn, mua cổ phần, phần vốn góp', 'Điều 24–26', '**Điều 21**'],
          ['Hợp đồng BCC', 'Điều 27–28', '**Điều 22**'],
          ['Chấp thuận chủ trương đầu tư', 'Điều 30–32', '**Điều 24–25**'],
          ['Dự án thuộc diện cấp IRC', 'Điều 37', '**Điều 26**'],
          ['Thẩm quyền cấp IRC', 'Điều 39', '**Điều 27**'],
          ['Chuyển nhượng dự án', 'Điều 46', '**Điều 34**']
        ] }
      ]
    },
    {
      title: 'NĐT nước ngoài: điều kiện & ngưỡng 50%',
      blocks: [
        { t: 'p', text: 'TCKT có vốn đầu tư nước ngoài phải thực hiện điều kiện và thủ tục đầu tư **như NĐTNN** khi rơi vào [[khoản 1 Điều 20 Luật Đầu tư 2025]]:' },
        { t: 'points', title: 'TCKT "bị coi như" NĐTNN', items: [
          'Có NĐTNN nắm giữ **trên 50%** vốn điều lệ (hoặc đa số thành viên hợp danh là cá nhân nước ngoài – với công ty hợp danh);',
          'Có TCKT thuộc trường hợp trên nắm giữ **trên 50%** vốn điều lệ;',
          'Có NĐTNN **và** TCKT thuộc trường hợp trên cùng nắm giữ **trên 50%** vốn điều lệ.'
        ] },
        { t: 'points', title: 'Điều kiện tiếp cận thị trường [[Điều 8]]', items: [
          'Danh mục ngành nghề **chưa được tiếp cận** (23 ngành) và **tiếp cận có điều kiện** (62 ngành) đối với NĐTNN: **Phụ lục I NĐ 96/2026/NĐ-CP**.',
          'Điều kiện có thể là: **tỷ lệ sở hữu vốn**, hình thức đầu tư, phạm vi hoạt động, năng lực NĐT, đối tác tham gia.',
          'Ngoài ra: cam kết WTO, CPTPP, EVFTA… và điều kiện kinh doanh theo luật chuyên ngành.'
        ] },
        { t: 'tip', text: 'Khung phân tích đề: **(1)** xác định NĐTNN → **(2)** tra ngành nghề (biểu cam kết + Phụ lục I NĐ 96/2026) → **(3)** chọn hình thức → **(4)** thủ tục (IRC / đăng ký góp vốn) → **(5)** tài khoản vốn & chuyển vốn → **(6)** ERC / thay đổi ĐKDN.' }
      ]
    },
    {
      title: 'Thủ tục: TCKT, IRC và đăng ký góp vốn',
      blocks: [
        { t: 'steps', title: 'NĐTNN thành lập TCKT mới (Luật 2025)', items: [
          '**Kiểm tra điều kiện tiếp cận thị trường** – điều kiện tiên quyết dù lập TCKT trước hay sau.',
          '**Thành lập TCKT – nhận ERC** tại Phòng ĐKKD – Sở Tài chính (**03 ngày làm việc**, NĐ 168/2025/NĐ-CP). Điểm mới: NĐTNN **được lập TCKT trước** khi làm thủ tục cấp IRC [[Điều 19 k2]].',
          '**Xin chấp thuận chủ trương** (nếu dự án thuộc [[Điều 24]]) và **cấp IRC** cho dự án [[Điều 26, 27]]; TCKT lập trước IRC phải được cấp IRC **trong 12 tháng** (NĐ 96/2026). Thời hạn cấp IRC theo NĐ 96/2026: khoảng **10 ngày làm việc** (cần đối chiếu nguyên văn).',
          '**Mở tài khoản vốn đầu tư trực tiếp (DICA)**; NĐTNN chuyển vốn góp qua tài khoản này.',
          '**Góp đủ vốn** trong 90 ngày (Điều 47, 75 LDN), xin giấy phép con nếu ngành có điều kiện, kê khai thuế, kê khai **chủ sở hữu hưởng lợi**.'
        ] },
        { t: 'steps', title: 'NĐTNN góp vốn/mua cổ phần vào công ty VN có sẵn', items: [
          'Kiểm tra: ngành nghề công ty mục tiêu có điều kiện với NĐTNN không; tỷ lệ sở hữu sau giao dịch; đất tại khu vực nhạy cảm.',
          '**Đăng ký góp vốn trước khi thay đổi thành viên/cổ đông** nếu [[Điều 21 k3 Luật Đầu tư 2025]]: (a) **tăng tỷ lệ sở hữu** của NĐTNN trong TCKT kinh doanh ngành **tiếp cận có điều kiện**; (b) dẫn đến NĐTNN/TCKT thuộc Điều 20 k1 nắm **trên 50%** (từ ≤ 50% lên > 50%, hoặc tăng khi đã > 50%); (c) TCKT có GCN QSDĐ tại **đảo, xã/phường/đặc khu biên giới, ven biển**, khu vực ảnh hưởng QP-AN. Hồ sơ, trình tự: NĐ 96/2026.',
          'Không thuộc các trường hợp trên → **không cần** đăng ký góp vốn; làm thủ tục thay đổi thành viên/cổ đông theo LDN.',
          'Thanh toán **bằng VND qua tài khoản vốn đầu tư** (DICA nếu công ty thuộc Điều 20 k1 sau giao dịch; tài khoản vốn đầu tư gián tiếp trong trường hợp khác).',
          'Đăng ký thay đổi nội dung ĐKDN tại Phòng ĐKKD; cập nhật thông tin chủ sở hữu hưởng lợi.'
        ] },
        { t: 'warn', text: 'Bẫy hay gặp: TCKT có vốn ĐTNN **trên 50%** muốn lập công ty con, góp vốn vào công ty khác hoặc ký BCC → làm thủ tục **như NĐTNN** [[Điều 20]]. TCKT ≤ 50% vốn NĐTNN → làm như NĐT trong nước.' }
      ]
    },
    {
      title: 'Hợp đồng BCC & liên doanh',
      blocks: [
        { t: 'p', text: '**BCC** là hợp đồng giữa các NĐT nhằm hợp tác kinh doanh, **phân chia lợi nhuận, phân chia sản phẩm** mà **không thành lập TCKT** [[Điều 22 Luật Đầu tư 2025]].' },
        { t: 'points', title: 'Nội dung chủ yếu của HĐ BCC', items: [
          'Tên, địa chỉ, người đại diện các bên; địa chỉ giao dịch hoặc địa điểm thực hiện dự án;',
          'Mục tiêu, phạm vi hoạt động đầu tư kinh doanh;',
          'Đóng góp của các bên và **phân chia kết quả** đầu tư kinh doanh;',
          'Tiến độ, thời hạn thực hiện hợp đồng;',
          'Quyền, nghĩa vụ các bên; sửa đổi, chuyển nhượng, chấm dứt; trách nhiệm do vi phạm; phương thức giải quyết tranh chấp.'
        ] },
        { t: 'points', title: 'Đặc điểm quan trọng', items: [
          'BCC giữa NĐT trong nước: thực hiện theo pháp luật dân sự (không cần IRC).',
          'BCC có NĐTNN: phải được cấp **IRC** [[Điều 22, 26]].',
          'Các bên thành lập **ban điều phối**; bên nước ngoài được lập **văn phòng điều hành** tại VN.',
          '**Mới (Luật 2025)**: các bên được thỏa thuận dùng **tài sản hình thành từ hợp tác** để thành lập doanh nghiệp [[Điều 22 k4]].',
          'Liên doanh = thành lập TCKT chung → áp dụng LDN cho quản trị; Điều lệ + **Hợp đồng liên doanh/Thỏa thuận cổ đông** xử lý: quyền phủ quyết, bế tắc (deadlock), chuyển nhượng, rút lui.'
        ] }
      ]
    },
    {
      title: 'Tài khoản vốn đầu tư & ngoại hối',
      blocks: [
        { t: 'table', title: 'Tài khoản vốn đầu tư', head: ['Loại', 'Ai mở', 'Văn bản'], rows: [
          ['**Tài khoản vốn đầu tư trực tiếp** (DICA)', 'DN FDI có IRC hoặc có NĐTNN > 50% vốn; NĐTNN trong BCC. Dùng nhận vốn góp, vay nước ngoài trung – dài hạn, chuyển lợi nhuận, chuyển vốn ra', '**TT 06/2019/TT-NHNN** (đã sửa đổi) – NHNN đang dự thảo thông tư thay thế'],
          ['**Tài khoản vốn đầu tư gián tiếp**', 'NĐTNN góp vốn, mua cổ phần dưới ngưỡng FDI, mua chứng khoán. Mỗi NĐT 1 tài khoản tại 1 ngân hàng (có ngoại lệ)', '**TT 03/2025/TT-NHNN** (hiệu lực 16/6/2025) – ~~TT 05/2014~~']
        ] },
        { t: 'points', title: 'Nguyên tắc ngoại hối cần nhớ', items: [
          'Trên lãnh thổ VN, giao dịch, thanh toán, niêm yết, báo giá… **không được thực hiện bằng ngoại hối**, trừ trường hợp được phép [[Pháp lệnh Ngoại hối 2005 (sửa 2013); TT 32/2013/TT-NHNN]].',
          'Thanh toán giá chuyển nhượng vốn giữa NĐTNN và người cư trú: **bằng VND** qua tài khoản vốn đầu tư.',
          'Chuyển lợi nhuận ra nước ngoài: sau khi hoàn thành nghĩa vụ tài chính, có BCTC kiểm toán, qua DICA.'
        ] },
        { t: 'update', text: 'Luật 23/2026/QH16 (hiệu lực 01/12/2026) được cho là đã luật hóa quy định hạn chế sử dụng ngoại hối và bãi bỏ một số điều của Pháp lệnh Ngoại hối – **chưa xác minh**. Khi làm bài, viết: "theo pháp luật về quản lý ngoại hối, nguyên tắc hạn chế sử dụng ngoại hối trên lãnh thổ VN".' }
      ]
    },
    {
      title: 'Lựa chọn phương án cho khách hàng nước ngoài',
      blocks: [
        { t: 'tldr', text: 'Đề hay hỏi: "NĐTNN muốn kinh doanh X tại VN – tư vấn hình thức đầu tư phù hợp". Cách đạt điểm: **liệt kê phương án → điều kiện pháp lý mỗi phương án → ưu/nhược → khuyến nghị gắn với mục tiêu khách hàng** (kiểm soát, tốc độ, chi phí, rủi ro).' },
        { t: 'table', title: 'Ma trận khuyến nghị nhanh', head: ['Mục tiêu khách hàng', 'Phương án gợi ý'], rows: [
          ['Kiểm soát 100%, ngành không hạn chế tỷ lệ', 'Thành lập TNHH 1TV 100% vốn nước ngoài'],
          ['Vào thị trường nhanh, tận dụng đối tác', 'Mua phần vốn góp/cổ phần công ty VN (sau due diligence)'],
          ['Ngành bị giới hạn tỷ lệ sở hữu', 'Liên doanh với đối tác VN đúng tỷ lệ cam kết'],
          ['Hợp tác theo dự án, có thời hạn, không muốn lập pháp nhân', 'Hợp đồng BCC'],
          ['Chỉ nghiên cứu thị trường, xúc tiến', 'Văn phòng đại diện thương nhân nước ngoài (Luật Thương mại; NĐ 07/2016) – không được kinh doanh sinh lời']
        ] }
      ]
    }
  ],
  flashcards: [
    { q: 'Luật Đầu tư hiện hành?', a: 'Luật Đầu tư 2025, số 143/2025/QH15, hiệu lực 01/3/2026 (thay Luật 61/2020/QH14); NĐ 96/2026/NĐ-CP hướng dẫn (thay NĐ 31/2021). Luật 24/2026/QH16 sửa đổi, hiệu lực 01/3/2027.', law: 'Điều 51 Luật Đầu tư 2025' },
    { q: 'Các hình thức đầu tư theo Luật Đầu tư 2025?', a: 'Thành lập TCKT; góp vốn/mua cổ phần/mua phần vốn góp; thực hiện dự án đầu tư; hợp đồng BCC; hình thức mới do Chính phủ quy định.', law: 'Điều 18 Luật Đầu tư 2025' },
    { q: 'Điểm mới lớn nhất về thủ tục NĐTNN lập công ty?', a: 'NĐTNN được thành lập TCKT TRƯỚC khi làm thủ tục cấp/điều chỉnh IRC (phải đáp ứng điều kiện tiếp cận thị trường); TCKT phải được cấp IRC trong 12 tháng (NĐ 96/2026).', law: 'Điều 19 k2 Luật Đầu tư 2025' },
    { q: 'Khi nào TCKT phải làm thủ tục đầu tư như NĐTNN?', a: 'Khi NĐTNN (và/hoặc TCKT có NĐTNN > 50%) nắm giữ trên 50% vốn điều lệ.', law: 'Điều 20 k1 Luật Đầu tư 2025' },
    { q: 'NĐTNN góp vốn/mua cổ phần: 3 trường hợp phải đăng ký góp vốn?', a: '(a) tăng sở hữu tại TCKT kinh doanh ngành tiếp cận có điều kiện; (b) dẫn đến/tăng sở hữu trên 50%; (c) TCKT có QSDĐ tại đảo, xã/phường/đặc khu biên giới, ven biển, khu vực ảnh hưởng QP-AN.', law: 'Điều 21 k3 Luật Đầu tư 2025' },
    { q: 'Góp vốn, mua cổ phần có phải cấp IRC không?', a: 'Không.', law: 'Điều 26 k2 c Luật Đầu tư 2025' },
    { q: 'BCC có NĐTNN có cần IRC không?', a: 'Có.', law: 'Điều 22, 26 Luật Đầu tư 2025' },
    { q: 'Điều kiện tiếp cận thị trường của NĐTNN quy định ở đâu?', a: 'Điều 8 Luật Đầu tư 2025; danh mục tại Phụ lục I NĐ 96/2026 (23 ngành chưa tiếp cận, 62 ngành có điều kiện).', law: 'Điều 8 Luật Đầu tư 2025' },
    { q: 'Cơ quan đăng ký đầu tư ngoài KCN/KKT hiện nay?', a: 'Sở Tài chính; trong khu: Ban quản lý KCN, KCX, KCNC, KKT, khu công nghệ số tập trung.', law: 'Điều 27 Luật Đầu tư 2025' },
    { q: 'Văn bản về tài khoản vốn đầu tư gián tiếp hiện hành?', a: 'TT 03/2025/TT-NHNN (hiệu lực 16/6/2025), thay TT 05/2014. DICA: TT 06/2019/TT-NHNN (đã sửa đổi).', law: 'TT 03/2025/TT-NHNN' },
    { q: 'Điểm mới của BCC trong Luật 2025?', a: 'Các bên được thỏa thuận dùng tài sản hình thành từ hợp tác để thành lập doanh nghiệp.', law: 'Điều 22 k4 Luật Đầu tư 2025' },
    { q: 'VPĐD của thương nhân nước ngoài có được kinh doanh sinh lời?', a: 'Không. Chỉ làm văn phòng liên lạc, xúc tiến cơ hội thương mại.', law: 'Luật Thương mại 2005; NĐ 07/2016/NĐ-CP' }
  ],
  quiz: [
    { q: 'Công ty A (VN) có NĐTNN sở hữu 51% vốn điều lệ muốn góp vốn thành lập công ty B. Công ty A phải:', options: ['Làm thủ tục như NĐT trong nước', 'Làm điều kiện, thủ tục như NĐTNN', 'Chỉ cần thông báo cho Sở Tài chính', 'Không phải làm thủ tục gì'], answer: 1, explain: 'A thuộc khoản 1 Điều 20 (NĐTNN > 50%).', law: 'Điều 20 Luật Đầu tư 2025' },
    { q: 'NĐTNN mua 30% phần vốn góp công ty TNHH VN kinh doanh ngành KHÔNG có điều kiện với NĐTNN, không có đất ở khu vực nhạy cảm. Cần:', options: ['Xin IRC', 'Đăng ký góp vốn', 'Không cần đăng ký góp vốn; chỉ thay đổi thành viên theo LDN', 'Xin chấp thuận chủ trương'], answer: 2, explain: 'Không thuộc 3 trường hợp khoản 3 Điều 21.', law: 'Điều 21 Luật Đầu tư 2025' },
    { q: 'Theo Luật Đầu tư 2025, NĐTNN muốn lập công ty 100% vốn tại VN:', options: ['Bắt buộc có IRC trước khi đăng ký doanh nghiệp', 'Được lập TCKT trước khi làm thủ tục cấp IRC, nếu đáp ứng điều kiện tiếp cận thị trường', 'Không cần IRC trong mọi trường hợp', 'Phải xin chấp thuận chủ trương của Thủ tướng'], answer: 1, law: 'Điều 19 k2 Luật Đầu tư 2025' },
    { q: 'Văn bản ĐANG có hiệu lực (12/2026):', options: ['Luật Đầu tư 61/2020/QH14', 'NĐ 31/2021/NĐ-CP', 'Luật Đầu tư 143/2025/QH15', 'NĐ 118/2015/NĐ-CP'], answer: 2, law: 'Điều 51 Luật Đầu tư 2025' },
    { q: 'Hình thức đầu tư KHÔNG thành lập pháp nhân mới:', options: ['Liên doanh', 'Hợp đồng BCC', 'Công ty 100% vốn nước ngoài', 'Công ty cổ phần'], answer: 1, law: 'Điều 22 Luật Đầu tư 2025' },
    { q: 'Giá chuyển nhượng phần vốn góp giữa NĐTNN và cá nhân VN (người cư trú) phải thanh toán bằng:', options: ['USD qua tài khoản cá nhân', 'Đồng Việt Nam qua tài khoản vốn đầu tư', 'Tiền mặt ngoại tệ', 'Bất kỳ đồng tiền nào'], answer: 1, law: 'Pháp luật quản lý ngoại hối' },
    { q: 'Khách hàng nước ngoài chỉ muốn khảo sát thị trường VN. Phương án phù hợp nhất:', options: ['Lập công ty 100% vốn', 'Mở VPĐD', 'Ký BCC', 'Mua cổ phần'], answer: 1, law: 'Luật Thương mại 2005' }
  ],
  truefalse: [
    { s: 'Theo Luật Đầu tư 2025, NĐTNN luôn phải có IRC trước khi thành lập TCKT.', answer: false, explain: 'Điều 19 k2: được lập TCKT trước khi làm thủ tục cấp IRC (khác Luật 2020).' },
    { s: 'Mọi trường hợp NĐTNN góp vốn vào công ty VN đều phải đăng ký góp vốn.', answer: false, explain: 'Chỉ 3 trường hợp tại khoản 3 Điều 21.' },
    { s: 'Công ty có NĐTNN sở hữu 49% vốn khi đầu tư lập công ty khác làm thủ tục như NĐT trong nước.', answer: true, explain: 'Không vượt ngưỡng trên 50% của Điều 20 k1.' },
    { s: 'BCC giữa các NĐT trong nước phải được cấp IRC.', answer: false, explain: 'Chỉ BCC có NĐTNN mới cần IRC.' },
    { s: 'NĐ 31/2021/NĐ-CP vẫn là nghị định hướng dẫn Luật Đầu tư hiện hành.', answer: false, explain: 'Thay bằng NĐ 96/2026/NĐ-CP.' },
    { s: 'TT 05/2014/TT-NHNN về tài khoản vốn đầu tư gián tiếp đã bị thay thế.', answer: true, explain: 'Thay bằng TT 03/2025/TT-NHNN.' }
  ],
  fill: [
    { text: 'Luật Đầu tư hiện hành là Luật số {{143/2025/QH15|143/2025}}, có hiệu lực từ ngày {{01/3/2026|1/3/2026}}.', explain: 'Điều 51 Luật Đầu tư 2025.' },
    { text: 'TCKT có NĐTNN nắm giữ trên {{50%|50 %}} vốn điều lệ phải làm thủ tục như NĐTNN.', explain: 'Điều 20 k1 Luật Đầu tư 2025.' },
    { text: 'Nghị định hướng dẫn Luật Đầu tư 2025 là Nghị định {{96/2026/NĐ-CP|96/2026}}.', explain: 'Thay NĐ 31/2021.' },
    { text: 'Hợp đồng hợp tác kinh doanh viết tắt là {{BCC}}; các bên thành lập ban {{điều phối}}.', explain: 'Điều 22 Luật Đầu tư 2025.' }
  ],
  match: [
    { title: 'Ghép tình huống với thủ tục', pairs: [
      ['NĐTNN lập công ty mới 100% vốn', 'ERC (được làm trước) + IRC trong 12 tháng'],
      ['NĐTNN mua 60% vốn công ty VN', 'Đăng ký góp vốn (Điều 21 k3)'],
      ['NĐTNN mua 10% vốn công ty VN ngành không điều kiện', 'Chỉ thay đổi thành viên theo LDN'],
      ['BCC giữa công ty VN và đối tác nước ngoài', 'Cấp IRC cho BCC'],
      ['Khảo sát thị trường', 'Giấy phép thành lập VPĐD']
    ] },
    { title: 'Văn bản cũ → hiện hành', pairs: [
      ['Luật Đầu tư 2020', 'Luật Đầu tư 2025 (143/2025/QH15)'],
      ['NĐ 31/2021/NĐ-CP', 'NĐ 96/2026/NĐ-CP'],
      ['TT 05/2014/TT-NHNN', 'TT 03/2025/TT-NHNN'],
      ['Sở Kế hoạch và Đầu tư', 'Sở Tài chính']
    ] }
  ],
  order: [
    { title: 'Sắp xếp các bước NĐTNN lập công ty mới (Luật 2025)', items: [
      'Xác định ngành nghề & điều kiện tiếp cận thị trường',
      'Đăng ký doanh nghiệp – nhận ERC',
      'Xin chấp thuận chủ trương (nếu thuộc diện) và cấp IRC',
      'Mở tài khoản vốn đầu tư trực tiếp',
      'Chuyển vốn góp đúng hạn'
    ] }
  ],
  cases: [
    {
      title: 'Tình huống: Nhà đầu tư Singapore vào chuỗi cà phê',
      source: 'Tình huống luyện tập theo dạng đề "lựa chọn hình thức đầu tư"',
      facts: 'Công ty S (Singapore) muốn kinh doanh chuỗi cửa hàng cà phê tại TP.HCM. S cân nhắc: (1) lập công ty mới 100% vốn; (2) mua 70% vốn Công ty TNHH Hạt Nâu (VN, đã có 5 cửa hàng thuê mặt bằng); (3) ký BCC với Hạt Nâu chia lợi nhuận 50/50.',
      questions: [
        { q: 'Phân tích điều kiện, thủ tục, ưu – nhược của từng phương án; khuyến nghị cho S.', points: '4,0', answer: [
          'S là **NĐTNN**; dịch vụ ăn uống – kiểm tra biểu cam kết WTO/CPTPP và Phụ lục I NĐ 96/2026 (điều kiện tiếp cận thị trường, Điều 8 Luật Đầu tư 2025).',
          '**PA1 – lập công ty mới**: được lập TCKT trước (Điều 19 k2), sau đó cấp IRC trong 12 tháng; mở DICA, góp vốn 90 ngày. Ưu: kiểm soát 100%, sạch nợ; nhược: chậm, tự tìm mặt bằng, xây thương hiệu.',
          '**PA2 – mua 70% Hạt Nâu**: NĐTNN > 50% → **đăng ký góp vốn** (Điều 21 k3 b) trước khi thay đổi thành viên; thanh toán VND qua tài khoản vốn đầu tư; Hạt Nâu thành TCKT thuộc Điều 20 k1 → mở DICA. Ưu: nhanh, sẵn 5 cửa hàng; nhược: thừa hưởng nợ → **due diligence** (thuế, HĐ thuê mặt bằng có điều khoản thay đổi chủ sở hữu…); quyền ưu tiên mua của thành viên còn lại (Điều 52 LDN); thiết kế quyền biểu quyết tại HĐTV (70% chưa đủ 75% cho một số quyết định – Điều 59 LDN).',
          '**PA3 – BCC**: cần **IRC** (Điều 22, 26); không lập pháp nhân; ban điều phối, văn phòng điều hành; nhược: không sở hữu tài sản/thương hiệu, phụ thuộc đối tác, kế toán – thuế phức tạp.',
          '**Khuyến nghị**: ưu tiên tốc độ → PA2 kèm due diligence, cam đoan – bảo đảm của bên bán (giữ lại một phần giá, bồi hoàn), cân nhắc mua ≥ 75% để chủ động biểu quyết; ưu tiên kiểm soát dài hạn, rủi ro thấp → PA1.'
        ] }
      ]
    }
  ]
});

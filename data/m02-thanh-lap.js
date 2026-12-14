(window.COURSE = window.COURSE || []).push({
  id: 'thanh-lap',
  icon: '🏢',
  title: 'Lựa chọn loại hình & thành lập doanh nghiệp',
  summary: 'So sánh loại hình DN, điều kiện chủ thể, hồ sơ – thủ tục đăng ký DN, chi nhánh/VPĐD/địa điểm KD, thay đổi trụ sở, người đại diện, ngành nghề.',
  lessons: [
    {
      title: 'Chọn loại hình doanh nghiệp phù hợp',
      blocks: [
        { t: 'tldr', text: '5 loại hình: **DNTN, Công ty hợp danh, TNHH 1TV, TNHH 2TV trở lên, Công ty cổ phần**. Câu hỏi then chốt khi tư vấn: *Mấy người góp vốn? Chịu trách nhiệm hữu hạn hay vô hạn? Có cần huy động vốn rộng/niêm yết không? Muốn kiểm soát chặt việc vào – ra của thành viên không?*' },
        { t: 'table', title: 'Bảng so sánh nhanh', head: ['Tiêu chí', 'TNHH 2TV trở lên', 'Công ty cổ phần', 'Hợp danh', 'DNTN'], rows: [
          ['Số lượng chủ sở hữu', '2 – 50 thành viên', 'Tối thiểu 3 cổ đông, không giới hạn tối đa', 'Ít nhất 2 thành viên hợp danh (cá nhân) + có thể có thành viên góp vốn', '1 cá nhân'],
          ['Tư cách pháp nhân', 'Có (từ ngày cấp GCN ĐKDN)', 'Có', 'Có', '**Không**'],
          ['Trách nhiệm tài sản', 'Hữu hạn trong phạm vi vốn cam kết góp', 'Hữu hạn trong phạm vi vốn cam kết góp', 'TV hợp danh: **vô hạn, liên đới**; TV góp vốn: hữu hạn', '**Vô hạn** bằng toàn bộ tài sản'],
          ['Phát hành cổ phần', 'Không (được phát hành trái phiếu)', '**Có** – cổ phần, trái phiếu, chứng khoán khác', 'Không phát hành chứng khoán', 'Không phát hành bất kỳ chứng khoán nào'],
          ['Chuyển nhượng vốn', 'Hạn chế: phải **chào bán cho thành viên còn lại** trước', 'Tự do, trừ CĐSL trong 3 năm đầu & hạn chế ghi trong Điều lệ', 'TV hợp danh chỉ chuyển nhượng khi các TV hợp danh còn lại chấp thuận', 'Bán, cho thuê DN'],
          ['Cơ cấu quản lý', 'HĐTV – Chủ tịch HĐTV – GĐ/TGĐ (+ BKS nếu là DNNN/công ty con DNNN)', 'Mô hình a) ĐHĐCĐ–HĐQT–BKS–GĐ; hoặc b) ĐHĐCĐ–HĐQT (≥20% TV độc lập, Ủy ban kiểm toán)–GĐ', 'HĐTV gồm tất cả thành viên', 'Chủ DNTN toàn quyền']
        ] },
        { t: 'tip', text: '**Muốn lên sàn, huy động vốn công chúng → Cổ phần. Ít người, muốn "đóng cửa bảo nhau" → TNHH.** Uy tín cá nhân là tài sản chính (VD: văn phòng nghề nghiệp) → Hợp danh.' },
        { t: 'warn', text: '**DNTN** không được góp vốn thành lập/mua cổ phần, phần vốn góp trong công ty khác – nhưng **chủ DNTN** (cá nhân) thì vẫn được góp vốn, mua cổ phần (chỉ không được đồng thời là chủ hộ kinh doanh, TV hợp danh) [[Điều 188 LDN 2020]].' },
        { t: 'points', title: 'Ưu – nhược điểm khi kêu gọi góp vốn từ nhà đầu tư mới', items: [
          '**Ưu**: không phải trả lãi, không phải hoàn trả vốn đã góp; lời cùng hưởng, lỗ cùng chịu.',
          '**Nhược**: chủ DN cũ mất toàn quyền điều hành; có thể **mất quyền kiểm soát** nếu NĐT mới đạt tỷ lệ chi phối; TNHH 1TV phải **chuyển đổi loại hình** (sang TNHH 2TV hoặc CTCP).'
        ] }
      ]
    },
    {
      title: 'Điều kiện chủ thể thành lập, góp vốn',
      blocks: [
        { t: 'tldr', text: 'Phân biệt 2 nhóm: **quyền thành lập & quản lý DN** ([[Điều 17 khoản 2 LDN]]) hẹp hơn **quyền góp vốn, mua cổ phần** ([[Điều 17 khoản 3 LDN]]). VD: cán bộ, công chức **không được thành lập, quản lý** DN nhưng vẫn có thể góp vốn (trừ các trường hợp luật cấm riêng).' },
        { t: 'points', title: 'Đối tượng KHÔNG được thành lập và quản lý DN (khoản 2 Điều 17 LDN 2020) – nhóm chính', items: [
          'Cơ quan nhà nước, đơn vị vũ trang dùng tài sản nhà nước thành lập DN kinh doanh thu lợi riêng;',
          'Cán bộ, công chức, viên chức theo pháp luật về cán bộ, công chức, viên chức;',
          'Sĩ quan, quân nhân chuyên nghiệp, công nhân, viên chức quốc phòng; sĩ quan, hạ sĩ quan công an (trừ người được cử làm đại diện vốn nhà nước);',
          'Cán bộ lãnh đạo, quản lý nghiệp vụ trong DNNN (trừ người được cử quản lý vốn nhà nước tại DN khác);',
          'Người chưa thành niên; người bị hạn chế/mất năng lực hành vi dân sự; người có khó khăn trong nhận thức, làm chủ hành vi; tổ chức không có tư cách pháp nhân;',
          'Người đang bị truy cứu TNHS, bị tạm giam, đang chấp hành án phạt tù, đang bị cấm hành nghề/cấm đảm nhiệm chức vụ...;',
          'Pháp nhân thương mại bị cấm kinh doanh, cấm hoạt động trong một số lĩnh vực theo BLHS.'
        ] },
        { t: 'update', text: 'Luật số 76/2025/QH15 sửa đổi LDN 2020 (hiệu lực **01/7/2025**) bổ sung quy định về **chủ sở hữu hưởng lợi** của doanh nghiệp: DN phải thu thập, lưu giữ và cung cấp thông tin về chủ sở hữu hưởng lợi khi đăng ký thành lập. Khi tư vấn thành lập cần nhắc khách hàng chuẩn bị thông tin này.' }
      ]
    },
    {
      title: 'Hồ sơ & thủ tục đăng ký thành lập doanh nghiệp',
      blocks: [
        { t: 'tldr', text: 'Nộp hồ sơ tại **Phòng Đăng ký kinh doanh – Sở Tài chính** cấp tỉnh (trước 3/2025 là Sở KH&ĐT), chủ yếu **qua mạng** (Cổng thông tin quốc gia về đăng ký DN). Thời hạn giải quyết: **03 ngày làm việc** kể từ ngày nhận hồ sơ hợp lệ.' },
        { t: 'update', text: '**Căn cứ hiện hành:** ~~NĐ 88/2006/NĐ-CP~~ → ~~NĐ 78/2015~~ → ~~NĐ 01/2021/NĐ-CP~~ → **Nghị định 168/2025/NĐ-CP** về đăng ký doanh nghiệp (hiệu lực 01/7/2025), **sửa đổi bởi NĐ 296/2026/NĐ-CP** (hiệu lực 23/7/2026: cấm đứng tên góp vốn hộ, nộp hồ sơ trực tuyến qua VNeID). Biểu mẫu theo **Thông tư 68/2025/TT-BTC** (một số mẫu thay bằng TT 121/2026/TT-BTC). **Chủ sở hữu hưởng lợi** (Luật 76/2025/QH15 sửa LDN, ngưỡng sở hữu từ 25% – Điều 17 NĐ 168/2025) phải kê khai khi đăng ký; không kê khai bị phạt 50–100 triệu (NĐ 122/2021 sửa bởi NĐ 288/2026). Sau khi hợp nhất Bộ KH&ĐT vào Bộ Tài chính, cơ quan đăng ký kinh doanh cấp tỉnh là **Phòng Đăng ký kinh doanh thuộc Sở Tài chính**. CMND không còn dùng – giấy tờ pháp lý cá nhân là **thẻ Căn cước/Căn cước công dân, định danh điện tử** hoặc hộ chiếu (với người nước ngoài).' },
        { t: 'points', title: 'Hồ sơ đăng ký công ty TNHH 2TV/CTCP (Điều 21, 22 LDN 2020)', items: [
          'Giấy đề nghị đăng ký doanh nghiệp;',
          'Điều lệ công ty;',
          'Danh sách thành viên (TNHH) / Danh sách cổ đông sáng lập và cổ đông là NĐT nước ngoài (CTCP);',
          'Bản sao giấy tờ pháp lý của cá nhân (thành viên, cổ đông, người đại diện theo pháp luật); giấy tờ pháp lý của tổ chức + văn bản cử người đại diện theo ủy quyền nếu thành viên là tổ chức;',
          'Với thành viên/cổ đông là **NĐT nước ngoài**: bản sao **Giấy chứng nhận đăng ký đầu tư** (khi thuộc trường hợp phải cấp theo Luật Đầu tư);',
          'Thông tin về **chủ sở hữu hưởng lợi** (theo LDN sửa đổi 2025);',
          'Văn bản ủy quyền cho người nộp hồ sơ (nếu không phải người đại diện theo pháp luật tự nộp).'
        ] },
        { t: 'steps', title: 'Các giai đoạn thành lập (tư vấn trọn gói)', items: [
          '**Tiếp nhận yêu cầu & kiểm tra điều kiện**: tư cách chủ thể các thành viên sáng lập, ngành nghề (có điều kiện không), tên DN (trùng/gây nhầm lẫn?), trụ sở, vốn.',
          '**Tư vấn mô hình**: loại hình, cơ cấu tổ chức, quan hệ giữa các chức danh quản lý, quyền – nghĩa vụ thành viên/cổ đông.',
          '**Soạn hồ sơ**: biên bản họp sáng lập, Điều lệ, danh sách thành viên/cổ đông, giấy đề nghị, giấy ủy quyền.',
          '**Nộp hồ sơ** tại Phòng ĐKKD (qua mạng) → nhận GCN ĐKDN trong 03 ngày làm việc; **công bố thông tin** trên Cổng thông tin quốc gia.',
          '**Con dấu**: DN tự quyết định loại dấu, số lượng, hình thức, nội dung (không còn thủ tục thông báo mẫu dấu từ LDN 2020).',
          '**Sau thành lập**: treo biển tên tại trụ sở, mở tài khoản ngân hàng, chữ ký số, đăng ký thuế điện tử, hóa đơn điện tử, kê khai thuế; góp đủ vốn trong 90 ngày; đáp ứng điều kiện ngành nghề có điều kiện.'
        ] },
        { t: 'warn', text: '"Nhận giấy chứng nhận đăng ký mẫu dấu" và "khắc dấu tại công an" trong đề cương là quy định **cũ** (trước LDN 2014/2020). Hiện nay DN tự khắc dấu và tự quản lý ([[Điều 43 LDN 2020]]).' },
        { t: 'update', text: '**Lệ phí môn bài được bãi bỏ từ 01/01/2026** (Nghị quyết 198/2025/QH15 về phát triển kinh tế tư nhân) – nội dung "môn bài 2–3 triệu/năm" trong đề cương chỉ còn giá trị lịch sử.' }
      ]
    },
    {
      title: 'Tên, trụ sở, chi nhánh – VPĐD – địa điểm kinh doanh',
      blocks: [
        { t: 'points', title: 'Tên doanh nghiệp (Điều 37–41 LDN 2020)', items: [
          'Tên tiếng Việt = **loại hình** (Công ty TNHH/Công ty cổ phần/Công ty hợp danh/Doanh nghiệp tư nhân) + **tên riêng** (chữ cái tiếng Việt, F, J, Z, W, chữ số, ký hiệu).',
          'Cấm: trùng hoặc gây nhầm lẫn với tên DN đã đăng ký; dùng tên cơ quan nhà nước, đơn vị vũ trang... (trừ khi được chấp thuận); từ ngữ vi phạm truyền thống, đạo đức.',
          'Tên chi nhánh/VPĐD/địa điểm KD = tên DN + "Chi nhánh"/"Văn phòng đại diện"/"Địa điểm kinh doanh".'
        ] },
        { t: 'points', title: 'Trụ sở chính', items: [
          'Đặt trên lãnh thổ VN, địa chỉ liên lạc xác định (số nhà, ngách, hẻm, ngõ, đường/phố, xã/phường – lưu ý **chính quyền địa phương 2 cấp từ 01/7/2025**: không còn cấp huyện trong địa chỉ).',
          'Không đặt tại **căn hộ chung cư dùng để ở**, nhà tập thể (trừ phần diện tích có chức năng thương mại).'
        ] },
        { t: 'table', title: 'Chi nhánh – Văn phòng đại diện – Địa điểm kinh doanh (Điều 44 LDN 2020)', head: ['', 'Chi nhánh', 'Văn phòng đại diện', 'Địa điểm kinh doanh'], rows: [
          ['Chức năng', 'Thực hiện toàn bộ/một phần chức năng của DN, **kể cả kinh doanh** và đại diện theo ủy quyền', 'Đại diện theo ủy quyền, bảo vệ lợi ích DN; **không kinh doanh**', 'Nơi DN tiến hành **hoạt động kinh doanh** cụ thể'],
          ['Ngành nghề', 'Phải đúng ngành nghề của DN', 'Đúng chức năng đại diện', 'Thuộc ngành nghề của DN'],
          ['Tư cách pháp nhân', 'Không', 'Không', 'Không'],
          ['Thuế', 'Hạch toán độc lập hoặc phụ thuộc', 'Không phát sinh doanh thu', 'Kê khai qua DN/chi nhánh'],
          ['Thủ tục', 'Thông báo/đăng ký hoạt động tại Phòng ĐKKD nơi đặt – 03 ngày làm việc', 'Như chi nhánh', 'Thông báo trong 10 ngày kể từ ngày quyết định lập']
        ] },
        { t: 'warn', text: 'Chi nhánh của **thương nhân nước ngoài** tại VN khác với chi nhánh của DN Việt Nam: do **Sở Công Thương** cấp **Giấy phép** theo pháp luật thương mại (NĐ 07/2016/NĐ-CP), không phải Phòng ĐKKD.' }
      ]
    },
    {
      title: 'Thay đổi nội dung đăng ký: người đại diện, ngành nghề, trụ sở',
      blocks: [
        { t: 'points', title: 'Người đại diện theo pháp luật (NĐDTPL) – Điều 12 LDN 2020', items: [
          'Công ty TNHH, CTCP có thể có **một hoặc nhiều** NĐDTPL; Điều lệ quy định số lượng, chức danh, quyền, nghĩa vụ.',
          'DN phải bảo đảm **luôn có ít nhất 1 NĐDTPL cư trú tại Việt Nam**.',
          'TNHH 2TV: NĐDTPL là **Chủ tịch HĐTV hoặc GĐ/TGĐ** (nếu Điều lệ không quy định khác) [[khoản 3 Điều 54 LDN]].',
          'Công ty hợp danh: **các thành viên hợp danh** là NĐDTPL → đổi NĐDTPL = đổi thành viên hợp danh.',
          'DNTN: **chủ DNTN** là NĐDTPL → đổi NĐDTPL = đổi chủ DNTN (bán, tặng cho, thừa kế).'
        ] },
        { t: 'points', title: 'Hồ sơ thay đổi NĐDTPL công ty TNHH, CTCP', items: [
          'Thông báo thay đổi nội dung đăng ký doanh nghiệp;',
          'Bản sao giấy tờ pháp lý cá nhân của NĐDTPL mới;',
          'TNHH 1TV: nghị quyết/quyết định của chủ sở hữu; TNHH 2TV: nghị quyết/quyết định + **biên bản họp HĐTV**;',
          'CTCP: nghị quyết + biên bản họp **ĐHĐCĐ** nếu việc thay đổi làm thay đổi nội dung Điều lệ; hoặc nghị quyết + biên bản họp **HĐQT** nếu không làm thay đổi Điều lệ ngoài họ, tên, chữ ký NĐDTPL.'
        ] },
        { t: 'points', title: 'Thay đổi ngành, nghề kinh doanh', items: [
          'DN được **tự do kinh doanh ngành nghề luật không cấm** [[Điều 7 LDN 2020]]; ghi mã ngành theo Hệ thống ngành kinh tế Việt Nam (QĐ 27/2018/QĐ-TTg; lưu ý đã có hệ thống ngành mới thay thế nếu áp dụng).',
          'Hồ sơ: Thông báo thay đổi nội dung đăng ký DN + nghị quyết/quyết định (và biên bản họp) của cơ quan có thẩm quyền; nộp Phòng ĐKKD nơi đặt trụ sở chính trong **10 ngày** kể từ ngày có thay đổi.',
          'Ngành nghề kinh doanh **có điều kiện** (Phụ lục IV Luật Đầu tư): đăng ký xong vẫn phải đáp ứng điều kiện suốt quá trình hoạt động.'
        ] },
        { t: 'points', title: 'Thay đổi địa chỉ trụ sở chính', items: [
          '**Không làm thay đổi cơ quan thuế quản lý**: chỉ cần đăng ký thay đổi tại Phòng ĐKKD.',
          '**Làm thay đổi cơ quan thuế quản lý** (đặc biệt chuyển sang tỉnh khác): phải làm thủ tục với **cơ quan thuế nơi chuyển đi** trước (chốt nghĩa vụ thuế), sau đó mới đăng ký thay đổi tại Phòng ĐKKD **nơi chuyển đến**.',
          'Sau thay đổi: cập nhật con dấu (nếu dấu có địa chỉ), biển hiệu, hóa đơn, thông báo đối tác, ngân hàng.'
        ] },
        { t: 'update', text: 'Đề cương trích **Điều 49, 50, 54, 56, 62 NĐ 01/2021/NĐ-CP** – nghị định này đã được thay thế bởi **NĐ 168/2025/NĐ-CP**. Khi làm bài, trích "theo Nghị định 168/2025/NĐ-CP về đăng ký doanh nghiệp" và nêu nội dung thủ tục; tránh trích số điều của NĐ 01/2021.' }
      ]
    }
  ],
  flashcards: [
    { q: 'Số lượng thành viên công ty TNHH 2TV trở lên?', a: 'Từ 02 đến 50 thành viên (cá nhân hoặc tổ chức).', law: 'Điều 46 LDN 2020' },
    { q: 'Số cổ đông tối thiểu của công ty cổ phần?', a: 'Tối thiểu 03 cổ đông, không hạn chế số lượng tối đa.', law: 'Điều 111 LDN 2020' },
    { q: 'DNTN có tư cách pháp nhân không? Chủ DNTN chịu trách nhiệm thế nào?', a: 'Không có tư cách pháp nhân. Chủ DNTN chịu trách nhiệm bằng toàn bộ tài sản của mình (vô hạn).', law: 'Điều 188 LDN 2020' },
    { q: 'Chủ DNTN có được góp vốn, mua cổ phần công ty TNHH/CTCP không?', a: 'ĐƯỢC. Chỉ DNTN (doanh nghiệp) bị cấm góp vốn/mua cổ phần; chủ DNTN với tư cách cá nhân không bị cấm (chỉ không được đồng thời là chủ hộ KD, TV hợp danh).', law: 'Điều 188 LDN 2020' },
    { q: 'Mỗi cá nhân được thành lập bao nhiêu DNTN?', a: 'Chỉ 01 DNTN.', law: 'khoản 3 Điều 188 LDN 2020' },
    { q: 'Thời hạn cơ quan ĐKKD cấp GCN ĐKDN?', a: '03 ngày làm việc kể từ ngày nhận hồ sơ hợp lệ.', law: 'Điều 26 LDN 2020' },
    { q: 'Nghị định hiện hành về đăng ký doanh nghiệp?', a: 'Nghị định 168/2025/NĐ-CP (hiệu lực 01/7/2025), thay thế NĐ 01/2021/NĐ-CP.' },
    { q: 'Cơ quan đăng ký kinh doanh cấp tỉnh hiện nay?', a: 'Phòng Đăng ký kinh doanh thuộc Sở Tài chính (sau khi Sở KH&ĐT hợp nhất vào Sở Tài chính năm 2025).' },
    { q: 'Chi nhánh khác VPĐD ở điểm cốt lõi nào?', a: 'Chi nhánh được kinh doanh (thực hiện toàn bộ/một phần chức năng của DN); VPĐD chỉ đại diện theo ủy quyền, không kinh doanh.', law: 'Điều 44 LDN 2020' },
    { q: 'Ai là NĐDTPL của công ty hợp danh? Của DNTN?', a: 'Hợp danh: các thành viên hợp danh. DNTN: chủ DNTN.', law: 'Điều 184, 190 LDN 2020' },
    { q: 'DN phải đảm bảo điều kiện gì về NĐDTPL cư trú?', a: 'Luôn có ít nhất một NĐDTPL cư trú tại Việt Nam.', law: 'Điều 12 LDN 2020' },
    { q: 'Thời hạn đăng ký thay đổi nội dung ĐKDN?', a: '10 ngày kể từ ngày có thay đổi.', law: 'Điều 30 LDN 2020' },
    { q: 'Vì sao công ty hợp danh không chuyển đổi sang loại hình khác được?', a: 'TV hợp danh chịu trách nhiệm vô hạn, liên đới; kể cả sau khi rút/chuyển nhượng hết vốn vẫn liên đới chịu trách nhiệm 2 năm với nghĩa vụ phát sinh trước đó → LDN không quy định chuyển đổi cho loại hình này.' },
    { q: 'Lệ phí môn bài hiện nay?', a: 'Đã bãi bỏ từ 01/01/2026 theo Nghị quyết 198/2025/QH15.' }
  ],
  quiz: [
    { q: 'Khách hàng muốn thành lập DN với 4 người bạn, muốn kiểm soát chặt việc người ngoài vào công ty. Loại hình phù hợp nhất?', options: ['Công ty cổ phần', 'Công ty TNHH 2 thành viên trở lên', 'Doanh nghiệp tư nhân', 'Công ty TNHH 1 thành viên'], answer: 1, explain: 'TNHH 2TV: thành viên muốn chuyển nhượng phải chào bán cho thành viên còn lại trước (Điều 52) → "tính đóng", kiểm soát được người vào.' },
    { q: 'Loại hình nào KHÔNG có tư cách pháp nhân?', options: ['Công ty hợp danh', 'Công ty TNHH 1TV', 'Doanh nghiệp tư nhân', 'Công ty cổ phần'], answer: 2 },
    { q: 'Ông A là chủ DNTN X. Phương án nào hợp pháp?', options: ['DNTN X mua 30% cổ phần công ty Y', 'Ông A thành lập thêm DNTN Z', 'Ông A góp vốn vào công ty TNHH Y với tư cách cá nhân', 'Ông A làm thành viên hợp danh công ty hợp danh K'], answer: 2, explain: 'Khoản 3, 4 Điều 188 LDN 2020: mỗi cá nhân chỉ lập 1 DNTN; chủ DNTN không được là TV hợp danh; DNTN không được góp vốn. Cá nhân chủ DNTN vẫn được góp vốn.' },
    { q: 'Văn bản hiện hành quy định chi tiết thủ tục đăng ký doanh nghiệp?', options: ['NĐ 88/2006/NĐ-CP', 'NĐ 01/2021/NĐ-CP', 'NĐ 168/2025/NĐ-CP', 'NĐ 78/2015/NĐ-CP'], answer: 2 },
    { q: 'Chức năng nào VPĐD KHÔNG được thực hiện?', options: ['Đại diện theo ủy quyền cho lợi ích DN', 'Ký hợp đồng thuê văn phòng cho chính VPĐD', 'Ký hợp đồng bán hàng phát sinh doanh thu', 'Nghiên cứu, xúc tiến thị trường'], answer: 2 },
    { q: 'Công ty TNHH 2TV thay đổi người đại diện theo pháp luật, hồ sơ cần:', options: ['Chỉ cần thông báo do giám đốc ký', 'Thông báo + giấy tờ pháp lý NĐDTPL mới + nghị quyết, quyết định và biên bản họp HĐTV', 'Nghị quyết ĐHĐCĐ', 'Quyết định của chủ sở hữu'], answer: 1 },
    { q: 'Theo LDN 2020, việc sử dụng con dấu doanh nghiệp:', options: ['Phải đăng ký mẫu dấu tại công an', 'Phải thông báo mẫu dấu với Phòng ĐKKD trước khi sử dụng', 'DN tự quyết định loại, số lượng, hình thức, nội dung dấu', 'Bắt buộc mỗi DN chỉ có 1 con dấu'], answer: 2, law: 'Điều 43 LDN 2020' }
  ],
  truefalse: [
    { s: 'Cán bộ, công chức không được góp vốn vào công ty TNHH trong mọi trường hợp.', answer: false, explain: 'Khoản 2 Điều 17 cấm cán bộ, công chức thành lập, quản lý DN. Quyền góp vốn (khoản 3 Điều 17) hẹp hơn: chỉ cấm trong một số trường hợp (VD góp vốn vào DN trong lĩnh vực mình trực tiếp quản lý theo luật phòng chống tham nhũng).' },
    { s: 'Doanh nghiệp tư nhân được phát hành trái phiếu.', answer: false, explain: 'DNTN không được phát hành bất kỳ loại chứng khoán nào (khoản 2 Điều 188).' },
    { s: 'Công ty TNHH được phát hành trái phiếu.', answer: true, explain: 'Công ty TNHH không được phát hành cổ phần (trừ khi chuyển đổi thành CTCP) nhưng được phát hành trái phiếu theo quy định.' },
    { s: 'Doanh nghiệp được đặt trụ sở tại căn hộ chung cư dùng để ở.', answer: false, explain: 'Luật Nhà ở cấm sử dụng căn hộ chung cư vào mục đích không phải để ở.' },
    { s: 'Doanh nghiệp có thể có nhiều người đại diện theo pháp luật.', answer: true, explain: 'Công ty TNHH và CTCP có thể có một hoặc nhiều NĐDTPL (Điều 12).' },
    { s: 'Chi nhánh của doanh nghiệp có tư cách pháp nhân và có thể tự chịu trách nhiệm bằng tài sản riêng.', answer: false },
    { s: 'Nghị định 01/2021/NĐ-CP vẫn là căn cứ hiện hành về đăng ký doanh nghiệp.', answer: false, explain: 'Đã bị thay thế bởi Nghị định 168/2025/NĐ-CP (hiệu lực 01/7/2025).' },
    { s: 'Thành viên hợp danh phải là cá nhân.', answer: true }
  ],
  fill: [
    { text: 'Công ty TNHH 2TV trở lên có từ {{2|02|hai}} đến {{50}} thành viên.' },
    { text: 'Cơ quan ĐKKD cấp GCN ĐKDN trong thời hạn {{3|03|ba}} ngày làm việc kể từ ngày nhận hồ sơ hợp lệ.' },
    { text: 'DN phải đăng ký thay đổi nội dung GCN ĐKDN trong thời hạn {{10|mười}} ngày kể từ ngày có thay đổi.' },
    { text: 'Nghị định hiện hành về đăng ký doanh nghiệp là Nghị định số {{168/2025/NĐ-CP|168/2025|168}}.' },
    { text: 'Công ty cổ phần phải có tối thiểu {{3|03|ba}} cổ đông.' }
  ],
  match: [
    { title: 'Nối loại hình với đặc điểm đặc trưng', pairs: [
      ['Doanh nghiệp tư nhân', 'Không tư cách pháp nhân, chủ chịu trách nhiệm vô hạn'],
      ['Công ty hợp danh', 'Ít nhất 2 thành viên hợp danh là cá nhân, liên đới chịu trách nhiệm vô hạn'],
      ['Công ty cổ phần', 'Được phát hành cổ phần để huy động vốn'],
      ['Công ty TNHH 2TV', 'Tối đa 50 thành viên, chuyển nhượng vốn phải chào bán nội bộ trước'],
      ['Công ty TNHH 1TV', 'Một tổ chức hoặc cá nhân làm chủ sở hữu']
    ] },
    { title: 'Nối loại hình với người đại diện theo pháp luật', pairs: [
      ['DNTN', 'Chủ doanh nghiệp tư nhân'],
      ['Công ty hợp danh', 'Các thành viên hợp danh'],
      ['TNHH 2TV (Điều lệ không quy định khác)', 'Chủ tịch HĐTV hoặc Giám đốc/TGĐ'],
      ['CTCP chỉ có 1 NĐDTPL (Điều lệ không quy định)', 'Chủ tịch HĐQT hoặc Giám đốc/TGĐ']
    ] }
  ],
  order: [
    { title: 'Sắp xếp các bước tư vấn thành lập công ty', items: ['Tiếp nhận yêu cầu, kiểm tra điều kiện chủ thể, ngành nghề, tên', 'Tư vấn loại hình và mô hình quản trị', 'Soạn hồ sơ (Điều lệ, danh sách thành viên, giấy đề nghị)', 'Nộp hồ sơ tại Phòng ĐKKD – Sở Tài chính (qua mạng)', 'Nhận GCN ĐKDN và công bố thông tin', 'Làm con dấu, mở tài khoản, đăng ký thuế điện tử, hóa đơn', 'Góp đủ vốn trong 90 ngày & đáp ứng điều kiện ngành nghề'] },
    { title: 'Thay đổi trụ sở chính sang tỉnh khác', items: ['Họp, ra nghị quyết/quyết định thay đổi trụ sở', 'Làm thủ tục với cơ quan thuế nơi chuyển đi (chốt nghĩa vụ thuế)', 'Nhận thông báo chuyển địa điểm của cơ quan thuế', 'Nộp hồ sơ đăng ký thay đổi tại Phòng ĐKKD nơi chuyển đến', 'Nhận GCN ĐKDN mới, cập nhật dấu, biển hiệu, hóa đơn, thông báo đối tác'] }
  ],
  cases: [
    {
      title: 'Công ty TNHH Phan Tâm – thuê người ngoài làm Chủ tịch HĐTV',
      source: 'Đề thi trong đề cương (tình tiết độc lập)',
      facts: 'Công ty TNHH Phan Tâm kinh doanh vật tư điện, trụ sở Hà Nội, có 3 thành viên X, Y, Z; ông X là Chủ tịch HĐTV kiêm Giám đốc. Tháng 4, tại cuộc họp HĐTV, ông X thông báo không tiếp tục giữ chức Chủ tịch HĐTV. HĐTV quyết định **thuê ông H (không góp vốn)** làm Chủ tịch HĐTV và người đại diện theo pháp luật; bầu ông P làm Giám đốc.',
      questions: [
        {
          q: 'Quyết định của HĐTV có hợp pháp không? Luật sư tư vấn hướng xử lý.',
          answer: [
            '**Thuê ông H làm Chủ tịch HĐTV: không hợp pháp.** Chủ tịch HĐTV do HĐTV **bầu một thành viên** làm Chủ tịch [[khoản 1 Điều 56 LDN 2020]]; HĐTV gồm tất cả thành viên công ty – là người sở hữu phần vốn góp [[khoản 1 Điều 55, khoản 29 Điều 4 LDN]]. Ông H không góp vốn → không thể là Chủ tịch HĐTV.',
            '**Thuê ông H làm NĐDTPL**: TNHH 2TV phải có ít nhất 1 NĐDTPL là **Chủ tịch HĐTV hoặc GĐ/TGĐ** [[khoản 3 Điều 54 LDN]] → ông H không đủ điều kiện, trừ khi được **thuê làm GĐ/TGĐ**.',
            '**Bầu ông P làm Giám đốc**: hợp pháp nếu ông P đáp ứng tiêu chuẩn, điều kiện làm GĐ [[Điều 64 LDN]] (không thuộc đối tượng bị cấm quản lý DN, có trình độ chuyên môn/kinh nghiệm theo Điều lệ...).',
            '**Hướng xử lý**: HĐTV họp lại, bầu một thành viên (X, Y hoặc Z) làm Chủ tịch HĐTV; nếu muốn ông H điều hành thì thuê ông H làm Giám đốc (thay ông P) và là NĐDTPL; sửa Điều lệ nếu cần; đăng ký thay đổi NĐDTPL tại Phòng ĐKKD (NĐ 168/2025).'
          ]
        }
      ]
    }
  ]
});

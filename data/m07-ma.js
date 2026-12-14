(window.COURSE = window.COURSE || []).push({
  id: 'ma',
  icon: '🤝',
  title: 'Mua bán – sáp nhập (M&A) & thẩm định pháp lý',
  summary: 'Các hình thức M&A, rủi ro pháp lý – tài chính – thị trường, danh mục tài liệu thẩm định (due diligence), tập trung kinh tế, cấu trúc giao dịch.',
  lessons: [
    {
      title: 'Hình thức M&A & lựa chọn cấu trúc',
      blocks: [
        { t: 'tldr', text: 'Hai cách "mua" một doanh nghiệp: **mua cổ phần/phần vốn góp** (mua cả pháp nhân – thừa hưởng mọi quyền & **nghĩa vụ, nợ tiềm ẩn**) hoặc **mua tài sản/dự án** (chọn lọc tài sản, ít rủi ro nợ cũ nhưng thủ tục chuyển giao từng tài sản). Ngoài ra là **tổ chức lại**: sáp nhập, hợp nhất, chia, tách [[Điều 198–201 LDN 2020]].' },
        { t: 'table', title: 'So sánh các hình thức tổ chức lại', head: ['Hình thức', 'Bản chất', 'Hệ quả'], rows: [
          ['**Sáp nhập**', 'Một hoặc một số công ty chuyển toàn bộ tài sản, quyền, nghĩa vụ sang công ty khác (công ty nhận sáp nhập)', 'Công ty bị sáp nhập **chấm dứt tồn tại**; công ty nhận sáp nhập kế thừa quyền, nghĩa vụ'],
          ['**Hợp nhất**', 'Hai hoặc nhiều công ty hợp nhất thành **một công ty mới**', 'Các công ty bị hợp nhất chấm dứt tồn tại'],
          ['**Chia**', 'Chia công ty thành nhiều công ty mới', 'Công ty bị chia chấm dứt tồn tại'],
          ['**Tách**', 'Tách một phần tài sản, quyền, nghĩa vụ để lập công ty mới', 'Công ty bị tách **vẫn tồn tại**'],
          ['**Mua lại cổ phần/vốn góp**', 'NĐT mua cổ phần/phần vốn góp để nắm quyền kiểm soát', 'Pháp nhân giữ nguyên, thay đổi chủ sở hữu']
        ] },
        { t: 'points', title: 'Lưu ý khi chọn cấu trúc', items: [
          'Mua công ty có **đất thuê** của Nhà nước: kiểm tra hình thức thuê (trả tiền hằng năm/một lần), thời hạn còn lại, nghĩa vụ tài chính – vì quyền đối với đất đi theo công ty khi mua cổ phần.',
          'Giao dịch có thể phải **thông báo tập trung kinh tế** với Ủy ban Cạnh tranh Quốc gia nếu đạt ngưỡng (tổng tài sản/doanh thu/giá trị giao dịch/thị phần) [[Luật Cạnh tranh 2018]], [[NĐ 35/2020/NĐ-CP]].',
          'NĐT nước ngoài mua cổ phần/vốn góp: kiểm tra **tỷ lệ sở hữu tối đa** theo cam kết quốc tế, điều kiện tiếp cận thị trường, thủ tục **đăng ký góp vốn, mua cổ phần** (xem chuyên đề Đầu tư).',
          'Doanh nghiệp nhận sáp nhập, mua lại **kế thừa quyền và nghĩa vụ** của DN bị sáp nhập, trừ thỏa thuận khác.'
        ] }
      ]
    },
    {
      title: 'Nhận diện rủi ro trong M&A',
      blocks: [
        { t: 'tldr', text: 'Ba nhóm rủi ro: **Pháp lý** (giấy phép, vốn, tài sản, hợp đồng, lao động, tranh chấp, xử phạt) – **Tài chính** (vốn góp ảo, định giá tài sản sai, nợ thuế, nợ đối tác) – **Thị trường & khác** (lợi thế cạnh tranh, công nghệ, nhân sự chủ chốt).' },
        { t: 'points', title: 'Rủi ro pháp lý điển hình', items: [
          'Thành viên/cổ đông **chưa góp đủ vốn**, vốn góp không minh bạch;',
          '**Giấy phép** kinh doanh có điều kiện hết hạn, không còn đáp ứng điều kiện;',
          'Tài sản (đất, nhà xưởng, SHTT) **không đứng tên công ty**, đang thế chấp, tranh chấp;',
          'Hợp đồng quan trọng có điều khoản **thay đổi quyền kiểm soát (change of control)**;',
          'Nợ BHXH, lương, tranh chấp lao động; vi phạm môi trường, PCCC;',
          'Đang bị **kiện tụng**, bị xử phạt, thanh tra.'
        ] },
        { t: 'points', title: 'Công cụ hạn chế rủi ro', items: [
          'Ký **thỏa thuận bảo mật (NDA)**, biên bản ghi nhớ (MOU/LOI) trước khi trao đổi thông tin;',
          'Thực hiện **thẩm định pháp lý (Legal DD)** + thẩm định tài chính (kiểm toán độc lập) + thẩm định giá;',
          'Trong SPA: **cam đoan & bảo đảm** của bên bán, **bồi hoàn (indemnity)**, điều kiện tiên quyết, **giữ lại một phần giá mua (escrow/holdback)**, thanh toán theo đợt, quyền chấm dứt.'
        ] }
      ]
    },
    {
      title: 'Danh mục tài liệu thẩm định pháp lý (Due Diligence)',
      blocks: [
        { t: 'steps', title: '8 nhóm hồ sơ cần yêu cầu bên bán cung cấp', items: [
          '**Hồ sơ thành lập & hoạt động**: GCN ĐKDN các lần thay đổi, giấy phép con, Điều lệ hiện hành, quy chế nội bộ.',
          '**Hồ sơ về vốn chủ sở hữu**: thỏa thuận/hợp đồng góp vốn, HĐ chuyển nhượng vốn/cổ phần, sổ đăng ký thành viên/cổ đông, giấy chứng nhận vốn góp, biên bản định giá tài sản góp vốn, **chứng từ chuyển tiền góp vốn**.',
          '**Nhân sự & cơ cấu tổ chức**: nghị quyết, biên bản họp HĐTV/HĐQT/ĐHĐCĐ về bổ nhiệm, miễn nhiệm, kỷ luật vị trí chủ chốt.',
          '**Lao động**: HĐLĐ, nội quy, thỏa ước, thang bảng lương, BHXH.',
          '**Tài sản**: GCN QSDĐ, hợp đồng thuê đất/nhà xưởng, tài sản cố định, **tài sản SHTT** (nhãn hiệu, sáng chế), tài sản bảo đảm.',
          '**Hợp đồng**: hợp đồng tín dụng, bảo lãnh, hợp đồng với khách hàng/nhà cung cấp lớn.',
          '**Thuế, kế toán, ngân hàng**: BCTC 03 năm gần nhất (có kiểm toán), sổ sách kế toán, xác nhận số dư và sao kê tài khoản.',
          '**Xử phạt, tranh chấp, tố tụng**: danh sách vụ kiện, biên bản xử phạt, thanh tra, kiểm tra.'
        ] },
        { t: 'tip', text: 'Nhớ 8 nhóm bằng câu: "**Lập – Vốn – Người – Lao – Sản – Đồng – Thuế – Kiện**" (Thành lập, Vốn, Nhân sự, Lao động, Tài sản, Hợp đồng, Thuế, Tranh chấp).' }
      ]
    }
  ],
  flashcards: [
    { q: 'Sáp nhập khác hợp nhất ở điểm nào?', a: 'Sáp nhập: công ty bị sáp nhập chấm dứt, công ty nhận sáp nhập tồn tại và kế thừa. Hợp nhất: các công ty cũ đều chấm dứt, lập công ty mới.', law: 'Điều 200, 201 LDN 2020' },
    { q: 'Chia và tách công ty khác nhau thế nào?', a: 'Chia: công ty bị chia chấm dứt tồn tại. Tách: công ty bị tách vẫn tồn tại.', law: 'Điều 198, 199 LDN 2020' },
    { q: '3 nhóm rủi ro trong M&A?', a: 'Rủi ro pháp lý; rủi ro tài chính; rủi ro thị trường và rủi ro khác (công nghệ, nhân sự...).' },
    { q: 'Văn bản điều chỉnh tập trung kinh tế?', a: 'Luật Cạnh tranh 2018 và Nghị định 35/2020/NĐ-CP (ngưỡng thông báo tập trung kinh tế).' },
    { q: '8 nhóm tài liệu thẩm định pháp lý?', a: 'Thành lập & hoạt động; vốn chủ sở hữu; nhân sự & cơ cấu; lao động; tài sản (gồm SHTT); hợp đồng; thuế – kế toán – ngân hàng; xử phạt – tranh chấp – tố tụng.' },
    { q: 'Mua cổ phần khác mua tài sản (asset deal) ở rủi ro nào?', a: 'Mua cổ phần: thừa hưởng cả nghĩa vụ, nợ tiềm ẩn của pháp nhân. Mua tài sản: chọn lọc tài sản, hạn chế nợ cũ, nhưng phải làm thủ tục chuyển giao từng tài sản, giấy phép.' }
  ],
  quiz: [
    { q: 'Công ty A chuyển toàn bộ tài sản, quyền, nghĩa vụ sang công ty B, A chấm dứt tồn tại. Đây là:', options: ['Hợp nhất', 'Sáp nhập', 'Tách', 'Chuyển đổi'], answer: 1 },
    { q: 'Công cụ nào trong SPA bảo vệ bên mua khỏi nợ tiềm ẩn phát hiện sau giao dịch?', options: ['Điều khoản bất khả kháng', 'Cam đoan, bảo đảm và bồi hoàn (indemnity) của bên bán', 'Điều khoản luật áp dụng', 'Điều khoản bảo mật'], answer: 1 },
    { q: 'Tài liệu nào chứng minh thành viên đã thực góp vốn?', options: ['Điều lệ công ty', 'GCN ĐKDN', 'Chứng từ chuyển tiền/biên bản giao nhận tài sản góp vốn', 'Danh sách thành viên'], answer: 2, explain: 'Điều lệ, GCN ĐKDN chỉ ghi vốn cam kết/đăng ký; chứng từ thực góp mới chứng minh.' }
  ],
  truefalse: [
    { s: 'Trong tách công ty, công ty bị tách chấm dứt tồn tại.', answer: false },
    { s: 'Doanh nghiệp nhận sáp nhập kế thừa quyền và nghĩa vụ của doanh nghiệp bị sáp nhập, trừ trường hợp các bên có thỏa thuận khác.', answer: true },
    { s: 'GCN ĐKDN là bằng chứng đầy đủ cho việc các thành viên đã góp đủ vốn điều lệ.', answer: false }
  ],
  fill: [
    { text: 'Ngưỡng thông báo tập trung kinh tế được hướng dẫn tại Nghị định {{35/2020/NĐ-CP|35/2020|35}}.' }
  ],
  match: [
    { title: 'Nối rủi ro với tài liệu cần kiểm tra', pairs: [
      ['Vốn góp ảo', 'Chứng từ chuyển tiền góp vốn, biên bản định giá'],
      ['Đất không đứng tên công ty', 'GCN QSDĐ, hợp đồng thuê đất'],
      ['Nợ thuế', 'BCTC kiểm toán, quyết toán thuế'],
      ['Kiện tụng tiềm ẩn', 'Danh sách vụ kiện, biên bản xử phạt'],
      ['Người ký không có thẩm quyền', 'Điều lệ, nghị quyết bổ nhiệm, ủy quyền']
    ] }
  ],
  order: [
    { title: 'Các giai đoạn chính của một thương vụ mua lại doanh nghiệp', items: ['Ký thỏa thuận bảo mật (NDA) và MOU/LOI', 'Thẩm định pháp lý, tài chính, định giá', 'Đàm phán cấu trúc giao dịch và hợp đồng mua bán (SPA)', 'Thực hiện điều kiện tiên quyết, xin chấp thuận (cạnh tranh, đầu tư)', 'Ký kết, thanh toán, chuyển giao (closing)', 'Đăng ký thay đổi thành viên/cổ đông, hậu sáp nhập'] }
  ],
  cases: []
});

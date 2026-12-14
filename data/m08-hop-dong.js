(window.COURSE = window.COURSE || []).push({
  id: 'hop-dong',
  icon: '📝',
  title: 'Hợp đồng thương mại: soạn thảo, rà soát, chế tài',
  summary: 'Quan hệ LTM – BLDS, hiệu lực hợp đồng, các điều khoản chủ yếu, thanh toán bằng ngoại tệ, phạt vi phạm 8%, bồi thường, đặt cọc, bất khả kháng, chấm dứt hợp đồng, HĐ nguyên tắc, BCC.',
  lessons: [
    {
      title: 'Luật Thương mại và Bộ luật Dân sự – áp dụng thế nào?',
      blocks: [
        { t: 'tldr', text: 'LTM 2005 là **luật riêng**, BLDS 2015 là **luật chung**: hoạt động thương mại áp dụng LTM và luật chuyên ngành trước; vấn đề LTM không quy định (giao kết, hiệu lực, vô hiệu, biện pháp bảo đảm...) → áp dụng BLDS [[Điều 4 LTM 2005]].' },
        { t: 'table', title: 'Hợp đồng dân sự vs hợp đồng thương mại', head: ['Tiêu chí', 'HĐ dân sự', 'HĐ thương mại'], rows: [
          ['Chủ thể', 'Mọi cá nhân, tổ chức', 'Ít nhất một bên là thương nhân'],
          ['Mục đích', 'Tiêu dùng, sinh hoạt; có thể có hoặc không sinh lợi', 'Sinh lợi'],
          ['Phạt vi phạm', 'Các bên tự thỏa thuận, **không giới hạn** mức phạt (trừ luật khác quy định) [[Điều 418 BLDS]]', 'Tối đa **8%** giá trị phần nghĩa vụ bị vi phạm [[Điều 301 LTM]] (trừ dịch vụ giám định – Điều 266)'],
          ['Lãi chậm trả', 'Theo Điều 357, 468 BLDS (không thỏa thuận: 10%/năm)', 'Lãi trên số tiền chậm trả theo **lãi suất nợ quá hạn trung bình trên thị trường** tại thời điểm thanh toán [[Điều 306 LTM]] (trừ thỏa thuận khác)'],
          ['Cơ quan giải quyết', 'Tòa án (hoặc trọng tài nếu luật cho phép)', 'Tòa án hoặc **Trọng tài thương mại**']
        ] },
        { t: 'points', title: 'Bên không nhằm mục đích sinh lợi có thể chọn áp dụng LTM', items: [
          'LTM điều chỉnh cả hoạt động không nhằm mục đích sinh lợi của một bên trong giao dịch với thương nhân, nếu bên đó **chọn áp dụng LTM** [[khoản 3 Điều 1 LTM 2005]].'
        ] }
      ]
    },
    {
      title: 'Rà soát hiệu lực hợp đồng – bước tiên quyết',
      blocks: [
        { t: 'tldr', text: 'Trước khi tư vấn tranh chấp/rà soát hợp đồng, luôn kiểm tra **4 điều kiện có hiệu lực** [[Điều 117 BLDS 2015]]: **Chủ thể** có năng lực – **Tự nguyện** – **Mục đích, nội dung** không vi phạm điều cấm, không trái đạo đức xã hội – **Hình thức** (khi luật quy định).' },
        { t: 'tip', text: 'Nhớ "**C–T–M–H**": Chủ thể, Tự nguyện, Mục đích/nội dung, Hình thức.' },
        { t: 'points', title: 'Checklist rà soát khi khách hàng sắp ký', items: [
          '**Thẩm quyền ký**: người ký có phải NĐDTPL theo GCN ĐKDN/Điều lệ? Nếu người khác ký → có **giấy ủy quyền** hợp lệ? Giao dịch có cần **HĐTV/HĐQT/ĐHĐCĐ chấp thuận** (giá trị lớn, người có liên quan)?',
          '**Ngành nghề kinh doanh** của các bên có phù hợp đối tượng hợp đồng? Hàng hóa có thuộc diện cấm/hạn chế/kinh doanh có điều kiện?',
          '**Đồng tiền thanh toán, ghi giá**: giao dịch giữa người cư trú trên lãnh thổ VN phải bằng **VND** – ghi giá, thanh toán bằng ngoại tệ là vi phạm Pháp lệnh Ngoại hối → điều khoản/hợp đồng có nguy cơ **vô hiệu** [[Điều 117, 122/123 BLDS]].',
          '**Hình thức**: hợp đồng có phải lập văn bản, công chứng, chứng thực, đăng ký không (QSDĐ, nhà ở...)?',
          '**Sự đồng thuận** của tất cả đồng sở hữu (tài sản chung vợ chồng, tài sản chung của nhóm).'
        ] },
        { t: 'warn', text: 'Ghi giá bằng USD trong hợp đồng mua bán nội địa: đề cương nêu căn cứ **Điều 22 Pháp lệnh Ngoại hối 2005 (sđ 2013)** và **Điều 3 Thông tư 32/2013/TT-NHNN** – hạn chế sử dụng ngoại hối trên lãnh thổ VN; trước đây NQ 04/2003/NQ-HĐTP cho phép "ghi giá ngoại tệ, thanh toán VND" nhưng **đã hết hiệu lực** → nay ghi giá bằng ngoại tệ cũng bị coi là vi phạm (trừ trường hợp được phép).' },
        { t: 'points', title: 'Hậu quả hợp đồng vô hiệu (Điều 131 BLDS 2015)', items: [
          'Không làm phát sinh, thay đổi, chấm dứt quyền, nghĩa vụ **từ thời điểm xác lập**;',
          '**Khôi phục tình trạng ban đầu**, hoàn trả những gì đã nhận (không hoàn trả được bằng hiện vật thì trị giá thành tiền);',
          'Bên ngay tình trong việc thu hoa lợi, lợi tức không phải hoàn trả;',
          'Bên **có lỗi gây thiệt hại phải bồi thường**.',
          'HĐ vô hiệu do vi phạm **hình thức**: nếu đã thực hiện **ít nhất 2/3 nghĩa vụ**, Tòa án có thể công nhận hiệu lực theo yêu cầu [[Điều 129 BLDS]].'
        ] }
      ]
    },
    {
      title: 'Các điều khoản chủ yếu & kỹ năng soạn thảo',
      blocks: [
        { t: 'tldr', text: '"Có dự thảo tốt coi như xong 50% đàm phán." Cấu trúc HĐ: **Phần mở đầu (chủ thể, căn cứ) → Định nghĩa → Đối tượng → Chất lượng, số lượng → Giá, thanh toán → Giao hàng → Quyền & nghĩa vụ → Bảo hành → Phạt & bồi thường → Bất khả kháng → Chấm dứt → Tranh chấp → Điều khoản chung**.' },
        { t: 'points', title: 'Những lưu ý vàng khi soạn từng điều khoản', items: [
          '**Chủ thể**: ghi đúng tên, mã số DN, địa chỉ, NĐDTPL theo GCN ĐKDN; kiểm tra thẩm quyền trước khi ký.',
          '**Căn cứ ký kết**: chọn văn bản pháp luật làm căn cứ = **chọn luật điều chỉnh**; chỉ ghi văn bản còn hiệu lực (BLDS 2015, LTM 2005...).',
          '**Hiệu lực**: mặc định từ thời điểm **bên sau cùng ký** (trừ HĐ phải công chứng, chứng thực...).',
          '**Tên hàng**: dùng tên riêng + xuất xứ/nhà sản xuất/model/catalogue; không dùng tên chung chung.',
          '**Chất lượng**: dẫn chiếu tiêu chuẩn (TCVN, tiêu chuẩn cơ sở, mẫu), cách kiểm tra, cơ quan giám định khi có tranh chấp.',
          '**Số lượng**: đơn vị tính, phương pháp xác định, **dung sai** (hàng rời, hàng chịu ảnh hưởng thời tiết).',
          '**Giá**: giá cố định hay giá điều chỉnh (công thức), đã gồm **thuế GTGT, phí vận chuyển, bốc dỡ, bảo hiểm** chưa; đồng tiền **VND**.',
          '**Giao hàng**: thời hạn (hợp lý với khoảng cách), địa điểm cụ thể (kho nào), người nhận có thẩm quyền ký biên bản, chuyển rủi ro, Incoterms (HĐ quốc tế), giao nhiều đợt.',
          '**Thanh toán**: phương thức (chuyển khoản, L/C, nhờ thu), thời hạn, hạn mức công nợ, lãi chậm trả.',
          '**Đơn phương chấm dứt**: căn cứ + **thời hạn báo trước**.'
        ] },
        { t: 'table', title: 'Điều khoản giao hàng – checklist', head: ['Nhóm', 'Nội dung cần có'], rows: [
          ['Thời gian', 'Ngày giao, giao từng đợt, hậu quả chậm giao'],
          ['Địa điểm', 'Nơi giao chính & địa điểm thay thế'],
          ['Vận tải', 'Phương tiện, đóng gói, ký mã hiệu, chứng từ'],
          ['Rủi ro & quyền sở hữu', 'Thời điểm chuyển rủi ro, chuyển quyền sở hữu, bảo hiểm'],
          ['Điều kiện cơ sở', 'Incoterms phù hợp (với HĐ quốc tế)']
        ] }
      ]
    },
    {
      title: 'Chế tài: phạt vi phạm, bồi thường thiệt hại, đặt cọc',
      blocks: [
        { t: 'tldr', text: 'Trong thương mại: **phạt vi phạm chỉ áp dụng khi có thỏa thuận**, mức tối đa **8% giá trị phần nghĩa vụ bị vi phạm**. Có thể **vừa phạt vừa bồi thường** nếu có thỏa thuận phạt [[Điều 307 LTM]].' },
        { t: 'update', text: '**Sắp thay đổi lớn:** Luật 27/2026/QH16 (thông qua 13/11/2026) **bãi bỏ toàn bộ Chương VII LTM (chế tài) từ 01/01/2028** → bỏ trần phạt 8%; HĐ giao kết từ 01/01/2028 áp dụng chế tài theo **BLDS 2015** (phạt theo thỏa thuận – Điều 418). HĐ giao kết trước ngày đó vẫn áp dụng LTM. **Thi hiện nay: vẫn dùng Điều 294, 300–312 LTM**, có thể ghi chú thêm điểm mới này để ghi điểm.' },
        { t: 'points', title: 'Bồi thường thiệt hại (Điều 302–305 LTM)', items: [
          '**Căn cứ** (Điều 303): có hành vi vi phạm hợp đồng + có thiệt hại thực tế + hành vi vi phạm là **nguyên nhân trực tiếp** gây thiệt hại.',
          '**Giá trị bồi thường**: tổn thất thực tế, trực tiếp + **khoản lợi trực tiếp đáng lẽ được hưởng** (Điều 302).',
          '**Nghĩa vụ chứng minh** tổn thất thuộc bên yêu cầu bồi thường (Điều 304).',
          '**Nghĩa vụ hạn chế tổn thất** (Điều 305): bên yêu cầu phải áp dụng biện pháp hợp lý hạn chế tổn thất, kể cả khoản lợi bị mất; không làm thì bên vi phạm được giảm bớt bồi thường.'
        ] },
        { t: 'tip', text: '**Tư vấn hạn chế mức bồi thường cho khách hàng (bên có thể vi phạm)**: viện dẫn Điều 302 (chỉ bồi thường tổn thất thực tế, trực tiếp), Điều 304 (bên kia phải chứng minh), Điều 305 (bên kia phải hạn chế tổn thất); soạn điều khoản **giới hạn trách nhiệm** (trần bồi thường, loại trừ thiệt hại gián tiếp).' },
        { t: 'points', title: 'Đặt cọc (Điều 328 BLDS 2015)', items: [
          'Đặt cọc để bảo đảm **giao kết** và/hoặc **thực hiện** hợp đồng.',
          'HĐ được giao kết, thực hiện → tài sản cọc được trả lại hoặc trừ vào nghĩa vụ trả tiền.',
          'Bên **đặt cọc** từ chối giao kết, thực hiện → **mất cọc**; bên **nhận cọc** từ chối → trả lại cọc **và** một khoản **tương đương giá trị cọc** (trừ thỏa thuận khác).'
        ] },
        { t: 'points', title: 'Miễn trách nhiệm (Điều 294 LTM)', items: [
          'a) Trường hợp miễn trách nhiệm mà các bên đã thỏa thuận;',
          'b) Xảy ra **sự kiện bất khả kháng**;',
          'c) Hành vi vi phạm của một bên **hoàn toàn do lỗi của bên kia**;',
          'd) Do thực hiện **quyết định của cơ quan nhà nước có thẩm quyền** mà các bên không thể biết vào thời điểm giao kết.',
          'Bên vi phạm có **nghĩa vụ chứng minh** các trường hợp miễn trách nhiệm.'
        ] },
        { t: 'warn', text: 'Phạt "5% **giá trị hợp đồng**" có thể vượt trần 8% **giá trị phần nghĩa vụ bị vi phạm** (nếu chỉ vi phạm một phần nhỏ) → phần vượt **không có hiệu lực**. Khi soạn, ghi "x% giá trị **phần nghĩa vụ hợp đồng bị vi phạm**".' }
      ]
    },
    {
      title: 'Bất khả kháng, hoàn cảnh thay đổi cơ bản, chấm dứt hợp đồng',
      blocks: [
        { t: 'tldr', text: 'Bất khả kháng = sự kiện **khách quan, không thể lường trước, không thể khắc phục** dù đã áp dụng mọi biện pháp cần thiết và khả năng cho phép [[khoản 1 Điều 156 BLDS]]. Hệ quả: **không phải chịu trách nhiệm dân sự** [[khoản 2 Điều 351 BLDS]], LTM coi là căn cứ miễn trách nhiệm [[Điều 294–296 LTM]].' },
        { t: 'points', title: 'Soạn điều khoản bất khả kháng – 3 phương pháp', items: [
          '**Định nghĩa**: dẫn khái niệm Điều 156 BLDS – khái quát nhưng khó áp dụng cụ thể.',
          '**Liệt kê**: kể tên sự kiện (bão, lũ, dịch bệnh, chiến tranh, đình công, quyết định cơ quan nhà nước...) – cụ thể nhưng dễ sót.',
          '**Tổng hợp** (khuyên dùng): định nghĩa + liệt kê "bao gồm nhưng không giới hạn".',
          'Luôn bổ sung: **nghĩa vụ thông báo** (VD trong 48 giờ/15 ngày), cung cấp chứng cứ (xác nhận của cơ quan có thẩm quyền), nghĩa vụ hạn chế thiệt hại, hệ quả khi BKK kéo dài (VD quá 20–30 ngày được chấm dứt HĐ).'
        ] },
        { t: 'points', title: 'Ví dụ: mưa lớn, dịch bệnh có phải bất khả kháng?', items: [
          'Phải chứng minh đủ 3 yếu tố: khách quan – không lường trước – **không thể khắc phục** dù đã áp dụng mọi biện pháp cần thiết.',
          'Mưa lớn ngập kho của bên mua: thường **không** đủ yếu tố "không thể khắc phục" (bên mua có thể bố trí kho khác/thỏa thuận thời gian) → khó được miễn trách nhiệm.',
          'Quyết định hạn chế lưu thông, cấm xuất nhập khẩu của cơ quan nhà nước → có thể là căn cứ miễn trách nhiệm theo **điểm d khoản 1 Điều 294 LTM**.'
        ] },
        { t: 'points', title: 'Các trường hợp chấm dứt/thoát khỏi hợp đồng không phải bồi thường', items: [
          'Hợp đồng **vô hiệu** [[Điều 117, 122–133 BLDS]];',
          '**Tạm ngừng, đình chỉ, hủy bỏ** hợp đồng do **vi phạm cơ bản** của bên kia [[Điều 308, 310, 312 LTM]]; bên áp dụng chế tài phải **thông báo ngay** cho bên kia;',
          '**Bất khả kháng** [[khoản 2 Điều 351 BLDS]];',
          '**Hoàn cảnh thay đổi cơ bản** → yêu cầu đàm phán lại; không thành thì yêu cầu Tòa án chấm dứt/sửa đổi [[Điều 420 BLDS]];',
          'Đơn phương chấm dứt **đúng thỏa thuận/luật** [[Điều 428 BLDS]] (phải thông báo; chấm dứt trái luật thì phải bồi thường).',
          'Hủy bỏ HĐ không có căn cứ (VD khi chưa hết hạn thực hiện nghĩa vụ) → bên hủy là bên vi phạm [[Điều 423 BLDS]].'
        ] }
      ]
    },
    {
      title: 'Các mô hình hợp đồng: HĐ nguyên tắc, BCC, liên kết kinh doanh',
      blocks: [
        { t: 'points', title: 'Hợp đồng nguyên tắc', items: [
          'Ghi nhận **nguyên tắc chung** làm cơ sở cho các hợp đồng/đơn hàng cụ thể sau này; vẫn phải tuân thủ điều kiện hiệu lực của hợp đồng.',
          'Nên có: thông tin các bên, nguyên tắc chung, đối tượng, giá & thanh toán (VND), quyền – nghĩa vụ, **thứ tự ưu tiên** khi HĐ cụ thể mâu thuẫn HĐ nguyên tắc, bảo mật (còn hiệu lực sau khi HĐ chấm dứt), BKK, chấm dứt, giải quyết tranh chấp, gia hạn tự động.'
        ] },
        { t: 'points', title: 'Chọn hình thức hợp đồng phù hợp mục đích (tình huống Phương Đông – XNK Hà Nội)', items: [
          'HĐ **vay**: khả thi nếu cho vay không lấy lãi; nếu bên cho vay không phải TCTD mà cho vay có tính kinh doanh → rủi ro.',
          'HĐ **ủy thác nhập khẩu** / **mua bán trả chậm** / **hàng đổi hàng**: chỉ khả thi nếu bên kia có ngành nghề phù hợp (bổ sung ngành nghề mất thời gian), đối tác có thể không đồng ý.',
          'HĐ **liên kết/hợp tác kinh doanh**: một bên góp vốn, một bên góp phương án và trực tiếp thực hiện → **tính khả thi cao**.',
          '**Bản chất "lời ăn lỗ chịu"**: điều khoản buộc hoàn trả vốn góp + lãi đúng hạn như vay là **không phù hợp** HĐ hợp tác kinh doanh → dễ bị coi là giao dịch giả tạo che giấu hợp đồng vay.'
        ] },
        { t: 'points', title: 'Hợp đồng BCC (mẫu trong đề cương)', items: [
          'Mục tiêu, phạm vi; phân công (bên quản lý mặt bằng/định hướng, bên điều hành kinh doanh);',
          '**Phân chia kết quả**: tỷ lệ lợi nhuận sau khi hoàn thành nghĩa vụ với Nhà nước; xử lý lỗ;',
          'Nguyên tắc tài chính – kế toán; **Ban điều phối/điều hành** và cơ chế biểu quyết;',
          'Thời hạn, chấm dứt, thanh lý; luật áp dụng; giải quyết tranh chấp.',
          'Cần thỏa thuận rõ **chi phí nào được hạch toán**, tránh tranh chấp khi chia lợi nhuận và gánh chịu rủi ro.'
        ] }
      ]
    }
  ],
  flashcards: [
    { q: 'Mức phạt vi phạm tối đa trong hợp đồng thương mại?', a: '8% giá trị phần nghĩa vụ hợp đồng bị vi phạm (trừ dịch vụ giám định).', law: 'Điều 301 LTM 2005' },
    { q: 'Mức phạt vi phạm trong hợp đồng dân sự?', a: 'Do các bên thỏa thuận, BLDS không khống chế mức trần (trừ luật liên quan quy định khác).', law: 'Điều 418 BLDS 2015' },
    { q: '3 căn cứ phát sinh trách nhiệm bồi thường thiệt hại trong thương mại?', a: 'Có hành vi vi phạm HĐ; có thiệt hại thực tế; hành vi vi phạm là nguyên nhân trực tiếp gây thiệt hại.', law: 'Điều 303 LTM' },
    { q: 'Điều luật giúp hạn chế mức bồi thường cho bên vi phạm?', a: 'Điều 302 (chỉ tổn thất thực tế, trực tiếp + lợi trực tiếp), 304 (bên yêu cầu phải chứng minh), 305 (bên yêu cầu phải hạn chế tổn thất) LTM 2005.' },
    { q: 'Quan hệ giữa phạt vi phạm và bồi thường thiệt hại (LTM)?', a: 'Nếu có thỏa thuận phạt vi phạm thì bên bị vi phạm có quyền áp dụng cả phạt vi phạm và buộc bồi thường thiệt hại.', law: 'Điều 307 LTM' },
    { q: '4 trường hợp miễn trách nhiệm theo LTM?', a: 'Thỏa thuận miễn trách; bất khả kháng; hoàn toàn do lỗi bên kia; thực hiện quyết định cơ quan nhà nước có thẩm quyền mà các bên không thể biết khi giao kết.', law: 'khoản 1 Điều 294 LTM' },
    { q: 'Định nghĩa sự kiện bất khả kháng?', a: 'Sự kiện xảy ra khách quan, không thể lường trước được và không thể khắc phục được mặc dù đã áp dụng mọi biện pháp cần thiết và khả năng cho phép.', law: 'khoản 1 Điều 156 BLDS' },
    { q: 'Bên nhận đặt cọc từ chối thực hiện HĐ thì xử lý?', a: 'Trả lại tài sản đặt cọc và một khoản tiền tương đương giá trị tài sản đặt cọc (trừ thỏa thuận khác).', law: 'khoản 2 Điều 328 BLDS' },
    { q: '4 điều kiện có hiệu lực của giao dịch dân sự?', a: 'Chủ thể có năng lực phù hợp; hoàn toàn tự nguyện; mục đích, nội dung không vi phạm điều cấm, không trái đạo đức xã hội; hình thức (khi luật quy định).', law: 'Điều 117 BLDS' },
    { q: 'Hoàn cảnh thay đổi cơ bản – bên bị ảnh hưởng được quyền gì?', a: 'Yêu cầu bên kia đàm phán lại HĐ trong thời hạn hợp lý; không thỏa thuận được thì yêu cầu Tòa án chấm dứt HĐ hoặc sửa đổi để cân bằng quyền lợi.', law: 'Điều 420 BLDS' },
    { q: 'Hợp đồng bằng văn bản có hiệu lực từ khi nào (mặc định)?', a: 'Từ thời điểm giao kết – với HĐ văn bản là khi bên sau cùng ký (trừ thỏa thuận khác hoặc luật quy định phải công chứng, đăng ký...).', law: 'Điều 400, 401 BLDS' },
    { q: 'Lãi chậm thanh toán trong thương mại?', a: 'Lãi trên số tiền chậm trả theo lãi suất nợ quá hạn trung bình trên thị trường tại thời điểm thanh toán tương ứng với thời gian chậm trả (trừ thỏa thuận khác).', law: 'Điều 306 LTM' }
  ],
  quiz: [
    { q: 'Hợp đồng mua bán hàng hóa có giá trị 10 tỷ, bên bán giao chậm lô hàng trị giá 1 tỷ. Hợp đồng quy định phạt 10% giá trị phần vi phạm. Mức phạt hợp pháp tối đa?', options: ['1 tỷ', '100 triệu', '80 triệu', '800 triệu'], answer: 2, explain: '8% × 1 tỷ (phần nghĩa vụ bị vi phạm) = 80 triệu; phần vượt 8% không có hiệu lực.' },
    { q: 'Điều khoản nào giúp khách hàng (bên mua có thể chậm thanh toán) hạn chế mức bồi thường?', options: ['Điều 300 LTM', 'Điều 302, 304, 305 LTM', 'Điều 418 BLDS', 'Điều 328 BLDS'], answer: 1 },
    { q: 'Doanh nghiệp A (Hà Nội) và B (TP.HCM) ký HĐ mua bán, đơn giá ghi bằng USD. Rủi ro chính?', options: ['Không có rủi ro vì thanh toán quy đổi', 'Vi phạm quy định quản lý ngoại hối → điều khoản/HĐ có nguy cơ vô hiệu', 'Chỉ bị phạt hành chính, HĐ vẫn hiệu lực chắc chắn', 'Phải đăng ký HĐ với NHNN'], answer: 1 },
    { q: 'Bên mua từ chối nhận hàng vì kho ngập do mưa lớn và cho rằng đó là bất khả kháng. Đánh giá?', options: ['Chắc chắn là BKK', 'Khó coi là BKK vì bên mua có thể áp dụng biện pháp khắc phục (bố trí kho khác...)', 'BKK vì là thiên tai', 'Chỉ BKK nếu có quyết định của UBND'], answer: 1 },
    { q: 'Bên A đặt cọc 200 triệu để bảo đảm thực hiện HĐ. Bên B (nhận cọc) từ chối thực hiện. A được nhận lại?', options: ['200 triệu', '400 triệu (trừ thỏa thuận khác)', '216 triệu', 'Không được nhận lại'], answer: 1, law: 'Điều 328 BLDS' },
    { q: 'Trường hợp nào bên vi phạm được miễn trách nhiệm theo LTM?', options: ['Giá nguyên liệu tăng 20%', 'Vi phạm do thực hiện quyết định cấm xuất khẩu của cơ quan nhà nước không thể biết khi ký', 'Nhân viên nghỉ việc hàng loạt', 'Bên vi phạm gặp khó khăn tài chính'], answer: 1 },
    { q: 'Hợp đồng liên kết kinh doanh quy định bên góp vốn được hoàn trả đủ vốn + lãi sau 3 tháng bất kể lãi lỗ. Nhận xét?', options: ['Phù hợp bản chất liên kết kinh doanh', 'Không phù hợp nguyên tắc "lời ăn lỗ chịu", bản chất là cho vay', 'Bắt buộc theo LTM', 'Chỉ cần công chứng là hợp lệ'], answer: 1 }
  ],
  truefalse: [
    { s: 'Trong hợp đồng thương mại, bên bị vi phạm luôn được phạt vi phạm dù hợp đồng không có thỏa thuận phạt.', answer: false, explain: 'Phạt vi phạm chỉ áp dụng khi có thỏa thuận (Điều 300 LTM).' },
    { s: 'Nếu có thỏa thuận phạt vi phạm, bên bị vi phạm có thể vừa yêu cầu phạt vừa yêu cầu bồi thường thiệt hại.', answer: true, explain: 'Điều 307 LTM.' },
    { s: 'Bên yêu cầu bồi thường thiệt hại không có nghĩa vụ chứng minh tổn thất.', answer: false, explain: 'Điều 304 LTM: bên yêu cầu bồi thường phải chứng minh tổn thất, mức độ tổn thất và khoản lợi trực tiếp đáng lẽ được hưởng.' },
    { s: 'Hợp đồng vô hiệu do vi phạm hình thức có thể được Tòa án công nhận hiệu lực nếu các bên đã thực hiện ít nhất 2/3 nghĩa vụ.', answer: true, explain: 'Điều 129 BLDS 2015.' },
    { s: 'Bên áp dụng chế tài hủy bỏ hợp đồng không cần thông báo cho bên kia.', answer: false, explain: 'Phải thông báo ngay cho bên kia về việc tạm ngừng, đình chỉ, hủy bỏ (Điều 315 LTM).' },
    { s: 'Bên vi phạm có nghĩa vụ chứng minh các trường hợp miễn trách nhiệm.', answer: true, explain: 'Khoản 2 Điều 294 LTM.' },
    { s: 'Hoàn cảnh thay đổi cơ bản cho phép bên bị ảnh hưởng đơn phương ngừng thực hiện hợp đồng ngay lập tức.', answer: false, explain: 'Trong thời gian đàm phán sửa đổi, chấm dứt hoặc Tòa án giải quyết, các bên vẫn phải tiếp tục thực hiện nghĩa vụ (khoản 4 Điều 420 BLDS).' }
  ],
  fill: [
    { text: 'Mức phạt vi phạm hợp đồng thương mại không quá {{8%|8}} giá trị phần nghĩa vụ hợp đồng bị vi phạm.' },
    { text: 'Các trường hợp miễn trách nhiệm đối với hành vi vi phạm được quy định tại Điều {{294}} Luật Thương mại 2005.' },
    { text: 'Khái niệm sự kiện bất khả kháng nằm tại khoản 1 Điều {{156}} BLDS 2015.' },
    { text: 'Hoàn cảnh thay đổi cơ bản được quy định tại Điều {{420}} BLDS 2015.' },
    { text: 'Điều kiện có hiệu lực của giao dịch dân sự quy định tại Điều {{117}} BLDS 2015.' }
  ],
  match: [
    { title: 'Nối điều luật với nội dung', pairs: [
      ['Điều 301 LTM', 'Mức phạt tối đa 8%'],
      ['Điều 303 LTM', 'Căn cứ phát sinh trách nhiệm bồi thường'],
      ['Điều 305 LTM', 'Nghĩa vụ hạn chế tổn thất'],
      ['Điều 328 BLDS', 'Đặt cọc'],
      ['Điều 351 BLDS', 'Không chịu trách nhiệm do bất khả kháng'],
      ['Điều 420 BLDS', 'Hoàn cảnh thay đổi cơ bản']
    ] }
  ],
  order: [
    { title: 'Trình tự rà soát một hợp đồng khách hàng sắp ký', items: ['Kiểm tra tư cách chủ thể, ngành nghề, thẩm quyền ký', 'Kiểm tra đối tượng hợp đồng (hàng cấm, kinh doanh có điều kiện)', 'Rà soát điều khoản giá, thanh toán (VND, thuế, phí)', 'Rà soát giao nhận, chất lượng, rủi ro', 'Rà soát phạt vi phạm, bồi thường, bất khả kháng, chấm dứt', 'Rà soát điều khoản giải quyết tranh chấp và hình thức hợp đồng'] }
  ],
  cases: [
    {
      title: 'Phan Bình – Đô Thành: hợp đồng mua bán và tranh chấp tiền cọc',
      source: 'Đề thi có bài giải trong đề cương',
      facts: 'Công ty Phan Bình (TP.HCM) dự định ký HĐ mua hàng của Công ty Đô Thành. Dự thảo có các điều khoản: đơn giá ghi bằng **USD**; thời hạn giao hàng chậm nhất **45 ngày** kể từ ngày ký; bên bán được **miễn trách nhiệm nếu có sự kiện bất khả kháng** (không định nghĩa, không quy định thông báo); Phan Bình bị phạt nếu chậm thanh toán (không có chế tài với bên bán chậm giao); "mọi tranh chấp đưa ra **một trung tâm trọng tài thương mại có thẩm quyền tại TP.HCM**". Chưa rõ chi phí vận chuyển, tiêu chuẩn chất lượng.\n\n**Tình tiết bổ sung**: Phan Bình đã ký HĐ không qua luật sư, **đặt cọc 30%** để bảo đảm thực hiện HĐ. Đô Thành chậm giao hàng nhưng lại đòi phạt cọc Phan Bình.',
      questions: [
        { q: 'Tư vấn cho Phan Bình những rủi ro trong dự thảo hợp đồng.', points: '', answer: [
          '**Đơn giá bằng USD**: vi phạm quy định hạn chế sử dụng ngoại hối (Điều 22 Pháp lệnh Ngoại hối; TT 32/2013/TT-NHNN) → có nguy cơ **vô hiệu** theo Điều 117, 122/123 BLDS → phải ghi giá, thanh toán bằng **VND**.',
          '**Giá chưa rõ thành phần**: đã gồm VAT, phí vận chuyển, bốc dỡ, bảo hiểm chưa? Ai chịu thuế, phí?',
          '**Chất lượng**: thiếu tiêu chuẩn đo lường, xuất xứ, quy cách → dễ tranh chấp khi nghiệm thu; cần quy định cách kiểm tra, cơ quan giám định.',
          '**Vận chuyển – giao nhận**: không rõ ai chịu chi phí, đơn vị vận chuyển, người nhận có thẩm quyền, xử lý khi giao thiếu/không đạt chuẩn (thời hạn bù hàng).',
          '**Mất cân bằng chế tài**: chỉ phạt bên mua chậm thanh toán, **không phạt bên bán chậm giao** → cần bổ sung phạt (≤8%) + bồi thường.',
          '**Bất khả kháng**: không định nghĩa, không nghĩa vụ thông báo, không chứng cứ → Đô Thành có thể lạm dụng để miễn trách (Điều 294 LTM không liệt kê cụ thể sự kiện).',
          '**Thỏa thuận trọng tài không chỉ rõ trung tâm** → **không thể thực hiện được** [[khoản 5 Điều 43 Luật TTTM 2010]]; các bên phải thỏa thuận lại, không được thì theo lựa chọn của nguyên đơn → bất lợi nếu Phan Bình là bị đơn. Cần ghi đích danh, VD: Trung tâm Trọng tài Quốc tế Việt Nam (VIAC).'
        ] },
        { q: 'Soạn thảo điều khoản bồi thường thiệt hại có lợi cho Phan Bình.', answer: [
          '"Bên nào vi phạm Hợp đồng (kể cả vi phạm các bảo đảm, cam kết) thì ngoài việc chịu phạt vi phạm **8% giá trị phần nghĩa vụ hợp đồng bị vi phạm**, còn phải **bồi thường toàn bộ thiệt hại** phát sinh, bao gồm tổn thất thực tế, trực tiếp và **khoản lợi trực tiếp** mà Bên bị vi phạm đáng lẽ được hưởng nếu không có vi phạm."',
          'Liệt kê hành vi vi phạm của bên bán: giao hàng trễ hạn; giao không đủ số lượng; không đảm bảo chất lượng; vi phạm nghiêm trọng khác khiến bên mua không đạt mục đích HĐ.',
          'Quy định thời hạn thanh toán tiền bồi thường (VD 07 ngày làm việc kể từ ngày nhận thông báo kèm chứng từ) và quyền **khấu trừ** vào tiền hàng/tiền cọc.',
          'Căn cứ: Điều 302, 303, 307 LTM 2005; Điều 360, 419 BLDS 2015.'
        ] },
        { q: 'Căn cứ pháp lý bảo vệ Phan Bình trong tranh chấp tiền cọc và cách xử lý có lợi nhất.', answer: [
          'HĐ đã giao kết hợp pháp (Điều 117, 385 BLDS); khoản 30% là **đặt cọc bảo đảm thực hiện HĐ** (Điều 328 BLDS).',
          'HĐ song vụ, nghĩa vụ giao hàng của Đô Thành cần nhiều thời gian hơn → không thỏa thuận bên nào thực hiện trước thì **bên cần nhiều thời gian hơn phải thực hiện trước** [[khoản 2 Điều 410 BLDS]] → Phan Bình **không vi phạm** → Đô Thành **không có căn cứ phạt cọc**.',
          'Phan Bình có quyền yêu cầu Đô Thành tiếp tục thực hiện nghĩa vụ giao hàng (Điều 352, 353 BLDS; Điều 297 LTM) và bồi thường thiệt hại do chậm giao.',
          'Nếu Đô Thành từ chối thực hiện HĐ → phải **trả lại cọc + khoản tương đương** giá trị cọc (khoản 2 Điều 328 BLDS).',
          '**Phương án tối ưu** (hai bên muốn hợp tác lâu dài): thương lượng, ký **phụ lục gia hạn**, lộ trình giao hàng chi tiết, cơ chế thanh toán gối đầu; gửi văn bản nêu rõ vi phạm của Đô Thành; nếu không hợp tác → khởi kiện tại trọng tài (sau khi thỏa thuận lại) hoặc Tòa án.'
        ] }
      ]
    },
    {
      title: 'Phan Hoa – Thành Long: 100 tấn hạt điều gặp mưa',
      source: 'Đề thi trong đề cương – Câu hỏi 3 (3,0 điểm); đáp án gợi ý theo luật hiện hành',
      facts: 'HĐ mua bán **100 tấn hạt điều tươi** giữa Phan Hoa (bán) và Thành Long (mua) ký không qua luật sư. Ngày 26/9 Phan Hoa giao đủ 100 tấn tại kho Thành Long. Hôm đó mưa rất to, kho ngập nước → Thành Long **từ chối nhận**, hẹn giao lại. Phan Hoa thuê kho gần đó, chi phí **30 triệu đồng**, đã thông báo cho Thành Long. Ba ngày sau giao lại, phát hiện khoảng **20 tấn bị hỏng** do ngâm nước mưa. Thành Long cho rằng mưa ngập kho là **bất khả kháng**; chỉ nhận 80 tấn đạt chất lượng và thanh toán đủ 80 tấn; 20 tấn yêu cầu Phan Hoa mang về, các bên không bồi thường gì cho nhau. HĐ không dự liệu tình huống này.',
      questions: [
        { q: 'Tư vấn căn cứ pháp lý bảo vệ quyền và lợi ích của Phan Hoa.', points: '1,5', answer: [
          'Phan Hoa đã **giao hàng đúng hạn, đúng địa điểm, đủ số lượng** → hoàn thành nghĩa vụ giao hàng (Điều 34, 35, 37 LTM 2005).',
          'Thành Long **từ chối nhận hàng không có căn cứ** → vi phạm nghĩa vụ **nhận hàng** của bên mua (Điều 56 LTM: bên mua phải nhận hàng đã thỏa thuận và làm những công việc hợp lý để giúp bên bán giao hàng).',
          '**Không phải bất khả kháng**: mưa ngập kho của bên mua có thể khắc phục (bố trí kho khác, nhận hàng và che chắn) → không đủ yếu tố "không thể khắc phục" [[khoản 1 Điều 156 BLDS]]; Thành Long phải chứng minh căn cứ miễn trách [[khoản 2 Điều 294 LTM]].',
          '**Chuyển rủi ro**: hàng đã được giao đúng địa điểm cho bên mua thì rủi ro chuyển sang bên mua [[Điều 57 LTM]]; nếu bên mua từ chối nhận không có lý do chính đáng, bên mua phải chịu rủi ro, chi phí phát sinh → **20 tấn hư hỏng** thuộc rủi ro do lỗi của Thành Long.',
          'Phan Hoa có quyền yêu cầu: **thanh toán đủ 100 tấn** (Điều 50 LTM), **bồi thường 30 triệu** chi phí thuê kho và thiệt hại khác (Điều 302, 303 LTM), lãi chậm trả (Điều 306 LTM); phạt vi phạm chỉ áp dụng nếu HĐ có thỏa thuận (Điều 300).',
          'Phan Hoa đã **thông báo** và **thuê kho để hạn chế tổn thất** → thực hiện đúng nghĩa vụ hạn chế tổn thất (Điều 305 LTM) → có lợi khi chứng minh thiệt hại.'
        ] },
        { q: 'Tư vấn các bước xử lý tranh chấp.', points: '1,5', answer: [
          '**Thu thập chứng cứ**: HĐ, biên bản giao hàng ngày 26/9, chứng cứ thời tiết/kho ngập, hợp đồng – hóa đơn thuê kho 30 triệu, văn bản thông báo cho Thành Long, biên bản kiểm tra 20 tấn hỏng (nên **lập vi bằng** qua Thừa phát lại).',
          '**Gửi văn bản yêu cầu** Thành Long thanh toán phần 20 tấn + chi phí 30 triệu, nêu căn cứ pháp lý, thời hạn trả lời.',
          '**Thương lượng / hòa giải thương mại** (NĐ 22/2017/NĐ-CP): có thể đề xuất phương án chia sẻ thiệt hại nếu muốn giữ quan hệ lâu dài.',
          '**Khởi kiện** tại Tòa án có thẩm quyền (tranh chấp KDTM – Điều 30 BLTTDS) hoặc **Trọng tài thương mại** nếu có thỏa thuận trọng tài hợp lệ; chú ý thời hiệu khởi kiện **02 năm** (Điều 319 LTM).',
          'Đề nghị áp dụng **biện pháp khẩn cấp tạm thời** nếu có nguy cơ tẩu tán tài sản; thi hành bản án/phán quyết.'
        ] }
      ]
    },
    {
      title: 'Phan Hoa – Bình An: hủy hợp đồng khi chưa hết thời hạn giao hàng',
      source: 'Bài "Giải đề" trong đề cương',
      facts: 'HĐ: Phan Hoa bán **700 tấn** hàng cho Bình An, giao trong tháng 02; đơn giá bằng **ngoại tệ**, đã gồm phí vận chuyển; giao trong 07 ngày làm việc mỗi đơn; có quyền đơn phương chấm dứt (không thời hạn báo trước); **phạt 5% giá trị hợp đồng**; không có điều khoản bất khả kháng; thỏa thuận trọng tài không xác định trung tâm. Bình An **đặt cọc 200 triệu** bảo đảm thực hiện HĐ (không thỏa thuận phạt cọc). Một lô khoảng **300 tấn** bị Bình An từ chối vì chưa đạt tiêu chuẩn; hai bên thỏa thuận giao lại trong 03 ngày, tức ngày **27/02**. Nhưng ngày **25/02** Bình An gửi công văn **hủy bỏ hợp đồng**.',
      questions: [
        { q: 'Chỉ ra rủi ro trong hợp đồng.', answer: [
          'Ghi giá/thanh toán bằng ngoại tệ → vi phạm quy định ngoại hối → nguy cơ **vô hiệu** (Điều 117 điểm c khoản 1, Điều 122/123 BLDS).',
          'Giá đã gồm phí vận chuyển → rủi ro chi phí khi bên mua không nhận hàng/đổi địa điểm; chưa rõ VAT, phí bốc dỡ.',
          'Chưa rõ số đợt giao, người có thẩm quyền ký biên bản giao nhận, xử lý khi không ký nghiệm thu; địa điểm kho cụ thể.',
          'Đơn phương chấm dứt **không có thời hạn báo trước** → bất ngờ, thiệt hại.',
          'Không có điều khoản **bất khả kháng**.',
          'Phạt **5% giá trị hợp đồng** có thể vượt **8% giá trị phần nghĩa vụ bị vi phạm** (Điều 301 LTM).',
          'Thỏa thuận trọng tài **không thể thực hiện được** do không xác định trung tâm (khoản 5 Điều 43 Luật TTTM).'
        ] },
        { q: 'Việc Bình An hủy hợp đồng ngày 25/02 có căn cứ không? Hướng xử lý cho Phan Hoa?', answer: [
          'Hai bên đã thỏa thuận giao lại vào 27/02, vẫn trong thời hạn giao hàng tháng 02 → Phan Hoa **chưa vi phạm**, càng không phải vi phạm cơ bản → Bình An hủy hợp đồng **không có căn cứ** (Điều 312 LTM; Điều 423 BLDS) → Bình An là bên vi phạm.',
          'Tiền cọc 200 triệu bảo đảm thực hiện HĐ: Phan Hoa thiện chí thực hiện, không vi phạm → **không bị phạt cọc**; nếu Bình An từ chối thực hiện thì **mất cọc** (Điều 328 BLDS).',
          'Hướng xử lý: liên hệ thương lượng ngay; gửi **văn bản phản hồi** khẳng định việc hủy không có căn cứ, yêu cầu tiếp tục nhận hàng và thanh toán; vẫn **giao hàng đúng hẹn 27/02** và **lập vi bằng** nếu Bình An không nhận.',
          'Phương án: (1) tiếp tục thực hiện – giao 300 tấn, nghiệm thu, thanh toán + chi phí phát sinh; (2) Bình An thanh toán/bồi thường rồi chấm dứt; (3) khởi kiện tại Tòa án/Trọng tài (sau khi thỏa thuận lại trung tâm) yêu cầu bồi thường, có chứng cứ vi bằng.'
        ] }
      ]
    }
  ]
});

window.COURSE = window.COURSE || [];
// Bảng đối chiếu căn cứ pháp lý: đề cương → hiện hành (cập nhật đến 14/12/2026).
// status: 'còn hiệu lực' | 'hết hiệu lực' | 'sắp có hiệu lực'
window.LAWS = [
  { area: 'Doanh nghiệp', old: 'Luật Doanh nghiệp 2014 (68/2014/QH13)', current: 'Luật Doanh nghiệp 2020 (59/2020/QH14), sửa đổi bởi Luật 03/2022/QH15 và Luật 76/2025/QH15', status: 'còn hiệu lực', effective: '01/01/2021; Luật 76/2025 từ 01/7/2025', notes: [
    'Luật 76/2025 bổ sung **chủ sở hữu hưởng lợi** (khoản 35 Điều 4 LDN); ngưỡng sở hữu từ 25% (Điều 17 NĐ 168/2025); công ty niêm yết được loại trừ.',
    'Thời hạn đăng ký điều chỉnh vốn khi không góp đủ: **30 ngày** (LDN 2014 là 60 ngày).',
    'Doanh nghiệp tự quyết con dấu, **không phải thông báo mẫu dấu** (Điều 43 LDN 2020).',
    'Dự kiến trình LDN (sửa đổi) vào khoảng 10/2027.'
  ] },
  { area: 'Đăng ký doanh nghiệp', old: 'NĐ 78/2015, NĐ 01/2021/NĐ-CP; TT 01/2021/TT-BKHĐT', current: 'NĐ 168/2025/NĐ-CP, sửa đổi bởi NĐ 296/2026/NĐ-CP; biểu mẫu TT 68/2025/TT-BTC (một số mẫu thay bởi TT 121/2026/TT-BTC)', status: 'còn hiệu lực', effective: 'NĐ 168: 01/7/2025; NĐ 296: 23/7/2026', notes: [
    'Cơ quan ĐKKD cấp tỉnh: **Phòng Đăng ký kinh doanh – Sở Tài chính** (Sở KH&ĐT đã hợp nhất vào Sở Tài chính).',
    'NĐ 296/2026: cấm đứng tên góp vốn hộ; nộp hồ sơ trực tuyến qua tài khoản định danh điện tử (VNeID).',
    'Kê khai số định danh cá nhân → không phải nộp bản sao giấy tờ pháp lý cá nhân.',
    'Sau sắp xếp còn 34 tỉnh, thành, chính quyền 2 cấp: DN **không bắt buộc** cập nhật địa chỉ trụ sở do thay đổi địa giới.'
  ] },
  { area: 'Xử phạt hành chính', old: 'NĐ 50/2016/NĐ-CP', current: 'NĐ 122/2021/NĐ-CP, sửa đổi bởi NĐ 288/2026/NĐ-CP', status: 'còn hiệu lực', effective: '01/01/2022; NĐ 288: 21/7/2026', notes: [
    'Kê khai hồ sơ ĐKDN không trung thực, không chính xác: **30–70 triệu** (Điều 43).',
    'Chậm đăng ký thay đổi: 1–10 ngày cảnh cáo; 11–30 ngày 10–20 triệu; 31–90 ngày 30–40 triệu; từ 91 ngày 50–60 triệu; không đăng ký 30–70 triệu (Điều 44).',
    'Không kê khai chủ sở hữu hưởng lợi khi thành lập: **50–100 triệu** (Điều 46).',
    'Không đăng ký điều chỉnh vốn khi không góp đủ: 30–50 triệu + buộc đăng ký điều chỉnh (điểm a k3, điểm b k5 Điều 46) – mức này chưa xác minh có bị NĐ 288 thay đổi.'
  ] },
  { area: 'Đầu tư', old: 'Luật Đầu tư 2014; Luật Đầu tư 2020 (61/2020/QH14)', current: 'Luật Đầu tư 2025 (143/2025/QH15)', status: 'còn hiệu lực', effective: '01/3/2026 (Điều 7 + Phụ lục IV: 01/7/2026)', notes: [
    'Đổi số điều: hình thức đầu tư 21 → **18**; thành lập TCKT 22 → **19**; TCKT vốn ĐTNN > 50% 23 → **20**; góp vốn/mua cổ phần 24–26 → **21**; BCC 27 → **22**; dự án cấp IRC 37 → **26**; thẩm quyền 39 → **27**; tiếp cận thị trường 9 → **8**.',
    'NĐTNN được **thành lập TCKT trước** khi làm thủ tục cấp IRC (Điều 19 k2); TCKT phải được cấp IRC trong 12 tháng (NĐ 96/2026).',
    'Sắp có: **Luật 24/2026/QH16** sửa đổi Luật Đầu tư, hiệu lực 01/3/2027 (rút gọn danh mục ngành nghề có điều kiện).'
  ] },
  { area: 'Đầu tư', old: 'NĐ 118/2015; NĐ 31/2021/NĐ-CP', current: 'NĐ 96/2026/NĐ-CP hướng dẫn Luật Đầu tư', status: 'còn hiệu lực', effective: '31/3/2026', notes: ['Phụ lục I: 23 ngành chưa được tiếp cận thị trường, 62 ngành tiếp cận có điều kiện đối với NĐTNN.'] },
  { area: 'Ngoại hối', old: 'TT 05/2014/TT-NHNN (tài khoản vốn đầu tư gián tiếp)', current: 'TT 03/2025/TT-NHNN', status: 'còn hiệu lực', effective: '16/6/2025', notes: ['DICA (đầu tư trực tiếp): **TT 06/2019/TT-NHNN** (đã sửa đổi) vẫn áp dụng; NHNN đang dự thảo thông tư thay thế.', 'Pháp lệnh Ngoại hối 2005 (sửa 2013) vẫn còn hiệu lực; thông tin Luật 23/2026/QH16 bãi bỏ một số điều – chưa xác minh.'] },
  { area: 'Đất đai', old: 'Luật Đất đai 2013; NĐ 43/2014/NĐ-CP', current: 'Luật Đất đai 2024 (31/2024/QH15); NĐ 101, 102, 103/2024; NQ 254/2025/QH15', status: 'còn hiệu lực', effective: '01/8/2024 (NQ 254: 01/01/2026)', notes: [
    'Đổi số điều: điều kiện thực hiện quyền 188 → **45**; bán tài sản trên đất thuê trả tiền hằng năm 189 → **46**; công chứng hợp đồng 167 k3 → **27 k3**; đăng ký biến động: **Điều 133** (30 ngày).',
    'Giao dịch QSDĐ có hiệu lực kể từ khi **đăng ký vào sổ địa chính**.'
  ] },
  { area: 'Đất đai', old: 'Luật Đất đai 2024', current: 'Luật Đất đai (sửa đổi) 2026', status: 'sắp có hiệu lực', effective: '01/7/2027', notes: ['Thông qua 21/11/2026, 13 chương 112 điều; bảng giá đất mới áp dụng từ 01/01/2028. Số hiệu và số điều mới chưa xác minh.'] },
  { area: 'Hợp đồng', old: 'BLDS 2005', current: 'Bộ luật Dân sự 2015 (91/2015/QH13)', status: 'còn hiệu lực', effective: '01/01/2017', notes: ['Chưa có luật sửa đổi; số điều không đổi (117, 122–133, 328, 351–364, 418–420, 429…).'] },
  { area: 'Thương mại', old: '—', current: 'Luật Thương mại 2005 (36/2005/QH11)', status: 'còn hiệu lực', effective: '01/01/2006', notes: [
    'Điều 294 (miễn trách), 300–303, 307 (phạt, bồi thường; trần phạt **8%**), 308–312 (tạm ngừng, đình chỉ, hủy bỏ), 319 (thời hiệu 2 năm) vẫn áp dụng.',
    '**Luật 27/2026/QH16**: hiệu lực chung 01/7/2027; **bãi bỏ Chương VII (chế tài) từ 01/01/2028** → HĐ giao kết từ ngày đó áp dụng BLDS, bỏ trần 8%.'
  ] },
  { area: 'Tranh chấp', old: 'Luật Tổ chức TAND 2014; TAND cấp huyện, TAND cấp cao', current: 'Luật Tổ chức TAND 2024 (34/2024/QH15) sửa đổi bởi Luật 81/2025/QH15; BLTTDS 2015 sửa đổi bởi Luật 85/2025/QH15', status: 'còn hiệu lực', effective: '01/7/2025', notes: [
    'Tòa án 3 cấp: TANDTC – TAND tỉnh – **TAND khu vực** (xét xử sơ thẩm).',
    'Hủy, đăng ký phán quyết trọng tài: **Tòa Kinh tế TAND TP Hà Nội, Đà Nẵng, TP HCM**.'
  ] },
  { area: 'Tranh chấp', old: 'Pháp lệnh Trọng tài thương mại 2003', current: 'Luật Trọng tài thương mại 2010 (54/2010/QH12); NQ 01/2014/NQ-HĐTP', status: 'còn hiệu lực', effective: '01/01/2011', notes: ['Dự thảo Luật TTTM (sửa đổi) đang lấy ý kiến năm 2026.', 'VIAC: Trung tâm Trọng tài Quốc tế Việt Nam bên cạnh Liên đoàn Thương mại và Công nghiệp Việt Nam.'] },
  { area: 'Luật sư', old: '—', current: 'Luật Luật sư 2006 (65/2006/QH11), sửa đổi 2012 (20/2012/QH13)', status: 'còn hiệu lực', effective: 'đến hết 28/02/2027', notes: ['Hợp đồng dịch vụ pháp lý: Điều 26; bí mật thông tin: Điều 25; thù lao: Điều 55.'] },
  { area: 'Luật sư', old: 'Luật Luật sư 2006/2012', current: 'Luật Luật sư (sửa đổi) 2026', status: 'sắp có hiệu lực', effective: '01/3/2027', notes: ['Kỳ thi quốc gia trước khi cấp chứng chỉ hành nghề; công ty luật TNHH được nhận thành viên góp vốn không phải luật sư tối đa 30% vốn điều lệ. Số hiệu chưa xác minh.'] },
  { area: 'Thuế', old: 'NĐ 139/2016, NĐ 22/2020 (lệ phí môn bài)', current: 'Bãi bỏ lệ phí môn bài – Điều 10 NQ 198/2025/QH15', status: 'hết hiệu lực', effective: '01/01/2026', notes: ['Nghĩa vụ môn bài phát sinh đến hết 2025 vẫn phải nộp.'] },
  { area: 'Thuế', old: 'Luật Thuế GTGT 2008', current: 'Luật Thuế GTGT 48/2024/QH15, sửa đổi bởi Luật 149/2025/QH15', status: 'còn hiệu lực', effective: '01/7/2025; Luật 149: 01/01/2026', notes: ['Ngưỡng doanh thu không chịu thuế của hộ, cá nhân kinh doanh: 500 triệu/năm.'] },
  { area: 'Thuế', old: 'Luật Thuế TNDN 2008 (14/2008/QH12)', current: 'Luật Thuế TNDN 67/2025/QH15', status: 'còn hiệu lực', effective: '01/10/2025 (từ kỳ tính thuế 2025)', notes: ['Thuế suất 20%; DN nhỏ 15% / 17% theo ngưỡng doanh thu (3 tỷ / 50 tỷ – cần đối chiếu nghị định).'] },
  { area: 'Thuế', old: 'Luật Thuế TNCN 2007 (sửa 2012, 2014)', current: 'Luật Thuế TNCN 109/2025/QH15', status: 'còn hiệu lực', effective: '01/7/2026', notes: ['Chuyển nhượng vốn góp: 20% trên thu nhập tính thuế, hoặc 2% giá chuyển nhượng nếu không xác định được giá mua.', 'Chuyển nhượng chứng khoán: 0,1% giá chuyển nhượng từng lần; BĐS: 2%.'] },
  { area: 'Cạnh tranh / M&A', old: '—', current: 'Luật Cạnh tranh 2018; NĐ 35/2020/NĐ-CP; NQ 66.18/2026/NQ-CP', status: 'còn hiệu lực', effective: 'NQ 66.18: 01/7/2026 – 28/02/2027', notes: ['Ngưỡng thông báo tập trung kinh tế tạm thời nhân đôi: tổng tài sản/doanh thu 6.000 tỷ; giá trị giao dịch 2.000 tỷ; thị phần kết hợp 20%.', 'Luật 27/2026/QH16 sửa Luật Cạnh tranh từ 01/7/2027.'] },
  { area: 'Phá sản', old: 'Luật Phá sản 2014 (51/2014/QH13)', current: 'Luật Phục hồi, phá sản 2025 (142/2025/QH15)', status: 'còn hiệu lực', effective: '01/3/2026', notes: [] },
  { area: 'Giấy tờ cá nhân', old: 'CMND, Luật Căn cước công dân 2014', current: 'Luật Căn cước 2023 (26/2023/QH15)', status: 'còn hiệu lực', effective: '01/7/2024', notes: ['CMND hết giá trị từ 01/01/2025.'] },
  { area: 'Nhà ở – BĐS', old: 'Luật Nhà ở 2014; Luật KD BĐS 2014', current: 'Luật Nhà ở 2023 (27/2023/QH15); Luật KD BĐS 2023 (29/2023/QH15)', status: 'còn hiệu lực', effective: '01/8/2024', notes: ['HĐ thuê nhà ở không bắt buộc công chứng (trừ khi các bên có nhu cầu).'] }
];

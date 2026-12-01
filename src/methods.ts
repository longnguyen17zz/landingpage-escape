export interface Method {
  id: string;
  letter: string;
  name: string;
  subtitle: string;
  pain: string | string[];
  cause: string;
  solution: string;
  practice: (string | { label: string; detail: string })[];
  intro?: string;
  example: string;
  value: string;
  note?: string;
}

export const methods: Method[] = [
  {
    id: 'essence', letter: 'E', name: 'Essence', subtitle: 'Ngữ pháp hiểu bản chất',
    intro: 'Essence mở đầu lộ trình ESCAPE bằng một câu hỏi: cấu trúc này giúp mình diễn đạt ý gì trong tình huống cụ thể?',
    pain: [
      'Nhớ công thức và dấu hiệu nhận biết, nhưng khi nói vẫn lúng túng chọn thì.',
      'Chia đúng động từ khi làm bài, nhưng khó giải thích vì sao cấu trúc đó hợp với tình huống.',
      'Dễ ghép câu theo trật tự tiếng Việt, khiến câu tiếng Anh thiếu tự nhiên hoặc lệch ý.',
    ],
    cause: 'Khi học công thức tách khỏi ngữ cảnh, bạn ít có cơ hội hiểu cấu trúc đang diễn đạt ý gì.',
    solution: 'Xác định chức năng và sắc thái nghĩa của từng cấu trúc. Đặt hai cách nói cạnh nhau trong một tình huống cụ thể, rồi chọn câu truyền đúng ý bạn muốn nói.',
    practice: [
      { label: 'Quan sát ngữ cảnh', detail: 'Đọc tình huống và xác định điều người nói muốn diễn đạt.' },
      { label: 'So sánh cấu trúc', detail: 'Đặt hai câu dễ nhầm cạnh nhau để xem ý nghĩa thay đổi ở đâu.' },
      { label: 'Giải thích lựa chọn', detail: 'Tự nói rõ vì sao bạn chọn câu này trong tình huống đó.' },
      { label: 'Viết lại và vận dụng', detail: 'Dùng cấu trúc vừa học để đặt một câu về chính bạn.' },
    ],
    example: 'Cùng nói về việc sống ở một nơi trong 5 năm, hai câu khác nhau ở đâu? Chọn từng câu để xem khoảng thời gian thay đổi trên dòng thời gian.',
    value: 'Chọn được cấu trúc phù hợp với điều bạn muốn nói hoặc viết, rồi giải thích được vì sao mình chọn nó.',
    note: 'Quy trình và ví dụ minh họa đề xuất, chờ thầy duyệt.',
  },
  {
    id: 'system', letter: 'S', name: 'System', subtitle: 'Nghe hệ ngôn ngữ',
    pain: 'Nghe từng chữ, bỏ lỡ một từ thì mất ý. Khi nói, khó nhấn đúng từ.',
    cause: 'Khác biệt về trọng âm, ngữ điệu và cách nhận diện âm.',
    solution: 'Ở tầng câu, nhận diện từ khóa và ngữ điệu qua cường độ, cao độ, trường độ hoặc ngắt nhịp. Cử chỉ có thể đi kèm. Ở tầng từ, luyện nhận diện phụ âm, đặc biệt là phụ âm cuối.',
    practice: ['Tra IPA của từ, tẩy nguyên âm và luyện chuỗi phụ âm.', 'Với bài nghe có chép lời, viết IPA riêng, tẩy nguyên âm và đoán nghĩa.', 'Cất phần chép lời, nhìn IPA và nghe lại.'],
    example: 'Cùng một câu “I love you”, nhấn I, LOVE hoặc YOU để thay đổi trọng tâm. Với street /striːt/, chuỗi s t r t giúp tập trung vào phụ âm. Cách phát âm chuẩn của street vẫn gồm nguyên âm.',
    value: 'Nhận diện trọng tâm câu và âm thanh tốt hơn.',
  },
  {
    id: 'connect-vocabulary', letter: 'C', name: 'Connect', subtitle: 'Từ kết nối',
    pain: 'Lặp lại cặp từ Father và Cha, rồi vẫn phải dịch từng từ khi nói.',
    cause: 'Thiếu ngữ cảnh, liên kết và cơ hội gọi lại từ. Phương pháp xét bốn yếu tố gồm tần suất tiếp xúc, cảm nhận hình ảnh và cảm xúc, ngữ cảnh, sự kết nối.',
    solution: 'Xây sợi xích từ vựng để một từ gợi nhớ các từ khác trong câu hoặc đoạn.',
    practice: ['Chia từ theo chủ đề.', 'Tra nghĩa, IPA và luyện phụ âm.', 'Viết hội thoại với ít nhất 5 từ mới trong mỗi câu.', 'Đánh dấu các từ mới.', 'Nghe ôn 1–3 phút mỗi ngày trong 15 ngày đầu và giảm nhìn nghĩa.', 'Nhớ lại khi đã cất vở, đọc to từ mới theo mạch.'],
    example: 'The drunk cat wearing headphones was driving a car and crashed into a banana tree. Con mèo say rượu đeo tai nghe đang lái ô tô và đâm vào cây chuối.',
    value: 'Gợi nhớ theo mạch và giảm lệ thuộc vào dịch từng từ.',
    note: 'Nhịp luyện theo tài liệu của thầy là 50 từ mới mỗi ngày song song ôn từ cũ, tối đa 10 câu cho 50 từ và thường là 6–8 câu. File nghe tổng hợp khoảng 30 phút mỗi trình độ. Nguồn từ theo Cambridge A1 trở lên, khoảng 3.000 từ thông dụng. Đây là nhịp luyện tham khảo, không phải cam kết kết quả.',
  },
  {
    id: 'connect-listening', letter: 'C', name: 'Connect', subtitle: 'Nghe kết nối',
    pain: 'Nghe từng từ, làm xong bài vẫn khó nắm ý chính.',
    cause: 'Thiếu dự đoán và kiến thức nền để định hướng khi nghe.',
    solution: 'Nghe theo hướng từ tổng thể đến chi tiết. Xác định ý chính trước khi điền phần thiếu.',
    practice: ['Đọc tiêu đề, xác định dạng bài như tiểu sử hoặc dòng thời gian và gợi kiến thức nền.', 'Dự đoán theo cụm 2–3 câu dựa vào khung chủ ngữ, động từ, tân ngữ và ngữ cảnh. Đọc hết bài, ghi dự đoán và kiểm tra tính nhất quán.', 'Lần nghe đầu lấy ý chính và để trống. Lần hai điền từ nghe được. Cuối cùng đoán phần còn thiếu.', 'Bắt đầu với ít chỗ trống, rồi tăng dần. Khi nghe trắng, ghi từ nghe được, để khoảng trống, dự đoán theo khung câu rồi nghe lại và bổ sung.'],
    example: 'Albert Einstein ___ ___ ___ the world có thể gợi dự đoán “is famous around”. He is famous ___ his work ... có thể gợi “for”. Đây là dự đoán minh họa.',
    value: 'Hiểu toàn cảnh rồi xác định chi tiết.',
  },
  {
    id: 'articulate', letter: 'A', name: 'Articulate', subtitle: 'Nói giải thích',
    pain: 'Hiểu nhiều từ khi đọc hoặc nghe, nhưng khó gọi lại chúng khi nói.',
    cause: 'Thiếu thực hành truy xuất từ và giải thích cho người khác.',
    solution: 'Dùng vốn tiếng Anh đã biết, kết hợp tranh hoặc cử chỉ để người khác hiểu ngay bằng tiếng Anh.',
    practice: ['Mỗi học viên nhận một truyện phù hợp, ghi từ khó. Tài liệu gốc gợi ý khoảng 25–30 dòng cho người mới, có điều chỉnh theo trình độ.', 'Nghe giáo viên giải thích mẫu bằng tiếng Anh, rồi chuẩn bị tranh hoặc cử chỉ.', 'Giải thích cho bạn có truyện khác. Lượt đầu được dùng thời gian cần thiết.', 'Khi hiểu hết, người nghe ký xác nhận. Lặp lại với 4–5 người và tăng dần độ lưu loát qua từng lượt.'],
    example: 'Umbrella — Something you hold over your head to keep yourself dry when it rains.',
    value: 'Chuyển vốn từ thụ động thành vốn từ chủ động, nói lưu loát hơn.',
  },
  {
    id: 'push', letter: 'P', name: 'Push', subtitle: 'Nghe ép, đọc ép',
    pain: 'Làm bài một lần rồi nộp. Người yếu dễ bỏ cuộc, người giỏi thiếu thử thách.',
    cause: 'Thiếu mức đạt cá nhân và hỗ trợ đúng lúc.',
    solution: 'Giáo viên giao mức đạt riêng. Học viên làm lại đến khi đạt mức đó.',
    practice: ['Nhận mức đạt cá nhân rồi nộp bài. Phản hồi chỉ gồm phần trăm hoặc số câu đúng.', 'Làm lại. Sau 3–4 lần chưa đạt, xin hỗ trợ ở đúng mốc phút và giây hoặc đoạn đọc.', 'Dừng khi đạt. Giáo viên duyệt mức bài sau, tăng nếu đạt ngay hoặc giữ nếu cần nhiều lượt mới đạt.'],
    example: 'Mô phỏng mức đạt 50%. Bốn lần đầu đạt 40%, nhận hỗ trợ tại 1:25, lần thứ năm đạt 55% và kết thúc.',
    value: 'Luyện kỹ với thử thách phù hợp và theo dõi tiến bộ.',
  },
  {
    id: 'expand', letter: 'E', name: 'Expand', subtitle: 'Phát triển ý',
    pain: 'Nói hoặc viết ngắn và khó triển khai thêm.',
    cause: 'Thiếu cách đặt câu hỏi và mở thêm lớp ý.',
    solution: 'Hướng dọc đặt nhiều câu hỏi quanh cùng một danh từ trong một lớp. Hướng ngang đi từ một ý sang lớp 2, lớp 3.',
    practice: ['Đặt một danh từ ở giữa tờ giấy lớn.', 'Hai học viên cùng đặt câu hỏi và phát triển ý theo hai hướng cho đến khi kín giấy.'],
    example: 'I went to Ha Long Bay with my family last summer. The scenery was beautiful, and I felt relaxed.',
    value: 'Chủ động phát triển ý khi nói hoặc viết.',
    note: 'Minh họa Holiday là đề xuất chờ thầy duyệt.',
  },
];

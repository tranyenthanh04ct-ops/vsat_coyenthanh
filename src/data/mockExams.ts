import { Exam } from '../types/vsat';

export const INITIAL_EXAMS: Exam[] = [
  {
    id: 'exam_van_01',
    code: 'VAN-DH-2026-01',
    title: 'Đề Khảo Sát Đọc Hiểu & Viết Đoạn Văn: Lòng Thấu Cảm & Tình Yêu Quê Hương',
    subject: 'Ngữ văn',
    description: 'Đề khảo sát năng lực Đọc hiểu ngữ liệu văn học và Viết đoạn văn nghị luận 200 chữ do ThS. Nguyễn Thị Thu Hà biên soạn.',
    durationMinutes: 60,
    totalPoints: 10.0,
    mcqPoints: 7.0, // 7 câu trắc nghiệm, mỗi câu 1.0 điểm
    essayPoints: 3.0, // 1 đoạn văn nghị luận 3.0 điểm
    createdBy: 'ThS. Nguyễn Thị Thu Hà',
    teacherCode: 'GV-VAN-042',
    createdAt: '2026-08-15 08:30',
    updatedAt: '2026-08-18 10:00',
    status: 'PUBLISHED',

    // Ngữ liệu Đọc hiểu chính
    readingPassage: {
      title: 'Trích đoạn: "Lời của cây và đất"',
      author: 'Nguyễn Khoa Điềm',
      source: 'Tuyển tập Thơ Việt Nam Hiện đại',
      genre: 'Thơ',
      content: `Có những ngày đất bỗng thấy mình xanh
Khi hạt mầm đầu tiên cựa mình trong bóng tối
Rễ âm thầm luồn sâu vào lòng sỏi
Để vươn lên những chiếc lá non tơ.

Cây chẳng hỏi vì sao đất lặng im
Đất chẳng trách cây lấy đi màu mỡ
Chúng cùng sống trong một vòng hơi thở
Lặng lẽ dâng đời vị ngọt của mùa hoa.

Nếu con người biết lắng nghe cỏ cây
Sẽ hiểu được bài ca của sự thấu cảm
Biết cho đi mà không màng đền đáp
Đất nước này sẽ mãi mãi bình yên.`
    },

    // 7 Câu hỏi trắc nghiệm Đọc hiểu & Tiếng Việt (Tổng 7.0 điểm)
    questions: [
      {
        id: 'q1',
        questionNumber: 1,
        stem: 'Thể thơ của đoạn trích trên là thể thơ nào?',
        options: [
          { id: 'A', text: 'Thể thơ tự do' },
          { id: 'B', text: 'Thể thơ bảy chữ' },
          { id: 'C', text: 'Thể thơ tám chữ' },
          { id: 'D', text: 'Thể thơ lục bát' }
        ],
        correctOption: 'A',
        explanation: 'Đoạn trích có số tiếng trong mỗi dòng không cố định (dòng 8 tiếng, dòng 9 tiếng, dòng 10 tiếng), nhịp điệu linh hoạt, không bị gò bó bởi niêm luật chặt chẽ, do đó thuộc thể thơ tự do.',
        appliedTheory: '📖 Lý thuyết vận dụng: Thể thơ tự do là thể thơ không bị ràng buộc bởi số câu, số chữ trong dòng và quy tắc gieo vần, ngắt nhịp cố định; giúp người viết bộc lộ cảm xúc một cách tự nhiên, chân thực và phóng khoáng nhất.',
        praiseMessage: '🎉 Xuất sắc! Bạn đã nhận diện rất chính xác đặc điểm hình thức của thể thơ tự do.',
        points: 1.0
      },
      {
        id: 'q2',
        questionNumber: 2,
        stem: 'Phương thức biểu đạt chính được tác giả sử dụng trong văn bản là gì?',
        options: [
          { id: 'A', text: 'Phương thức Thuyết minh' },
          { id: 'B', text: 'Phương thức Biểu cảm' },
          { id: 'C', text: 'Phương thức Nghị luận' },
          { id: 'D', text: 'Phương thức Tự sự' }
        ],
        correctOption: 'B',
        explanation: 'Văn bản mượn hình tượng thiên nhiên cây và đất để trực tiếp và gián tiếp bộc lộ tình cảm, suy ngẫm sâu sắc về lòng thấu cảm và sự cho đi, nên phương thức biểu đạt chính là Biểu cảm.',
        appliedTheory: '📖 Lý thuyết vận dụng: Phương thức biểu cảm bộc lộ tình cảm, cảm xúc, rung động của người viết trước thế giới xung quanh qua hệ thống từ ngữ giàu hình ảnh và sắc thái cảm xúc.',
        praiseMessage: '✨ Rất tốt! Bạn nắm rất vững kiến thức về các phương thức biểu đạt trong văn học.',
        points: 1.0
      },
      {
        id: 'q3',
        questionNumber: 3,
        stem: 'Biện pháp tu từ nổi bật nhất trong hai câu: "Cây chẳng hỏi vì sao đất lặng im / Đất chẳng trách cây lấy đi màu mỡ" là gì?',
        options: [
          { id: 'A', text: 'Nhân hóa và Phép đối' },
          { id: 'B', text: 'So sánh và Nói quá' },
          { id: 'C', text: 'Hoán dụ và Ẩn dụ chuyển đổi cảm giác' },
          { id: 'D', text: 'Chơi chữ và Điệp phụ âm đầu' }
        ],
        correctOption: 'A',
        explanation: 'Tác giả gán cho "cây" và "đất" những hành động, cảm xúc của con người ("chẳng hỏi", "chẳng trách") - đây là Nhân hóa; đồng thời đặt hai vế "cây" - "đất" tương xứng, hài hòa tạo nên Phép đối tinh tế.',
        appliedTheory: '📖 Lý thuyết vận dụng: Biện pháp Nhân hóa gán thuộc tính, tâm tư, hành động của con người cho sự vật vô tri, làm cho sự vật trở nên sống động, có hồn và gần gũi. Phép Đối tạo sự cân xứng, nhịp nhàng cho câu thơ.',
        praiseMessage: '🌟 Tuyệt vời! Bạn phân tích cấu trúc tu từ đa tầng vô cùng nhạy bén.',
        points: 1.0
      },
      {
        id: 'q4',
        questionNumber: 4,
        stem: 'Hình ảnh "rễ âm thầm luồn sâu vào lòng sỏi" trong khổ 1 gợi lên ý nghĩa biểu tượng gì?',
        options: [
          { id: 'A', text: 'Sự khô cằn và cạn kiệt nguồn sống của thiên nhiên' },
          { id: 'B', text: 'Ý chí kiên cường, sự nỗ lực vượt qua gian khó trong thầm lặng để vươn tới sự sống' },
          { id: 'C', text: 'Nỗi bất lực của cái cây trước hoàn cảnh sống khắc nghiệt' },
          { id: 'D', text: 'Sự trốn tránh của sinh linh nhỏ bé trước thế giới bao la' }
        ],
        correctOption: 'B',
        explanation: '"Luồn sâu vào lòng sỏi" là hành động kiên trì đối mặt với nghịch cảnh (sỏi đá khô cằn), "âm thầm" thể hiện đức tính nhẫn nại, không phô trương, từ đó ươm mầm cho những chiếc lá non tơ xanh biếc.',
        appliedTheory: '📖 Lý thuyết vận dụng: Giải mã hình ảnh biểu tượng trong thơ ca đòi hỏi kết hợp giữa nghĩa đen (hiện thực sinh học) và nghĩa hàm ẩn (phẩm chất, ý chí con người trong cuộc sống).',
        praiseMessage: '💡 Quá xuất sắc! Cảm thụ văn học và tư duy liên tưởng của bạn rất sâu sắc.',
        points: 1.0
      },
      {
        id: 'q5',
        questionNumber: 5,
        stem: 'Từ "màu mỡ" trong câu "Đất chẳng trách cây lấy đi màu mỡ" thuộc loại từ nào xét về mặt cấu tạo?',
        options: [
          { id: 'A', text: 'Từ đơn' },
          { id: 'B', text: 'Từ ghép chính phụ' },
          { id: 'C', text: 'Từ láy' },
          { id: 'D', text: 'Từ ghép đẳng lập' }
        ],
        correctOption: 'C',
        explanation: '"Màu mỡ" là từ láy (láy phụ âm đầu "m"), gợi sự phì nhiêu, tươi tốt, trù phú đầy dưỡng chất của đất mẹ.',
        appliedTheory: '📖 Lý thuyết vận dụng: Từ láy là từ phức gồm hai hay nhiều tiếng kết hợp với nhau dựa trên sự hòa phối ngữ âm (láy âm đầu, láy vần hoặc láy toàn bộ) để tăng sức gợi hình, gợi cảm.',
        praiseMessage: '👏 Chính xác! Bạn vận dụng kiến thức Tiếng Việt về cấu tạo từ rất vững chắc.',
        points: 1.0
      },
      {
        id: 'q6',
        questionNumber: 6,
        stem: 'Hai câu thơ: "Chúng cùng sống trong một vòng hơi thở / Lặng lẽ dâng đời vị ngọt của mùa hoa" thể hiện mối quan hệ gì giữa cây và đất?',
        options: [
          { id: 'A', text: 'Mối quan hệ cạnh tranh sinh tồn gay gắt' },
          { id: 'B', text: 'Mối quan hệ cộng sinh hài hòa, thấu hiểu và cùng nhau tạo nên giá trị tốt đẹp cho cuộc đời' },
          { id: 'C', text: 'Sự phụ thuộc hoàn toàn một chiều của cây vào đất' },
          { id: 'D', text: 'Sự thờ ơ, lãnh đạm giữa các yếu tố tự nhiên' }
        ],
        correctOption: 'B',
        explanation: '"Cùng sống trong một vòng hơi thở" biểu thị sự hòa hợp mật thiết, "lặng lẽ dâng đời vị ngọt" là kết quả tuyệt đẹp khi cả hai cùng chung sức tạo nên hương thơm quả ngọt cho đời.',
        appliedTheory: '📖 Lý thuyết vận dụng: Phân tích nội dung và tư tưởng chủ đề của câu thơ cần bám sát mối quan hệ giữa các chủ thể trữ tình và hành động hướng thượng vì cộng đồng.',
        praiseMessage: '💎 Tuyệt vời! Bạn đã thấu suốt thông điệp nhân văn mà tác giả gửi gắm.',
        points: 1.0
      },
      {
        id: 'q7',
        questionNumber: 7,
        stem: 'Thông điệp sâu sắc nhất mà tác giả muốn nhắn nhủ đến con người qua khổ thơ cuối là gì?',
        options: [
          { id: 'A', text: 'Phải khai thác tối đa nguồn tài nguyên cây cối và đất đai' },
          { id: 'B', text: 'Nên sống cách biệt với xã hội để tìm về với cỏ cây tĩnh lặng' },
          { id: 'C', text: 'Hãy học cách lắng nghe, thấu cảm và cống hiến không vụ lợi để xây dựng một cuộc sống bình yên, nhân ái' },
          { id: 'D', text: 'Chỉ cần quan tâm đến hạnh phúc của bản thân mình' }
        ],
        correctOption: 'C',
        explanation: 'Khổ thơ cuối đúc kết bài học: "biết lắng nghe", "sự thấu cảm", "biết cho đi mà không màng đền đáp" để đất nước mãi bình yên - đó chính là lối sống sẻ chia, vị tha và giàu lòng trắc ẩn.',
        appliedTheory: '📖 Lý thuyết vận dụng: Khái quát thông điệp/bài học nhân sinh từ tác phẩm văn học là bước nâng cao năng lực đọc hiểu, chuyển hóa nhận thức thẩm mỹ thành hành động thực tiễn tích cực.',
        praiseMessage: '🌈 Hoàn hảo! Bạn đạt điểm tối đa ở phần câu hỏi tư tưởng đọc hiểu!',
        points: 1.0
      }
    ],

    // Phần II: Viết đoạn văn nghị luận (3.0 điểm - Giáo viên chấm sau)
    essayPrompt: {
      id: 'essay_q1',
      questionNumber: 8,
      prompt: 'Từ nội dung đoạn trích ở phần Đọc hiểu, anh/chị hãy viết một đoạn văn (khoảng 200 chữ) trình bày suy nghĩ về ý nghĩa của sự thấu cảm trong cuộc sống của mỗi con người.',
      maxScore: 3.0,
      minWords: 150,
      maxWords: 250,
      rubric: [
        {
          id: 'crit_1',
          criteriaName: 'Đảm bảo cấu trúc đoạn văn 200 chữ',
          maxScore: 0.5,
          description: 'Có đủ mở đoạn, thân đoạn, kết đoạn; diễn đạt thành một đoạn văn hoàn chỉnh không xuống dòng tùy tiện.'
        },
        {
          id: 'crit_2',
          criteriaName: 'Xác định đúng vấn đề nghị luận',
          maxScore: 0.5,
          description: 'Nêu bật được: Ý nghĩa và giá trị của sự thấu cảm đối với bản thân và xã hội.'
        },
        {
          id: 'crit_3',
          criteriaName: 'Triển khai vấn đề nghị luận hợp lý & dẫn chứng thuyết phục',
          maxScore: 1.25,
          description: 'Giải thích thấu cảm là gì; phân tích lợi ích (gắn kết tình người, xoa dịu nỗi đau, đẩy lùi ích kỷ); có dẫn chứng thực tế sinh động; rút ra bài học hành động.'
        },
        {
          id: 'crit_4',
          criteriaName: 'Chính tả, dùng từ, ngữ pháp & Sáng tạo',
          maxScore: 0.75,
          description: 'Đảm bảo chuẩn chính tả Tiếng Việt; câu văn giàu hình ảnh, có liên hệ bản thân chân thành, sâu sắc.'
        }
      ],
      sampleGuide: `* Hướng dẫn chấm tham khảo:
1. Mở đoạn (0.5đ): Dẫn dắt và nêu vấn đề: Sự thấu cảm là sợi dây kết nối kỳ diệu giữa trái tim với trái tim.
2. Thân đoạn (1.75đ):
   - Giải thích: Thấu cảm là khả năng đặt mình vào hoàn cảnh, cảm xúc của người khác để lắng nghe, thấu hiểu và sẻ chia.
   - Ý nghĩa:
     + Với người đón nhận: Được ủi an, tiếp thêm niềm tin và nghị lực vượt qua giông bão.
     + Với bản thân: Tâm hồn trở nên rộng mở, bớt định kiến, sống nhân hậu và hạnh phúc hơn.
     + Với xã hội: Lan tỏa năng lượng tích cực, đẩy lùi vô cảm và sự ích kỷ, xây dựng cộng đồng văn minh, yêu thương.
   - Dẫn chứng: Những hoạt động thiện nguyện thầm lặng, sự lắng nghe chân thành giữa cha mẹ và con cái...
   - Phản biện/Mở rộng: Phê phán lối sống vô cảm, ích kỷ hoặc thấu cảm mù quáng không đúng lúc.
3. Kết đoạn (0.75đ): Khẳng định lại giá trị của thấu cảm và liên hệ hành động thiết thực của bản thân học sinh.`
    },

    passcodes: [
      {
        id: 'pc_01',
        code: 'VAN-TC-9912',
        createdAt: '2026-08-18 09:00',
        isUsed: true,
        usedByStudentName: 'Trần Quốc Tuấn',
        usedAt: '2026-08-18 10:15',
        note: 'Ca thi khảo sát Đợt 1'
      },
      {
        id: 'pc_02',
        code: 'VAN-TC-3388',
        createdAt: '2026-08-18 09:00',
        isUsed: false,
        note: 'Mã dự phòng ca 1'
      },
      {
        id: 'pc_03',
        code: 'VAN-TC-7744',
        createdAt: '2026-08-18 09:00',
        isUsed: false,
        note: 'Mã dự phòng ca 2'
      }
    ]
  },

  {
    id: 'exam_van_02',
    code: 'VAN-NL-2026-02',
    title: 'Đề Đọc Hiểu & Viết Đoạn Văn: Bản Lĩnh Người Trẻ Trong Kỷ Nguyên Trí Tuệ Nhân Tạo (AI)',
    subject: 'Ngữ văn',
    description: 'Đề thi rèn luyện kỹ năng đọc hiểu văn bản nghị luận xã hội và viết đoạn văn nghị luận thực tế do Thầy Trần Minh Đức biên soạn.',
    durationMinutes: 45,
    totalPoints: 10.0,
    mcqPoints: 7.0, // 7 câu trắc nghiệm
    essayPoints: 3.0, // 1 đoạn văn nghị luận
    createdBy: 'Thầy Trần Minh Đức',
    teacherCode: 'GV-VAN-108',
    createdAt: '2026-08-16 14:00',
    updatedAt: '2026-08-18 11:30',
    status: 'PUBLISHED',

    readingPassage: {
      title: 'Trích đoạn: "Người trẻ và tâm thế trước làn sóng công nghệ mới"',
      author: 'Nguyễn Hoàng Giang',
      source: 'Tạp chí Tia Sáng, số chuyên đề tháng 4/2026',
      genre: 'Nghị luận xã hội',
      content: `Trí tuệ nhân tạo (AI) đang tái định hình thế giới với tốc độ chưa từng có. Những cỗ máy có thể viết văn, vẽ tranh, giải toán và thậm chí lập trình thay thế con người. Đứng trước sự phát triển vũ bão ấy, không ít người trẻ rơi vào tâm lý hoang mang, lo sợ bị "đào thải" hoặc ngược lại, ỷ lại hoàn toàn vào các công cụ tự động.

Tuy nhiên, có một điều máy móc không bao giờ sở hữu được: đó là trái tim biết rung cảm, lòng trắc ẩn, sự sáng tạo độc bản và lương tâm đạo đức. Máy móc có thể xử lý hàng triệu dòng dữ liệu trong một giây, nhưng chỉ con người mới biết rung động trước một nỗi đau và tìm cách cứu rỗi đồng loại.

Bản lĩnh của người trẻ hôm nay không phải là tìm cách đối đầu hay trốn chạy công nghệ, mà là làm chủ công nghệ bằng nhân cách và tư duy phản biện. Hãy xem AI như chiếc kính viễn vọng giúp chúng ta nhìn xa hơn, chứ đừng biến nó thành chiếc gậy chống khiến đôi chân ta quên đi cách tự bước đi.`
    },

    questions: [
      {
        id: 'q2_1',
        questionNumber: 1,
        stem: 'Phương thức biểu đạt chính của đoạn trích trên là gì?',
        options: [
          { id: 'A', text: 'Phương thức Tự sự' },
          { id: 'B', text: 'Phương thức Thuyết minh' },
          { id: 'C', text: 'Phương thức Nghị luận' },
          { id: 'D', text: 'Phương thức Hành chính - công vụ' }
        ],
        correctOption: 'C',
        explanation: 'Đoạn trích bàn luận, đánh giá và thuyết phục người đọc về thái độ, bản lĩnh đúng đắn của người trẻ trước sự phát triển của công nghệ AI thông qua hệ thống luận điểm, lí lẽ xác đáng; vì vậy phương thức chính là Nghị luận.',
        appliedTheory: '📖 Lý thuyết vận dụng: Phương thức Nghị luận dùng lí lẽ, dẫn chứng và lập luận logic nhằm làm sáng tỏ một tư tưởng, quan điểm hoặc nhận định xã hội để thuyết phục người đọc, người nghe.',
        praiseMessage: '🎉 Tuyệt vời! Bạn nhận diện phương thức biểu đạt nghị luận rất chuẩn xác.',
        points: 1.0
      },
      {
        id: 'q2_2',
        questionNumber: 2,
        stem: 'Theo tác giả trong đoạn 2, điều gì máy móc KHÔNG BAO GIỜ sở hữu được so với con người?',
        options: [
          { id: 'A', text: 'Khả năng tính toán và lưu trữ hàng triệu dữ liệu' },
          { id: 'B', text: 'Tốc độ xử lý thông tin nhanh chóng' },
          { id: 'C', text: 'Trái tim biết rung cảm, lòng trắc ẩn, sự sáng tạo độc bản và lương tâm đạo đức' },
          { id: 'D', text: 'Khả năng vẽ tranh và lập trình thuật toán' }
        ],
        correctOption: 'C',
        explanation: 'Đoạn trích khẳng định rõ: "Tuy nhiên, có một điều máy móc không bao giờ sở hữu được: đó là trái tim biết rung cảm, lòng trắc ẩn, sự sáng tạo độc bản và lương tâm đạo đức."',
        appliedTheory: '📖 Lý thuyết vận dụng: Câu hỏi đọc hiểu mức độ nhận biết đòi hỏi kĩ năng định vị thông tin trực tiếp trong ngữ liệu và đối chiếu chính xác với phương án trả lời.',
        praiseMessage: '✨ Rất tốt! Bạn trích xuất thông tin từ văn bản rất chuẩn xác và cẩn thận.',
        points: 1.0
      },
      {
        id: 'q2_3',
        questionNumber: 3,
        stem: 'Thao tác lập luận chủ đạo được sử dụng trong đoạn 2 của văn bản là gì?',
        options: [
          { id: 'A', text: 'Thao tác Bác bỏ' },
          { id: 'B', text: 'Thao tác So sánh' },
          { id: 'C', text: 'Thao tác Phân tích' },
          { id: 'D', text: 'Thao tác Chứng minh' }
        ],
        correctOption: 'B',
        explanation: 'Tác giả đặt máy móc (xử lý dữ liệu) và con người (biết rung động, cứu rỗi) cạnh nhau để so sánh tương phản, làm nổi bật giá trị nhân bản độc nhất của con người.',
        appliedTheory: '📖 Lý thuyết vận dụng: Thao tác So sánh đặt hai hoặc nhiều đối tượng cạnh nhau để chỉ ra điểm tương đồng hoặc tương phản, từ đó làm sáng rõ bản chất của đối tượng cần nghị luận.',
        praiseMessage: '🌟 Xuất sắc! Nhận diện thao tác lập luận so sánh tương phản vô cùng chính xác!',
        points: 1.0
      },
      {
        id: 'q2_4',
        questionNumber: 4,
        stem: 'Trong câu: "Hãy xem AI như chiếc kính viễn vọng giúp chúng ta nhìn xa hơn, chứ đừng biến nó thành chiếc gậy chống...", tác giả đã sử dụng biện pháp tu từ nào?',
        options: [
          { id: 'A', text: 'So sánh và Ẩn dụ' },
          { id: 'B', text: 'Đảo ngữ và Điệp từ' },
          { id: 'C', text: 'Nói giảm nói tránh và Nhân hóa' },
          { id: 'D', text: 'Liệt kê và Phép đối ngẫu' }
        ],
        correctOption: 'A',
        explanation: 'Tác giả dùng từ "như" để so sánh AI với "chiếc kính viễn vọng", đồng thời ngầm ẩn dụ "chiếc gậy chống" cho sự phụ thuộc, thụ động và yếu ớt của con người khi ỷ lại vào công nghệ.',
        appliedTheory: '📖 Lý thuyết vận dụng: Biện pháp So sánh đối chiếu hai sự vật có nét tương đồng (qua từ so sánh "như, là"). Ẩn dụ là phép so sánh ngầm mang tính liên tưởng hình tượng sâu sắc.',
        praiseMessage: '💎 Đỉnh cao! Cảm nhận tu từ ẩn dụ kép của bạn rất sắc sảo!',
        points: 1.0
      },
      {
        id: 'q2_5',
        questionNumber: 5,
        stem: 'Ý nghĩa biểu đạt của hình ảnh "chiếc gậy chống khiến đôi chân ta quên đi cách tự bước đi" là gì?',
        options: [
          { id: 'A', text: 'Khuyên mọi người nên dùng gậy để đi bộ thể dục' },
          { id: 'B', text: 'Cảnh báo về lối sống phụ thuộc, ỷ lại, thụ động làm xói mòn tư duy và năng lực độc lập tự chủ của con người' },
          { id: 'C', text: 'Biểu thị sự hỗ trợ y tế đắc lực cho người già' },
          { id: 'D', text: 'Ủng hộ việc thay thế toàn bộ đôi chân bằng máy móc' }
        ],
        correctOption: 'B',
        explanation: '"Chiếc gậy chống" ẩn dụ cho sự ỷ lại quá mức vào AI, khiến năng lực tư duy, sáng tạo và tự lập ("đôi chân tự bước đi") bị thui chột và lãng quên.',
        appliedTheory: '📖 Lý thuyết vận dụng: Đọc hiểu hàm nghĩa hình ảnh đòi hỏi kỹ năng liên hệ giữa ẩn dụ hình thể và hiện tượng tâm lý - xã hội trong đời sống hiện đại.',
        praiseMessage: '👏 Tuyệt vời! Bạn phân tích nghĩa hàm ngôn của văn bản rất sâu sắc.',
        points: 1.0
      },
      {
        id: 'q2_6',
        questionNumber: 6,
        stem: 'Xét theo mục đích nói, câu: "Hãy xem AI như chiếc kính viễn vọng giúp chúng ta nhìn xa hơn..." thuộc kiểu câu nào?',
        options: [
          { id: 'A', text: 'Câu trần thuật' },
          { id: 'B', text: 'Câu nghi vấn' },
          { id: 'C', text: 'Câu cầu khiến' },
          { id: 'D', text: 'Câu cảm thán' }
        ],
        correctOption: 'C',
        explanation: 'Câu có từ cầu khiến "Hãy", dùng để đưa ra lời khuyên, đề nghị, khích lệ người trẻ điều chỉnh thái độ và hành vi khi tiếp cận công nghệ.',
        appliedTheory: '📖 Lý thuyết vận dụng: Câu cầu khiến là câu có những từ ngữ cầu khiến như "hãy, đừng, chớ, đi, thôi, nào..." dùng để ra lệnh, yêu cầu, đề nghị hoặc khuyên nhủ.',
        praiseMessage: '🎉 Hoàn toàn chính xác! Nắm chắc kiến thức phân loại câu theo mục đích nói!',
        points: 1.0
      },
      {
        id: 'q2_7',
        questionNumber: 7,
        stem: 'Thông điệp cốt lõi mà văn bản muốn gửi gắm tới thế hệ trẻ trong thời đại số là gì?',
        options: [
          { id: 'A', text: 'Nên cấm hoàn toàn trí tuệ nhân tạo trong trường học' },
          { id: 'B', text: 'Chủ động làm chủ công nghệ bằng tư duy phản biện, giữ gìn bản sắc nhân văn và không ngừng tự trau dồi bản thân' },
          { id: 'C', text: 'Phó thác toàn bộ công việc và học tập cho trí tuệ nhân tạo' },
          { id: 'D', text: 'Từ chối mọi sự đổi mới công nghệ để bảo tồn truyền thống' }
        ],
        correctOption: 'B',
        explanation: 'Tác giả khuyên người trẻ không hoang mang, không ỷ lại mà cần bản lĩnh "làm chủ công nghệ bằng nhân cách và tư duy phản biện", xem công nghệ là công cụ trợ lực cho sự phát triển con người.',
        appliedTheory: '📖 Lý thuyết vận dụng: Rút ra bài học tư tưởng từ bài văn nghị luận là kĩ năng tổng hợp ở mức độ vận dụng cao, giúp người học định hình thế giới quan và hành vi đúng đắn.',
        praiseMessage: '🏆 Xuất sắc 100%! Bạn đã đạt điểm tuyệt đối toàn bộ phần Trắc nghiệm Đọc hiểu!',
        points: 1.0
      }
    ],

    essayPrompt: {
      id: 'essay_q2',
      questionNumber: 8,
      prompt: 'Từ nội dung văn bản ở phần Đọc hiểu, anh/chị hãy viết một đoạn văn (khoảng 200 chữ) bàn về sự cần thiết phải rèn luyện tư duy phản biện đối với người trẻ trong thời đại bùng nổ thông tin hiện nay.',
      maxScore: 3.0,
      minWords: 150,
      maxWords: 250,
      rubric: [
        {
          id: 'crit_1',
          criteriaName: 'Hình thức & Cấu trúc đoạn văn',
          maxScore: 0.5,
          description: 'Đảm bảo dung lượng khoảng 200 chữ, đúng cấu trúc một đoạn văn hoàn chỉnh.'
        },
        {
          id: 'crit_2',
          criteriaName: 'Xác định đúng trọng tâm nghị luận',
          maxScore: 0.5,
          description: 'Sự cần thiết của tư duy phản biện đối với người trẻ trước làn sóng tin tức và công nghệ.'
        },
        {
          id: 'crit_3',
          criteriaName: 'Lập luận, dẫn chứng & Mở rộng',
          maxScore: 1.25,
          description: 'Giải thích tư duy phản biện; phân tích tại sao cần có (tránh tin giả, chọn lọc tri thức đúng, không bị thao túng tâm lý); dẫn chứng thực tiễn; bài học hành động.'
        },
        {
          id: 'crit_4',
          criteriaName: 'Diễn đạt, Chính tả & Sáng tạo',
          maxScore: 0.75,
          description: 'Hành văn mạch lạc, lập luận chặt chẽ, vốn từ phong phú và giàu sức thuyết phục.'
        }
      ],
      sampleGuide: `* Hướng dẫn chấm tham khảo:
1. Mở đoạn (0.5đ): Nêu vấn đề: Trong kỷ nguyên bùng nổ thông tin và AI, tư duy phản biện là chiếc màng lọc tri thức tối quan trọng của người trẻ.
2. Thân đoạn (1.75đ):
   - Giải thích: Tư duy phản biện là khả năng phân tích, đánh giá vấn đề một cách khách quan, đa chiều và có căn cứ logic, không vội tin theo đám đông.
   - Vì sao cần thiết?
     + Giúp nhận diện tin giả (fake news), tránh bị dẫn dắt dư luận và thao túng tâm lý.
     + Giúp kiểm chứng và sử dụng thông tin từ AI một cách thông minh, biến công nghệ thành đòn bẩy tri thức.
     + Rèn luyện bản lĩnh độc lập, tự chủ đưa ra quyết định đúng đắn cho tương lai.
   - Dẫn chứng: Những bạn trẻ biết chọn lọc thông tin khoa học, kiểm chứng nguồn tin trước khi chia sẻ trên mạng xã hội.
   - Phản biện: Phê phán thái độ cả tin, a dua theo trào lưu "toxic" hoặc phản biện tiêu cực mang tính bài xích, bảo thủ.
3. Kết đoạn (0.75đ): Khẳng định lại giá trị của tư duy phản biện và lời kêu gọi người trẻ không ngừng trau dồi tri thức mỗi ngày.`
    },

    passcodes: [
      {
        id: 'pc_11',
        code: 'VAN-AI-8866',
        createdAt: '2026-08-18 10:00',
        isUsed: false,
        note: 'Mã phòng thi chính thức'
      },
      {
        id: 'pc_12',
        code: 'VAN-AI-2244',
        createdAt: '2026-08-18 10:00',
        isUsed: false,
        note: 'Mã dự phòng thí sinh tự do'
      }
    ]
  }
];

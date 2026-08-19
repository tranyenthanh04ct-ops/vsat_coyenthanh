import { Exam } from '../types/vsat';

export const INITIAL_EXAMS: Exam[] = [
  {
    id: 'exam_vsat_van_01',
    code: 'VSAT-VAN-2026-01',
    title: 'Đề Thi Đánh Giá Năng Lực V-SAT Môn Ngữ Văn: Thấu Cảm Cuộc Sống & Tình Yêu Quê Hương',
    subject: 'Ngữ văn',
    description: 'Đề thi chuẩn hóa định dạng V-SAT 150 điểm gồm 04 dạng câu hỏi: Đúng/Sai (54đ), Ghép hợp (30đ), MCQs nhóm (36đ) và Viết luận (30đ).',
    durationMinutes: 60,
    totalPoints: 150.0,
    mcqPoints: 120.0, // 54đ + 30đ + 36đ
    essayPoints: 30.0, // 30đ
    createdBy: 'ThS. Nguyễn Thị Thu Hà',
    teacherCode: 'GV-VAN-042',
    createdAt: '2026-08-15 08:30',
    updatedAt: '2026-08-19 08:00',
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

    // Danh sách câu hỏi 4 dạng
    questions: [
      // ==========================================
      // DẠNG 1: CÂU TRẮC NGHIỆM ĐÚNG / SAI (Mỗi câu gồm 4 tiểu mục a, b, c, d - Tối đa 6.0 điểm/câu)
      // ==========================================
      {
        id: 'q_tf_1',
        questionNumber: 1,
        type: 'TRUE_FALSE',
        stem: 'Dựa vào đoạn trích "Lời của cây và đất", hãy xác định tính Đúng/Sai của các nhận định dưới đây:',
        points: 6.0,
        trueFalseItems: [
          {
            id: 'a',
            statement: 'Đoạn trích được sáng tác theo thể thơ tự do với nhịp điệu và số tiếng trong các dòng linh hoạt.',
            correctValue: true,
            explanation: 'Số tiếng trong mỗi dòng thơ không gò bó (8, 9, 10 tiếng), nhịp điệu phóng khoáng.',
            appliedTheory: '📖 Lý thuyết vận dụng: Thể thơ tự do không quy định số câu, số chữ và niêm luật cố định.',
            praiseMessage: '🎉 Chính xác! Bạn nhận diện rất đúng thể thơ tự do.'
          },
          {
            id: 'b',
            statement: 'Phương thức biểu đạt chính xuyên suốt cả đoạn trích là phương thức Thuyết minh.',
            correctValue: false,
            explanation: 'Phương thức biểu đạt chính là Biểu cảm (bộc lộ cảm xúc, suy tư), kết hợp với Nghị luận và Miêu tả.',
            appliedTheory: '📖 Lý thuyết vận dụng: Phương thức biểu cảm tập trung bộc lộ rung động, cảm xúc và thông điệp nhân văn.',
            praiseMessage: '✨ Rất chuẩn! Đoạn trích thuộc phương thức Biểu cảm chứ không phải Thuyết minh.'
          },
          {
            id: 'c',
            statement: 'Hình ảnh "rễ âm thầm luồn sâu vào lòng sỏi" biểu trưng cho ý chí bền bỉ và nỗ lực vượt gian khó.',
            correctValue: true,
            explanation: 'Hình ảnh rễ cây luồn vào sỏi đá thể hiện sức sống tiềm tàng, kiên cường để nuôi dưỡng sự sống.',
            appliedTheory: '📖 Lý thuyết vận dụng: Hình ảnh biểu tượng gợi mở tầng ý nghĩa sâu xa ngoài nghĩa thực.',
            praiseMessage: '🌟 Xuất sắc! Bạn phân tích tầng nghĩa biểu tượng rất sâu sắc.'
          },
          {
            id: 'd',
            statement: 'Tác giả phê phán mối quan hệ đối đầu, tranh giành tài nguyên giữa cây và đất.',
            correctValue: false,
            explanation: 'Tác giả ca ngợi mối quan hệ cộng sinh, gắn bó thủy chung ("cùng sống trong một vòng hơi thở").',
            appliedTheory: '📖 Lý thuyết vận dụng: Cần nắm bắt mạch cảm xúc chủ đạo và thái độ trân trọng của tác giả.',
            praiseMessage: '👏 Chính xác! Mối quan hệ giữa cây và đất là hài hòa, sẻ chia chứ không hề đối đầu.'
          }
        ],
        explanation: 'Đoạn trích sử dụng thể thơ tự do, phương thức biểu cảm ngợi ca sự gắn bó hài hòa, kiên cường của thiên nhiên.',
        appliedTheory: '📖 Lý thuyết vận dụng Dạng Đúng/Sai: Đọc kỹ từng mệnh đề, đối chiếu trực tiếp với chi tiết trong ngữ liệu và kiến thức thể loại.',
        praiseMessage: '🏆 Chúc mừng bạn đã hoàn thành xuất sắc câu trắc nghiệm Đúng/Sai!'
      },
      {
        id: 'q_tf_2',
        questionNumber: 2,
        type: 'TRUE_FALSE',
        stem: 'Xét về đặc điểm nghệ thuật và biện pháp tu từ trong khổ 2 và khổ 3, hãy chọn Đúng hoặc Sai cho mỗi nhận định:',
        points: 6.0,
        trueFalseItems: [
          {
            id: 'a',
            statement: 'Hai câu "Cây chẳng hỏi vì sao đất lặng im / Đất chẳng trách cây lấy đi màu mỡ" sử dụng đồng thời biện pháp Nhân hóa và Phép đối.',
            correctValue: true,
            explanation: 'Tác giả gán hành động "chẳng hỏi", "chẳng trách" cho cây và đất (Nhân hóa), tạo thế sóng đôi cân xứng (Phép đối).',
            appliedTheory: '📖 Lý thuyết vận dụng: Nhân hóa đem lại thuộc tính người cho sự vật; Phép đối tạo nhịp điệu cân đối.',
            praiseMessage: '🎉 Rất tốt! Bạn phân tích phối hợp tu từ rất chính xác.'
          },
          {
            id: 'b',
            statement: 'Biện pháp Điệp từ "Đất nước" được lặp lại liên tiếp 5 lần trong khổ thơ cuối.',
            correctValue: false,
            explanation: 'Từ "Đất nước" chỉ xuất hiện duy nhất 1 lần ở dòng thơ cuối cùng.',
            appliedTheory: '📖 Lý thuyết vận dụng: Kiểm tra số lần xuất hiện thực tế của từ ngữ trong ngữ liệu đọc hiểu.',
            praiseMessage: '✨ Rất tỉnh táo! Từ ngữ không hề bị lặp lại 5 lần như nhận định.'
          },
          {
            id: 'c',
            statement: 'Cụm từ "bài ca của sự thấu cảm" là một ẩn dụ chuyển đổi cảm giác thể hiện sự đồng điệu tâm hồn.',
            correctValue: true,
            explanation: 'Sự thấu cảm (tình cảm trừu tượng) được cụ thể hóa thành "bài ca" lắng nghe được.',
            appliedTheory: '📖 Lý thuyết vận dụng: Ẩn dụ chuyển đổi cảm giác chuyển hóa trải nghiệm từ giác quan này sang giác quan khác.',
            praiseMessage: '🌟 Tuyệt vời! Bạn nắm vững bản chất của biện pháp Ẩn dụ.'
          },
          {
            id: 'd',
            statement: 'Thông điệp cốt lõi của khổ 3 là kêu gọi con người sống vị tha, biết cho đi để giữ gìn hòa bình và hạnh phúc.',
            correctValue: true,
            explanation: '"Biết cho đi mà không màng đền đáp / Đất nước này sẽ mãi mãi bình yên".',
            appliedTheory: '📖 Lý thuyết vận dụng: Xác định thông điệp nhân văn đúc kết ở phần kết tác phẩm.',
            praiseMessage: '👏 Chính xác! Đây chính là tư tưởng chủ đạo của tác phẩm.'
          }
        ],
        explanation: 'Khổ thơ vận dụng linh hoạt nhân hóa, phép đối và ẩn dụ để khơi gợi thông điệp sống đẹp.',
        appliedTheory: '📖 Lý thuyết vận dụng: Biện pháp tu từ làm tăng sức biểu cảm và chiều sâu tư tưởng.',
        praiseMessage: '🎉 Tuyệt vời! Bạn đạt điểm tối đa ở câu trắc nghiệm Đúng/Sai thứ 2.'
      },

      // ==========================================
      // DẠNG 2: CÂU TRẮC NGHIỆM ĐỐI CHIẾU CẶP ĐÔI (GHÉP HỢP) (4 tiểu mục nối - Tối đa 6.0 điểm/câu, mỗi mục 1.5đ)
      // ==========================================
      {
        id: 'q_match_1',
        questionNumber: 3,
        type: 'MATCHING',
        stem: 'Hãy ghép mỗi hình ảnh thơ ở Cột I (bên trái) với ý nghĩa nghệ thuật và thông điệp tương ứng ở Cột II (bên phải):',
        points: 6.0,
        leftColumn: [
          { id: '1', text: 'Hạt mầm cựa mình trong bóng tối' },
          { id: '2', text: 'Rễ luồn sâu vào lòng sỏi' },
          { id: '3', text: 'Cùng sống trong một vòng hơi thở' },
          { id: '4', text: 'Vị ngọt của mùa hoa' }
        ],
        rightColumn: [
          { id: 'A', text: 'Sự cộng sinh, gắn kết hòa hợp, thủy chung và sẻ chia bền chặt' },
          { id: 'B', text: 'Sự khởi đầu của khát vọng sống và sức mạnh vươn lên từ bóng tối gian khó' },
          { id: 'C', text: 'Thành quả ngọt ngào, giá trị cống hiến cho đời sau bao thầm lặng nỗ lực' },
          { id: 'D', text: 'Sức chịu đựng dẻo dai, kiên trì bám trụ để tích lũy dưỡng chất' },
          { id: 'E', text: 'Sự tàn phai, lụi tàn tất yếu theo quy luật thời gian của thiên nhiên' }
        ],
        correctPairs: {
          '1': 'B',
          '2': 'D',
          '3': 'A',
          '4': 'C'
        },
        explanation: 'Khởi đầu = hạt mầm cựa mình (B); Bền bỉ vượt gian khó = rễ luồn sỏi (D); Hòa hợp gắn bó = vòng hơi thở (A); Kết quả cống hiến = vị ngọt mùa hoa (C).',
        appliedTheory: '📖 Lý thuyết vận dụng Dạng Ghép Hợp: Đọc toàn bộ các lựa chọn ở cột phải trước, sau đó tìm từ khóa logic tương ứng với từng mệnh đề ở cột trái.',
        praiseMessage: '🎉 Hoàn hảo! Bạn đã ghép đúng toàn bộ 4 cặp hình ảnh với ý nghĩa biểu tượng.'
      },
      {
        id: 'q_match_2',
        questionNumber: 4,
        type: 'MATCHING',
        stem: 'Hãy ghép mỗi thuật ngữ / khái niệm Tiếng Việt ở Cột I với ví dụ minh họa hoặc định nghĩa tương ứng ở Cột II:',
        points: 6.0,
        leftColumn: [
          { id: '1', text: 'Phép Nhân hóa' },
          { id: '2', text: 'Phép Đối' },
          { id: '3', text: 'Ẩn dụ' },
          { id: '4', text: 'Từ ngữ mang sắc thái biểu cảm cao' }
        ],
        rightColumn: [
          { id: 'A', text: 'Đất bỗng thấy mình xanh; Cây chẳng hỏi vì sao đất lặng im' },
          { id: 'B', text: 'Lặng lẽ, non tơ, cựa mình, thấu cảm' },
          { id: 'C', text: 'Cây chẳng hỏi... / Đất chẳng trách...' },
          { id: 'D', text: 'Bài ca của sự thấu cảm; Vị ngọt của mùa hoa' },
          { id: 'E', text: 'Phương thức thuyết minh khoa học thuần túy không cảm xúc' }
        ],
        correctPairs: {
          '1': 'A',
          '2': 'C',
          '3': 'D',
          '4': 'B'
        },
        explanation: 'Nhân hóa (A), Phép đối sóng đôi (C), Ẩn dụ ý niệm (D), Từ gợi cảm (B).',
        appliedTheory: '📖 Lý thuyết vận dụng: Phân biệt rõ các thao tác tu từ ngữ nghĩa và tu từ cấu trúc cú pháp.',
        praiseMessage: '🌟 Rất xuất sắc! Kiến thức Tiếng Việt của bạn rất vững vàng.'
      },

      // ==========================================
      // DẠNG 3: CÂU TRẮC NGHIỆM 04 LỰA CHỌN (MCQS DẠNG NHÓM) (Mỗi câu trả lời đúng được 6.0 điểm)
      // ==========================================
      {
        id: 'q_mcq_1',
        questionNumber: 5,
        type: 'MCQ_GROUP',
        groupContext: 'Dựa trên mạch cảm xúc và tư tưởng toàn bài "Lời của cây và đất":',
        stem: 'Từ ngữ nào thể hiện rõ nhất thái độ và cách cống hiến của cây và đất đối với cuộc đời?',
        points: 6.0,
        options: [
          { id: 'A', text: 'Ồn ào, phô trương' },
          { id: 'B', text: 'Lặng lẽ, không màng đền đáp' },
          { id: 'C', text: 'Tranh giành, toan tính' },
          { id: 'D', text: 'Do dự, e ngại' }
        ],
        correctOption: 'B',
        explanation: 'Hai câu thơ: "Lặng lẽ dâng đời vị ngọt của mùa hoa / Biết cho đi mà không màng đền đáp" khẳng định lối sống cống hiến âm thầm, vị tha.',
        appliedTheory: '📖 Lý thuyết vận dụng: Phân tích từ ngữ then chốt thể hiện phẩm chất và thái độ sống của chủ thể.',
        praiseMessage: '🎉 Chính xác! Lối sống cống hiến thầm lặng là vẻ đẹp xuyên suốt bài thơ.'
      },
      {
        id: 'q_mcq_2',
        questionNumber: 6,
        type: 'MCQ_GROUP',
        groupContext: 'Dựa trên mạch cảm xúc và tư tưởng toàn bài "Lời của cây và đất":',
        stem: 'Mối liên hệ giữa việc "lắng nghe cỏ cây" và "Đất nước này sẽ mãi mãi bình yên" mang ý nghĩa triết lý gì?',
        points: 6.0,
        options: [
          { id: 'A', text: 'Khuyên con người chỉ nên sống ẩn dật, xa rời xã hội loài người' },
          { id: 'B', text: 'Khẳng định khi con người biết thấu cảm, yêu thương và sẻ chia vô tư như thiên nhiên thì xã hội sẽ hòa bình, nhân ái' },
          { id: 'C', text: 'Nhấn mạnh tầm quan trọng của việc khai thác tối đa tài nguyên đất đai' },
          { id: 'D', text: 'Cho rằng cây cỏ có sức mạnh phép thuật cứu rỗi loài người' }
        ],
        correctOption: 'B',
        explanation: 'Hình tượng thiên nhiên là bài học nhân sinh sâu sắc: khi mỗi cá nhân biết thấu cảm và cống hiến vì cộng đồng, đất nước sẽ thái bình, thịnh vượng.',
        appliedTheory: '📖 Lý thuyết vận dụng: Khái quát ý nghĩa biểu tượng từ tự nhiên sang quy luật xã hội và đạo đức con người.',
        praiseMessage: '🌟 Tuyệt vời! Bạn có tư duy khái quát triết lý nhân sinh vô cùng sâu sắc.'
      }
    ],

    // ==========================================
    // DẠNG 4: VIẾT LUẬN MÔN NGỮ VĂN (30 Điểm / 150 Điểm Chuẩn V-SAT)
    // ==========================================
    essayPrompt: {
      id: 'essay_vsat_01',
      questionNumber: 7,
      prompt: 'Từ nội dung đoạn trích ở phần Đọc hiểu, anh/chị hãy viết một bài văn/đoạn văn nghị luận (khoảng 200 - 300 chữ) trình bày suy nghĩ về ý nghĩa của lối sống cống hiến thầm lặng và lòng thấu cảm của thế hệ trẻ trong xã hội hiện đại.',
      maxScore: 30.0,
      minWords: 180,
      maxWords: 350,
      sampleGuide: '1. Mở bài/Mở đoạn: Nêu vấn đề về lối sống cống hiến thầm lặng và lòng thấu cảm (5.0đ);\n2. Thân bài/Thân đoạn: Giải thích thế nào là cống hiến thầm lặng, phân tích dẫn chứng thực tế, bàn luận phản biện về lối sống thực dụng (12.5đ);\n3. Kết bài/Kết đoạn: Rút ra bài học hành động thiết thực cho bản thân (5.0đ);\n4. Chính tả, ngữ pháp, phong cách diễn đạt sáng tạo (7.5đ).',
      rubric: [
        {
          id: 'c1',
          criteriaName: 'Đảm bảo cấu trúc bài/đoạn văn nghị luận',
          maxScore: 5.0,
          description: 'Bố cục rõ ràng, mở đoạn/thân đoạn/kết đoạn mạch lạc, chuyển ý mượt mà.'
        },
        {
          id: 'c2',
          criteriaName: 'Xác định đúng vấn đề nghị luận trọng tâm',
          maxScore: 5.0,
          description: 'Bám sát chủ đề về lối sống cống hiến thầm lặng và lòng thấu cảm của người trẻ.'
        },
        {
          id: 'c3',
          criteriaName: 'Triển khai hệ thống luận điểm, lí lẽ & dẫn chứng',
          maxScore: 12.5,
          description: 'Lí lẽ sâu sắc, dẫn chứng người thật việc thật sinh động, có chiều sâu phản biện.'
        },
        {
          id: 'c4',
          criteriaName: 'Chính tả, dùng từ, ngữ pháp & Diễn đạt sáng tạo',
          maxScore: 7.5,
          description: 'Không mắc lỗi chính tả, câu văn giàu hình ảnh, giọng văn truyền cảm hứng.'
        }
      ]
    },

    passcodes: [
      {
        id: 'pc_01',
        code: 'VSAT-2026-CODE-8912',
        createdAt: '2026-08-15 08:30',
        isUsed: false,
        note: 'Mật khẩu ca thi 1'
      },
      {
        id: 'pc_02',
        code: 'VSAT-2026-CODE-4401',
        createdAt: '2026-08-15 08:30',
        isUsed: false,
        note: 'Mật khẩu ca thi 2'
      }
    ]
  },
  {
    id: 'exam_vsat_van_02',
    code: 'VSAT-VAN-2026-02',
    title: 'Đề Khảo Sát V-SAT: Bản Lĩnh Vượt Qua Nghịch Cảnh & Trí Tuệ Người Xưa',
    subject: 'Ngữ văn',
    description: 'Đề thi trắc nghiệm đa dạng thức 150 điểm: Đo lường khả năng thẩm định văn bản nghị luận cổ điển và thực hành tư duy phản biện.',
    durationMinutes: 60,
    totalPoints: 150.0,
    mcqPoints: 120.0,
    essayPoints: 30.0,
    createdBy: 'ThS. Lê Hoàng Nam',
    teacherCode: 'GV-VAN-108',
    createdAt: '2026-08-16 09:00',
    updatedAt: '2026-08-18 14:30',
    status: 'PUBLISHED',

    readingPassage: {
      title: 'Trích đoạn: "Bàn về lòng tự trọng và tinh thần tự lập"',
      author: 'Nguyễn Trãi',
      source: 'Ức Trai Di Tập Khảo Luận',
      genre: 'Nghị luận xã hội',
      content: `Kẻ trượng phu ở đời lấy sự tự lập làm gốc, lấy lòng tự trọng làm rường cột. Nước có thể cạn, đá có thể mòn, nhưng chí khí kiên định của người quân tử thì chẳng bao giờ dời đổi trước bão giông. 

Kẻ dựa dẫm vào người khác thì như cây tầm gửi, gió bão ắt gãy lìa. Người tự đứng vững trên đôi chân của chính mình, dẫu gặp bước thăng trầm cũng tìm ra lối thoát. Trí tuệ mở ra từ gian khó, phẩm hạnh tôi luyện từ thử thách.`
    },

    questions: [
      {
        id: 'q_tf_21',
        questionNumber: 1,
        type: 'TRUE_FALSE',
        stem: 'Dựa vào đoạn trích văn bản nghị luận trên, hãy xác định tính Đúng hoặc Sai của các nhận định sau:',
        points: 6.0,
        trueFalseItems: [
          {
            id: 'a',
            statement: 'Văn bản thuộc phong cách ngôn ngữ chính luận với lập luận chặt chẽ và từ ngữ chuẩn mực.',
            correctValue: true,
            explanation: 'Văn bản bàn về tư tưởng đạo đức, nhân cách con người với tính thuyết phục cao.',
            appliedTheory: '📖 Lý thuyết vận dụng: Phong cách ngôn ngữ chính luận dùng lí lẽ sắc bén bàn về vấn đề xã hội, nhân sinh.',
            praiseMessage: '🎉 Chính xác! Bạn nhận diện phong cách chính luận rất chuẩn.'
          },
          {
            id: 'b',
            statement: 'Hình ảnh "cây tầm gửi" được dùng để ca ngợi lối sống hòa nhập, nương tựa người khác.',
            correctValue: false,
            explanation: '"Cây tầm gửi" mang hàm ý phê phán lối sống ỷ lại, thiếu độc lập tự chủ.',
            appliedTheory: '📖 Lý thuyết vận dụng: Đọc kỹ sắc thái biểu cảm của các hình ảnh so sánh ngầm.',
            praiseMessage: '✨ Rất chuẩn! Cây tầm gửi biểu trưng cho sự thụ động, ỷ lại.'
          },
          {
            id: 'c',
            statement: 'Câu "Kẻ trượng phu ở đời lấy sự tự lập làm gốc" là luận điểm chủ đạo mở đầu văn bản.',
            correctValue: true,
            explanation: 'Đây là câu chủ đề nêu bật luận đề trung tâm của toàn đoạn trích.',
            appliedTheory: '📖 Lý thuyết vận dụng: Luận điểm chính thường đặt ở đầu câu hoặc vị trí then chốt.',
            praiseMessage: '🌟 Rất tốt! Bạn xác định luận điểm then chốt cực kỳ chính xác.'
          },
          {
            id: 'd',
            statement: 'Tác giả phủ nhận hoàn toàn vai trò của việc học hỏi tri thức từ người đi trước.',
            correctValue: false,
            explanation: 'Tác giả chỉ phê phán thói dựa dẫm, chứ không hề bài trừ việc học hỏi tri thức.',
            appliedTheory: '📖 Lý thuyết vận dụng: Tránh suy diễn cực đoan vượt quá phạm vi văn bản.',
            praiseMessage: '👏 Chính xác! Không suy diễn ngoài văn bản.'
          }
        ],
        explanation: 'Đoạn trích nghị luận nêu cao lòng tự lập, tự trọng và ý chí kiên định trước thử thách.',
        appliedTheory: '📖 Lý thuyết vận dụng: Phân tích kết cấu luận điểm - luận cứ trong văn bản chính luận.',
        praiseMessage: '🏆 Xuất sắc! Bạn làm đúng trọn vẹn câu Đúng/Sai.'
      },
      {
        id: 'q_match_21',
        questionNumber: 2,
        type: 'MATCHING',
        stem: 'Hãy ghép mỗi cặp vế câu sóng đôi ở Cột I với bài học tư tưởng tương ứng ở Cột II:',
        points: 6.0,
        leftColumn: [
          { id: '1', text: 'Lấy sự tự lập làm gốc' },
          { id: '2', text: 'Lấy lòng tự trọng làm rường cột' },
          { id: '3', text: 'Trí tuệ mở ra từ gian khó' },
          { id: '4', text: 'Phẩm hạnh tôi luyện từ thử thách' }
        ],
        rightColumn: [
          { id: 'A', text: 'Khả năng chủ động kiến tạo cuộc sống, không ỷ lại' },
          { id: 'B', text: 'Giữ gìn nhân phẩm, khí tiết thanh sạch trong mọi hoàn cảnh' },
          { id: 'C', text: 'Nghịch cảnh là môi trường tôi rèn trí tuệ và sự sáng suốt' },
          { id: 'D', text: 'Thử thách giúp hoàn thiện đạo đức và sự kiên cường' },
          { id: 'E', text: 'Tránh xa mọi khó khăn để bảo vệ sự an toàn cá nhân' }
        ],
        correctPairs: {
          '1': 'A',
          '2': 'B',
          '3': 'C',
          '4': 'D'
        },
        explanation: 'Tự lập (A), Tự trọng (B), Gian khó mở trí tuệ (C), Thử thách luyện phẩm hạnh (D).',
        appliedTheory: '📖 Lý thuyết vận dụng: Phép ghép hợp dựa trên tương quan ngữ nghĩa trực tiếp.',
        praiseMessage: '🎉 Rất xuất sắc! Bạn ghép nối các luận điểm rất thông minh.'
      },
      {
        id: 'q_mcq_21',
        questionNumber: 3,
        type: 'MCQ_GROUP',
        stem: 'Theo tác giả, điều gì giúp người có bản lĩnh "dẫu gặp bước thăng trầm cũng tìm ra lối thoát"?',
        points: 6.0,
        options: [
          { id: 'A', text: 'Sự trợ giúp vật chất từ bạn bè giàu có' },
          { id: 'B', text: 'Việc tự đứng vững trên đôi chân của chính mình và ý chí kiên định' },
          { id: 'C', text: 'Sự may mắn và thời vận ngẫu nhiên' },
          { id: 'D', text: 'Việc tránh né mọi tranh đấu trong xã hội' }
        ],
        correctOption: 'B',
        explanation: '"Người tự đứng vững trên đôi chân của chính mình, dẫu gặp bước thăng trầm cũng tìm ra lối thoát."',
        appliedTheory: '📖 Lý thuyết vận dụng: Tìm câu trả lời trực tiếp từ thông tin ngữ liệu đọc hiểu.',
        praiseMessage: '🌟 Chuẩn xác 100%!'
      }
    ],

    essayPrompt: {
      id: 'essay_vsat_02',
      questionNumber: 4,
      prompt: 'Từ ý kiến "Trí tuệ mở ra từ gian khó, phẩm hạnh tôi luyện từ thử thách" trong đoạn trích, anh/chị hãy viết một bài văn nghị luận (khoảng 250 - 300 chữ) bàn về giá trị của những nghịch cảnh đối với sự trưởng thành của con người.',
      maxScore: 30.0,
      minWords: 200,
      maxWords: 400,
      sampleGuide: 'Mở bài giới thiệu nhận định (5đ); Thân bài giải thích nghịch cảnh, chứng minh bằng tấm gương kiên trì vượt khó, phê phán tư tưởng nản chí (12.5đ); Rút ra bài học hành động (5đ); Sáng tạo, chính tả (7.5đ).',
      rubric: [
        { id: 'c1', criteriaName: 'Cấu trúc bài văn nghị luận', maxScore: 5.0, description: 'Bố cục hoàn chỉnh, mạch lạc.' },
        { id: 'c2', criteriaName: 'Xác định đúng vấn đề nghị luận', maxScore: 5.0, description: 'Bàn về vai trò của nghịch cảnh đối với sự trưởng thành.' },
        { id: 'c3', criteriaName: 'Luận điểm & Dẫn chứng thuyết phục', maxScore: 12.5, description: 'Dẫn chứng thực tế sâu sắc, lập luận chặt chẽ.' },
        { id: 'c4', criteriaName: 'Chính tả & Phong cách sáng tạo', maxScore: 7.5, description: 'Hành văn lưu loát, giàu cảm xúc.' }
      ]
    },

    passcodes: [
      {
        id: 'pc_21',
        code: 'VSAT-2026-CODE-9921',
        createdAt: '2026-08-16 09:00',
        isUsed: false,
        note: 'Mật khẩu ca sáng'
      }
    ]
  }
];

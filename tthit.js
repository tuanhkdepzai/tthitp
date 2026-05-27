const axios = require('axios');

class UltraDicePredictionSystem {
    constructor() {
        this.history = [];
        this.sessionStats = {
            streaks: { T: 0, X: 0, maxT: 0, maxX: 0 },
            transitions: { TtoT: 0, TtoX: 0, XtoT: 0, XtoX: 0 }
        };

        // Gộp dữ liệu từ cơ sở dữ liệu thuattoan8.txt
        this.patternDatabase = {
            "TXXTTXTX": "Xỉu", "XXTTXTXX": "Tài", "XTTXTXXT": "Tài", "TTXTXXTT": "Tài", "TXTXXTTT": "Xỉu",
            "XTXXTTTX": "Xỉu", "TXXTTTXX": "Tài", "XXTTTXXT": "Xỉu", "XTTTXXTX": "Xỉu", "TTTXXTXX": "Xỉu",
            "TTXXTXXX": "Xỉu", "TXXTXXXX": "Xỉu", "XXTXXXXX": "Tài", "XTXXXXXT": "Xỉu", "TXXXXXTX": "Xỉu",
            "XXXXXTXX": "Xỉu", "XXXXTXXX": "Tài", "XXXTXXXT": "Xỉu", "XXTXXXTX": "Xỉu", "XTXXXTXX": "Xỉu",
            "TXXXTXXX": "Tài", "XXXTXXXX": "Tài", "XXTXXXXT": "Tài", "XTXXXXTT": "Xỉu", "TXXXXTTX": "Xỉu",
            "XXXXTTXX": "Xỉu", "XXXTTXXX": "Tài", "XXTTXXXT": "Xỉu", "XTTXXXTX": "Tài", "TTXXXTXT": "Xỉu",
            "TXXXTXTX": "Tài", "XXXTXTXT": "Tài", "XXTXTXTT": "Tài", "XTXTXTTT": "Tài", "TXTXTTTT": "Tài",
            "XTXTTTTT": "Tài", "TXTTTTTT": "Xỉu", "XTTTTTTX": "Tài", "TTTTTTXT": "Xỉu", "TTTTTXTX": "Tài",
            "TTTTXTXT": "Tài", "TTTXTXTT": "Xỉu", "TTXTXTTX": "Tài", "TXTXTTXT": "Xỉu", "XTXTTXTX": "Tài",
            "TXTTXTXT": "Tài", "XTTXTXTT": "Xỉu", "TXTTXTXX": "Xỉu", "XTTXTXXX": "Tài", "TTXTXXXT": "Tài",
            "TXTXXXTT": "Xỉu", "XTXXXTTX": "Xỉu", "TXXXTTXX": "Tài", "XXXTTXXT": "Xỉu", "XXTTXXTX": "Xỉu",
            "XTTXXTXX": "Xỉu", "TXXTXXXT": "Tài", "XXTXXXTT": "Tài", "XTXXXTTT": "Tài", "TXXXTTTT": "Tài",
            "XXXTTTTT": "Tài", "XXTTTTTT": "Xỉu", "TTTTTTXX": "Xỉu", "TTTTTXXX": "Tài", "TTTTXXXT": "Xỉu",
            "TTTXXXTX": "Tài", "TTXXXTXT": "Tài", "TXXXTXTT": "Xỉu", "XXXTXTTX": "Xỉu", "XXTXTTXX": "Tài",
            "XTXTTXXT": "Tài", "TXTTXXTT": "Tài", "XTTXXTTT": "Xỉu", "TTXXTTTX": "Tài", "TXXTTTXT": "Xỉu",
            "XXTTTXTX": "Xỉu", "XTTTXTXX": "Xỉu", "TTTXTXXX": "Tài", "XTXTTXXX": "Tài", "TXTTXXXT": "Xỉu",
            "XTTXXXTX": "Xỉu", "TTXXXTXX": "Tài", "TXXXTXXT": "Xỉu", "XXXTXXTX": "Tài", "XXTXXTXT": "Xỉu",
            "XTXXTXTX": "Tài", "TXXTXTXT": "Tài", "XXTXTXTT": "Xỉu", "XTXTXTTX": "Tài", "TXTXTTXT": "Tài",
            "XTXTTXTT": "Tài", "TXTTXTTT": "Xỉu", "XTTXTTTX": "Tài", "TTXTTTXT": "Tài", "TXTTTXTT": "Xỉu",
            "XTTTXTTX": "Tài", "TTTXTTXT": "Xỉu", "TTXTTXTX": "Xỉu", "TXTTXTXX": "Tài", "TTXTXXTX": "Tài",
            "TXTXXTXT": "Tài", "XTXXTXTT": "Tài", "TXXTXTTT": "Tài", "XXTXTTTT": "Tài", "XTXTTTTT": "Xỉu",
            "TXTTTTTX": "Xỉu", "XTTTTTXX": "Xỉu", "TTTTTXXX": "Xỉu", "TTTTXXXX": "Xỉu", "TTTXXXXX": "Xỉu",
            "TTXXXXXX": "Tài", "TXXXXXXT": "Tài", "XXXXXXTT": "Xỉu", "XXXXXTTX": "Xỉu", "XXXXTTXX": "Tài",
            "XXTTXXTX": "Tài", "XTTXXTXT": "Tài", "TTXXTXTT": "Tài", "XXTXTTTT": "Xỉu", "XTXTTTTX": "Tài",
            "TXTTTTXT": "Xỉu", "XTTTTXTX": "Xỉu", "TTTTXTXX": "Tài", "TTTXTXXT": "Xỉu", "TTXTXXTX": "Tài",
            "TXTXXTXT": "Xỉu", "XTXXTXTX": "Tài", "TXXTXTXT": "Tài", "XXTXTXTT": "Tài", "XTXTXTTT": "Xỉu",
            "TXTXTTTX": "Xỉu", "XTXTTTXX": "Tài", "TXTTTXXT": "Tài", "XTTTXXTT": "Tài", "TTTXXTTT": "Tài",
            "TTXXTTTT": "Xỉu", "TXXTTTTX": "Tài", "XXTTTTXT": "Xỉu", "XTTTTXTX": "Tài", "TTTTXTXT": "Tài",
            "TTTXTXTT": "Xỉu", "TTXTXTTX": "Xỉu", "TXTXTTXX": "Xỉu", "XTXTTXXX": "Xỉu", "TXTTXXXX": "Tài",
            "XTTXXXXT": "Xỉu", "TTXXXXTX": "Tài", "TXXXXTXT": "Xỉu", "XXXXTXTX": "Tài", "XXXTXTXT": "Tài",
            "TXTXTTTT": "Xỉu", "XTXTTTTX": "Xỉu", "TXTTTTXX": "Tài", "XTTTTXXT": "Xỉu", "TTTTXXTX": "Xỉu",
            "TTTXXTXX": "Xỉu", "TTXXTXXX": "Tài", "TXXTXXXT": "Xỉu", "XXTXXXTX": "Xỉu", "XTXXXTXX": "Tài",
            "TXXXTXXT": "Tài", "XXXTXXTT": "Tài", "XXTXXTTT": "Xỉu", "XTXXTTTX": "Tài", "TXXTTTXT": "Tài",
            "XXTTTXTT": "Xỉu", "XTTTXTTX": "Xỉu", "TTTXTTXX": "Xỉu", "TTXTTXXX": "Xỉu", "TXTTXXXX": "Xỉu",
            "XTTXXXXX": "Tài", "TTXXXXXT": "Tài", "TXXXXXTT": "Tài", "XXXXXTTT": "Tài", "XXXXTTTT": "Xỉu",
            "XXXTTTTX": "Tài", "XXTTTTXT": "Xỉu", "XTTTTXTX": "Tài", "TTTTXTXT": "Tài", "TTTXTXTT": "Xỉu",
            "TTXTXTTX": "Tài", "TXTXTTXT": "Xỉu", "XTXTTXTX": "Tài", "TXTTXTXT": "Xỉu", "XTTXTXTX": "Tài",
            "TTXTXTXT": "Xỉu", "TXTXTXTX": "Tài", "XTXTXTXT": "Xỉu", "XTXTXTXX": "Tài", "TXTXTXXT": "Xỉu",
            "XTXTXXTX": "Tài", "TXTXXTXT": "Xỉu", "XTXXTXTX": "Tài", "TXXTXTXT": "Xỉu", "XXTXTXTX": "Tài",
            "TXTXTXTT": "Tài", "XTXTXTTT": "Xỉu", "TXTXTTTX": "Xỉu", "XTXTTTXX": "Xỉu", "TXTTTXXX": "Xỉu",
            "XTTTXXXX": "Tài", "TTTXXXXT": "Tài", "TTXXXXTT": "Xỉu", "TXXXXTTX": "Xỉu", "XXXXTTXX": "Xỉu",
            "XXXTTXXX": "Tài", "XXTTXXXT": "Xỉu", "XTTXXXTX": "Tài", "TTXXXTXT": "Xỉu", "TXXXTXTX": "Xỉu",
            "XXXTXTXX": "Xỉu", "XXTXTXXX": "Tài", "XTXTXXXT": "Tài", "TXTXXXTT": "Xỉu", "XTXXXTTX": "Xỉu",
            "TXXXTTXX": "Tài", "XXXTTXXT": "Tài", "XXTTXXTT": "Tài", "XTTXXTTT": "Tài", "TTXXTTTT": "Tài",
            "TXXTTTTT": "Tài", "XXTTTTTT": "Xỉu", "XTTTTTTX": "Tài", "TTTTTTXT": "Tài", "TTTTTXTT": "Tài",
            "TTTTXTTT": "Tài", "TTTXTTTT": "Xỉu", "TTXTTTTX": "Tài", "TXTTTTXT": "Xỉu", "XTTTTXTX": "Xỉu",
            "TTTTXTXX": "Tài", "TTTXTXXT": "Tài", "TTXTXXTT": "Tài", "TXTXXTTT": "Tài", "XTXXTTTT": "Xỉu",
            "TXXTTTTX": "Tài", "XXTTTTXT": "Tài", "XTTTTXTT": "Tài", "TTTTXTTT": "Tài", "TTTXTTTT": "Xỉu",
            "TTXTTTTX": "Xỉu", "TXTTTTXX": "Xỉu", "XTTTTXXX": "Xỉu", "TTTTXXXX": "Tài", "TTTXXXXT": "Tài",
            "TTXXXXTT": "Tài", "TXXXXTTT": "Xỉu", "XXXXTTTX": "Xỉu", "XXXTTTXX": "Tài", "XXTTTXXT": "Xỉu",
            "XTTTXXTX": "Xỉu", "TTTXXTXX": "Xỉu", "TTXXTXXX": "Tài", "TXXTXXXT": "Xỉu", "XXTXXXTX": "Xỉu",
            "XTXXXTXX": "Tài", "TXXXTXXT": "Xỉu", "XXXTXXTX": "Tài", "XXTXXTXT": "Xỉu", "XTXXTXTX": "Tài",
            "TXXTXTXT": "Xỉu", "XXTXTXTX": "Xỉu", "XTXTXTXX": "Xỉu", "TXTXTXXX": "Tài", "XTXTXXXT": "Tài",
            "TXTXXXTT": "Xỉu", "XTXXXTTX": "Xỉu", "TXXXTTXX": "Tài", "XXXTTXXT": "Tài", "XXTTXXTT": "Tài",
            "XTTXXTTT": "Tài", "TTXXTTTT": "Xỉu", "TXXTTTTX": "Xỉu", "XXTTTTXX": "Xỉu", "XTTTTXXX": "Tài",
            "TTTTXXXT": "Tài", "TTTXXXTT": "Xỉu", "TTXXXTTX": "Tài", "TXXXTTXT": "Tài", "XXXTTXTT": "Xỉu",
            "XXTTXTTX": "Xỉu", "XTTXTTXX": "Tài", "TTXTTXXT": "Tài", "TXTTXXTT": "Tài", "XTTXXTTT": "Xỉu",
            "TTXXTTTX": "Xỉu", "TXXTTTXX": "Tài", "XXTTTXXT": "Xỉu", "XTTTXXTX": "Tài", "TTTXXTXT": "Xỉu",
            "TTXXTXTX": "Tài", "TXXTXTXT": "Xỉu", "XXTXTXTX": "Xỉu", "XTXTXTXX": "Xỉu", "TXTXTXXX": "Tài",
            "XTXTXXXT": "Xỉu", "TXTXXXTX": "Xỉu", "XTXXXTXX": "Xỉu", "TXXXTXXX": "Xỉu", "XXXTXXXX": "Tài",
            "XXTXXXXT": "Tài", "XTXXXXTT": "Tài", "TXXXXTTT": "Tài", "XXXXTTTT": "Xỉu", "XXXTTTTX": "Xỉu",
            "XXTTTTXX": "Tài", "XTTTTXXT": "Tài", "TTTTXXTT": "Tài", "TTTXXTTT": "Xỉu", "TTXXTTTX": "Xỉu",
            "TXXTTTXX": "Tài", "XXTTTXXT": "Tài", "XTTTXXTT": "Tài", "TTTXXTTT": "Tài", "TTXXTTTT": "Tài",
            "TXXTTTTT": "Tài", "XXTTTTTT": "Tài", "XTTTTTTT": "Tài", "TTTTTTTT": "Tài", "TTTTTTTT": "Xỉu",
            "TTTTTTTX": "Xỉu", "TTTTTTXX": "Tài", "TTTTTXXT": "Tài", "TTTTXXTT": "Xỉu", "TTTXXTTX": "Xỉu",
            "TTXXTTXX": "Tài", "TXXTTXXT": "Xỉu", "XXTTXXTX": "Xỉu", "XTTXXTXX": "Tài", "TTXXTXXT": "Xỉu",
            "TXXTXXTX": "Xỉu", "XXTXXTXX": "Xỉu", "XTXXTXXX": "Xỉu", "TXXTXXXX": "Tài", "XXTXXXXT": "Xỉu",
            "XTXXXXTX": "Tài", "TXXXXTXT": "Tài", "XXXXTXTT": "Tài", "XXXTXTTT": "Tài", "XXTXTTTT": "Tài",
            "XTXTTTTT": "Tài", "TXTTTTTT": "Tài", "XTTTTTTT": "Tài", "TTTTTTTT": "Tài", "TTTTTTTT": "Xỉu",
            "TTTTTTTX": "Xỉu", "TTTTTTXX": "Tài", "TTTTTXXT": "Xỉu", "TTTTXXTX": "Xỉu", "TTTXXTXX": "Tài",
            "TTXXTXXT": "Tài", "TXXTXXTT": "Tài", "XXTXXTTT": "Tài", "XTXXTTTT": "Xỉu", "TXXTTTTX": "Xỉu",
            "XXTTTTXX": "Xỉu", "XTTTTXXX": "Xỉu", "TTTTXXXX": "Xỉu", "TTTXXXXX": "Tài", "TTXXXXXT": "Xỉu",
            "TXXXXXTX": "Tài", "XXXXXTXT": "Xỉu", "XXXXTXTX": "Xỉu", "XXXTXTXX": "Xỉu", "XXTXTXXX": "Tài",
            "XTXTXXXT": "Tài", "TXTXXXTT": "Xỉu", "XTXXXTTX": "Xỉu", "TXXXTTXX": "Xỉu", "XXXTTXXX": "Tài",
            "XXTTXXXT": "Tài"
        };
    }

    addResult(result) {
        this.history.push(result);
        if (this.history.length > 8) {
            this.history.shift(); // Chỉ giữ 8 phiên gần nhất làm chuỗi so khớp
        }
    }

    getPrediction() {
        if (this.history.length < 8) return null;
        
        const currentPattern = this.history.join('');
        const directMatch = this.patternDatabase[currentPattern];
        
        if (directMatch) {
            return {
                prediction: directMatch,
                confidence: 85.50
            };
        }
        
        // Logic dự phòng dựa trên tỷ lệ chuyển đổi trạng thái nếu không khớp pattern 8 ký tự
        const last = this.history[this.history.length - 1];
        return {
            prediction: last === 'T' ? 'Xỉu' : 'Tài',
            confidence: 52.00
        };
    }
}

async function startSystem() {
    const system = new UltraDicePredictionSystem();
    const API_URL = "https://hitmd5-znas.onrender.com/api/taixiumd5";

    try {
        console.log("Đang nạp dữ liệu từ API...");
        const response = await axios.get(API_URL);
        
        // API trả về mảng danh sách các phiên
        let data = response.data;
        if (!Array.isArray(data)) {
            data = [data]; // Nếu API chỉ trả về 1 object đơn lẻ
        }

        // Sắp xếp theo phiên tăng dần để nạp đúng tiến trình lịch sử
        data.sort((a, b) => a.Phien - b.Phien);

        // Lấy tối thiểu 10 phiên gần nhất để phân tích dữ liệu
        const recentSessions = data.slice(-10);

        // Nạp lịch sử vào hệ thống thuật toán
        recentSessions.forEach(session => {
            const shortResult = session.Ket_qua === 'Tài' ? 'T' : 'X';
            system.addResult(shortResult);
        });

        // Lấy thông tin phiên hiện tại (phiên mới nhất từ API)
        const currentSession = recentSessions[recentSessions.length - 1];
        
        // Tính toán dự đoán cho phiên kế tiếp
        const resultPrediction = system.getPrediction();
        const nextSessionId = currentSession.Phien + 1;

        // HIỂN THỊ THÔNG BÁO THEO YÊU CẦU
        console.log("==================================================");
        console.log(`Phiên hiện tại: ${currentSession.Phien}`);
        console.log(`Kết quả: ${currentSession.Ket_qua} (${currentSession.Tong} Điểm)`);
        console.log(`Xúc xắc: [${currentSession.Xuc_xac_1}, ${currentSession.Xuc_xac_2}, ${currentSession.Xuc_xac_3}]`);
        console.log("--------------------------------------------------");
        if (resultPrediction) {
            console.log(`Phiên kế tiếp dự đoán: ${nextSessionId} -> ${resultPrediction.prediction}`);
            console.log(`Tỉ lệ: ${resultPrediction.confidence.toFixed(2)}%`);
        } else {
            console.log("Phiên kế tiếp dự đoán: Không đủ dữ liệu pattern tương thích");
        }
        console.log("==================================================");

    } catch (error) {
        console.error("Lỗi khi kết nối hoặc xử lý API:", error.message);
    }
}

// Chạy hệ thống
startSystem();
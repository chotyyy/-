function calculate() {
    const p = Number(document.getElementById('principal').value);
    const r = Number(document.getElementById('rate').value);
    const t = Number(document.getElementById('time').value);
    const type = document.getElementById('interest-type').value; 
    const resultDiv = document.getElementById('result');

    if (p > 0 && r > 0 && t > 0) {
        let interest = 0;
        let total = 0;

        // --- เพิ่มเงื่อนไขการคำนวณ (Logic ใหม่) ---
        if (type === "simple") {
            interest = p * (r / 100) * t; // สูตรคงที่: I = P * r * t
            total = p + interest;
        } else {
            // สูตรทบต้นรายปี: A = P(1 + r/100)^t
            total = p * Math.pow((1 + (r / 100)), t);
            interest = total - p;
        }

        const monthly = total / (t * 12); // คำนวณยอดจ่ายต่อเดือน
        

        // ส่วนของระบบแนะนำ (Financial Advice)
        let advice = "";
        let color = "";
        if (r <= 5) { advice = "ดอกเบี้ยต่ำมาก เหมาะกับการออม"; color = "#28a745"; }
        else if (r <= 15) { advice = "ดอกเบี้ยระดับมาตรฐาน"; color = "#ffc107"; }
        else { advice = "ดอกเบี้ยค่อนข้างสูง โปรดระวังเป็นเหมือนโจ"; color = "#dc3545"; }

        // สร้างเนื้อหาที่จะแสดง (รวมตาราง)
        resultDiv.innerHTML = `
            <div style="margin-top:20px; border-top: 2px solid #eee; padding-top: 20px;">
                <h4 style="color:${color}">${advice}</h4>
                
                <table style="width:100%; border-collapse: collapse; margin: 15px 0; font-size: 14px;">
                    <tr style="background-color: #f8f9fa;">
                        <th style="border: 1px solid #ddd; padding: 8px;">รายการ</th>
                        <th style="border: 1px solid #ddd; padding: 8px;">จำนวนเงิน (บาท)</th>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #ddd; padding: 8px; text-align: left;">เงินต้น</td>
                        <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">${p.toLocaleString()}</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #ddd; padding: 8px; text-align: left;">ดอกเบี้ยทั้งหมด</td>
                        <td style="border: 1px solid #ddd; padding: 8px; text-align: right; color: #2fb62d;">+ ${interest.toLocaleString()}</td>
                    </tr>
                    <tr style="font-weight: bold; background-color: #fdfdfe;">
                        <td style="border: 1px solid #ddd; padding: 8px; text-align: left;">รวมสุทธิ</td>
                        <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">${total.toLocaleString()}</td>
                    </tr>
                    <tr style="color: #666;">
                        <td style="border: 1px solid #ddd; padding: 8px; text-align: left;">เฉลี่ยจ่ายรายเดือน</td>
                        <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">${monthly.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                    </tr>
                </table>
                
                <button onclick="window.print()" style="background:#6c757d; font-size: 12px; width: auto; padding: 5px 15px;">🖨️ พิมพ์รายงาน</button>
            </div>
        `;
    } else {
        resultDiv.innerHTML = "<p style='color:red;'>กรุณากรอกข้อมูลให้ครบและถูกต้อง</p>";
    }
}
let currentAnswer = 0;
let score = 0;
let level = 1; // [เพิ่มบรรทัดนี้] เริ่มต้นที่เลเวล 1

function startGame() {
    let p, r, t;
    const feedback = document.getElementById('game-feedback');
    
    // สุ่มประเภทดอกเบี้ย (0 = คงที่, 1 = ทบต้น)
    const isCompound = Math.random() > 0.5;
    const typeText = isCompound ? "ทบต้นรายปี" : "คงที่";

    if (level === 1) {
        p = (Math.floor(Math.random() * 9) + 1) * 1000;
        r = Math.floor(Math.random() * 5) + 1;
        t = 1; // ปีแรกดอกเบี้ยคงที่กับทบต้นจะได้เท่ากัน ให้เด็กฝึกก่อน
    } else if (level === 2) {
        p = (Math.floor(Math.random() * 10) + 1) * 1000;
        r = Math.floor(Math.random() * 10) + 1;
        t = 2; // เริ่ม 2 ปีเพื่อให้ทบต้นต่างกับคงที่
    } else {
        p = (Math.floor(Math.random() * 20) + 1) * 1000;
        r = (Math.random() * 10 + 1).toFixed(1);
        t = Math.floor(Math.random() * 3) + 2;
    }

    // คำนวณคำตอบตามประเภทที่สุ่มได้
    if (isCompound) {
        // สูตรทบต้น: หาดอกเบี้ย = [P * (1 + r/100)^t] - P
        const totalAmount = p * Math.pow((1 + (r / 100)), t);
        currentAnswer = Math.round(totalAmount - p); 
    } else {
        // สูตรคงที่: I = P * r * t
        currentAnswer = Math.round(p * (r / 100) * t);
    }
        
    document.getElementById('game-question').innerHTML = 
        `<span style="color: #ec4d03;">LV. ${level} | แบบ${typeText}</span><br>
        เงินต้น <b>${p.toLocaleString()}</b> บาท | ดอกเบี้ย <b>${r}%</b> | <b>${t}</b> ปี<br>
        <small>(ปัดเศษเป็นจำนวนเต็ม)</small>`;
    
    feedback.innerHTML = "";
    document.getElementById('user-guess').value = "";
}

function checkGuess() {
    const userGuess = Number(document.getElementById('user-guess').value);
    const feedback = document.getElementById('game-feedback');
        
    if (userGuess === currentAnswer) {
        score += 10;
        
        // [เพิ่ม Logic อัปเลเวล]
        if (score >= 50) level = 3;      // 50 คะแนนขึ้นไปเป็นเวล 3
        else if (score >= 20) level = 2; // 20 คะแนนขึ้นไปเป็นเวล 2

        feedback.innerHTML = `🎉 ถูกต้อง! (Level Up: ${level})`; 
        feedback.style.color = "#28a745";
        document.getElementById('score').innerText = score;
        
        setTimeout(startGame, 1500);
    } else {
        feedback.innerHTML = "❌ ยังไม่ถูก ลองใหม่อีกครั้ง!";
        feedback.style.color = "#dc3545";
    }
}

    // เรียกให้เริ่มเกมครั้งแรกเมื่อโหลดหน้าเว็บ
window.onload = startGame;
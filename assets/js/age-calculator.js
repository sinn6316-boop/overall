// 나이 계산기 모듈
function calculateAge() {
    const year = parseInt(document.getElementById('birth-year').value);
    const month = parseInt(document.getElementById('birth-month').value);
    const day = parseInt(document.getElementById('birth-day').value);
    
    if (!year || !month || !day) {
        showResult('age-result', '<p style="color: red;">생년월일을 모두 입력해주세요.</p>');
        return;
    }
    
    let birthDate = new Date(year, month - 1, day);
    
    const today = new Date();
    const ageInfo = getAgeInfo(birthDate, today);
    const zodiac = getZodiac(year);
    const constellation = getConstellation(month, day);
    
    const resultHTML = `
        <h3>계산 결과</h3>
        <p><span class="highlight">만나이:</span> ${ageInfo.koreanAge}세</p>
        <p><span class="highlight">연나이:</span> ${ageInfo.yearAge}세</p>
        <p><span class="highlight">태어난 지:</span> ${ageInfo.totalDays}일</p>
        <p><span class="highlight">띠:</span> ${zodiac}</p>
        <p><span class="highlight">별자리:</span> ${constellation}</p>
        <p><span class="highlight">다음 생일까지:</span> ${ageInfo.daysUntilBirthday}일</p>
    `;
    
    showResult('age-result', resultHTML);
}

// 나이 정보 계산
function getAgeInfo(birthDate, today) {
    // 만나이 계산
    let koreanAge = today.getFullYear() - birthDate.getFullYear();
    if (today.getMonth() < birthDate.getMonth() || 
        (today.getMonth() === birthDate.getMonth() && today.getDate() < birthDate.getDate())) {
        koreanAge--;
    }
    
    // 연나이 계산
    const yearAge = today.getFullYear() - birthDate.getFullYear();
    
    // 총 일수 계산
    const totalDays = Math.floor((today - birthDate) / (1000 * 60 * 60 * 24));
    
    // 다음 생일까지 일수
    const nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    const daysUntilBirthday = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));
    
    return {
        koreanAge,
        yearAge,
        totalDays,
        daysUntilBirthday
    };
}

// 띠 계산
function getZodiac(year) {
    const zodiacs = ['원숭이', '닭', '개', '돼지', '쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양'];
    return zodiacs[year % 12];
}

// 별자리 계산
function getConstellation(month, day) {
    const constellations = [
        { name: '물병자리', start: [1, 20], end: [2, 18] },
        { name: '물고기자리', start: [2, 19], end: [3, 20] },
        { name: '양자리', start: [3, 21], end: [4, 19] },
        { name: '황소자리', start: [4, 20], end: [5, 20] },
        { name: '쌍둥이자리', start: [5, 21], end: [6, 21] },
        { name: '게자리', start: [6, 22], end: [7, 22] },
        { name: '사자자리', start: [7, 23], end: [8, 22] },
        { name: '처녀자리', start: [8, 23], end: [9, 22] },
        { name: '천칭자리', start: [9, 23], end: [10, 22] },
        { name: '전갈자리', start: [10, 23], end: [11, 21] },
        { name: '사수자리', start: [11, 22], end: [12, 21] },
        { name: '염소자리', start: [12, 22], end: [1, 19] }
    ];
    
    for (let constellation of constellations) {
        const [startMonth, startDay] = constellation.start;
        const [endMonth, endDay] = constellation.end;
        
        if ((month === startMonth && day >= startDay) || 
            (month === endMonth && day <= endDay)) {
            return constellation.name;
        }
    }
    
    return '염소자리'; // 12월 말이나 1월 초의 경우
}
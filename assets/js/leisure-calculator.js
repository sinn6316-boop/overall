// 레저/기타 계산기들
function calculateGolfBet() {
    const players = document.getElementById('players').value;
    const betAmount = parseFloat(document.getElementById('bet-amount').value);
    const scores = [];
    
    for (let i = 1; i <= players; i++) {
        const score = parseInt(document.getElementById(`score${i}`).value);
        if (!score) {
            showResult('golf-result', '<p style="color: red;">모든 플레이어의 스코어를 입력해주세요.</p>');
            return;
        }
        scores.push({ player: i, score: score });
    }
    
    if (!betAmount || betAmount <= 0) {
        showResult('golf-result', '<p style="color: red;">내기 금액을 입력해주세요.</p>');
        return;
    }
    
    // 스코어 순으로 정렬
    scores.sort((a, b) => a.score - b.score);
    
    // 내기 금액 계산
    const totalPot = betAmount * players;
    const winner = scores[0];
    const loser = scores[scores.length - 1];
    
    let resultHTML = `
        <h3>골프 내기 계산 결과</h3>
        <p><span class="highlight">참가자:</span> ${players}명</p>
        <p><span class="highlight">내기 금액:</span> ${betAmount.toLocaleString()}원/명</p>
        <p><span class="highlight">총 상금:</span> ${totalPot.toLocaleString()}원</p>
        <h4>순위</h4>
    `;
    
    scores.forEach((player, index) => {
        let prize = 0;
        if (index === 0) { // 1등
            prize = totalPot * 0.5;
        } else if (index === 1 && players > 2) { // 2등
            prize = totalPot * 0.3;
        } else if (index === 2 && players > 3) { // 3등
            prize = totalPot * 0.2;
        }
        
        resultHTML += `<p><span class="highlight">${index + 1}등:</span> 플레이어${player.player} (${player.score}타) - ${prize > 0 ? prize.toLocaleString() + '원' : '상금 없음'}</p>`;
    });
    
    showResult('golf-result', resultHTML);
}

function calculateHolidays() {
    const year = parseInt(document.getElementById('holiday-year').value);
    
    if (!year) {
        showResult('holiday-result', '<p style="color: red;">년도를 선택해주세요.</p>');
        return;
    }
    
    const holidays = getHolidays(year);
    
    let resultHTML = `
        <h3>${year}년 공휴일</h3>
        <p><span class="highlight">총 공휴일 수:</span> <strong style="color: blue;">${holidays.length}일</strong></p>
        <hr style="margin: 15px 0; border: none; border-top: 1px solid #ddd;">
    `;
    
    holidays.forEach(holiday => {
        resultHTML += `<p><span class="highlight">${holiday.date}:</span> ${holiday.name}</p>`;
    });
    
    showResult('holiday-result', resultHTML);
}

function getHolidays(year) {
    return [
        { date: `${year}-01-01`, name: '신정' },
        { date: `${year}-03-01`, name: '삼일절' },
        { date: `${year}-05-05`, name: '어린이날' },
        { date: `${year}-06-06`, name: '현충일' },
        { date: `${year}-08-15`, name: '광복절' },
        { date: `${year}-10-03`, name: '개천절' },
        { date: `${year}-10-09`, name: '한글날' },
        { date: `${year}-12-25`, name: '크리스마스' }
    ];
}

function calculateDday() {
    const year = parseInt(document.getElementById('dday-year').value);
    const month = parseInt(document.getElementById('dday-month').value);
    const day = parseInt(document.getElementById('dday-day').value);
    
    if (!year || !month || !day) {
        showResult('dday-result', '<p style="color: red;">목표 날짜를 모두 입력해주세요.</p>');
        return;
    }
    
    const targetDate = new Date(year, month - 1, day);
    const today = new Date();
    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    let resultHTML = `
        <h3>D-DAY 계산 결과</h3>
        <p><span class="highlight">목표 날짜:</span> ${year}년 ${month}월 ${day}일</p>
        <p><span class="highlight">오늘 날짜:</span> ${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일</p>
    `;
    
    if (diffDays > 0) {
        resultHTML += `<p><span class="highlight">D-DAY:</span> <span style="color: blue;">D-${diffDays}</span></p>`;
    } else if (diffDays === 0) {
        resultHTML += `<p><span class="highlight">D-DAY:</span> <span style="color: red;">D-DAY!</span></p>`;
    } else {
        resultHTML += `<p><span class="highlight">D-DAY:</span> <span style="color: gray;">D+${Math.abs(diffDays)} (지났음)</span></p>`;
    }
    
    showResult('dday-result', resultHTML);
}

// 군대 디데이 계산기
function calculateMilitary() {
    const branch = document.getElementById('military-branch').value;
    const enlistYear = parseInt(document.getElementById('enlist-year').value);
    const enlistMonth = parseInt(document.getElementById('enlist-month').value);
    const enlistDay = parseInt(document.getElementById('enlist-day').value);
    const leaveDays = parseInt(document.getElementById('leave-days').value) || 0;
    
    if (!enlistYear || !enlistMonth || !enlistDay) {
        showResult('military-result', '<p style="color: red;">입대일을 모두 입력해주세요.</p>');
        return;
    }
    
    const enlistDate = new Date(enlistYear, enlistMonth - 1, enlistDay);
    const today = new Date();
    
    // 복무기간 설정 (개월)
    const servicePeriods = {
        'army': 18,
        'navy': 20,
        'airforce': 21,
        'marines': 18,
        'police': 21,
        'public': 21
    };
    
    const branchNames = {
        'army': '육군',
        'navy': '해군',
        'airforce': '공군',
        'marines': '해병대',
        'police': '의무경찰',
        'public': '공익근무'
    };
    
    const serviceMonths = servicePeriods[branch];
    const branchName = branchNames[branch];
    
    // 전역일 계산
    const dischargeDate = new Date(enlistDate);
    dischargeDate.setMonth(dischargeDate.getMonth() + serviceMonths);
    
    // 실제 전역일 (휴가일수 추가)
    const actualDischargeDate = new Date(dischargeDate);
    actualDischargeDate.setDate(actualDischargeDate.getDate() - leaveDays);
    
    // 복무일수 계산
    const totalServiceDays = Math.floor((dischargeDate - enlistDate) / (1000 * 60 * 60 * 24));
    const servedDays = Math.floor((today - enlistDate) / (1000 * 60 * 60 * 24));
    const remainingDays = Math.ceil((actualDischargeDate - today) / (1000 * 60 * 60 * 24));
    
    // 복무 진행률
    const progressPercentage = Math.min(100, Math.max(0, (servedDays / totalServiceDays) * 100));
    
    let resultHTML = `
        <h3>군대 디데이 계산 결과</h3>
        <p><span class="highlight">군별:</span> ${branchName} (${serviceMonths}개월)</p>
        <p><span class="highlight">입대일:</span> ${enlistYear}년 ${enlistMonth}월 ${enlistDay}일</p>
        <p><span class="highlight">전역예정일:</span> ${dischargeDate.getFullYear()}년 ${dischargeDate.getMonth() + 1}월 ${dischargeDate.getDate()}일</p>
    `;
    
    if (leaveDays > 0) {
        resultHTML += `<p><span class="highlight">실제 전역일:</span> ${actualDischargeDate.getFullYear()}년 ${actualDischargeDate.getMonth() + 1}월 ${actualDischargeDate.getDate()}일</p>`;
        resultHTML += `<p><span class="highlight">사용 휴가:</span> ${leaveDays}일</p>`;
    }
    
    if (remainingDays > 0) {
        resultHTML += `<p><span class="highlight">전역까지:</span> <span style="color: blue; font-size: 1.2em;">D-${remainingDays}</span></p>`;
        resultHTML += `<p><span class="highlight">복무 진행률:</span> <span style="color: green;">${progressPercentage.toFixed(1)}%</span></p>`;
        
        // 진행률 바 추가
        resultHTML += `
            <div style="margin: 15px 0;">
                <div style="background: #e9ecef; border-radius: 10px; height: 20px; overflow: hidden;">
                    <div style="background: linear-gradient(90deg, #667eea, #764ba2); height: 100%; width: ${progressPercentage}%; transition: width 0.3s ease;"></div>
                </div>
            </div>
        `;
        
        // 단계별 정보
        if (progressPercentage < 25) {
            resultHTML += `<p style="color: #ff6b6b;">🔴 초보자 단계 - 적응 기간</p>`;
        } else if (progressPercentage < 50) {
            resultHTML += `<p style="color: #feca57;">🟡 적응 단계 - 군생활 적응 중</p>`;
        } else if (progressPercentage < 75) {
            resultHTML += `<p style="color: #48dbfb;">🔵 숙련 단계 - 중간 지점 통과</p>`;
        } else if (progressPercentage < 90) {
            resultHTML += `<p style="color: #1dd1a1;">🟢 고참 단계 - 거의 다 왔어요!</p>`;
        } else {
            resultHTML += `<p style="color: #5f27cd;">🟣 말년병장 - 전역 임박!</p>`;
        }
        
    } else if (remainingDays === 0) {
        resultHTML += `<p><span class="highlight">전역:</span> <span style="color: red; font-size: 1.2em;">전역일!</span></p>`;
    } else {
        resultHTML += `<p><span class="highlight">전역:</span> <span style="color: gray;">전역 완료 (${Math.abs(remainingDays)}일 전)</span></p>`;
    }
    
    resultHTML += `
        <p><span class="highlight">총 복무일:</span> ${totalServiceDays}일</p>
        <p><span class="highlight">복무 완료:</span> ${Math.max(0, servedDays)}일</p>
    `;
    
    showResult('military-result', resultHTML);
}
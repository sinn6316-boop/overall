// 복리 계산기 모듈
function calculateCompound() {
    const principal = parseFloat(document.getElementById('principal').value);
    const rate = parseFloat(document.getElementById('interest-rate').value);
    const periods = parseInt(document.getElementById('periods').value);
    const compoundType = document.getElementById('compound-type').value;
    
    if (!principal || !rate || !periods) {
        showResult('compound-result', '<p style="color: red;">모든 값을 입력해주세요.</p>');
        return;
    }
    
    let compoundsPerYear;
    switch (compoundType) {
        case 'yearly': compoundsPerYear = 1; break;
        case 'monthly': compoundsPerYear = 12; break;
        case 'daily': compoundsPerYear = 365; break;
        default: compoundsPerYear = 1;
    }
    
    const annualRate = rate / 100;
    const totalPeriods = periods * compoundsPerYear;
    const periodRate = annualRate / compoundsPerYear;
    
    const finalAmount = principal * Math.pow(1 + periodRate, totalPeriods);
    const totalInterest = finalAmount - principal;
    
    const resultHTML = `
        <h3>복리 계산 결과</h3>
        <p><span class="highlight">원금:</span> ${principal.toLocaleString()}원</p>
        <p><span class="highlight">연이율:</span> ${rate}%</p>
        <p><span class="highlight">기간:</span> ${periods}년</p>
        <p><span class="highlight">복리 방식:</span> ${getCompoundTypeName(compoundType)}</p>
        <p><span class="highlight">최종 금액:</span> <span style="color: blue;">${finalAmount.toLocaleString()}원</span></p>
        <p><span class="highlight">이자 수익:</span> <span style="color: green;">${totalInterest.toLocaleString()}원</span></p>
    `;
    
    showResult('compound-result', resultHTML);
}

function getCompoundTypeName(type) {
    const types = {
        'yearly': '연복리',
        'monthly': '월복리',
        'daily': '일복리'
    };
    return types[type] || type;
}

// 출산예정일 계산
function calculateDueDate() {
    const year = parseInt(document.getElementById('lmp-year').value);
    const month = parseInt(document.getElementById('lmp-month').value);
    const day = parseInt(document.getElementById('lmp-day').value);
    
    if (!year || !month || !day) {
        showResult('pregnancy-result', '<p style="color: red;">마지막 생리일을 입력해주세요.</p>');
        return;
    }
    
    const lmpDate = new Date(year, month - 1, day);
    const dueDate = new Date(lmpDate.getTime() + 280 * 24 * 60 * 60 * 1000); // 280일 후
    const today = new Date();
    const daysLeft = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
    
    // 임신 주차 계산
    const weeksPassed = Math.floor((today - lmpDate) / (7 * 24 * 60 * 60 * 1000));
    const daysPassed = Math.floor(((today - lmpDate) % (7 * 24 * 60 * 60 * 1000)) / (24 * 60 * 60 * 1000));
    
    const resultHTML = `
        <h3>출산 정보</h3>
        <p><span class="highlight">마지막 생리일:</span> ${year}년 ${month}월 ${day}일</p>
        <p><span class="highlight">출산예정일:</span> ${dueDate.getFullYear()}년 ${dueDate.getMonth() + 1}월 ${dueDate.getDate()}일</p>
        <p><span class="highlight">현재 임신:</span> ${weeksPassed}주 ${daysPassed}일</p>
        <p><span class="highlight">출산까지:</span> ${daysLeft > 0 ? daysLeft + '일 남음' : '출산예정일 지남'}</p>
    `;
    
    showResult('pregnancy-result', resultHTML);
}

// 시급 계산기
function calculateHourlyRate() {
    const annualSalary = parseFloat(document.getElementById('annual-salary').value);
    const workDaysPerWeek = parseInt(document.getElementById('work-days-per-week').value);
    const workHoursPerDay = parseInt(document.getElementById('work-hours-per-day').value);
    const vacationDays = parseInt(document.getElementById('vacation-days').value) || 15;
    
    if (!annualSalary || !workDaysPerWeek || !workHoursPerDay) {
        showResult('hourly-rate-result', '<p style="color: red;">모든 값을 입력해주세요.</p>');
        return;
    }
    
    // 연간 근무일수 계산 (주 52주 - 휴가일수)
    const workDaysPerYear = (workDaysPerWeek * 52) - vacationDays;
    const workHoursPerYear = workDaysPerYear * workHoursPerDay;
    
    // 시급 계산
    const hourlyRate = annualSalary / workHoursPerYear;
    
    // 월급 계산
    const monthlySalary = annualSalary / 12;
    const monthlyWorkDays = workDaysPerYear / 12;
    const monthlyWorkHours = workHoursPerYear / 12;
    
    const resultHTML = `
        <h3>시급 계산 결과</h3>
        <p><span class="highlight">연봉:</span> ${annualSalary.toLocaleString()}원</p>
        <p><span class="highlight">근무 조건:</span> 주${workDaysPerWeek}일, 일${workHoursPerDay}시간</p>
        <p><span class="highlight">연차:</span> ${vacationDays}일</p>
        <p><span class="highlight">연간 근무일:</span> ${workDaysPerYear}일</p>
        <p><span class="highlight">연간 근무시간:</span> ${workHoursPerYear.toLocaleString()}시간</p>
        <p><span class="highlight">월급:</span> ${monthlySalary.toLocaleString()}원</p>
        <p><span class="highlight">월 근무시간:</span> ${monthlyWorkHours.toFixed(1)}시간</p>
        <p><span class="highlight">시급:</span> <span style="color: blue; font-size: 1.2em;">${Math.round(hourlyRate).toLocaleString()}원</span></p>
        <div style="margin-top: 15px; padding: 10px; background: #f5f5f5; border-radius: 5px;">
            <p style="font-size: 0.9em; color: #666;">
                ※ 실제 시급은 연차, 공휴일, 휴게시간 등에 따라 달라질 수 있습니다.
            </p>
        </div>
    `;
    
    showResult('hourly-rate-result', resultHTML);
}

// 이자 계산기
function calculateInterest() {
    const principal = parseFloat(document.getElementById('principal-amount').value);
    const annualRate = parseFloat(document.getElementById('interest-rate').value);
    const years = parseInt(document.getElementById('interest-years').value) || 0;
    const months = parseInt(document.getElementById('interest-months').value) || 0;
    const days = parseInt(document.getElementById('interest-days').value) || 0;
    const interestType = document.getElementById('interest-type').value;
    
    if (!principal || !annualRate || (years === 0 && months === 0 && days === 0)) {
        showResult('interest-result', '<p style="color: red;">원금, 이율, 기간을 입력해주세요.</p>');
        return;
    }
    
    // 총 기간을 년으로 변환
    const totalPeriodInYears = years + (months / 12) + (days / 365);
    
    let finalAmount, totalInterest;
    
    if (interestType === 'simple') {
        // 단리 계산: 원금 × (1 + 이율 × 기간)
        finalAmount = principal * (1 + (annualRate / 100) * totalPeriodInYears);
    } else {
        // 복리 계산: 원금 × (1 + 이율)^기간
        finalAmount = principal * Math.pow(1 + (annualRate / 100), totalPeriodInYears);
    }
    
    totalInterest = finalAmount - principal;
    
    // 월별 이자도 계산
    const monthlyInterestRate = annualRate / 12;
    const monthlyInterest = (principal * monthlyInterestRate) / 100;
    
    const periodText = `${years > 0 ? years + '년 ' : ''}${months > 0 ? months + '개월 ' : ''}${days > 0 ? days + '일' : ''}`;
    
    const resultHTML = `
        <h3>이자 계산 결과</h3>
        <p><span class="highlight">원금:</span> ${principal.toLocaleString()}원</p>
        <p><span class="highlight">연이율:</span> ${annualRate}%</p>
        <p><span class="highlight">기간:</span> ${periodText}</p>
        <p><span class="highlight">계산방식:</span> ${interestType === 'simple' ? '단리' : '복리'}</p>
        <p><span class="highlight">최종 금액:</span> <span style="color: blue; font-size: 1.2em;">${Math.round(finalAmount).toLocaleString()}원</span></p>
        <p><span class="highlight">총 이자:</span> <span style="color: green;">${Math.round(totalInterest).toLocaleString()}원</span></p>
        <p><span class="highlight">월 예상 이자:</span> ${Math.round(monthlyInterest).toLocaleString()}원</p>
        <div style="margin-top: 15px; padding: 10px; background: #f5f5f5; border-radius: 5px;">
            <p style="font-size: 0.9em; color: #666;">
                ※ 실제 이자는 금융기관의 약관과 세금에 따라 달라질 수 있습니다.
            </p>
        </div>
    `;
    
    showResult('interest-result', resultHTML);
}
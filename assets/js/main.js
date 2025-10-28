// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

// 페이지 초기화
function initializePage() {
    populateYearOptions();
    populateMonthOptions();
    populateDayOptions();
    populatePetYearOptions();
    populateHolidayYearOptions();
    showCalculator('basic'); // 기본으로 일반 계산기 표시
}

// 년도 옵션 생성 (1900년부터 현재년도+10년까지)
function populateYearOptions() {
    const currentYear = new Date().getFullYear();
    const yearSelects = document.querySelectorAll('select[id$="-year"]');
    
    yearSelects.forEach(select => {
        select.innerHTML = '<option value="">년도</option>';
        for (let year = currentYear + 10; year >= 1900; year--) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year + '년';
            select.appendChild(option);
        }
    });
}

// 월 옵션 생성
function populateMonthOptions() {
    const monthSelects = document.querySelectorAll('select[id$="-month"]');
    
    monthSelects.forEach(select => {
        select.innerHTML = '<option value="">월</option>';
        for (let month = 1; month <= 12; month++) {
            const option = document.createElement('option');
            option.value = month;
            option.textContent = month + '월';
            select.appendChild(option);
        }
    });
}

// 일 옵션 생성
function populateDayOptions() {
    const daySelects = document.querySelectorAll('select[id$="-day"]');
    
    daySelects.forEach(select => {
        select.innerHTML = '<option value="">일</option>';
        for (let day = 1; day <= 31; day++) {
            const option = document.createElement('option');
            option.value = day;
            option.textContent = day + '일';
            select.appendChild(option);
        }
    });
}

// 반려동물용 년도 옵션 생성
function populatePetYearOptions() {
    const currentYear = new Date().getFullYear();
    const petYearSelect = document.getElementById('pet-birth-year');
    
    if (petYearSelect) {
        petYearSelect.innerHTML = '<option value="">년도</option>';
        for (let year = currentYear; year >= currentYear - 30; year--) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year + '년';
            petYearSelect.appendChild(option);
        }
    }
}

// 공휴일 계산기용 년도 옵션 생성
function populateHolidayYearOptions() {
    const currentYear = new Date().getFullYear();
    const holidayYearSelect = document.getElementById('holiday-year');
    
    if (holidayYearSelect) {
        holidayYearSelect.innerHTML = '<option value="">년도를 선택하세요</option>';
        for (let year = currentYear + 5; year >= currentYear - 5; year--) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year + '년';
            holidayYearSelect.appendChild(option);
        }
    }
}

// 계산기 표시/숨김
function showCalculator(type) {
    const sections = document.querySelectorAll('.calculator-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // 타입별 ID 매핑
    const typeMap = {
        'basic': 'basic-calculator',
        'age': 'age-calculator',
        'time': 'time-calculator',
        'pet': 'pet-age-calculator',
        'pregnancy': 'pregnancy-calculator',
        'stock': 'stock-calculator',
        'compound': 'compound-calculator',
        'tax': 'tax-calculator',
        'capitalgains': 'capital-gains-tax',
        'severance': 'severance-calculator',
        'salary': 'salary-calculator',
        'insurance': 'insurance-calculator',
        'golf': 'golf-calculator',
        'holiday': 'holiday-calculator',
        'dday': 'dday-calculator'
    };
    
    const targetId = typeMap[type] || type + '-calculator';
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// === 일반 계산기 ===
let calcDisplay = '0';
let calcOperator = '';
let calcWaitingForNumber = false;
let calcResult = 0;

function updateDisplay() {
    document.getElementById('calc-display').value = calcDisplay;
}

function clearCalculator() {
    calcDisplay = '0';
    calcOperator = '';
    calcWaitingForNumber = false;
    calcResult = 0;
    updateDisplay();
}

function clearEntry() {
    calcDisplay = '0';
    updateDisplay();
}

function deleteLast() {
    if (calcDisplay.length > 1) {
        calcDisplay = calcDisplay.slice(0, -1);
    } else {
        calcDisplay = '0';
    }
    updateDisplay();
}

function appendNumber(number) {
    if (calcWaitingForNumber) {
        calcDisplay = number;
        calcWaitingForNumber = false;
    } else {
        calcDisplay = calcDisplay === '0' ? number : calcDisplay + number;
    }
    updateDisplay();
}

function appendOperator(operator) {
    if (calcOperator !== '' && !calcWaitingForNumber) {
        calculateResult();
    }
    
    calcResult = parseFloat(calcDisplay);
    calcOperator = operator;
    calcWaitingForNumber = true;
    calcDisplay += ' ' + operator + ' ';
    updateDisplay();
}

function calculateResult() {
    if (calcOperator === '' || calcWaitingForNumber) return;
    
    const currentNumber = parseFloat(calcDisplay.split(' ').pop());
    
    switch (calcOperator) {
        case '+':
            calcResult = calcResult + currentNumber;
            break;
        case '-':
            calcResult = calcResult - currentNumber;
            break;
        case '*':
            calcResult = calcResult * currentNumber;
            break;
        case '/':
            if (currentNumber === 0) {
                calcDisplay = '오류: 0으로 나눌 수 없습니다';
                updateDisplay();
                return;
            }
            calcResult = calcResult / currentNumber;
            break;
    }
    
    calcDisplay = calcResult.toString();
    calcOperator = '';
    calcWaitingForNumber = true;
    updateDisplay();
}

// === 시간 계산기 ===
function calculateTime() {
    const hours = parseInt(document.getElementById('hours').value) || 0;
    const minutes = parseInt(document.getElementById('minutes').value) || 0;
    const seconds = parseInt(document.getElementById('seconds').value) || 0;
    
    // 총 초로 변환
    const totalSeconds = (hours * 3600) + (minutes * 60) + seconds;
    
    // 다양한 단위로 변환
    const totalMinutes = totalSeconds / 60;
    const totalHours = totalSeconds / 3600;
    const totalDays = totalSeconds / 86400;
    
    const resultHTML = `
        <h3>시간 변환 결과</h3>
        <p><span class="highlight">입력:</span> ${hours}시간 ${minutes}분 ${seconds}초</p>
        <p><span class="highlight">총 초:</span> ${totalSeconds.toLocaleString()}초</p>
        <p><span class="highlight">총 분:</span> ${totalMinutes.toLocaleString()}분 (${Math.floor(totalMinutes)}분 ${totalSeconds % 60}초)</p>
        <p><span class="highlight">총 시간:</span> ${totalHours.toFixed(2)}시간</p>
        <p><span class="highlight">총 일수:</span> ${totalDays.toFixed(4)}일</p>
    `;
    
    showResult('time-result', resultHTML);
}

// === 반려동물 나이 계산기 ===
function calculatePetAge() {
    const petType = document.getElementById('pet-type').value;
    const year = parseInt(document.getElementById('pet-birth-year').value);
    const month = parseInt(document.getElementById('pet-birth-month').value);
    const day = parseInt(document.getElementById('pet-birth-day').value);
    
    if (!petType || !year || !month || !day) {
        showResult('pet-result', '<p style="color: red;">모든 정보를 입력해주세요.</p>');
        return;
    }
    
    const birthDate = new Date(year, month - 1, day);
    const currentDate = new Date();
    const ageInfo = calculateExactAge(birthDate, currentDate);
    
    const totalDays = Math.floor((currentDate - birthDate) / (1000 * 60 * 60 * 24));
    const humanAge = calculateHumanAge(petType, totalDays);
    
    const resultHTML = `
        <h3>반려동물 나이 정보</h3>
        <p><span class="highlight">반려동물 종류:</span> ${getPetTypeName(petType)}</p>
        <p><span class="highlight">실제 나이:</span> ${ageInfo.years}년 ${ageInfo.months}개월 ${ageInfo.days}일</p>
        <p><span class="highlight">총 일수:</span> ${totalDays}일</p>
        <p><span class="highlight">사람 나이로:</span> 약 ${humanAge}세</p>
        <div class="pet-age-note">
            <p style="font-size: 0.9em; color: #666;">
                * 사람 나이 환산은 일반적인 공식을 사용한 근사치입니다.
            </p>
        </div>
    `;
    
    showResult('pet-result', resultHTML);
}

function getPetTypeName(type) {
    const types = {
        'dog': '강아지',
        'cat': '고양이',
        'rabbit': '토끼',
        'hamster': '햄스터',
        'bird': '새'
    };
    return types[type] || type;
}

function calculateExactAge(birthDate, currentDate) {
    let years = currentDate.getFullYear() - birthDate.getFullYear();
    let months = currentDate.getMonth() - birthDate.getMonth();
    let days = currentDate.getDate() - birthDate.getDate();
    
    if (days < 0) {
        months--;
        const lastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
        days += lastMonth.getDate();
    }
    
    if (months < 0) {
        years--;
        months += 12;
    }
    
    return { years, months, days };
}

function calculateHumanAge(petType, totalDays) {
    const years = totalDays / 365;
    
    switch (petType) {
        case 'dog':
            if (years <= 1) return Math.round(years * 15);
            if (years <= 2) return Math.round(15 + (years - 1) * 9);
            return Math.round(24 + (years - 2) * 5);
        case 'cat':
            if (years <= 1) return Math.round(years * 15);
            if (years <= 2) return Math.round(15 + (years - 1) * 9);
            return Math.round(24 + (years - 2) * 4);
        case 'rabbit':
            return Math.round(years * 8);
        case 'hamster':
            return Math.round(years * 25);
        case 'bird':
            return Math.round(years * 5);
        default:
            return Math.round(years * 7);
    }
}

// === 주식 수익률 계산기 ===
function calculateStock() {
    const buyPrice = parseFloat(document.getElementById('buy-price').value);
    const sellPrice = parseFloat(document.getElementById('sell-price').value);
    const quantity = parseInt(document.getElementById('stock-quantity').value);
    
    if (!buyPrice || !sellPrice || !quantity) {
        showResult('stock-result', '<p style="color: red;">모든 값을 입력해주세요.</p>');
        return;
    }
    
    if (buyPrice <= 0 || sellPrice <= 0 || quantity <= 0) {
        showResult('stock-result', '<p style="color: red;">양수 값을 입력해주세요.</p>');
        return;
    }
    
    const totalBuy = buyPrice * quantity;
    const totalSell = sellPrice * quantity;
    const profit = totalSell - totalBuy;
    const profitRate = (profit / totalBuy) * 100;
    
    const resultHTML = `
        <h3>주식 수익률 계산 결과</h3>
        <div class="stock-info">
            <p><span class="highlight">매수 정보:</span> ${buyPrice.toLocaleString()}원 × ${quantity}주 = ${totalBuy.toLocaleString()}원</p>
            <p><span class="highlight">매도 정보:</span> ${sellPrice.toLocaleString()}원 × ${quantity}주 = ${totalSell.toLocaleString()}원</p>
            <p><span class="highlight">손익:</span> 
                <span style="color: ${profit >= 0 ? 'blue' : 'red'}">
                    ${profit >= 0 ? '+' : ''}${profit.toLocaleString()}원
                </span>
            </p>
            <p><span class="highlight">수익률:</span> 
                <span style="color: ${profitRate >= 0 ? 'blue' : 'red'}">
                    ${profitRate >= 0 ? '+' : ''}${profitRate.toFixed(2)}%
                </span>
            </p>
        </div>
    `;
    
    showResult('stock-result', resultHTML);
}

// === 복리 계산기 ===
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

// === 만나이 계산기 ===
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

// === 출산예정일 계산기 ===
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

// === 세금 계산기 ===
function calculateTax() {
    const income = parseFloat(document.getElementById('income').value);
    
    if (!income || income <= 0) {
        showResult('tax-result', '<p style="color: red;">소득을 입력해주세요.</p>');
        return;
    }
    
    const taxRate = 0.033; // 3.3%
    const tax = income * taxRate;
    const netIncome = income - tax;
    
    const resultHTML = `
        <h3>3.3% 소득세 계산 결과</h3>
        <p><span class="highlight">총 소득:</span> ${income.toLocaleString()}원</p>
        <p><span class="highlight">세금 (3.3%):</span> ${tax.toLocaleString()}원</p>
        <p><span class="highlight">실수령액:</span> <span style="color: blue;">${netIncome.toLocaleString()}원</span></p>
    `;
    
    showResult('tax-result', resultHTML);
}

// === 양도소득세 계산기 ===
function calculateCapitalGainsTax() {
    const buyPrice = parseFloat(document.getElementById('buy-price-cgt').value);
    const sellPrice = parseFloat(document.getElementById('sell-price-cgt').value);
    const holdingPeriod = parseInt(document.getElementById('holding-period').value);
    
    if (!buyPrice || !sellPrice || !holdingPeriod) {
        showResult('cgt-result', '<p style="color: red;">모든 값을 입력해주세요.</p>');
        return;
    }
    
    const capitalGain = sellPrice - buyPrice;
    
    if (capitalGain <= 0) {
        showResult('cgt-result', '<p style="color: blue;">양도소득이 없어 세금이 부과되지 않습니다.</p>');
        return;
    }
    
    // 보유기간에 따른 세율 (간단한 계산)
    let taxRate;
    if (holdingPeriod < 12) {
        taxRate = 0.40; // 40%
    } else if (holdingPeriod < 24) {
        taxRate = 0.30; // 30%
    } else {
        taxRate = 0.20; // 20%
    }
    
    const tax = capitalGain * taxRate;
    const netGain = capitalGain - tax;
    
    const resultHTML = `
        <h3>양도소득세 계산 결과</h3>
        <p><span class="highlight">매수가:</span> ${buyPrice.toLocaleString()}원</p>
        <p><span class="highlight">매도가:</span> ${sellPrice.toLocaleString()}원</p>
        <p><span class="highlight">보유기간:</span> ${holdingPeriod}개월</p>
        <p><span class="highlight">양도소득:</span> ${capitalGain.toLocaleString()}원</p>
        <p><span class="highlight">세율:</span> ${(taxRate * 100)}%</p>
        <p><span class="highlight">양도소득세:</span> ${tax.toLocaleString()}원</p>
        <p><span class="highlight">실수령액:</span> <span style="color: blue;">${netGain.toLocaleString()}원</span></p>
    `;
    
    showResult('cgt-result', resultHTML);
}

// === 퇴직금 계산기 ===
function calculateSeverance() {
    const monthlySalary = parseFloat(document.getElementById('monthly-salary').value);
    const workPeriod = parseFloat(document.getElementById('work-period').value);
    
    if (!monthlySalary || !workPeriod) {
        showResult('severance-result', '<p style="color: red;">월급과 근무기간을 입력해주세요.</p>');
        return;
    }
    
    if (workPeriod < 1) {
        showResult('severance-result', '<p style="color: red;">근무기간은 1년 이상이어야 합니다.</p>');
        return;
    }
    
    // 퇴직금 = 평균임금 × 30일 × 근속년수
    const averageDailyWage = (monthlySalary * 3) / 90; // 최근 3개월 평균임금의 일당
    const severancePay = averageDailyWage * 30 * workPeriod;
    
    const resultHTML = `
        <h3>퇴직금 계산 결과</h3>
        <p><span class="highlight">월급:</span> ${monthlySalary.toLocaleString()}원</p>
        <p><span class="highlight">근무기간:</span> ${workPeriod}년</p>
        <p><span class="highlight">평균임금(일):</span> ${averageDailyWage.toLocaleString()}원</p>
        <p><span class="highlight">퇴직금:</span> <span style="color: blue;">${severancePay.toLocaleString()}원</span></p>
        <div class="severance-note">
            <p style="font-size: 0.9em; color: #666;">
                * 근로기준법에 따른 기본 퇴직금 계산입니다.
            </p>
        </div>
    `;
    
    showResult('severance-result', resultHTML);
}

// === 연봉 실수령액 계산기 ===
function calculateNetSalary() {
    const annualSalary = parseFloat(document.getElementById('annual-salary').value);
    
    if (!annualSalary || annualSalary <= 0) {
        showResult('salary-result', '<p style="color: red;">연봉을 입력해주세요.</p>');
        return;
    }
    
    const monthlySalary = annualSalary / 12;
    
    // 간이세액 계산 (근사치)
    let incomeTax = 0;
    if (annualSalary > 12000000) {
        incomeTax = annualSalary * 0.15;
    } else if (annualSalary > 8800000) {
        incomeTax = annualSalary * 0.08;
    } else if (annualSalary > 4600000) {
        incomeTax = annualSalary * 0.05;
    } else {
        incomeTax = annualSalary * 0.03;
    }
    
    // 4대보험 (근사치)
    const nationalPension = annualSalary * 0.045; // 국민연금 4.5%
    const healthInsurance = annualSalary * 0.0354; // 건강보험 3.54%
    const longTermCare = healthInsurance * 0.1282; // 장기요양보험
    const unemploymentInsurance = annualSalary * 0.008; // 고용보험 0.8%
    
    const totalDeductions = incomeTax + nationalPension + healthInsurance + longTermCare + unemploymentInsurance;
    const netAnnualSalary = annualSalary - totalDeductions;
    const netMonthlySalary = netAnnualSalary / 12;
    
    const resultHTML = `
        <h3>연봉 실수령액 계산</h3>
        <p><span class="highlight">연봉:</span> ${annualSalary.toLocaleString()}원</p>
        <p><span class="highlight">월급(세전):</span> ${monthlySalary.toLocaleString()}원</p>
        <h4>공제항목</h4>
        <p><span class="highlight">소득세:</span> ${incomeTax.toLocaleString()}원</p>
        <p><span class="highlight">국민연금:</span> ${nationalPension.toLocaleString()}원</p>
        <p><span class="highlight">건강보험:</span> ${healthInsurance.toLocaleString()}원</p>
        <p><span class="highlight">장기요양:</span> ${longTermCare.toLocaleString()}원</p>
        <p><span class="highlight">고용보험:</span> ${unemploymentInsurance.toLocaleString()}원</p>
        <p><span class="highlight">총 공제액:</span> ${totalDeductions.toLocaleString()}원</p>
        <h4>실수령액</h4>
        <p><span class="highlight">연 실수령액:</span> <span style="color: blue;">${netAnnualSalary.toLocaleString()}원</span></p>
        <p><span class="highlight">월 실수령액:</span> <span style="color: blue;">${netMonthlySalary.toLocaleString()}원</span></p>
    `;
    
    showResult('salary-result', resultHTML);
}

// === 4대보험 계산기 ===
function calculateInsurance() {
    const monthlySalary = parseFloat(document.getElementById('insurance-salary').value);
    
    if (!monthlySalary || monthlySalary <= 0) {
        showResult('insurance-result', '<p style="color: red;">월급을 입력해주세요.</p>');
        return;
    }
    
    // 4대보험료 계산
    const nationalPension = monthlySalary * 0.045; // 국민연금 4.5%
    const healthInsurance = monthlySalary * 0.0354; // 건강보험 3.54%
    const longTermCare = healthInsurance * 0.1282; // 장기요양보험
    const unemploymentInsurance = monthlySalary * 0.008; // 고용보험 0.8%
    
    const totalInsurance = nationalPension + healthInsurance + longTermCare + unemploymentInsurance;
    const netSalary = monthlySalary - totalInsurance;
    
    const resultHTML = `
        <h3>4대보험 계산 결과</h3>
        <p><span class="highlight">월급(세전):</span> ${monthlySalary.toLocaleString()}원</p>
        <h4>4대보험료</h4>
        <p><span class="highlight">국민연금 (4.5%):</span> ${nationalPension.toLocaleString()}원</p>
        <p><span class="highlight">건강보험 (3.54%):</span> ${healthInsurance.toLocaleString()}원</p>
        <p><span class="highlight">장기요양 (12.82%):</span> ${longTermCare.toLocaleString()}원</p>
        <p><span class="highlight">고용보험 (0.8%):</span> ${unemploymentInsurance.toLocaleString()}원</p>
        <p><span class="highlight">총 보험료:</span> ${totalInsurance.toLocaleString()}원</p>
        <p><span class="highlight">공제 후 금액:</span> <span style="color: blue;">${netSalary.toLocaleString()}원</span></p>
    `;
    
    showResult('insurance-result', resultHTML);
}

// === 골프 내기 계산기 ===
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

// === 공휴일 계산기 ===
function calculateHolidays() {
    const year = parseInt(document.getElementById('holiday-year').value);
    
    if (!year) {
        showResult('holiday-result', '<p style="color: red;">년도를 선택해주세요.</p>');
        return;
    }
    
    const holidays = getHolidays(year);
    
    let resultHTML = `<h3>${year}년 공휴일</h3>`;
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

// === 디데이 계산기 ===
function calculateDday() {
    const year = parseInt(document.getElementById('target-year').value);
    const month = parseInt(document.getElementById('target-month').value);
    const day = parseInt(document.getElementById('target-day').value);
    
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

// 결과 표시 함수
function showResult(elementId, html) {
    const resultElement = document.getElementById(elementId);
    if (resultElement) {
        resultElement.innerHTML = html;
        resultElement.classList.add('has-result');
        
        // 결과가 표시되면 부드럽게 스크롤
        resultElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// 윤년 계산
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

function getDaysInMonth(year, month) {
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (month === 2 && isLeapYear(year)) {
        return 29;
    }
    return daysInMonth[month - 1];
}

// 유틸리티 함수들
function formatDate(date) {
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
}

function formatNumber(num) {
    return num.toLocaleString();
}
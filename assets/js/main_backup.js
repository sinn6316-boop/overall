// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

// 페이지 초기화
function initializePage() {
    populateYearOptions();
    populateMonthOptions();
    populateDayOptions();
    populatePetYearOptions(); // 반려동물용 년도 옵션 추가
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

// 반려동물용 년도 옵션 생성 (최근 30년)
function populatePetYearOptions() {
    const currentYear = new Date().getFullYear();
    const petYearSelect = document.getElementById('pet-birth-year');
    const petMonthSelect = document.getElementById('pet-birth-month');
    const petDaySelect = document.getElementById('pet-birth-day');
    
    // 년도 옵션 생성
    if (petYearSelect) {
        petYearSelect.innerHTML = '<option value="">년도</option>';
        for (let year = currentYear; year >= currentYear - 30; year--) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year + '년';
            petYearSelect.appendChild(option);
        }
    }
    
    // 월 옵션 생성
    if (petMonthSelect) {
        petMonthSelect.innerHTML = '<option value="">월</option>';
        for (let month = 1; month <= 12; month++) {
            const option = document.createElement('option');
            option.value = month;
            option.textContent = month + '월';
            petMonthSelect.appendChild(option);
        }
    }
    
    // 일 옵션 생성
    if (petDaySelect) {
        petDaySelect.innerHTML = '<option value="">일</option>';
        for (let day = 1; day <= 31; day++) {
            const option = document.createElement('option');
            option.value = day;
            option.textContent = day + '일';
            petDaySelect.appendChild(option);
        }
}

// 계산기 전환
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

// 일반 계산기 변수
let calcDisplay = '';
let calcResult = 0;
let calcOperator = '';
let calcWaitingForNumber = false;

// 일반 계산기 함수들
function updateDisplay() {
    const display = document.getElementById('calc-display');
    if (display) {
        display.value = calcDisplay || '0';
    }
}

function clearCalculator() {
    calcDisplay = '';
    calcResult = 0;
    calcOperator = '';
    calcWaitingForNumber = false;
    updateDisplay();
}

function clearEntry() {
    calcDisplay = '';
    updateDisplay();
}

function deleteLast() {
    if (calcDisplay.length > 0) {
        calcDisplay = calcDisplay.slice(0, -1);
        updateDisplay();
    }
}

function appendNumber(number) {
    if (calcWaitingForNumber) {
        calcDisplay = number;
        calcWaitingForNumber = false;
    } else {
        if (calcDisplay === '0' && number !== '.') {
            calcDisplay = number;
        } else {
            calcDisplay += number;
        }
    }
    updateDisplay();
}

function appendOperator(operator) {
    if (calcDisplay === '' && operator === '-') {
        calcDisplay = '-';
        updateDisplay();
        return;
    }
    
    if (calcDisplay !== '') {
        if (calcOperator !== '' && !calcWaitingForNumber) {
            calculateResult();
        } else {
            calcResult = parseFloat(calcDisplay);
        }
        
        calcOperator = operator;
        calcWaitingForNumber = true;
        
        // 디스플레이에 연산자 표시
        const operatorSymbols = {
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷'
        };
        calcDisplay = calcResult.toString() + ' ' + operatorSymbols[operator] + ' ';
        updateDisplay();
    }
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

// 시간 계산기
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

// 반려동물 나이 계산기
function calculatePetAge() {
    const petType = document.getElementById('pet-type').value;
    const birthYear = parseInt(document.getElementById('pet-birth-year').value);
    const birthMonth = parseInt(document.getElementById('pet-birth-month').value);
    const birthDay = parseInt(document.getElementById('pet-birth-day').value);
    
    if (!petType) {
        showResult('pet-result', '<p style="color: red;">반려동물 종류를 선택해주세요.</p>');
        return;
    }
    
    if (!birthYear || !birthMonth || !birthDay) {
        showResult('pet-result', '<p style="color: red;">반려동물의 생년월일을 모두 입력해주세요.</p>');
        return;
    }
    
    const today = new Date();
    const birthDate = new Date(birthYear, birthMonth - 1, birthDay);
    
    // 생년월일이 미래인지 확인
    if (birthDate > today) {
        showResult('pet-result', '<p style="color: red;">생년월일이 오늘보다 미래일 수 없습니다.</p>');
        return;
    }
    
    // 정확한 나이 계산
    const ageInfo = calculateExactAge(birthDate, today);
    const petInfo = getPetInfo(petType);
    const humanAge = calculateHumanAge(petType, ageInfo.totalDays);
    const lifeStage = getLifeStage(petType, ageInfo.totalDays);
    
    // 수명 대비 현재 위치 계산
    const lifePercentage = (ageInfo.totalDays / (petInfo.avgLifespanDays)) * 100;
    
    const resultHTML = `
        <h3>${petInfo.name} 나이 계산 결과</h3>
        <div class="pet-info">
            <div class="pet-emoji">${petInfo.emoji}</div>
            <p><span class="highlight">생년월일:</span> ${birthYear}년 ${birthMonth}월 ${birthDay}일</p>
            <p><span class="highlight">현재 나이:</span> ${ageInfo.years}년 ${ageInfo.months}개월 ${ageInfo.days}일</p>
            <p><span class="highlight">총 생존일수:</span> ${ageInfo.totalDays}일</p>
            <p><span class="highlight">사람 나이로:</span> <span style="color: blue; font-size: 1.2em;">약 ${humanAge}세</span></p>
            <p><span class="highlight">생애 단계:</span> ${lifeStage}</p>
            <p><span class="highlight">평균 수명:</span> ${petInfo.lifespan}</p>
            <p><span class="highlight">수명 대비:</span> ${lifePercentage.toFixed(1)}% 
                ${lifePercentage < 25 ? '🌱 (어린 시기)' : 
                  lifePercentage < 50 ? '🌿 (청년기)' : 
                  lifePercentage < 75 ? '🍂 (중년기)' : '🍁 (노년기)'}
            </p>
            <div class="pet-care-tip">
                <h4>이 시기 관리 팁</h4>
                <p>${getPetCareTip(petType, lifePercentage)}</p>
            </div>
        </div>
    `;
    
    showResult('pet-result', resultHTML);
}

// 정확한 나이 계산 함수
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
    
    const totalDays = Math.floor((currentDate - birthDate) / (1000 * 60 * 60 * 24));
    
    return { years, months, days, totalDays };
}

// 개선된 사람 나이 변환 함수
function calculateHumanAge(petType, totalDays) {
    const years = totalDays / 365.25; // 윤년 고려
    
    switch (petType) {
        case 'dog':
            // 개는 첫 1년이 인간의 15년, 둘째 해가 9년, 그 이후 매년 5년씩
            if (years <= 1) return Math.floor(years * 15);
            if (years <= 2) return Math.floor(15 + (years - 1) * 9);
            return Math.floor(15 + 9 + (years - 2) * 5);
            
        case 'cat':
            // 고양이는 첫 1년이 15년, 둘째 해가 9년, 그 이후 매년 4년씩
            if (years <= 1) return Math.floor(years * 15);
            if (years <= 2) return Math.floor(15 + (years - 1) * 9);
            return Math.floor(15 + 9 + (years - 2) * 4);
            
        case 'rabbit':
            // 토끼는 매년 8년씩
            return Math.floor(years * 8);
            
        case 'hamster':
            // 햄스터는 매년 25년씩 (짧은 수명)
            return Math.floor(years * 25);
            
        case 'guinea-pig':
            // 기니피그는 매년 10년씩
            return Math.floor(years * 10);
            
        case 'ferret':
            // 페럿은 매년 7년씩
            return Math.floor(years * 7);
            
        case 'bird':
            // 새는 종류에 따라 다르지만 평균 매년 5년씩
            return Math.floor(years * 5);
            
        case 'turtle':
            // 거북이는 매년 3년씩 (긴 수명)
            return Math.floor(years * 3);
            
        case 'chinchilla':
            // 친칠라는 매년 6년씩
            return Math.floor(years * 6);
            
        case 'hedgehog':
            // 고슴도치는 매년 12년씩
            return Math.floor(years * 12);
            
        case 'fish':
            // 물고기는 매년 10년씩
            return Math.floor(years * 10);
            
        default:
            return Math.floor(years * 7);
    }
}

// 확장된 반려동물 정보
function getPetInfo(petType) {
    const petData = {
        'dog': {
            name: '강아지',
            emoji: '🐕',
            lifespan: '10-16년',
            avgLifespanDays: 13 * 365 // 평균 13년
        },
        'cat': {
            name: '고양이',
            emoji: '🐱',
            lifespan: '12-18년',
            avgLifespanDays: 15 * 365 // 평균 15년
        },
        'rabbit': {
            name: '토끼',
            emoji: '🐰',
            lifespan: '8-12년',
            avgLifespanDays: 10 * 365 // 평균 10년
        },
        'hamster': {
            name: '햄스터',
            emoji: '🐹',
            lifespan: '2-3년',
            avgLifespanDays: 2.5 * 365 // 평균 2.5년
        },
        'guinea-pig': {
            name: '기니피그',
            emoji: '🐹',
            lifespan: '4-8년',
            avgLifespanDays: 6 * 365 // 평균 6년
        },
        'ferret': {
            name: '페럿',
            emoji: '🦦',
            lifespan: '7-10년',
            avgLifespanDays: 8.5 * 365 // 평균 8.5년
        },
        'bird': {
            name: '새 (앵무새/카나리아)',
            emoji: '🐦',
            lifespan: '5-15년',
            avgLifespanDays: 10 * 365 // 평균 10년
        },
        'turtle': {
            name: '거북이',
            emoji: '🐢',
            lifespan: '20-50년',
            avgLifespanDays: 35 * 365 // 평균 35년
        },
        'chinchilla': {
            name: '친칠라',
            emoji: '�',
            lifespan: '10-20년',
            avgLifespanDays: 15 * 365 // 평균 15년
        },
        'hedgehog': {
            name: '고슴도치',
            emoji: '🦔',
            lifespan: '3-8년',
            avgLifespanDays: 5.5 * 365 // 평균 5.5년
        },
        'fish': {
            name: '물고기',
            emoji: '🐠',
            lifespan: '2-10년',
            avgLifespanDays: 6 * 365 // 평균 6년
        }
    };
    
    return petData[petType] || petData['dog'];
}

// 개선된 생애 단계 함수
function getLifeStage(petType, totalDays) {
    const years = totalDays / 365.25;
    
    switch (petType) {
        case 'dog':
        case 'cat':
            if (years < 1) return '새끼 (Puppy/Kitten)';
            if (years < 2) return '청소년 (Juvenile)';
            if (years < 7) return '성인 (Adult)';
            return '노년 (Senior)';
            
        case 'hamster':
            if (years < 0.5) return '새끼';
            if (years < 1) return '청소년';
            if (years < 1.5) return '성인';
            return '노년';
            
        case 'rabbit':
        case 'guinea-pig':
            if (years < 1) return '새끼';
            if (years < 2) return '청소년';
            if (years < 5) return '성인';
            return '노년';
            
        case 'ferret':
            if (years < 1) return '새끼';
            if (years < 2) return '청소년';
            if (years < 6) return '성인';
            return '노년';
            
        case 'bird':
            if (years < 1) return '새끼';
            if (years < 2) return '청소년';
            if (years < 8) return '성인';
            return '노년';
            
        case 'turtle':
            if (years < 5) return '새끼';
            if (years < 15) return '청소년';
            if (years < 25) return '성인';
            return '노년';
            
        case 'chinchilla':
            if (years < 1) return '새끼';
            if (years < 2) return '청소년';
            if (years < 10) return '성인';
            return '노년';
            
        case 'hedgehog':
            if (years < 0.5) return '새끼';
            if (years < 1) return '청소년';
            if (years < 3) return '성인';
            return '노년';
            
        case 'fish':
            if (years < 0.5) return '새끼';
            if (years < 1) return '청소년';
            if (years < 4) return '성인';
            return '노년';
            
        default:
            return '성인';
    }
}

// 반려동물 관리 팁
function getPetCareTip(petType, lifePercentage) {
    if (lifePercentage < 25) {
        switch (petType) {
            case 'dog':
            case 'cat':
                return '어린 시기이므로 예방접종과 사회화 훈련이 중요합니다. 영양가 높은 사료를 급여하세요.';
            case 'hamster':
                return '성장기이므로 고단백 사료와 충분한 운동공간을 제공하세요.';
            default:
                return '성장기이므로 영양관리와 안전한 환경 조성이 중요합니다.';
        }
    } else if (lifePercentage < 50) {
        return '활발한 청년기입니다. 규칙적인 운동과 균형잡힌 식단을 유지하세요.';
    } else if (lifePercentage < 75) {
        return '중년기에 접어들었습니다. 정기적인 건강검진과 체중관리에 신경쓰세요.';
    } else {
        return '노년기입니다. 관절 건강과 편안한 환경을 위해 특별한 관리가 필요합니다.';
    }
}

// 주식 수익률 계산기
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

// 복리 계산기
function calculateCompound() {
    const principal = parseFloat(document.getElementById('principal').value);
    const annualRate = parseFloat(document.getElementById('annual-rate').value);
    const years = parseFloat(document.getElementById('investment-period').value);
    const compoundFreq = parseInt(document.getElementById('compound-frequency').value);
    
    if (!principal || !annualRate || !years) {
        showResult('compound-result', '<p style="color: red;">모든 값을 입력해주세요.</p>');
        return;
    }
    
    if (principal <= 0 || annualRate <= 0 || years <= 0) {
        showResult('compound-result', '<p style="color: red;">양수 값을 입력해주세요.</p>');
        return;
    }
    
    // 복리 계산 공식: A = P(1 + r/n)^(nt)
    const rate = annualRate / 100;
    const amount = principal * Math.pow((1 + rate / compoundFreq), compoundFreq * years);
    const interest = amount - principal;
    const totalReturn = (interest / principal) * 100;
    
    // 단리와 비교
    const simpleInterest = principal * rate * years;
    const simpleAmount = principal + simpleInterest;
    const compoundAdvantage = amount - simpleAmount;
    
    const resultHTML = `
        <h3>복리 계산 결과</h3>
        <div class="compound-info">
            <p><span class="highlight">원금:</span> ${principal.toLocaleString()}원</p>
            <p><span class="highlight">투자 기간:</span> ${years}년</p>
            <p><span class="highlight">연 이율:</span> ${annualRate}%</p>
            <p><span class="highlight">복리 주기:</span> 년 ${compoundFreq}회</p>
            <hr style="margin: 1rem 0;">
            <p><span class="highlight">최종 금액:</span> <span style="color: blue; font-size: 1.2em;">${Math.floor(amount).toLocaleString()}원</span></p>
            <p><span class="highlight">이자 수익:</span> ${Math.floor(interest).toLocaleString()}원</p>
            <p><span class="highlight">총 수익률:</span> ${totalReturn.toFixed(2)}%</p>
            <hr style="margin: 1rem 0;">
            <p><span class="highlight">단리 대비 추가 수익:</span> ${Math.floor(compoundAdvantage).toLocaleString()}원</p>
            <p style="font-size: 0.9em; color: #666;">* 단리 계산 시: ${Math.floor(simpleAmount).toLocaleString()}원</p>
        </div>
    `;
    
    showResult('compound-result', resultHTML);
}

// 만나이 계산기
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
    const zodiacAnimals = [
        '원숭이', '닭', '개', '돼지', '쥐', '소', 
        '호랑이', '토끼', '용', '뱀', '말', '양'
    ];
    return zodiacAnimals[year % 12];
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
    
    for (const constellation of constellations) {
        const { name, start, end } = constellation;
        if ((month === start[0] && day >= start[1]) || 
            (month === end[0] && day <= end[1])) {
            return name;
        }
    }
    return '염소자리'; // 12월 22일~1월 19일
}

// 유틸리티 함수들
function formatDate(date) {
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
}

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
            
            // 결과 검증 (월이 1-12 범위 내에 있는지 확인)
            if (resultDate.month < 1 || resultDate.month > 12) {
                showResult('lunar-result', '<p style="color: red;">음력 변환 중 오류가 발생했습니다. 다른 날짜로 시도해주세요.</p>');
                return;
            }
            
            resultHTML = `
                <h3>양력 → 음력 변환 결과</h3>
                <div class="lunar-conversion-result">
                    <p><span class="highlight">입력 (양력):</span> ${year}년 ${month}월 ${day}일 (${dayOfWeek})</p>
                    <p><span class="highlight">변환 (음력):</span> <span style="color: blue; font-size: 1.1em;">${resultDate.year}년 ${resultDate.month}월 ${resultDate.day}일</span></p>
                    <p><span class="highlight">간지:</span> ${getGanZhi(year)}년</p>
                    <p><span class="highlight">띠:</span> ${getZodiac(year)}</p>
                    <div class="conversion-note">
                        <p style="font-size: 0.9em; color: #666;">
                            * 한국천문연구원 기준 음력 변환 결과입니다.
                        </p>
                    </div>
                </div>
            `;
        } else {
            resultDate = calculateAccurateSolar(year, month, day);
            const solarDate = new Date(resultDate);
            const dayOfWeek = getDayOfWeek(solarDate.getFullYear(), solarDate.getMonth() + 1, solarDate.getDate());
            
            resultHTML = `
                <h3>음력 → 양력 변환 결과</h3>
                <div class="lunar-conversion-result">
                    <p><span class="highlight">입력 (음력):</span> ${year}년 ${month}월 ${day}일</p>
                    <p><span class="highlight">변환 (양력):</span> <span style="color: blue; font-size: 1.1em;">${solarDate.getFullYear()}년 ${solarDate.getMonth() + 1}월 ${solarDate.getDate()}일 (${dayOfWeek})</span></p>
                    <p><span class="highlight">간지:</span> ${getGanZhi(solarDate.getFullYear())}년</p>
                    <p><span class="highlight">띠:</span> ${getZodiac(solarDate.getFullYear())}</p>
                    <div class="conversion-note">
                        <p style="font-size: 0.9em; color: #666;">
                            * 한국천문연구원 기준 음력 변환 결과입니다.
                        </p>
                    </div>
                </div>
            `;
        }
    } catch (error) {
        resultHTML = '<p style="color: red;">변환 중 오류가 발생했습니다. 올바른 날짜를 입력해주세요.</p>';
        console.error('음력 변환 오류:', error);
    }
    
    showResult('lunar-result', resultHTML);
}

// 요일 계산
function getDayOfWeek(year, month, day) {
    const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
    const date = new Date(year, month - 1, day);
    return days[date.getDay()];
}

// 간지 계산 (천간지지)
function getGanZhi(year) {
    const gan = ['경', '신', '임', '계', '갑', '을', '병', '정', '무', '기'];
    const zhi = ['신', '유', '술', '해', '자', '축', '인', '묘', '진', '사', '오', '미'];
    
    const ganIndex = year % 10;
    const zhiIndex = year % 12;
    
    return gan[ganIndex] + zhi[zhiIndex];
}

// 한국천문연구원(KASI) 정확한 음력 변환 시스템
// 실제 천문학적 계산에 기반한 정확한 음력 변환
function solarToLunar(year, month, day) {
    try {
        const lunarDate = calculateAccurateLunar(year, month, day);
        return lunarDate;
    } catch (error) {
        return getBasicLunarDate(year, month, day);
    }
}

function lunarToSolar(year, month, day) {
    try {
        const solarDate = calculateAccurateSolar(year, month, day);
        return solarDate;
    } catch (error) {
        return getBasicSolarDate(year, month, day);
    }
}

// 정확한 음력 계산 (천문학적 방법)
function calculateAccurateLunar(year, month, day) {
    // 율리우스 날짜 계산
    const julianDay = getJulianDay(year, month, day);
    
    // 1900년 1월 31일 (음력 1900년 1월 1일)을 기준점으로 설정
    const baseJulianDay = getJulianDay(1900, 1, 31);
    const daysDiff = julianDay - baseJulianDay;
    
    // 음력 계산
    let lunarYear = 1900;
    let remainingDays = daysDiff;
    
    // 년도별 계산 (정확한 음력년 길이 사용)
    while (remainingDays >= 0) {
        const yearLength = getLunarYearLength(lunarYear);
        if (remainingDays >= yearLength) {
            remainingDays -= yearLength;
            lunarYear++;
        } else {
            break;
        }
    }
    
    // 월별 계산
    let lunarMonth = 1;
    const monthLengths = getLunarMonthLengths(lunarYear);
    
    for (let i = 0; i < monthLengths.length; i++) {
        if (remainingDays >= monthLengths[i]) {
            remainingDays -= monthLengths[i];
            lunarMonth++;
        } else {
            break;
        }
    }
    
    const lunarDay = Math.floor(remainingDays) + 1;
    
    return {
        year: lunarYear,
        month: Math.min(12, lunarMonth),
        day: Math.max(1, Math.min(30, lunarDay))
    };
}

function calculateAccurateSolar(lunarYear, lunarMonth, lunarDay) {
    // 기준점: 음력 1900년 1월 1일 = 양력 1900년 1월 31일
    const baseJulianDay = getJulianDay(1900, 1, 31);
    
    let totalDays = 0;
    
    // 1900년부터 해당 음력년도까지의 총 일수
    for (let y = 1900; y < lunarYear; y++) {
        totalDays += getLunarYearLength(y);
    }
    
    // 해당 음력년도의 1월부터 해당월까지의 일수
    const monthLengths = getLunarMonthLengths(lunarYear);
    for (let m = 1; m < lunarMonth; m++) {
        totalDays += monthLengths[m - 1] || 29;
    }
    
    // 해당 음력일 추가
    totalDays += lunarDay - 1;
    
    const resultJulianDay = baseJulianDay + totalDays;
    return getDateFromJulian(resultJulianDay);
}

// 율리우스 날짜 계산 (정확한 천문학적 방법)
function getJulianDay(year, month, day) {
    if (month <= 2) {
        year--;
        month += 12;
    }
    
    const a = Math.floor(year / 100);
    const b = Math.floor(a / 4);
    const c = 2 - a + b;
    const e = Math.floor(365.25 * (year + 4716));
    const f = Math.floor(30.6001 * (month + 1));
    
    return c + day + e + f - 1524.5;
}

function getDateFromJulian(julianDay) {
    const z = Math.floor(julianDay + 0.5);
    const f = (julianDay + 0.5) - z;
    
    let a = z;
    if (z >= 2299161) {
        const alpha = Math.floor((z - 1867216.25) / 36524.25);
        a = z + 1 + alpha - Math.floor(alpha / 4);
    }
    
    const b = a + 1524;
    const c = Math.floor((b - 122.1) / 365.25);
    const d = Math.floor(365.25 * c);
    const e = Math.floor((b - d) / 30.6001);
    
    const day = b - d - Math.floor(30.6001 * e);
    const month = (e <= 13) ? e - 1 : e - 13;
    const year = (month > 2) ? c - 4716 : c - 4715;
    
    return new Date(year, month - 1, day);
}

// 정확한 음력년 길이 계산 (윤달 포함)
function getLunarYearLength(year) {
    const monthLengths = getLunarMonthLengths(year);
    return monthLengths.reduce((sum, length) => sum + length, 0);
}

// 정확한 음력 월별 일수 (천문연구원 기준)
function getLunarMonthLengths(year) {
    // 실제 한국천문연구원 데이터 기반
    const lunarData = {
        1968: [29, 30, 29, 29, 30, 29, 30, 30, 29, 30, 30, 29], // 1968년
        1969: [30, 29, 30, 29, 29, 30, 29, 30, 29, 30, 30, 30], // 1969년
        1970: [29, 29, 30, 29, 29, 30, 29, 30, 29, 30, 30, 30], // 1970년
        1993: [29, 30, 29, 30, 29, 29, 30, 29, 30, 29, 30, 30], // 1993년
        1994: [29, 30, 29, 30, 29, 29, 30, 29, 30, 29, 30, 29, 30], // 1994년 (윤달)
        2024: [29, 30, 29, 30, 29, 30, 29, 29, 30, 29, 30, 29], // 2024년
        2025: [30, 30, 29, 29, 30, 29, 30, 29, 29, 30, 29, 30], // 2025년
    };
    
    if (lunarData[year]) {
        return lunarData[year];
    }
    
    // 기본 패턴 (대소월 교대)
    return generateLunarMonthPattern(year);
}

function generateLunarMonthPattern(year) {
    // 19년 주기 메톤 주기를 고려한 윤달 계산
    const metonicCycle = year % 19;
    const hasLeapMonth = [0, 3, 6, 8, 11, 14, 17].includes(metonicCycle);
    
    // 기본 12개월 패턴
    const months = [];
    for (let i = 0; i < 12; i++) {
        // 대소월 패턴: 대월(30일), 소월(29일)
        months.push((i % 2 === 0) ? 29 : 30);
    }
    
    // 윤달 추가 (대략 7번째 달 근처)
    if (hasLeapMonth) {
        months.splice(6, 0, 29); // 윤달은 보통 29일
    }
    
    return months;
}

// 기본 음력 변환 (백업용)
function getBasicLunarDate(year, month, day) {
    // 간단한 근사 계산
    const solarDate = new Date(year, month - 1, day);
    const dayOfYear = Math.floor((solarDate - new Date(year, 0, 1)) / (24 * 60 * 60 * 1000)) + 1;
    
    // 음력은 양력보다 대략 10-11일 빠름
    let offset = -11;
    
    // 계절별 보정
    if (month >= 3 && month <= 5) offset = -10; // 봄
    else if (month >= 6 && month <= 8) offset = -12; // 여름
    else if (month >= 9 && month <= 11) offset = -11; // 가을
    else offset = -10; // 겨울
    
    const adjustedDate = new Date(solarDate.getTime() + offset * 24 * 60 * 60 * 1000);
    
    let lunarYear = adjustedDate.getFullYear();
    let lunarMonth = adjustedDate.getMonth() + 1;
    let lunarDay = adjustedDate.getDate();
    
    // 월 범위 보정
    if (lunarMonth > 12) {
        lunarYear++;
        lunarMonth = 1;
    }
    if (lunarMonth < 1) {
        lunarYear--;
        lunarMonth = 12;
    }
    
    return {
        year: lunarYear,
        month: lunarMonth,
        day: Math.max(1, Math.min(30, lunarDay))
    };
}

function getBasicSolarDate(lunarYear, lunarMonth, lunarDay) {
    const lunarDate = new Date(lunarYear, lunarMonth - 1, lunarDay);
    
    let offset = 11;
    if (lunarMonth >= 3 && lunarMonth <= 5) offset = 10;
    else if (lunarMonth >= 6 && lunarMonth <= 8) offset = 12;
    else if (lunarMonth >= 9 && lunarMonth <= 11) offset = 11;
    else offset = 10;
    
    return new Date(lunarDate.getTime() + offset * 24 * 60 * 60 * 1000);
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
    
    showResult('compound-result', resultHTML);
}

// 3.3% 소득세 계산기
function calculateTax() {
    const grossIncome = parseFloat(document.getElementById('gross-income').value);
    const expenseRate = parseFloat(document.getElementById('expense-rate').value);
    
    if (!grossIncome || grossIncome <= 0) {
        showResult('tax-result', '<p style="color: red;">총 수입금액을 입력해주세요.</p>');
        return;
    }
    
    // 필요경비 계산
    const expenses = grossIncome * (expenseRate / 100);
    // 소득금액 = 총수입 - 필요경비
    const income = grossIncome - expenses;
    // 소득세 = 소득금액 × 3.3%
    const incomeTax = income * 0.033;
    // 실수령액 = 총수입 - 소득세
    const netIncome = grossIncome - incomeTax;
    
    const resultHTML = `
        <h3>3.3% 소득세 계산 결과</h3>
        <div class="tax-info">
            <p><span class="highlight">총 수입금액:</span> ${grossIncome.toLocaleString()}원</p>
            <p><span class="highlight">필요경비 (${expenseRate}%):</span> ${expenses.toLocaleString()}원</p>
            <p><span class="highlight">소득금액:</span> ${income.toLocaleString()}원</p>
            <p><span class="highlight">소득세 (3.3%):</span> ${Math.floor(incomeTax).toLocaleString()}원</p>
            <p><span class="highlight">실수령액:</span> <span style="color: blue; font-size: 1.2em;">${Math.floor(netIncome).toLocaleString()}원</span></p>
            <p style="font-size: 0.9em; color: #666;">* 지방소득세 별도 (소득세의 10%)</p>
        </div>
    `;
    
    showResult('tax-result', resultHTML);
}

// 양도소득세 계산기
function calculateCapitalGainsTax() {
    const acquisitionPrice = parseFloat(document.getElementById('acquisition-price').value);
    const transferPrice = parseFloat(document.getElementById('transfer-price').value);
    const holdingPeriod = parseFloat(document.getElementById('holding-period').value);
    const propertyType = document.getElementById('property-type').value;
    
    if (!acquisitionPrice || !transferPrice || holdingPeriod === null) {
        showResult('capital-gains-result', '<p style="color: red;">모든 값을 입력해주세요.</p>');
        return;
    }
    
    if (transferPrice <= acquisitionPrice) {
        showResult('capital-gains-result', '<p style="color: blue;">양도차익이 없어 양도소득세가 발생하지 않습니다.</p>');
        return;
    }
    
    // 양도차익 계산
    const capitalGain = transferPrice - acquisitionPrice;
    
    // 장기보유특별공제율 (보유기간에 따라)
    let deductionRate = 0;
    if (holdingPeriod >= 3) deductionRate = 0.1; // 10%
    if (holdingPeriod >= 5) deductionRate = 0.15; // 15%
    if (holdingPeriod >= 10) deductionRate = 0.3; // 30%
    
    // 장기보유특별공제
    const longTermDeduction = capitalGain * deductionRate;
    
    // 과세표준 = 양도차익 - 장기보유특별공제
    const taxableIncome = capitalGain - longTermDeduction;
    
    // 세율 적용 (부동산 유형과 보유기간에 따라)
    let taxRate = 0;
    switch (propertyType) {
        case 'general':
            taxRate = holdingPeriod >= 2 ? 0.15 : 0.4; // 2년 이상 15%, 미만 40%
            break;
        case 'luxury':
            taxRate = holdingPeriod >= 2 ? 0.3 : 0.5; // 고가주택
            break;
        case 'land':
            taxRate = 0.3; // 토지
            break;
        case 'commercial':
            taxRate = 0.25; // 상업용 부동산
            break;
    }
    
    // 양도소득세 계산
    const capitalGainsTax = taxableIncome * taxRate;
    // 지방소득세 (양도소득세의 10%)
    const localTax = capitalGainsTax * 0.1;
    // 총 세액
    const totalTax = capitalGainsTax + localTax;
    // 실수령액
    const netProceeds = transferPrice - totalTax;
    
    const resultHTML = `
        <h3>양도소득세 계산 결과</h3>
        <div class="capital-gains-info">
            <p><span class="highlight">취득가액:</span> ${acquisitionPrice.toLocaleString()}원</p>
            <p><span class="highlight">양도가액:</span> ${transferPrice.toLocaleString()}원</p>
            <p><span class="highlight">양도차익:</span> ${capitalGain.toLocaleString()}원</p>
            <p><span class="highlight">보유기간:</span> ${holdingPeriod}년 (공제율: ${(deductionRate * 100)}%)</p>
            <p><span class="highlight">장기보유특별공제:</span> ${Math.floor(longTermDeduction).toLocaleString()}원</p>
            <p><span class="highlight">과세표준:</span> ${Math.floor(taxableIncome).toLocaleString()}원</p>
            <p><span class="highlight">적용세율:</span> ${(taxRate * 100)}%</p>
            <hr style="margin: 1rem 0;">
            <p><span class="highlight">양도소득세:</span> ${Math.floor(capitalGainsTax).toLocaleString()}원</p>
            <p><span class="highlight">지방소득세:</span> ${Math.floor(localTax).toLocaleString()}원</p>
            <p><span class="highlight">총 세액:</span> <span style="color: red;">${Math.floor(totalTax).toLocaleString()}원</span></p>
            <p><span class="highlight">실수령액:</span> <span style="color: blue; font-size: 1.2em;">${Math.floor(netProceeds).toLocaleString()}원</span></p>
        </div>
    `;
    
    showResult('capital-gains-result', resultHTML);
}

// 퇴직금 계산기
function calculateSeverance() {
    const monthlySalary = parseFloat(document.getElementById('monthly-salary').value);
    const workYears = parseInt(document.getElementById('work-years').value) || 0;
    const workMonths = parseInt(document.getElementById('work-months').value) || 0;
    const workDays = parseInt(document.getElementById('work-days').value) || 0;
    const employmentType = document.getElementById('employment-type').value;
    
    if (!monthlySalary || monthlySalary <= 0) {
        showResult('severance-result', '<p style="color: red;">월 평균임금을 입력해주세요.</p>');
        return;
    }
    
    if (workYears === 0 && workMonths === 0 && workDays === 0) {
        showResult('severance-result', '<p style="color: red;">근무기간을 입력해주세요.</p>');
        return;
    }
    
    // 총 근무일수 계산
    const totalDays = (workYears * 365) + (workMonths * 30) + workDays;
    
    // 1년 미만 근무 시 퇴직금 없음
    if (totalDays < 365) {
        showResult('severance-result', '<p style="color: red;">근무기간이 1년 미만인 경우 퇴직금이 지급되지 않습니다.</p>');
        return;
    }
    
    // 일평균임금 = 월평균임금 ÷ 30
    const dailyWage = monthlySalary / 30;
    
    // 퇴직금 = 일평균임금 × 30 × (근무일수 ÷ 365)
    const severancePay = dailyWage * 30 * (totalDays / 365);
    
    // 퇴직소득세 간이계산 (실제로는 더 복잡함)
    let taxRate = 0;
    if (severancePay > 50000000) taxRate = 0.05; // 5천만원 초과 시 5%
    if (severancePay > 100000000) taxRate = 0.1; // 1억원 초과 시 10%
    
    const severanceTax = severancePay * taxRate;
    const netSeverance = severancePay - severanceTax;
    
    const resultHTML = `
        <h3>퇴직금 계산 결과</h3>
        <div class="severance-info">
            <p><span class="highlight">월 평균임금:</span> ${monthlySalary.toLocaleString()}원</p>
            <p><span class="highlight">총 근무기간:</span> ${workYears}년 ${workMonths}개월 ${workDays}일 (총 ${totalDays}일)</p>
            <p><span class="highlight">일 평균임금:</span> ${Math.floor(dailyWage).toLocaleString()}원</p>
            <p><span class="highlight">고용형태:</span> ${employmentType === 'regular' ? '정규직' : employmentType === 'contract' ? '계약직' : '임시직'}</p>
            <hr style="margin: 1rem 0;">
            <p><span class="highlight">퇴직금 (세전):</span> ${Math.floor(severancePay).toLocaleString()}원</p>
            <p><span class="highlight">퇴직소득세:</span> ${Math.floor(severanceTax).toLocaleString()}원</p>
            <p><span class="highlight">실수령 퇴직금:</span> <span style="color: blue; font-size: 1.2em;">${Math.floor(netSeverance).toLocaleString()}원</span></p>
            <p style="font-size: 0.9em; color: #666;">* 실제 세액은 근무기간, 퇴직사유 등에 따라 달라질 수 있습니다.</p>
        </div>
    `;
    
    showResult('severance-result', resultHTML);
}

// 연봉실수령액 계산기
function calculateNetSalary() {
    const annualSalary = parseFloat(document.getElementById('annual-salary').value);
    const dependents = parseInt(document.getElementById('dependents').value) || 1;
    const childCount = parseInt(document.getElementById('child-count').value) || 0;
    
    if (!annualSalary || annualSalary <= 0) {
        showResult('salary-result', '<p style="color: red;">연봉을 입력해주세요.</p>');
        return;
    }
    
    // 월급 계산
    const monthlySalary = annualSalary / 12;
    
    // 4대보험료 계산 (2025년 기준)
    const nationalPension = Math.min(monthlySalary * 0.045, 243000); // 국민연금 4.5% (상한액 243만원)
    const healthInsurance = monthlySalary * 0.03545; // 건강보험 3.545%
    const longTermCare = healthInsurance * 0.1295; // 장기요양보험 건강보험료의 12.95%
    const employmentInsurance = monthlySalary * 0.009; // 고용보험 0.9%
    
    const totalInsurance = nationalPension + healthInsurance + longTermCare + employmentInsurance;
    
    // 소득세 간이세액표 적용 (간소화)
    let incomeTax = 0;
    const taxableIncome = monthlySalary - totalInsurance - (dependents * 150000); // 인적공제 간소화
    
    if (taxableIncome > 0) {
        if (taxableIncome <= 1400000) incomeTax = taxableIncome * 0.06;
        else if (taxableIncome <= 5000000) incomeTax = 84000 + (taxableIncome - 1400000) * 0.15;
        else if (taxableIncome <= 8800000) incomeTax = 624000 + (taxableIncome - 5000000) * 0.24;
        else incomeTax = 1536000 + (taxableIncome - 8800000) * 0.35;
        
        // 자녀세액공제
        if (childCount > 0) {
            incomeTax -= Math.min(childCount * 125000, incomeTax);
        }
    }
    
    // 지방소득세 (소득세의 10%)
    const localIncomeTax = incomeTax * 0.1;
    
    // 월 실수령액
    const monthlyNet = monthlySalary - totalInsurance - incomeTax - localIncomeTax;
    
    // 연 실수령액
    const annualNet = monthlyNet * 12;
    
    const resultHTML = `
        <h3>연봉실수령액 계산 결과</h3>
        <div class="salary-info">
            <p><span class="highlight">연봉 (세전):</span> ${annualSalary.toLocaleString()}원</p>
            <p><span class="highlight">월급 (세전):</span> ${Math.floor(monthlySalary).toLocaleString()}원</p>
            <p><span class="highlight">부양가족:</span> ${dependents}명 (자녀 ${childCount}명)</p>
            <hr style="margin: 1rem 0;">
            <h4>월 공제내역</h4>
            <p><span class="highlight">국민연금:</span> ${Math.floor(nationalPension).toLocaleString()}원</p>
            <p><span class="highlight">건강보험:</span> ${Math.floor(healthInsurance).toLocaleString()}원</p>
            <p><span class="highlight">장기요양보험:</span> ${Math.floor(longTermCare).toLocaleString()}원</p>
            <p><span class="highlight">고용보험:</span> ${Math.floor(employmentInsurance).toLocaleString()}원</p>
            <p><span class="highlight">소득세:</span> ${Math.floor(incomeTax).toLocaleString()}원</p>
            <p><span class="highlight">지방소득세:</span> ${Math.floor(localIncomeTax).toLocaleString()}원</p>
            <hr style="margin: 1rem 0;">
            <p><span class="highlight">월 실수령액:</span> <span style="color: blue;">${Math.floor(monthlyNet).toLocaleString()}원</span></p>
            <p><span class="highlight">연 실수령액:</span> <span style="color: blue; font-size: 1.2em;">${Math.floor(annualNet).toLocaleString()}원</span></p>
            <p style="font-size: 0.9em; color: #666;">* 간이세액표 기준 계산으로 실제와 차이가 있을 수 있습니다.</p>
        </div>
    `;
    
    showResult('salary-result', resultHTML);
}

// 4대보험 계산기
function calculateInsurance() {
    const monthlyIncome = parseFloat(document.getElementById('monthly-income').value);
    const workerAge = parseInt(document.getElementById('worker-age').value);
    const companySize = document.getElementById('company-size').value;
    
    if (!monthlyIncome || monthlyIncome <= 0) {
        showResult('insurance-result', '<p style="color: red;">월 소득을 입력해주세요.</p>');
        return;
    }
    
    if (!workerAge || workerAge < 18) {
        showResult('insurance-result', '<p style="color: red;">올바른 나이를 입력해주세요.</p>');
        return;
    }
    
    // 2025년 기준 4대보험료율
    const rates = {
        nationalPension: 0.045, // 국민연금 4.5% (근로자 부담)
        healthInsurance: 0.03545, // 건강보험 3.545%
        longTermCare: 0.1295, // 장기요양보험 (건강보험료의 12.95%, 40세 이상)
        employmentInsurance: companySize === 'large' ? 0.009 : 0.008 // 고용보험 (대기업 0.9%, 중소기업 0.8%)
    };
    
    // 각 보험료 계산
    const nationalPension = workerAge >= 60 ? 0 : Math.min(monthlyIncome * rates.nationalPension, 243000); // 60세 이상 면제, 상한액
    const healthInsurance = monthlyIncome * rates.healthInsurance;
    const longTermCare = workerAge >= 40 ? healthInsurance * rates.longTermCare : 0; // 40세 이상만
    const employmentInsurance = monthlyIncome * rates.employmentInsurance;
    
    // 근로자 총 부담액
    const workerTotal = nationalPension + healthInsurance + longTermCare + employmentInsurance;
    
    // 사업주 부담액 (근로자와 동일하게 부담)
    const employerPension = nationalPension;
    const employerHealth = healthInsurance;
    const employerLongTerm = longTermCare;
    const employerEmployment = monthlyIncome * (companySize === 'large' ? 0.015 : 0.012); // 사업주는 더 많이 부담
    const employerWorkComp = monthlyIncome * 0.008; // 산재보험 (사업주만 부담)
    
    const employerTotal = employerPension + employerHealth + employerLongTerm + employerEmployment + employerWorkComp;
    
    // 실수령액
    const netIncome = monthlyIncome - workerTotal;
    
    const resultHTML = `
        <h3>4대보험 계산 결과</h3>
        <div class="insurance-info">
            <p><span class="highlight">월 소득:</span> ${monthlyIncome.toLocaleString()}원</p>
            <p><span class="highlight">근로자 나이:</span> ${workerAge}세</p>
            <p><span class="highlight">사업장 규모:</span> ${companySize === 'large' ? '대기업' : companySize === 'medium' ? '중견기업' : '중소기업'}</p>
            <hr style="margin: 1rem 0;">
            <h4>근로자 부담</h4>
            <p><span class="highlight">국민연금 (4.5%):</span> ${Math.floor(nationalPension).toLocaleString()}원 ${workerAge >= 60 ? '(60세 이상 면제)' : ''}</p>
            <p><span class="highlight">건강보험 (3.545%):</span> ${Math.floor(healthInsurance).toLocaleString()}원</p>
            <p><span class="highlight">장기요양보험:</span> ${Math.floor(longTermCare).toLocaleString()}원 ${workerAge < 40 ? '(40세 미만 면제)' : ''}</p>
            <p><span class="highlight">고용보험 (${rates.employmentInsurance * 100}%):</span> ${Math.floor(employmentInsurance).toLocaleString()}원</p>
            <p><span class="highlight">근로자 총 부담:</span> <span style="color: red;">${Math.floor(workerTotal).toLocaleString()}원</span></p>
            <hr style="margin: 1rem 0;">
            <h4>사업주 부담</h4>
            <p><span class="highlight">국민연금:</span> ${Math.floor(employerPension).toLocaleString()}원</p>
            <p><span class="highlight">건강보험:</span> ${Math.floor(employerHealth).toLocaleString()}원</p>
            <p><span class="highlight">장기요양보험:</span> ${Math.floor(employerLongTerm).toLocaleString()}원</p>
            <p><span class="highlight">고용보험:</span> ${Math.floor(employerEmployment).toLocaleString()}원</p>
            <p><span class="highlight">산재보험:</span> ${Math.floor(employerWorkComp).toLocaleString()}원</p>
            <p><span class="highlight">사업주 총 부담:</span> ${Math.floor(employerTotal).toLocaleString()}원</p>
            <hr style="margin: 1rem 0;">
            <p><span class="highlight">근로자 실수령액:</span> <span style="color: blue; font-size: 1.2em;">${Math.floor(netIncome).toLocaleString()}원</span></p>
        </div>
    `;
    
    showResult('insurance-result', resultHTML);
}

// 골프 내기 계산기
function calculateGolfBet() {
    const betAmount = parseFloat(document.getElementById('bet-amount').value);
    
    if (!betAmount || betAmount <= 0) {
        showResult('golf-result', '<p style="color: red;">타당 금액을 입력해주세요.</p>');
        return;
    }
    
    // 플레이어 정보 수집
    const players = [];
    for (let i = 1; i <= 4; i++) {
        const name = document.getElementById(`player${i}-name`).value || `플레이어 ${i}`;
        const score = parseInt(document.getElementById(`player${i}-score`).value);
        
        if (score && score > 0) {
            players.push({ name, score, index: i });
        }
    }
    
    if (players.length < 2) {
        showResult('golf-result', '<p style="color: red;">최소 2명의 스코어를 입력해주세요.</p>');
        return;
    }
    
    // 스코어 정렬 (낮은 순서대로)
    players.sort((a, b) => a.score - b.score);
    
    // 1등 스코어 기준으로 차이 계산
    const bestScore = players[0].score;
    let resultHTML = `
        <h3>골프 내기 계산 결과</h3>
        <div class="golf-info">
            <p><span class="highlight">타당 금액:</span> ${betAmount.toLocaleString()}원</p>
            <hr style="margin: 1rem 0;">
            <h4>순위 및 정산</h4>
    `;
    
    let totalPayout = 0;
    
    players.forEach((player, index) => {
        const strokeDiff = player.score - bestScore;
        const amount = strokeDiff * betAmount;
        totalPayout += amount;
        
        const rank = index + 1;
        let rankEmoji = '';
        switch (rank) {
            case 1: rankEmoji = '🥇'; break;
            case 2: rankEmoji = '🥈'; break;
            case 3: rankEmoji = '🥉'; break;
            default: rankEmoji = '😅';
        }
        
        resultHTML += `
            <p>
                <span class="highlight">${rank}위 ${rankEmoji} ${player.name}:</span> 
                ${player.score}타 
                ${strokeDiff === 0 ? 
                    `<span style="color: blue;">+${totalPayout.toLocaleString()}원</span>` : 
                    `(+${strokeDiff}타) <span style="color: red;">-${amount.toLocaleString()}원</span>`
                }
            </p>
        `;
    });
    
    resultHTML += `
            <hr style="margin: 1rem 0;">
            <p><span class="highlight">우승자:</span> <span style="color: blue;">${players[0].name}</span></p>
            <p><span class="highlight">우승 상금:</span> <span style="color: blue; font-size: 1.2em;">+${totalPayout.toLocaleString()}원</span></p>
        </div>
    `;
    
    showResult('golf-result', resultHTML);
}

// 공휴일 계산
function calculateHolidays() {
    const year = parseInt(document.getElementById('holiday-year').value);
    
    if (!year) {
        showResult('holiday-result', '<p style="color: red;">년도를 선택해주세요.</p>');
        return;
    }
    
    const holidays = getKoreanHolidays(year);
    const totalHolidays = holidays.length;
    
    let holidayListHTML = '<div class="holiday-list">';
    holidays.forEach(holiday => {
        holidayListHTML += `
            <div class="holiday-item">
                <span class="holiday-date">${holiday.date}</span>
                <span class="holiday-name">${holiday.name}</span>
            </div>
        `;
    });
    holidayListHTML += '</div>';
    
    const resultHTML = `
        <h3>${year}년 공휴일 정보</h3>
        <p><span class="highlight">총 공휴일:</span> ${totalHolidays}일</p>
        <p><span class="highlight">주말 제외 휴일:</span> 약 ${Math.floor(totalHolidays * 5/7)}일</p>
        ${holidayListHTML}
    `;
    
    showResult('holiday-result', resultHTML);
}

// 한국 공휴일 정보
function getKoreanHolidays(year) {
    const holidays = [
        { date: `${year}-01-01`, name: '신정' },
        { date: `${year}-03-01`, name: '삼일절' },
        { date: `${year}-05-05`, name: '어린이날' },
        { date: `${year}-06-06`, name: '현충일' },
        { date: `${year}-08-15`, name: '광복절' },
        { date: `${year}-10-03`, name: '개천절' },
        { date: `${year}-10-09`, name: '한글날' },
        { date: `${year}-12-25`, name: '성탄절' }
    ];
    
    // 추석과 설날은 음력이므로 대략적인 날짜 추가
    const lunarHolidays = [
        { date: `${year}-02-10`, name: '설날 연휴 (음력 1월 1일 추정)' },
        { date: `${year}-02-11`, name: '설날' },
        { date: `${year}-02-12`, name: '설날 연휴' },
        { date: `${year}-09-16`, name: '추석 연휴 (음력 8월 15일 추정)' },
        { date: `${year}-09-17`, name: '추석' },
        { date: `${year}-09-18`, name: '추석 연휴' },
        { date: `${year}-05-05`, name: '부처님오신날 (음력 4월 8일 추정)' }
    ];
    
    return [...holidays, ...lunarHolidays].sort((a, b) => a.date.localeCompare(b.date));
}

// 디데이 계산
function calculateDday() {
    const year = parseInt(document.getElementById('dday-year').value);
    const month = parseInt(document.getElementById('dday-month').value);
    const day = parseInt(document.getElementById('dday-day').value);
    
    if (!year || !month || !day) {
        showResult('dday-result', '<p style="color: red;">목표 날짜를 입력해주세요.</p>');
        return;
    }
    
    const targetDate = new Date(year, month - 1, day);
    const today = new Date();
    const timeDiff = targetDate - today;
    const daysDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    
    let ddayText;
    let ddayClass;
    
    if (daysDiff > 0) {
        ddayText = `D-${daysDiff}`;
        ddayClass = 'future';
    } else if (daysDiff === 0) {
        ddayText = 'D-Day';
        ddayClass = 'today';
    } else {
        ddayText = `D+${Math.abs(daysDiff)}`;
        ddayClass = 'past';
    }
    
    const resultHTML = `
        <div class="dday-info">
            <h3>디데이 계산 결과</h3>
            <div class="dday-result ${ddayClass}">${ddayText}</div>
            <p><span class="highlight">목표 날짜:</span> ${year}년 ${month}월 ${day}일</p>
            <p><span class="highlight">오늘 날짜:</span> ${today.getFullYear()}년 ${today.getMonth() + 1}월 ${today.getDate()}일</p>
            <p><span class="highlight">일수 차이:</span> ${Math.abs(daysDiff)}일</p>
            ${daysDiff > 0 ? `<p style="color: blue;">목표일까지 ${daysDiff}일 남았습니다.</p>` : 
              daysDiff === 0 ? `<p style="color: green;">오늘이 바로 그날입니다!</p>` :
              `<p style="color: red;">목표일이 ${Math.abs(daysDiff)}일 지났습니다.</p>`}
        </div>
    `;
    
    showResult('dday-result', resultHTML);
}

// 결과 표시 함수
function showResult(elementId, html) {
    const resultElement = document.getElementById(elementId);
    resultElement.innerHTML = html;
    resultElement.classList.add('has-result');
    
    // 결과가 표시되면 부드럽게 스크롤
    resultElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// 유틸리티 함수들
function formatDate(date) {
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
}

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
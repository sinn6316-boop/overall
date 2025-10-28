// 반려동물 나이 계산기 모듈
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
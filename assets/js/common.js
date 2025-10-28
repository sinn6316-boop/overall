// 공통 함수들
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
    populateEnlistYearOptions();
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

// 입대일 계산기용 년도 옵션 생성
function populateEnlistYearOptions() {
    const currentYear = new Date().getFullYear();
    const enlistYearSelect = document.getElementById('enlist-year');
    
    if (enlistYearSelect) {
        enlistYearSelect.innerHTML = '<option value="">년도</option>';
        for (let year = currentYear + 2; year >= currentYear - 10; year--) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year + '년';
            enlistYearSelect.appendChild(option);
        }
    }
}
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
        'hourlyrate': 'hourly-rate-calculator',
        'interest': 'interest-calculator',
        'tax': 'tax-calculator',
        'capitalgains': 'capital-gains-tax',
        'severance': 'severance-calculator',
        'salary': 'salary-calculator',
        'insurance': 'insurance-calculator',
        'golf': 'golf-calculator',
        'holiday': 'holiday-calculator',
        'dday': 'dday-calculator',
        'military': 'military-calculator'
    };
    
    const targetId = typeMap[type] || type + '-calculator';
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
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

// 유틸리티 함수들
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

function formatDate(date) {
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
}

function formatNumber(num) {
    return num.toLocaleString();
}
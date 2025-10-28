// 세금 관련 계산기들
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

function calculateSeverance() {
    const monthlySalary = parseFloat(document.getElementById('monthly-salary').value);
    const workYears = parseInt(document.getElementById('work-years').value) || 0;
    const workMonths = parseInt(document.getElementById('work-months').value) || 0;
    const workDays = parseInt(document.getElementById('work-days').value) || 0;
    const employmentType = document.getElementById('employment-type').value;
    
    if (!monthlySalary || (workYears === 0 && workMonths === 0 && workDays === 0)) {
        showResult('severance-result', '<p style="color: red;">월 평균임금과 근무기간을 입력해주세요.</p>');
        return;
    }
    
    // 총 근무일수 계산
    const totalDays = (workYears * 365) + (workMonths * 30) + workDays;
    const totalYears = totalDays / 365;
    
    if (totalYears < 1) {
        showResult('severance-result', '<p style="color: red;">근무기간은 1년 이상이어야 합니다.</p>');
        return;
    }
    
    // 퇴직금 = 평균임금 × 30일 × 근속년수
    const averageDailyWage = (monthlySalary * 3) / 90; // 최근 3개월 평균임금의 일당
    let severancePay = averageDailyWage * 30 * totalYears;
    
    // 고용형태별 조정
    if (employmentType === 'contract') {
        severancePay *= 0.8; // 계약직 80%
    } else if (employmentType === 'temporary') {
        severancePay *= 0.6; // 임시직 60%
    }
    
    const workPeriodText = `${workYears}년 ${workMonths}개월 ${workDays}일`;
    const employmentTypeText = employmentType === 'regular' ? '정규직' : employmentType === 'contract' ? '계약직' : '임시직';
    
    const resultHTML = `
        <h3>퇴직금 계산 결과</h3>
        <p><span class="highlight">월급:</span> ${monthlySalary.toLocaleString()}원</p>
        <p><span class="highlight">근무기간:</span> ${workPeriodText} (총 ${totalYears.toFixed(2)}년)</p>
        <p><span class="highlight">고용형태:</span> ${employmentTypeText}</p>
        <p><span class="highlight">평균임금(일):</span> ${averageDailyWage.toLocaleString()}원</p>
        <p><span class="highlight">퇴직금:</span> <span style="color: blue;">${Math.round(severancePay).toLocaleString()}원</span></p>
        <div class="severance-note">
            <p style="font-size: 0.9em; color: #666;">
                * 근로기준법에 따른 기본 퇴직금 계산입니다.
            </p>
        </div>
    `;
    
    showResult('severance-result', resultHTML);
}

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
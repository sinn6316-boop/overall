// 시간 계산기 모듈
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
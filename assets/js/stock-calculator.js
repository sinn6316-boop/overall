// 주식 수익률 계산기 모듈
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
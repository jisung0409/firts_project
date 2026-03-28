// 초기 로드 시 버튼 이모지 설정
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    const btn = document.getElementById('theme-toggle-btn');
    if (savedTheme === 'light') {
        btn.textContent = '🌙';
    } else {
        btn.textContent = '☀️';
    }
});

// 테마 (다크/라이트 모드) 전환 기능
function toggleTheme() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const btn = document.getElementById('theme-toggle-btn');
    
    if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
        btn.textContent = '☀️';
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        btn.textContent = '🌙';
    }
}

function generateMultipleGames() {
    const container = document.getElementById('result-container');
    const includeBonus = document.getElementById('bonusToggle').checked;
    
    container.innerHTML = ''; // 기존 결과 지우기

    for (let i = 1; i <= 5; i++) {
        const numbers = new Set();
        const totalToPick = includeBonus ? 7 : 6;
        
        // 중복되지 않는 숫자 추출
        while(numbers.size < totalToPick) {
            const randomNum = Math.floor(Math.random() * 45) + 1;
            numbers.add(randomNum);
        }

        const numArr = Array.from(numbers);
        
        // 앞의 6개는 기본 번호 (오름차순 정렬)
        const mainNumbers = numArr.slice(0, 6).sort((a, b) => a - b);
        
        // 7번째 번호가 있다면 보너스 번호로 사용
        const bonusNumber = includeBonus ? numArr[6] : null;

        // 지연 시간을 줘서 순차적으로 나타나는 애니메이션 효과 부여
        setTimeout(() => {
            renderGameRow(i, mainNumbers, bonusNumber, container);
        }, (i - 1) * 200);
    }
}

function renderGameRow(gameIndex, mainNumbers, bonusNumber, container) {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'game-row';

    // 게임 라벨 (예: 게임 1)
    const label = document.createElement('div');
    label.className = 'game-label';
    label.textContent = `게임 ${gameIndex}`;
    rowDiv.appendChild(label);

    // 공들을 담을 컨테이너
    const ballsContainer = document.createElement('div');
    ballsContainer.className = 'balls-container';

    // 메인 번호 6개 렌더링
    mainNumbers.forEach((num, index) => {
        const ball = createBall(num, false);
        ball.style.animationDelay = `${index * 0.08}s`;
        ballsContainer.appendChild(ball);
    });

    // 보너스 번호 렌더링
    if (bonusNumber !== null) {
        const plusSign = document.createElement('span');
        plusSign.className = 'plus-sign';
        plusSign.textContent = '+';
        plusSign.style.animationDelay = '0.48s';
        ballsContainer.appendChild(plusSign);

        const bBall = createBall(bonusNumber, true);
        bBall.style.animationDelay = '0.56s';
        ballsContainer.appendChild(bBall);
    }

    rowDiv.appendChild(ballsContainer);
    container.appendChild(rowDiv);
}

function createBall(num, isBonus) {
    const ball = document.createElement('div');
    ball.className = 'ball';
    if (isBonus) ball.classList.add('bonus-ball');
    ball.textContent = num;

    // 동행복권 기준 색상 클래스
    if (num <= 10) ball.classList.add('color-1');
    else if (num <= 20) ball.classList.add('color-2');
    else if (num <= 30) ball.classList.add('color-3');
    else if (num <= 40) ball.classList.add('color-4');
    else ball.classList.add('color-5');

    return ball;
}

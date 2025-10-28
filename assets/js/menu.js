// 반응형 메뉴 기능
function toggleMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const menuCategories = document.querySelector('.menu-categories');
    
    menuToggle.classList.toggle('active');
    menuCategories.classList.toggle('active');
}

function toggleCategory(categoryName) {
    const submenu = document.getElementById(categoryName + '-submenu');
    const categoryBtn = submenu.previousElementSibling;
    
    // 모든 서브메뉴 닫기
    document.querySelectorAll('.category-submenu').forEach(menu => {
        if (menu !== submenu) {
            menu.classList.remove('active');
            menu.previousElementSibling.classList.remove('active');
        }
    });
    
    // 현재 서브메뉴 토글
    submenu.classList.toggle('active');
    categoryBtn.classList.toggle('active');
}

// 외부 클릭 시 메뉴 닫기
document.addEventListener('click', function(event) {
    const navMenu = document.querySelector('.nav-menu');
    if (!navMenu.contains(event.target)) {
        document.querySelectorAll('.category-submenu').forEach(menu => {
            menu.classList.remove('active');
            menu.previousElementSibling.classList.remove('active');
        });
    }
});

// 기존 showCalculator 함수를 확장하여 메뉴 닫기 기능 추가
const originalShowCalculator = window.showCalculator;
window.showCalculator = function(type) {
    // 기존 기능 실행
    if (originalShowCalculator) {
        originalShowCalculator(type);
    }
    
    // 모바일에서 메뉴 닫기
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const menuCategories = document.querySelector('.menu-categories');
    if (menuToggle && menuToggle.classList.contains('active')) {
        menuToggle.classList.remove('active');
        menuCategories.classList.remove('active');
        
        // 모든 서브메뉴 닫기
        document.querySelectorAll('.category-submenu').forEach(menu => {
            menu.classList.remove('active');
            menu.previousElementSibling.classList.remove('active');
        });
    }
};
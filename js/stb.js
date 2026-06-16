function toggleBook(book) {
    const wrapper = document.querySelector(".magazine-wrapper");
    const overlay = document.getElementById("overlay");
    const overlayContent = document.getElementById("overlayContent");

    wrapper.classList.add("pause");

    const rect = book.getBoundingClientRect();
    const centerX = window.innerWidth / 2 - rect.left - rect.width / 2;
    const centerY = window.innerHeight / 2 - rect.top - rect.height / 2;

    book.style.transform = `translate(${centerX}px, ${centerY}px)`;
    book.style.zIndex = "9998";

    setTimeout(() => {
        const content = book.querySelector(".book-content");
        overlayContent.innerHTML = content.innerHTML;
        overlay.classList.add("active");

        book.style.transform = "";
        book.style.zIndex = "";
    }, 1000);
}

function closeOverlay(event) {
    if (event.target.id === "overlay") {
        const overlay = document.getElementById("overlay");
        const wrapper = document.querySelector(".magazine-wrapper");
        overlay.classList.remove("active");
        wrapper.classList.remove("pause");
    }
}

/* 2층 스크롤 등장 */
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(item => {
        const top = item.getBoundingClientRect().top;
        const trigger = window.innerHeight - 100;
        if (top < trigger) {
            item.classList.add("active");
        }
    });
});

/* (위쪽 기존 북 토글 및 오버레이 코드는 그대로 두세요) */

// 2층 타임라인 아이템(.reveal)과 3층 진로 목표 섹션(.closing-reveal)을 모두 가져옵니다.
const scrollElements = document.querySelectorAll(".reveal, .closing-reveal");

window.addEventListener("scroll", () => {
    scrollElements.forEach(item => {
        // 각 요소의 상단 위치 계산
        const top = item.getBoundingClientRect().top;
        
        // 브라우저 화면 창 높이에서 150px 정도 여유를 둡니다 (등장 타이밍 조절)
        const trigger = window.innerHeight - 150; 
        
        // 스크롤이 해당 위치에 도달하면 active 클래스 추가
        if (top < trigger) {
            item.classList.add("active");
        }
    });
});

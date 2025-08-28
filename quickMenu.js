$(function() {
    const btnToggle = $("#quickMenuToggle");
    const openText = $("#quickMenuOpen");
    const closeText = $("#quickMenuClose");
    const menuList = $("#menuList");
    const items = menuList.find("li");
    
    const wrapWidth = menuList.width();
    const wrapHeight = menuList.height();
    
    const itemSize = 70;
    const radius = wrapWidth / 2 - itemSize / 2; // 반지름 = 컨테이너 반지름 - 아이템 반지름
    const centerX = wrapWidth / 2;
    const centerY = wrapHeight / 2;
    const total = items.length;

    let currentRotation = 0;
    let lastRotation = 0;

    // 토글 버튼 클릭 시 메뉴 보이기/숨기기
    btnToggle.on("click", function() {
        if (menuList.hasClass("active")) {
            // 닫기
            menuList.removeClass("active");
            openText.show();
            closeText.hide();
        } else {
            // 열기
            menuList.addClass("active");
            openText.hide();
            closeText.show();
        }
    });

    // 원형 배치
    items.each(function(i) {
        const angle = (i / total) * (2 * Math.PI) - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle) - itemSize / 2;
        const y = centerY + radius * Math.sin(angle) - itemSize / 2;
        const deg = (angle * 180 / Math.PI); // 각도를 deg로 변환

        $(this).css({
            position: "absolute",
            width: itemSize + "px",
            height: itemSize + "px",
            left: x + "px",
            top: y + "px"
        }).attr("data-base-angle", deg); // li의 기본 각도 저장
    });

    // 회전
    const mc = new Hammer(menuList.get(0));
    mc.get("pan").set({ direction: Hammer.DIRECTION_ALL });

    mc.on("panstart", function() {
        lastRotation = currentRotation;
    });

    mc.on("panmove", function(ev) {
        currentRotation = lastRotation + ev.deltaX * 0.3;

        items.each(function() {
            const baseAngle = $(this).data("base-angle");   
            const angle = (baseAngle + currentRotation) * Math.PI / 180;
            const deg = baseAngle + currentRotation;

            const x = centerX + radius * Math.cos(angle) - itemSize / 2;
            const y = centerY + radius * Math.sin(angle) - itemSize / 2;

            $(this).css({
                left: x + "px",
                top: y + "px",
                transform: "rotate(" + deg + "deg)"
            });

            // 내부 텍스트는 역방향 보정
            $(this).find("a").css({
                transform: "rotate(" + (-deg) + "deg)"
            });
        });
    });

    mc.on("panend", function() {
        lastRotation = currentRotation;
    });
}); //END: $(function(){})

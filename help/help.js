// 앱 안의 도움말 창(iframe)에서 열리면 위쪽 이동 막대를 숨긴다 (창의 탭과 겹침)
if (window.self !== window.top) document.documentElement.classList.add("embedded");

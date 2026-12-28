// 내용은 전부 index.html 에 정적으로 들어 있습니다.
// 이 파일은 (1) 경력 연수 자동 계산 (2) 페이지 번호·진행 표시 (3) 키보드/버튼으로 한 장씩 넘기기만 담당합니다.
// 스크립트가 꺼져 있어도 모든 내용은 스크롤만으로 볼 수 있습니다.

// ===== Career Length =====
// 시작 연월(data-career-start)부터 오늘까지를 매번 계산해 수동으로 고칠 필요가 없게 한다.
function renderCareerLength() {
  document.querySelectorAll(".js-career").forEach(function (el) {
    var start = (el.dataset.careerStart || "").split("-");
    var startYear = parseInt(start[0], 10);
    var startMonth = parseInt(start[1], 10);
    if (!startYear || !startMonth) return;

    var now = new Date();
    // 시작한 달을 1개월째로 포함해 센다(이력서 표기 관행과 동일).
    var months = (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth) + 1;
    if (months < 1) return;

    var years = Math.floor(months / 12);
    var rest = months % 12;
    el.textContent = years ? years + "년" + (rest ? " " + rest + "개월" : "") : rest + "개월";
  });
}

document.addEventListener("DOMContentLoaded", function () {
  renderCareerLength();

  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var navLinks = document.querySelectorAll("nav a");
  var header = document.getElementById("header");
  var pager = document.querySelector(".pager");
  var pagerNow = document.getElementById("pagerNow");
  var prevBtn = document.querySelector('.pager-btn[data-go="-1"]');
  var nextBtn = document.querySelector('.pager-btn[data-go="1"]');
  // 좁은 화면에서는 슬라이드가 아니라 일반 문서처럼 흐르므로 키 넘김을 끈다(style.css 의 기준과 동일).
  var deck = window.matchMedia("(min-width: 901px)");
  var current = 0;

  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  document.getElementById("pagerTotal").textContent = pad(slides.length);
  pager.hidden = false;

  function setCurrent(index) {
    current = index;
    pagerNow.textContent = pad(index + 1);
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === slides.length - 1;
    header.style.setProperty("--progress", (index + 1) / slides.length);

    var section = slides[index].dataset.nav;
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.dataset.nav === section);
    });
  }

  function go(index) {
    index = Math.max(0, Math.min(slides.length - 1, index));
    slides[index].scrollIntoView();
  }

  // 화면 한가운데를 지나는 슬라이드를 현재 장으로 본다.
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) setCurrent(slides.indexOf(entry.target));
    });
  }, { rootMargin: "-50% 0px -50% 0px" });
  slides.forEach(function (slide) { observer.observe(slide); });
  setCurrent(0);

  prevBtn.addEventListener("click", function () { go(current - 1); });
  nextBtn.addEventListener("click", function () { go(current + 1); });

  document.addEventListener("keydown", function (e) {
    if (!deck.matches || e.altKey || e.ctrlKey || e.metaKey) return;
    var tag = e.target.tagName;
    var onControl = tag === "A" || tag === "BUTTON";
    var step = 0;

    switch (e.key) {
      case "ArrowDown": case "ArrowRight": case "PageDown": step = 1; break;
      case "ArrowUp": case "ArrowLeft": case "PageUp": step = -1; break;
      case " ": if (!onControl) step = e.shiftKey ? -1 : 1; break;
      case "Home": e.preventDefault(); go(0); return;
      case "End": e.preventDefault(); go(slides.length - 1); return;
    }
    if (!step) return;
    e.preventDefault();
    go(current + step);
  });
});

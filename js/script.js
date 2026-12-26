/* ==========================================================
   校园风采 · 全站共用交互脚本（原生 JavaScript）
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

  document.documentElement.classList.add("js");

  /* ---------- 1. 导航滚动状态 ---------- */
  var header = document.querySelector(".site-header");

  function onScrollHeader() {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", onScrollHeader);
  onScrollHeader();

  /* ---------- 2. 首页横幅轮播 ---------- */
  var hero = document.getElementById("hero");

  if (hero) {
    var slides = hero.querySelectorAll(".hero-slide");
    var dotsBox = document.getElementById("heroDots");
    var prevBtn = document.getElementById("heroPrev");
    var nextBtn = document.getElementById("heroNext");
    var current = 0;
    var timer = null;
    var interval = 3500;

    slides.forEach(function (_, index) {
      var dot = document.createElement("button");
      dot.setAttribute("aria-label", "切换到第 " + (index + 1) + " 张");
      dot.addEventListener("click", function () {
        goTo(index);
        restartTimer();
      });
      dotsBox.appendChild(dot);
    });

    var dots = dotsBox.querySelectorAll("button");

    function goTo(index) {
      slides[current].classList.remove("active");
      dots[current].classList.remove("active");
      current = (index + slides.length) % slides.length;
      slides[current].classList.add("active");
      dots[current].classList.add("active");
    }

    function next() {
      goTo(current + 1);
    }

    function startTimer() {
      timer = setInterval(next, interval);
    }

    function restartTimer() {
      clearInterval(timer);
      startTimer();
    }

    prevBtn.addEventListener("click", function () {
      goTo(current - 1);
      restartTimer();
    });

    nextBtn.addEventListener("click", function () {
      goTo(current + 1);
      restartTimer();
    });

    hero.addEventListener("mouseenter", function () {
      clearInterval(timer);
    });

    hero.addEventListener("mouseleave", function () {
      startTimer();
    });

    dots[0].classList.add("active");
    startTimer();
  }

  /* ---------- 3. 滚动入场动画 ---------- */
  var revealItems = document.querySelectorAll(".reveal");

  revealItems.forEach(function (item) {
    var siblings = item.parentElement.querySelectorAll(":scope > .reveal");
    var order = Array.prototype.indexOf.call(siblings, item);
    item.style.transitionDelay = order * 0.12 + "s";
  });

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }

  /* ---------- 4. 数据统计计数 ---------- */
  var nums = document.querySelectorAll(".stat-num");

  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var duration = 1600;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) {
        startTime = timestamp;
      }
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }

  if (nums.length && "IntersectionObserver" in window) {
    var numObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    nums.forEach(function (el) {
      numObserver.observe(el);
    });
  } else {
    nums.forEach(function (el) {
      el.textContent = el.getAttribute("data-count");
    });
  }

  /* ---------- 5. 返回顶部 ---------- */
  var backTop = document.getElementById("backTop");

  function onScrollTop() {
    if (window.scrollY > 300) {
      backTop.classList.add("show");
    } else {
      backTop.classList.remove("show");
    }
  }

  window.addEventListener("scroll", onScrollTop);
  onScrollTop();

  backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 6. 留言表单 ---------- */
  var form = document.getElementById("messageForm");

  if (form) {
    var tip = document.getElementById("formTip");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("visitorName").value.trim();
      var message = document.getElementById("visitorMessage").value.trim();

      if (!name || !message) {
        tip.style.color = "#e05252";
        tip.textContent = "请填写姓名和留言内容后再提交。";
        return;
      }

      tip.style.color = "#1fb6c9";
      tip.textContent = "留言提交成功，感谢你的反馈！";
      form.reset();
    });
  }

  /* ---------- 7. 页脚年份 ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});

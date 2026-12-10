/* =====================================
   OFFMODE MAIN SCRIPT
   ES5 COMPATIBLE
===================================== */

(function () {

    "use strict";


    /* =====================================
       1. COMMON ELEMENT
    ===================================== */

    function getElement(id) {

        return document.getElementById(id);

    }


    /* =====================================
       2. MAIN FORM
    ===================================== */

    function submitMain(gubun, data) {

        var main = document.forms["main"];

        if (!main) {

            alert("요청 폼을 찾을 수 없습니다.");

            return;

        }

        var inputs = main.querySelectorAll(
            'input[type="hidden"]'
        );

        for (var i = 0; i < inputs.length; i++) {

            if (inputs[i].name !== "t_csrfToken") {

                inputs[i].value = "";

            }

        }

        main.t_gubun.value = gubun;

        if (data) {

            for (var key in data) {

                if (data.hasOwnProperty(key)) {

                    var field = main.elements[key];

                    if (field) {

                        field.value = data[key];

                    }

                }

            }

        }

        main.method = "post";

        main.submit();

    }


    /* =====================================
       3. MODAL OPEN
    ===================================== */

    function openModal(id) {

        closeAllModals();

        var modal = getElement(id);

        if (!modal) {

            return;

        }

        modal.classList.remove("hidden");

        document.body.style.overflowY = "hidden";

    }


    /* =====================================
       4. MODAL CLOSE
    ===================================== */

    function closeModal(id) {

        var modal = getElement(id);

        if (modal) {

            modal.classList.add("hidden");

        }

        document.body.style.overflowY = "";

    }


    function closeAllModals() {

        var modals = document.querySelectorAll(
            ".modal"
        );

        for (var i = 0; i < modals.length; i++) {

            modals[i].classList.add("hidden");

        }

        document.body.style.overflowY = "";

    }


    /* =====================================
       5. SECTION NAVIGATION
    ===================================== */

    function moveToSection(id, smooth) {

        var section = getElement(id);

        if (!section) {

            return;

        }

        closeAllModals();

        var top = section.getBoundingClientRect().top
            + window.pageYOffset;

        try {

            window.scrollTo({

                top: top,

                behavior: smooth ? "smooth" : "auto"

            });

        } catch (error) {

            window.scrollTo(0, top);

        }

    }


    function initNavigation() {

        var links = document.querySelectorAll(
            'a[href^="#"]'
        );

        for (var i = 0; i < links.length; i++) {

            links[i].addEventListener(

                "click",

                function (event) {

                    var href = this.getAttribute("href");

                    if (!href || href === "#") {

                        return;

                    }

                    var target = href.substring(1);

                    if (!getElement(target)) {

                        return;

                    }

                    event.preventDefault();

                    moveToSection(target, true);

                }

            );

        }

    }


    /* =====================================
       6. MODAL EVENT
    ===================================== */

    function initModalEvents() {

        var closeButtons = document.querySelectorAll(
            "[data-close]"
        );

        for (var i = 0; i < closeButtons.length; i++) {

            closeButtons[i].addEventListener(

                "click",

                function () {

                    closeModal(
                        this.getAttribute("data-close")
                    );

                }

            );

        }

        var modals = document.querySelectorAll(
            ".modal"
        );

        for (var j = 0; j < modals.length; j++) {

            modals[j].addEventListener(

                "click",

                function (event) {

                    if (event.target === this) {

                        closeModal(this.id);

                    }

                }

            );

        }

        document.addEventListener(

            "keydown",

            function (event) {

                if (event.keyCode === 27) {

                    closeAllModals();

                }

            }

        );

    }


    /* =====================================
       7. SCRAMBLE TEXT
       INDEPENDENT INFINITE LOOP
    ===================================== */

    function randomTime(min, max) {

        return Math.floor(
            Math.random() * (max - min + 1)
        ) + min;

    }


    function scrambleText(element, original) {

        if (element.getAttribute("data-running") === "true") {

            return;

        }

        var characters =
            "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

        var scrambleSpeed = randomTime(40, 80);

        var scrambleDuration = randomTime(1200, 2800);

        var pauseDuration = randomTime(300, 1200);

        var startTime = new Date().getTime();

        element.setAttribute("data-running", "true");


        var timer = setInterval(function () {

            var elapsed =
                new Date().getTime() - startTime;

            var progress = Math.min(
                elapsed / scrambleDuration,
                1
            );

            var iteration = Math.floor(
                original.length * progress
            );

            var result = "";


            /* SCRAMBLE CHARACTER */

            for (var i = 0; i < original.length; i++) {

                if (original.charAt(i) === " ") {

                    result += " ";

                } else if (i < iteration) {

                    result += original.charAt(i);

                } else {

                    result += characters.charAt(

                        Math.floor(
                            Math.random() * characters.length
                        )

                    );

                }

            }

            element.textContent = result;


            /* SCRAMBLE COMPLETE */

            if (progress >= 1) {

                clearInterval(timer);

                element.textContent = original;


                /* INDEPENDENT RESTART */

                setTimeout(function () {

                    element.setAttribute(
                        "data-running",
                        "false"
                    );

                    scrambleText(element, original);

                }, pauseDuration);

            }

        }, scrambleSpeed);

    }


    /* =====================================
       SCRAMBLE START DELAY
    ===================================== */

    function startScramble(element, index) {

        if (element.getAttribute("data-scramble-started")
            === "true") {

            return;

        }

        var original = element.getAttribute("data-text")
            || element.textContent;

        if (!original) {

            return;

        }

        element.setAttribute(
            "data-scramble-started",
            "true"
        );

        var startDelay =
            (index * 400) + randomTime(0, 300);


        setTimeout(function () {

            scrambleText(element, original);

        }, startDelay);

    }


    /* =====================================
       SCRAMBLE INITIALIZE
    ===================================== */

    function initScramble() {

        var elements = document.querySelectorAll(
            ".scramble"
        );

        for (var i = 0; i < elements.length; i++) {

            startScramble(elements[i], i);

        }

    }


    /* =====================================
       8. SERVER STATE
    ===================================== */

    function getServerState(name) {

        var state = getElement("serverState");

        if (!state) {

            return "";

        }

        return state.getAttribute(
            "data-" + name
        ) || "";

    }


    function restoreServerState() {

        var section = getServerState("section");

        var modal = getServerState("modal");

        if (section) {

            moveToSection(section, false);

        }

        if (modal) {

            openModal(modal);

        }

    }


    /* =====================================
       9. LOGIN STATE
    ===================================== */

    function isLogin() {

        var role = getServerState("role");

        return role === "MEMBER"
            || role === "MANAGER";

    }


    function isManager() {

        return getServerState("role") === "MANAGER";

    }


    /* =====================================
       10. GLOBAL FUNCTIONS
    ===================================== */

    window.OFFMODE = {

        getElement: getElement,

        submitMain: submitMain,

        openModal: openModal,

        closeModal: closeModal,

        closeAllModals: closeAllModals,

        moveToSection: moveToSection,

        getServerState: getServerState,

        isLogin: isLogin,

        isManager: isManager

    };


    /* =====================================
       11. INITIALIZE
    ===================================== */

    document.addEventListener(

        "DOMContentLoaded",

        function () {

            initNavigation();

            initModalEvents();

            initScramble();

            restoreServerState();

        }

    );

})();
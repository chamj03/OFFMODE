/* =====================================
   OFFMODE — CAPS LOCK DETECTION
   ES5 COMPATIBLE
===================================== */

(function () {

    "use strict";

    if (window.OFFMODE_CAPS_INITIALIZED) {

        return;
    }

    window.OFFMODE_CAPS_INITIALIZED = true;


    /* =====================================
       01. WARNING ELEMENT
    ===================================== */

    function getWarning(input) {

        var warningId =
            input.id + "CapsWarning";

        var warning =
            document.getElementById(warningId);

        if (!warning) {

            warning =
                document.createElement("p");

            warning.id =
                warningId;

            warning.className =
                "caps-lock-warning hidden";

            warning.textContent =
                "Caps Lock이 켜져 있습니다.";

            warning.setAttribute(

                "aria-live",

                "polite"

            );

            input.parentNode.insertBefore(

                warning,

                input.nextSibling

            );
        }

        return warning;
    }


    /* =====================================
       02. CAPS LOCK CHECK
    ===================================== */

    function checkCapsLock(event) {

        var input =
            event.currentTarget;

        var warning =
            getWarning(input);

        if (typeof event.getModifierState
                !== "function") {

            return;
        }

        if (event.getModifierState("CapsLock")) {

            warning.classList.remove("hidden");

        } else {

            warning.classList.add("hidden");
        }
    }


    /* =====================================
       03. HIDE WARNING
    ===================================== */

    function hideWarning(event) {

        var warning =
            getWarning(event.currentTarget);

        warning.classList.add("hidden");
    }


    /* =====================================
       04. INITIALIZE
    ===================================== */

    function initialize() {

        var inputs =
            document.querySelectorAll(
                'input[type="password"]'
            );

        var i;

        for (i = 0; i < inputs.length; i++) {

            if (!inputs[i].id) {

                inputs[i].id =
                    "offmodePassword" + i;
            }

            getWarning(inputs[i]);

            inputs[i].addEventListener(

                "keydown",

                checkCapsLock

            );

            inputs[i].addEventListener(

                "keyup",

                checkCapsLock

            );

            inputs[i].addEventListener(

                "blur",

                hideWarning

            );
        }
    }


    /* =====================================
       05. START
    ===================================== */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialize

        );

    } else {

        initialize();
    }

}());
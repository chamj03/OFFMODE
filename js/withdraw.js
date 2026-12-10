/* =====================================
   OFFMODE — MEMBER WITHDRAW
   ES5 COMPATIBLE
===================================== */

(function () {

    "use strict";

    if (window.OFFMODE_WITHDRAW_INITIALIZED) {

        return;
    }

    window.OFFMODE_WITHDRAW_INITIALIZED = true;


    /* =====================================
       01. COMMON
    ===================================== */

    function getElement(id) {

        return document.getElementById(id);
    }


    function getApp() {

        return window.OFFMODE;
    }


    /* =====================================
       02. CLEAR FORM
    ===================================== */

    function clearForm() {

        var password =
            getElement("withdrawPw");

        var confirm =
            getElement("withdrawConfirm");

        var warning =
            getElement("withdrawPwCapsWarning");

        if (password) {

            password.value = "";
        }

        if (confirm) {

            confirm.checked = false;
        }

        if (warning) {

            warning.classList.add("hidden");
        }
    }


    /* =====================================
       03. OPEN WITHDRAW MODAL
    ===================================== */

    function openWithdraw() {

        var app = getApp();

        if (!app) {

            return;
        }

        if (!app.isLogin()) {

            alert("로그인이 필요합니다.");

            app.openModal("loginModal");

            return;
        }

        if (app.isManager()) {

            alert(
                "관리자 계정은 탈퇴할 수 없습니다."
            );

            return;
        }

        clearForm();

        app.openModal("withdrawModal");
    }


    /* =====================================
       04. MEMBER WITHDRAW
    ===================================== */

    function submitWithdraw(event) {

        event.preventDefault();

        var app = getApp();

        var password =
            getElement("withdrawPw");

        var confirm =
            getElement("withdrawConfirm");

        if (!app || !password || !confirm) {

            return;
        }

        if (!app.isLogin() || app.isManager()) {

            alert(
                "회원 탈퇴 권한이 없습니다."
            );

            return;
        }

        if (password.value.length === 0) {

            alert(
                "현재 비밀번호를 입력해 주세요."
            );

            password.focus();

            return;
        }

        if (!confirm.checked) {

            alert(
                "회원 탈퇴에 동의해 주세요."
            );

            return;
        }

        if (!window.confirm(

            "정말 회원 탈퇴하시겠습니까?\n"
            + "탈퇴한 계정은 복구할 수 없습니다."

        )) {

            return;
        }

        app.submitMain("memberWithdraw", {

            t_memberPw: password.value,

            t_withdrawConfirm: "Y"

        });
    }


    /* =====================================
       05. INITIALIZE
    ===================================== */

    function initialize() {

        var openButton =
            getElement("withdrawOpen");

        var cancelButton =
            getElement("withdrawCancel");

        var form =
            getElement("withdrawForm");

        if (openButton) {

            openButton.addEventListener(

                "click",

                openWithdraw

            );
        }

        if (cancelButton) {

            cancelButton.addEventListener(

                "click",

                function () {

                    clearForm();

                    var app = getApp();

                    if (app) {

                        app.submitMain(
                            "memberInfo", {}
                        );
                    }
                }

            );
        }

        if (form) {

            form.addEventListener(

                "submit",

                submitWithdraw

            );
        }
    }


    /* =====================================
       06. START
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
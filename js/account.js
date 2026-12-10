/* =====================================
   OFFMODE ACCOUNT SCRIPT
   ES5 COMPATIBLE
===================================== */
(function () {
    "use strict";
    /* =====================================
       01. 중복 실행 방지
    ===================================== */
    if (window.OFFMODE_ACCOUNT_INITIALIZED) {
        return;
    }
    window.OFFMODE_ACCOUNT_INITIALIZED = true;
    function initialize() {
        var app = window.OFFMODE;
        if (!app) {
            window.OFFMODE_ACCOUNT_INITIALIZED = false;
            return;
        }
        var uploading = false;
        var currentFileInput = null;
        /* =====================================
           02. COMMON
        ===================================== */
        function getElement(id) {
            return document.getElementById(id);
        }
        function getValue(id) {
            var element = getElement(id);
            return element ? element.value : "";
        }
        function bind(id, eventName, handler) {
            var element = getElement(id);
            if (element) {
                element.addEventListener(eventName, handler);
            }
        }
        /* =====================================
           03. LOGIN MODAL
        ===================================== */
        bind("loginOpen", "click", function () {
            app.openModal("loginModal");
        });
        /* =====================================
           04. SIGNUP MODAL
        ===================================== */
        bind("signupOpen", "click", function () {
            app.openModal("signupModal");
        });
        bind("loginBack", "click", function () {
            app.openModal("loginModal");
        });
        /* =====================================
           05. LOGIN
        ===================================== */
        bind("loginForm", "submit", function (event) {
            event.preventDefault();
            var memberId = getValue("loginId").trim();
            var memberPw = getValue("loginPw");
            if (!memberId || !memberPw) {
                alert("아이디와 비밀번호를 입력해 주세요.");
                return;
            }
            if (memberId.length > 20 || memberPw.length > 128) {
                alert("아이디 또는 비밀번호를 확인해 주세요.");
                return;
            }
            app.submitMain("memberLogin", {
                t_memberId: memberId,
                t_memberPw: memberPw
            });
        });
        /* =====================================
           06. CHECK MEMBER ID
        ===================================== */
        bind("checkIdBtn", "click", function () {
            var memberId = getValue("signupId").trim();
            var pattern = /^[a-zA-Z0-9_]{4,20}$/;
            if (!pattern.test(memberId)) {
                alert("아이디는 영문, 숫자, 밑줄을 사용하여 4~20자로 입력해 주세요.");
                return;
            }
            app.submitMain("memberCheckId", {
                t_memberId: memberId
            });
        });
        /* =====================================
           07. SIGNUP
        ===================================== */
        bind("signupForm", "submit", function (event) {
            event.preventDefault();
            var memberId = getValue("signupId").trim();
            var memberName = getValue("signupName").trim();
            var memberEmail = getValue("signupEmail").trim();
            var memberPw = getValue("signupPw");
            var memberPwCheck = getValue("signupPwCheck");
            var pattern = /^[a-zA-Z0-9_]{4,20}$/;
            var emailPattern = /^[a-zA-Z0-9_%+\-]+(\.[a-zA-Z0-9_%+\-]+)*@[a-zA-Z0-9]([a-zA-Z0-9\-]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9\-]*[a-zA-Z0-9])?)+$/;
            // 아이디 확인
            if (!pattern.test(memberId)) {
                alert("아이디는 영문, 숫자, 밑줄을 사용하여 4~20자로 입력해 주세요.");
                return;
            }
            // 이름 확인
            if (!memberName || memberName.length > 30) {
                alert("이름은 1~30자로 입력해 주세요.");
                return;
            }
            // 이메일 필수 입력 확인
            if (!memberEmail) {
                alert("이메일을 입력해 주세요.");
                var emailInput = getElement("signupEmail");
                if (emailInput) {
                    emailInput.focus();
                }
                return;
            }
            // 이메일 길이 확인
            if (memberEmail.length > 254) {
                alert("이메일은 254자 이하로 입력해 주세요.");
                return;
            }
            // 이메일 형식 확인
            if (!emailPattern.test(memberEmail)) {
                alert("올바른 이메일 주소를 입력해 주세요.");
                var invalidEmailInput = getElement("signupEmail");
                if (invalidEmailInput) {
                    invalidEmailInput.focus();
                }
                return;
            }
            // 비밀번호 확인
            if (memberPw.length < 8 || memberPw.length > 128) {
                alert("비밀번호는 8~128자로 입력해 주세요.");
                return;
            }
            // 비밀번호 일치 확인
            if (memberPw !== memberPwCheck) {
                alert("비밀번호가 일치하지 않습니다.");
                return;
            }
            // 회원가입 요청
            app.submitMain("memberSave", {
                t_memberId: memberId,
                t_memberName: memberName,
                t_memberEmail: memberEmail,
                t_memberPw: memberPw,
                t_memberPwCheck: memberPwCheck
            });
        });
        /* =====================================
           08. LOGOUT
        ===================================== */
        bind("logoutBtn", "click", function () {
            if (!confirm("로그아웃하시겠습니까?")) {
                return;
            }
            app.submitMain("memberLogout");
        });
        /* =====================================
           09. MY PAGE
        ===================================== */
        bind("mypageOpen", "click", function () {
            if (!app.isLogin()) {
                app.openModal("loginModal");
                return;
            }
            app.submitMain("memberInfo");
        });
        /* =====================================
           11. MOODBOARD LIKE
        ===================================== */
        var likeButtons = document.querySelectorAll(".like-btn");
        var i;
        for (i = 0; i < likeButtons.length; i++) {
            likeButtons[i].addEventListener("click", function (event) {
                event.preventDefault();
                // 로그인 확인
                if (!app.isLogin()) {
                    alert("로그인 후 이용해 주세요.");
                    app.openModal("loginModal");
                    return;
                }
                // 관리자 좋아요 제한
                if (app.isManager()) {
                    alert("일반 회원만 이용할 수 있습니다.");
                    return;
                }
                // 이미지 번호 확인
                var imageNo = this.getAttribute("data-image-no");
                if (!imageNo) {
                    alert("이미지 정보를 확인해 주세요.");
                    return;
                }
                // 좋아요 요청
                app.submitMain("moodboardLike", {
                    t_imageNo: imageNo
                });
            });
        }
        /* =====================================
           12. MANAGER IMAGE UPLOAD
        ===================================== */
        // 기존 파일 선택 요소 제거
        var oldImageUpload = getElement("imageUpload");
        if (oldImageUpload && oldImageUpload.parentNode) {
            oldImageUpload.parentNode.removeChild(oldImageUpload);
        }
        /* =====================================
           12-1. 파일 선택 요소 정리
        ===================================== */
        function removeFileInput() {
            if (currentFileInput) {
                currentFileInput.onchange = null;
                if (currentFileInput.parentNode) {
                    currentFileInput.parentNode.removeChild(currentFileInput);
                }
                currentFileInput = null;
            }
        }
        /* =====================================
           12-2. HIDDEN FIELD
        ===================================== */
        function addHiddenField(form, name, value) {
            var input = document.createElement("input");
            input.type = "hidden";
            input.name = name;
            input.value = value;
            form.appendChild(input);
        }
        /* =====================================
           12-3. IMAGE UPLOAD
        ===================================== */
        function uploadImage(fileInput, action, imageNo) {
            if (uploading) {
                return;
            }
            // 관리자 권한 확인
            if (!app.isManager()) {
                alert("관리자 권한이 필요합니다.");
                removeFileInput();
                return;
            }
            // 요청 명령 확인
            if (action !== "moodboardSave" && action !== "moodboardUpdate") {
                alert("이미지 처리 명령을 확인해 주세요.");
                removeFileInput();
                return;
            }
            // 파일 선택 확인
            if (!fileInput.files || fileInput.files.length === 0) {
                removeFileInput();
                return;
            }
            // 이미지 변경 시 번호 확인
            if (action === "moodboardUpdate" && !imageNo) {
                alert("변경할 이미지 정보를 확인해 주세요.");
                removeFileInput();
                return;
            }
            /* =====================================
               FILE VALIDATION
            ===================================== */
            var file = fileInput.files[0];
            var pattern = /\.(jpg|jpeg|png)$/i;
            // 확장자 확인
            if (!pattern.test(file.name)) {
                alert("JPG 또는 PNG 이미지만 등록할 수 있습니다.");
                removeFileInput();
                return;
            }
            // 빈 파일 확인
            if (file.size === 0) {
                alert("비어 있는 파일은 등록할 수 없습니다.");
                removeFileInput();
                return;
            }
            // 파일 크기 확인
            if (file.size > 10 * 1024 * 1024) {
                alert("이미지는 10MB 이하만 등록할 수 있습니다.");
                removeFileInput();
                return;
            }
            /* =====================================
               UPLOAD CONFIRM
            ===================================== */
            var message;
            if (action === "moodboardSave") {
                message = "선택한 이미지를 등록하시겠습니까?";
            } else {
                message = "선택한 이미지로 변경하시겠습니까?";
            }
            if (!confirm(message)) {
                removeFileInput();
                return;
            }
            /* =====================================
               MAIN FORM CHECK
            ===================================== */
            var main = document.forms["main"];
            if (!main) {
                alert("요청 정보를 확인할 수 없습니다.");
                removeFileInput();
                return;
            }
            /* =====================================
               CSRF TOKEN CHECK
            ===================================== */
            var csrfInput = main.elements["t_csrfToken"];
            if (!csrfInput || !csrfInput.value) {
                alert("보안 정보를 확인할 수 없습니다. 페이지를 새로고침해 주세요.");
                removeFileInput();
                return;
            }
            /* =====================================
               MULTIPART FORM
            ===================================== */
            var uploadForm = document.createElement("form");
            // 새로운 이미지 등록 시 설명 추가
            if (action === "moodboardSave") {
                addHiddenField(uploadForm, "t_imageDescription", getValue("newImageDescription").trim());
            }
            uploadForm.method = "post";
            uploadForm.action = main.action;
            uploadForm.enctype = "multipart/form-data";
            uploadForm.encoding = "multipart/form-data";
            uploadForm.style.display = "none";
            /* =====================================
               REQUEST DATA
            ===================================== */
            addHiddenField(uploadForm, "t_gubun", action);
            addHiddenField(uploadForm, "t_csrfToken", csrfInput.value);
            if (action === "moodboardUpdate") {
                addHiddenField(uploadForm, "t_imageNo", imageNo);
            }
            /* =====================================
               FILE INPUT
            ===================================== */
            fileInput.name = "t_imageFile";
            fileInput.onchange = null;
            uploadForm.appendChild(fileInput);
            /* =====================================
               FORM SUBMIT
            ===================================== */
            document.body.appendChild(uploadForm);
            uploading = true;
            currentFileInput = null;
            uploadForm.submit();
        }
        /* =====================================
           12-4. IMAGE SELECT
        ===================================== */
        function selectImage(action, imageNo) {
            // 관리자 권한 확인
            if (!app.isManager()) {
                alert("관리자 권한이 필요합니다.");
                return;
            }
            if (uploading) {
                return;
            }
            // 요청 명령 확인
            if (action !== "moodboardSave" && action !== "moodboardUpdate") {
                alert("이미지 처리 명령을 확인해 주세요.");
                return;
            }
            // 이미지 번호 확인
            if (action === "moodboardUpdate" && !imageNo) {
                alert("변경할 이미지 정보를 확인해 주세요.");
                return;
            }
            // 기존 파일 선택 요소 정리
            removeFileInput();
            // 새로운 파일 선택 요소 생성
            var fileInput = document.createElement("input");
            fileInput.type = "file";
            fileInput.id = "imageUpload";
            fileInput.name = "t_imageFile";
            fileInput.accept = "image/jpeg,image/png";
            fileInput.multiple = false;
            // 파일 선택 요소 숨기기
            fileInput.style.position = "fixed";
            fileInput.style.left = "-9999px";
            fileInput.style.top = "0";
            fileInput.style.width = "1px";
            fileInput.style.height = "1px";
            fileInput.style.opacity = "0";
            // 파일 선택 요소 저장
            currentFileInput = fileInput;
            // 파일 선택 이벤트
            fileInput.onchange = function (event) {
                if (event) {
                    event.stopPropagation();
                    if (event.stopImmediatePropagation) {
                        event.stopImmediatePropagation();
                    }
                }
                if (currentFileInput !== fileInput) {
                    return;
                }
                uploadImage(fileInput, action, imageNo);
            };
            // 파일 선택 요소 추가
            document.body.appendChild(fileInput);
            // 파일 선택창 열기
            fileInput.click();
        }
        /* =====================================
           13. IMAGE DESCRIPTION
        ===================================== */
        var descriptionButtons = document.querySelectorAll(".description-save");
        var d;
        for (d = 0; d < descriptionButtons.length; d++) {
            descriptionButtons[d].addEventListener("click", function () {
                var no = this.getAttribute("data-image-no");
                app.submitMain("moodboardDescription", {
                    t_imageNo: no,
                    t_imageDescription: getValue("description" + no).trim()
                });
            });
        }
        /* =====================================
           14. ADD IMAGE BUTTON
        ===================================== */
        var addImageBtn = getElement("addImageBtn");
        if (addImageBtn) {
            addImageBtn.addEventListener("click", function (event) {
                event.preventDefault();
                event.stopPropagation();
                if (event.stopImmediatePropagation) {
                    event.stopImmediatePropagation();
                }
                selectImage("moodboardSave", "");
            }, true);
        }
        /* =====================================
           15. MANAGER ACTIONS
        ===================================== */
        var managerButtons = document.querySelectorAll('[data-action="moodboardUpdate"], [data-action="moodboardReset"], [data-action="moodboardActive"], [data-action="memberStatusUpdate"]');
        var j;
        for (j = 0; j < managerButtons.length; j++) {
            managerButtons[j].addEventListener("click", function (event) {
                event.preventDefault();
                event.stopPropagation();
                if (event.stopImmediatePropagation) {
                    event.stopImmediatePropagation();
                }
                /* =====================================
                   MANAGER CHECK
                ===================================== */
                if (!app.isManager()) {
                    alert("관리자 권한이 필요합니다.");
                    return;
                }
                if (uploading) {
                    return;
                }
                var action = this.getAttribute("data-action");
                var imageNo = this.getAttribute("data-image-no");
                /* =====================================
                   15-1. IMAGE UPDATE
                ===================================== */
                if (action === "moodboardUpdate") {
                    if (!imageNo) {
                        alert("이미지 정보를 확인해 주세요.");
                        return;
                    }
                    selectImage("moodboardUpdate", imageNo);
                    return;
                }
                /* =====================================
                   15-2. IMAGE RESET
                ===================================== */
                if (action === "moodboardReset") {
                    if (!imageNo) {
                        alert("이미지 정보를 확인해 주세요.");
                        return;
                    }
                    if (!confirm("기본 이미지로 복구하시겠습니까?")) {
                        return;
                    }
                    app.submitMain("moodboardReset", {
                        t_imageNo: imageNo
                    });
                    return;
                }
                /* =====================================
                   15-3. IMAGE DELETE
                ===================================== */
                if (action === "moodboardActive") {
                    if (!imageNo) {
                        alert("이미지 정보를 확인해 주세요.");
                        return;
                    }
                    if (!confirm("이미지를 삭제하시겠습니까?")) {
                        return;
                    }
                    app.submitMain("moodboardActive", {
                        t_imageNo: imageNo,
                        t_imageActive: "N"
                    });
                    return;
                }
                /* =====================================
                   15-4. MEMBER MANAGEMENT
                ===================================== */
                if (action === "memberStatusUpdate") {
                    var memberNo = this.getAttribute("data-member-no");
                    var status = this.getAttribute("data-status");
                    if (!status) {
                        status = this.getAttribute("data-member-status");
                    }
                    // 회원 번호 확인
                    if (!memberNo) {
                        alert("회원 정보를 확인해 주세요.");
                        return;
                    }
                    // 회원 상태 확인
                    if (status !== "ACTIVE" && status !== "INACTIVE") {
                        alert("회원 상태를 확인해 주세요.");
                        return;
                    }
                    var memberMessage;
                    if (status === "INACTIVE") {
                        memberMessage = "해당 회원의 계정을 비활성화하시겠습니까?";
                    } else {
                        memberMessage = "해당 회원의 계정을 활성화하시겠습니까?";
                    }
                    if (!confirm(memberMessage)) {
                        return;
                    }
                    app.submitMain("memberStatusUpdate", {
                        t_memberNo: memberNo,
                        t_memberStatus: status
                    });
                    return;
                }
            }, true);
        }
    }
    /* =====================================
       16. INITIALIZE
    ===================================== */
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }
})();
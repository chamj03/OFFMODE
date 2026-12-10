/* =====================================
   OFFMODE — PROFILE SYSTEM
   ES5 COMPATIBLE
===================================== */

(function () {

    "use strict";


    /* =====================================
       01. INITIALIZATION CHECK
    ===================================== */

    if (window.OFFMODE_PROFILE_INITIALIZED) {

        return;

    }

    window.OFFMODE_PROFILE_INITIALIZED = true;


    /* =====================================
       02. GLOBAL VARIABLES
    ===================================== */

    var MAX_FILE_SIZE = 10 * 1024 * 1024;

    var isSubmitting = false;

    var avatarInput = null;


    /* =====================================
       03. COMMON FUNCTIONS
    ===================================== */

    function getApp() {

        return window.OFFMODE || null;

    }


    function getElement(id) {

        return document.getElementById(id);

    }


    function getMainForm() {

        return document.forms["main"] || null;

    }


    function getCsrfToken() {

        var main = getMainForm();

        if (!main) {

            return "";

        }

        var token = main.elements["t_csrfToken"];

        if (!token) {

            return "";

        }

        return token.value;

    }


    /* =====================================
       04. MEMBER AUTHORIZATION
    ===================================== */

    function checkMember() {

        var app = getApp();

        if (!app) {

            alert("페이지 정보를 불러오지 못했습니다.");

            return false;

        }

        if (!app.isLogin()) {

            alert("로그인 후 이용해 주세요.");

            app.openModal("loginModal");

            return false;

        }

        if (app.isManager()) {

            alert("일반 회원만 이용할 수 있습니다.");

            return false;

        }

        return true;

    }


    /* =====================================
       05. PUBLIC PROFILE VIEW
    ===================================== */

    function openPublicProfile(memberNo) {

        if (isSubmitting) {

            return;

        }

        var app = getApp();

        if (!app) {

            alert("프로필 정보를 불러올 수 없습니다.");

            return;

        }

        memberNo = String(memberNo || "");

        if (!/^[0-9]+$/.test(memberNo)
                || parseInt(memberNo, 10) <= 0) {

            alert("조회할 수 없는 회원입니다.");

            return;

        }

        if (!getMainForm() || !getCsrfToken()) {

            alert("요청 정보를 확인할 수 없습니다.");

            return;

        }

        isSubmitting = true;

        app.submitMain(

            "memberProfileView",

            {

                t_memberNo: memberNo

            }

        );

    }


    /* =====================================
       06. REMOVE OLD FILE INPUT
    ===================================== */

    function removeAvatarInput() {

        if (avatarInput) {

            if (avatarInput.parentNode) {

                avatarInput.parentNode.removeChild(
                    avatarInput
                );

            }

            avatarInput = null;

        }

        var oldInput = getElement(
            "avatarFileInput"
        );

        if (oldInput && oldInput.parentNode) {

            oldInput.parentNode.removeChild(
                oldInput
            );

        }

    }


    /* =====================================
       07. CREATE FILE INPUT
    ===================================== */

    function createAvatarInput() {

        removeAvatarInput();

        avatarInput = document.createElement(
            "input"
        );

        avatarInput.type = "file";

        avatarInput.id = "avatarFileInput";

        avatarInput.name = "t_avatarFile";

        avatarInput.className =
            "offmode-avatar-file-input";

        avatarInput.accept =
            "image/jpeg,image/png,.jpg,.jpeg,.png";

        avatarInput.setAttribute(
            "aria-label",
            "프로필 사진 선택"
        );

        avatarInput.setAttribute(
            "tabindex",
            "-1"
        );

        avatarInput.addEventListener(

            "change",

            handleAvatarChange,

            false

        );

        document.body.appendChild(
            avatarInput
        );

        return avatarInput;

    }


    /* =====================================
       08. OPEN FILE SELECTOR
    ===================================== */

    function selectAvatar() {

        if (isSubmitting) {

            return;

        }

        if (!checkMember()) {

            return;

        }

        var input = createAvatarInput();

        try {

            input.click();

        } catch (error) {

            removeAvatarInput();

            alert("사진 선택 창을 열 수 없습니다.");

        }

    }


    /* =====================================
       09. IMAGE FILE VALIDATION
    ===================================== */

    function validateAvatar(file) {

        if (!file) {

            return false;

        }


        /* FILE NAME */

        var fileName = String(
            file.name || ""
        ).toLowerCase();


        /* FILE TYPE */

        var fileType = String(
            file.type || ""
        ).toLowerCase();


        /* FILE EXTENSION */

        var validExtension =
            /\.(jpg|jpeg|png)$/.test(fileName);


        /* MIME TYPE */

        var validType =
            fileType === "image/jpeg"
            || fileType === "image/png"
            || fileType === "";


        if (!validExtension || !validType) {

            alert(
                "JPG, JPEG 또는 PNG 파일만 "
                + "등록할 수 있습니다."
            );

            return false;

        }


        /* EMPTY FILE */

        if (file.size <= 0) {

            alert(
                "선택한 이미지 파일이 비어 있습니다."
            );

            return false;

        }


        /* FILE SIZE */

        if (file.size > MAX_FILE_SIZE) {

            alert(
                "프로필 사진은 10MB 이하만 "
                + "등록할 수 있습니다."
            );

            return false;

        }

        return true;

    }


    /* =====================================
       10. FILE CHANGE EVENT
    ===================================== */

    function handleAvatarChange(event) {

        if (isSubmitting) {

            return;

        }

        var input = event.target;

        if (!input || !input.files
                || input.files.length === 0) {

            return;

        }

        if (!checkMember()) {

            removeAvatarInput();

            return;

        }

        var file = input.files[0];


        /* FILE VALIDATION */

        if (!validateAvatar(file)) {

            removeAvatarInput();

            return;

        }


        /* UPLOAD CONFIRMATION */

        var confirmed = window.confirm(

            "선택한 사진을 프로필 사진으로 "
            + "등록하시겠습니까?"

        );

        if (!confirmed) {

            removeAvatarInput();

            return;

        }


        /* UPLOAD */

        uploadAvatar(input);

    }


    /* =====================================
       11. CREATE HIDDEN FIELD
    ===================================== */

    function addHiddenField(form, name, value) {

        var field = document.createElement(
            "input"
        );

        field.type = "hidden";

        field.name = name;

        field.value = value == null
            ? ""
            : String(value);

        form.appendChild(field);

        return field;

    }


    /* =====================================
       12. UPLOAD STATE
    ===================================== */

    function setUploadingState(uploading) {

        var uploadButton = getElement(
            "avatarUploadBtn"
        );

        var deleteButton = getElement(
            "avatarDeleteBtn"
        );

        isSubmitting = uploading;


        /* UPLOAD BUTTON */

        if (uploadButton) {

            uploadButton.disabled = uploading;

            if (uploading) {

                uploadButton.setAttribute(

                    "data-original-text",

                    uploadButton.textContent

                );

                uploadButton.textContent =
                    "UPLOADING...";

                uploadButton.classList.add(
                    "is-uploading"
                );

            } else {

                var originalText =
                    uploadButton.getAttribute(
                        "data-original-text"
                    );

                if (originalText !== null) {

                    uploadButton.textContent =
                        originalText;

                }

                uploadButton.classList.remove(
                    "is-uploading"
                );

            }

        }


        /* DELETE BUTTON */

        if (deleteButton) {

            deleteButton.disabled = uploading;

            if (uploading) {

                deleteButton.classList.add(
                    "is-uploading"
                );

            } else {

                deleteButton.classList.remove(
                    "is-uploading"
                );

            }

        }

    }


    /* =====================================
       13. AVATAR UPLOAD
    ===================================== */

    function uploadAvatar(input) {

        if (isSubmitting) {

            return;

        }

        if (!checkMember()) {

            return;

        }

        var main = getMainForm();

        if (!main) {

            alert("요청 폼을 찾을 수 없습니다.");

            return;

        }

        var csrfToken = getCsrfToken();

        if (!csrfToken) {

            alert(
                "요청 정보가 만료되었습니다. "
                + "페이지를 새로고침해 주세요."
            );

            return;

        }

        if (!input || !input.files
                || input.files.length === 0) {

            alert("프로필 사진을 선택해 주세요.");

            return;

        }


        /* =====================================
           13-1. MULTIPART FORM
        ===================================== */

        var uploadForm = document.createElement(
            "form"
        );

        uploadForm.id = "avatarUploadForm";

        uploadForm.method = "post";

        uploadForm.action = main.action;

        uploadForm.enctype =
            "multipart/form-data";

        uploadForm.encoding =
            "multipart/form-data";

        uploadForm.style.display = "none";


        /* =====================================
           13-2. REQUEST TYPE
        ===================================== */

        addHiddenField(

            uploadForm,

            "t_gubun",

            "memberAvatarUpdate"

        );


        /* =====================================
           13-3. CSRF TOKEN
        ===================================== */

        addHiddenField(

            uploadForm,

            "t_csrfToken",

            csrfToken

        );


        /* =====================================
           13-4. IMAGE FILE
        ===================================== */

        input.name = "t_avatarFile";

        uploadForm.appendChild(input);


        /* =====================================
           13-5. FORM APPEND
        ===================================== */

        document.body.appendChild(
            uploadForm
        );


        /* =====================================
           13-6. SUBMIT
        ===================================== */

        setUploadingState(true);

        try {

            uploadForm.submit();

        } catch (error) {

            if (uploadForm.parentNode) {

                uploadForm.parentNode.removeChild(
                    uploadForm
                );

            }

            avatarInput = null;

            setUploadingState(false);

            alert(
                "프로필 사진을 전송하지 못했습니다. "
                + "다시 시도해 주세요."
            );

        }

    }


    /* =====================================
       14. AVATAR DELETE
    ===================================== */

    function deleteAvatar() {

        if (isSubmitting) {

            return;

        }

        if (!checkMember()) {

            return;

        }

        var app = getApp();

        if (!app) {

            return;

        }

        if (!getMainForm() || !getCsrfToken()) {

            alert("요청 정보를 확인할 수 없습니다.");

            return;

        }


        /* DELETE CONFIRMATION */

        var confirmed = window.confirm(

            "등록된 프로필 사진을 삭제하시겠습니까?\n"
            + "삭제 후 기본 프로필 이미지가 표시됩니다."

        );

        if (!confirmed) {

            return;

        }


        /* DELETE BUTTON STATE */

        var deleteButton = getElement(
            "avatarDeleteBtn"
        );

        var uploadButton = getElement(
            "avatarUploadBtn"
        );

        isSubmitting = true;

        if (deleteButton) {

            deleteButton.disabled = true;

            deleteButton.textContent =
                "REMOVING...";

            deleteButton.classList.add(
                "is-uploading"
            );

        }

        if (uploadButton) {

            uploadButton.disabled = true;

        }


        /* REQUEST */

        app.submitMain(

            "memberAvatarDelete",

            {}

        );

    }


    /* =====================================
       15. CREATE DEFAULT AVATAR
    ===================================== */

    function createDefaultAvatar(className) {

        var wrapper = document.createElement(
            "div"
        );

        wrapper.className = className;

        var svgNamespace =
            "http://www.w3.org/2000/svg";


        /* SVG */

        var svg = document.createElementNS(

            svgNamespace,

            "svg"

        );

        svg.setAttribute(
            "viewBox",
            "0 0 100 100"
        );

        svg.setAttribute(
            "aria-hidden",
            "true"
        );


        /* HEAD */

        var circle = document.createElementNS(

            svgNamespace,

            "circle"

        );

        circle.setAttribute("cx", "50");

        circle.setAttribute("cy", "35");

        circle.setAttribute("r", "17");

        circle.setAttribute(
            "fill",
            "currentColor"
        );


        /* BODY */

        var path = document.createElementNS(

            svgNamespace,

            "path"

        );

        path.setAttribute(

            "d",

            "M18 85 "
            + "C18 65 31 56 50 56 "
            + "C69 56 82 65 82 85 Z"

        );

        path.setAttribute(
            "fill",
            "currentColor"
        );


        /* APPEND */

        svg.appendChild(circle);

        svg.appendChild(path);

        wrapper.appendChild(svg);

        return wrapper;

    }


    /* =====================================
       16. AVATAR IMAGE ERROR
    ===================================== */

    function replaceBrokenAvatar(image) {

        if (!image || !image.parentNode) {

            return;

        }

        var className;

        if (image.classList.contains(
                "mypage-avatar")) {

            className =
                "mypage-default-avatar";

        } else {

            className =
                "public-profile-default-avatar";

        }

        var defaultAvatar =
            createDefaultAvatar(className);

        if (image.id) {

            defaultAvatar.id = image.id;

        }

        image.parentNode.replaceChild(

            defaultAvatar,

            image

        );

    }


    /* =====================================
       17. AVATAR ERROR EVENT
    ===================================== */

    function bindAvatarErrors() {

        var images = document.querySelectorAll(

            "#mypageModal img.mypage-avatar, "
            + "#publicProfileModal "
            + "img.public-profile-avatar"

        );

        for (var i = 0; i < images.length; i++) {

            images[i].addEventListener(

                "error",

                function () {

                    replaceBrokenAvatar(this);

                },

                false

            );


            /* ALREADY FAILED IMAGE */

            if (images[i].complete
                    && images[i].naturalWidth === 0) {

                replaceBrokenAvatar(images[i]);

            }

        }

    }


    /* =====================================
       18. PUBLIC PROFILE CLICK EVENT
    ===================================== */

    function handleProfileClick(event) {

        var target = event.target;

        while (target && target !== document) {

            if (target.nodeType !== 1) {

                target = target.parentNode;

                continue;

            }

            var memberNo = target.getAttribute(

                "data-profile-member-no"

            );


            /* AUTHOR NAME CLICK */

            if (memberNo !== null) {

                event.preventDefault();

                event.stopPropagation();

                openPublicProfile(memberNo);

                return;

            }

            target = target.parentNode;

        }

    }


    /* =====================================
       19. BIND UPLOAD BUTTON
    ===================================== */

    function bindUploadButton() {

        var button = getElement(
            "avatarUploadBtn"
        );

        if (!button) {

            return;

        }

        button.addEventListener(

            "click",

            function (event) {

                event.preventDefault();

                selectAvatar();

            },

            false

        );

    }


    /* =====================================
       20. BIND DELETE BUTTON
    ===================================== */

    function bindDeleteButton() {

        var button = getElement(
            "avatarDeleteBtn"
        );

        if (!button) {

            return;

        }

        button.addEventListener(

            "click",

            function (event) {

                event.preventDefault();

                deleteAvatar();

            },

            false

        );

    }


    /* =====================================
       21. RESET SUBMISSION STATE
    ===================================== */

    function resetSubmissionState() {

        isSubmitting = false;

        var uploadButton = getElement(
            "avatarUploadBtn"
        );

        var deleteButton = getElement(
            "avatarDeleteBtn"
        );

        if (uploadButton) {

            uploadButton.disabled = false;

            uploadButton.classList.remove(
                "is-uploading"
            );

            var originalText =
                uploadButton.getAttribute(
                    "data-original-text"
                );

            if (originalText !== null) {

                uploadButton.textContent =
                    originalText;

            }

        }

        if (deleteButton) {

            deleteButton.disabled = false;

            deleteButton.textContent =
                "REMOVE IMAGE";

            deleteButton.classList.remove(
                "is-uploading"
            );

        }

        var uploadForm = getElement(
            "avatarUploadForm"
        );

        if (uploadForm && uploadForm.parentNode) {

            uploadForm.parentNode.removeChild(
                uploadForm
            );

        }

        removeAvatarInput();

    }


    /* =====================================
       22. INITIALIZE
    ===================================== */

    function initialize() {

        if (!getApp()) {

            return;

        }


        /* PUBLIC PROFILE */

        document.addEventListener(

            "click",

            handleProfileClick,

            true

        );


        /* PROFILE IMAGE BUTTONS */

        bindUploadButton();

        bindDeleteButton();


        /* BROKEN IMAGE FALLBACK */

        bindAvatarErrors();


        /* BROWSER BACK / FORWARD */

        window.addEventListener(

            "pageshow",

            function (event) {

                if (event.persisted) {

                    resetSubmissionState();

                }

            },

            false

        );

    }


    /* =====================================
       23. DOM READY
    ===================================== */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialize,

            false

        );

    } else {

        initialize();

    }

})();
/* =====================================
   OFFMODE BOARD SCRIPT
   ES5 COMPATIBLE
===================================== */

(function () {

    "use strict";

    /* 01. COMMON */

    function getElement(id) {
        return document.getElementById(id);
    }

    function getValue(id) {
        var element = getElement(id);
        return element ? element.value : "";
    }

    function setValue(id, value) {
        var element = getElement(id);
        if (element) {
            element.value = value;
        }
    }

    function setText(id, value) {
        var element = getElement(id);
        if (element) {
            element.textContent = value;
        }
    }

    function getText(id) {
        var element = getElement(id);
        return element ? element.textContent : "";
    }

    function bind(id, eventName, handler) {
        var element = getElement(id);
        if (element) {
            element.addEventListener(eventName, handler);
        }
    }

    function getApp() {
        return window.OFFMODE;
    }

    function getBoardNo() {
        return getApp().getServerState("board-no");
    }

    /* 02. LOGIN CHECK */

    function checkLogin() {
        var app = getApp();

        if (!app.isLogin()) {
            alert("로그인 후 이용해 주세요.");
            app.openModal("loginModal");
            return false;
        }

        return true;
    }

    /* 03. MEMBER CHECK */

    function checkMember() {
        var app = getApp();

        if (!checkLogin()) {
            return false;
        }

        if (app.isManager()) {
            alert("일반 회원만 게시글을 작성하거나 수정할 수 있습니다.");
            return false;
        }

        return true;
    }

    /* 04. BOARD SEARCH */

    function searchBoard() {
        var app = getApp();
        var search = getValue("boardSearch").trim();

        app.submitMain("boardList", {
            t_search: search,
            t_page: 1
        });
    }

    /* 05. BOARD PAGINATION */

    window.goPageNumber = function (page) {
        var app = getApp();
        var pageNo = parseInt(page, 10);
        var search = getValue("boardSearch").trim();

        if (isNaN(pageNo) || pageNo < 1) {
            return;
        }

        app.submitMain("boardList", {
            t_page: pageNo,
            t_search: search,
            t_countView: "N"
        });
    };

    /* 06. BOARD VIEW */

    function viewBoard(boardNo) {
        var app = getApp();

        if (!boardNo) {
            alert("게시글 정보를 확인해 주세요.");
            return;
        }

        // 작성자 본인, 일반 회원, 관리자, 비회원 모두
        // 게시글을 직접 클릭하면 조회수 증가

        app.submitMain("boardView", {
            t_boardNo: boardNo,
            t_countView: "Y"
        });
    }

    /* 07. WRITE MODAL */

    function openWriteModal() {
        var app = getApp();

        if (!checkMember()) {
            return;
        }

        setValue("editPostId", "");
        setValue("postTitle", "");
        setValue("postContent", "");
        setText("writeModalTitle", "WRITE POST");
        setText("postSubmit", "WRITE");

        app.openModal("writeModal");
    }

    /* 08. BOARD SAVE / UPDATE */

    function saveBoard(event) {
        event.preventDefault();

        var app = getApp();

        if (!checkMember()) {
            return;
        }

        var boardNo = getValue("editPostId");
        var title = getValue("postTitle").trim();
        var content = getValue("postContent").trim();

        if (!title) {
            alert("제목을 입력해 주세요.");
            return;
        }

        if (title.length > 100) {
            alert("제목은 100자 이하로 입력해 주세요.");
            return;
        }

        if (!content) {
            alert("내용을 입력해 주세요.");
            return;
        }

        if (content.length > 5000) {
            alert("내용은 5000자 이하로 입력해 주세요.");
            return;
        }

        // 게시글 수정
        if (boardNo && boardNo !== "0") {

            if (!confirm("게시글을 수정하시겠습니까?")) {
                return;
            }

            app.submitMain("boardUpdate", {
                t_boardNo: boardNo,
                t_boardTitle: title,
                t_boardContent: content,
                t_countView: "N"
            });

            return;
        }

        // 게시글 등록
        if (!confirm("게시글을 등록하시겠습니까?")) {
            return;
        }

        app.submitMain("boardSave", {
            t_boardTitle: title,
            t_boardContent: content,
            t_countView: "N"
        });
    }

    /* 09. BOARD EDIT */

    function editBoard(boardNo) {
        var app = getApp();

        if (!checkMember()) {
            return;
        }

        if (!boardNo) {
            alert("게시글 정보를 확인해 주세요.");
            return;
        }

        var title = getText("detailTitle");
        var content = getText("detailContent");

        setValue("editPostId", boardNo);
        setValue("postTitle", title);
        setValue("postContent", content);
        setText("writeModalTitle", "EDIT POST");
        setText("postSubmit", "UPDATE");

        app.openModal("writeModal");
    }

    /* 10. BOARD DELETE */

    function deleteBoard(boardNo) {
        var app = getApp();

        if (!checkLogin()) {
            return;
        }

        if (!boardNo) {
            alert("게시글 정보를 확인해 주세요.");
            return;
        }

        if (!confirm("게시글을 삭제하시겠습니까?")) {
            return;
        }

        app.submitMain("boardDelete", {
            t_boardNo: boardNo,
            t_countView: "N"
        });
    }

    /* 11. COMMENT SAVE */

    function saveComment(event) {
        event.preventDefault();

        var app = getApp();

        if (!checkLogin()) {
            return;
        }

        var boardNo = getBoardNo();
        var content = getValue("commentContent").trim();

        if (!boardNo) {
            alert("게시글 정보를 확인해 주세요.");
            return;
        }

        if (!content) {
            alert("댓글 내용을 입력해 주세요.");
            return;
        }

        if (content.length > 1000) {
            alert("댓글은 1000자 이하로 입력해 주세요.");
            return;
        }

        var message;

        if (app.isManager()) {
            message = "공식 답변을 등록하시겠습니까?";
        } else {
            message = "댓글을 등록하시겠습니까?";
        }

        if (!confirm(message)) {
            return;
        }

        app.submitMain("commentSave", {
            t_boardNo: boardNo,
            t_commentContent: content,
            t_countView: "N"
        });
    }

    /* 12. FIND COMMENT ITEM */

    function findCommentItem(element) {
        var current = element;

        while (current && current !== document) {

            if (current.nodeType === 1) {
                if (current.classList.contains("comment-item")) {
                    return current;
                }
            }

            current = current.parentNode;
        }

        return null;
    }

    /* 13. COMMENT EDIT MODAL */

    function editComment(button) {
        var app = getApp();

        if (!checkLogin()) {
            return;
        }

        var commentNo = button.getAttribute("data-comment-no");

        if (!commentNo) {
            alert("댓글 정보를 확인해 주세요.");
            return;
        }

        var item = findCommentItem(button);

        if (!item) {
            alert("댓글 내용을 찾을 수 없습니다.");
            return;
        }

        var contentElement = item.querySelector(".comment-text");

        if (!contentElement) {
            alert("댓글 내용을 찾을 수 없습니다.");
            return;
        }

        setValue("editCommentId", commentNo);
        setValue("editCommentContent", contentElement.textContent);

        app.openModal("commentEditModal");
    }

    /* 14. COMMENT UPDATE */

    function updateComment(event) {
        event.preventDefault();

        var app = getApp();

        if (!checkLogin()) {
            return;
        }

        var boardNo = getBoardNo();
        var commentNo = getValue("editCommentId");
        var content = getValue("editCommentContent").trim();

        if (!boardNo || !commentNo) {
            alert("댓글 정보를 확인해 주세요.");
            return;
        }

        if (!content) {
            alert("댓글 내용을 입력해 주세요.");
            return;
        }

        if (content.length > 1000) {
            alert("댓글은 1000자 이하로 입력해 주세요.");
            return;
        }

        var message;

        if (app.isManager()) {
            message = "공식 답변을 수정하시겠습니까?";
        } else {
            message = "댓글을 수정하시겠습니까?";
        }

        if (!confirm(message)) {
            return;
        }

        app.submitMain("commentUpdate", {
            t_boardNo: boardNo,
            t_commentNo: commentNo,
            t_commentContent: content,
            t_countView: "N"
        });
    }

    /* 15. COMMENT DELETE */

    function deleteComment(commentNo) {
        var app = getApp();

        if (!checkLogin()) {
            return;
        }

        var boardNo = getBoardNo();

        if (!boardNo || !commentNo) {
            alert("댓글 정보를 확인해 주세요.");
            return;
        }

        if (!confirm("댓글을 삭제하시겠습니까?")) {
            return;
        }

        app.submitMain("commentDelete", {
            t_boardNo: boardNo,
            t_commentNo: commentNo,
            t_countView: "N"
        });
    }

    /* 16. BOARD CLICK EVENTS */

    function handleBoardClick(event) {
        var target = event.target;

        while (target && target !== document) {

            if (target.nodeType !== 1) {
                target = target.parentNode;
                continue;
            }

            var action = target.getAttribute("data-action");
            var boardNo = target.getAttribute("data-board-no");
            var commentNo = target.getAttribute("data-comment-no");

            // 게시글 작성
            if (target.id === "writeOpen") {
                event.preventDefault();
                openWriteModal();
                return;
            }

            // 게시글 검색
            if (target.id === "boardSearchBtn"
                || target.id === "searchBtn"
                || action === "boardSearch") {

                event.preventDefault();
                searchBoard();
                return;
            }

            // 작성자 프로필 클릭
            if (target.getAttribute("data-profile-member-no") !== null) {
                return;
            }

            // 게시글 수정
            if (action === "editBoard") {
                event.preventDefault();
                editBoard(boardNo || getBoardNo());
                return;
            }

            // 게시글 삭제
            if (action === "boardDelete") {
                event.preventDefault();
                deleteBoard(boardNo || getBoardNo());
                return;
            }

            // 댓글 수정
            if (action === "editComment") {
                event.preventDefault();
                editComment(target);
                return;
            }

            // 댓글 삭제
            if (action === "commentDelete") {
                event.preventDefault();
                deleteComment(commentNo);
                return;
            }

            // 게시글 직접 클릭
            if (target.classList.contains("post-link")
                || action === "boardView") {

                event.preventDefault();
                viewBoard(boardNo);
                return;
            }

            target = target.parentNode;
        }
    }

    /* 17. INITIALIZE */

    function initialize() {
        var app = getApp();

        if (!app) {
            console.error("OFFMODE 공통 스크립트를 찾을 수 없습니다.");
            return;
        }

        if (window.OFFMODE_BOARD_INITIALIZED) {
            return;
        }

        window.OFFMODE_BOARD_INITIALIZED = true;

        document.addEventListener(
            "click",
            handleBoardClick,
            true
        );

        bind("boardSearch", "keydown", function (event) {

            if (event.keyCode === 13) {
                event.preventDefault();
                searchBoard();
            }
        });

        bind("boardSearchForm", "submit", function (event) {
            event.preventDefault();
            searchBoard();
        });

        bind("writeForm", "submit", saveBoard);
        bind("commentForm", "submit", saveComment);
        bind("commentEditForm", "submit", updateComment);

        var editPostId = getValue("editPostId");

        if (editPostId && editPostId !== "0") {
            setText("writeModalTitle", "EDIT POST");
            setText("postSubmit", "UPDATE");
        }
    }

    /* 18. START */

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initialize
        );
    } else {
        initialize();
    }

})();
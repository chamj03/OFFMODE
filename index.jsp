<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<c:if test="${empty csrfToken}">
    <c:redirect url="/Main"/>
</c:if>
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#050505">
    <title>OFFMODE — Fashion Journal</title>
	<link rel="stylesheet" href="./css/style.css">
	<link rel="stylesheet" href="./css/withdraw.css">
	<link rel="stylesheet" href="./css/profile.css">
	<link rel="stylesheet" href="./css/cursor.css">
</head>
<body>
<%-- =====================================
     MAIN FORM
====================================== --%>
<form name="main" id="main" method="post" action="<c:url value='/Main'/>" hidden>
    <input type="hidden" name="t_csrfToken" value="<c:out value='${csrfToken}'/>">
    <input type="hidden" name="t_gubun">
    <%-- MEMBER --%>
    <input type="hidden" name="t_memberId">
    <input type="hidden" name="t_memberPw">
    <input type="hidden" name="t_memberPwCheck">
    <input type="hidden" name="t_memberName">
    <input type="hidden" name="t_memberEmail">
    <input type="hidden" name="t_memberBio">
    <input type="hidden" name="t_memberNo">
    <input type="hidden" name="t_memberStatus">
    <input type="hidden" name="t_withdrawConfirm">
    <%-- BOARD --%>
    <input type="hidden" name="t_boardNo">
    <input type="hidden" name="t_countView">
    <input type="hidden" name="t_boardTitle">
    <input type="hidden" name="t_boardContent">
    <input type="hidden" name="t_search">
    <input type="hidden" name="t_page">
    <%-- COMMENT --%>
    <input type="hidden" name="t_commentNo">
    <input type="hidden" name="t_commentContent">
    <%-- MOODBOARD --%>
    <input type="hidden" name="t_imageNo">
    <input type="hidden" name="t_imageActive">
    <input type="hidden" name="t_imageDescription">
</form>
<%-- =====================================
     SERVER STATE
====================================== --%>
<div id="serverState" hidden data-modal="<c:out value='${openModal}'/>"
     data-section="<c:out value='${targetSection}'/>"
     data-board-no="${boardDto.boardNo}"
     data-role="<c:out value='${sessionScope.sessionRole}'/>">
</div>
<%-- =====================================
     HEADER
====================================== --%>
<%@ include file="header.jsp" %>
<main id="mainContent">
    <%-- =====================================
         01. HOME
    ====================================== --%>
    <section class="panel home" id="home">
        <div class="home-object">
            <img src="./images/home.png"
                 alt="OFFMODE rotating object">
        </div>
        <h1 class="home-big-text">
            BE YOURSELF<br>
            &amp;<br>
            LOVE YOURSELF
        </h1>
        <div class="home-bottom">
            <a href="#editorial">
                SCROLL TO EXPLORE ↓
            </a>
            <span>01 / 06</span>
        </div>
    </section>
    <%-- =====================================
         02. EDITORIAL
    ====================================== --%>
    <section class="panel editorial" id="editorial">
        <div class="editorial-left">
            <img src="./images/man%20model.jpg" alt="Editorial left model">
            <div class="editorial-text">
                <p class="scramble" data-text="NO FIXED IDENTITY">
                    NO FIXED IDENTITY
                </p>
                <p class="scramble" data-text="RULES ARE OPTIONAL">
                    RULES ARE OPTIONAL
                </p>
                <p class="scramble" data-text="BREAK THE FRAME">
                    BREAK THE FRAME
                </p>
            </div>
        </div>
        <div class="editorial-right">
            <img src="./images/man%20model2.jpg" alt="Editorial right model">
        </div>
        <span class="section-number">
            02 / 06
        </span>
    </section>
    <%-- =====================================
         03. FEATURE
    ====================================== --%>
    <section class="panel feature" id="feature">
        <div class="feature-image">
            <img src="./images/all.jpg" alt="OFFMODE fashion feature">
        </div>
        <div class="feature-marquee">
            <div class="feature-track">
                <div class="feature-copy">
                    <p>WE ARE NOT</p>
                    <p>DEFINED BY</p>
                    <p>WHAT WE WEAR</p>
                    <p>BUT BY THE WAY</p>
                    <p>WE CHOOSE TO</p>
                    <p>EXPRESS</p>
                    <p>OURSELVES</p>
                </div>
                <div class="feature-copy" aria-hidden="true">
                    <p>WE ARE NOT</p>
                    <p>DEFINED BY</p>
                    <p>WHAT WE WEAR</p>
                    <p>BUT BY THE WAY</p>
                    <p>WE CHOOSE TO</p>
                    <p>EXPRESS</p>
                    <p>OURSELVES</p>
                </div>
            </div>
        </div>
        <span class="section-number">
            03 / 06
        </span>
    </section>
    <%-- =====================================
         04. MOODBOARD
    ====================================== --%>
    <section class="panel moodboard" id="moodboard">
        <div class="section-heading">
            <h2>MOODBOARD</h2>
            <p>VISUAL RESEARCH / 2026</p>
        </div>
        <div class="mood-grid" id="moodGrid">
            <c:forEach var="image" items="${moodboardList}">
                <div class="mood-item" data-id="<c:out value='${image.imageKey}'/>" tabindex="0">
                    <img src="<c:url value='/${image.imagePath}'/>" alt="<c:out value='${image.imageName}'/>">
                    <c:if test="${not empty image.imageDescription}">
                        <div class="mood-description"><c:out value="${image.imageDescription}"/></div>
                    </c:if>
                    <button type="button" class="like-btn ${image.liked ? 'liked' : ''}" data-image-no="${image.imageNo}" aria-label="좋아요" aria-pressed="${image.liked}">
                        ${image.liked ? '♥' : '♡'}
                    </button>
                </div>
            </c:forEach>
        </div>
        <span class="section-number">
            04 / 06
        </span>
    </section>
    <%-- =====================================
         05. BOARD
    ====================================== --%>
    <section class="panel board" id="board">
        <div class="section-heading">
            <h2>COMMUNITY</h2>
            <p>FREE BOARD — SHARE YOUR PERSPECTIVE</p>
        </div>
        <div class="board-container">
            <div class="board-toolbar">
                <span>FREE BOARD</span>
                <div class="board-actions">
                    <input type="search" id="boardSearch" value="<c:out value='${search}'/>" placeholder="게시글 검색">
                    <button type="button" class="white-btn write-btn ${sessionScope.sessionRole eq 'MANAGER' ? 'hidden' : ''}" id="writeOpen">
                        WRITE +
                    </button>
                </div>
            </div>
            <%-- BOARD TABLE --%>
            <div class="table-wrapper">
                <table class="board-table">
                    <thead>
                        <tr>
                            <th>NO</th>
                            <th>TITLE</th>
                            <th>WRITER</th>
                            <th>DATE</th>
                            <th>VIEWS</th>
                        </tr>
                    </thead>
                    <tbody id="boardList">
                        <c:forEach var="post" items="${boardList}" varStatus="status">
                            <tr>
                                <td>
                                    ${totalCount - ((currentPage - 1) * 6) - status.index}
                                </td>
                                <td>
                                    <button type="button" class="post-link" data-board-no="${post.boardNo}">
                                        <c:out value="${post.boardTitle}"/>
                                    </button>
                                </td>
                                <%-- WRITER PUBLIC PROFILE --%>
                                <td>
                                    <button type="button" class="profile-author-btn" data-profile-member-no="${post.memberNo}" aria-label="작성자 프로필 보기">
                                        <c:out value="${post.memberName}"/>
                                    </button>
                                </td>
                                <td>
                                    <c:out value="${post.createdAt}"/>
                                </td>
                                <td>
                                    ${post.boardViews}
                                </td>
                            </tr>
                        </c:forEach>
                        <c:if test="${empty boardList}">
                            <tr>
                                <td colspan="5" class="empty-message">
                                    등록된 게시글이 없습니다.
                                </td>
                            </tr>
                        </c:if>
                    </tbody>
                </table>
            </div>
            <%-- PAGINATION --%>
            <div class="board-pagination" id="boardPagination">
                <c:out value="${paging}" escapeXml="false"/>
            </div>
        </div>
        <span class="section-number">
            05 / 06
        </span>
    </section>
    <%-- =====================================
         06. ARCHIVE
    ====================================== --%>
    <section class="panel archive" id="archive">
        <div class="section-heading">
            <h2>ARCHIVE</h2>
            <p>FASHION / CULTURE / INSPIRATION</p>
        </div>
        <div class="archive-grid">
            <a href="https://www.y-3.kr/" target="_blank" rel="noopener noreferrer" title="Y-3">
                <img src="./images/y-3.png" alt="Y-3">
            </a>
            <a href="https://www.vogue.com/" target="_blank" rel="noopener noreferrer" title="VOGUE">
                <img src="./images/vogue.png" alt="VOGUE">
            </a>
            <a href="https://032c.com/" target="_blank" rel="noopener noreferrer" title="032c">
                <img src="./images/032c.png" alt="032c">
            </a>
            <a href="https://www.elle.com/" target="_blank" rel="noopener noreferrer" title="ELLE">
                <img src="./images/elle.png" alt="ELLE">
            </a>
            <a href="https://www.diesel.com/" target="_blank" rel="noopener noreferrer" title="DIESEL">
                <img src="./images/diese.png" alt="DIESEL">
            </a>
            <a href="https://numero.com/" target="_blank" rel="noopener noreferrer" title="NUMERO">
                <img src="./images/numero.png" alt="NUMERO">
            </a>
            <a href="https://www.rickowens.eu/" target="_blank" rel="noopener noreferrer" title="RICK OWENS">
                <img src="./images/rickowens.png" alt="RICK OWENS">
            </a>
            <a href="https://i-d.co/" target="_blank" rel="noopener noreferrer" title="i-D">
                <img src="./images/i-d.png" alt="i-D">
            </a>
            
            
            <a href="https://acrnm.com/" target="_blank" rel="noopener noreferrer" title="ACRONYM">
                <img src="./images/acronym.png" alt="ACRONYM">
            </a>
        </div>
        <span class="section-number">
            06 / 06
        </span>
    </section>
</main>
<%-- =====================================
     FOOTER
====================================== --%>
<%@ include file="footer.jsp" %>
<%-- =====================================
     07. LOGIN MODAL
====================================== --%>
<div class="modal hidden" id="loginModal">
    <div class="modal-box">
        <button type="button" class="close-btn" data-close="loginModal" aria-label="닫기">
            &times;
        </button>
        <h2>LOGIN</h2>
        <p class="modal-subtitle">
            WELCOME TO OFFMODE
        </p>
        <form id="loginForm" method="post">
            <label for="loginId">
                ID
            </label>
            <input type="text" id="loginId" maxlength="20" placeholder="아이디를 입력해 주세요." autocomplete="username" required>
            <label for="loginPw">
                PASSWORD
            </label>
            <input type="password" id="loginPw" placeholder="비밀번호를 입력해 주세요." autocomplete="current-password" maxlength="128" required>
            <p id="loginPwCapsWarning" class="caps-lock-warning hidden" aria-live="polite">
                Caps Lock이 켜져 있습니다.
            </p>
            <button type="submit" class="white-btn full-btn">
                LOGIN
            </button>
        </form>
        <button type="button" class="text-btn" id="signupOpen">
            DON'T HAVE AN ACCOUNT? SIGN UP
        </button>
    </div>
</div>
<%-- =====================================
     08. SIGNUP MODAL
====================================== --%>
<div class="modal hidden" id="signupModal">
    <div class="modal-box">
        <button type="button" class="close-btn" data-close="signupModal" aria-label="닫기">
            &times;
        </button>
        <h2>CREATE ACCOUNT</h2>
        <p class="modal-subtitle">
            JOIN THE OFFMODE COMMUNITY
        </p>
        <form id="signupForm" method="post">
            <%-- ID --%>
            <label for="signupId">
                ID
            </label>
            <div class="duplicate-check">
                <input type="text" id="signupId" value="<c:out value='${checkedId}'/>" placeholder="아이디를 입력해 주세요." maxlength="20" autocomplete="username" required>
                <button type="button" class="check-id-btn" id="checkIdBtn">
                    중복 확인
                </button>
            </div>
            <p class="check-id-message" id="checkIdMessage" aria-live="polite"></p>
            <%-- NAME --%>
            <label for="signupName">
                NAME
            </label>
            <input type="text" id="signupName" placeholder="이름을 입력해 주세요." maxlength="30" autocomplete="name" required>
            <%-- EMAIL --%>
            <label for="signupEmail">
                EMAIL
            </label>
            <input type="email" id="signupEmail" placeholder="이메일을 입력해 주세요." maxlength="254" autocomplete="email" required>
            <%-- PASSWORD --%>
            <label for="signupPw">
                PASSWORD
            </label>
            <input type="password" id="signupPw" placeholder="비밀번호를 입력해 주세요." autocomplete="new-password" maxlength="128" minlength="8" required>
            <p id="signupPwCapsWarning" class="caps-lock-warning hidden" aria-live="polite">
                Caps Lock이 켜져 있습니다.
            </p>
            <%-- PASSWORD CHECK --%>
            <label for="signupPwCheck">
                CONFIRM PASSWORD
            </label>
            <input type="password" id="signupPwCheck" placeholder="비밀번호를 다시 입력해 주세요." autocomplete="new-password" maxlength="128" minlength="8" required>
            <p id="signupPwCheckCapsWarning" class="caps-lock-warning hidden" aria-live="polite">
                Caps Lock이 켜져 있습니다.
            </p>
            <%-- SIGNUP BUTTON --%>
            <button type="submit" class="white-btn full-btn">
                SIGN UP
            </button>
        </form>
        <button type="button" class="text-btn" id="loginBack">
            ALREADY HAVE AN ACCOUNT? LOGIN
        </button>
    </div>
</div>
<%-- =====================================
     09. MY PAGE MODAL
====================================== --%>
<div class="modal hidden" id="mypageModal">
    <div class="modal-box wide-modal">
        <button type="button" class="close-btn" data-close="mypageModal" aria-label="닫기">
            &times;
        </button>
        <h2 id="mypageTitle">
            MY PAGE
        </h2>
        <p class="modal-subtitle">
            YOUR OFFMODE ARCHIVE
        </p>
        <%-- =====================================
             PROFILE INFORMATION
        ====================================== --%>
        <div class="profile-info">
            <%-- PROFILE IMAGE --%>
            <c:if test="${not empty sessionScope.sessionNo
                         and sessionScope.sessionRole eq 'MEMBER'}">
                <div class="mypage-avatar-area">
                    <div class="mypage-avatar-wrap">
                        <c:choose>
                            <c:when test="${not empty memberDto.memberAvatar}">
                                <c:url var="myAvatarUrl" value="/${memberDto.memberAvatar}"/>
                                <img id="myProfileAvatar" class="mypage-avatar" src="<c:out value='${myAvatarUrl}'/>" alt="내 프로필 사진">
                            </c:when>
                            <c:otherwise>
                                <div id="myProfileAvatar" class="mypage-default-avatar">
                                    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                        <circle cx="50" cy="35" r="17" fill="currentColor"/>
                                        <path d="M18 85 C18 65 31 56 50 56 C69 56 82 65 82 85 Z" fill="currentColor"/>
                                    </svg>
                                </div>
                            </c:otherwise>
                        </c:choose>
                    </div>
                    <%-- PROFILE IMAGE ACTIONS --%>
                    <div class="mypage-avatar-actions">
                        <button type="button" id="avatarUploadBtn" class="avatar-upload-btn">
                            <c:choose>
                                <c:when test="${not empty memberDto.memberAvatar}">
                                    CHANGE PROFILE IMAGE
                                </c:when>
                                <c:otherwise>
                                    ADD PROFILE IMAGE
                                </c:otherwise>
                            </c:choose>
                        </button>
                        <c:if test="${not empty memberDto.memberAvatar}">
                            <button type="button" id="avatarDeleteBtn" class="avatar-delete-btn">
                                REMOVE IMAGE
                            </button>
                        </c:if>
                        <p class="avatar-file-guide">
                            JPG / JPEG / PNG · MAX 10MB
                        </p>
                    </div>
                </div>
            </c:if>
            <%-- PROFILE NAME --%>
            <h3 id="profileName">
                <c:out value="${memberDto.memberName}"/>
            </h3>
            <%-- PROFILE ID --%>
            <p id="profileId">
                <c:out value="${memberDto.memberId}"/>
            </p>
            <%-- PROFILE ROLE --%>
            <p id="profileRole">
                <c:out value="${memberDto.memberRole}"/>
            </p>
        </div>
        <%-- =====================================
             MEMBER PAGE
        ====================================== --%>
        <div id="memberPage" class="${sessionScope.sessionRole eq 'MEMBER' ? '' : 'hidden'}">
            <%-- ABOUT ME --%>
            <h3 class="mypage-heading">
                ABOUT ME
            </h3>
            <form id="profileForm" method="post" action="<c:url value='/Main'/>" novalidate>
			    <input type="hidden" name="t_gubun" value="memberUpdate">
			    <input type="hidden" name="t_csrfToken" value="<c:out value='${csrfToken}'/>">
			    <label for="profileId">ID</label>
			    <input type="text" id="profileId" value="<c:out value='${memberDto.memberId}'/>" readonly>
			    <label for="profileName">NAME</label>
			    <input type="text" id="profileName" name="t_memberName" value="<c:out value='${memberDto.memberName}'/>" maxlength="30">
			    <label for="profileEmail">EMAIL</label>
			    <input type="email" id="profileEmail" name="t_memberEmail" value="<c:out value='${memberDto.memberEmail}'/>" maxlength="254">
			    <label for="profileBio">BIO</label>
			    <textarea id="profileBio" name="t_memberBio" maxlength="200" placeholder="개인 소개를 입력해 주세요."><c:out value="${memberDto.memberBio}"/></textarea>
			    <label for="profileCurrentPassword">CURRENT PASSWORD</label>
			    <input type="password" id="profileCurrentPassword" name="t_memberPw" autocomplete="current-password" maxlength="128" placeholder="이름 또는 이메일 변경 시 현재 비밀번호를 입력해 주세요.">
			    <button type="submit" class="white-btn">SAVE PROFILE</button>
			</form>
            <%-- LIKED MOODBOARD --%>
            <h3 class="mypage-heading">
                LIKED MOODBOARD
            </h3>
            <div class="mypage-grid" id="likedImages">
                <c:forEach var="like" items="${myLikeList}">
                    <div class="mood-item">
                        <img src="<c:url value='/${like.imagePath}'/>" alt="<c:out value='${like.imageName}'/>">
                    </div>
                </c:forEach>
                <c:if test="${empty myLikeList}">
                    <p class="muted">
                        좋아요를 누른 이미지가 없습니다.
                    </p>
                </c:if>
            </div>
            <%-- MY POSTS --%>
            <h3 class="mypage-heading">
                MY POSTS
            </h3>
            <div id="myPosts">
                <c:forEach var="post" items="${myBoardList}">
                    <button type="button" class="post-link" data-board-no="${post.boardNo}">
                        <c:out value="${post.boardTitle}"/>
                    </button>
                </c:forEach>
                <c:if test="${empty myBoardList}">
                    <p class="muted">
                        작성한 게시글이 없습니다.
                    </p>
                </c:if>
            </div>
            <%-- MEMBER WITHDRAW --%>
            <c:if test="${not empty sessionScope.sessionNo
                         and sessionScope.sessionRole eq 'MEMBER'}">
                <div class="withdraw-area">
                    <button type="button" id="withdrawOpen" class="withdraw-open-btn">
                        DELETE ACCOUNT
                    </button>
                </div>
            </c:if>
        </div>
        <%-- =====================================
             MANAGER PAGE
        ====================================== --%>
        <div id="managerPage" class="${sessionScope.sessionRole eq 'MANAGER' ? '' : 'hidden'}">
            <%-- =================================
                 MOODBOARD MANAGEMENT
            ================================== --%>
            <section class="manager-section">
                <div class="manager-section-header">
                    <span class="manager-section-number">
                        01
                    </span>
                    <h3>
                        MOODBOARD MANAGEMENT
                    </h3>
                </div>
                <%-- ADD IMAGE BUTTON --%>
                <div class="manager-toolbar">
                    <p class="manager-description">
                        무드보드 이미지를 변경하거나 관리할 수 있습니다.
                    </p>
                    <textarea id="newImageDescription" class="manager-image-description" maxlength="300" rows="3" placeholder="새 이미지 설명을 입력해 주세요."></textarea>
                    <button type="button" class="manager-add-btn" id="addImageBtn">
                        + ADD IMAGE
                    </button>
                </div>
                <%-- MANAGER IMAGE GRID --%>
                <c:set var="activeImageCount" value="0"/>
                <div class="manager-image-grid" id="managerImages">
                    <c:forEach var="image" items="${managerImages}" varStatus="status">
                        <c:if test="${image.imageActive eq 'Y'}">
                            <c:set var="activeImageCount" value="${activeImageCount + 1}"/>
                            <div class="manager-image-card">
                                <div class="manager-image-preview">
                                    <img src="<c:url value='/${image.imagePath}'/>" alt="<c:out value='${image.imageName}'/>">
                                    <span class="manager-image-status">
                                        ACTIVE
                                    </span>
                                </div>
                                <div class="manager-image-info">
                                    <span>
                                        IMAGE ${activeImageCount}
                                    </span>
                                    <p>
                                        <c:out value="${image.imageName}"/>
                                    </p>
                                </div>
                                <label for="description${image.imageNo}">DESCRIPTION</label>
                                <textarea id="description${image.imageNo}" class="manager-image-description" maxlength="300" rows="3" placeholder="이미지 설명을 입력해 주세요."><c:out value="${image.imageDescription}"/></textarea>
                                <button type="button" class="manager-btn description-save" data-image-no="${image.imageNo}">SAVE DESCRIPTION</button>
                                <div class="manager-image-actions">
                                    <%-- CHANGE IMAGE --%>
                                    <button type="button" class="manager-btn manager-change-btn" data-action="moodboardUpdate" data-image-no="${image.imageNo}">CHANGE</button>
                                    <%-- DELETE IMAGE --%>
                                    <button type="button" class="manager-btn manager-delete-btn" data-action="moodboardActive" data-image-no="${image.imageNo}" data-active="N">DELETE</button>
                                    <%-- RESET IMAGE --%>
                                    <button type="button" class="manager-btn manager-reset-btn" data-action="moodboardReset" data-image-no="${image.imageNo}">RESET IMAGE</button>
                                </div>
                            </div>
                        </c:if>
                    </c:forEach>
                </div>
                <c:if test="${activeImageCount eq 0}">
                    <p class="manager-empty">
                        등록된 이미지가 없습니다.
                    </p>
                </c:if>
            </section>
            <%-- =================================
                 MEMBER MANAGEMENT
            ================================== --%>
            <section class="manager-section">
                <div class="manager-section-header">
                    <span class="manager-section-number">
                        02
                    </span>
                    <h3>
                        MEMBER MANAGEMENT
                    </h3>
                </div>
                <p class="manager-description">
                    가입한 회원의 계정 상태를 관리할 수 있습니다.
                </p>
                <div class="manager-member-wrapper">
                    <table class="manager-member-table">
                        <thead>
                            <tr>
                                <th>NO</th>
                                <th>ID</th>
                                <th>NAME</th>
                                <th>EMAIL</th>
                                <th>ROLE</th>
                                <th>STATUS</th>
                                <th>ACTION</th>
                            </tr>
                        </thead>
                        <tbody>
                            <c:if test="${sessionScope.sessionRole eq 'MANAGER'}">
                                <c:forEach var="member" items="${memberList}" varStatus="status">
                                    <tr>
                                        <%-- MEMBER NO --%>
                                        <td>
                                            ${status.count}
                                        </td>
                                        <%-- MEMBER ID --%>
                                        <td>
                                            <details class="member-detail">
                                                <summary><c:out value="${member.memberId}"/></summary>
                                                <div class="member-detail-content">
                                                    <p>회원 번호: <c:out value="${member.memberNo}"/></p>
                                                    <p>이름: <c:out value="${member.memberName}"/></p>
                                                    <p>이메일: <c:out value="${member.memberEmail}"/></p>
                                                    <p>권한: <c:out value="${member.memberRole}"/></p>
                                                    <p>상태: <c:out value="${member.displayStatus}"/></p>
                                                    <p>가입일: <c:out value="${member.createdAt}"/></p>
                                                    <p>탈퇴일: <c:out value="${member.withdrawnAt}"/></p>
                                                    <p>자기소개: <c:out value="${member.memberBio}"/></p>
                                                </div>
                                            </details>
                                        </td>
                                        <%-- MEMBER NAME --%>
                                        <td>
                                            <c:out value="${member.memberName}"/>
                                        </td>
                                        <%-- MEMBER EMAIL --%>
                                        <td>
                                            <c:choose>
                                                <c:when test="${not empty member.memberEmail}">
                                                    <c:out value="${member.memberEmail}"/>
                                                </c:when>
                                                <c:otherwise> - </c:otherwise>
                                            </c:choose>
                                        </td>
                                        <%-- MEMBER ROLE --%>
                                        <td>
                                            <c:out value="${member.memberRole}"/>
                                        </td>
                                        <%-- MEMBER STATUS --%>
                                        <td>
                                            <c:choose>
                                                <c:when test="${member.memberRole eq 'MANAGER'}">
                                                    <span class="manager-protected">
                                                        ADMIN
                                                    </span>
                                                </c:when>
                                                <c:when test="${not empty member.withdrawnAt}">
                                                    <span class="member-withdrawn">
                                                        WITHDRAWN
                                                    </span>
                                                    <span class="withdrawn-date">
                                                        <c:out value="${member.withdrawnAt}"/>
                                                    </span>
                                                </c:when>
                                                <c:when test="${member.memberStatus eq 'ACTIVE'}">
                                                    <span class="member-active">
                                                        ACTIVE
                                                    </span>
                                                </c:when>
                                                <c:otherwise>
                                                    <span class="member-inactive">
                                                        INACTIVE
                                                    </span>
                                                </c:otherwise>
                                            </c:choose>
                                        </td>
                                        <%-- MEMBER ACTION --%>
                                        <td>
                                            <c:choose>
                                                <c:when test="${not empty member.withdrawnAt}">
                                                    <span class="withdrawn-protected">
                                                        UNAVAILABLE
                                                    </span>
                                                </c:when>
                                                <c:when test="${member.memberRole eq 'MEMBER'}">
                                                    <button type="button" class="manager-btn member-status-btn" data-action="memberStatusUpdate" data-member-no="${member.memberNo}" data-status="${member.memberStatus eq 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'}" data-member-status="${member.memberStatus eq 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'}">
                                                        ${member.memberStatus eq 'ACTIVE' ? 'DISABLE' : 'ENABLE'}
                                                    </button>
                                                </c:when>
                                                <c:otherwise>
                                                    <span class="manager-protected">
                                                        ADMIN
                                                    </span>
                                                </c:otherwise>
                                            </c:choose>
                                        </td>
                                    </tr>
                                </c:forEach>
                            </c:if>
                            <c:if test="${empty memberList}">
                                <tr>
                                    <td colspan="7"
                                        class="manager-empty">
                                        등록된 회원이 없습니다.
                                    </td>
                                </tr>
                            </c:if>
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    </div>
</div>
<%-- =====================================
     10. MANAGER IMAGE UPLOAD
====================================== --%>
<input type="file" id="imageUpload" class="hidden" accept="image/jpeg,image/png">
<%-- =====================================
     11. BOARD WRITE MODAL
====================================== --%>
<div class="modal hidden" id="writeModal">
    <div class="modal-box wide-modal">
        <button type="button" class="close-btn" data-close="writeModal" aria-label="닫기">
            &times;
        </button>
        <h2 id="writeModalTitle">
            WRITE POST
        </h2>
        <p class="modal-subtitle">
            SHARE YOUR PERSPECTIVE
        </p>
        <form id="writeForm" method="post">
            <input type="hidden" id="editPostId" value="<c:out value='${editBoardNo}'/>">
            <label for="postWriter">
                WRITER
            </label>
            <input type="text" id="postWriter" value="<c:out value='${sessionScope.sessionName}'/>" readonly>
            <label for="postTitle">
                TITLE
            </label>
            <input type="text" id="postTitle" value="<c:out value='${draftTitle}'/>" maxlength="100" placeholder="제목을 입력해 주세요." required>
            <label for="postContent">
                CONTENT
            </label>
            <textarea id="postContent" rows="10" maxlength="5000" placeholder="내용을 입력해 주세요." required><c:out value="${draftContent}"/></textarea>
            <button type="submit" class="white-btn full-btn" id="postSubmit">
                SUBMIT
            </button>
        </form>
    </div>
</div>
<%-- =====================================
     12. BOARD DETAIL MODAL
====================================== --%>
<div class="modal hidden" id="detailModal">
    <div class="modal-box wide-modal">
        <button type="button" class="close-btn" data-close="detailModal" aria-label="닫기">
            &times;
        </button>
        <h2 id="detailTitle">
            <c:out value="${boardDto.boardTitle}"/>
        </h2>
        <div class="detail-meta">
            <%-- WRITER PUBLIC PROFILE --%>
            <span id="detailWriter">
                <c:if test="${not empty boardDto}">
                    <button type="button" class="profile-author-btn" data-profile-member-no="${boardDto.memberNo}" aria-label="작성자 프로필 보기">
                        <c:out value="${boardDto.memberName}"/>
                    </button>
                </c:if>
            </span>
            <%-- CREATED DATE --%>
            <span id="detailDate">
                <c:out value="${boardDto.createdAt}"/>
            </span>
            <%-- VIEWS --%>
            <span id="detailViews">
                <c:out value="${boardDto.boardViews}"/>
            </span>
        </div>
        <%-- BOARD CONTENT --%>
        <div class="detail-content" id="detailContent"><c:out value="${boardDto.boardContent}"/></div>
        <%-- BOARD ACTIONS --%>
        <div class="detail-actions" id="detailActions">
            <c:if test="${not empty sessionScope.sessionNo
                         and sessionScope.sessionRole eq 'MEMBER'
                         and sessionScope.sessionNo eq boardDto.memberNo}">
                <button type="button" data-action="editBoard" data-board-no="${boardDto.boardNo}">
                    EDIT
                </button>
            </c:if>
            <c:if test="${not empty sessionScope.sessionNo
                         and (sessionScope.sessionNo eq boardDto.memberNo
                         or sessionScope.sessionRole eq 'MANAGER')}">
                <button type="button" data-action="boardDelete" data-board-no="${boardDto.boardNo}">
                    DELETE
                </button>
            </c:if>
        </div>
        <%-- =====================================
             COMMENTS
        ====================================== --%>
        <div class="comment-section">
            <h3>
                COMMENTS
                <span id="commentCount">
                    ${empty commentCount ? 0 : commentCount}
                </span>
            </h3>
            <div id="commentList">
                <c:forEach var="comment" items="${commentList}">
                    <div class="comment-item ${comment.commentType eq 'OFFICIAL' ? 'official-comment' : ''}">
                        <div class="comment-head">
                            <span class="comment-author">
                                <c:out value="${comment.memberName}"/>
                                <c:if test="${comment.commentType eq 'OFFICIAL'}">
                                    <span class="official-badge">
                                        OFFICIAL
                                    </span>
                                </c:if>
                            </span>
                            <span class="comment-date">
                                <c:out value="${comment.createdAt}"/>
                            </span>
                        </div>
                        <%-- COMMENT CONTENT --%>
                        <div class="comment-text"><c:out value="${comment.commentContent}"/></div>
                        <%-- COMMENT ACTIONS --%>
                        <div class="comment-actions">
                            <c:if test="${not empty sessionScope.sessionNo
                                         and sessionScope.sessionNo eq comment.memberNo}">
                                <button type="button" data-action="editComment" data-comment-no="${comment.commentNo}">
                                    EDIT
                                </button>
                            </c:if>
                            <c:if test="${not empty sessionScope.sessionNo
                                         and (sessionScope.sessionNo eq comment.memberNo
                                         or sessionScope.sessionRole eq 'MANAGER')}">
                                <button type="button" data-action="commentDelete" data-comment-no="${comment.commentNo}">
                                    DELETE
                                </button>
                            </c:if>
                        </div>
                    </div>
                </c:forEach>
            </div>
            <%-- COMMENT WRITE FORM --%>
            <form id="commentForm" method="post">
                <label for="commentContent" id="commentLabel">
                    ${sessionScope.sessionRole eq 'MANAGER'
                      ? 'OFFICIAL REPLY'
                      : 'WRITE COMMENT'}
                </label>
                <textarea id="commentContent" maxlength="1000" placeholder="댓글을 입력해 주세요." rows="4" required>
                <c:out value="${draftComment}"/></textarea>
                <button type="submit" class="white-btn" id="commentSubmit">
                    SUBMIT COMMENT
                </button>
            </form>
        </div>
    </div>
</div>
<%-- =====================================
     13. COMMENT EDIT MODAL
====================================== --%>
<div class="modal hidden" id="commentEditModal">
    <div class="modal-box">
        <button type="button" class="close-btn" data-close="commentEditModal" aria-label="닫기">
            &times;
        </button>
        <h2>
            EDIT COMMENT
        </h2>
        <p class="modal-subtitle">
            UPDATE YOUR COMMENT
        </p>
        <form id="commentEditForm" method="post">
            <input type="hidden" id="editCommentId" value="<c:out value='${editCommentNo}'/>">
            <label for="editCommentContent">
                CONTENT
            </label>
            <textarea id="editCommentContent" maxlength="1000" rows="6"  required>
            <c:out value="${draftComment}"/></textarea>
            <button type="submit" class="white-btn full-btn">
                SAVE COMMENT
            </button>
        </form>
    </div>
</div>
<%-- =====================================
     14. MEMBER WITHDRAW MODAL
====================================== --%>
<%@ include file="withdraw.jsp" %>
<%-- =====================================
     15. PUBLIC PROFILE MODAL
====================================== --%>
<%@ include file="profile.jsp" %>
<%-- =====================================
     JAVASCRIPT
====================================== --%>
<script src="./js/script.js"></script>
<script src="./js/account.js?v=2026113003"></script>
<script src="./js/board.js"></script>
<script src="./js/withdraw.js"></script>
<script src="./js/capslock.js"></script>
<script src="./js/profile.js"></script>
<script src="./js/cursor.js"></script>
<%-- =====================================
     COMMON ALERT
====================================== --%>
<%@ include file="common_alert.jsp" %>
</body>
</html>

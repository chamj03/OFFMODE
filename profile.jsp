<%@ page pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>

<!-- =====================================
     OFFMODE PUBLIC PROFILE MODAL
====================================== -->

<div class="modal hidden"
     id="publicProfileModal"
     role="dialog"
     aria-modal="true"
     aria-labelledby="publicProfileTitle">

    <div class="modal-box public-profile-box">


        <!-- =====================================
             CLOSE BUTTON
        ====================================== -->

        <button type="button"
                class="close-btn"
                data-close="publicProfileModal"
                aria-label="닫기">

            &times;

        </button>


        <!-- =====================================
             PROFILE HEADER
        ====================================== -->

        <div class="public-profile-header">

            <span class="public-profile-brand">

                OFFMODE&reg;

            </span>

            <span class="public-profile-category">

                COMMUNITY / MEMBER

            </span>

        </div>


        <!-- =====================================
             PROFILE TITLE
        ====================================== -->

        <h2 id="publicProfileTitle"
            class="public-profile-title">

            PUBLIC PROFILE

        </h2>


        <!-- =====================================
             PROFILE CONTENT
        ====================================== -->

        <c:choose>

            <c:when test="${not empty publicProfile}">

                <div class="public-profile-content">


                    <!-- =====================================
                         PROFILE IMAGE
                    ====================================== -->

                    <div class="public-profile-avatar-wrap">

                        <c:choose>

                            <c:when test="${not empty publicProfile.memberAvatar}">

                                <c:url var="publicAvatarUrl"
                                       value="/${publicProfile.memberAvatar}" />

                                <img src="<c:out value='${publicAvatarUrl}' />"
                                     class="public-profile-avatar"
                                     alt="회원 프로필 사진">

                            </c:when>

                            <c:otherwise>

                                <div class="public-profile-default-avatar">

                                    <svg viewBox="0 0 100 100"
                                         xmlns="http://www.w3.org/2000/svg"
                                         aria-hidden="true">

                                        <circle cx="50"
                                                cy="35"
                                                r="17"
                                                fill="currentColor" />

                                        <path d="M18 85
                                                 C18 65 31 56 50 56
                                                 C69 56 82 65 82 85
                                                 Z"
                                              fill="currentColor" />

                                    </svg>

                                </div>

                            </c:otherwise>

                        </c:choose>

                    </div>


                    <!-- =====================================
                         MEMBER IDENTITY
                    ====================================== -->

                    <div class="public-profile-identity">


                        <!-- MEMBER NAME -->

                        <h3 class="public-profile-name">

                            <c:out value="${publicProfile.memberName}" />

                        </h3>


                        <!-- MEMBER ID -->

                        <p class="public-profile-id">@<c:out value="${publicProfile.memberId}" /></p>


                        <!-- MEMBER ROLE -->

                        <span class="public-profile-role">

                            MEMBER

                        </span>

                    </div>


                    <!-- =====================================
                         ABOUT ME
                    ====================================== -->

                    <div class="public-profile-about"
                         style="text-align: left;">

                        <div class="public-profile-section-header">

                            <span class="public-profile-section-number">

                                01

                            </span>

                            <h4>

                                ABOUT ME

                            </h4>

                        </div>


                        <!-- MEMBER BIO -->

                        <c:choose>

                            <c:when test="${not empty publicProfile.memberBio}">

                                <p class="public-profile-bio" style="text-align: left; text-indent: 0; margin: 0; padding: 0; white-space: pre-wrap;"><c:out value="${publicProfile.memberBio}" /></p>

                            </c:when>

                            <c:otherwise>

                                <p class="public-profile-bio public-profile-empty" style="text-align: left; text-indent: 0; margin: 0; padding: 0; white-space: normal;">아직 자기소개를 작성하지 않았습니다.</p>

                            </c:otherwise>

                        </c:choose>

                    </div>


                    <!-- =====================================
                         MEMBER SINCE
                    ====================================== -->

                    <div class="public-profile-since">

                        <span>

                            MEMBER SINCE

                        </span>

                        <span>

                            <c:out value="${publicProfile.createdAt}" />

                        </span>

                    </div>


                </div>

            </c:when>

            <c:otherwise>

                <div class="public-profile-unavailable">

                    <p>

                        조회할 수 없는 프로필입니다.

                    </p>

                </div>

            </c:otherwise>

        </c:choose>


        <!-- =====================================
             PROFILE FOOTER
        ====================================== -->

        <div class="public-profile-footer">

            <span>

                BE YOURSELF &amp; LOVE YOURSELF

            </span>

            <span>

                OFFMODE&reg;

            </span>

        </div>


        <!-- =====================================
             CLOSE BUTTON
        ====================================== -->

        <button type="button"
                class="public-profile-close-btn"
                data-close="publicProfileModal">

            CLOSE

        </button>

    </div>

</div>
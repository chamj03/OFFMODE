<div class="modal hidden" id="withdrawModal">

    <div class="modal-box withdraw-modal-box">

        <button type="button"
                class="close-btn"
                data-close="withdrawModal"
                aria-label="닫기">
            &times;
        </button>

        <h2>DELETE ACCOUNT</h2>

        <p class="modal-subtitle">
            LEAVE OFFMODE
        </p>

        <div class="withdraw-notice">

            <h3>회원 탈퇴 안내</h3>

            <p>
                회원 탈퇴 후에는 해당 계정으로
                로그인할 수 없습니다.
            </p>

            <p>
                작성하신 게시글과 댓글은
                삭제되지 않습니다.
            </p>

            <p>
                탈퇴한 계정은 복구할 수 없습니다.
            </p>

        </div>

        <form id="withdrawForm" method="post">

            <label for="withdrawPw">
                PASSWORD
            </label>

            <input type="password"
                   id="withdrawPw"
                   maxlength="128"
                   autocomplete="current-password"
                   placeholder="현재 비밀번호를 입력해 주세요."
                   required>

            <p class="caps-lock-warning hidden"
               id="withdrawPwCapsWarning"
               aria-live="polite">
                Caps Lock이 켜져 있습니다.
            </p>

            <label class="withdraw-confirm-label"
                   for="withdrawConfirm">

                <input type="checkbox"
                       id="withdrawConfirm"
                       required>

                <span>
                    안내 사항을 확인했으며
                    회원 탈퇴에 동의합니다.
                </span>

            </label>

            <button type="submit"
                    class="withdraw-submit-btn">
                DELETE ACCOUNT
            </button>

            <button type="button"
                    class="withdraw-cancel-btn"
                    id="withdrawCancel">
                CANCEL
            </button>

        </form>

    </div>

</div>
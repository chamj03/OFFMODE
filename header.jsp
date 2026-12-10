<%@ page pageEncoding="UTF-8" %>

<header class="header">

    <a href="#home" class="header-logo">
        OFFMODE®
    </a>

    <nav class="header-nav" id="headerNav">

        <a href="#home">HOME</a>

        <a href="#editorial">EDITORIAL</a>

        <a href="#feature">FEATURE</a>

        <a href="#moodboard">MOODBOARD</a>

        <a href="#board">BOARD</a>

        <a href="#archive">ARCHIVE</a>

        <button type="button"
                class="nav-account ${empty sessionScope.sessionNo ? '' : 'hidden'}"
                id="loginOpen">

            LOGIN

        </button>

        <button type="button"
                class="nav-account ${empty sessionScope.sessionNo ? 'hidden' : ''}"
                id="mypageOpen">

            MY PAGE

        </button>

        <button type="button"
                class="nav-account ${empty sessionScope.sessionNo ? 'hidden' : ''}"
                id="logoutBtn">

            LOGOUT

        </button>

    </nav>

</header>
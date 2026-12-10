<%@ page language="java"
    contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8" %>

<%@ taglib prefix="c"
    uri="http://java.sun.com/jsp/jstl/core" %>

<!-- =====================================
     OFFMODE COMMON ALERT
===================================== -->

<c:if test="${not empty msg}">

    <div id="commonAlertMessage" hidden>
        <c:out value="${msg}"/>
    </div>

    <script type="text/javascript">

        (function () {

            var message = document.getElementById(
                "commonAlertMessage"
            );

            if (message) {

                var text = message.textContent
                    || message.innerText;

                if (text) {

                    alert(text.trim());

                }

            }

        })();

    </script>

</c:if>
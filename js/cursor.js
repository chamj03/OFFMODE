/* =====================================
   OFFMODE — CHROME ORB CURSOR
   CONTINUOUS GHOST TRAIL
   CLICK PARTICLE EFFECT
   ES5 COMPATIBLE
===================================== */

(function () {

    "use strict";


    /* =====================================
       01. INITIALIZATION
    ===================================== */

    if (window.OFFMODE_CURSOR_INITIALIZED) {
        return;
    }

    window.OFFMODE_CURSOR_INITIALIZED = true;


    /* =====================================
       02. CURSOR SETTINGS
    ===================================== */

    var CURSOR_SIZE = 42;

    var IMAGE_PATH = "./images/cursor.png";

    var HOVER_SCALE = 1.3;

    var CLICK_SCALE = 0.8;


    /* =====================================
       03. TRAIL SETTINGS
    ===================================== */

    var TRAIL_DURATION = 3000;

    var TRAIL_SPACING = 2;

    var TRAIL_OPACITY = 0.065;

    var TRAIL_MIN_SCALE = 0.45;

    var MAX_TRAIL_POINTS = 2400;


    /* =====================================
       04. PARTICLE SETTINGS
    ===================================== */

    var PARTICLE_MIN_COUNT = 8;

    var PARTICLE_MAX_COUNT = 10;

    var PARTICLE_DURATION = 800;

    var PARTICLE_MIN_SIZE = 2;

    var PARTICLE_MAX_SIZE = 6;

    var PARTICLE_MIN_DISTANCE = 40;

    var PARTICLE_MAX_DISTANCE = 80;

    var MAX_PARTICLES = 150;


    /* =====================================
       05. GLOBAL VARIABLES
    ===================================== */

    var canvas = null;

    var ctx = null;

    var cursorImage = null;

    var ghostImage = null;

    var imageReady = false;

    var enabled = false;

    var visible = false;

    var hovering = false;

    var pressing = false;

    var mouseX = 0;

    var mouseY = 0;

    var currentScale = 1;

    var viewportWidth = 0;

    var viewportHeight = 0;

    var pixelRatio = 1;

    var previousPoint = null;

    var trailPoints = [];

    var particles = [];

    var animationId = null;

    var pointerMedia = null;

    var motionMedia = null;


    /* =====================================
       06. COMMON FUNCTIONS
    ===================================== */

    function getTime() {

        if (window.performance
                && window.performance.now) {

            return window.performance.now();

        }

        return new Date().getTime();

    }


    function random(min, max) {

        return min + Math.random() * (max - min);

    }


    function randomInteger(min, max) {

        return Math.floor(
            random(min, max + 1)
        );

    }


    function clamp(value, min, max) {

        return Math.max(
            min,
            Math.min(max, value)
        );

    }


    /* =====================================
       07. DEVICE CHECK
    ===================================== */

    function isSupportedDevice() {

        if (!pointerMedia || !motionMedia) {

            return false;

        }

        return pointerMedia.matches
            && !motionMedia.matches;

    }


    /* =====================================
       08. CREATE CANVAS
    ===================================== */

    function createCanvas() {

        canvas = document.createElement(
            "canvas"
        );

        canvas.id = "offmodeCursorCanvas";

        canvas.setAttribute(
            "aria-hidden",
            "true"
        );

        canvas.style.pointerEvents = "none";

        document.body.appendChild(canvas);

        ctx = canvas.getContext("2d");

        if (!ctx) {

            document.body.removeChild(canvas);

            canvas = null;

            return false;

        }

        resizeCanvas();

        return true;

    }


    /* =====================================
       09. RESIZE CANVAS
    ===================================== */

    function resizeCanvas() {

        if (!canvas || !ctx) {

            return;

        }

        viewportWidth = window.innerWidth;

        viewportHeight = window.innerHeight;

        pixelRatio = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = Math.round(
            viewportWidth * pixelRatio
        );

        canvas.height = Math.round(
            viewportHeight * pixelRatio
        );

        canvas.style.width =
            viewportWidth + "px";

        canvas.style.height =
            viewportHeight + "px";

        ctx.setTransform(
            pixelRatio,
            0,
            0,
            pixelRatio,
            0,
            0
        );

        ctx.imageSmoothingEnabled = true;

        clearEffects();

    }


    /* =====================================
       10. LOAD CURSOR IMAGE
    ===================================== */

    function loadCursorImage() {

        cursorImage = new Image();

        cursorImage.onload = function () {

            imageReady = true;

            createGhostImage();

            updateDeviceState();

        };

        cursorImage.onerror = function () {

            imageReady = false;

            disableCursor();

            if (window.console) {

                console.warn(
                    "OFFMODE: cursor.png could not be loaded."
                );

            }

        };

        cursorImage.src = IMAGE_PATH;

    }


    /* =====================================
       11. CREATE GHOST IMAGE

       ORIGINAL CURSOR SILHOUETTE
       SILVER GRAY SHADOW
    ===================================== */

    function createGhostImage() {

        ghostImage = document.createElement(
            "canvas"
        );

        ghostImage.width = 128;

        ghostImage.height = 128;

        var ghostContext =
            ghostImage.getContext("2d");

        if (!ghostContext) {

            ghostImage = cursorImage;

            return;

        }

        var ratio = Math.min(

            128 / cursorImage.naturalWidth,

            128 / cursorImage.naturalHeight

        );

        var width =
            cursorImage.naturalWidth * ratio;

        var height =
            cursorImage.naturalHeight * ratio;

        var x = (128 - width) / 2;

        var y = (128 - height) / 2;

        ghostContext.drawImage(
            cursorImage,
            x,
            y,
            width,
            height
        );


        /* KEEP ORIGINAL IMAGE ALPHA */

        ghostContext.globalCompositeOperation =
            "source-atop";

        ghostContext.fillStyle =
            "rgba(165, 165, 165, 0.65)";

        ghostContext.fillRect(
            0,
            0,
            128,
            128
        );

        ghostContext.globalCompositeOperation =
            "source-over";

    }


    /* =====================================
       12. ENABLE CURSOR
    ===================================== */

    function enableCursor() {

        if (!imageReady || enabled) {

            return;

        }

        enabled = true;

        visible = false;

        if (canvas) {

            canvas.style.display = "block";

        }

        startAnimation();

    }


    /* =====================================
       13. DISABLE CURSOR
    ===================================== */

    function disableCursor() {

        enabled = false;

        visible = false;

        hovering = false;

        pressing = false;

        document.documentElement.classList.remove(
            "offmode-cursor-active"
        );

        clearEffects();

        stopAnimation();

        if (canvas) {

            canvas.style.display = "none";

        }

    }


    /* =====================================
       14. UPDATE DEVICE STATE
    ===================================== */

    function updateDeviceState() {

        if (imageReady && isSupportedDevice()) {

            enableCursor();

        } else {

            disableCursor();

        }

    }


    /* =====================================
       15. TEXT INPUT CHECK
    ===================================== */

    function isTextInput(target) {

        while (target
                && target !== document) {

            if (target.nodeType !== 1) {

                target = target.parentNode;

                continue;

            }

            var tagName =
                target.tagName.toLowerCase();

            if (tagName === "textarea") {

                return true;

            }

            if (target.isContentEditable) {

                return true;

            }

            if (tagName === "input") {

                var type = (
                    target.getAttribute("type")
                    || "text"
                ).toLowerCase();

                if (type === "text"
                        || type === "password"
                        || type === "email"
                        || type === "search"
                        || type === "number"
                        || type === "url"
                        || type === "tel") {

                    return true;

                }

            }

            target = target.parentNode;

        }

        return false;

    }


    /* =====================================
       16. INTERACTIVE ELEMENT CHECK
    ===================================== */

    function isInteractive(target) {

        while (target
                && target !== document) {

            if (target.nodeType !== 1) {

                target = target.parentNode;

                continue;

            }

            if (target.disabled) {

                return false;

            }

            var tagName =
                target.tagName.toLowerCase();

            if (tagName === "a"
                    || tagName === "button"
                    || tagName === "select"
                    || tagName === "label") {

                return true;

            }

            if (tagName === "input") {

                return true;

            }

            if (target.getAttribute("role")
                    === "button") {

                return true;

            }

            if (target.hasAttribute("data-action")
                    || target.hasAttribute("data-close")
                    || target.hasAttribute("data-profile-member-no")) {

                return true;

            }

            target = target.parentNode;

        }

        return false;

    }


    /* =====================================
       17. SHOW CUSTOM CURSOR
    ===================================== */

    function showCursor() {

        if (!enabled || !imageReady) {

            return;

        }

        visible = true;

        document.documentElement.classList.add(
            "offmode-cursor-active"
        );

    }


    /* =====================================
       18. HIDE CUSTOM CURSOR
    ===================================== */

    function hideCursor() {

        visible = false;

        hovering = false;

        pressing = false;

        previousPoint = null;

        document.documentElement.classList.remove(
            "offmode-cursor-active"
        );

    }


    /* =====================================
       19. ADD TRAIL POINT
    ===================================== */

    function addTrailPoint(x, y, time, scale) {

        trailPoints.push({

            x: x,

            y: y,

            time: time,

            scale: scale

        });

        if (trailPoints.length
                > MAX_TRAIL_POINTS) {

            trailPoints.splice(

                0,

                trailPoints.length
                    - MAX_TRAIL_POINTS

            );

        }

    }


    /* =====================================
       20. CONTINUOUS TRAIL INTERPOLATION

       CONNECT EVERY 2PX
    ===================================== */

    function updateTrail(x, y, time) {

        if (!previousPoint) {

            addTrailPoint(
                x,
                y,
                time,
                currentScale
            );

            previousPoint = {

                x: x,

                y: y,

                time: time

            };

            return;

        }

        var dx = x - previousPoint.x;

        var dy = y - previousPoint.y;

        var distance = Math.sqrt(
            dx * dx + dy * dy
        );

        if (distance < TRAIL_SPACING) {

            return;

        }

        var steps = Math.ceil(
            distance / TRAIL_SPACING
        );

        var startTime = Math.max(
            previousPoint.time,
            time - 100
        );

        for (var i = 1; i <= steps; i++) {

            var progress = i / steps;

            var pointX =
                previousPoint.x + dx * progress;

            var pointY =
                previousPoint.y + dy * progress;

            var pointTime =
                startTime
                + (time - startTime) * progress;

            addTrailPoint(

                pointX,

                pointY,

                pointTime,

                currentScale

            );

        }

        previousPoint = {

            x: x,

            y: y,

            time: time

        };

    }


    /* =====================================
       21. REMOVE EXPIRED TRAIL
    ===================================== */

    function removeExpiredTrail(time) {

        var removeCount = 0;

        for (var i = 0;
                i < trailPoints.length;
                i++) {

            if (time - trailPoints[i].time
                    >= TRAIL_DURATION) {

                removeCount++;

            } else {

                break;

            }

        }

        if (removeCount > 0) {

            trailPoints.splice(
                0,
                removeCount
            );

        }

    }


    /* =====================================
       22. DRAW CONTINUOUS GHOST TRAIL
    ===================================== */

    function drawTrail(time) {

        if (!ghostImage) {

            return;

        }

        removeExpiredTrail(time);

        ctx.save();

        for (var i = 0;
                i < trailPoints.length;
                i++) {

            var point = trailPoints[i];

            var age = time - point.time;

            var life = clamp(

                1 - age / TRAIL_DURATION,

                0,

                1

            );


            /* GRADUAL FADE */

            var opacity =
                TRAIL_OPACITY * life * life;


            /* GRADUAL SIZE REDUCTION */

            var scale =
                TRAIL_MIN_SCALE
                + (1 - TRAIL_MIN_SCALE) * life;

            var size =
                CURSOR_SIZE
                * scale
                * point.scale;

            ctx.globalAlpha = opacity;

            ctx.drawImage(

                ghostImage,

                point.x - size / 2,

                point.y - size / 2,

                size,

                size

            );

        }

        ctx.restore();

    }


    /* =====================================
       23. CREATE CLICK PARTICLES

       RANDOM 8 - 10 PARTICLES
    ===================================== */

    function createParticles(x, y) {

        var count = randomInteger(

            PARTICLE_MIN_COUNT,

            PARTICLE_MAX_COUNT

        );

        var time = getTime();

        var startAngle = random(
            0,
            Math.PI * 2
        );

        for (var i = 0; i < count; i++) {

            var angle =
                startAngle
                + (Math.PI * 2 / count) * i
                + random(-0.15, 0.15);

            particles.push({

                x: x,

                y: y,

                angle: angle,

                distance: random(

                    PARTICLE_MIN_DISTANCE,

                    PARTICLE_MAX_DISTANCE

                ),

                size: random(

                    PARTICLE_MIN_SIZE,

                    PARTICLE_MAX_SIZE

                ),

                rotation: random(
                    0,
                    Math.PI * 2
                ),

                rotationSpeed: random(
                    -2,
                    2
                ),

                type: Math.random() > 0.35
                    ? "star"
                    : "chrome",

                time: time,

                duration: PARTICLE_DURATION

            });

        }

        if (particles.length > MAX_PARTICLES) {

            particles.splice(

                0,

                particles.length - MAX_PARTICLES

            );

        }

    }


    /* =====================================
       24. DRAW SILVER STAR
    ===================================== */

    function drawStar(size) {

        var inner = size * 0.23;

        var gradient =
            ctx.createLinearGradient(

                -size,

                -size,

                size,

                size

            );

        gradient.addColorStop(
            0,
            "#ffffff"
        );

        gradient.addColorStop(
            0.35,
            "#bcbcbc"
        );

        gradient.addColorStop(
            0.55,
            "#ffffff"
        );

        gradient.addColorStop(
            1,
            "#777777"
        );

        ctx.fillStyle = gradient;

        ctx.beginPath();

        ctx.moveTo(0, -size);

        ctx.lineTo(inner, -inner);

        ctx.lineTo(size, 0);

        ctx.lineTo(inner, inner);

        ctx.lineTo(0, size);

        ctx.lineTo(-inner, inner);

        ctx.lineTo(-size, 0);

        ctx.lineTo(-inner, -inner);

        ctx.closePath();

        ctx.fill();

    }


    /* =====================================
       25. DRAW CHROME FRAGMENT
    ===================================== */

    function drawChromeFragment(size) {

        var gradient =
            ctx.createLinearGradient(

                -size,

                -size,

                size,

                size

            );

        gradient.addColorStop(
            0,
            "#ffffff"
        );

        gradient.addColorStop(
            0.3,
            "#dddddd"
        );

        gradient.addColorStop(
            0.5,
            "#555555"
        );

        gradient.addColorStop(
            0.7,
            "#eeeeee"
        );

        gradient.addColorStop(
            1,
            "#999999"
        );

        ctx.fillStyle = gradient;

        ctx.beginPath();

        ctx.moveTo(
            0,
            -size
        );

        ctx.lineTo(
            size * 0.4,
            0
        );

        ctx.lineTo(
            0,
            size * 0.8
        );

        ctx.lineTo(
            -size * 0.4,
            0
        );

        ctx.closePath();

        ctx.fill();

    }


    /* =====================================
       26. DRAW CLICK PARTICLES
    ===================================== */

    function drawParticles(time) {

        for (var i = particles.length - 1;
                i >= 0;
                i--) {

            var particle = particles[i];

            var age =
                time - particle.time;

            if (age >= particle.duration) {

                particles.splice(i, 1);

                continue;

            }

            var progress = clamp(

                age / particle.duration,

                0,

                1

            );


            /* SMOOTH EXPANSION */

            var eased =
                1 - Math.pow(1 - progress, 3);

            var distance =
                particle.distance * eased;

            var x =
                particle.x
                + Math.cos(particle.angle)
                * distance;

            var y =
                particle.y
                + Math.sin(particle.angle)
                * distance;


            /* GRADUAL FADE */

            var opacity =
                Math.pow(1 - progress, 1.5);

            var size =
                particle.size
                * (1 - progress * 0.5);

            ctx.save();

            ctx.translate(x, y);

            ctx.rotate(

                particle.rotation
                + progress
                * particle.rotationSpeed

            );

            ctx.globalAlpha = opacity;


            /* PARTICLE GLOW */

            ctx.shadowColor =
                "rgba(255, 255, 255, 0.6)";

            ctx.shadowBlur = 3;


            /* PARTICLE TYPE */

            if (particle.type === "star") {

                drawStar(size);

            } else {

                drawChromeFragment(size);

            }

            ctx.restore();

        }

    }


    /* =====================================
       27. DRAW MAIN CURSOR
    ===================================== */

    function drawCursor(time) {

        if (!visible || !imageReady) {

            return;

        }

        var targetScale = 1;

        if (hovering) {

            targetScale = HOVER_SCALE;

        }

        if (pressing) {

            targetScale =
                targetScale * CLICK_SCALE;

        }

        currentScale += (

            targetScale - currentScale

        ) * 0.16;


        /* PSEUDO 3D ROTATION */

        var rotation =
            Math.sin(time / 1100) * 0.10;

        var horizontalScale =
            0.94
            + Math.cos(time / 850) * 0.06;


        /* ORIGINAL IMAGE RATIO */

        var ratio = Math.min(

            CURSOR_SIZE / cursorImage.naturalWidth,

            CURSOR_SIZE / cursorImage.naturalHeight

        );

        var width =
            cursorImage.naturalWidth
            * ratio
            * currentScale;

        var height =
            cursorImage.naturalHeight
            * ratio
            * currentScale;

        ctx.save();

        ctx.translate(
            mouseX,
            mouseY
        );

        ctx.rotate(rotation);

        ctx.scale(
            horizontalScale,
            1
        );

        ctx.globalAlpha = 1;


        /* SUBTLE SHADOW */

        ctx.shadowColor =
            "rgba(0, 0, 0, 0.5)";

        ctx.shadowBlur = 4;


        /* DRAW CHROME ORB */

        ctx.drawImage(

            cursorImage,

            -width / 2,

            -height / 2,

            width,

            height

        );

        ctx.restore();

    }


    /* =====================================
       28. ANIMATION FRAME
    ===================================== */

    function render() {

        animationId = null;

        if (!enabled || !ctx) {

            return;

        }

        var time = getTime();

        ctx.clearRect(

            0,

            0,

            viewportWidth,

            viewportHeight

        );


        /* DRAW ORDER */

        drawTrail(time);

        drawParticles(time);

        drawCursor(time);

        animationId =
            window.requestAnimationFrame(render);

    }


    /* =====================================
       29. START ANIMATION
    ===================================== */

    function startAnimation() {

        if (animationId !== null) {

            return;

        }

        animationId =
            window.requestAnimationFrame(render);

    }


    /* =====================================
       30. STOP ANIMATION
    ===================================== */

    function stopAnimation() {

        if (animationId !== null) {

            window.cancelAnimationFrame(
                animationId
            );

            animationId = null;

        }

    }


    /* =====================================
       31. CLEAR EFFECTS
    ===================================== */

    function clearEffects() {

        trailPoints = [];

        particles = [];

        previousPoint = null;

        if (ctx) {

            ctx.clearRect(

                0,

                0,

                viewportWidth,

                viewportHeight

            );

        }

    }


    /* =====================================
       32. POINTER MOVE
    ===================================== */

    function handlePointerMove(event) {

        if (!enabled || !imageReady) {

            return;

        }

        if (event.pointerType === "touch") {

            hideCursor();

            clearEffects();

            return;

        }

        mouseX = event.clientX;

        mouseY = event.clientY;


        /* TEXT INPUT */

        if (isTextInput(event.target)) {

            hideCursor();

            clearEffects();

            return;

        }


        /* CUSTOM CURSOR */

        showCursor();

        hovering =
            isInteractive(event.target);


        /* CONTINUOUS TRAIL */

        updateTrail(

            mouseX,

            mouseY,

            getTime()

        );

    }


    /* =====================================
       33. POINTER DOWN
    ===================================== */

    function handlePointerDown(event) {

        if (!enabled || !imageReady) {

            return;

        }

        if (event.pointerType === "touch") {

            return;

        }

        if (event.button !== 0) {

            return;

        }

        if (isTextInput(event.target)) {

            hideCursor();

            return;

        }

        mouseX = event.clientX;

        mouseY = event.clientY;

        showCursor();

        pressing = true;


        /* CLICK PARTICLES ONLY */

        createParticles(

            mouseX,

            mouseY

        );

    }


    /* =====================================
       34. POINTER UP
    ===================================== */

    function handlePointerUp() {

        pressing = false;

    }


    /* =====================================
       35. POINTER LEAVE
    ===================================== */

    function handlePointerLeave(event) {

        if (!event.relatedTarget) {

            hideCursor();

        }

    }


    /* =====================================
       36. WINDOW BLUR
    ===================================== */

    function handleWindowBlur() {

        hideCursor();

        clearEffects();

    }


    /* =====================================
       37. VISIBILITY CHANGE
    ===================================== */

    function handleVisibilityChange() {

        if (document.hidden) {

            hideCursor();

            clearEffects();

            stopAnimation();

        } else if (enabled) {

            startAnimation();

        }

    }


    /* =====================================
       38. SCROLL TARGET UPDATE
    ===================================== */

    function handleScroll() {

        if (!enabled || !visible) {

            return;

        }

        var target =
            document.elementFromPoint(

                mouseX,

                mouseY

            );

        if (!target) {

            return;

        }

        if (isTextInput(target)) {

            hideCursor();

            clearEffects();

            return;

        }

        hovering = isInteractive(target);

    }


    /* =====================================
       39. MEDIA QUERY EVENTS
    ===================================== */

    function bindMediaChange(media) {

        if (media.addEventListener) {

            media.addEventListener(

                "change",

                updateDeviceState

            );

        } else if (media.addListener) {

            media.addListener(
                updateDeviceState
            );

        }

    }


    /* =====================================
       40. BIND EVENTS
    ===================================== */

    function bindEvents() {

        if (window.PointerEvent) {

            document.addEventListener(

                "pointermove",

                handlePointerMove,

                false

            );

            document.addEventListener(

                "pointerdown",

                handlePointerDown,

                false

            );

            document.addEventListener(

                "pointerup",

                handlePointerUp,

                false

            );

            document.addEventListener(

                "pointercancel",

                handleWindowBlur,

                false

            );

            document.addEventListener(

                "pointerout",

                handlePointerLeave,

                false

            );

        } else {

            document.addEventListener(

                "mousemove",

                handlePointerMove,

                false

            );

            document.addEventListener(

                "mousedown",

                handlePointerDown,

                false

            );

            document.addEventListener(

                "mouseup",

                handlePointerUp,

                false

            );

            document.addEventListener(

                "mouseout",

                handlePointerLeave,

                false

            );

        }


        /* WINDOW EVENTS */

        window.addEventListener(

            "resize",

            resizeCanvas,

            false

        );

        window.addEventListener(

            "blur",

            handleWindowBlur,

            false

        );

        window.addEventListener(

            "scroll",

            handleScroll,

            true

        );

        document.addEventListener(

            "visibilitychange",

            handleVisibilityChange,

            false

        );


        /* MEDIA EVENTS */

        bindMediaChange(pointerMedia);

        bindMediaChange(motionMedia);

    }


    /* =====================================
       41. INITIALIZE
    ===================================== */

    function initialize() {

        if (!window.matchMedia
                || !window.requestAnimationFrame) {

            return;

        }

        pointerMedia = window.matchMedia(

            "(hover: hover) and (pointer: fine)"

        );

        motionMedia = window.matchMedia(

            "(prefers-reduced-motion: reduce)"

        );

        if (!createCanvas()) {

            return;

        }

        canvas.style.display = "none";

        bindEvents();

        loadCursorImage();

    }


    /* =====================================
       42. DOM READY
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
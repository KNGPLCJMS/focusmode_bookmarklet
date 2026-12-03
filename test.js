
javascript:(function(){
    var OVERLAY_ID = "focus-lock-overlay";
    var REOPEN_ID = "focus-reopen-btn";

    var oldOverlay = document.getElementById(OVERLAY_ID);
    var oldButton = document.getElementById(REOPEN_ID);

    if(oldOverlay) oldOverlay.remove();
    if(oldButton) oldButton.remove();

    document.documentElement.style.filter = "grayscale(100%)";

    var expiry = 0;
    var overlay;
    var reopenBtn;
    var countdown;
    var timerInterval;

    function createOverlay(){
        overlay = document.createElement("div");
        overlay.id = OVERLAY_ID;

        Object.assign(overlay.style,{
            position:"fixed",
            inset:"0",
            zIndex:"999999",
            background:"rgba(0,0,0,0.9)",
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
            fontFamily:"Arial,sans-serif",
            color:"white"
        });

        var panel = document.createElement("div");

        Object.assign(panel.style,{
            position:"relative",
            background:"cadetblue",
            borderRadius:"15px",
            padding:"30px",
            width:"290px",
            textAlign:"center",
            boxSizing:"border-box",
            boxShadow:"0 10px 40px rgba(0,0,0,0.4)"
        });

        overlay.appendChild(panel);
        document.documentElement.appendChild(overlay);

        return panel;
    }

    function createReopenButton(){
        reopenBtn = document.createElement("button");
        reopenBtn.id = REOPEN_ID;
        reopenBtn.textContent = "Focus Timer";

        Object.assign(reopenBtn.style,{
            position:"fixed",
            bottom:"20px",
            right:"20px",
            zIndex:"1000000",
            padding:"12px 18px",
            border:"none",
            borderRadius:"10px",
            background:"cadetblue",
            color:"white",
            fontWeight:"bold",
            cursor:"pointer",
            display:"none"
        });

        reopenBtn.onclick = function(){
            overlay.style.display = "flex";
            reopenBtn.style.display = "none";
        };

        document.documentElement.appendChild(reopenBtn);
    }

    function addHideButton(panel){
        var hideBtn = document.createElement("button");
        hideBtn.textContent = "Hide";

        Object.assign(hideBtn.style,{
            padding:"10px 25px",
            marginTop:"15px",
            border:"none",
            borderRadius:"6px",
            cursor:"pointer"
        });

        hideBtn.onclick = function(){
            overlay.style.display = "none";
            reopenBtn.style.display = "block";
        };

        panel.appendChild(hideBtn);
    }

    function updateCountdown(){
        var remaining = expiry - Date.now();

        if(remaining <= 0){
            clearInterval(timerInterval);
            document.documentElement.style.filter = "";
            if(overlay) overlay.remove();
            if(reopenBtn) reopenBtn.remove();

            location.replace("about:blank");
            return;
        }

        var minutes = Math.floor(remaining / 60000);
        var seconds = Math.floor((remaining % 60000) / 1000);

        countdown.textContent =
            minutes + ":" + String(seconds).padStart(2,"0");
    }

    function startTimer(){
        var panel = createOverlay();

        var title = document.createElement("h2");
        title.textContent = "Timer Started";

        countdown = document.createElement("h1");
        countdown.style.fontSize = "42px";

        var message = document.createElement("p");
        message.textContent = "Stay focused.";

        panel.appendChild(title);
        panel.appendChild(countdown);
        panel.appendChild(message);

        createReopenButton();
        addHideButton(panel);

        updateCountdown();

        clearInterval(timerInterval);
        timerInterval = setInterval(updateCountdown,250);
    }

    function showDurationSelection(){
        var panel = createOverlay();

        var title = document.createElement("h2");
        title.textContent = "Focus Mode";

        var subtitle = document.createElement("p");
        subtitle.textContent = "Select timer duration";

        panel.appendChild(title);
        panel.appendChild(subtitle);

        [5,10,15,30].forEach(function(minutes){
            var btn = document.createElement("button");
            btn.textContent = minutes + " minutes";

            Object.assign(btn.style,{
                display:"block",
                width:"100%",
                padding:"12px",
                margin:"8px 0",
                border:"none",
                borderRadius:"6px",
                cursor:"pointer",
                fontSize:"15px"
            });

            btn.onclick = function(){
                expiry = Date.now() + minutes * 60000;
                overlay.remove();
                startTimer();
            };

            panel.appendChild(btn);
        });
    }

    showDurationSelection();
})();

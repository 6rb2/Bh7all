<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/moment.js/2.29.4/moment.min.js"></script>
    <style>
        .chat-clock-container {
            position: relative;
            top: 0;
            left: 0;
            width: 100%;
            background-image: url(https://up6.cc/2025/02/173912904532253.png);
            background-size: cover;
            padding: 10px 0;
            text-align: center;
            z-index: 99999;
            border: 1px solid #000;
            border-radius: 0px 8px 0px 8px;
            margin-bottom: 5px;
        }
        .digital-clock {
            font-family: monospace;
            font-size: 18px;
            font-weight: bold;
            color: #fff;
            text-shadow: 0 0 5px #000;
            letter-spacing: 1px;
        }
        @media (max-width: 768px) {
            .digital-clock {
                font-size: 14px;
            }
        }
    </style>
</head>
<body>

<script>
$(document).ready(function() {
    if($('#chats').length > 0) {
        $('#chats').before('<div class="chat-clock-container"><div id="clock" class="digital-clock">loading ...</div></div>');
        
        function updateClock() {
            $('#clock').html(moment().format('D MMMM YYYY - hh:mm:ss'));
        }
        updateClock();
        setInterval(updateClock, 1000);
    }
    
    $('#chats')['append'](`
        <div id="balloon-container" style="position: relative; margin-top: 20px; margin-bottom: 10px; text-align: center; clear: both;">
            <button class="balloon-btn" id="balloonBtn" style="width: 55px; height: 55px; border-radius: 50%; border: none; cursor: pointer; font-size: 30px; background: radial-gradient(circle at 30% 30%, #ff9acb, #ff4fd8, #8b5cf6); color: #fff; box-shadow: 0 5px 15px rgba(0,0,0,.2), inset 0 0 8px rgba(255,255,255,.25); display: inline-flex; align-items: center; justify-content: center; animation: floaty 3s ease-in-out infinite; transition: transform 0.2s;">
                🎁
            </button>
        </div>
        <style>
            .balloon-btn:active {
                transform: scale(0.95);
            }
            @keyframes floaty {
                0%,100% { transform: translateY(0); }
                50% { transform: translateY(-5px); }
            }
            .confetti {
                position: fixed;
                top: -20px;
                opacity: 1;
                z-index: 9998;
                pointer-events: none;
                animation: fall linear forwards;
            }
            @keyframes fall {
                to {
                    transform: translateY(120vh) rotate(540deg);
                    opacity: 0.9;
                }
            }
        </style>
    `);
    
    function showConfetti(count) {
        const colors = ['#ff4fd8', '#ff0080', '#8b5cf6', '#5f00ff', '#00e5ff', '#00c3ff', '#4fdd79', '#00ff9d', '#ffd54f', '#ffb300', '#ff6b6b', '#ff1744', '#ffffff'];
        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            const color = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.background = color;
            const size = 7 + Math.random() * 4;
            if (Math.random() < 0.5) {
                confetti.style.width = size + 'px';
                confetti.style.height = size + 'px';
                confetti.style.borderRadius = '2px';
            } else {
                confetti.style.width = size + 'px';
                confetti.style.height = size + 'px';
                confetti.style.borderRadius = '50%';
            }
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = -20 - Math.random() * 40 + 'px';
            confetti.style.animationDuration = 2.5 + Math.random() * 2.5 + 's';
            confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 6000);
        }
    }
    
    $('#balloonBtn')['on']('click', function() {
        showConfetti(120);
    });
    
    $(`<center><div id="sultan13"><a class="btn minix btn-primary sultanbtn" target="_blank" href="https://07z.net">شات بحــه</a><a class="btn minix btn-primary sultanbtn" target="_blank" href="https://8moud.com">شات غمــوض</a><a class="btn minix btn-primary sultanbtn" target="_blank" href="https://chatmalaki.com">شات ملاكــي</a><a class="btn minix btn-primary sultanbtn" target="_blank" href="">مواقعنــا</a></div></center>`).insertBefore('.nav.nav-tabs');
    
    $(`<div><marquee direction="right" width="100%" class="bg" onmouseover="this.stop()" onmouseout="this.start()" scrolldelay="0" scrollamount="4" style="text-align:center;height:23px;color:#ffffff;font-family:jazeera,FontAwesome;margin-right:-1px;margin-top:5px;border-radius:0px 10px 0px 10px;width:100%;padding:1px;">منورين حياكم جميعاً : [ شات بحـــه الصوتي للجوال ] ، مسابقات ، فعاليات ، جوائز - نتمنـى لكم قضاء أطيب الاوقات | الاداره ..</marquee></div>`).insertBefore('div#tlogins .lonline.light.break');
    
    $("<div class='fr borderg' style='padding:2px;background-color:white;margin-right:4px;border-radius:0px 10px 0px 10px;'><a href='#' style='font-weight:bold;color:#000;'>طـــرب ديزاين</a></div>").insertAfter($(".loginstat"));
    
    $(`<style>#sultan13{margin-top:4px;}#sultan13 a.sultanbtn{width:85px;padding:1px;height:22px;border-radius:0px 10px 0px 10px !important;margin:1px;}#sultan13 a.sultanbtn:hover{transform:scale(1.05);box-shadow:0 0 5px rgba(0,0,0,0.5);}div#l1 input#u1,div#l2 input#u2,div#l2 input#pass1,div#l3 input#u3,div#l3 input#pass2{border-radius:0px 10px 0px 10px !important;border:2px solid #999999 !important;text-align:center;height:27px!important;box-shadow:none !important;outline:none !important;}div#l1 input#u1{width:100%!important;margin-top:2px!important;}div#l2 input#u2,div#l2 input#pass1,div#l3 input#u3,div#l3 input#pass2{width:49%!important;float:right;margin:2px 3px 2px 0;}div#l1 button,div#l2 button,div#l3 button{border-radius:0px 10px 0px 10px !important;height:27px;width:90%!important;margin-top:4px!important;margin-left:auto!important;margin-right:0!important;}div#l1 button:hover,div#l2 button:hover,div#l3 button:hover{transform:scale(1.05);box-shadow:0 0 5px rgba(0,0,0,0.5);}.nav-tabs{background-color:#bfbfbfa6!important;border-radius:0px 10px 0px 10px !important;margin-top:2px!important;float:right;padding:3px 1px;border-top:3px solid #2E576E;height:30px!important;}#tlogins .fa.fa-eye{position:relative;margin:-30px 17px 2px 0!important;color:inherit!important;}ul.nav.nav-tabs.fl li a{text-align:center;padding:0!important;border:0;color:#2E576E;border-radius:0px 10px 0px 10px !important;background:#fff;}ul.nav-tabs.fl li{width:33.3%;margin-left:0;border-radius:0px 10px 0px 10px !important;margin-bottom:4px!important;}</style>`).prependTo('body');
    
    $(`<style>#upro .light.fl.pro.break{background-color:#000!important;background-image:linear-gradient(225deg,#e5e8f7 0%,#fff 29%,#fafafc 67%,#e5e8f7 100%);}</style>`).appendTo('body');
    
    $(`<style>#sultan{color:#f00!important;}#room .btn-primary,#d0 .label-primary,#settings .label-primary,#settings .btn-primary,.corner.border.label.label-primary,.modal-header.label-primary,.head.d-flex.nosel.bg.fl,.rsave.btn.btn-primary.fr,.fa.fa-send.sndpm.fl.btn.btn-primary,.fr.fa.fa-share-alt.sndfile.fl.btn.btn-primary,.fr.fa.fa-share-alt.sndfilebc.fl.btn.btn-primary,.bdel.corner.btn.minix.btn-primary.fa.fa-times,.fa.fa-send.sndbc.fl.btn.btn-primary,.btn.btn-primary.u-nickc.fr.fa.fa-save,.label.fl.label-primary,button.rsave.btn.btn-primary.fl,#users .nosel.ninr.fl.uzr.label.bg{border-radius:0px 8px 0px 8px!important;border:1px solid #000;background-image:url(https://up6.cc/2025/02/173912904532253.png);background-size:cover;color:#fff;}#room #mic{background-image:url(https://up6.cc/2025/02/173912904532253.png);background-size:cover;border-radius:0px 6px 6px 6px!important;}</style>`).appendTo('body');
    
    $('.nonot').remove();
    
    $(`<style>#mic .mic{text-align:center;width:56px;background-color:#ffffff;border:2px solid #afbfc2!important;border-radius:30% 1%!important;margin:1px!important;height:47px!important;background-position:center!important;background-repeat:no-repeat!important;background-size:cover;}#chats .fitimg.u-pic{height:52px!important;border:1px solid;border-radius:100px;box-shadow:0 0 0px rgb(0,0,0),inset 0 0 4px rgb(0,0,0),0 0 0 0px #707070;margin-left:-10px;}#chats img.ustat{width:11px!important;height:11px!important;border-radius:50px;border:1px solid #000;box-shadow:0 0 3px rgb(0,0,0),inset 0 0 4px rgb(0,0,0);margin-left:1px;margin-top:1px;}#chats .d-flex.fl{background-image:url(https://up6.cc/2026/03/177354194520751.jpg);background-size:cover;}#chats .mini.u-msg.dots{color:#000!important;}#d2bc{background-color:#000!important;background-image:url(https://up6.cc/2026/03/177498669806721.jpg);background-size:100%;}#upro .modal-header.label-primary,#d0,.broadcasters,#rooms .label-primary,#users .nosel.ninr.fl.uzr.label.bg{border-radius:0px 8px 0px 8px!important;border:1px solid #000;background-image:url(https://up6.cc/2025/02/173912904532253.png);color:#fff;}#users img.co{border-radius:0px 8px 0px 8px!important;transform:rotate(20deg);margin-top:2px!important;}#dpnl{background-image:url(https://up6.cc/2025/02/173912904532253.png);background-size:100%!important;}</style>`).appendTo('body');
    
    $('style').last().append('#TH_PM_EMPTY{display:none!important;}#chats{background-image:url(https://up6.cc/2026/03/177498574705441.jpeg);background-size:100%;}');
    
    $(`<style>
        #d2 {
            background-image: url('https://up6.cc/2026/05/177784348529851.jpg') !important;
            background-size: cover !important;
            background-position: center !important;
            background-attachment: fixed !important;
        }

        #d2 .uzr {
            width: 95% !important;
            margin: 10px auto !important;
            background-image: url('https://up6.cc/2026/05/177784348529851.jpg') !important;
            background-size: cover !important;
            background-position: center !important;
            background-color: transparent !important;
            border-radius: 7px !important;
            box-shadow: 0px 2px 6px rgba(255, 192, 203, 0.8) !important;
            padding: 5px !important;
            border: none !important;
            display: flex !important;
            flex-direction: row-reverse !important;
            align-items: flex-start !important;
            overflow: hidden !important;
        }
        
        #d2 .uzr.hmsg {
            background-image: url('https://up6.cc/2026/05/177784348529851.jpg') !important;
            background-color: transparent !important;
        }
        
        #d2 .uzr .u-pic {
            border-radius: 50% !important;
            width: 52px !important;
            height: 52px !important;
            min-width: 52px !important;
            margin-left: 8px !important;
            margin-right: 0px !important;
            float: none !important;
        }
        
        #d2 .uzr .flex-fill {
            display: flex !important;
            flex-direction: column !important;
            width: 100% !important;
        }
        
        #d2 .Del_com {
            margin-top: 5px !important;
            margin-right: 0px !important;
            margin-left: auto !important;
        }
        
        #d2 .u-topic {
            margin-right: 0px !important;
            display: inline-block !important;
        }

        #d2 .uzr .d-flex {
            justify-content: center !important;
            align-items: center !important;
            width: 100% !important;
        }
    </style>`).appendTo('body');
});

(function(){
    function installSeal() {
        var container = document.getElementById("lonline");
        if(!container) return false;
        
        if(container.querySelector(".lounge-seal")) return true;
        
        console.log("🔄 تثبيت الختم...");
        
        container.classList.add("lounge-seal-ready");
        
        container.style.position = "relative";
        container.style.display = "flex";
        container.style.alignItems = "center";
        container.style.justifyContent = "center";
        container.style.minHeight = "355px";
        container.style.height = "auto";
        container.style.padding = "12px 20px 22px";
        container.style.boxSizing = "border-box";
        container.style.backgroundColor = "#fafafa";
        container.style.outline = "1px solid lightgray";
        container.style.width = "100%";
        container.style.borderRadius = "0 0 24px 24px";
        
        var hideStyle = document.getElementById("seal-hide-style");
        if(!hideStyle) {
            hideStyle = document.createElement("style");
            hideStyle.id = "seal-hide-style";
            hideStyle.textContent = `
            #lonline > .fl,
            #lonline > .uzr,
            #lonline > div.fl.hand.nosel.uzr.uhtml {
                display: none !important;
            }
            `;
            document.head.appendChild(hideStyle);
        }
        
        var box = document.createElement("div");
        box.className = "lounge-seal";
        box.style.setProperty("--seal-flower-url", "url('https://up6.cc/2026/04/177748086260361.png')");
        box.innerHTML = `<div class="seal-flower-wrap"><span class="seal-flower-wreath"></span><div class="seal-circle"><span class="seal-rim"></span><span class="seal-rim-2"></span><span class="ring-outer"></span><span class="ring-inner"></span><span class="ring-core"></span><img src="https://up6.cc/2026/04/177747957981641.png" alt=""></div></div><div class="seal-text">مرحبا بكم في شات بحــه</div><div class="seal-line"></div><div class="seal-sub">كونوا لطفاء فالعالم سيء بما يكفي</div><div style="margin-top:12px;direction:ltr;font-size:12px;color:#c47c7b;font-weight:500"><span style="display:inline-block;margin-left:8px;">Designed by <strong style="color:#e8917a">6rb</strong></span><span style="display:inline-block;margin-right:8px;">|</span><span style="display:inline-block;">تصميم : <strong style="color:#e8917a">طــرب</strong></span></div>`;
        
        container.appendChild(box);
        return true;
    }
    
    if(!document.getElementById("seal-main-style")) {
        var style = document.createElement("style");
        style.id = "seal-main-style";
        style.textContent = `
        #lonline.lounge-seal-ready {
            visibility: visible !important;
        }
        .lounge-seal {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            bottom: 0 !important;
            width: 100% !important;
            height: 100% !important;
            z-index: 99999 !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            text-align: center !important;
            direction: rtl !important;
            background: rgba(250,250,250,0.95) !important;
            backdrop-filter: blur(2px);
        }
        @keyframes loungeRoyalOuter{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes loungeRoyalInner{from{transform:rotate(0deg)}to{transform:rotate(-360deg)}}
        .seal-flower-wrap{position:relative;width:315px;height:292px;margin:0 auto}
        .seal-flower-wreath{position:absolute;left:50%;top:50%;width:315px;height:315px;z-index:1;transform:translate(-50%,-50%);background-image:var(--seal-flower-url);background-repeat:no-repeat;background-position:center;background-size:contain;opacity:.96;pointer-events:none}
        .seal-circle{width:176px;height:176px;border-radius:50%;position:absolute;left:calc(50% + 3px);top:50%;transform:translate(-50%,-45%);overflow:hidden;z-index:3;background:radial-gradient(circle at 34% 30%,#fffefa 0,#fbf5ef 34%,#f2e8dd 68%,#eadccf 100%);border:2px solid rgba(196,124,123,.48);box-shadow:0 0 0 1px rgba(255,255,255,.78) inset,0 0 0 7px rgba(196,124,123,.065),0 14px 34px rgba(0,0,0,.085),inset 0 1px 10px rgba(255,255,255,.56),inset 0 -8px 18px rgba(142,102,78,.05)}
        .seal-circle .seal-rim{position:absolute;inset:6px;border-radius:50%;border:1px solid rgba(196,124,123,.28);pointer-events:none}
        .seal-circle .seal-rim-2{position:absolute;inset:10px;border-radius:50%;border:1px solid rgba(188,158,112,.24);pointer-events:none}
        .seal-circle .ring-outer{position:absolute;inset:14px;border-radius:50%;border:1.5px solid rgba(196,124,123,.42);animation:loungeRoyalOuter 10s linear infinite;transform-origin:50% 50%;pointer-events:none}
        .seal-circle .ring-outer::before,.seal-circle .ring-outer::after{content:"";position:absolute;width:6px;height:6px;border-radius:50%;background:#c47c7b;top:50%;margin-top:-3px;box-shadow:0 0 0 2px rgba(255,249,240,.96),0 1px 5px rgba(196,124,123,.28)}
        .seal-circle .ring-outer::before{left:-3px}
        .seal-circle .ring-outer::after{right:-3px}
        .seal-circle .ring-inner{position:absolute;inset:25px;border-radius:50%;border:1px dashed rgba(196,124,123,.46);animation:loungeRoyalInner 10s linear infinite;transform-origin:50% 50%;pointer-events:none}
        .seal-circle .ring-core{position:absolute;inset:36px;border-radius:50%;border:1px solid rgba(188,158,112,.24);pointer-events:none}
        .seal-circle img{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);height:94px;max-width:118px;opacity:.99;z-index:3}
        .seal-text{margin-top:-2px;font-size:24px;line-height:1.9;font-weight:700;color:#000000;text-shadow:0 1px 0 rgba(255,255,255,.55)}
        .seal-line{width:96px;height:2px;margin:10px auto 8px;border-radius:99px;background:linear-gradient(90deg,transparent,rgba(188,158,112,.52),rgba(196,124,123,.62),rgba(188,158,112,.52),transparent)}
        .seal-sub{margin-top:0;font-size:14px;line-height:1.95;color:#000000}
        @media (max-width:520px){.seal-flower-wrap{width:250px;height:218px}.seal-flower-wreath{width:252px;height:252px}.seal-circle{width:148px;height:148px;left:calc(50% + 2px)}.seal-circle img{height:80px}.seal-text{font-size:20px;margin-top:-10px}}
        `;
        document.head.appendChild(style);
    }
    
    setTimeout(installSeal, 500);
    
    var observer = new MutationObserver(function(mutations) {
        for(var i = 0; i < mutations.length; i++) {
            if(mutations[i].type === 'childList') {
                var container = document.getElementById("lonline");
                if(container && !container.querySelector(".lounge-seal")) {
                    setTimeout(installSeal, 100);
                }
            }
        }
    });
    
    var waitForContainer = setInterval(function() {
        var container = document.getElementById("lonline");
        if(container) {
            clearInterval(waitForContainer);
            observer.observe(container, { childList: true, subtree: true });
            console.log("✅ مراقبة #lonline بدأت - الختم لن يختفي بعد الآن");
        }
    }, 200);
})();
</script>
</body>
</html>

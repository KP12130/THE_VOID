const URL_MAP = {
    '/qwe8rty2uiop9as': 1,
    '/zxc5vbn4mlkj7hg': 2,
    '/poi1uyt0rewq3fd': 3,
    '/mnb6vcx2zawq8rs': 4,
    '/lkj9hgf5dsap1oi': 5,
    '/bvc1xz2lkj3hgf4': 6,
    '/poi9uyt8rewq7asd': 7,
    '/mnb6vcx5zse4awq': 8,
    '/plm0okn9ijb8uhv': 9,
    '/asdfghjklqwerty': 10,
    '/gamma-99-void': 11,
    '/the-truth-reveal': 12,
    '/win7xyz3abc9qwe': 13
};

window.onload = () => {
    createRestartButton();
    addScanline();

    let currentPath = window.location.pathname;
    let targetLevel = URL_MAP[currentPath];
    
    if (!targetLevel) return;

    let savedLevel = parseInt(getCookie('arg_level')) || 1;
    
    if (targetLevel !== savedLevel) {
        let redirectPath = Object.keys(URL_MAP).find(key => URL_MAP[key] === savedLevel);
        if (redirectPath && redirectPath !== currentPath) {
            window.location.href = redirectPath;
            return;
        }
    }

    // Time Trap for Level 8
    if (targetLevel === 8) {
        setTimeout(() => {
            const trap = document.getElementById('time-trap-clue');
            if (trap) {
                trap.classList.remove('hidden');
                trap.style.color = '#330000';
                console.log("%cTHE VOID HAS OPENED A DOOR.", "color: red; font-weight: bold;");
            }
        }, 60000); // 60 seconds
    }
};

// Console Hint System
window.help = () => {
    let currentPath = window.location.pathname;
    let level = URL_MAP[currentPath];
    const styles = "color: #0f0; background: #000; font-size: 14px; padding: 5px; border-left: 3px solid #0f0;";
    
    const hints = {
        1: "The light is blinding. Have you checked the source of the page?",
        2: "Darkness hides the truth. Boost the contrast.",
        3: "HTTP response headers often whisper the name of the paradox.",
        5: "CHECK THE BEGINNING. The restart button is your only ally.",
        6: "T3RM1N4L overrides require precise execution.",
        8: "Time is an illusion. Patience is the key to the abyss.",
        11: "Recovery involves fragments. One in the robots.txt, one in level 10 console, one in XOR."
    };

    if (hints[level]) {
        console.log("%c[VOID_HINT]: %c" + hints[level], "color: #f00; font-weight: bold;", styles);
    } else {
        console.log("%c[VOID_ERR]: NO HINTS IN THIS SECTOR.", "color: #f00; font-weight: bold;");
    }
    return "Void assistance protocol engaged.";
};

function addScanline() {
    const div = document.createElement('div');
    div.className = 'scanline';
    document.body.appendChild(div);
}

async function submitAnswer(level) {
    const inputEl = document.getElementById(`input-${level}`);
    const input = inputEl.value;
    const errorEl = document.getElementById(`error-${level}`);
    
    try {
        const response = await fetch('/api/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ level, answer: input })
        });
        const data = await response.json();
        
        if (data.success) {
            setCookie('arg_level', data.nextLevelId || (level + 1), 365);
            window.location.href = data.nextUrl;
        } else {
            document.body.classList.add('glitch-shake');
            errorEl.innerText = "ACCESS DENIED.";
            inputEl.value = "";
            setTimeout(() => { 
                errorEl.innerText = ""; 
                document.body.classList.remove('glitch-shake');
            }, 2000);
        }
    } catch (e) {
        errorEl.innerText = "CONNECTION SECURED - OFFLINE.";
    }
}

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        let date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

function createRestartButton() {
    if(document.getElementById('restart-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'restart-btn';
    btn.innerText = "RESTART SYSTEM";
    btn.style.position = "fixed";
    btn.style.bottom = "20px";
    btn.style.right = "20px";
    btn.style.backgroundColor = "#110000";
    btn.style.color = "#ff0000";
    btn.style.border = "1px solid #ff0000";
    btn.style.padding = "10px 15px";
    btn.style.fontSize = "12px";
    btn.style.cursor = "pointer";
    btn.style.zIndex = "1000";
    btn.onclick = () => {
        setCookie('arg_level', 1, 365);
        window.location.href = '/qwe8rty2uiop9as'; // Back to level 1
    };
    document.body.appendChild(btn);
}

document.querySelectorAll('input[type="text"]').forEach(input => {
    input.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            const btn = this.nextElementSibling;
            if(btn && btn.tagName === 'BUTTON') {
                btn.click();
            }
        }
    });
});

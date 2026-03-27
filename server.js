const express = require('express');
const path = require('path');
const os = require('os');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Robots.txt Handler
app.get('/robots.txt', (req, res) => {
    res.type('text/plain');
    res.send("User-agent: *\nDisallow: /vtx-992/secret-node.html\n# HINT: The Void remembers the disallowed.");
});

// Hidden secret node from robots.txt
app.get('/vtx-992/secret-node.html', (req, res) => {
    res.send("<h1>NODE-99-SECRET</h1><p>FRAGMENT-ALPHA: KRYPTOS</p><!-- SHARD A RECOVERED -->");
});

const levelUrls = {
    1: '/qwe8rty2uiop9as',
    2: '/zxc5vbn4mlkj7hg',
    3: '/poi1uyt0rewq3fd',
    4: '/mnb6vcx2zawq8rs',
    5: '/lkj9hgf5dsap1oi',
    6: '/bvc1xz2lkj3hgf4',
    7: '/poi9uyt8rewq7asd',
    8: '/mnb6vcx5zse4awq',
    9: '/plm0okn9ijb8uhv',
    10: '/asdfghjklqwerty',
    11: '/gamma-99-void',
    12: '/the-truth-reveal',
    13: '/win7xyz3abc9qwe'
};

// Root redirects to Level 1
app.get('/', (req, res) => {
    res.redirect(levelUrls[1]);
});

app.get(levelUrls[1], (req, res) => res.sendFile(path.join(__dirname, 'public', 'level1.html')));
app.get(levelUrls[2], (req, res) => res.sendFile(path.join(__dirname, 'public', 'level2.html')));

app.get(levelUrls[3], (req, res) => {
    res.setHeader('X-Hint-Alpha', 'Look into the source of truth.');
    res.sendFile(path.join(__dirname, 'public', 'level3.html'));
});

app.get(levelUrls[4], (req, res) => res.sendFile(path.join(__dirname, 'public', 'level4.html')));
app.get(levelUrls[5], (req, res) => res.sendFile(path.join(__dirname, 'public', 'level5.html')));
app.get(levelUrls[6], (req, res) => res.sendFile(path.join(__dirname, 'public', 'level6.html')));

app.get(levelUrls[7], (req, res) => {
    res.setHeader('X-Void-Origin', 'ST4RT_0F_TH3_V01D');
    res.sendFile(path.join(__dirname, 'public', 'level7.html'));
});

app.get(levelUrls[8], (req, res) => res.sendFile(path.join(__dirname, 'public', 'level8.html')));

app.get(levelUrls[9], (req, res) => {
    res.setHeader('X-Void-Secret', 'N3TW0RK_G0D');
    res.sendFile(path.join(__dirname, 'public', 'level9.html'));
});

app.get(levelUrls[10], (req, res) => res.sendFile(path.join(__dirname, 'public', 'level10.html')));
app.get(levelUrls[11], (req, res) => res.sendFile(path.join(__dirname, 'public', 'level11.html')));
app.get(levelUrls[12], (req, res) => res.sendFile(path.join(__dirname, 'public', 'level12.html')));

app.get(levelUrls[13], (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'success.html'));
});

// Hidden audio signal page
app.get('/vtx-992', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'signal.html'));
});

app.post('/api/verify', (req, res) => {
    const { level, answer } = req.body;
    if (!answer) return res.json({ success: false });

    const ans = answer.toString().toUpperCase().trim();

    if (level === 1) {
        if (ans === 'ECLIPSE') return res.json({ success: true, nextUrl: levelUrls[2], nextLevelId: 2 });
        if (ans === 'VOID0-ARG99-MZK21-QRX77-LMN55') return res.json({ success: true, nextUrl: levelUrls[6], nextLevelId: 6 });
    }
    if (level === 2 && ans === 'OBSIDIAN') return res.json({ success: true, nextUrl: levelUrls[3], nextLevelId: 3 });
    if (level === 3 && ans === 'PARADOX') return res.json({ success: true, nextUrl: levelUrls[4], nextLevelId: 4 });
    if (level === 4 && ans === 'FREQUENCY') return res.json({ success: true, nextUrl: levelUrls[5], nextLevelId: 5 });
    if (level === 6 && ans === 'T3RM1N4L_0V3RR1D3') return res.json({ success: true, nextUrl: levelUrls[7], nextLevelId: 7 });
    if (level === 7 && ans === 'CH1M3R4') return res.json({ success: true, nextUrl: levelUrls[8], nextLevelId: 8 });
    if (level === 8 && ans === 'PR1SM4T1C') return res.json({ success: true, nextUrl: levelUrls[9], nextLevelId: 9 });
    if (level === 9 && ans === 'N3TW0RK_G0D') return res.json({ success: true, nextUrl: levelUrls[10], nextLevelId: 10 });
    if (level === 10 && ans === 'C0R3_M3LT_D0WN') return res.json({ success: true, nextUrl: levelUrls[11], nextLevelId: 11 });

    // Level 11 Answer: Shard A(Kryptos) + Shard B(God) + Shard C(Final) = KRYPTOS_GOD_FINAL
    if (level === 11 && ans === 'KRYPTOS_GOD_FINAL') return res.json({ success: true, nextUrl: levelUrls[12], nextLevelId: 12 });
    
    // Level 12 Answer: The OS Username (ADMIN)
    const systemUser = os.userInfo().username.toUpperCase();
    if (level === 12 && ans === systemUser) return res.json({ success: true, nextUrl: levelUrls[13], nextLevelId: 13 });

    res.json({ success: false });
});

// Custom 404 Handler
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`ARG Game Server running on port ${PORT}`);
});

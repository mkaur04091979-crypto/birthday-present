let currentPage = 1;

addEventListener('click', () => {

    if (currentPage === 1) {

        morphGoal = 1;
        currentPage = 2;

    } 
    
    else if (currentPage === 2) {

        currentPage = 3;

        cv.classList.add('leave');

        document.body.style.background = '#ffe45c';

        setTimeout(() => {
            document.getElementById('page2')
                .classList.add('show');
        }, 500);

    }

    else if (currentPage === 3) {

        currentPage = 4;

        startPage3();

    }

});


function startPage3() {

    document.getElementById('page2').style.opacity = '0';
    document.getElementById('page2').style.visibility = 'hidden';

    document.body.style.background = '#ffc0cb';

    const page3 = document.getElementById('page3');

    page3.classList.add('show');
    const heartContainer = document.getElementById('heartContainer');

for (let i = 0; i < 30; i++) {

    const heart = document.createElement('div');

    heart.className = 'flying-heart';
    heart.textContent = '❤️';

    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = Math.random() * 100 + '%';

    heart.style.fontSize = (9 + Math.random() * 9) + 'px';

    heart.style.setProperty(
        '--duration',
        (3 + Math.random() * 5) + 's'
    );

    heart.style.animationDelay = Math.random() * 4 + 's';

    heartContainer.appendChild(heart);
}

    const paragraph = document.getElementById('paragraph');

    const text = `BHUMMMIIIIII heeewwwwllllooowwwwwwww bhaiiiii 
    KAIIICHIII HAIIIII MERAAA PYARAAAA BHAIIIIIIIIIII 🪷💕
    KYAA KARRR RAHII HAIIIIIIIIIII😋😋😋 
    HAA MERKO PATA HAI 12 BAJRE HAIIII PHRI BHI BATAAAA BAUNIII 😒😒
    AAAJJJJ!!!! TOOOOOOOO BHAIII KAAA BIRTHDAYYY HAIII!!!!!!!! YAYYYYYYYYYY 😜🎉🎉🎉
    PARTTYYYY TOO TERIII MARJII BIROOOOOO 💕
    PEHLEE TU YELEEEEEE " VIRTUALLL HUGGGG 🫂
    REAL WALIIII BHI DUNGA BUT NOT SOONNNN HEHEHE😼😼
    ANDD BHAIII GENUINELYYY LOVE YOU SOO MUCHHHH HAIIIIIIII🪷🪷🪷
    LIKEEEE I NEEVRR THOUGHTTT KII EKKK BUTTERFLY KEE PER JITTIII KOII DANDI AYEGIII AUR ITTI ACHI DOST BAN JAYEGII MERIIIII 
    LITERALLYYYYYY 
    SOOOO SOOOOOO SOOOOOO GLADDDDDDDD TUU MERIIIII DOSTTT HAIIIIIIIII💕💕💕💕
    ANDD BHAIIIII AMM PROUDDD OF YOUUUU BHAIIIIII LIKEEEEE YOUU DOOO GREATTTTT ACCORDINGG TO YOURR HOUSEHOLDDDD 
    MUMMY NE JIS DIN BATAYA THAA KIII GHRPE KYA HOTA HAI TEREE 
    USDINNN ALAG HI PLACE BAN GAYII TERI DIL MEEE 
    KII NOO BROOO 
    ISKO DIKHAUNGAA KIII BAHARRR LOGG ACHEE HOTE HAIII 
    AND THENNN BROO SISSS KAAAA SILSILAAA SHURUUU HUAAAAA 
    MAAFF KARIOO BHENN TERKO TANGG KRTA HUUU 
    LEKINNN MAJAAA ATA HAIIIII HONESTLYYYYYY😋😋😋 TEREEE AMRNEEE PE LGTII HAII NIIII MAJAAA AUR AA JATA HAIIIII 
    MERPE ABHI BHI NOTEDD DOWNN HAII HEMKUNDDD SAHIBBB 
    DONOOO BHAII CHALENGEEE SAATH MEEEEE 
    I REMEBERRRR JB MENE KAHA THA TB TU BOLI THI MERKO BHI JANA HAIIIII 
    DONOOO BHAII CHALENGEEEE SAAATHHH MEEEEE 
    GHUMENNGEEE PHIRENGEE NACHEEENGEEEEE GAYEEEENGGGEEEE AISHHH KARENGEEEEE
    NGLLLLLL I BEEE SOOO HAPPYYY TOOO BEEE WITH YOUUU LIKEE IFFF WE DONT EVEENN SPEAKK NAYTHINGG ORRR TALKKK ILLL STILLL ENJOYYY BEING AROUNDD YOUUUUU ORRRR YOUUU BEING AROUNDDDD MEEEE 
    GENUINELYYYYYYY ANDDD BIROOOOOO DHYANANNNNNN RAKHHHH APNAAAAAAAAAAA 
    MERPEE ITTTAAA KUCHH TO HAII NII BHAIII DENEE KOO BUT I PROMISEEEEE EKKK DINNN SBB LE LIOOO JO CHAHIYEEEE 
    BSS JBB ME KAHUUU TB BHAAG JAIOO THIKK HAII AUR TEZ BHAGIOOOO NII TOO CHANTEE PADENGEEEE BAHUTT SAREEEE DONOO KOOO MERKOOT OO LAGEGII NIII BUTTT TERII IMLII KI CHUTNEY BN JAYEGII 
    TAKEEE CAREEEE MERAA PYAAARAAA BHAIIIIII 
    SWEEETTT DREAMMMMMSSSSS
    GOOODDDDDD NIGHTTTTTTTT MERAAAAA BHAAAIIIIII 
    LOVEEEEE YOUUUUUUUUUUUUUUUUU BIROOOOOOOOOOO MERAAAAA BHAIIIIIIIIIIIIIIIIIIIIIII 🪷💕💕💕💕💕
    abhi terse hi baat kr rha tha too padh liooo baunii yaad seeee 
    baaki help tooo kar dunga bhaiiiiii YAYYYYYYYYYYYYYYYYYYYYYYYY!!!!!!!!!!!!!!!!!!!!!1`;

    const words = text.split(' ').filter(w => w !== '');

    let index = 0;

    const typing = setInterval(() => {

        if (index < words.length) {

            paragraph.textContent += words[index] + ' ';
            paragraph.scrollTop = paragraph.scrollHeight;
            index++;

        } 
        
        else {

            clearInterval(typing);

            setTimeout(() => {

                showBlackBall();

            }, 5000);

        }

    }, 140);

}


function showBlackBall() {

    const ball = document.getElementById('blackBall');

    ball.classList.add('appear');

    setTimeout(() => {

        ball.classList.add('burst');

        createRibbons();

        setTimeout(() => {

            document.getElementById('finalMessage')
                .classList.add('show');

        }, 400);

    }, 1000);

}


function createRibbons() {

    const container = document.getElementById('ribbons');

    const colors = [
        '#ff1744',
        '#ffeb3b',
        '#ffffff',
        '#9c27b0',
        '#00bcd4',
        '#ff9800'
    ];

    for (let i = 0; i < 100; i++) {

        const ribbon = document.createElement('div');

        ribbon.className = 'ribbon';

        ribbon.style.setProperty(
            '--ribbonColor',
            colors[Math.floor(Math.random() * colors.length)]
        );

        ribbon.style.setProperty(
            '--x',
            (Math.random() - 0.5) * 1000 + 'px'
        );

        ribbon.style.setProperty(
            '--y',
            (Math.random() - 0.5) * 900 + 'px'
        );

        ribbon.style.setProperty(
            '--rotation',
            Math.random() * 1000 + 'deg'
        );

        ribbon.style.animationDelay =
            Math.random() * 0.4 + 's';

        container.appendChild(ribbon);

    }

}
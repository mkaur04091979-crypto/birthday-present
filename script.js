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

    const text = `SUKKKUU heeewwwwllllooowwwwwwww bhaiiiii 
 HAPPYY BIRTHDAYYYY MERIIII PRINCESSSSSSS💕💕💕
 LATEEE HOGYAAA YAARRR SORRRYY BUTT AGYAA MAIII ANDD UHHH BROO YOUREE OFFICIALLLYYYYY 17 YEEEEEAAAAARRRRRRSSSSS OLD NOWWWWWWWWWWWWWWWWWWWWWWWWWW
 KITTII JALDI BADI HO GYIII BEEE 
 JAB MILE THE TABB KITTI CHOTII THIIII AUR PHIRR EKDUM SEE ITTII BADI HO GYII 
 WISHH YOUUU ALOT OF HAPPINESS FOR UR LIFEE BACHUUUU 
 MELI CUTU KA BDAY HAII 
 JYADA KUCH TO NI ATA KARNA BUT YEAHH JO ATA HAI TERE SAMNE HAI 
 TERII AUDACITY ITTI HAI NAA BHAII KI TUU ITTI CHOTI SI HOKE BHII 
 MERKOOO ITTA PYAR KARTI HAII 
 IF THERE WAS ANYTHIGN I COULD ASK GOD IT WOULD BE TO GIMME YOU IN EVERY LIFE...
 I SWEAR I DIDNT KNOW I COULD LOVE SOMEONE THIS MUCH UNTIL I MET YOU
 YOU WONT BELIEVE BUT YOU MAKE ME FEEL LIKE I M SOMEONE 
 YOU MAKE FEEL APPRECIATED 
 YOU MAKE ME LAUGH 
 BASICALLY A MEDICINE FOR MY SOUL 
 I WISH I COULD MEEET YOU RN BUT WE R 1000 KM APART 
 I WISH I COULD HVE HELD YOUR HAND FOR ONCE AND JUST ADORE YOU 
 UNFORTUNATELY I CANT...
 BUT I PRAYY KI MERI MASTI TERKO IRRITATE KRDE
 I NEVER WANNA SEE YOU SAD CRYING OR BEING HURT 
 DESPITE BEING SOO DIFFERENT I AM ATTACHED TO YOU 
 AND ATTACHED LIKE HELL 
 I COULD COME TO YOU ON MY WORST DAY AND UNDER 5 MINS ITS SOMEHOW THE BEST DAY OF THE WEEK 
 I NEVER KNEW I COULD LOVE SOMEONE AND SOMEONE CAN MEAN THIS MUCH TO ME UNTILL I METT MISS 5'3 
 GOD BLESS YOUU MERA BACHAAA 
 ANDD YESSS HAI TU MERI KIDDOO 
 BOLUNGA MAII TOO 
 TERI PHOTOS TO HAI NI MERPE ISLIYE WO PHOTO CARD PAGE 2 PE KUCH SHOW NI KRR RHE HAII 
 I WISH KI SOMEDAY ILL HAVE UR PHOTOS AND ILL BE ABLE TOO SHOW GODD WHO MADE ME FULL OF LOVE EVEN WHILE BEING UNLOVED 
 I CAN SHOW GOD WHO IS MY HEARTBEAT 
 WHO MAKES ME SMILE JUST BE SEEING HER SAYING " NIKL YAAR" 
 I REALLY WANNA SEE YOU SO BADD ANDD HAVE A LOT OF FUNN 
 I M WORKING FOR THT DAY AND HOPEFULLY IT COMES SOON 
 AND AT THE ENDD HAPPY BIRTHDYA ONCE AGAIN MYY SUPPORTIVE LOVING CARING ADORABLE SISTERR 
 😗
 HAVE A GOOD DAY BACHUU 
 I WISH TO TALK TO YOU MORE IT GETS LONELY WIHTOUT MISS 5'3
 
 `;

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
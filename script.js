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

    const text = `Sometimes, the most unexpected people end up becoming some of the most important ones. I never thought that a random meeting on Instagram would turn into such a lovely friendship. Somehow, you went from being a stranger to someone whose presence genuinely makes my days better. You're not just my favourite junior, you're someone I genuinely appreciate and feel lucky to have met. I hope you never doubt how special you are, how much you deserve happiness, and how many beautiful things life still has waiting for you. Keep being your chaotic, wonderful self, Jassu. I hope this year gives you countless reasons to smile, memories worth keeping, and people who remind you how precious you are. Happy birthday once again! ❤️`;

    const words = text.split(' ');

    let index = 0;

    const typing = setInterval(() => {

        if (index < words.length) {

            paragraph.textContent += words[index] + ' ';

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
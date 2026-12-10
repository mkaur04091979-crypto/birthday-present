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

    const text = `It's honestly funny how some of the nicest friendships begin with the most ordinary things. Ours started with something as simple as you asking me where the gift shop was, and me telling you that it was in Gali No. 5. That was our very first interaction, somewhere around Mother's Day. At that point, neither of us probably had any idea that such a small encounter would eventually turn into a friendship like this. Later, I happened to see you at school, and then your Snapchat request came through. I remember telling you that I had met you before, when you asked me about the gift shop around Mother's Day. It's such a small memory, but somehow it's the beginning of a story that I genuinely love looking back at.

After that, we started talking more on Snapchat. Initially, it was just conversations, getting to know each other and finding little things to talk about. Then I got to know about your art, and that opened up another little part of our friendship. You showed me your artwork, I showed you mine, and honestly, I really liked seeing what you created. It's always nice meeting someone who shares an interest in something you genuinely enjoy yourself. We started sharing more, talking more and slowly became comfortable enough to be our usual talkative selves. One conversation turned into another, and before we knew it, the friendship had grown into something much more meaningful than that first interaction.

And look at us now. Who would've thought that a simple question about a gift shop would eventually lead to you becoming my junior best friend? From being two people who barely knew each other to sharing conversations, interests and little moments, it's been such a lovely journey. Sometimes I wonder how many friendships we might miss if those random little interactions never happened. Imagine if I hadn't been there that day, or if you hadn't asked me that question. We might have just remained two people who occasionally crossed paths at school without ever knowing what a lovely friendship could have developed.

I'm genuinely glad that things happened the way they did. I'm glad your Snapchat request came through, glad we started talking, glad we discovered our shared love for art and, most importantly, glad that a random encounter turned into a friendship I get to appreciate today. I hope we continue making memories, sharing our artwork, having endless conversations and finding new reasons to laugh at the most random things. I hope that whenever we look back at these pictures, we'll remember not just how we looked, but all the little moments and conversations behind them.

And Shreya, I hope this birthday brings you happiness that lasts far beyond the day itself. I hope you keep creating beautiful things, keep exploring your talents, keep growing and never stop being the person you are. There are so many experiences waiting for you, so many memories yet to be made and so many chapters of life you haven't even opened yet.

Here's to the girl who once asked me where the gift shop was in Gali No. 5, and somehow ended up becoming my junior best friend. Who knew one little question could lead to so many memories?

Happy birthday, Shreya. I'm really glad our paths crossed. ❤️`;

    const words = text.split(' ');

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
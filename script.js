document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');
    


    const scenes = {
        intro: document.getElementById('scene-intro'),
        shake: document.getElementById('scene-shake'),
        news: document.getElementById('scene-news'),
        packshot: document.getElementById('scene-packshot')
    };

    const btnShake = document.getElementById('btn-shake');
    const btnNextNews = document.getElementById('btn-next-news');
    const btnGoCongrats = document.getElementById('btn-go-congrats');
    
    const shakeVideo = document.getElementById('shake-video');
    const newsVideo = document.getElementById('news-video');
    const packshotVideo = document.getElementById('packshot-video');
    
    const newsMainTitle = document.getElementById('news-main-title');
    const newsTextBlock = document.getElementById('news-text-block');

    const audioBtn = document.getElementById('audio-btn');
    const soundIcon = document.getElementById('sound-icon');
    const bgMusic = document.getElementById('bg-music');

    let introTimer, newsTimer;
    let currentNewsIndex = 0;
    let isMusicPlaying = true;

    bgMusic.volume = 0.4;

    bgMusic.play().catch(() => {
        const playAudioOnFirstClick = () => {
            if (isMusicPlaying) {
                bgMusic.play().catch(e => console.log(e));
            }
            document.removeEventListener('click', playAudioOnFirstClick);
            document.removeEventListener('touchstart', playAudioOnFirstClick);
        };
        document.addEventListener('click', playAudioOnFirstClick);
        document.addEventListener('touchstart', playAudioOnFirstClick);
    });

    audioBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isMusicPlaying) {
            bgMusic.pause();
            soundIcon.src = 'imgs/sound_off.svg';
            isMusicPlaying = false;
        } else {
            bgMusic.play().catch(e => console.log(e));
            soundIcon.src = 'imgs/sound_on.svg';
            isMusicPlaying = true;
        }
    });

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    const newsData = [
        {
            video: 'vid/news1.mp4',
            title: 'Вы всё-таки нашли окно в расписании',
            text: 'Собирались на полчаса. Заказали вторую чашку, потом десерт. Следующую встречу назначили сразу, пока все ещё за столом.'
        },
        {
            video: 'vid/news2.mp4',
            title: 'С давним другом оказалось всё так же легко',
            text: 'Обнялись, посмотрели друг на друга и одновременно вспомнили ту самую шутку.'
        },
        {
            video: 'vid/news3.mp4',
            title: 'На ужин собрались свои',
            text: 'Кто-то принёс пирог, кто-то сразу полез за тарелками. Ещё до ужина стало понятно: вечер удался.'
        },
        {
            video: 'vid/news4.mp4',
            title: 'Вам позвонили просто так',
            text: 'Звонили узнать, как вы. Вы устроились поудобнее, и разговор сам собой занял весь вечер.'
        },
        {
            video: 'vid/news5.mp4',
            title: 'Вашу идею подхватили',
            text: 'Вы начали с «а что, если попробовать…». А через час уже вместе двигали детали, спорили о цвете и придумывали название.'
        },
        {
            video: 'vid/news6.mp4',
            title: 'У вас появился хороший напарник',
            text: 'Кто-то придвинул стул и сказал: «Давай вместе». Через час на столе был план, а большое дело уже казалось вполне посильным.'
        },
        {
            video: 'vid/news7.mp4',
            title: 'Сезон начался с приятной находки',
            text: 'Достали зимнюю куртку, проверили карманы — а там купюра, о которой давно забыли. Сезон начался удачно.'
        },
        {
            video: 'vid/news8.mp4',
            title: 'Рабочий день закончился, а вечер только начался',
            text: 'Вы закрыли ноутбук и отправились в парк. У входа вас уже ждали — с горячим напитком и улыбкой.'
        },
        {
            video: 'vid/news9.mp4',
            title: 'Вы нашли новое увлечение',
            text: 'Началось с одного занятия по керамике. Теперь у вас своя кружка, любимая глазурь и планы на целый сервиз.'
        },
        {
            video: 'vid/news10.mp4',
            title: 'Утро началось без спешки',
            text: 'У вас хватило времени спокойно позавтракать, почитать книгу и даже погладить кота.'
        },
        {
            video: 'vid/news11.mp4',
            title: 'На полке появился новый сувенир с историей',
            text: 'Вы съездили с другом на выходные в другой город, сменили обстановку и привезли домой забавную рыбку на память.'
        },
        {
            video: 'vid/news12.mp4',
            title: 'Любимую песню вы спели вместе',
            text: 'Уже приехали домой, когда начался тот самый припев. В итоге остались дослушать и заодно устроили маленький концерт.'
        },
        {
            video: 'vid/news13.mp4',
            title: 'Обычная прогулка запомнилась красивым закатом',
            text: 'Вы остановились у воды и задержались полюбоваться небом, пока солнце медленно садилось за горизонт.'
        },
        {
            video: 'vid/news14.mp4',
            title: '«Вам как обычно?»',
            text: 'В маленькой пекарне уже знают вашу любимую выпечку. Вы только зашли, а ваш заказ уже готов.'
        },
        {
            video: 'vid/news15.mp4',
            title: 'Кто-то запомнил ваше маленькое желание',
            text: 'Однажды вы показали в витрине смешную чашку. А потом вам её подарили. Просто потому, что запомнили вашу улыбку.'
        },
        {
            video: 'vid/news16.mp4',
            title: 'Обычный вторник стал маленьким праздником',
            text: 'На ужин была паста. Вы достали любимую посуду, зажгли свечу и включили музыку. Получился маленький уютный праздник.'
        }
    ];

    // --- sessionStorage-фикс: пока не отсмотрим все — не повторяем ---
    let shownIndices = [];
    try {
        shownIndices = JSON.parse(sessionStorage.getItem('shownNews') || '[]');
    } catch (e) {
        shownIndices = [];
    }

    let pool = newsData.map((_, i) => i).filter(i => !shownIndices.includes(i));

    // Сбрасываем, только когда вообще нечего показывать (все 16 уже видели)
    if (pool.length === 0) {
        shownIndices = [];
        pool = newsData.map((_, i) => i);
    }

    const shuffledPool = shuffleArray([...pool]);
    const selectedIndices = shuffledPool.slice(0, 2);
    const selectedNews = selectedIndices.map(i => newsData[i]);

    try {
        sessionStorage.setItem('shownNews', JSON.stringify(shownIndices.concat(selectedIndices)));
    } catch (e) {}

    // Прелоадим только те 2 видео, что реально покажем
    selectedNews.forEach(news => {
        const preloadVid = document.createElement('video');
        preloadVid.src = news.video;
        preloadVid.preload = 'auto';
    });

    shuffleArray(newsData);

    newsData.forEach(news => {
        const preloadVid = document.createElement('video');
        preloadVid.src = news.video;
        preloadVid.preload = 'auto';
    });

    function showScene(sceneName, isInstant = false) {
        if (isInstant) {
            app.classList.add('instant');
        } else {
            app.classList.remove('instant');
        }
        
        Object.values(scenes).forEach(scene => scene.classList.remove('active'));
        if (scenes[sceneName]) {
            scenes[sceneName].classList.add('active');
        }
    }

    setTimeout(() => {
        btnShake.classList.add('show', 'shake-anim');
    }, 5500);

    introTimer = setTimeout(startShakeScene, 15500);

    btnShake.addEventListener('click', () => {
        clearTimeout(introTimer);
        startShakeScene();
    });

    function startShakeScene() {
        showScene('shake');
        btnShake.classList.remove('show', 'shake-anim');
        
        let shakeVideos;
        
        if (window.innerWidth >= 768) {
            shakeVideos = [
                'vid/snowball_1_shake_desk.mp4',
                'vid/snowball_2_shake_desk.mp4',
                'vid/snowball_3_shake_desk.mp4'
            ];
        } else {
            shakeVideos = [
                'vid/snowball_1_shake_mobile.mp4',
                'vid/snowball_2_shake_mobile.mp4',
                'vid/snowball_3_shake_mobile.mp4'
            ];
        }
        
        const randomVideo = shakeVideos[Math.floor(Math.random() * shakeVideos.length)];
        shakeVideo.src = randomVideo;
        shakeVideo.load();
        
        shakeVideo.play().catch(() => setTimeout(startNewsScene, 8000));

        shakeVideo.onended = () => startNewsScene();
    }

    function startNewsScene() {
        const isInstant = window.innerWidth < 768; 
        showScene('news', isInstant); 
        
        currentNewsIndex = 0;
        shakeVideo.pause(); 
        loadNews(currentNewsIndex);
    }

    function loadNews(index) {
        clearTimeout(newsTimer);
        
        btnNextNews.classList.remove('show', 'hide-up');
        btnGoCongrats.classList.remove('show', 'hide-down');
        
        document.querySelector('.news-box').classList.remove('hide');
        
        const currentNews = selectedNews[index];
        newsMainTitle.innerHTML = currentNews.title.replace(/\n/g, '<br>');
        newsTextBlock.textContent = currentNews.text;
        
        const animElements = document.querySelectorAll('.anim-news-text');
        animElements.forEach(el => {
            el.style.animation = 'none';
            el.offsetHeight;
            el.style.animation = null; 
        });

        newsVideo.src = currentNews.video;
        newsVideo.load();
        newsVideo.play().catch(e => console.log(e));

        newsVideo.onended = onNewsVideoEnded;
    }

    function onNewsVideoEnded() {
        document.querySelector('.news-box').classList.add('hide');

        if (currentNewsIndex >= selectedNews.length - 1) {
            btnNextNews.classList.remove('show');
        } else {
            btnNextNews.classList.add('show');
        }
        
        btnGoCongrats.classList.add('show');
        
        newsTimer = setTimeout(startPackshotScene, 10000);
    }

    btnNextNews.addEventListener('click', () => {
        clearTimeout(newsTimer);
        
        btnNextNews.classList.add('hide-up');
        btnGoCongrats.classList.add('hide-down');
        
        setTimeout(() => {
            currentNewsIndex++;
            loadNews(currentNewsIndex);
        }, 400);
    });

    btnGoCongrats.addEventListener('click', () => {
        clearTimeout(newsTimer);
        
        btnNextNews.classList.add('hide-up');
        btnGoCongrats.classList.add('hide-down');
        
        setTimeout(() => {
            startPackshotScene();
        }, 400);
    });

    function startPackshotScene() {
        showScene('packshot');
        packshotVideo.play().catch(e => console.log(e));
    }
});
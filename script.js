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
            title: 'ВЫ ВСЁ-ТАКИ НАШЛИ ОКНО В\u00A0РАСПИСАНИИ',
            text: 'Собирались на\u00A0полчаса. Заказали вторую чашку, потом десерт. Следующую встречу назначили сразу, пока все ещё за\u00A0столом.'
        },
        {
            video: 'vid/news2.mp4',
            title: 'С ДАВНИМ ДРУГОМ ОКАЗАЛОСЬ ВСЁ ТАК ЖЕ ЛЕГКО',
            text: 'Обнялись, посмотрели друг на\u00A0друга и\u00A0одновременно вспомнили ту\u00A0самую\u00A0шутку.'
        },
        {
            video: 'vid/news3.mp4',
            title: 'НА УЖИН СОБРАЛИСЬ СВОИ',
            text: 'Кто-то принёс пирог, кто-то сразу полез за\u00A0тарелками. Ещё до\u00A0ужина стало понятно: вечер удался.'
        },
        {
            video: 'vid/news4.mp4',
            title: 'ВАМ ПОЗВОНИЛИ ПРОСТО ТАК',
            text: 'Звонили узнать, как вы. Вы устроились поудобнее, и\u00A0разговор сам собой занял весь вечер.'
        },
        {
            video: 'vid/news5.mp4',
            title: 'ВАШУ ИДЕЮ ПОДХВАТИЛИ',
            text: 'Вы начали с «а что, если попробовать…». А\u00A0через час уже вместе двигали детали, спорили о цвете и придумывали название.'
        },
        {
            video: 'vid/news6.mp4',
            title: 'У ВАС ПОЯВИЛСЯ ХОРОШИЙ НАПАРНИК',
            text: 'Кто-то придвинул стул и\u00A0сказал: «Давай вместе». Через час на столе был план, а\u00A0большое дело уже казалось вполне\u00A0посильным.'
        },
        {
            video: 'vid/news7.mp4',
            title: 'СЕЗОН НАЧАЛСЯ С\u00A0ПРИЯТНОЙ\u00A0НАХОДКИ',
            text: 'Достали зимнюю куртку, проверили карманы — а\u00A0там купюра, о\u00A0которой давно забыли. Сезон начался удачно.'
        },
        {
            video: 'vid/news8.mp4',
            title: 'РАБОЧИЙ ДЕНЬ ЗАКОНЧИЛСЯ, А\u00A0ВЕЧЕР\u00A0ТОЛЬКО\u00A0НАЧАЛСЯ',
            text: 'Вы закрыли ноутбук и\u00A0отправились в\u00A0парк. У входа вас уже ждали — с\u00A0горячим напитком и\u00A0улыбкой.'
        },
        {
            video: 'vid/news9.mp4',
            title: 'ВЫ НАШЛИ НОВОЕ УВЛЕЧЕНИЕ',
            text: 'Началось с одного занятия по керамике. Теперь у\u00A0вас своя кружка, любимая глазурь и\u00A0планы на\u00A0целый сервиз.'
        },
        {
            video: 'vid/news10.mp4',
            title: 'УТРО НАЧАЛОСЬ БЕЗ СПЕШКИ',
            text: 'У вас хватило времени спокойно позавтракать, почитать книгу и\u00A0даже погладить кота.'
        },
        {
            video: 'vid/news11.mp4',
            title: 'НА ПОЛКЕ ПОЯВИЛСЯ НОВЫЙ\u00A0СУВЕНИР\u00A0С\u00A0ИСТОРИЕЙ',
            text: 'Вы съездили с\u00A0другом на\u00A0выходные в\u00A0другой город, сменили обстановку и\u00A0привезли домой забавную рыбку\u00A0на\u00A0память.'
        },
        {
            video: 'vid/news12.mp4',
            title: 'ЛЮБИМУЮ ПЕСНЮ ВЫ\u00A0СПЕЛИ\u00A0ВМЕСТЕ',
            text: 'Уже приехали домой, когда начался тот самый припев. В итоге остались дослушать и\u00A0заодно устроили маленький концерт.'
        },
        {
            video: 'vid/news13.mp4',
            title: 'ОБЫЧНАЯ ПРОГУЛКА ЗАПОМНИЛАСЬ КРАСИВЫМ ЗАКАТОМ',
            text: 'Вы остановились у\u00A0воды и\u00A0задержались полюбоваться небом, пока солнце медленно садилось за\u00A0горизонт.'
        },
        {
            video: 'vid/news14.mp4',
            title: '«ВАМ КАК ОБЫЧНО?»',
            text: 'В маленькой пекарне уже знают вашу любимую выпечку. Вы только зашли, а\u00A0ваш заказ уже\u00A0готов.'
        },
        {
            video: 'vid/news15.mp4',
            title: 'КТО-ТО ЗАПОМНИЛ ВАШЕ МАЛЕНЬКОЕ\u00A0ЖЕЛАНИЕ',
            text: 'Однажды вы показали в\u00A0витрине смешную чашку. А потом вам её подарили. Просто потому, что запомнили вашу улыбку.'
        },
        {
            video: 'vid/news16.mp4',
            title: 'ОБЫЧНЫЙ ВТОРНИК СТАЛ МАЛЕНЬКИМ\u00A0ПРАЗДНИКОМ',
            text: 'На ужин была паста. Вы достали любимую посуду, зажгли свечу и\u00A0включили музыку. Получился маленький уютный праздник.'
        }
    ];

    let shownIndices = [];
    try {
        shownIndices = JSON.parse(sessionStorage.getItem('shownNews') || '[]');
    } catch (e) {
        shownIndices = [];
    }

    let pool = newsData.map((_, i) => i).filter(i => !shownIndices.includes(i));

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

    // скип(удалю потом)
document.addEventListener('keydown', (e) => {
    if (e.key !== '0') return;

    clearTimeout(introTimer);
    clearTimeout(newsTimer);

    const current = Object.keys(scenes).find(name => scenes[name].classList.contains('active'));

    // Мы ещё не в новостях — прыгаем сразу в первую историю
    if (current !== 'news') {
        shakeVideo.pause();
        newsVideo.pause();
        startNewsScene();  
        return;
    }

    // Мы в новостях — на следующую или в пэкшот
    btnNextNews.classList.remove('show', 'hide-up');
    btnGoCongrats.classList.remove('show', 'hide-down');

    if (currentNewsIndex < selectedNews.length - 1) {
        currentNewsIndex++;
        loadNews(currentNewsIndex);
    } else {
        newsVideo.pause();
        startPackshotScene();
    }
});
});


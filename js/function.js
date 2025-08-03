/***************** ページ遷移時にトップに戻る *****************/
window.addEventListener('load', function() {
    window.scrollTo(0, 0);
    if (window.location.hash) {
        window.location.hash = '';
    }
});

/***************** ファーストビュー *****************/
var loading = 2000; // ローディング画面の表示時間（ミリ秒）

$(window).on('load', function() {
    // スクロールを無効にする
    $('body').css('overflow', 'hidden');
    // ローディングアニメーションが終了した後の処理
    $("#loading").delay(loading).fadeOut(2000, function() {
        // 背景アニメーション開始
        setTimeout(function() {
            $(".kv_bg").addClass("moveToTop");
            }, 500);
        // 背景アニメーション終了してcity_gifを非表示
        setTimeout(function() {
            $(".city_gif").addClass("fadeOut");
            }, 2500);
        // ここにテキストや画像のフェードインアニメーション
        setTimeout(function() {
            $(".kv__title").addClass("show");
            $(".kv__text").addClass("show");
            $(".kv__img").addClass("show");
            $("#menu").addClass("show");
            }, 3000);
        setTimeout(function() {
            // スクロールを有効にする
            $('body').css('overflow', '');
            }, 4000);
    });
});


/***************** 画面下部固定メニュー・トップへ戻る・応募ページリンク *****************/
$(function() {
    var $menu = $('#menu');
    var $fixedMenu = $('#fixed__menu');
    var $pageTop = $('#page-top');
    var $fixedLink = $('#fixed_link');
    var $window = $(window);
    var $footer = $('footer');
    var menuHeight = $menu.outerHeight();

    $window.on('scroll', function() {
        if ($window.scrollTop() + $window.height() >= $footer.offset().top) {
            $fixedMenu.removeClass('visible');
        } else if ($window.scrollTop() > $menu.offset().top + menuHeight) {
            $fixedMenu.addClass('visible');
        } else {
            $fixedMenu.removeClass('visible');
        }

        if ($window.scrollTop() > $menu.offset().top + menuHeight) {
            $pageTop.addClass('show');
            if ($window.width() >= 1025) {
                $fixedLink.addClass('show');
            } else {
                $fixedLink.removeClass('show');
            }
        } else {
            $pageTop.removeClass('show');
            $fixedLink.removeClass('show');
        }

        var menuBottom = $menu.offset().top + $menu.outerHeight();
        if ($window.scrollTop() > menuBottom) {
            if ($window.width() >= 1025) {
                $fixedLink.addClass('show');
            } else {
                $fixedLink.removeClass('show');
            }
        } else {
            $fixedLink.removeClass('show');
        }
    });

    $pageTop.click(function() {
        $('body, html').animate({ scrollTop: 0 }, 500);
        return false;
    });
});

/***************** ギャラリーのアニメーション *****************/
document.addEventListener('DOMContentLoaded', function() {
    gsap.registerPlugin(ScrollTrigger);

    // アニメーションを適用する要素を選択
    const galleryBoxes = document.querySelectorAll('.gallery__box, .grid_gallery_img');

    galleryBoxes.forEach(box => {
        gsap.fromTo(box, 
            { y: 0 }, 
            { 
                y: 50, 
                scrollTrigger: {
                    trigger: box,
                    start: 'top bottom', // 要素がビューポートの底に到達したときに開始
                    end: 'bottom top', // 要素がビューポートの上に到達したときに終了
                    scrub: true // スクロールに同期してアニメーション
                }
            }
        );
    });
});

/***************** スライダー（slick） *****************/
$(function() {
    $(document).on('ready', function() {
        $(".slick").slick({
            fade: false, // フェードを無効にする
            centerMode: true, // 中央に配置
            centerPadding: '33%', // 左右から少し出ているスライダーの割合を同じにする
            autoplay: true, // 自動でスライドさせる
            speed: 1500, // スライダーの移動速度を調整
            autoplaySpeed: 6000, // 自動再生の速度を調整
            swipe: true, // スワイプを有効にする
            touchMove: true, // タッチ移動を有効にする
            pauseOnFocus: false, // スクロール時に停止しないように設定
            pauseOnHover: false, // スクロール時に停止しないように設定
            slidesToShow: 1, // 一度に表示する枚数
            slidesToScroll: 1,
            arrows: true,
            prevArrow: '<div class="slide-arrow prev-arrow"><img src="./images/arrow_left.svg"></div>',
            nextArrow: '<div class="slide-arrow next-arrow"><img src="./images/arrow_right.svg"></div>',
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        centerPadding: '30%', // 幅1024px以下の時の左右から少し出ているスライダーの割合
                        slidesToShow: 1, // 一度に表示する枚数
                    }
                },
                {
                    breakpoint: 600,
                    settings: {
                        centerPadding: '20%', // 幅600px以下の時の左右から少し出ているスライダーの割合
                        slidesToShow: 1, // 一度に表示する枚数
                    }
                }
            ]
        });
    });


    // モーダルを開く
    $('.test__button').on('click', function(e) {
        e.preventDefault();
        var modalId = $(this).attr('href');
        var modalFile = modalId.replace('#', '') + '.html';
        $('#modal-container').load('modals/' + modalFile, function() {
            $('.modal-overlay').fadeIn();
            $(modalId).css('display', 'block').fadeIn();
            $('#page-top').hide(); // トップへ戻るボタンを非表示にする
            $(".slick").slick('slickPause'); // スライダーを停止する
            $('body').css('overflow', 'hidden'); // オーバーレイの下のスクロールを停止
            $('body').addClass('modal-open'); // モーダル表示時のクラスを追加
        });
    });

    // モーダルを閉じる
    $(document).on('click', '.close_modal', function() {
        $('.modal-overlay').fadeOut();
        $('.modal-content').fadeOut(function() {
            $(this).css('display', 'none');
            $('#modal-container').empty(); // モーダルコンテンツをクリア
            $('#page-top').show(); // トップへ戻るボタンを表示する
            $(".slick").slick('slickPlay'); // スライダーを再開する
            $('body').css('overflow', ''); // オーバーレイの下のスクロールを再開
            $('body').removeClass('modal-open'); // モーダル表示時のクラスを削除
        });
    });

    // モーダルの外側をクリックしたときに閉じる
    $(document).on('click', '.modal-overlay', function(e) {
        if ($(e.target).is('.modal-overlay')) {
            answers = []; // answers配列をリセット
            $('.modal-overlay').fadeOut();
            $('.modal-content').fadeOut(function() {
                $(this).css('display', 'none');
                $('#modal-container').empty(); // モーダルコンテンツをクリア
                $('#page-top').show(); // トップへ戻るボタンを表示する
                $(".slick").slick('slickPlay'); // スライダーを再開する
                $('body').css('overflow', ''); // オーバーレイの下のスクロールを再開
                $('body').removeClass('modal-open'); // モーダル表示時のクラスを削除
            });
        }
    });
});


/***************** 診断コンテンツ（test） *****************/
// モーダルの表示
$(function() {
    $('#test__button').on('click', function(e) {
        e.preventDefault();
        console.log("Test button clicked");
        $('#modal-container').load('modals/test.html', function(response, status, xhr) {
            if (status == "error") {
                console.log("Error loading modal: " + xhr.status + " " + xhr.statusText);
            } else {
                console.log("Modal loaded successfully");
                $('#test__modal').fadeIn();
                $('body').css('overflow', 'hidden'); // オーバーレイの下のスクロールを停止
            }
        });
    });

    $(document).on('click', '.close_modal', function() {
        console.log("Close modal button clicked");
        answers = []; // answers配列をリセット
        $('#test__modal').fadeOut(function() {
            $('#modal-container').empty();
            $('body').css('overflow', ''); // オーバーレイの下のスクロールを再開
        });
    });
});

/* 質問ボタンがクリックされたときの処理 */
// 質問の回答を格納する配列
var answers = [];

// modalSearchカラムを生成
var modalSearch = [
    { group: "Group 1", values: [
        "AABAA", "AABAB", "AABBB", "AABCB", "ABAAB", "ABBAA", "ABBAB", "ABBAC", "ABBCB", "ABBCC",
        "ABCAA", "ABCAB", "ABCAC", "ACAAB", "ACBAA", "ACBAB", "ACBAC", "ACBBB", "ACCAB", "BABAB",
        "BBBAA", "BBBAB", "BBBAC", "BCBAB", "BCBAC", "CABAB", "CABAC", "CACAB", "CBAAB", "CBBAB",
        "CBBAC", "CBCAB", "CBCAC", "CCAAB", "CCBAB", "CCBAC", "CCCAC"
    ] },
    { group: "Group 2", values: [
        "AAABA", "AAABB", "AAABC", "AABBC", "AACBB", "AACBC", "ABABA", "ABABB", "ABABC", "ABACC", 
        "ABBBC", "ABCBC", "ACABA", "ACABB", "ACABC", "ACBBC", "ACCBC", "BAABB", "BAABC", "BABBC", 
        "BACBC", "CAABB", "CAABC", "CAACB", "CAACC", "CACBC", "CACCC", "CBAAC", "CBABC", "CBCBC", 
        "CCABC"
    ] },
    { group: "Group 3", values: [
        "AAAAA", "AAAAB", "AAAAC", "AAACA", "AAACB", "AAACC", "AABAC", "AABCC", "AACAA", "AACAB", 
        "AACAC", "AACCA", "AACCB", "AACCC", "ABAAA", "ABAAC", "ACAAA", "ACAAC", "ACCAC", "BAAAA", 
        "BAAAB", "BAAAC", "BAACC", "BABAA", "BABAC", "BACAA", "BACAB", "BACAC", "BACCB", "BACCC", 
        "BBAAC", "BCAAB", "BCAAC", "CAAAA", "CAAAB", "CAAAC", "CACAC", "CCAAC"
    ] },
    { group: "Group 4", values: [
        "ABACA", "ABACB", "ABCBB", "ABCCB", "ABCCC", "BAACB", "BACBB", "BBAAB", "BBABB", "BBABC",
        "BBACA", "BBACB", "BBACC", "BBBBC", "BBBCB", "BBBCC", "BBCAA", "BBCAB", "BBCAC", "BBCBA",
        "BBCBB", "BBCBC", "BBCCA", "BBCCB", "BBCCC", "BCABB", "BCABC", "BCCBB", "BCCBC", "CBACB",
        "CBACC", "CBCCB", "CBCCC"
    ] },
    { group: "Group 5", values: [
        "ABCCA", "ACACA", "ACACB", "ACACC", "ACBCA", "ACBCB", "ACBCC", "ACCAA", "ACCBA", "ACCCA", 
        "ACCCB", "ACCCC", "BAACA", "BCAAA", "BCACA", "BCACB", "BCACC", "BCBBC", "BCBCB", "BCBCC", 
        "BCCAA", "BCCAB", "BCCAC", "BCCBA", "BCCCA", "BCCCB", "BCCCC"
    ] },
    { group: "Group 6", values: [
        "AABBA", "AABCA", "AACBA", "ABBBA", "ACBBA", "BAABA", "BABBA", "BABBB", "BABCA", "BABCB",
        "BABCC", "BACBA", "BACCA", "BCBBA", "CAABA", "CAACA", "CABAA", "CABBA", "CABBB", "CABBC",
        "CABCA", "CABCB", "CABCC", "CACAA", "CACBA", "CACBB", "CACCA", "CACCB", "CBBBA", "CCABA",
        "CCBBA", "CCBBC", "CCCBA"
    ] },
    { group: "Group 7", values: [
        "ABBBB", "ABCBA", "ACCBB", "BBAAA", "BBABA", "BBBBA", "BBBBB", "BCABA", "BCBBB", "CBAAA",
        "CBABA", "CBABB", "CBBBB", "CBBBC", "CBCBA", "CBCBB", "CCABB", "CCBBB", "CCCBB", "CCCBC"
    ] },
    { group: "Group 8", values: [
        "ABBCA", "BBBCA", "BCBAA", "BCBCA", "CBACA", "CBBAA", "CBBCA", "CBBCB", "CBBCC", "CBCAA", 
        "CBCCA", "CCAAA", "CCACA", "CCACB", "CCACC", "CCBAA", "CCBCA", "CCBCB", "CCBCC", "CCCAA", 
        "CCCAB", "CCCCA", "CCCCB", "CCCCC"
    ] }
];

function showNextQuestion(event) {
    event.preventDefault();
    var $currentQuestion = $(this).closest('.question__contents');
    var $nextQuestion = $currentQuestion.next('.question__contents');

    // 選択したボタンのデータを配列に追加
    var answer = $(this).data('answer');
    answers.push(answer);
    console.log("Current answers: ", answers);

    if ($nextQuestion.length) {
        $currentQuestion.removeClass('fit').hide();
        $nextQuestion.addClass('fit').fadeIn();
    } else {
        // 最後の質問が終わったら結果を表示
        // 配列の内容を文字列に変換
        var resultString = answers.join('');
        console.log("Result: " + resultString);
        $('#result').addClass('fit').fadeIn();
        // 結果を表示する関数を呼び出す
        showResult(resultString);
    }
}

function showResult(resultString) {
    // modalSearchの中からresultStringに一致するものを検索
    var foundGroup = modalSearch.find(group => group.values.includes(resultString));
    if (foundGroup) {
        console.log("Result found in " + foundGroup.group);
        // ここで結果を表示するための処理を追加
        var modalFile = "modal" + (modalSearch.indexOf(foundGroup) + 1) + ".html";
        $('#modal-container').load('modals/' + modalFile, function() {
            $('.modal-overlay').fadeIn();
            $('#result-modal').css('display', 'block').fadeIn();
            $('body').css('overflow', 'hidden'); // オーバーレイの下のスクロールを停止
        });
    } else {
        console.log("Result not found in modalSearch");
    }
}

$(document).ready(function() {
    // 質問ボタンにイベントリスナーを追加
    $(document).on('click', '.question', showNextQuestion);

    // result画面のボタンにイベントリスナーを追加
    $(document).on('click', '.question_result', function() {
        var resultString = answers.join('');
        showResult(resultString);
    });
});

/***************** フェードイン *****************/
document.addEventListener('DOMContentLoaded', function() {
    gsap.registerPlugin(ScrollTrigger);

    // アニメーションを適用する要素を選択
    const fadeInElements = document.querySelectorAll('.fade_in');
    const fadeInLastElements = document.querySelectorAll('.fade_in_last');
    const fadeInLeftElements = document.querySelectorAll('.item_a, .item_c');
    const fadeInRightElements = document.querySelectorAll('.item_b, .item_d');

    fadeInElements.forEach(element => {
        gsap.fromTo(element, 
            { y: 50, opacity: 0 }, 
            { 
                y: 0, 
                opacity: 1,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 70%', // 要素がビューポートの70%に到達したときに開始
                    end: 'bottom top', // 要素がビューポートの上に到達したときに終了
                    toggleActions: 'play none none none', // 一度だけ再生
                }
            }
        );
    });

    fadeInLastElements.forEach(element => {
        gsap.fromTo(element, 
            { y: 50, opacity: 0 }, 
            { 
                y: 0, 
                opacity: 1,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top bottom', // 要素がビューポートの底に到達したときに開始
                    end: 'bottom top', // 要素がビューポートの上に到達したときに終了
                    toggleActions: 'play none none none', // 一度だけ再生
                }
            }
        );
    });

    fadeInLeftElements.forEach(element => {
        gsap.fromTo(element, 
            { x: -50, opacity: 0 }, 
            { 
                x: 0, 
                opacity: 1,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 70%', // 要素がビューポートの80%に到達したときに開始
                    end: 'bottom top', // 要素がビューポートの上に到達したときに終了
                    toggleActions: 'play none none none', // 一度だけ再生
                }
            }
        );
    });

    fadeInRightElements.forEach(element => {
        gsap.fromTo(element, 
            { x: 50, opacity: 0 }, 
            { 
                x: 0, 
                opacity: 1,
                duration: 1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 70%', // 要素がビューポートの80%に到達したときに開始
                    end: 'bottom top', // 要素がビューポートの上に到達したときに終了
                    toggleActions: 'play none none none', // 一度だけ再生
                }
            }
        );
    });
});
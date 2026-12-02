document.addEventListener("DOMContentLoaded", function() {
  
  const footerHTML = `
  <footer>
    <p>© <span id="year"></span> Милован Лисаев</p>
  </footer>
  `;
  document.body.insertAdjacentHTML('beforeend', footerHTML);
  document.getElementById("year").textContent = new Date().getFullYear();


  const searchInput = document.getElementById("char-search");
  if (searchInput) {
    const allCards = document.querySelectorAll(".card");
    searchInput.addEventListener("input", function() {
      const query = this.value.toLowerCase().trim();
      allCards.forEach(function(card) {
        const nameElement = card.querySelector("h3"); 
        if (!nameElement) return; 
        
        const name = nameElement.textContent.toLowerCase();
        if (name.includes(query)) {
          card.style.display = ""; 
        } else {
          card.style.display = "none"; 
        }
      });
    });
  }


  const modal = document.getElementById('imageModal');
  const modalImage = document.getElementById('modalImage');
  const zoomableImages = document.querySelectorAll('.zoomable');


  if (modal && modalImage) {
    zoomableImages.forEach(img => {
      img.addEventListener('click', () => {
        modalImage.src = img.src;
        modal.showModal();
      });
    });

    modal.addEventListener('click', () => {
      modal.close();
    });
  }


  const birthdays = [
    { id: "deyan", name: "Деян", day: 14, month: 1, img: "images/char-11-Deyan.jpg", birthdayPhrase: "🎉 Ура! Легальная возможность побездельничать! 😎" },
    { id: "lezek", name: "Лешек", day: 17, month: 4, img: "images/char-21-Lezek.jpg", birthdayPhrase: "🎉 Эх, ещё один год... 🫩" },
    { id: "veta", name: "Вета", day: 7, month: 8, img: "images/char-31-Veta.jpg", birthdayPhrase: "🎉 Кажется, сегодня хороший день, чтобы поспать подольше... 🥱" },
    { id: "adelrik", name: "Аделрик", day: 29, month: 8, img: "images/char-41-Adelrik.jpg", birthdayPhrase: "🎉 Разумеется, мне льстит ваше внимание к моей благородной персоне 🎻" },
    { id: "milan", name: "Милан", day: 1, month: 6, img: "images/char-51-Milan.jpg", birthdayPhrase: "🎉 Не могу дождаться, когда мы соберёмся все вместе и повеселимся на полную катушку! 🥳" },
    { id: "efim", name: "Ефим", day: 2, month: 5, img: "images/char-61-Efim.jpg", birthdayPhrase: "🎉 Честно говоря, я уже сбился со счёта... 🤔" },
    { id: "vanzen", name: "Ванзен", day: 3, month: 12, img: "images/char-71-Vanzen.jpg", birthdayPhrase: "🎉 Это было так давно... 🎭" },
    { id: "smelun", name: "Смелун", day: 16, month: 8, img: "images/char-81-Smelun.jpg", birthdayPhrase: "🎉 Класс, хотя бы сегодня отдохнуть!.. 🫠" },
    { id: "elena", name: "Елена", day: 18, month: 5, img: "images/char-91-Elena.jpg", birthdayPhrase: "🎉 Праздник праздником, а работу никто не отменял 😒" },
    { id: "lesa", name: "Леса", day: 18, month: 12, img: "images/char-101-Lesa.jpg", birthdayPhrase: "🎉 Какой сегодня день?.. 🍀" },
    { id: "gozzo", name: "Гоззо", day: 21, month: 10, img: "images/char-111-Gozzo.jpg", birthdayPhrase: "🎉 Даже в праздники важно не изменять своим привычкам. Стабильность - залог благополучия 📊" },
    { id: "andrey", name: "Андрей", day: 31, month: 10, img: "images/char-121-Andrey.jpg", birthdayPhrase: "🎉 Послушай! Мне важно тебе кое-что сказать! Главный рецепт хорошего настроения - это... 🎃" },
    { id: "vaclav", name: "Вацлав", day: 4, month: 11, img: "images/char-12-Vaclav.jpg", birthdayPhrase: "🎉 Как можно проспать весь день?! Разве праздники не для того, чтобы взбодриться? 🎊" },
    { id: "lesse", name: "Лессе", day: 25, month: 7, img: "images/char-22-Lesse.jpg", birthdayPhrase: "🎉 Важен не сам день, а то, чем и кем ты его наполняешь 😌" },
    { id: "griffin", name: "Гриффин", day: 13, month: 3, img: "images/char-32-Griffin.jpg", birthdayPhrase: "🎉 Прошлое остаётся в прошлом, главное - остаётся за будущим!.. 🎶" },
    { id: "sophos", name: "Софос", day: 24, month: 5, img: "images/char-42-Sophos.jpg", birthdayPhrase: "🎉 Не беспокоить. 📋" },
    { id: "hesperos", name: "Гесперос", day: 13, month: 8, img: "images/char-52-Hesperos.jpg", birthdayPhrase: "🎉 Мне ещё столько нужно успеть... 😴" },
    { id: "malva", name: "Мальва", day: 15, month: 9, img: "images/char-62-Malva.jpg", birthdayPhrase: "🎉 Кажется, сегодня хороший день для того, чтобы собрать всех друзей! 🤩" },
    { id: "mezi", name: "Мези", day: 11, month: 10, img: "images/char-72-Mezi.jpg", birthdayPhrase: "🎉 Наконец-то свободный денёк! Только как потом разбирать этот ворох писем?.. 📨" },
    { id: "arius", name: "Ариус", day: 14, month: 12, img: "images/char-82-Arius.jpg", birthdayPhrase: "🎉 Вперёд! За приключениями!👹" },
    { id: "nestor", name: "Нестор", day: 1, month: 12, img: "images/char-71-Vanzen.jpg", birthdayPhrase: "🎉 У этого персонажа сегодня день рождения!" },
  ];


  const eventBanner = document.getElementById("event-banner");
  if (eventBanner) {
    const today = new Date();
    const currentDay = today.getDate();
    const currentMonth = today.getMonth() + 1;
    let foundEvent = false;

    for (let char of birthdays) {
      if (char.day === currentDay && char.month === currentMonth) {
        eventBanner.innerHTML = `🎉 Сегодня день рождения у <strong>${char.name}</strong>! <img src="${char.img}" alt="${char.name}" style="width: 50px; height: 50px; border-radius: 50%; vertical-align: middle; margin-left: 5px;">`;
        foundEvent = true;
        break;
      }
    }

    if (!foundEvent) {
      eventBanner.innerHTML = `📅 Сегодня событий нет.`;
    }
  }


  const charBanner = document.getElementById("char-birthday-banner");
  const charAvatar = document.getElementById("char-avatar");
  const currentCharId = document.body.dataset.charId; 

  if (currentCharId && charBanner) {

    const character = birthdays.find(c => c.id === currentCharId);
    
    if (character) {
      const today = new Date();
      const currentDay = today.getDate();
      const currentMonth = today.getMonth() + 1;

      if (character.day === currentDay && character.month === currentMonth) {
        charBanner.innerHTML = `🎂 ${character.birthdayPhrase}`;
        charBanner.classList.add('is-active'); 
        
        if (charAvatar) {
          charAvatar.classList.add('is-birthday');
        }
      }
    }
  }


  const typewriterWrappers = document.querySelectorAll('.typewriter-wrapper');
  
  if (typewriterWrappers.length > 0) {
    let currentIndex = 0;

    function typeNextBlock() {
      if (currentIndex >= typewriterWrappers.length) return;

      const wrapper = typewriterWrappers[currentIndex];
      const textElement = wrapper.querySelector('.typewriter-text');
      const ghostElement = wrapper.querySelector('.typewriter-ghost');
      
      const textToType = ghostElement.textContent;
      textElement.classList.add('typing');

      let charIndex = 0;

      function typeChar() {
        if (charIndex < textToType.length) {
          textElement.textContent += textToType.charAt(charIndex);
          charIndex++;
          setTimeout(typeChar, 40); 
        } else {
          textElement.classList.remove('typing'); 
          currentIndex++; 
          setTimeout(typeNextBlock, 800); 
        }
      }
      
      typeChar(); 
    }

    setTimeout(typeNextBlock, 500);
  }


  const mainAvatar = document.getElementById("main-avatar");
  
  if (mainAvatar) {
    let clickCount = 0;
    let clickTimer;
    
    mainAvatar.style.cursor = "pointer";

    mainAvatar.addEventListener("click", () => {
      clickCount++;
      
      clearTimeout(clickTimer);
      
      clickTimer = setTimeout(() => {
        clickCount = 0;
      }, 1500);

      if (clickCount === 5) {

        alert("🕵️‍♂️ Ты нашёл пасхалку! Хорошая работа, Шерлок! 😎");
        
        mainAvatar.style.transition = "transform 0.6s ease";
        mainAvatar.style.transform = "rotate(360deg)";
        
        setTimeout(() => {
          mainAvatar.style.transform = "rotate(0deg)";
        }, 600);
        
        clickCount = 0;
      }
    });
  }
 
 console.log(
    "%cПривет, любопытный пользователь! 🕵️‍♂️\n%cТы нашёл секретное сообщение. Благодарю тебя за то, что ты уделил внимание моему творчеству. 🤩 \nЕсли хочешь связаться - жми на кнопку 'Мои соцсети'! 👁️✨",
    "color: #0f766e; font-size: 20px; font-weight: bold; font-family: sans-serif;",
    "color: #333; font-size: 14px; font-family: sans-serif;"
  );


  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiIndex = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === konamiCode[konamiIndex].toLowerCase()) {
      konamiIndex++;
      
      if (konamiIndex === konamiCode.length) {
        document.body.classList.add('party-mode');
        alert("🎉 ПАРОЛЬ ВЕРНЫЙ! Добро пожаловать на вечеринку! 🕺💃");
        
        setTimeout(() => {
          document.body.classList.remove('party-mode');
        }, 10000);
        
        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });


  const shrimp = document.getElementById('shrimp-easter-egg');
  
  if (shrimp) {
    let idleTimer;
    const idleTime = 30000;

    function hideShrimp() {
      shrimp.classList.remove('shrimp-crawling');
      shrimp.style.display = 'none';
    }

    function showShrimp() {
      shrimp.style.display = 'block';
      void shrimp.offsetWidth;
      shrimp.classList.add('shrimp-crawling');
    }

    function resetIdleTimer() {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(showShrimp, idleTime);
    }

    ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart'].forEach(event => {
      document.addEventListener(event, (e) => {
        resetIdleTimer();
        
        if (event !== 'mousemove' && shrimp.style.display === 'block') {
          
          if (e.target !== shrimp) {
            hideShrimp();
          }
        }
      });
    });

    shrimp.addEventListener('click', (e) => {
      e.stopPropagation();
      alert("🦐 Креветка хочет сказать: 'Не сиди без дела, выпрями спину! 🍵'");
      
      hideShrimp();
      resetIdleTimer();
    });

    resetIdleTimer();
  }


  const yearElement = document.getElementById("year");
  
  if (yearElement) {
    yearElement.style.cursor = "pointer";
    yearElement.title = "Кажется, тут что-то есть. Что же это может быть? 👀";
    
    yearElement.addEventListener("click", () => {
      document.body.style.transition = "filter 0.4s ease";
      document.body.style.filter = "invert(1) hue-rotate(180deg)";
      
      setTimeout(() => {
        document.body.style.filter = "none";
      }, 2000);
    });
  }



  let typedBuffer = "";
  
  const secretWords = {
    "шоколадка": "🍫",
    "пицца": "🍕",
    "чай": "🍵"
  };

  function checkSecretWord(text) {
    typedBuffer += text.toLowerCase();
    if (typedBuffer.length > 10) typedBuffer = typedBuffer.slice(-10);

    for (const [word, emoji] of Object.entries(secretWords)) {
      if (typedBuffer.endsWith(word)) {
        createEmojiRain(emoji);
        typedBuffer = "";
        break; 
      }
    }
  }

  document.addEventListener("keydown", (e) => {
    if (e.key.length === 1) {
      checkSecretWord(e.key);
    }
  });


  document.addEventListener("input", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
      checkSecretWord(e.data || "");
    }
  });

  function createEmojiRain(emoji) {
    for (let i = 0; i < 25; i++) {
      const element = document.createElement("div");
      element.textContent = emoji;
      element.style.position = "fixed";
      element.style.left = Math.random() * 100 + "vw";
      element.style.top = "-50px";
      element.style.fontSize = (Math.random() * 20 + 20) + "px";
      element.style.zIndex = "9999";
      element.style.pointerEvents = "none";
      element.style.transition = `transform ${Math.random() * 2 + 2}s linear, opacity ${Math.random() * 2 + 2}s linear`;
      
      document.body.appendChild(element);

      setTimeout(() => {
        element.style.transform = `translateY(110vh) rotate(${Math.random() * 720 - 360}deg)`;
        element.style.opacity = "0";
      }, 50);

      setTimeout(() => element.remove(), 5000);
    }
  }


  const errorImg = document.getElementById("error-img");
  const errorText = document.getElementById("error-text");

  if (errorImg) {
    errorImg.style.cursor = "pointer";
    let clickCount = 0;

    errorImg.addEventListener("click", () => {
      clickCount++;
      
      errorImg.style.transition = "transform 1s ease-in-out";
      errorImg.style.transform = `rotate(${clickCount * 360}deg)`;

      if (clickCount === 1) {
        errorText.textContent = "Ой! Что-то меня закружило... 😵‍💫";
      } else if (clickCount === 3) {
        errorText.textContent = "Так и на орбиту отправиться можно... 🚀";
      } else if (clickCount === 5) {
        errorText.textContent = "Ладно-ладно, ты победил. Возвращайся на главную! ✌️🥇";
      }
    });
  }


  const lostWord = document.getElementById("lost-word");
  if (lostWord) {
    lostWord.addEventListener("click", () => {
      alert("🍫 ПОЗДРАВЛЯЮ! Ты нашёл виртуальную шоколадку! Спасибо, что играешь в мои игры!");
      lostWord.style.color = "#d11a66";
      lostWord.style.fontWeight = "bold";
    });
  }


   //ЧАТ
  const openChatBtn = document.getElementById("open-chat-btn");
  const chatModal = document.getElementById("chat-modal");
  const closeChatBtn = document.getElementById("close-chat-btn");
  const chatBody = document.getElementById("chat-body");
  const chatOptions = document.getElementById("chat-options");
  const chatCharName = document.getElementById("chat-char-name");

  if (openChatBtn && chatModal) {
    chatCharName.textContent = "Гесперос"; 

    //СЦЕНАРИЙ
    const dialogueData = {

      start: {
        charText: "Привет! Что тебя интересует?",
        options: [
          { text: "Привет! Расскажи о себе.", next: "about" },
          { text: "Приветик! Не хочешь посплетничать?", next: "secret" },
          { text: "Привет-привет! Ты любишь чай?", next: "tea" }
        ]
      },
      // Ветка 1
      about: {
        charText: "Ох... Я, наверное, не смогу сказать чего-то особенного... Ну, я просто учёный, женатый на работе и имеющий роман с творчеством.",
        options: [
          { text: "Круто! Что за творчество?", next: "arts" },
          { text: "Круто! Раз ты учёный, то, наверное, многое знаешь?", next: "science" }
        ]
      },
      arts: {
        charText: "Я люблю рисовать. Зарисовки для души и забавные комиксы. Жаль, правда, что мне не всегда хватает всех 24 часов в сутках на это...",
        options: [
          { text: "Вау, неплохо! Я думаю, твои старания не будут напрасны! 🍀", next: "end" }
        ]
      },
      science:{
        charText: "Ну, мнОгое - это, кОнечно, преувЕличение... Но, вынужден признаТь, что мой Диапазон знаний дейстВительно обширен. Впрочем, ничего удивитеЛьного. Просто издержки професСии 🤷‍♂️",
        options: [
          { text: "Впечатляет! 🤔", next: "end" }
        ]
      },
  
      // Ветка 2 (подсказка)
      secret: {
        charText: "Сплетни? Не мой конёк, но я слышал, что один учёный из соседнего проекта очень любит сладости 🍫",
        options: [
          { text: "Ого! Это какой-то намёк?", next: "thanks" },
          { text: "Я его понимаю. Как же мне хотелось бы дождь из сладостей!..", next: "choco" }
        ]
      },
      thanks: {
        charText: "Кто знает. Мы же просто сплетничаем 👁️",
        options: [
          { text: "Окей, интересная информация! 😉", next: "end" }
        ]
      },
      choco: {
        charText: "Всё в твоих руках! 👁️",
        options: [
          { text: "Да, ты прав.", next: "end" }
        ]
      },

      // Ветка 3
      tea:{
        charText: "Чай? Да, очень. Частенько пью его в перерывах между работой. Хотя... Чего греха таить, я им балуюсь и во время работы тоже.",
        options: [
          { text: "Ха-ха, я тебя понимаю! А ты любишь пиццу?", next: "pizza" }
        ]
      },

      pizza:{
        charText: "Да! Особенно с ананасами! А если это ещё запить томатным соком... 👁️",
        options: [
          { text: "Вау! Необычный вкус!", next: "end" },
          { text: "Воу... Необычный вкус...", next: "end" }
        ]
      }
    };

    //отрисовка сообщений
    function renderDialogue(nodeId) {
      if (nodeId === 'end') {
        chatModal.close();
        return;
      }

      const node = dialogueData[nodeId];
      if (!node) return;

      chatOptions.innerHTML = "";

      setTimeout(() => {
        const charMsg = document.createElement("div");
        charMsg.className = "message character";
        charMsg.textContent = node.charText;
        chatBody.appendChild(charMsg);
        
        chatBody.scrollTop = chatBody.scrollHeight;

        node.options.forEach(option => {
          const btn = document.createElement("button");
          btn.className = "option-btn";
          btn.textContent = option.text;
          
          btn.addEventListener("click", () => {
            const userMsg = document.createElement("div");
            userMsg.className = "message user";
            userMsg.textContent = option.text;
            chatBody.appendChild(userMsg);
            chatBody.scrollTop = chatBody.scrollHeight;

            renderDialogue(option.next);
          });
          
          chatOptions.appendChild(btn);
        });
      }, 400);
    }

    openChatBtn.addEventListener("click", () => {
      chatBody.innerHTML = "";
      chatOptions.innerHTML = "";
      chatModal.showModal();
      
      renderDialogue('start');
    });

    closeChatBtn.addEventListener("click", () => {
      chatModal.close();
    });
  }

});
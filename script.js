const message = "HIIIII ARISUUUUUUUUUUUU or guita iisa lang naman na ikaw yon, but first i just want to say thankyouuuuu for making me happy all the times na mag lalaro tayo and all the times na nakakausap kita kahit alam ko na kinakausap mo lang ako pag bored ka or gusto mo lang mag laro or wala ka lang kalaro, its fine really its actually fine naman, i was just happy maybe kasi masaya talaga ako kapag kalaro o kasama ka, sana this will take more moreeee years pa but this depends on you kasi so idk ano po balak mo, but i just wanted you to know po na im just here haa?? im always hereeeee, siguro minsan busy hehe like you din naman since nasa work ka diba?? alwaysss take a rest lalo na pag galing ka sa work di yung direstso laro ka, you take a rest and get some sleep okay?? wag mo po papagurin sarili mo kasi mag kakasakit ka po, so uhm arisu?? i really dont know what is real name but i wanted you to know that i reallyyyy reallyyyy do like you po, well i just like you lang naman and oo nga pala i havent confess my feelings officially yet so uhmm, arisu? daisuki desu, take care of yourself sana mag stay tayo as friends okiee?? i dont want to lost you din po, happy new year and merry christmassssssss be safe okiee? mwuahhh wuvyouuuuuuu >w<";

  const card = document.getElementById("card");
  const text = document.getElementById("text");

  // open the gift, then type the message
  document.getElementById("gift").addEventListener("click", () => {
    document.body.classList.add("open");
    card.focus();
    let i = 0;
    const timer = setInterval(() => {
      text.textContent = message.slice(0, ++i);
      card.scrollTop = card.scrollHeight;
      if (i >= message.length) clearInterval(timer);
    }, 35);
  });

  // falling snow
  const icons = ["❄", "❅", "❆", "✨"];
  for (let n = 0; n < 40; n++) {
    const f = document.createElement("span");
    f.className = "flake";
    f.textContent = icons[n % icons.length];
    f.style.left = Math.random() * 100 + "vw";
    f.style.fontSize = 10 + Math.random() * 18 + "px";
    f.style.animationDuration = 6 + Math.random() * 8 + "s";
    f.style.animationDelay = -Math.random() * 10 + "s";
    document.body.appendChild(f);
  }
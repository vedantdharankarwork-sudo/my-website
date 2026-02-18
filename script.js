const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

/* 💕 YES BUTTON RUNS AWAY */
function moveYes() {
  const x = Math.random() * 250;
  const y = Math.random() * 80;

  yesBtn.style.left = x + "px";
  yesBtn.style.top = y + "px";
}

yesBtn.addEventListener("mouseenter", moveYes);
yesBtn.addEventListener("mousedown", moveYes);

/* 😈 NO BUTTON MESSAGE */
noBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="
      height:100vh;
      display:flex;
      justify-content:center;
      align-items:center;
      background:linear-gradient(to bottom,#ffb6c1,#ff69b4);
      font-family:Poppins;
      text-align:center;
    ">
      <div style="
        background:white;
        padding:60px;
        border-radius:25px;
        box-shadow:0px 10px 30px rgba(0,0,0,0.2);
        width:500px;
      ">
        <h1>😤💖</h1>
        <h2>You can’t say NO to me!</h2>
        <p style="font-size:18px; line-height:1.7;">
          My Love,<br><br>
          I just want you to know how much I truly love you. You are not just a part of my life, you are my life. 
          You are the only one who makes everything feel right, even on the hardest days. 
          I honestly can’t imagine my world without you in it.<br><br>

          You are the person who understands me, handles me, supports me, and stays with me even when I’m not at my best. 
          You bring peace to my chaos and love to my heart.<br><br>

          I don’t need anyone else because you are the only one I want, the only one I see, and the only one I care about. 
          You mean more to me than words can ever explain, and I promise I will always love you, choose you, and cherish you… 
          today, tomorrow, and forever. ❤️✨
        </p>
      </div>
    </div>
  `;
});

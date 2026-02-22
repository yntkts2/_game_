window.onload = function() {
  
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");
  
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);
  
  // ===== LOAD ASSETS =====
  const bg = new Image();
  bg.src = "background.png";
  
  const rumput = new Image();
  rumput.src = "rumput.png";
  
  const duriImg = new Image();
  duriImg.src = "duri.png";
  
  const charLari = new Image();
  charLari.src = "char-lari.png";
  
  const charLompat = new Image();
  charLompat.src = "char-lompat.png";
  
  const finishImg = new Image();
  finishImg.src = "finish.png";
  
  // ===== GAME STATE =====
  let cameraX = 0;
  let finishX = 3200;
  let gravity = 0.7;
  let gameRunning = true;
  
  const player = {
    x: 150,
    y: 0,
    width: 120,
    height: 120,
    dy: 0,
    jumping: false,
    image: charLari
  };
  
  function resetPlayer() {
    player.y = canvas.height - 230;
  }
  resetPlayer();
  
  let obstacles = [];
  
  function spawnObstacle() {
    obstacles.push({
      x: cameraX + canvas.width + Math.random() * 500,
      y: canvas.height - 140,
      width: 45, // lebih kecil
      height: 45,
      scale: 0
    });
  }
  
  setInterval(spawnObstacle, 2800);
  
  // ===== JUMP =====
  document.getElementById("jumpButton").onclick = function() {
    if (!player.jumping) {
      player.dy = -17;
      player.jumping = true;
      player.image = charLompat;
    }
  };
  
  function update() {
    
    cameraX += 2; // lari pelan
    
    player.dy += gravity;
    player.y += player.dy;
    
    if (player.y >= canvas.height - 230) {
      player.y = canvas.height - 230;
      player.jumping = false;
      player.image = charLari;
    }
    
    obstacles.forEach(ob => {
      
      if (ob.scale < 1) ob.scale += 0.05;
      
      // HITBOX DIPERKECIL BIAR GA SENSITIF
      const hitbox = {
        x: player.x + 35,
        y: player.y + 25,
        width: player.width - 70,
        height: player.height - 40
      };
      
      const obX = ob.x - cameraX;
      
      if (
        hitbox.x < obX + ob.width - 8 &&
        hitbox.x + hitbox.width > obX + 8 &&
        hitbox.y < ob.y + ob.height - 8 &&
        hitbox.y + hitbox.height > ob.y + 8
      ) {
        endGame("Vier tertusuk duri 😢");
      }
    });
    
    if (cameraX + player.x >= finishX) {
      endGame("Vier berhasil mengejar kekasihnya ❤️");
    }
  }
  
  function draw() {
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);
    ctx.drawImage(rumput, 0, canvas.height - 120, canvas.width, 120);
    
    ctx.drawImage(
      finishImg,
      finishX - cameraX,
      canvas.height - 230,
      180,
      180
    );
    
    ctx.drawImage(
      player.image,
      player.x,
      player.y,
      player.width,
      player.height
    );
    
    obstacles.forEach(ob => {
      ctx.save();
      ctx.translate(ob.x - cameraX + ob.width / 2, ob.y + ob.height / 2);
      ctx.scale(ob.scale, ob.scale);
      ctx.drawImage(duriImg, -ob.width / 2, -ob.height / 2, ob.width, ob.height);
      ctx.restore();
    });
  }
  
  function loop() {
    if (!gameRunning) return;
    update();
    draw();
    requestAnimationFrame(loop);
  }
  
  function endGame(message) {
    gameRunning = false;
    setTimeout(() => {
      alert(message);
      location.reload();
    }, 200);
  }
  
  loop();
};
<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AETHER-CAD — Лист персонажа</title>
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <style>
    body { font-family: system-ui, sans-serif; background: #141416; color: #e4e4e7; margin: 0; padding: 24px; }
    .card { max-width: 600px; margin: 0 auto; background: #1e1e22; border: 1px solid #2e2e34; border-radius: 12px; padding: 20px; }
    h1, h2 { margin-top: 0; color: #f4f4f5; }
    input, button { padding: 10px 14px; border-radius: 8px; border: 1px solid #3f3f46; background: #09090b; color: #fff; font-size: 16px; }
    button { background: #7f1d1d; border-color: #991b1b; cursor: pointer; font-weight: 600; }
    button:hover { background: #991b1b; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; margin-top: 12px; }
    .stat { background: #141416; border: 1px solid #2e2e34; border-radius: 8px; padding: 10px; text-align: center; }
    .stat .val { font-size: 22px; font-weight: bold; }
    .section { margin-top: 18px; padding-top: 14px; border-top: 1px solid #2e2e34; }
    .error { color: #f87171; margin-top: 10px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>AETHER-CAD</h1>
    <div id="login-box">
      <p>Введи код доступу, який дав майстер:</p>
      <input type="text" id="code-input" placeholder="Наприклад: MIR-9F4K" />
      <button onclick="loadSheet()">Увійти</button>
      <div id="err" class="error"></div>
    </div>

    <div id="sheet" style="display:none;">
      <h2 id="p-name"></h2>
      <p id="p-concept" style="color:#a1a1aa;"></p>

      <div id="sec-stats" class="section" style="display:none;">
        <h3>Характеристики</h3>
        <div class="grid" id="stats-grid"></div>
      </div>

      <div id="sec-ac" class="section" style="display:none;">
        <strong>Клас Захисту (КЗ):</strong> <span id="p-ac"></span>
      </div>

      <div id="sec-pain" class="section" style="display:none;">
        <strong>Стан / шкала болю:</strong> <span id="p-pain"></span>
      </div>

      <div id="sec-gear" class="section" style="display:none;">
        <h3>Спорядження</h3>
        <p id="p-gear" style="white-space: pre-wrap;"></p>
      </div>

      <div id="sec-empty" class="section" style="display:none; color:#a1a1aa;">
        Майстер ще не відкрив тобі жодних параметрів. Очікуй початку гри.
      </div>
    </div>
  </div>

  <script>
    // ВСТАВ СЮДИ СВОЇ ДАНІ З SUPABASE -> Project Settings -> API
    const SUPABASE_URL = "https://ТВІЙ_ПРОЄКТ.supabase.co";
    const SUPABASE_KEY = "ТВІЙ_ANON_PUBLIC_KEY";
    const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

    const mod = (val) => {
      if (val <= 2) return "-2";
      if (val === 3) return "-1";
      if (val === 4) return "0";
      if (val <= 6) return "+1";
      return "+2";
    };

    async function loadSheet() {
      const code = document.getElementById("code-input").value.trim();
      const errEl = document.getElementById("err");
      errEl.textContent = "";
      if (!code) { errEl.textContent = "Введи код!"; return; }

      const { data, error } = await db.rpc("get_player_sheet", { p_code: code });
      if (error || !data || data.error) {
        errEl.textContent = data?.error || "Помилка з'єднання з базою.";
        return;
      }

      document.getElementById("login-box").style.display = "none";
      document.getElementById("sheet").style.display = "block";
      document.getElementById("p-name").textContent = data.name;
      document.getElementById("p-concept").textContent = data.concept || "";

      let anythingShown = false;

      if (data.show_stats && data.stats) {
        anythingShown = true;
        const labels = { str:"Сила", dex:"Спритність", con:"Статура", int:"Інтелект", wis:"Мудрість", cha:"Харизма", will:"Воля" };
        document.getElementById("stats-grid").innerHTML = Object.entries(labels)
          .map(([k, name]) => `<div class="stat"><div>${name}</div><div class="val">${data.stats[k]}</div><div>(${mod(data.stats[k])})</div></div>`)
          .join("");
        document.getElementById("sec-stats").style.display = "block";
      }

      if (data.show_ac) {
        anythingShown = true;
        document.getElementById("p-ac").textContent = data.ac;
        document.getElementById("sec-ac").style.display = "block";
      }

      if (data.show_pain) {
        anythingShown = true;
        document.getElementById("p-pain").textContent = data.pain_status;
        document.getElementById("sec-pain").style.display = "block";
      }

      if (data.show_gear) {
        anythingShown = true;
        document.getElementById("p-gear").textContent = data.gear || "Порожньо";
        document.getElementById("sec-gear").style.display = "block";
      }

      if (!anythingShown) {
        document.getElementById("sec-empty").style.display = "block";
      }
    }
  </script>
</body>
</html>

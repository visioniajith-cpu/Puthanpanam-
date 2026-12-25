(function () {
  const SUPABASE_URL = "https://onfilxzgkzccbuznkvyu.supabase.co";
  const SUPABASE_KEY = "sb_publishable_a537jzyxAvnCL3sEuFvOLA_3yxuLInL";

  const sb = window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

  function renderAuthUI() {
    const target =
      document.getElementById("puthanAuthRoot") ||
      document.getElementById("authBox") ||
      document.body;

    if (document.getElementById("ppAuthPanel")) return;

    const panel = document.createElement("div");
    panel.id = "ppAuthPanel";
    panel.style.cssText =
      "max-width:420px;margin:20px auto;padding:18px;border-radius:12px;background:#161b22;color:#f0f6fc;font-family:sans-serif;border:1px solid #30363d;";

    panel.innerHTML = `
      <h3 style="margin:0 0 12px;">പുത്തൻപണം — ലോഗിൻ / രജിസ്റ്റർ</h3>

      <label style="display:block;font-size:13px;margin-bottom:4px;">പേര് (Sign Up-ന്)</label>
      <input id="ppName" type="text" placeholder="നിങ്ങളുടെ പേര്"
        style="width:100%;box-sizing:border-box;padding:10px;margin-bottom:10px;border-radius:8px;border:1px solid #30363d;background:#0d1117;color:#fff;" />

      <label style="display:block;font-size:13px;margin-bottom:4px;">ഇമെയിൽ</label>
      <input id="ppEmail" type="email" placeholder="name@example.com"
        style="width:100%;box-sizing:border-box;padding:10px;margin-bottom:10px;border-radius:8px;border:1px solid #30363d;background:#0d1117;color:#fff;" />

      <label style="display:block;font-size:13px;margin-bottom:4px;">പാസ്‌വേർഡ്</label>
      <input id="ppPassword" type="password" placeholder="കുറഞ്ഞത് 6 അക്ഷരം"
        style="width:100%;box-sizing:border-box;padding:10px;margin-bottom:12px;border-radius:8px;border:1px solid #30363d;background:#0d1117;color:#fff;" />

      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button id="ppLoginBtn" type="button"
          style="flex:1;padding:10px;border:0;border-radius:8px;background:#238636;color:#fff;font-weight:600;cursor:pointer;">Login</button>
        <button id="ppSignupBtn" type="button"
          style="flex:1;padding:10px;border:0;border-radius:8px;background:#1f6feb;color:#fff;font-weight:600;cursor:pointer;">Sign Up</button>
      </div>

      <button id="ppForgotBtn" type="button"
        style="width:100%;margin-top:8px;padding:9px;border-radius:8px;border:1px solid #30363d;background:transparent;color:#8b949e;cursor:pointer;">Forgot Password</button>

      <div id="ppResetBox" style="display:none;margin-top:12px;padding-top:12px;border-top:1px solid #30363d;">
        <input id="ppNewPassword" type="password" placeholder="പുതിയ പാസ്‌വേർഡ്"
          style="width:100%;box-sizing:border-box;padding:10px;margin-bottom:8px;border-radius:8px;border:1px solid #30363d;background:#0d1117;color:#fff;" />
        <button id="ppUpdatePassBtn" type="button"
          style="width:100%;padding:10px;border:0;border-radius:8px;background:#9e6a03;color:#fff;font-weight:600;cursor:pointer;">പാസ്‌വേർഡ് മാറ്റുക</button>
      </div>

      <p id="ppAuthMsg" style="margin:12px 0 0;font-size:13px;color:#58a6ff;min-height:18px;"></p>
    `;

    target.prepend(panel);

    const msg = (text, isErr = false) => {
      const el = document.getElementById("ppAuthMsg");
      el.textContent = text;
      el.style.color = isErr ? "#f85149" : "#58a6ff";
    };

    if (!sb) {
      msg("Supabase ലൈബ്രറി ലോഡ് ആയിട്ടില്ല.", true);
      return;
    }

    document.getElementById("ppLoginBtn").onclick = async () => {
      const email = document.getElementById("ppEmail").value.trim();
      const password = document.getElementById("ppPassword").value;
      if (!email || !password) return msg("ഇമെയിലും പാസ്‌വേർഡും നൽകുക.", true);
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) return msg(error.message, true);
      const userName = data.user?.user_metadata?.full_name || email;
      msg("സ്വാഗതം, " + userName + "!");
    };

    document.getElementById("ppSignupBtn").onclick = async () => {
      const full_name = document.getElementById("ppName").value.trim();
      const email = document.getElementById("ppEmail").value.trim();
      const password = document.getElementById("ppPassword").value;
      if (!full_name) return msg("ദയവായി പേര് ചേർക്കുക.", true);
      if (!email || password.length < 6)
        return msg("ഇമെയിലും കുറഞ്ഞത് 6 അക്ഷരമുള്ള പാസ്‌വേർഡും നൽകുക.", true);

      const { error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { full_name } }
      });
      if (error) return msg(error.message, true);
      msg("അക്കൗണ്ട് തയ്യാറായി! ഇനി Login അമർത്താം.");
    };

    document.getElementById("ppForgotBtn").onclick = async () => {
      const email = document.getElementById("ppEmail").value.trim();
      if (!email) return msg("ആദ്യം ഇമെയിൽ നൽകുക.", true);
      const { error } = await sb.auth.resetPasswordForEmail(email, {
        redirectTo: "https://visioniajith-cpu.github.io/Puthanpanam-/"
      });
      if (error) return msg(error.message, true);
      msg("റീസെറ്റ് ലിങ്ക് ഇമെയിലിലേക്ക് അയച്ചിട്ടുണ്ട്.");
    };

    document.getElementById("ppUpdatePassBtn").onclick = async () => {
      const password = document.getElementById("ppNewPassword").value;
      if (!password || password.length < 6)
        return msg("കുറഞ്ഞത് 6 അക്ഷരമുള്ള പുതിയ പാസ്‌വേർഡ് നൽകുക.", true);
      const { error } = await sb.auth.updateUser({ password });
      if (error) return msg(error.message, true);
      document.getElementById("ppResetBox").style.display = "none";
      msg("പാസ്‌വേർഡ് മാറ്റിയിട്ടുണ്ട്! ഇനി Login ചെയ്യാം.");
    };

    sb.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        document.getElementById("ppResetBox").style.display = "block";
        msg("പുതിയ പാസ്‌വേർഡ് നൽകി സേവ് ചെയ്യുക.");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAuthUI);
  } else {
    renderAuthUI();
  }
})();

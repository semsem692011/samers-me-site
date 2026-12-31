/* Works chunk: share pills, isolated work view, suggested works,
   video facades and the audio player.
   Loaded by the core script when the works section approaches or
   a shared work link opens. Classic script, no modules. */
(function(core){
  "use strict";
  if (!core) return;
  var SITE_URL = core.SITE_URL, SHARE_STR = core.SHARE_STR, META = core.META;
  var EN = core.EN, AR = core.AR;
  var makeShareBtn = core.makeShareBtn, applyMeta = core.applyMeta;
  var lang = core.getLang();

  function workSlug(work){ return work.id.replace(/^work-/, ""); }
  function workShareUrl(slug){ return SITE_URL + "works/" + slug + ".html"; }
  function workDesc(work){
    var desc = work.getAttribute(lang === "en" ? "data-share-desc-en" : "data-share-desc-ar");
    if (desc) return desc;
    var credits = [];
    work.querySelectorAll(".work-credit").forEach(function(p){
      credits.push(p.textContent.trim());
    });
    return credits.length ? credits.join(lang === "en" ? ", " : "، ") : META[lang].desc;
  }
  function applyWorkMeta(work, slug, track){
    var head = work.querySelector("h3");
    if (!head) return;
    var name = track
      ? track.getAttribute(lang === "en" ? "data-title-en" : "data-title-ar")
      : head.textContent.trim();
    var title = name + " — " + SHARE_STR[lang].site;
    var desc = track
      ? (track.getAttribute(lang === "en" ? "data-share-desc-en" : "data-share-desc-ar") || workDesc(work))
      : workDesc(work);
    var img = work.querySelector(".video-facade img");
    var cover = work.getAttribute("data-cover") || (img && img.getAttribute("src"));
    applyMeta(title, desc,
              cover ? SITE_URL + cover : null,
              workShareUrl(slug || workSlug(work)),
              img ? img.getAttribute("alt") : title);
  }

  /* ---------- Work cards ----------
     Each card and audio version carries its own static نشر pill
     in the markup (handled by the core script); this chunk adds
     the isolated view, suggested works and the players. */
  var workCards = [];
  document.querySelectorAll(".work-feature, .work").forEach(function(work, i){
    var coverImg = work.querySelector(".video-facade img");
    if (coverImg) work.setAttribute("data-cover", coverImg.getAttribute("src"));
    if (!work.id){
      var facade = work.querySelector(".video-facade");
      work.id = "work-" + (facade && facade.getAttribute("data-video")
        ? facade.getAttribute("data-video").toLowerCase() : (i + 1));
    }
    workCards.push(work);
  });

  /* ---------- Isolated work view ----------
     The older #/works/<slug> address opens that work (or that
     single audio version) alone here: its own card moves here,
     so the player, credits, badges and language switching are
     exactly the card's own. كل الأعمال returns the card to its
     place in the grid; suggested works below open the same way.
     The share link itself is the work's standalone
     works/<slug>.html page. Normal browsing and the old
     #work-<slug> links are untouched. */
  var WORK_STR = {
    ar:{kicker:"الأعمال", all:"كل الأعمال", suggested:"أعمال مقترحة"},
    en:{kicker:"Works", all:"All Works", suggested:"Suggested Works"}
  };
  var workView = document.getElementById("workView");
  var workViewSlot = document.getElementById("workViewSlot");
  var suggestedGrid = document.getElementById("suggestedGrid");
  var openWork = null; /* {slug, work, track, home} */
  function pauseAllAudio(){
    document.querySelectorAll(".audio-track audio").forEach(function(a){ a.pause(); });
  }
  function restoreOpenWork(){
    if (!openWork) return;
    var work = openWork.work;
    work.classList.remove("single-track");
    work.querySelectorAll(".audio-track").forEach(function(t){
      t.classList.remove("is-hidden");
    });
    if (openWork.track){
      var head = work.querySelector("h3");
      var key = head && head.getAttribute("data-i18n");
      if (key) head.innerHTML = (lang === "en" ? EN : AR)[key];
    }
    if (openWork.home && openWork.home.parentNode)
      openWork.home.parentNode.insertBefore(work, openWork.home);
    if (openWork.home && openWork.home.parentNode)
      openWork.home.parentNode.removeChild(openWork.home);
    openWork = null;
  }
  function closeWorkView(){
    if (!openWork && workView.hidden) return;
    pauseAllAudio();
    restoreOpenWork();
    workView.hidden = true;
    document.body.classList.remove("work-open");
    applyMeta(META[lang].title, META[lang].desc);
  }
  function refreshWorkViewTexts(){
    document.getElementById("workViewKicker").textContent = WORK_STR[lang].kicker;
    document.getElementById("allWorksBtn").textContent = WORK_STR[lang].all;
    document.getElementById("suggestedTitle").textContent = WORK_STR[lang].suggested;
    if (openWork && openWork.track){
      var head = openWork.work.querySelector("h3");
      if (head) head.textContent = openWork.track.getAttribute(
        lang === "en" ? "data-title-en" : "data-title-ar");
    }
  }
  function suggestItem(slug, title, type, cover, coverAlt){
    var a = document.createElement("a");
    a.className = "suggest-card";
    a.href = "#/works/" + slug;
    var coverBox = document.createElement("div");
    coverBox.className = "suggest-cover" + (cover ? "" : " suggest-cover--audio");
    var img = document.createElement("img");
    img.src = cover || "assets/logo-two-tone.png";
    img.alt = cover ? (coverAlt || "") : "";
    if (!cover) img.setAttribute("aria-hidden", "true");
    img.loading = "lazy";
    img.decoding = "async";
    coverBox.appendChild(img);
    a.appendChild(coverBox);
    var body = document.createElement("div");
    body.className = "suggest-body";
    var h = document.createElement("h4");
    h.textContent = title;
    body.appendChild(h);
    if (type){
      var t = document.createElement("p");
      t.className = "suggest-type";
      t.textContent = type;
      body.appendChild(t);
    }
    a.appendChild(body);
    return a;
  }
  function workTypeText(work){
    var types = [];
    work.querySelectorAll(".work-type").forEach(function(b){
      types.push(b.textContent.trim());
    });
    return types.join(lang === "en" ? ", " : "، ");
  }
  function buildSuggested(){
    suggestedGrid.innerHTML = "";
    if (!openWork) return;
    var items = [];
    if (openWork.track){
      /* The other versions of the theme, then the next work */
      openWork.work.querySelectorAll(".audio-track[data-slug]").forEach(function(t){
        if (t !== openWork.track) items.push({track:t, work:openWork.work});
      });
      var idx = workCards.indexOf(openWork.work);
      if (idx > -1 && workCards.length > 1)
        items.push({work:workCards[(idx + 1) % workCards.length]});
    } else {
      var at = workCards.indexOf(openWork.work);
      for (var k = 1; k <= 3 && k < workCards.length; k++)
        items.push({work:workCards[(at + k) % workCards.length]});
    }
    items.forEach(function(item){
      if (item.track){
        suggestedGrid.appendChild(suggestItem(
          item.track.getAttribute("data-slug"),
          item.track.getAttribute(lang === "en" ? "data-title-en" : "data-title-ar"),
          workTypeText(item.work), null, ""));
      } else {
        var head = item.work.querySelector("h3");
        var coverImg = item.work.querySelector(".video-facade img");
        suggestedGrid.appendChild(suggestItem(
          workSlug(item.work),
          head ? head.textContent.trim() : "",
          workTypeText(item.work),
          item.work.getAttribute("data-cover"),
          coverImg ? coverImg.getAttribute("alt") : ""));
      }
    });
  }
  function openWorkView(slug){
    var track = document.querySelector(
      '.audio-track[data-slug="' + slug + '"]');
    var work = track ? track.closest(".work-feature")
                     : document.getElementById("work-" + slug);
    if (!work) return false;
    if (openWork && openWork.slug === slug){
      refreshWorkViewTexts();
      buildSuggested();
      applyWorkMeta(work, slug, track);
      return true;
    }
    closeReader(true);
    pauseAllAudio();
    restoreOpenWork();
    var home = document.createComment("work-home");
    work.parentNode.insertBefore(home, work);
    /* The opened work's own cover, original file, loads now */
    var coverImg = work.querySelector(".video-facade img");
    if (coverImg){ coverImg.loading = "eager"; coverImg.fetchPriority = "high"; }
    work.classList.add("in"); /* reveal animation must not hide it */
    workViewSlot.appendChild(work);
    if (track){
      work.classList.add("single-track");
      work.querySelectorAll(".audio-track").forEach(function(t){
        t.classList.toggle("is-hidden", t !== track);
      });
    }
    openWork = {slug:slug, work:work, track:track, home:home};
    workView.hidden = false;
    document.body.classList.add("work-open");
    refreshWorkViewTexts();
    buildSuggested();
    applyWorkMeta(work, slug, track);
    window.scrollTo(0, 0);
    return true;
  }
  document.getElementById("allWorksBtn").addEventListener("click", function(){
    location.hash = "#works";
  });

  var deepLinkTimer = null;
  function glowDeepLinked(target){
    document.querySelectorAll(".deep-linked").forEach(function(n){
      n.classList.remove("deep-linked");
    });
    target.classList.add("in"); /* reveal animation must not hide it */
    target.classList.add("deep-linked");
    clearTimeout(deepLinkTimer);
    deepLinkTimer = setTimeout(function(){
      target.classList.remove("deep-linked");
    }, 3200);
  }
  /* Static bars inside work cards */
  document.querySelectorAll("[data-bars]").forEach(function(box){
    for(var j=0;j<26;j++){
      var b=document.createElement("i");
      b.style.height=(18+Math.abs(Math.sin(j*0.8))*78)+"%";
      box.appendChild(b);
    }
  });

  /* Featured works: swap each facade for its embedded player, in place */
  document.querySelectorAll(".video-facade").forEach(function(facade){
    facade.addEventListener("click", function(){
      document.querySelectorAll(".audio-track audio").forEach(function(a){ a.pause(); });
      var frame = document.createElement("iframe");
      frame.className = "video-frame";
      var facebookVideo = facade.getAttribute("data-facebook-video");
      /* Facebook's player starts from its own play button, with
         sound; its autoplay option would start the work muted */
      frame.src = facebookVideo
        ? "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(facebookVideo) + "&show_text=false"
        : "https://www.youtube-nocookie.com/embed/" + facade.getAttribute("data-video") + "?autoplay=1&rel=0";
      frame.title = facade.getAttribute(lang === "en" ? "data-title-en" : "data-title-ar");
      frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox");
      frame.setAttribute("allow", facebookVideo
        ? "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        : "accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen");
      frame.setAttribute("allowfullscreen", "");
      frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      facade.parentNode.replaceChild(frame, facade);
      frame.focus();
    });
  });

  /* ---------- Audio work: one track at a time ----------
     Play/pause, seek bar and time for each version of the theme;
     starting one pauses the others */
  var AUDIO_STR = {
    ar:{play:"تشغيل ", pause:"إيقاف "},
    en:{play:"Play ", pause:"Pause "}
  };
  var audioTracks = document.querySelectorAll(".audio-track");
  function fmtTime(sec){
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  function refreshAudioLabels(){
    if (!audioTracks) return;
    audioTracks.forEach(function(track){
      var audio = track.querySelector("audio");
      var title = track.getAttribute(lang === "en" ? "data-title-en" : "data-title-ar");
      track.querySelector(".audio-play").setAttribute("aria-label",
        (audio && !audio.paused ? AUDIO_STR[lang].pause : AUDIO_STR[lang].play) + title);
    });
  }
  var lastRequestedTrack = null;
  audioTracks.forEach(function(track){
    var audio = track.querySelector("audio");
    var btn = track.querySelector(".audio-play");
    var seek = track.querySelector(".audio-seek");
    var time = track.querySelector(".audio-time");
    var scrubbing = false;
    var fallbackTotal = (time.textContent.split("/")[1] || "").trim();
    var fileSrc = audio.getAttribute("src") || "";
    var blobDone = false, blobLoading = false, stallTimer = null;
    /* Single-file export inlines each MP3 as a data URI typed
       application/octet-stream, which browsers refuse to play.
       On first use, decode it into an audio/mpeg Blob URL instead.
       Until then, do not preload the multi-megabyte data URI. */
    var embedded = /^data:/i.test(audio.getAttribute("src") || "");
    if (embedded) audio.preload = "none";
    function ensurePlayable(){
      if (!embedded) return;
      embedded = false;
      var src = audio.getAttribute("src") || "";
      var comma = src.indexOf(",");
      if (comma < 0) return;
      var payload = src.slice(comma + 1);
      try {
        var binary = atob(payload);
        var bytes = new Uint8Array(binary.length);
        for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        audio.src = URL.createObjectURL(new Blob([bytes], {type: "audio/mpeg"}));
      } catch (e) {
        audio.src = "data:audio/mpeg;base64," + payload;
      }
      audio.preload = "auto";
      audio.load();
    }
    /* Some previews serve the MP3 with a type Safari refuses, or
       without the range responses it needs, so the track stalls at
       0:00 even though the file itself is fine. If direct playback
       errors or makes no progress, fetch the same file and play it
       from an audio/mpeg Blob URL instead. Nothing is downloaded
       before the visitor presses play (preload stays "none"). */
    function fetchBlob(){
      if (blobDone || blobLoading || !fileSrc || /^data:/i.test(fileSrc)) return;
      blobLoading = true;
      fetch(fileSrc).then(function(r){
        if (!r.ok) throw new Error("audio fetch " + r.status);
        return r.blob();
      }).then(function(b){
        blobLoading = false; blobDone = true;
        var url = URL.createObjectURL(new Blob([b], {type: "audio/mpeg"}));
        if (audio.currentTime >= 0.25 && audio.readyState >= 3){
          URL.revokeObjectURL(url); return; /* direct playback already works */
        }
        var wantPlay = lastRequestedTrack === track;
        var t = audio.currentTime || 0;
        audio.src = url;
        audio.preload = "auto";
        if (t > 0) audio.addEventListener("loadedmetadata", function restore(){
          audio.removeEventListener("loadedmetadata", restore);
          try { audio.currentTime = t; } catch (e) {}
        });
        if (wantPlay){
          var p = audio.play();
          if (p && p.catch) p.catch(function(){});
        }
      }).catch(function(){ blobLoading = false; });
    }
    function paint(){
      var dur = isFinite(audio.duration) ? audio.duration : 0;
      var shown = scrubbing && dur ? (seek.value / 1000) * dur : audio.currentTime;
      var pct = dur ? (shown / dur) * 100 : 0;
      if (!scrubbing) seek.value = dur ? Math.round((audio.currentTime / dur) * 1000) : 0;
      seek.style.setProperty("--p", pct + "%");
      time.textContent = fmtTime(shown) + " / " + (dur ? fmtTime(dur) : fallbackTotal);
    }
    btn.addEventListener("click", function(){
      if (audio.paused){
        ensurePlayable();
        lastRequestedTrack = track;
        audioTracks.forEach(function(other){
          var a = other.querySelector("audio");
          if (a !== audio) a.pause();
        });
        var attempt = audio.play();
        if (attempt && attempt.catch) attempt.catch(function(){
          if (lastRequestedTrack === track) fetchBlob();
        });
        clearTimeout(stallTimer);
        stallTimer = setTimeout(function(){
          if (lastRequestedTrack === track && !audio.paused &&
              audio.currentTime < 0.25 && audio.readyState < 3) fetchBlob();
        }, 1600);
      } else {
        if (lastRequestedTrack === track) lastRequestedTrack = null;
        audio.pause();
      }
    });
    audio.addEventListener("error", function(){
      if (lastRequestedTrack === track) fetchBlob();
    }, true);
    audio.addEventListener("play", function(){
      track.classList.add("playing"); refreshAudioLabels();
    });
    audio.addEventListener("pause", function(){
      track.classList.remove("playing"); refreshAudioLabels();
    });
    audio.addEventListener("ended", function(){
      track.classList.remove("playing");
      audio.currentTime = 0; paint(); refreshAudioLabels();
    });
    audio.addEventListener("loadedmetadata", paint);
    audio.addEventListener("durationchange", paint);
    audio.addEventListener("timeupdate", paint);
    seek.addEventListener("pointerdown", function(){ scrubbing = true; });
    seek.addEventListener("input", function(){ scrubbing = true; paint(); });
    seek.addEventListener("change", function(){
      var ratio = seek.value / 1000;
      ensurePlayable();
      if (isFinite(audio.duration) && audio.duration) {
        audio.currentTime = ratio * audio.duration;
      } else {
        fetchBlob();
        audio.addEventListener("loadedmetadata", function applySeek(){
          audio.removeEventListener("loadedmetadata", applySeek);
          if (isFinite(audio.duration) && audio.duration)
            audio.currentTime = ratio * audio.duration;
          paint();
        });
      }
      scrubbing = false; paint();
    });
    seek.addEventListener("pointerup", function(){ scrubbing = false; });
  });
  refreshAudioLabels();

  core.registerModule("works", {
    onLang: function(next){
      lang = next;
      refreshAudioLabels();
      if (openWork){
        refreshWorkViewTexts();
        buildSuggested();
        applyWorkMeta(openWork.work, openWork.slug, openWork.track);
      } else if (location.hash.indexOf("#work-") === 0){
        var work = document.getElementById(location.hash.slice(1));
        if (work) applyWorkMeta(work);
      }
    },
    closeWorkView: closeWorkView,
    openWorkView: openWorkView,
    glowWork: function(target){
      glowDeepLinked(target);
      applyWorkMeta(target);
    }
  });
})(window.SamerSiteCore);

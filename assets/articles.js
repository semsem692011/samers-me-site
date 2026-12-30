/* Articles chunk: data, cards and reader.
   Loaded by the core script when the articles section approaches
   or a shared article link opens. Classic script, no modules. */
(function(core){
  "use strict";
  if (!core) return;
  var SITE_URL = core.SITE_URL, SHARE_STR = core.SHARE_STR, META = core.META;
  var makeShareBtn = core.makeShareBtn, applyMeta = core.applyMeta;
  var setHash = core.setHash;
  var lang = core.getLang();

  /* ---------- Articles ----------
     To publish an article, add one object to ARTICLES:
     {
       id: "unique-slug",
       category: "music" | "sound" | "reflections",
       date: "2026-12-29",                       // ISO date, newest shows first
       image: "assets/samer-suit.jpg",
       imageAlt: { ar: "…", en: "…" },
       imagePosition: "center 8%",               // optional crop focus
       imageAfter: 6,                            // optional: small photo inside
                                                 // the text, after this paragraph
       title:    { ar: "…", en: "…" },
       excerpt:  { ar: "…", en: "…" },
       body:     { ar: ["paragraph", "…"], en: ["paragraph", "…"] }
     }
     The newest article becomes the featured one automatically;
     clicking any article opens its full text in the reading view.
     Each article also needs its static share page at
     articles/<id>.html carrying its own title, description and
     photo, forwarding to #article-<id>. The newest article is
     also mirrored as a static card inside #articlesBody in
     index.html, so the section holds its height and content
     before this chunk loads; keep that copy in step. */
  var ARTICLES = [
    {
      id: "when-melody-becomes-a-homeland",
      category: "music",
      date: "2026-12-29",
      image: "assets/samer-suit.jpg",
      imagePosition: "center 8%",
      imageAfter: 6,
      imageAlt: {
        ar: "الموسيقار د. سامر عبدالشافي ببدلة أنيقة ودبوس علم مصر على صدره",
        en: "Musician Dr. Samer Abdelshafy in an elegant suit with an Egyptian flag pin on his chest"
      },
      imageCaption: {
        ar: "الموسيقار\u00A0د.\u00A0سامر\u00A0عبدالشافي",
        en: "Musician\u00A0Dr.\u00A0Samer\u00A0Abdelshafy"
      },
      title: {
        ar: "حين يصبح <span class='orange'>اللحن</span> وطنًا",
        en: "When the <span class='orange'>Melody</span> Becomes a Homeland"
      },
      subtitle: {
        ar: "الموسيقى كحائط صدّ فكري",
        en: "Music as an Intellectual Shield"
      },
      excerpt: {
        ar: "الموسيقى ليست ترفًا يُسمع في أوقات الفراغ، ولا مجرد خلفية صوتية لملء الصمت، بل هي <strong class='orange'>أسرع طريق مباشر إلى وجدان الإنسان وعقله معًا</strong>.",
        en: "Music is not a luxury to be heard in idle moments, nor merely a sonic backdrop to fill the silence; it is <strong class='orange'>the fastest direct path to the human heart and mind together</strong>."
      },
      body: {
        ar: [
          "الموسيقى ليست ترفًا يُسمع في أوقات الفراغ، ولا مجرد خلفية صوتية لملء الصمت، بل هي <strong class='orange'>أسرع طريق مباشر إلى وجدان الإنسان وعقله معًا</strong>. الكلمات قد تصطدم بحواجز المنطق أو الشك، أما <strong class='orange'>اللحن الصادق</strong> فيتسلل إلى الروح بلا استئذان، يعيد ترتيب المشاعر، ويصوغ الذائقة، ويترك أثره العميق في طريقة تفكير البشر ونظرتهم للحياة.",
          {quote: "عندما <span class='orange'>ترتقي الموسيقى</span>، <span class='orange'>يرتقي معها الإنسان</span>."},
          "الجيل الذي تتربى أذنه على <strong class='orange'>الجمال والاتزان والتناغم</strong> يصبح أكثر حساسية تجاه القبح في الفكر والسلوك. <strong class='orange'>الموسيقى الواعية</strong> تهذّب انفعالات الشباب، وتوسّع خيالهم، وتزرع فيهم الإحساس بالانتماء والقدرة على التمييز بين <strong class='orange'>الفن الأصيل</strong> والضجيج العابر.",
          "إنها تصنع <strong class='orange'>وعيًا صامتًا</strong>، لكنه أشد رسوخًا من مئات المحاضرات، لأنها تخاطب الفطرة وتبني الذوق العام من الداخل.",
          "وهنا تظهر القيمة الحقيقية للموسيقى كـ<strong class='orange'>حائط صدّ فكري</strong>. الأفكار الهدامة لا تتسلل إلى المجتمعات عبر الكتب والخطابات فقط، بل تدخل غالبًا من بوابة الثقافة السطحية والفن المبتذل الذي يفرّغ العقول ويفكك الهوية. وحين يغيب الفن الراقي، ينشأ فراغ ثقافي يسهل اختراقه وزرع أفكار غريبة ومشوهة فيه.",
          "<strong class='orange'>الموسيقى الأصيلة</strong> هنا تعمل كـ<strong class='orange'>جهاز مناعة روحي وفكري</strong>، تحمي الوجدان الجمعي، وتحصّن الشباب ضد التطرف والانسياق، وتجعلهم أكثر قدرة على التمسك بجذورهم وقيمهم دون انغلاق على العالم.",
          "وبالنسبة لنا كمصريين، هذه حقيقة وتاريخ نعيشه ونفتخر به. وكما تحمي مصر حدودها وسيادتها بالسلاح والسياسة، يقع على عاتقنا نحن أيضًا كفنانين ومبدعين واجب حمايتها <strong class='orange'>بالفكر والثقافة والفنون</strong>، وفي مقدمتها الموسيقى.",
          "منذ أن عرفت معابدنا القديمة قدسية الموسيقى، وصولًا إلى ألحان <strong class='orange'>سيد درويش</strong> التي أيقظت همّة شعب كامل، وأصوات <strong class='orange'>أم كلثوم وعبد الوهاب وبليغ حمدي</strong> التي شكّلت وجدان أمة بأكملها، كان الفن المصري دائمًا <strong class='orange'>خط دفاع أصيلًا</strong> عن روح هذا البلد.",
          "في أشد لحظات الأزمات، كانت <strong class='orange'>أغنية واحدة صادقة</strong> قادرة على توحيد الصفوف، ورفع المعنويات، وتذكير الناس بقيمتهم وقدرتهم على النهوض من جديد.",
          {quote: "النهوض بأي أمة يبدأ من <span class='orange'>بناء إنسانها</span>، وبناء الإنسان لا يكتمل إلا <span class='orange'>بتهذيب وجدانه</span>."},
          {closing: "الموسيقى التي نحملها في آذاننا اليوم هي التي تشكّل ملامح وعينا غدًا، وحماية هذا الفن والارتقاء به ليست مسؤولية الفنانين وحدهم، بل هي حماية حقيقية لـ<strong class='orange'>روح الوطن ومستقبله</strong>."}
        ],
        en: [
          "Music is not a luxury to be heard in idle moments, nor merely a sonic backdrop to fill the silence; it is <strong class='orange'>the fastest direct path to the human heart and mind together</strong>. Words may collide with barriers of logic or doubt, but an <strong class='orange'>honest melody</strong> slips into the soul uninvited, rearranges our feelings, shapes our taste, and leaves its deep mark on how people think and how they see life.",
          {quote: "When <span class='orange'>music rises</span>, <span class='orange'>the human being rises with it</span>."},
          "A generation whose ear is raised on <strong class='orange'>beauty, balance and harmony</strong> becomes more sensitive to ugliness in thought and in conduct. <strong class='orange'>Conscious music</strong> refines the emotions of the young, widens their imagination, and plants in them a sense of belonging and the ability to tell <strong class='orange'>authentic art</strong> from passing noise.",
          "It creates a <strong class='orange'>silent awareness</strong>, yet one more firmly rooted than hundreds of lectures, because it speaks to human nature and builds public taste from within.",
          "And here the true value of music appears as an <strong class='orange'>intellectual shield</strong>. Destructive ideas do not infiltrate societies through books and speeches alone; they most often enter through the gate of superficial culture and vulgar art that empties minds and dismantles identity. And when refined art is absent, a cultural vacuum arises that is easy to penetrate and to plant strange, distorted ideas within.",
          "<strong class='orange'>Authentic music</strong> here acts as a <strong class='orange'>spiritual and intellectual immune system</strong>: it protects the collective conscience, fortifies the young against extremism and drifting along, and makes them more able to hold on to their roots and values without closing themselves off from the world.",
          "For us as Egyptians, this is a truth and a history we live and take pride in. And just as Egypt protects its borders and sovereignty with arms and politics, we too, as artists and creators, bear the duty of protecting it <strong class='orange'>through thought, culture and the arts</strong> — with music at their forefront.",
          "From the time our ancient temples knew the sanctity of music, to the melodies of <strong class='orange'>Sayed Darwish</strong> that awakened the resolve of an entire people, and the voices of <strong class='orange'>Umm Kulthum, Abdel Wahab and Baligh Hamdi</strong> that shaped the conscience of a whole nation, Egyptian art has always been an <strong class='orange'>authentic line of defense</strong> for the soul of this country.",
          "In the hardest moments of crisis, a <strong class='orange'>single honest song</strong> could unite the ranks, lift morale, and remind people of their worth and their ability to rise again.",
          {quote: "The rise of any nation begins with <span class='orange'>building its human being</span>, and building the human being is never complete without <span class='orange'>refining the conscience</span>."},
          {closing: "The music we carry in our ears today is what shapes the features of our awareness tomorrow, and protecting this art and elevating it is not the responsibility of artists alone — it is a true protection of <strong class='orange'>the homeland's soul and its future</strong>."}
        ]
      }
    }
  ];

  var ART_STR = {
    ar:{
      cats:{music:"موسيقى", sound:"هندسة صوت", reflections:"خواطر"},
      latest:"أحدث مقالة", read:"اقرأ المقالة", back:"رجوع إلى المقالات",
      byline:"الموسيقار\u00A0د.\u00A0سامر\u00A0عبدالشافي",
      bylineAlt:"الموسيقار د. سامر عبدالشافي",
      emptyLead:"تُنشر هنا مقالات <span>الموسيقار\u00A0د.\u00A0سامر\u00A0عبدالشافي</span> في الموسيقى وهندسة الصوت والخواطر."
    },
    en:{
      cats:{music:"Music", sound:"Sound Engineering", reflections:"Reflections"},
      latest:"Latest Article", read:"Read the Article", back:"Back to Articles",
      byline:"Musician\u00A0Dr.\u00A0Samer\u00A0Abdelshafy",
      bylineAlt:"Musician Dr. Samer Abdelshafy",
      emptyLead:"Articles by <span>Musician\u00A0Dr.\u00A0Samer\u00A0Abdelshafy</span> on music, sound engineering and reflections are published here."
    }
  };
  var artFilter = "all";
  var openArticle = null;
  var readerOpener = null;
  var articlesBody = document.getElementById("articlesBody");
  var reader = document.getElementById("articleReader");
  var readerArticle = document.getElementById("readerArticle");
  var readerBack = document.getElementById("readerBack");

  function el(tag, cls, text){
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }
  function artText(field){
    if (!field) return "";
    return field[lang] || field.ar || field.en || "";
  }
  function artPlain(html){
    var tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return tmp.textContent;
  }
  function artRich(tag, cls, html){
    var node = el(tag, cls);
    node.innerHTML = html || "";
    return node;
  }
  function artDate(iso){
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return iso;
    try {
      return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "ar-EG-u-nu-latn",
        {day:"numeric", month:"long", year:"numeric"}).format(d);
    } catch (e) { return iso; }
  }
  function artMeta(article){
    var meta = el("div", "art-meta");
    meta.appendChild(el("span", "art-cat", ART_STR[lang].cats[article.category] || ""));
    var date = el("time", "art-date", artDate(article.date));
    date.setAttribute("datetime", article.date);
    meta.appendChild(date);
    return meta;
  }
  function artReadBtn(article){
    var btn = el("button", "art-read");
    btn.type = "button";
    btn.appendChild(el("span", null, ART_STR[lang].read));
    btn.insertAdjacentHTML("beforeend",
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M5 12h14M13 6l6 6-6 6"/></svg>');
    btn.setAttribute("aria-label", ART_STR[lang].read + ": " + artPlain(artText(article.title)));
    btn.addEventListener("click", function(){ openReader(article, btn); });
    return btn;
  }
  function artShareBtn(article, overPhoto){
    return makeShareBtn(function(){
      return {
        title: artPlain(artText(article.title)) + " — " + SHARE_STR[lang].site,
        text: artPlain(artText(article.excerpt)),
        url: SITE_URL + "articles/" + article.id + ".html"
      };
    }, overPhoto);
  }
  function artImage(article, eager){
    var img = document.createElement("img");
    /* The original photo itself, at its full quality; cards load
       it lazily, the reader copy eagerly from the same file. */
    img.src = article.image;
    img.decoding = "async";
    img.alt = artText(article.imageAlt);
    if (article.imagePosition) img.style.objectPosition = article.imagePosition;
    img.loading = eager ? "eager" : "lazy";
    if (eager) img.fetchPriority = "high";
    return img;
  }
  function artInlineFigure(article){
    var fig = el("figure", "reader-inline");
    fig.appendChild(artImage(article, true));
    if (article.imageCaption)
      fig.appendChild(artRich("figcaption", null, artText(article.imageCaption)));
    return fig;
  }
  function artFeatured(article){
    var card = el("article", "art-featured art-anim");
    var imgBox = el("div", "art-featured-img");
    imgBox.appendChild(artImage(article));
    imgBox.appendChild(el("span", "art-latest", ART_STR[lang].latest));
    imgBox.appendChild(artShareBtn(article, true));
    card.appendChild(imgBox);
    var body = el("div", "art-featured-body");
    body.appendChild(artMeta(article));
    body.appendChild(artRich("h3", null, artText(article.title)));
    if (article.subtitle) body.appendChild(artRich("p", "art-subtitle", artText(article.subtitle)));
    body.appendChild(artRich("p", null, artText(article.excerpt)));
    var byline = el("div", "art-byline");
    var face = document.createElement("img");
    face.src = "assets/samer-orange.jpg";
    face.alt = ART_STR[lang].bylineAlt;
    face.loading = "lazy";
    face.decoding = "async";
    byline.appendChild(face);
    byline.appendChild(el("span", null, ART_STR[lang].byline));
    body.appendChild(byline);
    body.appendChild(artReadBtn(article));
    card.appendChild(body);
    return card;
  }
  function artCard(article, index){
    var card = el("article", "art-card art-anim");
    card.style.animationDelay = Math.min(index, 8) * 0.08 + "s";
    var imgBox = el("div", "art-card-img");
    imgBox.appendChild(artImage(article));
    imgBox.appendChild(artShareBtn(article, true));
    card.appendChild(imgBox);
    var body = el("div", "art-card-body");
    body.appendChild(artMeta(article));
    body.appendChild(artRich("h3", null, artText(article.title)));
    if (article.subtitle) body.appendChild(artRich("p", "art-subtitle", artText(article.subtitle)));
    body.appendChild(artRich("p", null, artText(article.excerpt)));
    body.appendChild(artReadBtn(article));
    card.appendChild(body);
    return card;
  }
  function artEmpty(){
    var box = el("div", "art-empty art-anim");
    var mark = document.createElement("img");
    mark.className = "art-empty-mark";
    mark.src = "assets/logo-two-tone.png";
    mark.alt = "";
    mark.setAttribute("aria-hidden", "true");
    mark.loading = "lazy";
    mark.decoding = "async";
    box.appendChild(mark);
    var inner = el("div", "art-empty-in");
    var ornament = el("div", "art-ornament");
    ornament.setAttribute("aria-hidden", "true");
    ornament.appendChild(el("i"));
    inner.appendChild(ornament);
    var lead = el("p", "art-empty-lead");
    lead.innerHTML = ART_STR[lang].emptyLead;
    inner.appendChild(lead);
    var cats = el("div", "art-empty-cats");
    ["music", "sound", "reflections"].forEach(function(key){
      cats.appendChild(el("span", null, ART_STR[lang].cats[key]));
    });
    inner.appendChild(cats);
    box.appendChild(inner);
    return box;
  }
  function renderArticles(){
    var list = ARTICLES.slice().sort(function(a, b){
      return a.date < b.date ? 1 : (a.date > b.date ? -1 : 0);
    }).filter(function(a){ return artFilter === "all" || a.category === artFilter; });
    articlesBody.innerHTML = "";
    if (!list.length){ articlesBody.appendChild(artEmpty()); return; }
    articlesBody.appendChild(artFeatured(list[0]));
    if (list.length > 1){
      var grid = el("div", "art-grid");
      list.slice(1).forEach(function(article, i){ grid.appendChild(artCard(article, i)); });
      articlesBody.appendChild(grid);
    }
  }
  document.querySelectorAll(".art-filter").forEach(function(btn){
    btn.addEventListener("click", function(){
      artFilter = btn.getAttribute("data-filter");
      document.querySelectorAll(".art-filter").forEach(function(b){
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      renderArticles();
    });
  });

  function fillReader(article){
    document.getElementById("readerBackText").textContent = ART_STR[lang].back;
    readerArticle.innerHTML = "";
    var meta = artMeta(article);
    meta.appendChild(artShareBtn(article, false));
    readerArticle.appendChild(meta);
    var title = artRich("h2", null, artText(article.title));
    title.id = "readerTitle";
    readerArticle.appendChild(title);
    if (article.subtitle)
      readerArticle.appendChild(artRich("p", "reader-subtitle", artText(article.subtitle)));
    var byline = el("div", "art-byline");
    byline.style.marginTop = "22px";
    var face = document.createElement("img");
    face.src = "assets/samer-orange.jpg";
    face.alt = ART_STR[lang].bylineAlt;
    byline.appendChild(face);
    byline.appendChild(el("span", null, ART_STR[lang].byline));
    readerArticle.appendChild(byline);
    readerArticle.appendChild(el("div", "reader-rule"));
    /* With imageAfter set, the photo sits small inside the text instead
       of as a wide hero above it */
    var inlineAfter = (article.image && typeof article.imageAfter === "number")
      ? article.imageAfter : null;
    if (article.image && inlineAfter === null){
      var hero = el("figure", "reader-hero");
      hero.appendChild(artImage(article, true));
      if (article.imageCaption)
        hero.appendChild(artRich("figcaption", null, artText(article.imageCaption)));
      readerArticle.appendChild(hero);
    }
    var body = el("div", "reader-body");
    var paragraphs = (article.body && (article.body[lang] || article.body.ar)) || [];
    var inlinePlaced = false;
    paragraphs.forEach(function(p, i){
      if (typeof p === "string"){ body.appendChild(artRich("p", null, p)); }
      else if (p && p.quote){ body.appendChild(artRich("blockquote", "reader-quote", p.quote)); }
      else if (p && p.closing){ body.appendChild(artRich("p", "reader-closing", p.closing)); }
      if (inlineAfter !== null && i === inlineAfter){
        body.appendChild(artInlineFigure(article));
        inlinePlaced = true;
      }
    });
    if (inlineAfter !== null && !inlinePlaced)
      body.appendChild(artInlineFigure(article));
    readerArticle.appendChild(body);
    var end = el("div", "reader-end");
    end.setAttribute("aria-hidden", "true");
    end.appendChild(el("i"));
    readerArticle.appendChild(end);
    /* This article's own title and description while it is open;
       its static share page carries the same meta for crawlers */
    applyMeta(artPlain(artText(article.title)) + " — " + SHARE_STR[lang].site,
              artPlain(artText(article.excerpt)),
              article.image ? SITE_URL + article.image : null,
              SITE_URL + "articles/" + article.id + ".html",
              artText(article.imageAlt));
  }
  function openReader(article, opener){
    openArticle = article;
    readerOpener = opener || null;
    fillReader(article);
    reader.hidden = false;
    document.body.classList.add("reader-open");
    reader.scrollTop = 0;
    /* The address bar carries this article's own link */
    if (location.hash !== "#article-" + article.id)
      setHash("#article-" + article.id);
    readerBack.focus();
  }
  function closeReader(fromRoute){
    var wasOpen = !reader.hidden;
    reader.hidden = true;
    document.body.classList.remove("reader-open");
    openArticle = null;
    if (wasOpen) applyMeta(META[lang].title, META[lang].desc);
    if (wasOpen && !fromRoute && location.hash.indexOf("#article-") === 0){
      setHash("#articles");
      if (!readerOpener){
        var sec = document.getElementById("articles");
        if (sec) sec.scrollIntoView();
      }
    }
    if (readerOpener) readerOpener.focus();
    readerOpener = null;
  }
  readerBack.addEventListener("click", function(){ closeReader(false); });
  document.addEventListener("keydown", function(ev){
    if (ev.key === "Escape" && !reader.hidden) closeReader();
  });
  document.getElementById("readerBackText").textContent = ART_STR[lang].back;
  renderArticles();

  core.registerModule("articles", {
    onLang: function(next){
      lang = next;
      document.getElementById("readerBackText").textContent = ART_STR[lang].back;
      renderArticles();
      if (openArticle) fillReader(openArticle);
    },
    closeReader: closeReader,
    openArticle: function(id){
      var article = null;
      ARTICLES.forEach(function(a){ if (a.id === id) article = a; });
      if (!article) return false;
      if (!openArticle || openArticle.id !== id) openReader(article, null);
      return true;
    }
  });

})(window.SamerSiteCore);

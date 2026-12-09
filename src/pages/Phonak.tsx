import React from 'react';
import { Helmet } from 'react-helmet-async';

/**
 * Phonak hearing aid range page.
 * Product content and visual styling are converted from the supplied HTML.
 * Image assets are served from public/phonak-assets/.
 */
const phonakStyles = String.raw`
:root{--red:#c94b43;--red-dark:#a83d37;--brown:#75665f;--ink:#302c29;--muted:#77716c;--line:#e9e3df;--soft:#faf7f5;--pale:#f4eeeb}
*{box-sizing:border-box}body{margin:0;background:#fff;color:var(--ink);font-family:Arial,Helvetica,sans-serif;line-height:1.5}
.topline{background:var(--red);color:#fff;text-align:center;padding:8px 16px;font-size:13px}
header{background:#fff;border-bottom:1px solid var(--line)}.nav{max-width:1200px;margin:auto;padding:15px 24px;display:flex;align-items:center;justify-content:space-between;gap:20px}
.logo{font-size:20px;line-height:1.1;color:var(--brown);font-weight:500}.logo strong{color:var(--red);font-weight:700}.logo small{display:block;font-size:10px;letter-spacing:1.5px;color:#8b817b;margin-top:6px}
.navlinks{display:flex;gap:25px}.navlinks a{text-decoration:none;color:#514943;font-size:14px}.phone{background:var(--red);color:#fff;text-decoration:none;padding:11px 16px;border-radius:3px;font-size:14px;font-weight:700;white-space:nowrap}
.hero{background:var(--soft);border-bottom:1px solid var(--line)}.hero-inner{max-width:1200px;margin:auto;padding:27px 24px;display:flex;justify-content:space-between;align-items:center;gap:24px}
.eyebrow{color:var(--red);font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1.5px}h1{font-size:30px;line-height:1.15;color:var(--brown);margin:6px 0 8px}.hero p{font-size:14px;color:#655d58;margin:0;max-width:760px}
.offer{background:var(--red);border:1px solid var(--red-dark);border-left:6px solid var(--red-dark);padding:18px 22px;min-width:250px;border-radius:4px;text-align:center;box-shadow:0 4px 14px rgba(90,35,30,.14)}.offer strong{display:block;color:#fff;font-size:34px;line-height:1.1;font-weight:900;letter-spacing:.3px}.offer span{display:block;font-size:16px;color:#fff;font-weight:900;letter-spacing:1px;margin-top:6px}.offer .offer-kicker{font-size:11px;color:#fff;font-weight:800;letter-spacing:1.5px;margin-bottom:7px}.offer a{display:inline-block;margin-top:13px;padding:9px 13px;background:#fff;color:var(--red-dark);font-size:13px;font-weight:800;text-decoration:none;border-radius:3px;line-height:1.25}.offer a:hover{background:#fff4f2;text-decoration:underline}
.layout{max-width:1200px;margin:26px auto 60px;padding:0 24px;display:grid;grid-template-columns:245px minmax(0,1fr);gap:22px;align-items:start}
.sidebar{border:1px solid var(--line);background:#faf8f7;border-radius:3px;overflow:hidden;position:sticky;top:15px}.side-title{background:var(--brown);color:#fff;font-size:17px;font-weight:700;padding:14px 17px}.side-sub{background:var(--red);color:#fff;padding:11px 17px;font-weight:700}
.side-list{padding:8px 0}.side-list a{display:block;padding:8px 16px;color:#635750;text-decoration:none;font-size:13px}.side-list a:hover{background:#f1e7e3;color:var(--red-dark)}
.side-contact{margin:12px;padding:13px;background:#f2eae6;border-radius:3px;color:#625750;font-size:13px;line-height:1.55}.side-contact strong{display:block;color:var(--brown);margin-bottom:4px}.side-contact a{color:var(--red-dark);font-weight:700}
.content-head{margin:0 0 20px}.content-head h2{font-size:24px;color:var(--brown);margin:0 0 4px}.content-head p{font-size:13px;color:var(--muted);margin:0}
.range{margin-bottom:34px;scroll-margin-top:15px}.range-heading{display:flex;justify-content:space-between;align-items:end;border-bottom:3px solid var(--red);padding-bottom:9px;margin-bottom:13px}.range-heading h2{font-size:21px;color:var(--brown);margin:0}.range-heading span{font-size:12px;color:var(--muted)}
.cards{display:flex;flex-direction:column;gap:13px}.product{display:grid;grid-template-columns:145px minmax(0,1fr) 175px;gap:17px;align-items:center;background:#f8f5f3;border:1px solid #eee6e2;border-left:4px solid var(--red);border-radius:3px;padding:14px}
.visual{height:132px;background:#fff;border:1px solid #e7dfda;display:flex;align-items:center;justify-content:center;overflow:hidden}.visual img{width:100%;height:100%;object-fit:contain}.visual.virto-i10-photo{background:#fff;padding:3px}.visual.virto-i10-photo img{display:block;width:100%;height:100%;object-fit:contain}.virto-i10-image{display:block;width:100%;height:100%;background:#fff center/contain no-repeat url("phonak-image-1.png")}.visual.virto-photo{background:#fff center/contain no-repeat url("phonak-image-2.jpg")}.ric-image{display:block;width:100%;height:100%;background:#fff center/contain no-repeat url("phonak-image-3.png")}.visual svg{width:105px;height:105px}
.info h3{font-size:17px;color:var(--brown);margin:0 0 6px}.specs{font-size:13px;color:#5c554f;line-height:1.65}.specs b{color:#403a35;margin-right:4px}phonak-assets
.rating{font-size:13px;font-weight:700;color:#554b45;margin-top:8px}.stars{color:var(--red);letter-spacing:2px;font-size:17px;margin-left:6px;white-space:nowrap}.empty{color:#d3cbc6}

.enquire{display:inline-block;background:var(--red);color:#fff;text-decoration:none;font-size:12px;font-weight:700;padding:9px 11px;border-radius:3px}.enquire:hover,.phone:hover{background:var(--red-dark)}
.note{font-size:12px;color:#77716c;line-height:1.5;margin:12px 0 0}.cta{margin-top:28px;background:var(--brown);color:#fff;padding:22px;border-radius:3px}.cta h2{font-size:20px;margin:0 0 5px}.cta p{font-size:13px;color:#f0e9e5;margin:0 0 12px}.cta a{background:var(--red);color:#fff;text-decoration:none;font-weight:700;font-size:13px;padding:10px 14px;border-radius:3px;display:inline-block}
footer{background:#f8f5f3;border-top:1px solid var(--line);padding:19px 24px;color:#716861;font-size:12px}.foot{max-width:1200px;margin:auto;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}.foot a{color:var(--red-dark)}
@media(max-width:900px){.layout{grid-template-columns:205px minmax(0,1fr)}.navlinks{display:none}.product{grid-template-columns:120px minmax(0,1fr)}.visual{height:120px}.product-price{grid-column:2;text-align:left}.enquire{margin-left:0}}
@media(max-width:650px){.nav{padding:13px 16px}.hero-inner{display:block;padding:21px 17px}h1{font-size:25px}.offer{margin-top:14px}.layout{display:block;padding:0 14px;margin-top:18px}.sidebar{position:static;margin-bottom:20px}.side-list{display:grid;grid-template-columns:1fr 1fr}.side-contact{display:none}.product{grid-template-columns:1fr;padding:13px;gap:10px}.visual{height:145px}.product-price{grid-column:1}.enquire{margin-left:0}.range-heading h2{font-size:19px}}
.visual.titanium-photo{background:#fff;padding:2px}.visual.titanium-photo span{display:block;width:100%;height:100%;background:#fff center/contain no-repeat url("phonak-image-4.jpg")}
.aftercare-band{background:#f7f3f0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.aftercare-inner{max-width:1200px;margin:auto;padding:28px 24px;display:grid;grid-template-columns:minmax(240px,.9fr) 1.4fr;gap:18px 34px;align-items:start}
.aftercare-copy h2{font-size:23px;line-height:1.2;color:var(--brown);margin:6px 0 8px}
.aftercare-copy p{font-size:14px;color:#655d58;margin:0;max-width:430px}
.aftercare-points{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 20px}
.aftercare-points div{border-left:3px solid var(--red);padding:2px 0 2px 12px}
.aftercare-points strong{display:block;color:var(--brown);font-size:14px;margin-bottom:3px}
.aftercare-points span{display:block;color:#655d58;font-size:13px}
.aftercare-link{grid-column:2;justify-self:start;color:var(--red-dark);font-size:13px;font-weight:700;text-decoration:none;border-bottom:1px solid currentColor;padding-bottom:2px}
@media(max-width:760px){.aftercare-inner{grid-template-columns:1fr;padding:22px 18px}.aftercare-points{grid-template-columns:1fr 1fr}.aftercare-link{grid-column:1}}
@media(max-width:460px){.aftercare-points{grid-template-columns:1fr}}
`;

const phonakMarkup = String.raw`<section class="hero"><div class="hero-inner"><div><div class="eyebrow">Phonak hearing instruments</div><h1>Explore the Phonak Hearing Aid Range</h1><p>Explore Phonak hearing aid models, fitting styles and technology ratings. Our team at Stourbridge Hearing Centre can help you find the right option for your hearing needs.</p></div><div class="offer"><div class="offer-kicker">LIMITED-TIME HEARING AID OFFER</div><strong>£200 OFF</strong><span>ALL PHONAK TECHNOLOGY LEVELS</span><a href="tel:01384476306">Call 01384 476 306 to ask about our offers</a></div></div></section>
<main class="layout" id="all-aids">
<aside class="sidebar"><div class="side-title">Hearing Aids</div><div class="side-sub">Phonak ranges</div><nav class="side-list"><a href="#range-1">Phonak Audéo E-Sphere</a><a href="#range-2">Phonak Audéo E-R</a><a href="#range-3">Phonak Audéo I-Sphere</a><a href="#range-4">Phonak Virto I-R</a><a href="#range-5">Phonak Virto I-10 NW O</a><a href="#range-6">Phonak Virto I-Titanium</a></nav><div class="side-contact"><strong>Stourbridge Hearing Centre</strong>59 High Street<br>Stourbridge, West Midlands<br>DY8 1DE<br><br><a href="tel:01384476306">01384 476 306</a></div></aside>
<section><div class="content-head"><h2>Find your Phonak hearing aid</h2><p>Explore the range and ask our team about the options that suit your hearing needs.</p></div>

    <section class="range" id="range-1">
      <div class="range-heading"><h2>Phonak Audéo E-Sphere</h2><span>3 models</span></div>
      <div class="cards">
    <article class="product" id="product-1">
      <div class="visual ric-photo"><span class="ric-image" role="img" aria-label="Phonak rechargeable RIC hearing aids and charging case"></span></div>
      <div class="info">
        <h3>Phonak Audéo E90-Sphere</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> RIC</div>
          <div><b>Charger:</b> Rechargeable hearing aids</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="5 out of 5 stars">★★★★★<span class="empty"></span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article>
    <article class="product" id="product-2">
      <div class="visual ric-photo"><span class="ric-image" role="img" aria-label="Phonak rechargeable RIC hearing aids and charging case"></span></div>
      <div class="info">
        <h3>Phonak Audéo E70-Sphere</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> RIC</div>
          <div><b>Charger:</b> Rechargeable hearing aids</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="4 out of 5 stars">★★★★<span class="empty">★</span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article>
    <article class="product" id="product-3">
      <div class="visual ric-photo"><span class="ric-image" role="img" aria-label="Phonak rechargeable RIC hearing aids and charging case"></span></div>
      <div class="info">
        <h3>Phonak Audéo E50-Sphere</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> RIC</div>
          <div><b>Charger:</b> Rechargeable hearing aids</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="3 out of 5 stars">★★★<span class="empty">★★</span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article></div>
    </section>
    <section class="range" id="range-2">
      <div class="range-heading"><h2>Phonak Audéo E-R</h2><span>4 models</span></div>
      <div class="cards">
    <article class="product" id="product-4">
      <div class="visual ric-photo"><span class="ric-image" role="img" aria-label="Phonak rechargeable RIC hearing aids and charging case"></span></div>
      <div class="info">
        <h3>Phonak Audéo E90-R</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> RIC</div>
          <div><b>Charger:</b> Rechargeable hearing aids</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="5 out of 5 stars">★★★★★<span class="empty"></span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article>
    <article class="product" id="product-5">
      <div class="visual ric-photo"><span class="ric-image" role="img" aria-label="Phonak rechargeable RIC hearing aids and charging case"></span></div>
      <div class="info">
        <h3>Phonak Audéo E70-R</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> RIC</div>
          <div><b>Charger:</b> Rechargeable hearing aids</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="4 out of 5 stars">★★★★<span class="empty">★</span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article>
    <article class="product" id="product-6">
      <div class="visual ric-photo"><span class="ric-image" role="img" aria-label="Phonak rechargeable RIC hearing aids and charging case"></span></div>
      <div class="info">
        <h3>Phonak Audéo E50-R</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> RIC</div>
          <div><b>Charger:</b> Rechargeable hearing aids</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="3 out of 5 stars">★★★<span class="empty">★★</span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article>
    <article class="product" id="product-7">
      <div class="visual ric-photo"><span class="ric-image" role="img" aria-label="Phonak rechargeable RIC hearing aids and charging case"></span></div>
      <div class="info">
        <h3>Phonak Audéo E30-R</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> RIC</div>
          <div><b>Charger:</b> Rechargeable hearing aids</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="2 out of 5 stars">★★<span class="empty">★★★</span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article></div>
    </section>
    <section class="range" id="range-3">
      <div class="range-heading"><h2>Phonak Audéo I-Sphere</h2><span>2 models</span></div>
      <div class="cards">
    <article class="product" id="product-8">
      <div class="visual ric-photo"><span class="ric-image" role="img" aria-label="Phonak rechargeable RIC hearing aids and charging case"></span></div>
      <div class="info">
        <h3>Phonak Audéo I90-Sphere (Ultra)</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> RIC</div>
          <div><b>Charger:</b> Rechargeable hearing aids</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="5 out of 5 stars">★★★★★<span class="empty"></span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article>
    <article class="product" id="product-9">
      <div class="visual ric-photo"><span class="ric-image" role="img" aria-label="Phonak rechargeable RIC hearing aids and charging case"></span></div>
      <div class="info">
        <h3>Phonak Audéo I70-Sphere (Ultra)</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> RIC</div>
          <div><b>Charger:</b> Rechargeable hearing aids</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="4 out of 5 stars">★★★★<span class="empty">★</span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article></div>
    </section>
    <section class="range" id="range-4">
      <div class="range-heading"><h2>Phonak Virto I-R</h2><span>4 models</span></div>
      <div class="cards">
    <article class="product" id="product-10">
      <div class="visual virto-photo" role="img" aria-label="Phonak Virto R Infinio custom in-ear rechargeable hearing aids and charging case"></div>
      <div class="info">
        <h3>Phonak Virto I90-R</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> In-the-canal</div>
          <div><b>Charger:</b> Rechargeable hearing aids</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="5 out of 5 stars">★★★★★<span class="empty"></span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article>
    <article class="product" id="product-11">
      <div class="visual virto-photo" role="img" aria-label="Phonak Virto R Infinio custom in-ear rechargeable hearing aids and charging case"></div>
      <div class="info">
        <h3>Phonak Virto I70-R</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> In-the-canal</div>
          <div><b>Charger:</b> Rechargeable hearing aids</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="4 out of 5 stars">★★★★<span class="empty">★</span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article>
    <article class="product" id="product-12">
      <div class="visual virto-photo" role="img" aria-label="Phonak Virto R Infinio custom in-ear rechargeable hearing aids and charging case"></div>
      <div class="info">
        <h3>Phonak Virto I50-R</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> In-the-canal</div>
          <div><b>Charger:</b> Rechargeable hearing aids</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="3 out of 5 stars">★★★<span class="empty">★★</span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article>
    <article class="product" id="product-13">
      <div class="visual virto-photo" role="img" aria-label="Phonak Virto R Infinio custom in-ear rechargeable hearing aids and charging case"></div>
      <div class="info">
        <h3>Phonak Virto I30-R</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> In-the-canal</div>
          <div><b>Charger:</b> Rechargeable hearing aids</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="2 out of 5 stars">★★<span class="empty">★★★</span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article></div>
    </section>
    <section class="range" id="range-5">
      <div class="range-heading"><h2>Phonak Virto I-10 NW O</h2><span>4 models</span></div>
      <div class="cards">
    <article class="product" id="product-14">
      <div class="visual virto-i10-photo"><span class="virto-i10-image" role="img" aria-label="Phonak Virto I-10 NW O custom in-the-ear hearing aids"></span></div>
      <div class="info">
        <h3>Phonak Virto I90-10 NW O</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> Completely-in-the-canal & in-the-ear</div>
          <div><b>Battery:</b> Size 10 disposable battery (not rechargeable)</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="5 out of 5 stars">★★★★★<span class="empty"></span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article>
    <article class="product" id="product-15">
      <div class="visual virto-i10-photo"><span class="virto-i10-image" role="img" aria-label="Phonak Virto I-10 NW O custom in-the-ear hearing aids"></span></div>
      <div class="info">
        <h3>Phonak Virto I70-10 NW O</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> Completely-in-the-canal & in-the-ear</div>
          <div><b>Battery:</b> Size 10 disposable battery (not rechargeable)</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="4 out of 5 stars">★★★★<span class="empty">★</span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article>
    <article class="product" id="product-16">
      <div class="visual virto-i10-photo"><span class="virto-i10-image" role="img" aria-label="Phonak Virto I-10 NW O custom in-the-ear hearing aids"></span></div>
      <div class="info">
        <h3>Phonak Virto I50-10 NW O</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> Completely-in-the-canal & in-the-ear</div>
          <div><b>Battery:</b> Size 10 disposable battery (not rechargeable)</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="3 out of 5 stars">★★★<span class="empty">★★</span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article>
    <article class="product" id="product-17">
      <div class="visual virto-i10-photo"><span class="virto-i10-image" role="img" aria-label="Phonak Virto I-10 NW O custom in-the-ear hearing aids"></span></div>
      <div class="info">
        <h3>Phonak Virto I30-10 NW O</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> Completely-in-the-canal & in-the-ear</div>
          <div><b>Battery:</b> Size 10 disposable battery (not rechargeable)</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="2 out of 5 stars">★★<span class="empty">★★★</span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article></div>
    </section>
    <section class="range" id="range-6">
      <div class="range-heading"><h2>Phonak Virto I-Titanium</h2><span>2 models</span></div>
      <div class="cards">
    <article class="product" id="product-18">
      <div class="visual titanium-photo"><span role="img" aria-label="Phonak Virto I-Titanium hearing aids and in-ear fit"></span></div>
      <div class="info">
        <h3>Phonak Virto I90-Titanium</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> In-the-canal</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="5 out of 5 stars">★★★★★<span class="empty"></span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article>
    <article class="product" id="product-19">
      <div class="visual titanium-photo"><span role="img" aria-label="Phonak Virto I-Titanium hearing aids and in-ear fit"></span></div>
      <div class="info">
        <h3>Phonak Virto I70-Titanium</h3>
        <div class="specs">
          <div><b>Warranty:</b> Up to 5 years</div>
          <div><b>Fitting style:</b> In-the-canal</div>
        </div>
        <div class="rating">Technology rating <span class="stars" aria-label="4 out of 5 stars">★★★★<span class="empty">★</span></span></div>
      </div>
      <div class="product-price"><a class="enquire" href="/contact">Enquire now</a></div>
    </article></div>
    </section>
<p class="note">Warranty is shown as up to 5 years, as supplied in your product information. Charger details are shown for the Phonak Virto I-R rechargeable models; other charger details remain as supplied. No offer has been added where your table did not specify one. Please confirm final model availability, exact warranty conditions, charger inclusion and current promotional terms with the clinic.</p>
<section class="cta" id="contact"><h2>Need help choosing the right hearing aids?</h2><p>Contact Stourbridge Hearing Centre for advice about the Phonak range or to arrange an appointment.</p><a href="tel:01384476306">Call 01384 476 306</a></section>
</section></main>
<footer><div class="foot"><div><strong>Stourbridge Hearing Centre</strong><br>59 High Street, Stourbridge, West Midlands DY8 1DE</div><div>01384 476 306<br><a href="https://www.stourbridgehearing.co.uk/">www.stourbridgehearing.co.uk</a></div></div></footer>
`;

const Phonak: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Phonak Hearing Aids | Stourbridge Hearing Centre</title>
        <meta
          name="description"
          content="Explore the Phonak hearing aid range at Stourbridge Hearing Centre. Compare models, fitting styles and technology ratings, and contact our team for advice."
        />
        <link rel="canonical" href="https://www.stourbridgehearing.co.uk/phonak" />
      </Helmet>

      <style>{phonakStyles}</style>
      <div
        className="phonak-page"
        dangerouslySetInnerHTML={{ __html: phonakMarkup }}
      />
    </>
  );
};

export default Phonak;

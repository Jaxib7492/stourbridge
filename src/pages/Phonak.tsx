import React from 'react';
import { Helmet } from 'react-helmet-async';

const styles = `
.phonak-page {
  --red:#851c1c;
  --red2:#a52b32;
  --gold:#c8a66a;
  --black:#101010;
  --panel:#1a1a1a;
  --muted:#bcb5b0;
  color:#fff;
  background:var(--black);
  font-family:Arial,Helvetica,sans-serif;
  line-height:1.7;
  overflow:hidden;
}
.phonak-page * {box-sizing:border-box}
.phonak-page a {transition:.25s ease}
.phonak-page .topline {
  background:var(--red);
  text-align:center;
  padding:9px 15px;
  font-size:11px;
  letter-spacing:1.5px;
  font-weight:bold;
}
.phonak-page .hero {
  background:
    radial-gradient(ellipse at 85% 40%,rgba(133,28,28,.35),transparent 45%),
    linear-gradient(120deg,#101010,#211515);
  border-bottom:1px solid #333;
}
.phonak-page .hero-inner {
  max-width:1250px;
  margin:auto;
  padding:85px 28px;
  display:grid;
  grid-template-columns:1fr 320px;
  gap:40px;
  align-items:center;
}
.phonak-page .eyebrow {
  color:var(--gold);
  font-size:11px;
  font-weight:bold;
  letter-spacing:3px;
  text-transform:uppercase;
}
.phonak-page h1 {
  font-size:clamp(35px,5vw,57px);
  line-height:1.15;
  letter-spacing:-1px;
  margin:16px 0;
}
.phonak-page h1 span {color:var(--gold)}
.phonak-page .hero p {
  color:#c8c0bb;
  max-width:750px;
  font-size:15px;
}
.phonak-page .actions {
  display:flex;
  flex-wrap:wrap;
  gap:12px;
  margin-top:25px;
}
.phonak-page .btn {
  display:inline-flex;
  justify-content:center;
  align-items:center;
  padding:13px 21px;
  border-radius:4px;
  text-decoration:none;
  font-size:12px;
  font-weight:bold;
}
.phonak-page .primary {
  background:var(--red);
  color:white;
  border:1px solid var(--red);
}
.phonak-page .primary:hover {
  background:var(--red2);
  transform:translateY(-3px);
}
.phonak-page .outline {
  color:var(--gold);
  border:1px solid var(--gold);
}
.phonak-page .outline:hover {
  background:var(--gold);
  color:#111;
}

/* RESTORED £200 PROMOTIONAL OFFER */
.phonak-page .offer {
  position:relative;
  overflow:hidden;
  background:
    radial-gradient(ellipse at 90% 5%,rgba(200,166,106,.17),transparent 50%),
    linear-gradient(145deg,#351616,#171313);
  border:1px solid rgba(200,166,106,.65);
  padding:30px 22px;
  text-align:center;
  border-radius:9px;
  box-shadow:0 15px 45px rgba(0,0,0,.35);
}
.phonak-page .offer:before {
  content:'';
  position:absolute;
  top:0;
  left:0;
  width:100%;
  height:3px;
  background:linear-gradient(90deg,#851c1c,#c8a66a,#851c1c);
}
.phonak-page .offer-badge {
  display:inline-block;
  color:#171313;
  background:var(--gold);
  padding:6px 13px;
  border-radius:3px;
  font-size:10px;
  font-weight:bold;
  letter-spacing:1.5px;
  text-transform:uppercase;
}
.phonak-page .offer-amount {
  display:block;
  color:var(--gold);
  font-size:65px;
  font-weight:900;
  letter-spacing:-3px;
  line-height:1.2;
  margin:17px 0 3px;
  text-shadow:0 4px 20px rgba(200,166,106,.15);
}
.phonak-page .offer-off {
  display:block;
  color:white;
  font-size:25px;
  font-weight:900;
  letter-spacing:4px;
  line-height:1.2;
  margin-bottom:16px;
}
.phonak-page .offer-divider {
  height:1px;
  background:rgba(200,166,106,.35);
  margin:17px 0;
}
.phonak-page .offer strong {
  display:block;
  font-size:18px;
  margin:12px 0;
}
.phonak-page .offer p {
  color:#c8c0bb;
  font-size:12px;
  margin-bottom:19px;
  line-height:1.8;
}
.phonak-page .offer .btn {
  width:100%;
}
.phonak-page .offer-small {
  display:block;
  color:#a99c91;
  font-size:10px;
  margin-top:13px;
  line-height:1.6;
}

.phonak-page .layout {
  max-width:1250px;
  margin:55px auto 70px;
  padding:0 28px;
  display:grid;
  grid-template-columns:245px minmax(0,1fr);
  gap:35px;
  align-items:start;
}
.phonak-page .sidebar {
  position:sticky;
  top:20px;
  background:var(--panel);
  border:1px solid #333;
  border-radius:7px;
  overflow:hidden;
}
.phonak-page .side-title {
  background:linear-gradient(120deg,#851c1c,#481414);
  padding:18px;
  font-size:19px;
  font-weight:bold;
}
.phonak-page .side-sub {
  color:var(--gold);
  padding:14px 17px;
  border-bottom:1px solid #333;
  font-size:11px;
  text-transform:uppercase;
  letter-spacing:1px;
}
.phonak-page .side-list a {
  display:block;
  padding:10px 16px;
  text-decoration:none;
  color:#c8c0bb;
  font-size:12px;
  border-left:3px solid transparent;
}
.phonak-page .side-list a:hover {
  color:white;
  background:#291818;
  border-color:var(--gold);
  padding-left:21px;
}
.phonak-page .side-contact {
  margin:13px;
  padding:14px;
  background:#241818;
  border:1px solid #49302a;
  border-radius:5px;
  font-size:12px;
  color:#ccc;
}
.phonak-page .side-contact strong {
  display:block;
  color:var(--gold);
  margin-bottom:7px;
}
.phonak-page .side-contact a {
  color:var(--gold);
  text-decoration:none;
  font-weight:bold;
}
.phonak-page .content-head {margin-bottom:35px}
.phonak-page .content-head h2 {
  font-size:30px;
  margin:8px 0;
}
.phonak-page .content-head p {
  color:var(--muted);
  font-size:14px;
}
.phonak-page .range {
  margin-bottom:45px;
  scroll-margin-top:25px;
}
.phonak-page .range-heading {
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
  border-bottom:1px solid rgba(200,166,106,.5);
  padding-bottom:12px;
  margin-bottom:18px;
}
.phonak-page .range-heading h2 {
  font-size:21px;
  margin:0;
}
.phonak-page .range-heading span {
  color:var(--gold);
  font-size:11px;
  text-transform:uppercase;
}
.phonak-page .cards {
  display:flex;
  flex-direction:column;
  gap:14px;
}
.phonak-page .product {
  display:grid;
  grid-template-columns:145px minmax(0,1fr) 115px;
  gap:18px;
  align-items:center;
  padding:16px;
  background:linear-gradient(110deg,#1d1d1d,#171414);
  border:1px solid #303030;
  border-left:3px solid var(--red);
  border-radius:7px;
  transition:.3s;
}
.phonak-page .product:hover {
  transform:translateY(-4px);
  border-color:rgba(200,166,106,.5);
  box-shadow:0 12px 30px #0007;
}
.phonak-page .visual {
  height:130px;
  background:white;
  border-radius:5px;
  background-position:center;
  background-size:contain;
  background-repeat:no-repeat;
}
.phonak-page .ric-photo {background-image:url('/phonak-image-3.png')}
.phonak-page .virto-photo {background-image:url('/phonak-image-2.jpg')}
.phonak-page .virto-i10-photo {background-image:url('/phonak-image-1.png')}
.phonak-page .titanium-photo {background-image:url('/phonak-image-4.jpg')}
.phonak-page .info h3 {
  font-size:16px;
  margin:0 0 8px;
}
.phonak-page .specs {
  color:#bcb5b0;
  font-size:12px;
  line-height:1.9;
}
.phonak-page .specs b {color:var(--gold)}
.phonak-page .enquire {
  display:inline-block;
  background:var(--red);
  color:white;
  text-decoration:none;
  font-size:11px;
  font-weight:bold;
  text-align:center;
  padding:11px 12px;
  border-radius:4px;
}
.phonak-page .enquire:hover {background:var(--red2)}
.phonak-page .section {
  max-width:1194px;
  margin:55px auto;
  padding:0 28px;
  scroll-margin-top:25px;
}
.phonak-page .section h2 {
  font-size:27px;
  margin:10px 0;
}
.phonak-page .section h3 {
  font-size:17px;
  color:var(--gold);
  margin:25px 0 7px;
}
.phonak-page .section p {
  color:var(--muted);
  font-size:14px;
  line-height:1.9;
}
.phonak-page .areas {
  background:linear-gradient(120deg,#211515,#141414);
  border-top:1px solid #49302a;
  border-bottom:1px solid #49302a;
  padding:55px 28px;
}
.phonak-page .areas-inner {
  max-width:1194px;
  margin:auto;
}
.phonak-page .areas-intro {
  max-width:850px;
  color:var(--muted);
  font-size:14px;
  margin-bottom:28px;
}
.phonak-page .area-grid {
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:15px;
}
.phonak-page .area-card {
  padding:20px;
  background:#1d1a1a;
  border:1px solid #3a3030;
  border-left:3px solid var(--red);
  border-radius:5px;
  transition:.25s;
}
.phonak-page .area-card:hover {
  border-color:var(--gold);
  transform:translateY(-3px);
}
.phonak-page .area-card h3 {
  color:var(--gold);
  font-size:16px;
  margin:0 0 7px;
}
.phonak-page .area-card p {
  color:#bcb5b0;
  font-size:12px;
  margin:0;
  line-height:1.8;
}
.phonak-page .area-disclaimer {
  color:#a69c95;
  font-size:11px;
  margin-top:22px;
}
.phonak-page .aftercare {
  background:#171313;
  border-bottom:1px solid #333;
  padding:50px 28px;
}
.phonak-page .aftercare-inner {
  max-width:1194px;
  margin:auto;
  display:grid;
  grid-template-columns:1fr 1.3fr;
  gap:35px;
}
.phonak-page .points {
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:20px;
}
.phonak-page .points div {
  border-left:2px solid var(--red);
  padding-left:14px;
}
.phonak-page .points strong {
  color:var(--gold);
  display:block;
  font-size:13px;
}
.phonak-page .points span {
  color:var(--muted);
  font-size:12px;
}
.phonak-page .faq {
  border-bottom:1px solid #333;
  padding:17px 0;
}
.phonak-page .faq h3 {
  color:white;
  font-size:15px;
  margin:0 0 7px;
}
.phonak-page .faq p {
  color:var(--muted);
  font-size:13px;
  margin:0;
}
.phonak-page .cta {
  max-width:1194px;
  margin:55px auto;
  padding:40px 25px;
  background:radial-gradient(ellipse at 90% 20%,#8b292933,transparent 50%),linear-gradient(120deg,#381515,#171313);
  border:1px solid #674040;
  border-radius:8px;
  text-align:center;
}
.phonak-page .cta h2 {font-size:27px;margin:10px}
.phonak-page .cta p {color:#c8c0bb;font-size:13px}
.phonak-page .foot {
  background:#090909;
  border-top:1px solid #333;
  padding:25px 28px;
  display:flex;
  justify-content:space-between;
  flex-wrap:wrap;
  gap:15px;
  color:#aaa19b;
  font-size:12px;
}
.phonak-page .foot strong {color:var(--gold)}
.phonak-page .foot a {color:var(--gold);text-decoration:none}
.phonak-page .note {
  color:#9e9690;
  font-size:11px;
  line-height:1.8;
  margin-top:25px;
}
@media(max-width:900px) {
  .phonak-page .layout {grid-template-columns:210px 1fr;gap:20px}
  .phonak-page .product {grid-template-columns:110px 1fr}
  .phonak-page .visual {height:115px}
  .phonak-page .product-action {grid-column:2}
}
@media(max-width:700px) {
  .phonak-page .hero-inner {grid-template-columns:1fr;padding:55px 20px}
  .phonak-page .layout {display:block;padding:0 16px;margin-top:30px}
  .phonak-page .sidebar {position:static;margin-bottom:28px}
  .phonak-page .side-contact {display:none}
  .phonak-page .side-list {display:grid;grid-template-columns:1fr 1fr}
  .phonak-page .aftercare-inner {grid-template-columns:1fr}
  .phonak-page .area-grid {grid-template-columns:1fr}
  .phonak-page .section {padding:0 20px}
  .phonak-page .areas {padding:40px 20px}
  .phonak-page .cta {margin:35px 16px;padding:30px 17px}
}
@media(max-width:480px) {
  .phonak-page h1 {font-size:35px}
  .phonak-page .product {grid-template-columns:1fr}
  .phonak-page .visual {height:175px}
  .phonak-page .product-action {grid-column:1}
  .phonak-page .enquire {width:100%}
  .phonak-page .points {grid-template-columns:1fr}
  .phonak-page .side-list {grid-template-columns:1fr}
  .phonak-page .range-heading h2 {font-size:18px}
  .phonak-page .offer-amount {font-size:58px}
}
`;

type Product = {
  name: string;
  fitting: string;
  power: string;
  image: string;
};

type Range = {
  id: string;
  name: string;
  products: Product[];
};

const ranges: Range[] = [
  {
    id: 'audeo-e-sphere',
    name: 'Phonak Audéo E-Sphere',
    products: [
      { name: 'Phonak Audéo E90-Sphere', fitting: 'RIC', power: 'Rechargeable', image: 'ric-photo' },
      { name: 'Phonak Audéo E70-Sphere', fitting: 'RIC', power: 'Rechargeable', image: 'ric-photo' },
      { name: 'Phonak Audéo E50-Sphere', fitting: 'RIC', power: 'Rechargeable', image: 'ric-photo' }
    ]
  },
  {
    id: 'audeo-e-r',
    name: 'Phonak Audéo E-R',
    products: [
      { name: 'Phonak Audéo E90-R', fitting: 'RIC', power: 'Rechargeable', image: 'ric-photo' },
      { name: 'Phonak Audéo E70-R', fitting: 'RIC', power: 'Rechargeable', image: 'ric-photo' },
      { name: 'Phonak Audéo E50-R', fitting: 'RIC', power: 'Rechargeable', image: 'ric-photo' },
      { name: 'Phonak Audéo E30-R', fitting: 'RIC', power: 'Rechargeable', image: 'ric-photo' }
    ]
  },
  {
    id: 'audeo-i-sphere',
    name: 'Phonak Audéo I-Sphere',
    products: [
      { name: 'Phonak Audéo I90-Sphere (Ultra)', fitting: 'RIC', power: 'Rechargeable', image: 'ric-photo' },
      { name: 'Phonak Audéo I70-Sphere (Ultra)', fitting: 'RIC', power: 'Rechargeable', image: 'ric-photo' }
    ]
  },
  {
    id: 'virto-i-r',
    name: 'Phonak Virto I-R',
    products: [
      { name: 'Phonak Virto I90-R', fitting: 'In-the-canal', power: 'Rechargeable', image: 'virto-photo' },
      { name: 'Phonak Virto I70-R', fitting: 'In-the-canal', power: 'Rechargeable', image: 'virto-photo' },
      { name: 'Phonak Virto I50-R', fitting: 'In-the-canal', power: 'Rechargeable', image: 'virto-photo' },
      { name: 'Phonak Virto I30-R', fitting: 'In-the-canal', power: 'Rechargeable', image: 'virto-photo' }
    ]
  },
  {
    id: 'virto-i-10',
    name: 'Phonak Virto I-10 NW O',
    products: [
      { name: 'Phonak Virto I90-10 NW O', fitting: 'CIC / ITE', power: 'Size 10 disposable battery', image: 'virto-i10-photo' },
      { name: 'Phonak Virto I70-10 NW O', fitting: 'CIC / ITE', power: 'Size 10 disposable battery', image: 'virto-i10-photo' },
      { name: 'Phonak Virto I50-10 NW O', fitting: 'CIC / ITE', power: 'Size 10 disposable battery', image: 'virto-i10-photo' },
      { name: 'Phonak Virto I30-10 NW O', fitting: 'CIC / ITE', power: 'Size 10 disposable battery', image: 'virto-i10-photo' }
    ]
  },
  {
    id: 'virto-titanium',
    name: 'Phonak Virto I-Titanium',
    products: [
      { name: 'Phonak Virto I90-Titanium', fitting: 'Custom in-ear', power: 'Titanium custom design', image: 'titanium-photo' },
      { name: 'Phonak Virto I70-Titanium', fitting: 'Custom in-ear', power: 'Titanium custom design', image: 'titanium-photo' }
    ]
  }
];

const locations = [
  { name: 'Birmingham', text: 'Looking for Phonak hearing aids in Birmingham? Explore rechargeable Audéo and custom Virto hearing aid options and contact our Stourbridge team to discuss professional hearing care.' },
  { name: 'Brierley Hill', text: 'If you are considering hearing aids in Brierley Hill, discover Phonak receiver-in-canal and custom in-ear models, with guidance on styles, fitting options and ongoing support.' },
  { name: 'Bromsgrove', text: 'Explore Phonak hearing aids near Bromsgrove, including rechargeable hearing aid options and discreet custom in-ear designs. Contact us to discuss your individual hearing requirements.' },
  { name: 'Dudley', text: 'Searching for Phonak hearing aids in Dudley? Our hearing care team can help you explore Audéo and Virto models, hearing aid styles and available fitting options.' },
  { name: 'Halesowen', text: 'Discover Phonak hearing aid options for people in Halesowen, from rechargeable receiver-in-canal styles to custom in-ear hearing solutions.' },
  { name: 'Kidderminster', text: 'If you are looking for hearing aids near Kidderminster, explore the Phonak collection and ask our team about suitable hearing aid technology, fitting and aftercare.' },
  { name: 'Kingswinford', text: 'Explore Phonak hearing aids for Kingswinford residents, including Audéo rechargeable models and Virto custom hearing aid styles.' },
  { name: 'Oldbury', text: 'Looking for Phonak hearing aids in Oldbury? Compare different hearing aid styles and contact Stourbridge Hearing Centre for information about available models and professional advice.' },
  { name: 'Redditch', text: 'Discover Phonak Audéo and Virto hearing aids near Redditch. Our team can discuss rechargeable and custom in-ear options based on your hearing needs.' },
  { name: 'Wolverhampton', text: 'Explore Phonak hearing aids near Wolverhampton, including different receiver-in-canal and custom in-ear options. Contact our Stourbridge clinic to discuss your requirements.' }
];

const faqs = [
  {
    question: 'Where can I enquire about Phonak hearing aids near Birmingham?',
    answer: 'You can contact Stourbridge Hearing Centre to discuss Phonak hearing aid options if you are based in Birmingham or the surrounding areas. Our clinic is located at 59 High Street, Stourbridge.'
  },
  {
    question: 'Are Phonak hearing aids available near Dudley and Brierley Hill?',
    answer: 'Stourbridge Hearing Centre serves people from surrounding areas including Dudley and Brierley Hill. Contact the clinic to confirm available Phonak models and appointment arrangements.'
  },
  {
    question: 'Does Phonak offer rechargeable hearing aids?',
    answer: 'Phonak offers rechargeable hearing aid models in selected ranges. The power options depend on the specific model and configuration.'
  },
  {
    question: 'Does Phonak make discreet in-ear hearing aids?',
    answer: 'The Phonak Virto range includes custom in-ear styles. Suitability depends on your hearing requirements, ear anatomy and the specific model.'
  },
  {
    question: 'Can I get advice about hearing aids in Halesowen or Oldbury?',
    answer: 'You can contact Stourbridge Hearing Centre for information about hearing aid advice and available appointments if you are travelling from Halesowen, Oldbury or nearby areas.'
  },
  {
    question: 'How do I choose the right Phonak hearing aid?',
    answer: 'The right hearing aid depends on your hearing assessment, lifestyle, preferences and fitting requirements. A hearing care professional can help you compare suitable options.'
  }
];

const clinicSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  '@id': 'https://www.stourbridgehearing.co.uk/#hearing-centre',
  name: 'Stourbridge Hearing Centre',
  url: 'https://www.stourbridgehearing.co.uk/',
  telephone: '+441384476306',
  email: 'stourbridgehearingcentre@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '59 High Street',
    addressLocality: 'Stourbridge',
    addressRegion: 'West Midlands',
    postalCode: 'DY8 1DE',
    addressCountry: 'GB'
  },
  medicalSpecialty: 'Audiology',
  areaServed: locations.map(location => ({
    '@type': 'City',
    name: location.name
  }))
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer
    }
  }))
};

const Phonak: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>
          Phonak Hearing Aids | Birmingham, Dudley & West Midlands
        </title>

        <meta
          name="description"
          content="Explore Phonak hearing aids near Birmingham, Dudley, Brierley Hill, Halesowen, Oldbury and across the West Midlands. Discover Audéo and Virto models at Stourbridge Hearing Centre."
        />

        <meta name="robots" content="index, follow, max-image-preview:large" />

        <link
          rel="canonical"
          href="https://www.stourbridgehearing.co.uk/phonak"
        />

        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Phonak Hearing Aids | Stourbridge Hearing Centre"
        />
        <meta
          property="og:description"
          content="Explore Phonak Audéo and Virto hearing aids near Birmingham and across the West Midlands. Contact Stourbridge Hearing Centre for hearing aid advice."
        />
        <meta
          property="og:url"
          content="https://www.stourbridgehearing.co.uk/phonak"
        />
        <meta property="og:site_name" content="Stourbridge Hearing Centre" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Phonak Hearing Aids | West Midlands"
        />
        <meta
          name="twitter:description"
          content="Explore Phonak hearing aids near Birmingham, Dudley and surrounding West Midlands locations."
        />

        <script type="application/ld+json">
          {JSON.stringify(clinicSchema)}
        </script>

        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      <style>{styles}</style>

      <div className="phonak-page">

        <div className="topline">
          PROFESSIONAL HEARING CARE | STOURBRIDGE HEARING CENTRE
        </div>

        {/* HERO */}
        <section className="hero">
          <div className="hero-inner">

            <div>
              <div className="eyebrow">
                Discover the Phonak Collection
              </div>

              <h1>
                Discover Premium <span>Phonak Hearing Aids </span>
                Across the West Midlands
              </h1>

              <p>
                Explore the Phonak Audéo and Virto hearing aid collections
                at Stourbridge Hearing Centre. We welcome enquiries from
                Birmingham, Dudley, Brierley Hill, Halesowen, Bromsgrove,
                Kidderminster, Kingswinford, Oldbury, Redditch and
                Wolverhampton. Discover rechargeable hearing aids,
                discreet in-ear designs and personalised hearing care.
              </p>

              <div className="actions">
                <a href="#all-aids" className="btn primary">
                  Explore Phonak Models
                </a>

                <a href="tel:01384476306" className="btn outline">
                  Call 01384 476 306
                </a>
              </div>
            </div>

            {/* RESTORED £200 OFF OFFER */}
            <div className="offer">
              <div className="offer-badge">
                Special Hearing Aid Offer
              </div>

              <span className="offer-amount">£200</span>
              <span className="offer-off">OFF</span>

              <div className="offer-divider" />

              <strong>Save on Your Hearing Aids</strong>

              <p>
                Explore our Phonak hearing aid collection and contact
                Stourbridge Hearing Centre to enquire about this
                £200 saving and applicable offer conditions.
              </p>

              <a href="/contact" className="btn primary">
                Claim Your Offer
              </a>

              <span className="offer-small">
                Ask our team about eligibility, qualifying models
                and current promotional terms.
              </span>
            </div>

          </div>
        </section>

        {/* PRODUCTS */}
        <main className="layout" id="all-aids">

          <aside className="sidebar">
            <div className="side-title">Phonak Hearing Aids</div>
            <div className="side-sub">Explore product ranges</div>

            <nav className="side-list" aria-label="Phonak product ranges">
              {ranges.map(range => (
                <a key={range.id} href={`#${range.id}`}>
                  {range.name}
                </a>
              ))}

              <a href="#service-areas">Areas We Serve</a>
              <a href="#hearing-care">Hearing Care</a>
              <a href="#phonak-faqs">FAQs</a>
            </nav>

            <div className="side-contact">
              <strong>Stourbridge Hearing Centre</strong>
              59 High Street<br />
              Stourbridge, West Midlands<br />
              DY8 1DE<br /><br />
              <a href="tel:01384476306">01384 476 306</a>
            </div>
          </aside>

          <section>
            <div className="content-head">
              <div className="eyebrow">Explore the collection</div>

              <h2>Phonak Hearing Aid Models and Technology</h2>

              <p>
                Compare Phonak Audéo and Virto hearing aid models,
                including receiver-in-canal, rechargeable and custom
                in-ear designs. Contact our team for guidance on
                available configurations and suitability.
              </p>
            </div>

            {ranges.map(range => (
              <section className="range" id={range.id} key={range.id}>
                <div className="range-heading">
                  <h2>{range.name}</h2>
                  <span>{range.products.length} models</span>
                </div>

                <div className="cards">
                  {range.products.map(product => (
                    <article className="product" key={product.name}>
                      <div
                        className={`visual ${product.image}`}
                        role="img"
                        aria-label={`${product.name} hearing aid`}
                      />

                      <div className="info">
                        <h3>{product.name}</h3>

                        <div className="specs">
                          <div>
                            <b>Fitting style:</b> {product.fitting}
                          </div>

                          <div>
                            <b>Power / design:</b> {product.power}
                          </div>
                        </div>
                      </div>

                      <div className="product-action">
                        <a href="/contact" className="enquire">
                          Enquire Now
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}

            <p className="note">
              Model names, configurations, specifications and availability
              should be confirmed with Stourbridge Hearing Centre before
              purchase. Product suitability depends on individual hearing
              requirements and professional assessment.
            </p>
          </section>
        </main>

        {/* LOCATION SEO SECTION */}
        <section className="areas" id="service-areas">
          <div className="areas-inner">

            <div className="eyebrow">
              Serving Stourbridge and Surrounding Areas
            </div>

            <h2>
              Phonak Hearing Aids Across Birmingham and the West Midlands
            </h2>

            <p className="areas-intro">
              Stourbridge Hearing Centre welcomes enquiries from people
              looking for Phonak hearing aids and professional hearing
              care across Stourbridge and surrounding towns. Whether you
              are comparing rechargeable hearing aids, discreet custom
              in-ear models or different Phonak technology options,
              contact our team to discuss your requirements and
              appointment arrangements.
            </p>

            <div className="area-grid">
              {locations.map(location => (
                <article className="area-card" key={location.name}>
                  <h3>
                    Phonak Hearing Aids in {location.name}
                  </h3>
                  <p>{location.text}</p>
                </article>
              ))}
            </div>

            <p className="area-disclaimer">
              Stourbridge Hearing Centre is based at 59 High Street,
              Stourbridge. These are surrounding areas from which
              enquiries are welcomed, not separate clinic branches.
              Please contact us to confirm appointment availability
              and travel arrangements.
            </p>

          </div>
        </section>

        {/* PRODUCT INFORMATION */}
        <section className="section">
          <div className="eyebrow">Understanding Your Options</div>

          <h2>Which Phonak Hearing Aid Style Is Right for You?</h2>

          <h3>Phonak Audéo Rechargeable Hearing Aids</h3>

          <p>
            Phonak Audéo hearing aids are available in receiver-in-canal
            configurations. Selected models offer rechargeable power
            options. These hearing aids may be worth exploring if you
            prefer a behind-the-ear receiver arrangement and want to
            compare different hearing technology configurations.
          </p>

          <h3>Phonak Virto Custom In-Ear Hearing Aids</h3>

          <p>
            The Phonak Virto collection includes custom in-ear hearing
            aid styles. Depending on the model, options can include
            rechargeable designs, disposable battery configurations
            and titanium construction. A professional assessment helps
            determine which style may be appropriate.
          </p>

          <h3>Discreet and Invisible Hearing Aid Options</h3>

          <p>
            If you are interested in discreet hearing aids, custom
            in-ear designs may be worth discussing. Not every in-ear
            hearing aid is completely invisible, and suitability depends
            on your ear anatomy, hearing requirements and the selected
            device.
          </p>

          <h3>Professional Hearing Aid Advice and Fitting</h3>

          <p>
            Choosing a hearing aid involves more than selecting a
            product. Hearing assessments, individual preferences,
            device fitting, adjustments and aftercare are all important
            parts of the process. Contact Stourbridge Hearing Centre
            to discuss your options.
          </p>
        </section>

        {/* HEARING CARE */}
        <section className="aftercare" id="hearing-care">
          <div className="aftercare-inner">

            <div>
              <div className="eyebrow">Ongoing Hearing Care</div>

              <h2>Support Beyond Your Hearing Aid Purchase</h2>

              <p style={{ color: '#bcb5b0', fontSize: 14 }}>
                Getting the right hearing aid is only one part of
                improving your hearing experience. Professional advice,
                fitting support and ongoing care can also make an
                important difference.
              </p>

              <a href="/aftercare" className="btn outline">
                Explore Aftercare
              </a>
            </div>

            <div className="points">
              <div>
                <strong>Hearing Aid Advice</strong>
                <span>
                  Guidance on different Phonak hearing aid styles
                  and technology options.
                </span>
              </div>

              <div>
                <strong>Fitting and Adjustments</strong>
                <span>
                  Discuss individual fitting and adjustment
                  requirements.
                </span>
              </div>

              <div>
                <strong>Aftercare Support</strong>
                <span>
                  Ask about ongoing hearing aid care and maintenance.
                </span>
              </div>

              <div>
                <strong>Personalised Guidance</strong>
                <span>
                  Explore hearing solutions suited to your needs.
                </span>
              </div>
            </div>

          </div>
        </section>

        {/* FAQ */}
        <section className="section" id="phonak-faqs">
          <div className="eyebrow">Frequently Asked Questions</div>

          <h2>Phonak Hearing Aid FAQs</h2>

          {faqs.map(faq => (
            <div className="faq" key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </section>

        {/* CONTACT */}
        <section className="cta">
          <div className="eyebrow">
            Stourbridge Hearing Centre
          </div>

          <h2>Ready to Explore Phonak Hearing Aids?</h2>

          <p>
            Contact our team to discuss Phonak Audéo and Virto
            hearing aids, available models and professional hearing
            care. We welcome enquiries from across the West Midlands.
          </p>

          <a href="/contact" className="btn primary">
            Enquire Now
          </a>

          <a
            href="tel:01384476306"
            className="btn outline"
            style={{ marginLeft: 10 }}
          >
            Call 01384 476 306
          </a>
        </section>

        {/* FOOTER */}
        <footer className="foot">
          <div>
            <strong>Stourbridge Hearing Centre</strong><br />
            59 High Street, Stourbridge,<br />
            West Midlands, DY8 1DE
          </div>

          <div>
            01384 476 306<br />
            stourbridgehearingcentre@gmail.com<br />
            <a href="https://www.stourbridgehearing.co.uk/">
              www.stourbridgehearing.co.uk
            </a>
          </div>
        </footer>

      </div>
    </>
  );
};

export default Phonak;
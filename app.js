const $ = s => document.querySelector(s);
let lang = 'hi';
try { lang = localStorage.getItem('beema-language') === 'en' ? 'en' : 'hi'; } catch {}
const products = [
 ['🚘','Car Insurance','Apni car ko dein sahi suraksha.','Keep your everyday journeys protected.',['Zero depreciation add-on','Cashless garage options','Roadside assistance options'],['Zero depreciation add-on','Cashless garage options','Roadside assistance options'],'Car'],
 ['🛵','Bike Insurance','Har ride ho befikr.','Protection for every ride.',['Budget ke hisaab se options','Policy aur renewal guidance','Third-party / own-damage cover'],['Options for your budget','Policy and renewal guidance','Third-party / own-damage cover'],'Bike'],
 ['♡','Health Insurance','Sehat ki fikr, bill ki nahi.','Plan ahead for medical expenses.',['Family floater options','Cashless hospital options','Pre / post hospitalization cover'],['Family floater options','Cashless hospital options','Pre / post hospitalization cover'],'Health'],
 ['🚚','Truck / Commercial','Aapke rozgaar ki suraksha.','Keep your livelihood moving.',['Commercial vehicle cover','Driver personal accident options','Goods-in-transit cover alag se'],['Commercial vehicle cover','Driver personal accident options','Separate goods-in-transit options'],'Truck'],
 ['🚜','Tractor Insurance','Kheti ke saathi ka khayaal.','Protection for your farming partner.',['Tractor damage cover options','Third-party liability','Rural claim guidance'],['Tractor damage cover options','Third-party liability','Rural claim guidance'],'Tractor'],
 ['☂','Travel + Non-Motor','Safar se dukaan tak, hum saath.','From your next trip to your shop.',['Travel aur baggage options','Shopkeeper / fire cover options','Personal accident options'],['Travel and baggage options','Shopkeeper / fire cover options','Personal accident options'],'Travel / Non-Motor']
];
const productIcons = [`<path d="m4 13 2-6h12l2 6M3 13h18v6H3zM7 19v2m10-2v2M6 16h2m8 0h2"/>`, `<circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="m5 17 5-9 5 9h4l-4-12h-4M8 8h5"/>`, `<path d="M20 5c-3-3-7-1-8 2-1-3-5-5-8-2-5 5 2 10 8 15 6-5 13-10 8-15Z"/><path d="M4 12h4l2-4 3 8 2-4h5"/>`, `<path d="M2 5h12v13H2zM14 10h5l3 5v3h-8M14 15h8"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>`, `<circle cx="8" cy="17" r="5"/><circle cx="20" cy="19" r="3"/><path d="M8 12V5h7l2 9h4M6 5h11M3 17h10M17 14H9"/>`, `<path d="M3 10a9 9 0 0 1 18 0H3ZM12 10v9q0 5-4 2M12 1v2"/>`];
const why = [ ['◎','Sahi salaah','Honest advice','Aapki zaroorat samajh kar options.','Options based on what you need.'],['₹','Premium compare karein','Compare premiums','Cover aur budget, dono ka khayaal.','Balance your cover and budget.'],['▤','Transparent claims','Clear claim guidance','Documents aur process ki seedhi baat.','Understand the documents and process.'],['⚡','Aasaan process','Simple process','Digital options, kam paperwork.','Digital options and less paperwork.'],['⌂','Sehore ka apna saathi','Your local partner','Apni bhaasha mein, apne shehar mein.','Your own language, your own town.'],['◉','WhatsApp par support','WhatsApp support','Message kabhi bhi, reply availability par.','Message anytime; replies when available.'] ];
const steps = [ ['Bataayein kya chahiye','Tell us what you need','Bas apni zaroorat share karein.','Share your insurance needs.'],['Compare karein','Compare options','Cover, premium aur exclusions samjhein.','Understand cover, premiums and exclusions.'],['Choose & pay','Choose & pay','Insurer ke secure channel se payment.','Pay through the insurer’s secure channel.'],['Tension-free rahein','Stay prepared','Policy sambhaalein, help ke liye hum hain.','Keep your policy handy. Ask us for help.'] ];
const stories = [ ['Beema Partners ne mere truck claim ke process mein madad ki. Deepak bhai bahut helpful hain.','Beema Partners helped me navigate my truck claim. Deepak was very helpful.','Rajesh Sharma','Truck Owner · Sehore'],['Hospital cover ke options samajhne mein bahut madad mili.','We received helpful guidance on understanding hospital coverage.','Priya & Family','Health Plan Customer · Bhopal Road'],['Tractor insurance samajhna aasaan ho gaya. Premium aur cover dono samjhaaye.','Tractor insurance became easier to understand. They explained both premiums and coverage.','Manoj Patidar','Farmer · Sehore District'] ];
const faqs = [
 ['Insurance premium kaise calculate hota hai?','How is an insurance premium calculated?','Premium insurance type, cover amount, vehicle ya age details, risk aur insurer ke rules par depend karta hai. Exact quote ke liye advisor se baat karein.','Premiums depend on the insurance type, cover amount, vehicle or age details, risk and insurer rules. Speak to an advisor for a tailored quote.'],
 ['Claim reject ho gaya to kya karein?','What if my claim is rejected?','Insurer se written reason maangein aur policy terms check karein. Hum documents aur insurer ke grievance process ko samajhne mein madad kar sakte hain. Settlement guarantee nahi hoti.','Ask the insurer for a written reason and check your policy terms. We can help you understand the documents and insurer grievance process. Settlement is not guaranteed.'],
 ['Cashless hospital kaise dhundhein?','How can I find a cashless hospital?','Apne insurer ki current hospital directory check karein aur admission se pehle insurer aur hospital se cashless facility confirm karein.','Check your insurer’s current hospital directory and confirm cashless eligibility with both the insurer and hospital before admission.'],
 ['Tractor ka insurance kitne ka hai?','How much does tractor insurance cost?','Premium tractor model, age, use, IDV aur selected cover par depend karta hai. RC details ke saath personalized quote maangein. Crop cover alag policy hai.','Premiums depend on tractor model, age, use, IDV and cover. Request a personalized quote with your RC details. Crop insurance is separate.'],
 ['Kya main WhatsApp pe policy le sakta hoon?','Can I arrange insurance on WhatsApp?','WhatsApp par guidance aur quote request kar sakte hain. Policy issue hona insurer ke documents, underwriting aur payment confirmation par depend karta hai.','You can request advice and quotes on WhatsApp. Policy issuance depends on the insurer’s documentation, underwriting and payment confirmation.'],
 ['Renewal late ho gaya to kya hoga?','What if I miss my renewal?','Cover mein gap aa sakta hai aur insurer inspection ya fresh conditions laga sakta hai. Jaldi contact karein; active cover confirm hone se pehle insured hona assume na karein.','Coverage can lapse, and the insurer may require inspection or apply fresh conditions. Contact us promptly and confirm active coverage.'],
 ['Documents kya kya chahiye?','Which documents do I need?','Policy ke hisaab se documents alag hote hain. Vehicle cover ke liye RC aur previous policy, aur health cover ke liye identity aur health details maangi ja sakti hain. Sensitive documents sirf verified secure channel par share karein.','Documents vary by policy. Vehicle insurance may require RC and the previous policy; health insurance may require identity and health details. Share sensitive documents only through a verified secure channel.'],
 ['Sehore mein office kahan hai?','Where is your office?','Jharkheda, Bhopal Road Main Highway, Dist. Sehore, Madhya Pradesh – 466661. Mon–Sat 9 AM–7 PM. Aane se pehle call kar lein.','Jharkheda, Bhopal Road Main Highway, Dist. Sehore, Madhya Pradesh – 466661. Monday–Saturday, 9 AM–7 PM. Please call before visiting.']
];
function wa(message) { return 'https://wa.me/917024345612?text=' + encodeURIComponent(message); }
function render() {
 document.documentElement.lang = lang;
 document.querySelectorAll('[data-hi]').forEach(el => { el.innerHTML = el.dataset[lang]; });
 $('#language').textContent = lang === 'hi' ? 'EN' : 'हिंदी';
 $('#language').setAttribute('aria-label', lang === 'hi' ? 'Switch to English' : 'हिंदी में बदलें');
 const links = [['home','Home','Home'],['products','Products','Products'],['why','Why Us','Why Us'],['claims','Claims','Claims'],['about','About','About'],['contact','Contact','Contact']];
 $('#nav').innerHTML = links.map(([id,hi,en])=>`<a href="#${id}">${lang==='hi'?hi:en}</a>`).join('');
 $('#product-grid').innerHTML = products.map(([icon,title,hi,en,hif,enf,type],i)=>`<article class="product-card"><span class="product-icon" aria-hidden="true">${`<svg viewBox="0 0 24 24" aria-hidden="true">${productIcons[i]}</svg>`}</span><h3>${title}</h3><p>${lang==='hi'?hi:en}</p><ul>${(lang==='hi'?hif:enf).map(x=>`<li>${x}</li>`).join('')}</ul><a href="${wa('Hello! I would like a quote for '+type+' insurance.')}" aria-label="Get a quote for ${title}">${lang==='hi'?'Quote paayein':'Get a quote'} <span aria-hidden="true">↗</span></a></article>`).join('');
 $('#why-grid').innerHTML = why.map(([icon,hi,en,hip,enp])=>`<article><span aria-hidden="true">${icon}</span><h3>${lang==='hi'?hi:en}</h3><p>${lang==='hi'?hip:enp}</p></article>`).join('');
 $('#steps').innerHTML = steps.map(([hi,en,hip,enp],i)=>`<article><span class="step-number">0${i+1}</span><h3>${lang==='hi'?hi:en}</h3><p>${lang==='hi'?hip:enp}</p></article>`).join('');
 $('#stories').innerHTML = stories.map(([hi,en,name,role])=>`<article class="story"><span class="stars" aria-hidden="true">“</span><blockquote>${lang==='hi'?hi:en}</blockquote><strong>${name}</strong><p>${role}</p><small>${lang==='hi'?'Illustrative testimonial · approval pending':'Illustrative testimonial · approval pending'}</small></article>`).join('');
 $('#claim-steps').innerHTML = (lang==='hi'?['Claim inform karein','Documents mein madad','Insurer ke saath follow-up','Settlement decision by insurer']:['Notify the insurer','Get document guidance','Follow up with the insurer','Settlement decision by insurer']).map(x=>`<li>${x}</li>`).join('');
 $('#faq-list').innerHTML = faqs.map(([hi,en,hia,ena])=>`<details><summary>${lang==='hi'?hi:en}</summary><p>${lang==='hi'?hia:ena}</p></details>`).join('');
 document.querySelectorAll('select[name="insurance"]').forEach(select=>{ const value=select.value; select.innerHTML=`<option value="">${lang==='hi'?'Insurance chunein':'Choose insurance'}</option>`+['Car','Bike','Health','Truck','Tractor','Travel / Non-Motor','Other'].map(t=>`<option>${t}</option>`).join(''); select.value=value; });
 document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
}
$('#language').addEventListener('click',()=>{lang=lang==='hi'?'en':'hi';try{localStorage.setItem('beema-language',lang)}catch{}render()});
$('#menu').addEventListener('click',()=>{const open=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(open));$('#menu').setAttribute('aria-label',open?'Close navigation':'Open navigation');$('#menu').textContent=open?'✕':'☰'});
$('#nav').addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
function closeMenu(){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');$('#menu').setAttribute('aria-label','Open navigation');$('#menu').textContent='☰'}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
let toastTimer;
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),6500)}
document.querySelectorAll('form[data-form]').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const message=`Hello Beema Partners Sehore!\n${form.dataset.form==='quote'?'I would like a free quote.':'I have an insurance enquiry.'}\nName: ${String(data.get('name')).trim()}\nMobile: ${String(data.get('mobile')).trim()}\nInsurance: ${data.get('insurance')}${data.get('city')?'\nCity: '+String(data.get('city')).trim():''}${data.get('message')?'\nMessage: '+String(data.get('message')).trim():''}`;const email=event.submitter?.value==='email';const url=email?'mailto:support@beemapartnersehore.in?subject='+encodeURIComponent('Insurance enquiry — '+data.get('insurance'))+'&body='+encodeURIComponent(message):wa(message);toast(lang==='hi'?'Draft khul raha hai. Message bhejne se pehle details check karein.':'Opening your draft. Review the details before sending.');window.location.assign(url)}));
$('#year').textContent=new Date().getFullYear();render();

// Animate once on entry; content stays visible when observation is unavailable.
function initializeEntranceAnimations() {
 if (typeof IntersectionObserver === 'undefined' || !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
   if (!entry.isIntersecting) return;
   const element = entry.target;
   element.classList.add('is-entering');
   element.addEventListener('animationend', () => element.classList.remove('is-entering'), { once: true });
   observer.unobserve(element);
  });
 }, { threshold: 0.12 });
 document.querySelectorAll('.insurer-card, .section, .insurance-catalog').forEach(element => observer.observe(element));
}
initializeEntranceAnimations();

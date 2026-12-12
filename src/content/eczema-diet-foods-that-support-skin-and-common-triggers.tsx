/* eslint-disable */
// Blog post written 23 November 2026 (draft: Blog-Eczema-Diet-Draft.md in the marketing folder).
import { SITE_URL } from "@/lib/seo";

const SLUG = "/eczema-diet-foods-that-support-skin-and-common-triggers";
const TITLE = "Eczema Diet: Foods That May Support Your Skin and Common Triggers";
const IMAGE = "/wp/uploads/2025/12/istockphoto-947378396-612x612-1.jpg";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  description:
    "What does research say about eczema and food? A skin nutritionist explains which foods may support your skin and which ones can trigger flare-ups.",
  image: `${SITE_URL}${IMAGE}`,
  datePublished: "2026-11-23",
  dateModified: "2026-12-12",
  inLanguage: "en-GB",
  mainEntityOfPage: `${SITE_URL}${SLUG}`,
  author: {
    "@type": "Person",
    name: "Shany Maksudova",
    jobTitle: "Nutritional Therapist",
    url: `${SITE_URL}/about-us`,
  },
  publisher: { "@type": "Organization", name: "SO Clinic", url: SITE_URL },
};

const references = [
  <>Ramírez-Marín HA, Silverberg JI (2022). Differences between pediatric and adult atopic dermatitis. <em>Pediatric Dermatology</em>, 39(3):345–353. <a href="https://doi.org/10.1111/pde.14971">doi:10.1111/pde.14971</a></>,
  <>Sicherer SH et al. (2020). Food allergy from infancy through adulthood. <em>J Allergy Clin Immunol Pract</em>, 8(6):1854–1864. <a href="https://doi.org/10.1016/j.jaip.2020.02.010">doi:10.1016/j.jaip.2020.02.010</a></>,
  <>Koch C et al. (2008). Docosahexaenoic acid (DHA) supplementation in atopic eczema: a randomized, double-blind, controlled trial. <em>British Journal of Dermatology</em>, 158(4):786–792. <a href="https://doi.org/10.1111/j.1365-2133.2007.08430.x">doi:10.1111/j.1365-2133.2007.08430.x</a></>,
  <>Reese I, Werfel T (2015). Do long-chain omega-3 fatty acids protect from atopic dermatitis? <em>J Dtsch Dermatol Ges</em>. <a href="https://doi.org/10.1111/ddg.12780">doi:10.1111/ddg.12780</a></>,
  <>Hattangdi-Haridas SR et al. (2019). Vitamin D deficiency and effects of vitamin D supplementation on disease severity in patients with atopic dermatitis. <em>Nutrients</em>, 11(8):1854. <a href="https://doi.org/10.3390/nu11081854">doi:10.3390/nu11081854</a></>,
  <>Nielsen AY et al. (2024). Vitamin D supplementation for treating atopic dermatitis in children and adults: a systematic review and meta-analysis. <em>Nutrients</em>, 16(23):4128. <a href="https://doi.org/10.3390/nu16234128">doi:10.3390/nu16234128</a></>,
  <>Makrgeorgou A et al. (2018). Probiotics for treating eczema. <em>Cochrane Database of Systematic Reviews</em>. <a href="https://doi.org/10.1002/14651858.CD006135.pub3">doi:10.1002/14651858.CD006135.pub3</a></>,
  <>Li Y et al. (2022). The efficacy of probiotics supplementation for the treatment of atopic dermatitis in adults: a systematic review and meta-analysis. <em>Journal of Dermatological Treatment</em>, 33(6):2800–2809. <a href="https://doi.org/10.1080/09546634.2022.2080170">doi:10.1080/09546634.2022.2080170</a></>,
  <>Yingying C et al. (2025). Probiotics for the treatment of atopic dermatitis in adults: a systematic review and meta-analysis. <em>Indian Journal of Dermatology</em>, 70(4):221. <a href="https://doi.org/10.4103/ijd.ijd_117_24">doi:10.4103/ijd.ijd_117_24</a></>,
  <>Alves E et al. (2021). Homemade kefir consumption improves skin condition: a study conducted in healthy and atopic volunteers. <em>Foods</em>, 10(11):2794. <a href="https://doi.org/10.3390/foods10112794">doi:10.3390/foods10112794</a></>,
  <>Alves E et al. (2022). Kefir and the gut–skin axis. <em>Int J Environ Res Public Health</em>, 19(21):13791. <a href="https://doi.org/10.3390/ijerph192113791">doi:10.3390/ijerph192113791</a></>,
  <>Weber I et al. (2023). Clinical efficacy of nutritional supplements in atopic dermatitis: systematic review. <em>JMIR Dermatology</em>, 6:e40857. <a href="https://doi.org/10.2196/40857">doi:10.2196/40857</a></>,
  <>Gray NA et al. (2019). Zinc and atopic dermatitis: a systematic review and meta-analysis. <em>J Eur Acad Dermatol Venereol</em>. <a href="https://doi.org/10.1111/jdv.15524">doi:10.1111/jdv.15524</a></>,
  <>Ellwood P et al. (2013). Do fast foods cause asthma, rhinoconjunctivitis and eczema? Global findings from ISAAC phase three. <em>Thorax</em>, 68(4):351–360. <a href="https://doi.org/10.1136/thoraxjnl-2012-202285">doi:10.1136/thoraxjnl-2012-202285</a></>,
  <>Fischer K et al. (2025). Prevalence of intolerance to amines and salicylates in individuals with atopic dermatitis: a systematic review and meta-analysis. <em>Nutrients</em>, 17(10):1628. <a href="https://doi.org/10.3390/nu17101628">doi:10.3390/nu17101628</a></>,
  <>Halling-Overgaard AS et al. (2018). Atopic dermatitis and alcohol use: a meta-analysis and systematic review. <em>J Eur Acad Dermatol Venereol</em>. <a href="https://doi.org/10.1111/jdv.14814">doi:10.1111/jdv.14814</a></>,
  <>Oykhman P et al. (2022). Dietary elimination for the treatment of atopic dermatitis: a systematic review and meta-analysis. <em>J Allergy Clin Immunol Pract</em>. <a href="https://doi.org/10.1016/j.jaip.2022.06.044">doi:10.1016/j.jaip.2022.06.044</a></>,
];

export default function EczemaDietContent() {
  return (
    <main id="content" className="site-main post type-post status-publish format-standard has-post-thumbnail hentry category-blog so-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <div className="page-header">
        <h1 className="entry-title">{TITLE}</h1>
        <p className="so-article__meta">By Shany Maksudova, Nutritional Therapist · 23 November 2026</p>
      </div>
      <div className="page-content">
        <figure className="so-article__image">
          <img src={IMAGE} width={612} height={612} alt="A healthy eating plate of fruit, vegetables, protein-rich foods and wholegrains" decoding="async" />
        </figure>

        <p>If you live with eczema, you've probably been told to cut out dairy, gluten, sugar, or all three. Online advice about the "eczema diet" is everywhere, but much of it isn't backed by evidence, and some of it can do more harm than good.</p>
        <p>As a skin nutritionist, I'm often asked one question: <em>does food really affect eczema?</em> The honest answer is that it can for some people, but not in the same way for everyone. In this article I'll go through what the research says about eczema and food in adults: which foods may support your skin, which ones are known triggers, and why cutting out whole food groups on your own is rarely the answer.</p>

        <h2>Is there a link between eczema and food?</h2>
        <p>Eczema (atopic dermatitis) happens when the skin barrier doesn't hold moisture well and the immune system over-reacts. Genes, the environment, stress, skin care products and the weather all play a part. Food is one piece of the picture, and how big that piece is varies a lot between people.</p>
        <p>Eczema is often thought of as a childhood condition, but many adults live with it too, and it can look different in adults. Adults are more likely to have long-lasting patches and hand eczema, and their flare-ups are more closely linked to stress and emotions.</p>
        <p>Food allergy plays a smaller role in adult eczema than it does in young children. But food allergies can develop at any age, and many adults notice that certain foods make their skin worse. That's why there's no one-size-fits-all eczema diet. What helps is understanding your own pattern.</p>

        <h2>Foods that may support your skin</h2>
        <p>None of the foods below are a treatment for eczema. But research suggests that an overall diet rich in whole foods gives the skin the nutrients it needs to stay healthy.</p>

        <h3>1. Fruit and vegetables</h3>
        <p>Colourful fruit and vegetables provide vitamin C, which the skin needs to make collagen, and plant compounds called polyphenols. They also provide fibre, which feeds the gut bacteria that play a part in the gut–skin connection.</p>
        <p><strong>Try:</strong> berries, leafy greens, peppers, sweet potato and broccoli, aiming for a variety of colours each day.</p>

        <h3>2. Oily fish and omega-3 fats</h3>
        <p>Omega-3 fats are part of every cell membrane, including the skin's. In one trial, adults with eczema aged 18 to 40 took DHA, an omega-3 fat found in oily fish, for 8 weeks. Their eczema severity scores improved, while the comparison group's did not. It was a small pilot study, but omega-3-rich foods are still worth adding to your diet.</p>
        <p><strong>Try:</strong> salmon, sardines, mackerel or trout two times a week. If you don't eat fish, try ground flaxseed, chia seeds and walnuts (plant sources that the body converts less efficiently).</p>

        <h3>3. Foods with vitamin D</h3>
        <p>Several reviews have found that people with eczema tend to have lower vitamin D levels than people without it. A 2024 review of 11 trials in children and adults found lower eczema severity scores, on average, in people who took vitamin D.</p>
        <p><strong>Try:</strong> oily fish, eggs and fortified foods, plus safe daylight exposure in summer.</p>

        <h3>4. Kefir, fermented foods and gut health</h3>
        <p>The gut and the skin are closely connected, and there's growing interest in the "gut–skin axis".</p>
        <p>Earlier reviews of probiotics for eczema, mostly in children, found little or no difference. But two more recent reviews that looked only at adults found that probiotic supplements were linked with lower eczema severity scores. Most of the trials were small, and the strains used varied.</p>
        <p><strong>Kefir</strong> is a fermented milk drink that contains a wide variety of bacteria and yeasts. In a small study from Portugal, volunteers with eczema drank homemade kefir every day. Their skin barrier function and hydration improved, and so did their eczema severity scores. A follow-up study by the same team found that the volunteers' digestion also improved, including less constipation, bloating and tummy pain. A 2023 review of nutritional supplements for eczema named kefir as one of the options that "showed promise". These are early findings, so kefir is best seen as part of a varied diet rather than a solution.</p>
        <p><strong>Try:</strong> kefir or natural yoghurt (if you tolerate dairy), sauerkraut and kimchi, along with plenty of fibre from vegetables, oats, beans and lentils to feed your gut bacteria. If you're new to fermented foods, start with a small amount and build up slowly.</p>

        <h3>5. Zinc-rich foods</h3>
        <p>Zinc helps skin repair itself. A review found that people with eczema tend to have lower zinc levels.</p>
        <p><strong>Try:</strong> pumpkin seeds, chickpeas, lentils, eggs, beef and cashews.</p>

        <h2>Foods that can trigger eczema</h2>
        <p>A trigger is something that makes symptoms worse in a particular person. These are the foods most often linked with eczema flare-ups in research, but <strong>they won't affect everyone</strong>. For triggers beyond food, such as stress, hormones and the weather, read my guide to <a href="/eczema-triggers-in-adults/">eczema triggers in adults</a>.</p>

        <h3>1. Food allergies and pollen-related reactions</h3>
        <p>In adults, the foods most often involved in allergy are <strong>shellfish, fish, peanuts and tree nuts</strong>. A reaction usually appears within minutes to a couple of hours (itching, hives, swelling or tummy symptoms), and it can also show up as a worsening of eczema.</p>
        <p>Many adults with eczema also have hay fever. Some of them react to certain raw fruits, vegetables or nuts because the proteins in them look similar to pollen. This is called <strong>pollen food syndrome</strong>. Typical foods include raw apple, pear, cherry, peach, carrot, celery and hazelnut, which can cause an itchy mouth or throat. These foods are often tolerated once they're cooked.</p>
        <p>If you suspect a food allergy, speak to your GP. They can refer you for proper allergy testing.</p>

        <h3>2. Fast food and highly processed foods</h3>
        <p>A very large international study found that eating fast food three or more times a week was linked with a higher risk of severe eczema. The study included young people rather than adults, and it shows a link, not proof that fast food causes eczema. But highly processed foods are often low in the nutrients your skin needs, so it's a useful prompt to look at how often they appear in your week.</p>

        <h3>3. Histamine-rich foods and salicylates</h3>
        <p>Some people with eczema find that foods high in histamine or salicylates (natural plant chemicals) make them itchier. A 2025 review estimated that around a third of people with eczema in the studies reacted to histamine. The evidence is still limited.</p>
        <p><strong>Foods high in histamine include:</strong> aged cheese, cured meats, wine, beer, fermented foods, tinned fish, spinach and tomatoes.</p>
        <p>This is a good example of why there are no universal rules: fermented foods such as kefir can support the gut for one person and be a trigger for another.</p>

        <h3>4. Alcohol</h3>
        <p>Some people notice that alcohol makes their skin flushed and itchy. Research hasn't found a consistent link between alcohol and eczema in adults. If you notice a pattern for yourself, it's still worth taking note.</p>

        <h2>Should you try an elimination diet for eczema?</h2>
        <p>Cutting out foods without guidance is one of the most common things people with eczema try. Research suggests it's rarely worth it on its own.</p>
        <p>A 2022 review of 10 trials, mostly in young children, found that elimination diets led to only a <strong>slight, possibly unimportant</strong> improvement in eczema. The authors also warned that removing foods without good reason may <strong>increase the risk of developing a true food allergy</strong>, and it can lead to missing nutrients.</p>
        <p>A safer approach is to:</p>
        <ol>
          <li><strong>Keep a food and symptom diary</strong> for 4–6 weeks, noting what you eat, your stress, sleep, the weather and new skin care products.</li>
          <li><strong>Look for patterns</strong> rather than reacting to a single flare.</li>
          <li><strong>Get the right tests</strong> through your GP or an allergy clinic if you suspect an allergy.</li>
          <li><strong>Remove one food at a time,</strong> for a set period and with professional support, then reintroduce it to see whether it really made a difference.</li>
        </ol>

        <h2>How a skin nutritionist can help</h2>
        <p>Every person's eczema is different. In my clinic I work with adults and look at the whole picture: your diet, digestion, nutrient levels, stress, sleep and lifestyle. Together we build a balanced plan that supports your skin, without unnecessary restrictions. I always work alongside the care you receive from your GP or dermatologist.</p>
        <p>If you'd like personalised support, I work online with clients across the UK and Europe. <strong><a href="/contact-us/">Book a free 15-minute discovery call</a></strong> to talk about whether nutritional therapy is right for you, or have a look at my <strong><a href="/packages/#eczema-programme">Eczema Nutrition Programme</a></strong>.</p>

        <p className="so-article__signoff"><em>Shany Maksudova</em><br /><em>Nutritional Therapist, DipNT, mANP, GNC registered</em></p>

        <p className="so-article__disclaimer"><strong>Disclaimer:</strong> This article is for general information only and isn't a substitute for medical advice. Eczema is a medical condition, so please keep using any treatments your GP or dermatologist has prescribed, and speak to them before making significant changes to your diet. Individual results vary.</p>

        <details className="so-references">
          <summary>References <span>(click to show)</span></summary>
          <ol>
            {references.map((ref, i) => (
              <li key={i}>{ref}</li>
            ))}
          </ol>
        </details>
      </div>
    </main>
  );
}

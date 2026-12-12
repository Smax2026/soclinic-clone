/* eslint-disable */
// Blog post written 12 December 2026 (draft: Blog-Eczema-Triggers-Draft.md in the marketing folder).
import { SITE_URL } from "@/lib/seo";

const SLUG = "/eczema-triggers-in-adults";
const TITLE = "Eczema Triggers in Adults: Stress, Hormones, Weather and Food";
const IMAGE = "/images/eczema-triggers-in-adults.jpg";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: TITLE,
  description:
    "What causes eczema to flare up in adults? A skin nutritionist explains common eczema triggers, from stress and hormones to dairy, gluten and sugar.",
  image: `${SITE_URL}${IMAGE}`,
  datePublished: "2026-12-12",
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
  <>Silverberg JI et al. (2020). Association of itch triggers with atopic dermatitis severity and course in adults. <em>Annals of Allergy, Asthma & Immunology</em>, 125(5):552–559. <a href="https://doi.org/10.1016/j.anai.2020.06.014">doi:10.1016/j.anai.2020.06.014</a></>,
  <>Suárez AL et al. (2012). Psychoneuroimmunology of psychological stress and atopic dermatitis: pathophysiologic and therapeutic updates. <em>Acta Dermato-Venereologica</em>, 92(1):7–15. <a href="https://doi.org/10.2340/00015555-1188">doi:10.2340/00015555-1188</a></>,
  <>Barilla S, Felix K, Jorizzo JL (2024). Stressors in atopic dermatitis. <em>Advances in Experimental Medicine and Biology</em>, 1447:83–90. <a href="https://doi.org/10.1007/978-3-031-54513-9_8">doi:10.1007/978-3-031-54513-9_8</a></>,
  <>Fougerousse AC et al. (2024). Impact of atopic dermatitis on adult women's lives: a survey of 1,009 French women. <em>Acta Dermato-Venereologica</em>, 104:adv10321. <a href="https://doi.org/10.2340/actadv.v104.10321">doi:10.2340/actadv.v104.10321</a></>,
  <>McSwiney NT et al. (2025). Impact of the menstrual cycle on exacerbations of atopic dermatitis: a systematic review. <em>Clinical and Experimental Dermatology</em>, 50(9):1748–1754. <a href="https://doi.org/10.1093/ced/llaf153">doi:10.1093/ced/llaf153</a></>,
  <>Kanda N, Hoashi T, Saeki H (2019). The roles of sex hormones in the course of atopic dermatitis. <em>International Journal of Molecular Sciences</em>, 20(19):4660. <a href="https://doi.org/10.3390/ijms20194660">doi:10.3390/ijms20194660</a></>,
  <>Lephart ED, Naftolin F (2021). Menopause and the skin: old favorites and new innovations in cosmeceuticals for estrogen-deficient skin. <em>Dermatology and Therapy</em>, 11(1):53–69. <a href="https://doi.org/10.1007/s13555-020-00468-7">doi:10.1007/s13555-020-00468-7</a></>,
  <>Engebretsen KA et al. (2016). The effect of environmental humidity and temperature on skin barrier function and dermatitis. <em>J Eur Acad Dermatol Venereol</em>, 30(2):223–249. <a href="https://doi.org/10.1111/jdv.13301">doi:10.1111/jdv.13301</a></>,
  <>Ortiz de Frutos FJ et al. (2014). Patient perspectives on triggers, adherence to medical recommendations, and disease control in atopic dermatitis: the DATOP study. <em>Actas Dermo-Sifiliográficas</em>, 105(5):487–496. <a href="https://doi.org/10.1016/j.ad.2014.01.004">doi:10.1016/j.ad.2014.01.004</a></>,
  <>Werfel T et al. (1997). Milk-responsive atopic dermatitis is associated with a casein-specific lymphocyte response in adolescent and adult patients. <em>Journal of Allergy and Clinical Immunology</em>, 99(1):124–133. <a href="https://doi.org/10.1016/s0091-6749%2897%2970309-9">doi:10.1016/s0091-6749(97)70309-9</a></>,
  <>Kummeling I et al. (2008). Consumption of organic foods and risk of atopic disease during the first 2 years of life in the Netherlands. <em>British Journal of Nutrition</em>, 99(3):598–605. <a href="https://doi.org/10.1017/S0007114507815844">doi:10.1017/S0007114507815844</a></>,
  <>Celakovská J et al. (2012). Evaluation of cow's milk allergy in a large group of adolescent and adult patients with atopic dermatitis. <em>Acta Medica (Hradec Králové)</em>, 55(3):125–129. <a href="https://doi.org/10.14712/18059694.2015.49">doi:10.14712/18059694.2015.49</a></>,
  <>Drucker AM et al. (2020). Gluten intake and risk of psoriasis, psoriatic arthritis, and atopic dermatitis among United States women. <em>Journal of the American Academy of Dermatology</em>, 82(3):661–665. <a href="https://doi.org/10.1016/j.jaad.2019.08.007">doi:10.1016/j.jaad.2019.08.007</a></>,
  <>Shalom G et al. (2020). Atopic dermatitis and celiac disease: a cross-sectional study of 116,816 patients. <em>American Journal of Clinical Dermatology</em>, 21(1):133–138. <a href="https://doi.org/10.1007/s40257-019-00474-2">doi:10.1007/s40257-019-00474-2</a></>,
  <>Shan J et al. (2025). Dietary sugar and atopic dermatitis in a longitudinal birth cohort. <em>JID Innovations</em>, 5(3):100366. <a href="https://doi.org/10.1016/j.xjidi.2025.100366">doi:10.1016/j.xjidi.2025.100366</a></>,
  <>Chiang BM et al. (2024). Sodium intake and atopic dermatitis. <em>JAMA Dermatology</em>, 160(7):725–731. <a href="https://doi.org/10.1001/jamadermatol.2024.1544">doi:10.1001/jamadermatol.2024.1544</a></>,
  <>Lim JJ et al. (2024). Burgers, fast foods, and increased associated risk for atopic dermatitis: a cross-sectional study of dietary habits among young Chinese adults in Singapore/Malaysia. <em>Dermatology</em>, 240(1):77–84. <a href="https://doi.org/10.1159/000533942">doi:10.1159/000533942</a></>,
  <>Park S, Choi HS, Bae JH (2016). Instant noodles, processed food intake, and dietary pattern are associated with atopic dermatitis in an adult population (KNHANES 2009–2011). <em>Asia Pacific Journal of Clinical Nutrition</em>, 25(3):602–613. <a href="https://doi.org/10.6133/apjcn.092015.23">doi:10.6133/apjcn.092015.23</a></>,
  <>Bath-Hextall FJ et al. (2012). Dietary supplements for established atopic eczema. <em>Cochrane Database of Systematic Reviews</em>, 2:CD005205. <a href="https://doi.org/10.1002/14651858.CD005205.pub3">doi:10.1002/14651858.CD005205.pub3</a></>,
  <>Koch C et al. (2008). Docosahexaenoic acid (DHA) supplementation in atopic eczema: a randomized, double-blind, controlled trial. <em>British Journal of Dermatology</em>, 158(4):786–792. <a href="https://doi.org/10.1111/j.1365-2133.2007.08430.x">doi:10.1111/j.1365-2133.2007.08430.x</a></>,
  <>Nielsen AY et al. (2024). Vitamin D supplementation for treating atopic dermatitis in children and adults: a systematic review and meta-analysis. <em>Nutrients</em>, 16(23):4128. <a href="https://doi.org/10.3390/nu16234128">doi:10.3390/nu16234128</a></>,
  <>Li Y et al. (2022). The efficacy of probiotics supplementation for the treatment of atopic dermatitis in adults: a systematic review and meta-analysis. <em>Journal of Dermatological Treatment</em>, 33(6):2800–2809. <a href="https://doi.org/10.1080/09546634.2022.2080170">doi:10.1080/09546634.2022.2080170</a></>,
  <>Yingying C et al. (2025). Probiotics for the treatment of atopic dermatitis in adults: a systematic review and meta-analysis. <em>Indian Journal of Dermatology</em>, 70(4):221. <a href="https://doi.org/10.4103/ijd.ijd_117_24">doi:10.4103/ijd.ijd_117_24</a></>,
  <>Kim K et al. (2025). Therapeutic effectiveness of probiotics for atopic dermatitis: a systematic review and meta-analysis of randomized controlled trials with subgroup analysis. <em>Asian Pacific Journal of Allergy and Immunology</em>, 43(3):428–438. <a href="https://doi.org/10.12932/AP-280323-1576">doi:10.12932/AP-280323-1576</a></>,
  <>Makrgeorgou A et al. (2018). Probiotics for treating eczema. <em>Cochrane Database of Systematic Reviews</em>, 11:CD006135. <a href="https://doi.org/10.1002/14651858.CD006135.pub3">doi:10.1002/14651858.CD006135.pub3</a></>,
  <>Oykhman P et al. (2022). Dietary elimination for the treatment of atopic dermatitis: a systematic review and meta-analysis. <em>J Allergy Clin Immunol Pract</em>, 10(10):2657–2666. <a href="https://doi.org/10.1016/j.jaip.2022.06.044">doi:10.1016/j.jaip.2022.06.044</a></>,
];

export default function EczemaTriggersContent() {
  return (
    <main id="content" className="site-main post type-post status-publish format-standard has-post-thumbnail hentry category-blog so-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <div className="page-header">
        <h1 className="entry-title">{TITLE}</h1>
        <p className="so-article__meta">By Shany Maksudova, Nutritional Therapist · 12 December 2026</p>
      </div>
      <div className="page-content">
        <figure className="so-article__image">
          <img src={IMAGE} width={1080} height={714} alt="Close-up of a woman's cheek seen through a magnifying glass, showing small red marks on the skin" decoding="async" />
        </figure>

        <p>The most common eczema triggers in adults are <strong>stress, sweating, changes in the weather, dry air, heat, and contact with soaps, cosmetics or certain fabrics</strong>. Hormonal changes can play a part too, and so can food for some people. Triggers are personal, though: what sets off one person's skin may do nothing to another's.</p>
        <p>That's why a list of foods to avoid rarely solves the puzzle by itself. In this article I'll go through the main eczema triggers, what the research says about each one (including dairy, gluten and sugar), and how to work out which ones matter for you.</p>

        <h2>What's the difference between a cause and a trigger?</h2>
        <p>The underlying <strong>causes of eczema in adults</strong> are a mix of genes, a skin barrier that loses moisture too easily, and an immune system that over-reacts. You can't change your genes, and no single food "causes" eczema.</p>
        <p>A <strong>trigger</strong> is something that makes existing eczema worse. Triggers are often easier to do something about, so they're a good place to focus.</p>

        <h2>Eczema triggers at a glance</h2>
        <div className="so-table-wrap"><table className="so-table">
          <thead><tr><th scope="col">Trigger</th><th scope="col">What the research shows</th></tr></thead>
          <tbody>
            <tr><th scope="row">Stress</th><td>The most commonly reported itch trigger in a study of 587 adults</td></tr>
            <tr><th scope="row">Sweat and heat</th><td>Reported by around a quarter to a third of adults in the same study</td></tr>
            <tr><th scope="row">Cold, dry weather</th><td>Weakens the skin barrier and is linked with more flare-ups</td></tr>
            <tr><th scope="row">Soaps, cosmetics, fabrics</th><td>Among the triggers people report most often</td></tr>
            <tr><th scope="row">Hormones</th><td>Many women notice flare-ups before or during their period</td></tr>
            <tr><th scope="row">Food</th><td>Matters for some people, but varies a lot</td></tr>
          </tbody>
        </table></div>

        <h2>Common eczema flare-up causes</h2>
        <h3>1. Stress</h3>
        <p>Can eczema be caused by stress? Stress doesn't cause eczema on its own, but it's one of the best-known triggers. When researchers asked 587 adults with eczema what had made them itch in the past week, stress came top, reported by just over a third.</p>
        <p>There's a biological reason for this. When you're stressed, nerves in the skin release chemical messengers that affect inflammation and the skin barrier. It also works in both directions: itching and broken sleep are stressful, which can keep a "stress eczema" cycle going.</p>
        <p><strong>What may help:</strong> regular meals, daily movement, time outdoors and a steady bedtime.</p>
        <h3>2. Hormones and the menstrual cycle</h3>
        <p>"Hormonal eczema" isn't a separate medical diagnosis, but the pattern is real. In a French survey, around half of the 720 women with eczema who had periods said their skin got worse just before their period, and a similar number said it got worse during it. A 2025 review of 16 studies also found that flare-ups were typically reported in the week before a period, although it described the quality of the studies as low.</p>
        <p><strong>What may help:</strong> note your cycle in your symptom diary. If you see a pattern, you can plan for it, and it's useful information to take to your GP.</p>
        <h3>3. Menopause</h3>
        <p>Many women search for a link between menopause and eczema, and there's a reasonable explanation for one. Oestrogen helps to keep the skin barrier strong. As levels fall around menopause, skin tends to become drier and its barrier works less well, which can leave it more easily irritated.</p>
        <p>There's very little research looking directly at menopause eczema, so we can't say how common it is. If you'd like to look at your hormones more closely, you can test them with a DUTCH test, a dried urine test you do at home. It measures oestrogen, progesterone, cortisol and the way your body breaks them down. It can't show whether hormones are causing your eczema, but it can add to the overall picture alongside your symptoms and diary.</p>
        <p><strong>What may help:</strong> regular use of a natural, fragrance-free moisturiser, and a varied diet with enough protein, healthy fats and colourful vegetables.</p>
        <h3>4. Winter, heat and sweat</h3>
        <p>Winter eczema is a familiar problem in the UK. A large review found that low humidity and low temperatures weaken the skin barrier and make skin react more to irritants, and that cold, dry weather raises the risk of flare-ups. Going back and forth between cold air outside and dry, heated rooms can be uncomfortable too.</p>
        <p>Heat can also be a problem. Sweat was the second most common itch trigger in the study above, at around 3 in 10 adults.</p>
        <p><strong>What may help:</strong> use your natural moisturiser more often in winter, keep showers short and lukewarm, wear layers you can take off, and rinse off sweat after exercise.</p>
        <h3>5. Soaps, cosmetics and fabrics</h3>
        <p>In a Spanish study of people with moderate to severe eczema, the triggers reported most often were cosmetic products, clothing, dust mites, detergents and soaps, and changes in temperature. Food wasn't in the top five.</p>
        <p><strong>What may help:</strong> choose fragrance-free products, use a soap substitute, wear soft, breathable fabrics such as cotton, and wear gloves for washing up and cleaning. If you think a product is causing a reaction, you can have patch testing done with a qualified practitioner.</p>

        <h2>Can food trigger eczema?</h2>
        <p>For some people, yes. Food allergies and pollen-related food reactions are the best-established examples. I cover these, along with histamine, alcohol and the foods that may support your skin, in my article on the <strong><a href="/eczema-diet-foods-that-support-skin-and-common-triggers/">eczema diet</a></strong>. Here I'll look at the three foods people ask about most.</p>
        <h3>Dairy and eczema</h3>
        <p>Dairy doesn't directly cause eczema, but for some people it can be a trigger. Researchers in Germany studied teenagers and adults whose eczema got worse when they had cow's milk. They found that these people's immune cells reacted more strongly to casein, the main protein in milk, than those of people who had no reaction to milk.</p>
        <p>I see this in my practice too. Some of my clients notice that their skin is calmer when they cut out dairy, especially conventional (non-organic) milk.</p>
        <p>There's some early research on the type of dairy as well. In a Dutch study of more than 2,700 young children, those who had organic dairy products were less likely to have eczema than those who had conventional ones. This shows a link, not proof, and it hasn't been tested properly in adults yet.</p>
        <p>Dairy isn't a trigger for everyone. When 179 teenagers and adults with eczema were tested for cow's milk allergy, it was confirmed in only about 1 in 100. That's why it's worth finding out whether it affects <em>you</em>:</p>
        <ul>
          <li><strong>Try a break from dairy for 4–6 weeks,</strong> starting with conventional milk, and keep up your symptom diary.</li>
          <li><strong>Then bring it back</strong> and see whether your skin changes. Don't do this by yourself if you've ever had swelling, hives or trouble breathing after dairy.</li>
        </ul>
        <h3>Gluten and eczema</h3>
        <p>A study that followed more than 63,000 women in the US found <strong>no link</strong> between how much gluten they ate and their risk of developing eczema.</p>
        <p>Coeliac disease is different. It's uncommon, but it's seen more often in people with eczema: in one large study it affected 0.6% of adults with eczema, compared with 0.3% of adults without it. If you also have ongoing bloating, diarrhoea, tiredness or low iron, ask your GP about a coeliac blood test. <strong>Keep eating gluten until you've been tested</strong>, because cutting it out first can give a false negative result.</p>
        <h3>Sugar and eczema</h3>
        <p>As a nutritional therapist, I don't encourage added sugar, whether or not you have eczema. It gives you energy but very few nutrients, and it often takes the place of the foods your skin needs.</p>
        <p>A growing number of studies also link sugary, highly processed diets with eczema:</p>
        <ul>
          <li><strong>Blood sugar:</strong> in a study of more than 11,000 young adults in Singapore and Malaysia, those whose diets were based on foods that raise blood sugar slowly were less likely to have long-lasting eczema. Eating burgers and fast food often was linked with more severe eczema, while eating more fruit, vegetables and pulses was linked with less eczema.</li>
          <li><strong>Processed foods and fizzy drinks:</strong> in a study of more than 17,000 Korean adults, those who ate the most meat and processed foods, a pattern that included instant noodles and fizzy drinks, were more likely to have eczema.</li>
          <li><strong>Added sugar:</strong> in a UK study of over 5,000 children, 13-year-olds who got more of their calories from added sugar were more likely to have eczema, and the link was stronger for moderate to severe eczema. It wasn't seen at younger ages.</li>
        </ul>
        <p>Salt, which is also high in many processed foods, may play a part too. In a study of more than 215,000 UK adults, those with higher estimated salt intakes were slightly more likely to have eczema.</p>
        <p>These studies show a link, not proof that sugar causes eczema. But there's no nutritional need for added sugar, so cutting down is one of the first changes I'd suggest.</p>
        <p><strong>Simple swaps:</strong></p>
        <ul>
          <li>Fizzy drinks and juice for water, sparkling water with lemon, or herbal tea</li>
          <li>Sugary cereal for porridge with berries, nuts and seeds</li>
          <li>Biscuits and sweets for whole fruit with a handful of nuts (if you're not allergic)</li>
          <li>Flavoured yoghurt for plain yoghurt, dairy or dairy-free, with fresh fruit</li>
        </ul>

        <h2>Do supplements for eczema help?</h2>
        <p>You'll find many lists of the "best supplements for eczema" online, but no single supplement suits everyone. What's right for you depends on your diet, your nutrient levels, your health history and any medicines you take. That's why supplements should be individualised and chosen with advice from a qualified practitioner.</p>
        <p>Here's what the research says:</p>
        <ul>
          <li><strong>Overall:</strong> a Cochrane review of 11 trials found no convincing evidence that the supplements studied helped with eczema. It's from 2012 and didn't cover probiotics. Newer research has been added since, but large, good-quality trials are still needed.</li>
          <li><strong>Omega-3 and eczema:</strong> some small trials of fish oil and DHA (an omega-3 fat) suggest a possible modest benefit. Eating oily fish is a good place to start.</li>
          <li><strong>Vitamin D:</strong> a 2024 review of 11 trials found lower eczema severity scores, on average, in people who took it. It's better to test your level before you start supplementing, so you know the right dose for you.</li>
          <li><strong>Probiotics:</strong> these may help in some cases. Two reviews that looked only at adults found lower eczema severity scores, on average, in those who took probiotics. Another review of 25 trials found that the results depended on the strain, how long it was taken (trials longer than three months showed a benefit) and how severe the eczema was. Not all the research agrees: a large 2018 Cochrane review, mostly of studies in children, found little or no difference in symptoms. So the choice of strain matters, and it's worth getting advice rather than picking one off the shelf.</li>
        </ul>
        <p>Supplements can also interact with medicines, so if you take any, are pregnant or have a health condition, check with your GP or pharmacist as well.</p>

        <h2>How to find your own eczema triggers</h2>
        <ol>
          <li><strong>Keep a simple diary for 4–6 weeks.</strong> Each day, score your itch from 0 to 10 and note your sleep, stress, cycle, the weather, any new products and what you ate.</li>
          <li><strong>Look for patterns that repeat.</strong> One bad day after one food doesn't tell you much. The same reaction three or four times is worth looking into.</li>
          <li><strong>Think about combinations.</strong> Poor sleep, a stressful week and cold weather together may cause a flare-up that none of them would cause alone.</li>
          <li><strong>Change one thing at a time,</strong> so you know what made the difference.</li>
          <li><strong>Don't cut out whole food groups by yourself.</strong> A 2022 review of 10 trials, mostly in young children, found that elimination diets led to only a slight improvement in eczema, which may be too small to matter. Cutting out foods without good reason may also raise the risk of developing a food allergy, and can leave you short of nutrients.</li>
        </ol>

        <h2>How a skin nutritionist can help</h2>
        <p>Finding your eczema triggers can feel like detective work, and it's easier with someone alongside you. In my clinic I work with adults and look at the whole picture: your diet, digestion, nutrient levels, hormones, stress, sleep and lifestyle. Together we build a realistic, balanced plan, without cutting out more than you need to. I always work alongside the care you receive from your GP or dermatologist.</p>
        <p>If you'd like personalised support, I work online with clients across the UK and Europe. <strong><a href="/contact-us/">Book a free 15-minute discovery call</a></strong> to talk about whether nutritional therapy is right for you, or have a look at my <strong><a href="/packages/#eczema-programme">Eczema Nutrition Programme</a></strong>.</p>
        <p className="so-article__signoff"><em>Shany Maksudova</em><br /><em>Nutritional Therapist, DipNT, mANP, GNC registered</em></p>
        <p className="so-article__disclaimer"><strong>Disclaimer:</strong> This article is for general information only and isn't a substitute for medical advice. Eczema is a medical condition, so please keep using any treatments your GP or dermatologist has prescribed, and speak to them before making significant changes to your diet or supplements. If your skin suddenly becomes very painful, blistered or weeping, or you feel unwell with a flare-up, get medical help the same day. Individual results vary.</p>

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

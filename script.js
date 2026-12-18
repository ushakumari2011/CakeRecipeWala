let activeCategory = "all";
let selectedCompare = [];

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const budgetFilter = document.getElementById("budgetFilter");

function renderProducts() {
  const searchText = searchInput.value.toLowerCase();
  const maxBudget = budgetFilter.value;

  const filtered = products.filter(p => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchText) || p.bestFor.toLowerCase().includes(searchText);
    const matchBudget = maxBudget === "all" || p.price <= parseInt(maxBudget);
    return matchCat && matchSearch && matchBudget;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:2rem;">इस फ़िल्टर में कोई प्रोडक्ट नहीं मिला।</p>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="card">
      <img src="${p.image}" alt="${p.name}" class="card-img" loading="lazy" />
      <div class="card-body">
        <div>
          <span class="badge">${p.catLabel}</span>
          <h3>${p.name}</h3>
          <div class="price">~ ₹${p.price}</div>
          <div class="rating">${p.rating} • ${p.bestFor}</div>
          <ul class="specs">
            ${p.specs.map(s => `<li>${s}</li>`).join("")}
          </ul>
        </div>
        <div>
          <div class="compare-row">
            <label class="compare-check">
              <input type="checkbox" ${selectedCompare.includes(p.id) ? "checked" : ""} onchange="toggleCompare(${p.id})" />
              तुलना में जोड़ें
            </label>
            <button class="wa-mini-btn" onclick="shareProduct('${p.name}', ${p.price}, '${p.amzLink}')">शेयर 📲</button>
          </div>
          <div class="actions">
            <a href="${p.amzLink}" target="_blank" rel="nofollow sponsored" class="btn btn-amz">Amazon</a>
            <a href="${p.flpLink}" target="_blank" rel="nofollow sponsored" class="btn btn-flp">Flipkart</a>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

const premixBase = [
  { name: "वनीला या चॉकलेट केक प्रीमिक्स", qty: 180, unit: "g" },
  { name: "पानी (रूम टेम्परेचर)", qty: 95, unit: "ml" },
  { name: "रिफाइंड तेल", qty: 15, unit: "ml" },
  { name: "मिल्क पाउडर", qty: 15, unit: "g" },
  { name: "फ्लेवर एसेंस", qty: 0.5, unit: "चम्मच" },
  { name: "व्हिपिंग क्रीम (ठंडी)", qty: 200, unit: "ml" },
  { name: "शुगर सिरप", qty: 45, unit: "ml" }
];

const decorationBase = [
  { name: "चॉको चिप्स (डार्क या व्हाइट)", qty: 25, unit: "g" },
  { name: "शुगर बॉल्स / एडिबल पर्ल्स", qty: 10, unit: "g" },
  { name: "कलरफुल वरमिसेली / स्प्रिंकल्स", qty: 15, unit: "g" },
  { name: "न्यूट्रल ग्लेज़ जेल (शाइन/ड्रिपिंग)", qty: 20, unit: "g" },
  { name: "एडिबल गोल्डन/सिल्वर डस्ट", qty: 1, unit: "चुटकी" }
];

const recipes = {
  // === CAKES & BROWNIES ===
  chocolate: {
    group: "cake",
    title: "डार्क चॉकलेट / चोको लावा केक",
    bakeInfo: "180°C पर 30–35 मिनट",
    base: [
      { name: "मैदा", qty: 120, unit: "g" },
      { name: "कोको पाउडर", qty: 25, unit: "g" },
      { name: "डार्क कंपाउंड चॉकलेट", qty: 75, unit: "g" },
      { name: "पिसी चीनी", qty: 100, unit: "g" },
      { name: "दही (Curd)", qty: 60, unit: "g" },
      { name: "तेल / मक्खन", qty: 45, unit: "ml" },
      { name: "बेकिंग पाउडर", qty: 0.5, unit: "चम्मच" },
      { name: "बेकिंग सोडा", qty: 0.25, unit: "चम्मच" },
      { name: "वनीला एसेंस", qty: 0.5, unit: "चम्मच" },
      { name: "नमक", qty: 1, unit: "चुटकी" },
      { name: "व्हिपिंग क्रीम (फ्रॉस्टिंग हेतु)", qty: 150, unit: "ml" },
      { name: "शुगर सिरप", qty: 45, unit: "ml" }
    ]
  },
  blackforest: {
    group: "cake",
    title: "ब्लैक फॉरेस्ट केक",
    bakeInfo: "180°C पर 30–35 मिनट",
    base: [
      { name: "मैदा", qty: 115, unit: "g" },
      { name: "कोको पाउडर", qty: 25, unit: "g" },
      { name: "पिसी चीनी", qty: 95, unit: "g" },
      { name: "दही (Curd)", qty: 55, unit: "g" },
      { name: "तेल", qty: 40, unit: "ml" },
      { name: "बेकिंग पाउडर", qty: 0.5, unit: "चम्मच" },
      { name: "बेकिंग सोडा", qty: 0.25, unit: "चम्मच" },
      { name: "वनीला एसेंस", qty: 0.5, unit: "चम्मच" },
      { name: "व्हिपिंग क्रीम", qty: 220, unit: "ml" },
      { name: "चेरी व सिरप", qty: 60, unit: "g" },
      { name: "चॉकलेट शेविंग्स", qty: 40, unit: "g" }
    ]
  },
  truffle: {
    group: "cake",
    title: "चॉकलेट ट्रफल केक",
    bakeInfo: "180°C पर 30–35 मिनट",
    base: [
      { name: "मैदा", qty: 110, unit: "g" },
      { name: "कोको पाउडर", qty: 30, unit: "g" },
      { name: "डार्क चॉकलेट (गनाश हेतु)", qty: 160, unit: "g" },
      { name: "फ्रेश क्रीम (गनाश हेतु)", qty: 100, unit: "ml" },
      { name: "पिसी चीनी", qty: 90, unit: "g" },
      { name: "दही (Curd)", qty: 60, unit: "g" },
      { name: "तेल", qty: 45, unit: "ml" },
      { name: "बेकिंग पाउडर", qty: 0.5, unit: "चम्मच" },
      { name: "बेकिंग सोडा", qty: 0.25, unit: "चम्मच" },
      { name: "वनीला एसेंस", qty: 0.5, unit: "चम्मच" },
      { name: "शुगर सिरप", qty: 40, unit: "ml" }
    ]
  },
  vanilla: {
    group: "cake",
    title: "क्लासिक वनीला स्पंज केक",
    bakeInfo: "180°C पर 30–35 मिनट",
    base: [
      { name: "मैदा", qty: 140, unit: "g" },
      { name: "पिसी चीनी", qty: 100, unit: "g" },
      { name: "दही (Curd)", qty: 65, unit: "g" },
      { name: "दूध", qty: 60, unit: "ml" },
      { name: "तेल / मक्खन", qty: 50, unit: "ml" },
      { name: "बेकिंग पाउडर", qty: 0.5, unit: "चम्मच" },
      { name: "बेकिंग सोडा", qty: 0.25, unit: "चम्मच" },
      { name: "वनीला एसेंस", qty: 0.5, unit: "चम्मच" },
      { name: "व्हिपिंग क्रीम", qty: 180, unit: "ml" },
      { name: "शुगर सिरप", qty: 45, unit: "ml" }
    ]
  },
  custard: {
    group: "cake",
    title: "वनीला कस्टर्ड केक",
    bakeInfo: "180°C पर 30–35 मिनट",
    base: [
      { name: "मैदा", qty: 115, unit: "g" },
      { name: "कस्टर्ड पाउडर", qty: 30, unit: "g" },
      { name: "मिल्क पाउडर", qty: 15, unit: "g" },
      { name: "पिसी चीनी", qty: 95, unit: "g" },
      { name: "दही (Curd)", qty: 60, unit: "g" },
      { name: "दूध", qty: 65, unit: "ml" },
      { name: "तेल / मक्खन", qty: 45, unit: "ml" },
      { name: "बेकिंग पाउडर", qty: 0.5, unit: "चम्मच" },
      { name: "बेकिंग सोडा", qty: 0.25, unit: "चम्मच" },
      { name: "वनीला एसेंस", qty: 0.5, unit: "चम्मच" }
    ]
  },
  redvelvet: {
    group: "cake",
    title: "रेड वेलवेट केक",
    bakeInfo: "175°C पर 30–35 मिनट",
    base: [
      { name: "मैदा", qty: 130, unit: "g" },
      { name: "कोको पाउडर", qty: 10, unit: "g" },
      { name: "पिसी चीनी", qty: 100, unit: "g" },
      { name: "छाछ (Buttermilk)", qty: 95, unit: "ml" },
      { name: "तेल / मक्खन", qty: 50, unit: "ml" },
      { name: "बेकिंग पाउडर", qty: 0.5, unit: "चम्मच" },
      { name: "बेकिंग सोडा", qty: 0.25, unit: "चम्मच" },
      { name: "सफ़ेद सिरका (Vinegar)", qty: 0.5, unit: "चम्मच" },
      { name: "रेड जेल कलर", qty: 0.5, unit: "चम्मच" },
      { name: "क्रीम चीज़ (फ्रॉस्टिंग)", qty: 120, unit: "g" },
      { name: "व्हिपिंग क्रीम", qty: 150, unit: "ml" }
    ]
  },
  butterscotch: {
    group: "cake",
    title: "बटरस्कॉच केक",
    bakeInfo: "180°C पर 30–35 मिनट",
    base: [
      { name: "मैदा", qty: 130, unit: "g" },
      { name: "ब्राउन शुगर / चीनी", qty: 95, unit: "g" },
      { name: "दही (Curd)", qty: 60, unit: "g" },
      { name: "तेल / मक्खन", qty: 50, unit: "ml" },
      { name: "बेकिंग पाउडर", qty: 0.5, unit: "चम्मच" },
      { name: "बेकिंग सोडा", qty: 0.25, unit: "चम्मच" },
      { name: "बटरस्कॉच एसेंस", qty: 0.5, unit: "चम्मच" },
      { name: "बटरस्कॉच क्रंच", qty: 45, unit: "g" },
      { name: "व्हिपिंग क्रीम", qty: 200, unit: "ml" },
      { name: "शुगर सिरप / कैरेमल सॉस", qty: 45, unit: "ml" }
    ]
  },
  pineapple: {
    group: "cake",
    title: "पाइनएप्पल केक",
    bakeInfo: "180°C पर 30–35 मिनट",
    base: [
      { name: "मैदा", qty: 130, unit: "g" },
      { name: "पिसी चीनी", qty: 95, unit: "g" },
      { name: "दही (Curd)", qty: 60, unit: "g" },
      { name: "तेल", qty: 45, unit: "ml" },
      { name: "बेकिंग पाउडर", qty: 0.5, unit: "चम्मच" },
      { name: "बेकिंग सोडा", qty: 0.25, unit: "चम्मच" },
      { name: "पाइनएप्पल क्रश", qty: 65, unit: "g" },
      { name: "पाइनएप्पल एसेंस", qty: 0.5, unit: "चम्मच" },
      { name: "व्हिपिंग क्रीम", qty: 200, unit: "ml" },
      { name: "पाइनएप्पल / शुगर सिरप", qty: 50, unit: "ml" }
    ]
  },
  ragi: {
    group: "cake",
    title: "हेल्दी रागी चॉकलेट केक",
    bakeInfo: "180°C पर 30–35 मिनट",
    base: [
      { name: "रागी का आटा", qty: 125, unit: "g" },
      { name: "कोको पाउडर", qty: 25, unit: "g" },
      { name: "गुड़ पाउडर / चीनी", qty: 95, unit: "g" },
      { name: "दही (Curd)", qty: 70, unit: "g" },
      { name: "डार्क चॉकलेट", qty: 60, unit: "g" },
      { name: "तेल / घी", qty: 45, unit: "ml" },
      { name: "बेकिंग पाउडर", qty: 0.5, unit: "चम्मच" },
      { name: "बेकिंग सोडा", qty: 0.25, unit: "चम्मच" },
      { name: "वनीला एसेंस", qty: 0.5, unit: "चम्मच" }
    ]
  },
  sooji: {
    group: "cake",
    title: "सूजी (रवा) केक",
    bakeInfo: "180°C पर 35–40 मिनट",
    base: [
      { name: "बारीक सूजी", qty: 130, unit: "g" },
      { name: "पिसी चीनी", qty: 90, unit: "g" },
      { name: "दही (Curd)", qty: 75, unit: "g" },
      { name: "दूध", qty: 70, unit: "ml" },
      { name: "तेल / मक्खन", qty: 45, unit: "ml" },
      { name: "बेकिंग पाउडर", qty: 0.5, unit: "चम्मच" },
      { name: "बेकिंग सोडा", qty: 0.25, unit: "चम्मच" },
      { name: "इलायची पाउडर", qty: 0.25, unit: "चम्मच" }
    ]
  },
  fruitcake: {
    group: "cake",
    title: "ड्राई फ्रूट / टूटी-फ्रूटी केक",
    bakeInfo: "170°C पर 40–45 मिनट",
    base: [
      { name: "मैदा", qty: 135, unit: "g" },
      { name: "मिक्स ड्राई फ्रूट्स व टूटी-फ्रूटी", qty: 110, unit: "g" },
      { name: "संतरे का जूस", qty: 65, unit: "ml" },
      { name: "ब्राउन शुगर / चीनी", qty: 95, unit: "g" },
      { name: "मक्खन / तेल", qty: 55, unit: "ml" },
      { name: "बेकिंग पाउडर", qty: 0.5, unit: "चम्मच" },
      { name: "बेकिंग सोडा", qty: 0.25, unit: "चम्मच" },
      { name: "दालचीनी व जायफल पाउडर", qty: 0.25, unit: "चम्मच" }
    ]
  },
  fudgy_brownie: {
    group: "cake",
    title: "फ़जी डार्क चॉकलेट ब्राउनी",
    bakeInfo: "175°C पर 25–28 मिनट",
    base: [
      { name: "डार्क कंपाउंड चॉकलेट", qty: 120, unit: "g" },
      { name: "मक्खन", qty: 65, unit: "g" },
      { name: "मैदा", qty: 90, unit: "g" },
      { name: "कोको पाउडर", qty: 20, unit: "g" },
      { name: "पिसी चीनी", qty: 95, unit: "g" },
      { name: "कंडेन्स्ड मिल्क / दही", qty: 80, unit: "g" },
      { name: "बेकिंग पाउडर", qty: 0.25, unit: "चम्मच" },
      { name: "वनीला एसेंस", qty: 0.5, unit: "चम्मच" }
    ],
    steps: [
      "चॉकलेट और मक्खन को डबल बॉयलर पर पिघलाएं।",
      "इसमें चीनी और कंडेन्स्ड मिल्क मिलाएं, फिर मैदा, कोको पाउडर और बेकिंग पाउडर डालकर गाढ़ा बैटर बनाएं।",
      "बटर पेपर लगे चौकोर टिन में 25–28 मिनट बेक करें (ओवरबेक न करें)।"
    ]
  },
  walnut_brownie: {
    group: "cake",
    title: "वॉलनट (अखरोट) ब्राउनी",
    bakeInfo: "175°C पर 25–28 मिनट",
    base: [
      { name: "डार्क चॉकलेट", qty: 110, unit: "g" },
      { name: "मक्खन", qty: 65, unit: "g" },
      { name: "मैदा", qty: 95, unit: "g" },
      { name: "कोको पाउडर", qty: 20, unit: "g" },
      { name: "चीनी", qty: 95, unit: "g" },
      { name: "बेकिंग पाउडर", qty: 0.25, unit: "चम्मच" },
      { name: "कटे अखरोट (Walnuts)", qty: 45, unit: "g" }
    ],
    steps: [
      "ब्राउनी का बैटर तैयार करके आधे अखरोट अंदर और आधे ऊपर फैलाएं।",
      "175°C पर 25–28 मिनट बेक करके ठंडा होने पर पीस काटें।"
    ]
  },

  // === BREADS & BUNS ===
  white_bread: {
    group: "bread",
    title: "क्लासिक सफ़ेद ब्रेड लोफ",
    bakeInfo: "190°C पर 25–30 मिनट (प्री-हीट OTG)",
    base: [
      { name: "मैदा", qty: 250, unit: "g" },
      { name: "गुनगुना पानी + दूध", qty: 165, unit: "ml" },
      { name: "इंस्टेंट ड्राई यीस्ट", qty: 1, unit: "चम्मच" },
      { name: "चीनी", qty: 1.5, unit: "चम्मच" },
      { name: "नमक", qty: 0.5, unit: "चम्मच" },
      { name: "मक्खन / तेल", qty: 25, unit: "ml" }
    ],
    steps: [
      "गुनगुने पानी/दूध में चीनी और यीस्ट मिलाकर 10 मिनट झाग उठने दें।",
      "मैदा, नमक और यीस्ट का घोल मिलाकर 8–10 मिनट नरम आटा गूँधें और मक्खन मिलाकर स्मूद करें।",
      "ढककर 1 घंटे के लिए दोगुना फूलने दें, फिर पंच करके लोफ टिन में आकार दें।",
      "दोबारा 30 मिनट फूलने दें, ऊपर दूध ब्रश करें और 190°C पर 25–30 मिनट बेक करें।"
    ]
  },
  brown_bread: {
    group: "bread",
    title: "हेल्दी ब्राउन / गेहूँ ब्रेड",
    bakeInfo: "190°C पर 28–32 मिनट",
    base: [
      { name: "गेहूँ का आटा", qty: 200, unit: "g" },
      { name: "मैदा (अच्छे स्पंज हेतु)", qty: 50, unit: "g" },
      { name: "गुनगुना पानी", qty: 175, unit: "ml" },
      { name: "इंस्टेंट ड्राई यीस्ट", qty: 1, unit: "चम्मच" },
      { name: "शहद / गुड़ पाउडर", qty: 1.5, unit: "चम्मच" },
      { name: "नमक", qty: 0.5, unit: "चम्मच" },
      { name: "ऑलिव ऑयल / मक्खन", qty: 25, unit: "ml" }
    ],
    steps: [
      "गुनगुने पानी में शहद और यीस्ट घोलकर 10 मिनट छोड़ दें।",
      "गेहूँ का आटा, मैदा और नमक मिलाकर 10 मिनट अच्छे से गूँधें।",
      "1 घंटे फूलने दें, फिर लोफ का आकार देकर टिन में 30 मिनट दोबारा राइज़ होने दें और बेक करें।"
    ]
  },
  garlic_bread: {
    group: "bread",
    title: "चीज़ी गार्लिक ब्रेड लोफ",
    bakeInfo: "190°C पर 20–22 मिनट",
    base: [
      { name: "मैदा", qty: 200, unit: "g" },
      { name: "गुनगुना दूध", qty: 130, unit: "ml" },
      { name: "इंस्टेंट ड्राई यीस्ट", qty: 1, unit: "चम्मच" },
      { name: "बारीक कटा लहसुन", qty: 1.5, unit: "चम्मच" },
      { name: "पिघला मक्खन (हर्ब्स सहित)", qty: 40, unit: "g" },
      { name: "मोज़रेला चीज़", qty: 100, unit: "g" }
    ],
    steps: [
      "सॉफ्ट डो गूँधकर 1 घंटे फूलने दें।",
      "बेलकर उस पर गार्लिक बटर, ऑरेगैनो, चिली फ्लेक्स और चीज़ फैलाएं व फोल्ड करके ऊपर हल्के कट लगाएं।",
      "190°C पर 20–22 मिनट सुनहरा होने तक बेक करें।"
    ]
  },
  burger_bun: {
    group: "bread",
    title: "सॉफ्ट बर्गर बन",
    bakeInfo: "190°C पर 18–20 मिनट",
    base: [
      { name: "मैदा", qty: 250, unit: "g" },
      { name: "गुनगुना दूध", qty: 150, unit: "ml" },
      { name: "इंस्टेंट ड्राई यीस्ट", qty: 1, unit: "चम्मच" },
      { name: "चीनी", qty: 1.5, unit: "चम्मच" },
      { name: "नमक", qty: 0.5, unit: "चम्मच" },
      { name: "मक्खन", qty: 30, unit: "g" },
      { name: "सफ़ेद तिल", qty: 1, unit: "चम्मच" }
    ],
    steps: [
      "आटा गूँधकर 1 घंटे फूलने दें, फिर बराबर गोल लोइयाँ (बर्गर साइज) बनाकर बेकिंग ट्रे में रखें।",
      "30 मिनट दोबारा फूलने दें, दूध ब्रश करके ऊपर सफ़ेद तिल छिड़कें और बेक करें।",
      "निकलते ही गर्म बन पर हल्का मक्खन लगाएं ताकि वे बहुत सॉफ्ट रहें।"
    ]
  },
  ladi_pav: {
    group: "bread",
    title: "बेकरी लादी पाँव",
    bakeInfo: "190°C पर 18–22 मिनट",
    base: [
      { name: "मैदा", qty: 250, unit: "g" },
      { name: "गुनगुना दूध", qty: 155, unit: "ml" },
      { name: "इंस्टेंट ड्राई यीस्ट", qty: 1, unit: "चम्मच" },
      { name: "चीनी", qty: 1.5, unit: "चम्मच" },
      { name: "मक्खन", qty: 25, unit: "g" }
    ],
    steps: [
      "आटे को 1 घंटे प्रूफ करने के बाद 9 बराबर बॉल्स बनाकर ग्रीस की हुई चौकोर ट्रे में पास-पास रखें।",
      "30 मिनट दोबारा फूलने दें, दूध ब्रश करें और 190°C पर गोल्डन होने तक बेक करें।"
    ]
  },

  // === COOKIES ===
  butter_cookies: {
    group: "cookie",
    title: "बटर / चोको चिप कुकीज़",
    bakeInfo: "170°C पर 12–15 मिनट",
    base: [
      { name: "मैदा", qty: 120, unit: "g" },
      { name: "मक्खन (सॉफ्ट)", qty: 65, unit: "g" },
      { name: "पिसी चीनी / ब्राउन शुगर", qty: 60, unit: "g" },
      { name: "बेकिंग पाउडर", qty: 0.25, unit: "चम्मच" },
      { name: "बेकिंग सोडा", qty: 0.1, unit: "चम्मच" },
      { name: "वनीला एसेंस", qty: 0.5, unit: "चम्मच" },
      { name: "चॉको चिप्स", qty: 40, unit: "g" }
    ],
    steps: [
      "मक्खन और चीनी को क्रीमी होने तक फेंटें, फिर वनीला एसेंस मिलाएं।",
      "मैदा, बेकिंग पाउडर, बेकिंग सोडा और चॉको चिप्स डालकर हल्के हाथ से डो जोड़ें और 15 मिनट फ्रिज में रखें।",
      "छोटे गोल आकार देकर बटर पेपर पर थोड़ी दूरी पर रखें और 12–15 मिनट बेक करें।"
    ]
  },
  nankhatai: {
    group: "cookie",
    title: "देसी नानखटाई कुकीज़",
    bakeInfo: "160°C पर 15–18 मिनट",
    base: [
      { name: "मैदा", qty: 100, unit: "g" },
      { name: "बेसन", qty: 30, unit: "g" },
      { name: "बारीक सूजी", qty: 15, unit: "g" },
      { name: "देसी घी (हल्का जमा हुआ)", qty: 65, unit: "g" },
      { name: "पिसी चीनी", qty: 70, unit: "g" },
      { name: "बेकिंग पाउडर", qty: 0.25, unit: "चम्मच" },
      { name: "इलायची पाउडर", qty: 0.25, unit: "चम्मच" }
    ],
    steps: [
      "घी और चीनी को फेंटकर हल्का फ्लफी बनाएं।",
      "मैदा, बेसन, सूजी, बेकिंग पाउडर और इलायची छानकर मिलाएं और डो तैयार करें।",
      "छोटे पेड़े बनाकर ऊपर पिस्ता/बादाम लगाएं और 160°C पर हल्का सुनहरा बेक करें।"
    ]
  },

  // === HOMEMADE CHOCOLATE ===
  dark_choco: {
    group: "choco",
    title: "डार्क व ड्राई फ्रूट चॉकलेट बार",
    bakeInfo: "ओवन की ज़रूरत नहीं — फ्रिज में 30–40 मिनट सेट करें",
    base: [
      { name: "डार्क कंपाउंड चॉकलेट", qty: 200, unit: "g" },
      { name: "भुने बादाम, काजू व पिस्ता", qty: 50, unit: "g" },
      { name: "किशमिश / क्रैनबेरी (वैकल्पिक)", qty: 20, unit: "g" },
      { name: "मक्खन / कोकोआ बटर (शाइन हेतु)", qty: 0.5, unit: "चम्मच" }
    ],
    steps: [
      "डार्क चॉकलेट को बारीक काटकर डबल बॉयलर (गर्म पानी के ऊपर बाउल) में पिघला लें।",
      "चॉकलेट पूरी तरह स्मूद होने पर उसमें भुने ड्राई फ्रूट्स मिलाएं।",
      "सिलिकॉन चॉकलेट मोल्ड में भरकर हल्का टैप करें ताकि एयर बबल्स निकल जाएं।",
      "30–40 मिनट फ्रिज में सेट होने दें, फिर मोल्ड से आसानी से निकालकर रैप करें।"
    ]
  },
  milk_choco: {
    group: "choco",
    title: "मिल्क / नटी चॉकलेट बाइट्स",
    bakeInfo: "ओवन की ज़रूरत नहीं — फ्रिज में 30–40 मिनट सेट करें",
    base: [
      { name: "मिल्क कंपाउंड चॉकलेट", qty: 180, unit: "g" },
      { name: "डार्क कंपाउंड (हल्के रिच स्वाद हेतु)", qty: 30, unit: "g" },
      { name: "भुने हेज़लनट / मूंगफली / बादाम", qty: 45, unit: "g" },
      { name: "कलरफुल स्प्रिंकल्स (गार्निश हेतु)", qty: 10, unit: "g" }
    ],
    steps: [
      "मिल्क और डार्क कंपाउंड चॉकलेट को एक साथ डबल बॉयलर पर पिघलाएं।",
      "सिलिकॉन मोल्ड में पहले थोड़े स्प्रिंकल्स और भुने नट्स डालें, फिर पिघली चॉकलेट भर दें।",
      "फ्रिज में 30–40 मिनट सेट करके सर्व या पैक करें।"
    ]
  }
};

const processGuides = [
  {
    step: "1. बैटर / आटा तैयार करना",
    desc: "केक के लिए हल्के हाथ से कट एंड फोल्ड विधि से बैटर बनाएं; ब्रेड/बन के लिए यीस्ट वाला आटा 8–10 मिनट अच्छे से गूँधें।",
    img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400",
    videoUrl: "https://www.youtube.com/results?search_query=cake+bread+dough+making+hindi"
  },
  {
    step: "2. बेकिंग या चॉकलेट सेट करना",
    desc: "प्री-हीट OTG या कुकर में तय तापमान पर बेक करें। चॉकलेट के लिए डबल बॉयलर पर पिघलाकर मोल्ड में फ्रिज में सेट करें।",
    img: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=400",
    videoUrl: "https://www.youtube.com/results?search_query=otg+baking+and+homemade+chocolate+hindi"
  },
  {
    step: "3. व्हिपिंग क्रीम व आइसिंग (केक के लिए)",
    desc: "चिल्ड व्हिपिंग क्रीम से Stiff Peaks बनाएं, लेयरिंग करके टर्नटेबल पर स्मूद फिनिश दें और शुगर बॉल्स/चॉको चिप्स से सजाएं।",
    img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400",
    videoUrl: "https://www.youtube.com/results?search_query=cake+icing+whipping+cream+decoration+hindi"
  }
];

function switchCalcTab(tabName, btnEl) {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".calc-panel").forEach(p => p.classList.remove("active"));
  btnEl.classList.add("active");
  document.getElementById("tab-" + tabName).classList.add("active");
  document.getElementById("calcResult").style.display = "none";
}

function runCalculator(category) {
  let weight = 0.5;
  let type = "";
  let method = "scratch";

  if (category === "cake") {
    weight = parseFloat(document.getElementById("cakeWeight").value);
    type = document.getElementById("cakeType").value;
    method = document.getElementById("cakeMethod").value;
  } else if (category === "bread") {
    weight = parseFloat(document.getElementById("breadWeight").value);
    type = document.getElementById("breadType").value;
  } else if (category === "cookie") {
    weight = parseFloat(document.getElementById("cookieWeight").value);
    type = document.getElementById("cookieType").value;
  } else if (category === "choco") {
    weight = parseFloat(document.getElementById("chocoWeight").value);
    type = document.getElementById("chocoType").value;
  }

  const recipe = recipes[type];
  const resultDiv = document.getElementById("calcResult");
  if (!recipe) return;

  const factor = weight * 2;
  const isPureCake = category === "cake" && !type.includes("brownie");
  const chosenList = (isPureCake && method === "premix") ? premixBase : recipe.base;
  const label = isPureCake ? (method === "premix" ? " (प्रीमिक्स विधि)" : " (स्क्रैच विधि)") : "";

  const listHTML = chosenList.map(item => {
    const rawVal = item.qty * factor;
    const formattedVal = item.unit === "चम्मच" || item.unit === "चुटकी" ? rawVal.toFixed(1) : Math.round(rawVal);
    return `<li>${item.name}: <strong>${formattedVal} ${item.unit}</strong></li>`;
  }).join("");

  let decorHTML = "";
  if (isPureCake) {
    const decorItems = decorationBase.map(d => {
      const val = d.unit === "चुटकी" ? d.qty : Math.round(d.qty * factor);
      return `<li>${d.name}: <strong>${val} ${d.unit}</strong></li>`;
    }).join("");
    decorHTML = `
      <div style="margin-top:14px; padding-top:10px; border-top:1px dashed #d8b4fe;">
        <strong style="color:#6b21a8;">✨ डेकोरेशन आइटम्स (चॉको चिप्स, शुगर बॉल्स आदि):</strong>
        <ul style="margin-top:6px;">${decorItems}</ul>
        <p style="font-size:0.84rem; color:#4b5563; margin-top:6px;">
          <strong>कैसे लगाएं:</strong> व्हिपिंग क्रीम की आइसिंग के तुरंत बाद हल्की गीली क्रीम पर शुगर बॉल्स व स्प्रिंकल्स डालें। चॉको चिप्स को बैटर में डालने से पहले 1 चम्मच मैदा में लपेट लें ताकि वे नीचे न बैठें।
        </p>
      </div>
    `;
  }

  let stepsHTML = "";
  if (recipe.steps && recipe.steps.length > 0) {
    stepsHTML = `
      <div style="margin-top:14px; padding-top:10px; border-top:1px dashed #d8b4fe;">
        <strong style="color:#6b21a8;">👨‍🍳 बनाने की स्टेप-बाय-स्टेप विधि:</strong>
        <ol style="margin-top:6px; padding-left:18px; font-size:0.9rem; color:#374151;">
          ${recipe.steps.map(s => `<li style="background:none; border:none; padding:3px 0;">${s}</li>`).join("")}
        </ol>
      </div>
    `;
  }

  const visualGuidesHTML = processGuides.map(g => `
    <div style="display:flex; gap:12px; align-items:center; background:white; border:1px solid #e9d5ff; border-radius:10px; padding:10px; margin-top:10px; flex-wrap:wrap;">
      <img src="${g.img}" alt="${g.step}" style="width:90px; height:68px; object-fit:cover; border-radius:8px;" />
      <div style="flex:1; min-width:200px;">
        <strong style="color:#6b21a8; font-size:0.92rem;">${g.step}</strong>
        <p style="font-size:0.83rem; color:#4b5563; margin:2px 0 6px;">${g.desc}</p>
        <a href="${g.videoUrl}" target="_blank" rel="nofollow" style="display:inline-block; background:#ef4444; color:white; text-decoration:none; font-size:0.78rem; font-weight:600; padding:4px 10px; border-radius:5px;">▶ वीडियो देखें</a>
      </div>
    </div>
  `).join("");

  resultDiv.style.display = "block";
  resultDiv.innerHTML = `
    <div style="margin-bottom:10px;">
      <strong style="font-size:1.05rem; color:#86198f;">${recipe.title}${label}</strong>
      <div style="font-size:0.88rem; color:#4b5563; margin-top:4px;">⏱️ <strong>तापमान व समय:</strong> ${recipe.bakeInfo}</div>
    </div>
    <ul>${listHTML}</ul>
    ${decorHTML}
    ${stepsHTML}
    <div style="margin-top:16px; padding-top:12px; border-top:1px dashed #d8b4fe;">
      <strong style="color:#6b21a8;">📸 विज़ुअल फोटो और वीडियो प्रोसेस:</strong>
      ${visualGuidesHTML}
    </div>
  `;
}

function shareWebsite() {
  const url = window.location.href;
  const text = "केक, ब्रेड, कुकीज़, ब्राउनी और चॉकलेट बनाने के 4 स्मार्ट कैलकुलेटर और टूल्स देखें BakeSmart India पर: " + url;
  window.open("https://api.whatsapp.com/send?text=" + encodeURIComponent(text), "_blank");
}

function shareProduct(name, price, link) {
  const text = `देखो यह बेहतरीन बेकिंग प्रोडक्ट: ${name} (~₹${price})\nयहाँ देखें: ${link}`;
  window.open("https://api.whatsapp.com/send?text=" + encodeURIComponent(text), "_blank");
}

function toggleCompare(id) {
  if (selectedCompare.includes(id)) {
    selectedCompare = selectedCompare.filter(item => item !== id);
  } else {
    if (selectedCompare.length >= 3) {
      alert("आप एक बार में अधिकतम 3 प्रोडक्ट्स की तुलना कर सकते हैं।");
      renderProducts();
      return;
    }
    selectedCompare.push(id);
  }
  updateCompareBar();
}

function updateCompareBar() {
  const bar = document.getElementById("compareBar");
  const countText = document.getElementById("compareCount");
  if (selectedCompare.length > 0) {
    bar.style.display = "flex";
    countText.textContent = `${selectedCompare.length} प्रोडक्ट तुलना के लिए चुने गए`;
  } else {
    bar.style.display = "none";
    document.getElementById("compareSection").style.display = "none";
  }
}

function showCompareTable() {
  const items = products.filter(p => selectedCompare.includes(p.id));
  document.getElementById("compareTableContainer").innerHTML = `
    <table>
      <tr><th>फीचर</th>${items.map(i => `<td><strong>${i.name}</strong></td>`).join("")}</tr>
      <tr><th>अनुमानित कीमत</th>${items.map(i => `<td>₹${i.price}</td>`).join("")}</tr>
      <tr><th>कैटेगरी</th>${items.map(i => `<td>${i.catLabel}</td>`).join("")}</tr>
      <tr><th>सबसे अच्छा किसके लिए</th>${items.map(i => `<td>${i.bestFor}</td>`).join("")}</tr>
      <tr><th>खासियतें</th>${items.map(i => `<td>${i.specs.join("<br>")}</td>`).join("")}</tr>
      <tr><th>खरीदें</th>${items.map(i => `<td><a href="${i.amzLink}" target="_blank" style="color:#d97706;font-weight:bold;">Amazon</a> | <a href="${i.flpLink}" target="_blank" style="color:#2563eb;font-weight:bold;">Flipkart</a></td>`).join("")}</tr>
    </table>
  `;
  const sec = document.getElementById("compareSection");
  sec.style.display = "block";
  sec.scrollIntoView({ behavior: "smooth" });
}

function clearCompare() {
  selectedCompare = [];
  updateCompareBar();
  renderProducts();
}

const modalData = {
  about: {
    title: "About Us (हमारे बारे में)",
    body: "BakeSmart India एक स्वतंत्र वेब प्लेटफॉर्म है जो घर पर केक, ब्रेड, कुकीज़ और चॉकलेट बनाने वाले लोगों को सटीक माप और सही टूल्स चुनने में मदद करता है।"
  },
  contact: {
    title: "Contact Us (संपर्क करें)",
    body: "किसी भी सुझाव या सहयोग के लिए हमें ईमेल करें: <strong>contact@YOUR_DOMAIN.com</strong>"
  },
  privacy: {
    title: "Privacy Policy",
    body: "हम यूज़र्स का कोई भी व्यक्तिगत डेटा स्टोर नहीं करते हैं। विज्ञापन (जैसे Google AdSense) बेहतर अनुभव के लिए कुकीज़ का उपयोग कर सकते हैं।"
  },
  disclaimer: {
    title: "Affiliate Disclaimer",
    body: "As an Amazon Associate I earn from qualifying purchases. इस साइट पर दिए गए कुछ लिंक एफिलिएट लिंक हो सकते हैं। खरीदारी पर आपको कोई अतिरिक्त शुल्क नहीं देना होता।"
  }
};

function openInfoModal(type) {
  document.getElementById("modalTitle").textContent = modalData[type].title;
  document.getElementById("modalBody").innerHTML = modalData[type].body;
  document.getElementById("infoModal").style.display = "flex";
}

function closeInfoModal() {
  document.getElementById("infoModal").style.display = "none";
}

document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.cat;
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);
budgetFilter.addEventListener("change", renderProducts);
renderProducts();
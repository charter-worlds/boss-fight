<p align="center">
  <a href="README.ja.md">日本語</a> | <a href="README.zh.md">中文</a> | <a href="README.es.md">Español</a> | <a href="README.fr.md">Français</a> | <a href="README.md">English</a> | <a href="README.it.md">Italiano</a> | <a href="README.pt-BR.md">Português (BR)</a>
</p>

<p align="center"><img src="https://raw.githubusercontent.com/mcp-tool-shop-org/brand/main/logos/boss-fight/readme.png" alt="Boss Fight" width="400"></p>

<p align="center">
  <a href="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml"><img src="https://github.com/charter-worlds/boss-fight/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://codecov.io/gh/charter-worlds/boss-fight"><img src="https://codecov.io/gh/charter-worlds/boss-fight/branch/main/graph/badge.svg" alt="Coverage"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT"></a>
  <a href="https://charter-worlds.github.io/boss-fight/"><img src="https://img.shields.io/badge/lab-play-995022" alt="Play Boss Fight"></a>
</p>

# बॉस फाइट

भूमि पर होने वाली मुठभेड़ों और जहाजों के बीच होने वाली लड़ाइयों के लिए एक बारी-आधारित रणनीति उपकरण। एक स्थिति चुनें, एक तथ्य बदलें और परिणामी बदलावों की तुलना करें।

[अपने ब्राउज़र में खेलें](https://charter-worlds.github.io/boss-fight/play/) · [मार्गदर्शिका](https://charter-worlds.github.io/boss-fight/handbook/) · [GitHub रिलीज़](https://github.com/charter-worlds/boss-fight/releases)

## दो मुठभेड़

- **लॉकहौस।** एक इंजीनियर को आग की चपेट में आने वाले एक बाढ़ नियंत्रण द्वार के पार सुरक्षित रूप से ले जाएं। ढाल केवल तभी काम करता है जब दोनों व्यक्ति एक साथ चलें। आवरण को स्थानांतरित करें और फिर से पार करने का प्रयास करें।
- **अंतिम टो।** एक बचाव नाव को एक बंद होते हुए द्वार से गुजारें। दोनों कप्तान गुप्त रूप से आदेशों की योजना बनाते हैं। टो को काटकर, उस नाव को बचाया जा सकता है, लेकिन इससे डिलीवरी में देरी हो सकती है।

## त्वरित शुरुआत

विंडोज या लिनक्स पर Node.js 22.12 या उससे नए संस्करण का उपयोग करें। टूलकिट स्थापित करें और तीन क्रमों को चलाएं। दूसरा कमांड रिकॉर्ड को वापस पढ़ता है और हर मोड़ की जांच करता है।

```sh
npm install @charter-worlds/boss-fight
npx boss-fight play ground engineer guard lift | npx boss-fight replay
npx boss-fight analyze ship
```

ऑफ़लाइन खेलने के लिए `node_modules/@charter-worlds/boss-fight/dist/boss-fight.html` को ब्राउज़र में खोलें। पूर्वावलोकन के लिए एक क्रम का चयन करें, फिर उसे सहेजें। बाद में निरीक्षण के लिए एक रीप्ले सहेजें। विश्लेषण खोलने से समाधान सामने आते हैं।

## उपकरण

चार वर्कस्पेस एक JavaScript एंट्री पॉइंट साझा करते हैं। बदलावों को चलाने और रीप्ले करने के लिए मुख्य उपकरण का उपयोग करें, कानूनी कार्यों को परिभाषित करने के लिए भूमि और जहाज के नियमों का उपयोग करें, और एक निश्चित प्रतिद्वंद्वी के खिलाफ विकल्पों की गणना करने के लिए बेंच का उपयोग करें। गणना इस नियम सेट और प्रतिद्वंद्वी का वर्णन करती है। मानव कठिनाई के लिए अभी भी परीक्षण की आवश्यकता है।

```js
import { match, ship } from '@charter-worlds/boss-fight'

const duel = match(ship, { gap: 2 })
console.log(duel.options())
console.log(duel.commit('fire'))
```

[डिजाइन नोट्स](docs/design.md) · [परीक्षण](CONTRIBUTING.md) · [परिवर्तन](CHANGELOG.md)

## सुरक्षा और खतरे का मॉडल

ब्राउज़र केवल आपके द्वारा चुने गए रीप्ले को पढ़ता है और अनुरोध पर एक फ़ाइल डाउनलोड करता है। CLI तर्क, मानक इनपुट और इसके पैकेज संस्करण को पढ़ता है। खेलने के लिए किसी खाते, नेटवर्क एक्सेस या उन्नत अनुमतियों की आवश्यकता नहीं होती है। कोई टेलीमेट्री नहीं। रीप्ले में सार्वजनिक गेम स्थिति और आदेश होते हैं। उनमें निजी जानकारी न रखें। [सुरक्षा](SECURITY.md) देखें।

<p align="center">Built by <a href="https://mcp-tool-shop.github.io/">MCP Tool Shop</a></p>

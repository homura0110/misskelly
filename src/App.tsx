/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from "react";
import { 
  Search, 
  X, 
  Heart, 
  ArrowUpDown, 
  Eye
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Analytics } from '@vercel/analytics/react';

// Product Interface
interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  intro: string;
  vendor: string;
  image: string;
  story: string;
  specs: string;
  stars: number;
  reviewsCount: number;
}

// 8 Curated Luxury Cosmetics Products
const PRODUCTS_DATA: Product[] = [
  
  {
    id: "MK-10m48",
    name: "抗炎殺菌祛痘藥膏",
    category: "保養",
    price: 350,
    unit: "條",
    intro: "韓國女生人手一條的抗痘神器就是它!針對紅腫型痘痘、粉刺使用,可以幫助撫平肌膚、保持滑嫩膚觸,且質地輕盈好吸收,溫和配方對敏感肌也非常友善",
    vendor: "Acnon Cream",
    image: "/images/抗炎殺菌祛痘藥膏.jpg",
    story: "可用於面部皮疹、發紅痘痘、閉口、粉刺能有效抑制痘痘細菌生長與治療方法配方成份能抗菌抗炎 含有分解細菌脂肪的酵素針對剛長出的痘痘、紅腫膿包、發炎痘痘而且有兩大成分能夠夠雙重抵抗痘痘異丙醇抗菌、能夠凝固蛋白質、消除痘痘丙酸桿菌布洛芬抑制痘痘細菌、具有抗炎功效無抗生素成分晚上洗好臉後睡前塗膜。",
    specs: "規格：容量13g ",
    stars: 4.9,
    reviewsCount: 165
  },
  {
    id: "MK-NEW34",
    name: "膠原蛋白保濕提亮化妝水 ",
    category: "保養",
    price: 380,
    unit: "/罐",
    intro: "玫瑰金瓶的補水效能比之前好三倍豐沛膠原滋潤+改善膚色暗沉",
    vendor: " Labiotte CollagenEssence ",
    image: "/images/膠原蛋白保濕提亮化妝水.jpg",
    story: "1.急救濕敷,化妝棉當補水面膜敷好敷滿2.清潔肌膚去角質,倒再化妝棉上擦拭肌膚3.放在噴霧罐哩,當保濕噴霧使用4.7次爽膚水護膚法:1~2次使用化妝棉擦拭臉部徹底清潔肌膚表面3~5次使用手輕拍臉部吸收加強再加強的7道工序讓肌膚吸飽吸滿精華水分不流失~",
    specs: " 規格：500ml",
    stars: 4.9,
    reviewsCount: 245,
  },
  {
    id: "MK-10m47",
    name: "黑盒水光針極致煥顏面膜",
    category: "保養",
    price: 280,
    unit: "/盒（5片）",
    intro: "主打與醫美診所施打的麗珠蘭黑盒水光針含有同源核心成分，被稱為無痛版麗珠蘭水光針，專為醫美術後修復與深層抗老設計。",
    vendor: "Rejuran",
    image: "/images/麗珠蘭黑盒面膜.jpeg",
    story: "深層補水鎖水：含有高濃度的多核苷酸（PN/PDRN）成分，具備3D多孔性結構，能有效提高肌膚的鎖水與保濕能力 醫美級術後修復：精華液高達 27ml，內含最高濃度 c-PDRN®（3,000ppm）、積雪草與菸鹼醯胺，能加速皮膚新陳代謝、促進膠原蛋白新生，並強化肌膚屏障延緩肌膚老化：改善皮膚鬆弛、增加彈性與緊實度，並有助於收縮毛孔、穩定膚況。",
    specs: "規格：5片/盒 ",
    stars: 4.9,
    reviewsCount: 165
  },
  {
    id: "MK-10m46",
    name: "天然專利蘋果多酚髮尾油",
    category: "保養",
    price: 370,
    unit: "/罐",
    intro: "免沖洗護理精華油，主打修護受損髮絲與高溫抗熱",
    vendor: "MOEV",
    image: "/images/然專利蘋果多酚髮尾油.jpeg",
    story: "結合專利蘋果多酚蛋白質複合物與角蛋白，幫助填補受損髮絲空洞。含蘋果籽油、摩洛哥堅果油、巴卡西籽油、山茶花油、橄欖油、椰子油、夏威夷果仁油、葡萄籽油、沙棘果油，深層滋潤不黏膩。具備高達攝氏 200°C 的抗熱防護，可在使用吹風機、電棒等造型工具前使用。",
    specs: "規格：80ml ",
    stars: 4.9,
    reviewsCount: 165
  },
  {
    id: "MK-10m38",
    name: "蘆薈涼感防曬棒",
    category: "彩妝",
    price: 450,
    unit: "/支",
    intro: "SPF50+ PA++++，提供高規格的UVA與UVB防護",
    vendor: "Holika Holika ",
    image: "/images/蘆薈涼感防曬棒.jpg",
    story: "採用冷萃法萃取的蘆薈葉水與蘆薈葉精華，搭配天然來源的鎮靜舒緩複合成分（如蘆薈、山藥、海藻等）來降低日曬後的肌膚熱感 。清爽不黏膩，兼具防水性，且符合海洋友善（Reef-safe）概念，不含破壞海洋生態的防曬成分。",
    specs: "規格：單支 23g ",
    stars: 4.9,
    reviewsCount: 165
  },
  {
    id: "MK-10m45-3",
    name: "實感深層全效面膜紫色",
    category: "保養",
    price: 120,
    unit: "/片 420元/盒",
    intro: "PDRN魚子精華深層煥活面膜",
    vendor: "Biodance",
    image: "/images/紫.jpg",
    story: "PDRN、魚子精華	深層滋養、煥活修護、提升緊緻光澤",
    specs: "熟齡肌、極度乾燥、需要高階滋養修護者",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-10m45-3",
    name: "實感深層全效面膜黃色",
    category: "保養",
    price: 120,
    unit: "/片 420元/盒",
    intro: "維他命菸鹼醯胺深層美白全效面膜",
    vendor: "Biodance",
    image: "/images/黃.jpg",
    story: "菸鹼醯胺（維他命B3）、多重維他命	提亮膚色、改善暗沉蠟黃、均勻膚色 ",
    specs: "膚色暗沉無光、膚色不均、熬夜蠟黃者",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-10m45-2",
    name: "實感深層全效面膜藍色",
    category: "保養",
    price: 120,
    unit: "/片 420元/盒",
    intro: "多重保濕鎮靜實感深層全效面膜",
    vendor: "Biodance",
    image: "/images/藍.jpg",
    story: "小分子玻尿酸、5重神經醯胺、泛醇（B5）、冰川水	深層補水、鎮靜降溫、強化肌膚屏障 ",
    specs: "乾燥缺水、敏感泛紅、換季膚況不穩者",
    stars: 4.8,
    reviewsCount: 94
  }, 
  {
    id: "MK-10m45-1",
    name: "實感深層全效面膜粉色",
    category: "保養",
    price: 120,
    unit: "/片 420元/盒",
    intro: "膠原蛋白實感深層全效面膜",
    vendor: "Biodance",
    image: "/images/粉.jpg",
    story: "超低分子膠原蛋白、半乳糖酵母發酵濾液 澎潤彈力、細緻毛孔、撫平乾紋 ",
    specs: "乾燥粗糙、缺乏彈性、在意毛孔粗大者",
    stars: 4.8,
    reviewsCount: 94
  },  
  {
    id: "MK-10m44-5",
    name: "芒果籽保濕香氛護手霜#13扁柏/檜木",
    category: "保養",
    price: 270,
    unit: "/支",
    intro: "韓國的人氣香氛保養品牌，主打香水級調香與清爽不黏膩的保濕質地",
    vendor: "hetras",
    image: "/images/雪松.jpg",
    story: "含丹麥芒果籽黃油、乳木果油、荷荷巴籽油、摩洛哥堅果油、澳洲堅果籽油等6種天然植物滋養成分，通過肌膚敏感測試。水潤絲綢霜狀，吸收快速、不留油膩感",
    specs: "規格： 50ml",
    stars: 4.8,
    reviewsCount: 94
  }, 
  {
    id: "MK-10m44-4",
    name: "芒果籽保濕香氛護手霜#07五星級木香/飯店",
    category: "保養",
    price: 270,
    unit: "/支",
    intro: "韓國的人氣香氛保養品牌，主打香水級調香與清爽不黏膩的保濕質地",
    vendor: "hetras",
    image: "/images/飯店.jpg",
    story: "含丹麥芒果籽黃油、乳木果油、荷荷巴籽油、摩洛哥堅果油、澳洲堅果籽油等6種天然植物滋養成分，通過肌膚敏感測試。水潤絲綢霜狀，吸收快速、不留油膩感",
    specs: "規格： 50ml",
    stars: 4.8,
    reviewsCount: 94
  }, 
  {
    id: "MK-10m44-3",
    name: "芒果籽保濕香氛護手霜#05皂香",
    category: "保養",
    price: 270,
    unit: "/支",
    intro: "韓國的人氣香氛保養品牌，主打香水級調香與清爽不黏膩的保濕質地",
    vendor: "hetras",
    image: "/images/肥皂.jpg",
    story: "含丹麥芒果籽黃油、乳木果油、荷荷巴籽油、摩洛哥堅果油、澳洲堅果籽油等6種天然植物滋養成分，通過肌膚敏感測試。水潤絲綢霜狀，吸收快速、不留油膩感",
    specs: "規格： 50ml",
    stars: 4.8,
    reviewsCount: 94
  }, 
  {
    id: "MK-10m44-2",
    name: "芒果籽保濕香氛護手霜#02花店",
    category: "保養",
    price: 270,
    unit: "/支",
    intro: "韓國的人氣香氛保養品牌，主打香水級調香與清爽不黏膩的保濕質地",
    vendor: "hetras",
    image: "/images/花店.jpg",
    story: "含丹麥芒果籽黃油、乳木果油、荷荷巴籽油、摩洛哥堅果油、澳洲堅果籽油等6種天然植物滋養成分，通過肌膚敏感測試。水潤絲綢霜狀，吸收快速、不留油膩感",
    specs: "規格： 50ml",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-10m44-1",
    name: "芒果籽保濕香氛護手霜#17無花果",
    category: "保養",
    price: 270,
    unit: "/支",
    intro: "韓國的人氣香氛保養品牌，主打香水級調香與清爽不黏膩的保濕質地",
    vendor: "hetras",
    image: "/images/無花果.jpg",
    story: "含丹麥芒果籽黃油、乳木果油、荷荷巴籽油、摩洛哥堅果油、澳洲堅果籽油等6種天然植物滋養成分，通過肌膚敏感測試。水潤絲綢霜狀，吸收快速、不留油膩感",
    specs: "規格： 50ml",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-10m43",
    name: "頭皮養髮精華梳",
    category: "保養",
    price: 460,
    unit: "/支",
    intro: "頭皮保養與護髮產品，主打將頭皮精華安瓶與按摩梳二合一設計",
    vendor: "Lilyeve",
    image: "/images/頭皮養髮精華梳.jpg",
    story: "內建 38根柔軟矽膠按摩刷毛，旋轉開關（ON/OFF）即可一邊梳頭、一邊將精華液精準導入頭皮，不用擔心滴得到處都是或弄髒雙手。GROW:TURN 豐盈系列（橘色）：添加咖啡因活化髮根、高濃縮生物素（Biotin）強韌髮絲結構、維生素B5衍生物深層鎖水，並結合魚腥草、乳酸菌發酵與何首烏等成分，適合細軟髮、容易扁塌或想維持豐盈感的人。SCALP:TURN 舒敏系列（綠色－積雪草PDRN舒敏精華梳）：添加高濃度積雪草與PDRN，適合頭皮容易出油、換季乾癢、敏感或有頭皮屑困擾的人：採用極微小載體技術，質地清爽、帶有微微的涼感（含有薄荷醇），免沖洗。",
    specs: "規格： 150ml",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-10m42",
    name: "頭皮賦活養護精華",
    category: "保養",
    price: 490,
    unit: "/支",
    intro: "部分款式結合了精華液與按摩梳頭設計（例如 PDRN 防脫精華梳），方便在半乾或乾髮時一邊梳理、一邊將精華均勻塗抹並按摩頭皮，免沖洗。",
    vendor: "epais",
    image: "/images/epais 頭皮賦活.jpg",
    story: "包含 PDRN（聚脫氧核苷酸）、外泌體、咖啡因、生物素、啤酒酵母菌及何首烏萃取等。協助調理頭皮環境、控油、減少頭皮悶熱感與異味、強健髮根及改善毛躁。",
    specs: "規格： 150ml",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-G56-2",
    name: "鑽石潤唇膏粉色款",
    category: "彩妝",
    price: 280,
    unit: "/支",
    intro: "PETIT GIRL 鑽石潤唇膏，自然補充水分！質地滋潤清爽不黏膩、不油膩，防止唇紋乾裂、脫皮等現象，護唇效果超棒。自然柔嫩的淡粉色，能修飾原本暗沉的唇色，打造偽素顏的好氣色。",
    vendor: "PETIT GIRL",
    image: "/images/粉lip.jpg",
    story: "自然補水、保濕滋潤！讓雙唇隨時綻放水嫩透亮的鑽石般迷人光澤。「PETIT GIRL 鑽石潤唇膏」專為乾裂與暗沉雙唇研發，質地極致滋潤卻清爽、絕不黏膩不油膩。能全天候防止唇紋、乾裂、脫皮等問題，滋潤效果超棒，是日常唇部護理與增添好氣色的完美首選。【產品色號】色號004【核心五大修護優勢】 深層密集補水：富含高保濕植物精華，深度滋潤乾燥唇肌，長效鎖水防止水分流失。 防止乾裂脫皮：改善老廢角質、撫平唇紋，預防因乾燥、換季或低溫引起的唇部脫皮不適。 質地清爽不黏：輕薄柔滑、一抹融化於雙唇，無負擔感，不會有黏膩或悶厚的油脂感。 潤色好氣色：微透光的透亮色澤，既是護唇膏也是淡色唇膏，隨時展現自信柔嫩雙唇。 鑽石光澤：為雙唇披上水光閃耀的細緻薄膜，折射如鑽石般的剔透立體光彩，展現飽滿好膚質！",
    specs: "規格：支 / 產品色號：001 / 主要成分：玻尿酸、植物保濕油、維他命E、角鯊烷、微晶蠟 / 適用用途：防止唇紋乾裂、深層滋潤唇部、提亮唇色與好氣色 / 使用方法：旋出適量潤唇膏（建議 2-3mm 即可），均勻塗抹於雙唇上。可作為日常護唇膏使用，或在塗抹霧面口紅前作為保濕打底，亦可一日多次重複塗抹以加強滋潤。",
    stars: 4.8,
    reviewsCount: 84
  },
  {
    id: "MK-G56",
    name: "鑽石潤唇膏紅色款",
    category: "彩妝",
    price: 280,
    unit: "/支",
    intro: "PETIT GIRL 鑽石潤唇膏，自然補充水分！質地滋潤清爽不黏膩、不油膩，防止唇紋乾裂、脫皮等現象，護唇效果超棒。 清透的水紅色，不會過於濃艷，顯白且有活力",
    vendor: "PETIT GIRL",
    image: "/images/紅.jpg",
    story: "自然補水、保濕滋潤！讓雙唇隨時綻放水嫩透亮的鑽石般迷人光澤。「PETIT GIRL 鑽石潤唇膏」專為乾裂與暗沉雙唇研發，質地極致滋潤卻清爽、絕不黏膩不油膩。能全天候防止唇紋、乾裂、脫皮等問題，滋潤效果超棒，是日常唇部護理與增添好氣色的完美首選。【產品色號】色號004【核心五大修護優勢】 深層密集補水：富含高保濕植物精華，深度滋潤乾燥唇肌，長效鎖水防止水分流失。 防止乾裂脫皮：改善老廢角質、撫平唇紋，預防因乾燥、換季或低溫引起的唇部脫皮不適。 質地清爽不黏：輕薄柔滑、一抹融化於雙唇，無負擔感，不會有黏膩或悶厚的油脂感。 潤色好氣色：微透光的透亮色澤，既是護唇膏也是淡色唇膏，隨時展現自信柔嫩雙唇。 鑽石光澤：為雙唇披上水光閃耀的細緻薄膜，折射如鑽石般的剔透立體光彩，展現飽滿好膚質！",
    specs: "規格：支 / 產品色號：003 / 主要成分：玻尿酸、植物保濕油、維他命E、角鯊烷、微晶蠟 / 適用用途：防止唇紋乾裂、深層滋潤唇部、提亮唇色與好氣色 / 使用方法：旋出適量潤唇膏（建議 2-3mm 即可），均勻塗抹於雙唇上。可作為日常護唇膏使用，或在塗抹霧面口紅前作為保濕打底，亦可一日多次重複塗抹以加強滋潤。",
    stars: 4.8,
    reviewsCount: 84
  },
  {
    id: "MK-NEW21",
    name: "葉黃素護眼膠囊 ",
    category: "保健",
    price: 230,
    unit: "/盒",
    intro: "眼睛老化退化而視力模糊者。夜間開車喜歡看電視手機。長時間使用電腦。眼睛保健需要都需要吃喔！",
    vendor: "NATURE DREAM ",
    image: "/images/葉黃素膠囊.jpg",
    story: "葉黃素是抗氧化劑，有擴張血管功能，能改善血液循環，是眼睛需要的營養素。葉黃素能夠提高視力，平時要注意用眼衛生，不要長時間盯著東西看，會造成視力疲勞的。兒童近視數量的增加我們也可以通過補充葉黃素來緩解。眼睛90%都是由葉黃素組成，而葉黃素每天都在不斷流失。可怕的是人體是無法自行生產葉黃素補充的，如果想要補充葉黃素就必須從含有葉黃素的食物或者補品中攝取。葉黃素的好處！1.延緩眼睛的老化，退化，病變，減少眼疾的發生率。2.保護視網膜，免受光線的傷害。3.保護微絲血管，增進眼睛周圍微絲血管循環，對視力保健有顯著功效。4.幫助消除眼睛紅筋及流眼淚現象。食用方法：每日一次，每次一粒。 ",
    specs: " 規格：500mg x30顆",
    stars: 4.9,
    reviewsCount: 245,
  },
  {
    id: "MK-10m37",
    name: "口腔潰瘍口內膏",
    category: "保健",
    price: 200,
    unit: "/支",
    intro: "快速形成保護膜、消炎止痛、良好黏附力",
    vendor: "綠十字PERIDEX",
    image: "/images/綠十字PERIDEX口腔潰瘍口內膏.jpg",
    story: "• ：擠出適量塗抹在口腔潰瘍或破損處時，會迅速在患部凝結成一層保護膜，隔離食物刺激與口水沖刷。• 消炎止痛：有助於舒緩嘴破、火氣大、發炎或飛滋（口腔潰瘍）帶來的疼痛感。• 良好黏附力：質地柔滑，對口腔黏膜有不錯的附著力，不易因吞口水或進食而馬上脫落。",
    specs: " 6g",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-NEW26",
    name: "人氣痘痘貼 ",
    category: "其他",
    price: 220,
    unit: "/包",
    intro: "超薄邊+服貼度超強",
    vendor: "Olive Young",
    image: "/images/痘痘貼.jpg",
    story: "一袋有102貼10mm和12mm兩種規格這個超級划算又好用，超薄隱形設計：與肌膚完美結合，有隔離的效果：保持衛生與細菌髒空氣隔離。就算長了痘痘也可以化妝。不用擔心痘痘惡化，痘痘隱形防水：貼一整天都不會掉，可以避免痘痘暴露在不衛生的環境中，有隔離的功效，像我們有化妝擦粉底非常合適。超級需要，就算長了痘痘，也一樣能化妝美美的逛街。不用擔心痘痘惡化和被人發現。可以加快痘痘的生長速度，快速成熟消失，避免留下痘印，發現要長痘痘了，有白色膿包的時候。贴上痘痘貼。頑固痘痘貼了變白時候就換一个，直到痘痘消失！",
    specs: " 規格：102貼/包",
    stars: 4.9,
    reviewsCount: 245,
  },
  {
    id: "MK-N54",
    name: "Noscarna",
    category: "保健",
    price: 550,
    unit: "/條",
    intro: "韓國人手一條的祛疤神器！含有10倍細胞再生促進成分，迅速淡化青春痘疤、創傷、燒傷、手術等多種增生肥厚疤痕，膚色恢復率高達78%。",
    vendor: "東亞製藥",
    image: "/images/除疤去痘.jpg",
    story: "韓國大受歡迎、人手必備的祛疤神器！「東亞製藥 Noscarna 祛疤膏」是經臨床試驗證實的高效疤痕修復藥用級軟膏。專為傷口結痂後、青春痘疤痕、創傷、燒傷、手術傷等引起的肥厚性增生疤痕所設計。蘊含高達 10 倍於其他同類產品的促細胞再生關鍵活性成分，深入瓦解頑固疤痕組織，幫助肌膚重回平滑細緻的原始狀態。【核心五大修復力量】 瓦解疤痕組織：高濃度肝素鈉、尿囊素成分，強力促進細胞新陳代謝與再生，能有效淡化甚至長達數年的老舊疤痕。 改善色素沉澱與厚度：經臨床證實，使用後膚色恢復效果達 78%，傷疤厚度可減少 33.2%，還您無瑕均勻美肌。 10% 矽油保護膜：特調添加 10% 矽油成分，在疤痕表面形成超薄透氣隱形保護層，鎖水保濕、減少外部摩擦對新生肌膚的二次傷害。 溫和低刺激配方：質地親膚、延展性佳、吸收迅速，2歲以上幼童、敏感肌、痘痘肌以及成人皆能安心塗抹修護。 多種疤痕皆適用：無論是青春痘紅黑印記、創傷、燒傷、割傷還是手術切口，只要傷口完全結痂閉合即可立刻使用！",
    specs: "規格：條 / 20g / 主要成分：肝素鈉、尿囊素、矽油(10%) / 適用對象：青春痘疤痕、創傷、燒傷、刀傷、手術傷、紋唇等增生肥厚性疤痕(2歲以上兒童至成人皆適用) / 使用方法：必須在傷口已完全結痂、癒合、無流血或組織液後使用。取適量塗抹於疤痕處及其周邊肌膚，早晚各一次，輕輕按摩至完全吸收。可隨身攜帶，一日可多次補擦以提升修護效果。",
    stars: 4.9,
    reviewsCount: 154
  },
  {
    id: "MK-10m36",
    name: "完美淨膚卸妝油棉片",
    category: "盥洗",
    price: 380,
    unit: "/罐",
    intro: "針對頑固防水濃妝、防曬與毛孔深層髒污設計的強效罐裝卸妝棉。不同於一般水感卸妝巾，它主打完美的 7:3 油水黃金比例，兼具卸妝油的超強溶解力與卸妝水的清爽感",
    vendor: "Ariul",
    image: "/images/Ariul完美淨膚卸妝油棉片.jpg",
    story: "• 7:3 油水雙層配方：內含高濃縮潔面油，能快速融化臉上的頑固彩妝（如防水睫毛膏、持久唇釉、多層底妝）與毛孔內的皮脂髒污。• 10 種植萃保濕油成分：富含月見草油、玫瑰果油、夏威夷果仁油、摩洛哥堅果油、酪梨油及荷荷巴油等，在強力卸妝的同時深層滋養肌膚，維持肌膚保水度，洗後不留下緊繃與油膩感。• 複合溫和舒緩配方：加入積雪草、魚腥草萃取，以及玻尿酸、泛醇（維他命B5）與角鯊烷，在摩擦皮膚時提供舒緩鎮靜作用，弱酸性配方對肌膚刺激性低。• 100% 純棉雙面布料設計：• 柔軟壓紋面：可用於重點彩妝（眼唇）的深層卸除，並幫助溫和軟化、去除嘴唇與鼻翼的老廢角質及黑頭。• 平滑面：用於全臉大面積擦拭，帶走殘留的底妝與髒污。",
    specs: "60片",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-10m34",
    name: "魚腥草70%舒緩修復面霜",
    category: "保養",
    price: 690,
    unit: "/罐",
    intro: "（英文全名：Heartleaf 70% Intense Calming Cream）是一款專為修復受損屏障、深層保濕與泛紅肌膚設計的修護型面霜。它與同系列控油清爽的「70% 舒緩爆水面霜（凝膠質地）」不同，這款「修復面霜」更專注於屏障的滋養與乾敏修復。",
    vendor: "Anua",
    image: "/images/70修復面霜.jpg",
    story: "• 70% 韓國在地魚腥草萃取：高含量的魚腥草成分能針對發炎暗瘡、反覆滋生的粉刺及敏感泛紅進行快速的消炎與鎮靜，幫助肌膚回到穩定狀態。• 黃金屏障修復組合（神經醯胺 + 泛醇）：添加了神經醯胺 NP（Ceramide NP）與泛醇（維他命B5）。這兩個成分能像水泥一樣填補受損的肌膚角質屏障，鎖住深層水分，非常適合醫美過後、換季脫皮或屏障受損（洗臉過度、酸類煥膚翻車）的肌膚。• 半透明乳霜質地，潤而不膩：呈現輕盈柔滑的乳霜（Cream）質地。雖然主打強效保濕，但抹開後吸收速度很快，能在肌膚表面形成一層輕薄的保護膜，提供持久滋潤卻不會有厚重的油悶感。• 安全溫和配方：無添加人工香料、無防腐劑，通過低刺激測試，敏感肌與孕婦皆能安心在早晚護膚的最後一步使用。",
    specs: "規格：100ml",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-10m33",
    name: "魚腥草77%去痘鎮靜化妝水",
    category: "保養",
    price: 330,
    unit: "/罐",
    intro: "韓國暢銷數百萬瓶的「國民化妝水」。它因為 EXO 隊長 SUHO 的強烈推薦而在韓國 Olive Young 及台韓兩地社群上爆紅，專為敏感肌、粉刺痘痘肌與油水平衡調理而設計。",
    vendor: "Anua",
    image: "/images/77化妝水.jpg",
    story: "77% 高濃度魚腥草精華：以高濃度的天然魚腥草萃取液取代一般純水基底，魚腥草中富含的槲皮素成分能迅速舒緩泛紅、消炎並鎮靜肌膚。強效皮脂調理（減少 49.55% 出油）：經臨床實驗證實，能有效規律多餘油脂分泌。油水平衡後，能顯著改善閉口性粉刺、暗粒與反覆生長的痘痘。微酸性溫和代謝：微酸性 pH 5.5 配方符合肌膚天然屏障，結合甘蔗萃取物，能溫和代謝老廢角質，疏通毛孔同時完全不傷肌膚。全成分 EWG 綠色等級：不含酒精、人工香料與色素，更通過「不致粉刺認證（Non-Comedogenic）」，敏弱肌、醫美修護期都能安心上臉",
    specs: "規格：250ml",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-10m32",
    name: "魚腥草絲滑保濕防曬霜",
    category: "保養",
    price: 360,
    unit: "/罐",
    intro: "專為敏感肌、痘痘肌與混合肌設計的熱門韓國化妝水感化學防曬。它主打高效的 SPF50+ PA++++ 防曬係數，不僅具備極佳的阻絕紫外線效果，更因為高水潤的清爽質地而受到好評",
    vendor: "Anua",
    image: "/images/anua魚腥草保濕防曬.jpg",
    story: "舒緩鎮靜與穩膚：配方含有高達 30% 的魚腥草萃取物，魚腥草本身富含槲皮素，能快速舒緩泛紅、鎮定曬後泛紅與敏弱肌膚，對易長痘痘的肌膚非常友善。爆水保濕，清爽收尾：結合了泛醇（維他命B5）與復活草精華，能有效鎖住肌膚水分、防止蒸發。雖然保濕力足夠，但抹開後會化為絲滑水感，吸收迅速且完全不泛白、不黏膩。控油與完美妝前乳：內含專利的皮脂調節成分（如栗子皮萃取物），能幫助收斂毛孔並控制油脂分泌，作為妝前底妝使用時不易結塊或浮粉，能大大提高後續底妝的持久力。溫和海洋友善：通過人體低刺激測試，且不添加氧苯酮（Oxybenzone）與奧克立林（Octinoxate）等可能傷害海洋生態或刺激眼周的化學防曬成分，塗抹時不易熏眼。",
    specs: "規格：50ml",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-10m31",
    name: "CICA 老虎積雪草溫和泡沫洗面乳",
    category: "盥洗",
    price: 300,
    unit: "/罐",
    intro: "超大容量且價格親民 主打豐盈細緻的微米泡沫，能深層清潔毛孔與多餘油脂",
    vendor: "VT",
    image: "/images/老虎積雪草溫和泡沫洗面乳.jpg",
    story: "蘊含積雪草與6種草本成分，可舒緩肌膚並維持水潤，特別適合油性、混合性及痘痘肌日常潔顏使用",
    specs: "規格：300ml",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-10m30-3",
    name: "pororo兒童牙膏綜合水果",
    category: "盥洗",
    price: 90,
    unit: "/支",
    intro: "溫和低氟、安全配方與豐富水果口味",
    vendor: "KM Pharmaceutical",
    image: "/images/pororo綜合水果.jpg",
    story: "低氟防蛀配方 天然木糖醇與鈣質添加 5大安全無添加:無添加色素、無防腐劑、無礦物油、無苯甲酮、無動物性原料 溫和低泡不傷牙質",
    specs: "規格：90g",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-10m30-2",
    name: "pororo兒童牙膏蘋果",
    category: "盥洗",
    price: 90,
    unit: "/支",
    intro: "溫和低氟、安全配方與豐富水果口味",
    vendor: "KM Pharmaceutical",
    image: "/images/poporoapple.jpg",
    story: "低氟防蛀配方 天然木糖醇與鈣質添加 5大安全無添加:無添加色素、無防腐劑、無礦物油、無苯甲酮、無動物性原料 溫和低泡不傷牙質",
    specs: "規格：90g",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-10m30-1",
    name: "pororo兒童牙膏哈密瓜",
    category: "盥洗",
    price: 90,
    unit: "/支",
    intro: "溫和低氟、安全配方與豐富水果口味",
    vendor: "KM Pharmaceutical",
    image: "/images/pororo哈密瓜.jpg",
    story: "低氟防蛀配方 天然木糖醇與鈣質添加 5大安全無添加:無添加色素、無防腐劑、無礦物油、無苯甲酮、無動物性原料 溫和低泡不傷牙質",
    specs: "規格：90g",
    stars: 4.8,
    reviewsCount: 94
  },
  {
    id: "MK-B96-3",
    name: "兒童潔面慕斯蜂膠茶樹",
    category: "盥洗",
    price: 180,
    unit: "/罐",
    intro: "專為幼兒弱敏肌設計！不流淚低敏配方、綿密細緻泡沫，洗淨過程減輕肌膚搓揉刺激，洗後清爽不乾澀，全家大小皆能安心使用！",
    vendor: "Baby First",
    image: "/images/兒童潔面慕斯蜂膠茶樹.jpg",
    story: "溫和守護寶寶與全家人的嬌嫩肌膚！「Baby First 兒童潔面慕斯 薰衣草」專為兒童及脆弱敏感肌膚所研發。採用極致溫和的不流淚配方，低敏且不刺激眼睛。富含多種天然植物萃取精華、寶寶肌膚所需的營養與天然保濕因子，搭配豐盈細緻的慕斯泡沫，在洗淨過程中能有效減輕肌膚搓揉的刺激感，洗後能在皮膚表面形成一層柔嫩的保護屏障，舒緩並降低因乾燥引起的過敏與乾癢不適，帶給肌膚最溫柔、最純淨的洗淨體驗。【不流淚低敏配方 溫和不熏眼】 專為兒童及脆弱的弱敏肌設計，經低敏測試不刺激。無香精與刺激性化學添加，即便不小心弄到眼睛也不容易引起熏眼與流淚，讓洗臉時光變得輕鬆又愉快！【天然植萃精華 鎖水保濕不乾澀】 富含多種精選植物萃取精華（有機柳蘭、有機露珠草、有機苦薄荷萃取液）與天然保濕因子，為細緻肌膚提供必備的潤澤與營養。天然的薰衣草精油，散發淡淡天然舒緩草本香氣，洗臉時同時放鬆身心。【綿密泡沫慕斯 物理性減輕摩擦】 輕輕一按即可擠出極其豐盈、蓬鬆、綿密細緻的泡沫。綿密的泡沫宛如棉花糖般溫柔包覆肌膚，在洗淨髒污的同時能物理性降低手部搓揉肌膚時的拉扯與摩擦，保護脆弱的角質屏障。洗後乾爽、不緊繃、不黏膩，在肌膚表面形成一層隱形保護屏障，維持長效水潤。",
    specs: "規格：罐 / 廠牌：Baby First / 主要成分：水、有機椰油醯胺、月桂醇聚醚硫酸酯鈉、椰油醯胺丙基甜菜鹼、甘油、氯化鈉、檸檬酸、甲基異塞坐琳酮、聚乙二醇-7、月桂醇聚醚磺基琥珀酸酯二鈉、有機柳蘭萃取液、有機露珠草萃取液、有機苦薄荷萃取液、薰衣草精油 / 適用對象：嬰幼兒、兒童、敏感肌膚、一般膚質，無使用年齡限制（亦非常適合全家人日常洗臉保養） / 使用方法：取適量綿密泡沫於掌心，以指腹輕柔按摩臉部肌膚，再以清水徹底清洗乾淨即可。洗後在肌膚表面形成保護屏障，舒緩因乾燥引起的肌膚過敏與乾癢不適。",
    stars: 4.8,
    reviewsCount: 82
  },
  {
    id: "MK-B96-2",
    name: "兒童潔面慕斯薰衣草",
    category: "盥洗",
    price: 180,
    unit: "/罐",
    intro: "專為幼兒弱敏肌設計！不流淚低敏配方、綿密細緻泡沫，洗淨過程減輕肌膚搓揉刺激，洗後清爽不乾澀，全家大小皆能安心使用！",
    vendor: "Baby First",
    image: "/images/兒童洗面薰衣草.png",
    story: "溫和守護寶寶與全家人的嬌嫩肌膚！「Baby First 兒童潔面慕斯 薰衣草」專為兒童及脆弱敏感肌膚所研發。採用極致溫和的不流淚配方，低敏且不刺激眼睛。富含多種天然植物萃取精華、寶寶肌膚所需的營養與天然保濕因子，搭配豐盈細緻的慕斯泡沫，在洗淨過程中能有效減輕肌膚搓揉的刺激感，洗後能在皮膚表面形成一層柔嫩的保護屏障，舒緩並降低因乾燥引起的過敏與乾癢不適，帶給肌膚最溫柔、最純淨的洗淨體驗。【不流淚低敏配方 溫和不熏眼】 專為兒童及脆弱的弱敏肌設計，經低敏測試不刺激。無香精與刺激性化學添加，即便不小心弄到眼睛也不容易引起熏眼與流淚，讓洗臉時光變得輕鬆又愉快！【天然植萃精華 鎖水保濕不乾澀】 富含多種精選植物萃取精華（有機柳蘭、有機露珠草、有機苦薄荷萃取液）與天然保濕因子，為細緻肌膚提供必備的潤澤與營養。天然的薰衣草精油，散發淡淡天然舒緩草本香氣，洗臉時同時放鬆身心。【綿密泡沫慕斯 物理性減輕摩擦】 輕輕一按即可擠出極其豐盈、蓬鬆、綿密細緻的泡沫。綿密的泡沫宛如棉花糖般溫柔包覆肌膚，在洗淨髒污的同時能物理性降低手部搓揉肌膚時的拉扯與摩擦，保護脆弱的角質屏障。洗後乾爽、不緊繃、不黏膩，在肌膚表面形成一層隱形保護屏障，維持長效水潤。",
    specs: "規格：罐 / 廠牌：Baby First / 主要成分：水、有機椰油醯胺、月桂醇聚醚硫酸酯鈉、椰油醯胺丙基甜菜鹼、甘油、氯化鈉、檸檬酸、甲基異塞坐琳酮、聚乙二醇-7、月桂醇聚醚磺基琥珀酸酯二鈉、有機柳蘭萃取液、有機露珠草萃取液、有機苦薄荷萃取液、薰衣草精油 / 適用對象：嬰幼兒、兒童、敏感肌膚、一般膚質，無使用年齡限制（亦非常適合全家人日常洗臉保養） / 使用方法：取適量綿密泡沫於掌心，以指腹輕柔按摩臉部肌膚，再以清水徹底清洗乾淨即可。洗後在肌膚表面形成保護屏障，舒緩因乾燥引起的肌膚過敏與乾癢不適。",
    stars: 4.8,
    reviewsCount: 82
  },
  {
    id: "MK-10m27-1",
    name: "香水籽浪漫潤澤沐浴露玫瑰",
    category: "盥洗",
    price: 390,
    unit: "/罐",
    intro: "蘊含安第斯山脈玫瑰果籽油與玫瑰萃取物，兼具滋潤與芳香效果",
    vendor: "The Face Shop",
    image: "/images/玫瑰沐浴.jpg",
    story: "• 前調：佛手柑、橙子。• 初擦上的感覺：帶有微微的柑橘清甜與果香，給人乾淨、清爽的第一印象，平衡了後續花香的厚重感。• 中調：牡丹、玫瑰、小蒼蘭。• 核心香氣：以安第斯玫瑰果與玫瑰精華為主軸，揉合高雅的牡丹與清甜的小蒼蘭，散發出豐富、具層次感的浪漫優雅花香。• 後調／尾調：麝香、琥琥。• 持香餘韻：溫暖的麝香與琥珀在皮膚表面定香，轉化為像偽體香般溫柔、溫暖且貼膚的感性絲絨尾韻。",
    specs: "300ml 蘊含安第斯山脈玫瑰果籽油與玫瑰萃取物，兼具滋潤與芳香效果",
    stars: 4.9,
    reviewsCount: 165
  },
  {
    id: "MK-10m26-1",
    name: "香水籽浪漫潤澤身體乳玫瑰",
    category: "保養",
    price: 390,
    unit: "/罐",
    intro: "能提供肌膚長時間芳香添加保乳木果油成份，使肌膚水潤持香",
    vendor: "The Face Shop",
    image: "/images/玫瑰.jpg",
    story: "• 前調：佛手柑、橙子。• 初擦上的感覺：帶有微微的柑橘清甜與果香，給人乾淨、清爽的第一印象，平衡了後續花香的厚重感。• 中調：牡丹、玫瑰、小蒼蘭。• 核心香氣：以安第斯玫瑰果與玫瑰精華為主軸，揉合高雅的牡丹與清甜的小蒼蘭，散發出豐富、具層次感的浪漫優雅花香。• 後調／尾調：麝香、琥琥。• 持香餘韻：溫暖的麝香與琥珀在皮膚表面定香，轉化為像偽體香般溫柔、溫暖且貼膚的感性絲絨尾韻。",
    specs: "300ml",
    stars: 4.9,
    reviewsCount: 165
  },
  {
    id: "MK-10m25",
    name: "密集修護足霜",
    category: "保養",
    price: 220,
    unit: "/罐",
    intro: " 通過了皮膚科學測試，非常適合去角質後的保養，連敏感肌也能安心使用",
    vendor: " plu ",
    image: "/images/密集修護足霜.jpg",
    story: "• 高吸收不黏膩：質地偏向舒緩的霜狀（Suothing Texture），能被肌膚快速吸收，擦完後不會留下惱人的黏膩感。• 強效鎖水修護：專門針對去角質或 peeling 之後的肌膚進行「急救補水」，能預防或改善足底厚繭、硬皮與長年老繭。• 清新森林草本香：帶有淡淡的清新草本/森林香氣，能有效緩解足部異味，帶來如 SPA 般的放鬆體驗。",
    specs: "成分:維生素複合物 (C、B3、B5)、神經醯胺、積雪草苷、天然滋養因子",
    stars: 4.9,
    reviewsCount: 165
  },
  {
    id: "MK-10m24",
    name: "極致亮 & 奇蹟光采日常防曬霜",
    category: "小樣",
    price: 100,
    unit: "/組 一組15包",
    intro: " 兼具防曬與自然提亮效果，幫助改善暗沉、均勻膚色並帶來水潤光澤。",
    vendor: " OHUI ",
    image: "/images/極致亮奇蹟光采日常防曬霜.jpg",
    story: "• 維他命奇蹟提亮（Miracle Toning）富含 Glow Toning Complex™（包含維他命 C、E 衍生物等複合成分）。除了防曬，它更像是一款保養型素顏霜，能有效改善暗沉、均勻膚色，擦上後肌膚會呈現透亮、健康的自然水光感。• 頂級防曬高規格擁有 SPF50+ / PA++++ 的超強防護力，能長時間阻擋 UVA 和 UVB，有效防止肌膚曬黑、曬傷以及因紫外線引起的提前老化。• 水潤清爽不黏膩質地介於乳液與乳霜之間，延展性極佳，推開後保濕度高卻不會有厚重的油悶感，非常適合做為妝前隔離乳（妝前底霜）使用，能讓後續底妝更服貼。",
    specs: "規格: 一組15包 單包容量為 1 ml",
    stars: 4.9,
    reviewsCount: 165
  },
  {
    id: "MK-10m20",
    name: "專業持久柔霧氣墊粉餅#19",
    category: "彩妝",
    price: 580,
    unit: "/個",
    intro: "Fair light 白皙象牙色 主打細緻、高遮瑕與持久不暗沉。適合混合肌或油性肌膚。",
    vendor: "鄭瑄茉JUNG SAEM MOOL旗下 ",
    image: "/images/專業持久柔霧氣墊粉餅19號.jpg",
    story: " 半霧面柔霧妝感（韓網常稱為「第二層皮」氣墊），主打細緻、高遮瑕與持久不暗沉。適合混合肌或油性肌膚。具備 SPF50+ / PA++++。",
    specs: "規格: 容量：14g（不含替換裝)",
    stars: 4.9,
    reviewsCount: 165
  },
  {
    id: "MK-10m17-2",
    name: "提亮臥蠶陰影筆棕",
    category: "彩妝",
    price: 150,
    unit: "/罐",
    intro: "棕管（棕色）인텐스（Intense / 濃郁深色）",
    vendor: "HOLIKA HOLIKA",
    image: "/images/提亮臥蠶陰影筆棕.jpg",
    story: " 顏色更濃郁、偏深棕的款式，適合強調深邃感。",
    specs: "規格：0.5g",
    stars: 4.9,
    reviewsCount: 165
  },
  {
    id: "MK-10m17-1",
    name: "提亮臥蠶陰影筆藍",
    category: "彩妝",
    price: 150,
    unit: "/罐",
    intro: "藍管（灰棕色）오리지널（Original / 經典原色）",
    vendor: "HOLIKA HOLIKA",
    image: "/images/提亮臥蠶陰影筆藍.jpg",
    story: " 極為自然的淺棕色，適合新手打造柔和陰影。",
    specs: "規格： 0.5g",
    stars: 4.9,
    reviewsCount: 165
  },
  {
    id: "MK-10m13",
    name: "香氛籽玫瑰身體噴霧玫瑰",
    category: "香氛",
    price: 390,
    unit: "/罐",
    intro: "富含天然植物油與安第斯玫瑰果油可提供肌膚水潤保濕感",
    vendor: "THE FACE SHOP",
    image: "/images/香氛籽玫瑰身體噴霧玫瑰.png",
    story: "香氣：散發浪漫持久的玫瑰花香 用途：可用於身體保濕與增添宜人香氛。",
    specs: "規格： 155ml/成分：萃取自玫瑰果，含有維他命 A 與 C",
    stars: 4.9,
    reviewsCount: 165
  },
  {
    id: "MK-A42",
    name: "莓果頭皮營養醋",
    category: "盥洗",
    price: 280,
    unit: "/罐",
    intro: "榮獲POWDER ROOM潤護髮類第一名！天然弱酸性莓果護髮醋，不含人工色素，深層潔淨角質、控油止癢、強韌髮根蓬鬆！",
    vendor: "APIEU",
    image: "/images/髮醋.jpg",
    story: "沙龍級的頭皮弱酸性保養聖品！「APIEU 莓果頭皮營養醋」榮獲韓國知名美妝社區 POWDER ROOM 潤護髮類別大獎第一名，在全球掀起莓果頭皮護理熱潮。特別適合季節交替時頭皮敏感不適、油水失衡、易癢、有皮屑困擾的朋友。【天然醋酸平衡 打造健康頭皮微生態】 弱酸性溫和調理：洗髮精多為鹼性，會使毛鱗片張開，本品以最適合頭皮的弱酸性配方（醋、覆盆莓及多種穀物萃取），能溫和中和酸鹼度，收斂並撫平毛鱗片，深度去除老廢角質與髒污。 控油蓬鬆與止癢：深度調節頭皮油脂分泌，舒緩因敏感引起的紅癢，改善頭皮屑，讓秀髮洗後豐盈立體、空氣感爆棚。 豐富營養與髮質強韌：穀物與覆盆莓營養深層滲透髮根，減少脫髮現象，使髮絲回復烏黑亮麗、絲滑柔順。【奢華天然莓果香氛】完全不含人工色素，呈現天然浪漫的嫩粉色。在使用按摩時，釋放出淡淡的香甜清新莓果芬芳，讓從頭皮到髮絲都散發著迷人優雅的療癒香氣，保養頭皮的同時也能舒緩身心！",
    specs: "規格：罐 / 200ml / 主要成分：天然醋、覆盆莓萃取、複合穀物精華、草本舒緩因子 / 適用用途：去除頭皮老廢角質、調節皮脂分泌、平衡酸鹼值、舒緩頭皮屑與紅癢、強韌髮根、增添髮絲蓬鬆光澤 / 使用方法：1. 先使用洗髮精清潔完頭髮並沖洗乾淨（此時毛鱗片因鹼性洗髮精而張開）。2. 取適量莓果頭皮營養醋直接倒在頭皮上，並順著髮絲均勻塗抹（完全不用擔心刺激頭皮）。3. 用指腹輕輕按摩頭皮 and 湧髮，大約靜置並按摩 30 秒至 1 分鐘（將毛鱗片隱藏的髒污洗出，並注入營養）。4. 最後以溫水將頭皮與頭髮徹底沖洗乾淨即可。",
    stars: 4.9,
    reviewsCount: 165
  },
  {
    id: "MK-S10",
    name: "蘆薈天然配方 97% 舒緩乳液",
    category: "保養",
    price: 330,
    unit: "/罐",
    intro: "全方位極效舒緩乳液，保濕成分增加33%，吸收快完全不粘膩，大人、小孩、孕婦皆能安心擦拭。",
    vendor: "HOLIKA HOLIKA",
    image: "/images/蘆薈乳液.jpg",
    story: "敲碗不斷的超人氣溫和乳液！這是一款全方位、能讓大人、小孩、孕婦都極致安心使用的天然舒緩乳液。富含濟州島發酵蘆薈與豐富天然成分，升級版配方將保濕成分含量大幅增加 33%，延展性順滑無比，易於被肌膚吸收。除了能迅速緩解因乾燥引起的緊繃不適，更能深層修護受損肌膚屏障，洗後與日常保養皆能安心擦拭。無添加人工香料、無礦物油、通過低刺激肌膚測試，是每位家庭成員必備的全效修護乳液！",
    specs: "規格：240ml / 罐 / 主要成分：97% 濟州島發酵蘆薈、玻尿酸、草本複合修護因子、角鯊烷 / 適用用途：日常保濕、曬後舒緩、全家身體潤澤 / 產地：韓國",
    stars: 4.8,
    reviewsCount: 88
  },

  {
    id: "MK-10m11",
    name: "最新款完美無瑕粉底液自然色調",
    category: "彩妝",
    price: 570,
    unit: "/罐",
    intro: "保留經典超級遮瑕力, 質地變得更輕盈",
    vendor: "CLIO",
    image: "/images/最新款完美無瑕粉底液.jpg",
    story: "流動性更高的輕薄配方上臉薄薄一層，呈現柔霧妝效，在肌膚上迅速成膜凱莉等到了21N 自然膚色（自然色調）比較適合姊妹們的肌膚色系。23號顏色偏黃。緊密貼合肌膚，完美持久遮瑕，一整天下來還是一樣持妝！無需擔心悶厚感，如空氣般輕盈、自然！透過CLIO專屬的測色數據打造非常符合亞洲人肌膚的色調。CLIO真是亞洲系的妝品MAKE",
    specs: "容量35ml",
    stars: 4.8,
    reviewsCount: 88
  },
  {
    id: "MK-10m09",
    name: "男士水潤新生多效七合一精華霜",
    category: "保養",
    price: 680,
    unit: "/罐",
    intro: "專為男性忙碌的生活設計，將多個保養步驟濃縮為一瓶。",
    vendor: "NPRANI HOMME",
    image: "/images/男士水潤新生多效七合一精華霜.jpg",
    story: "刮鬍後鎮靜深層保濕提升肌膚彈力改善膚色調節皮脂改善皺紋 亮白。超級清爽的凝膠狀精華，吸收迅速且不黏膩。而且臉的質感變更飽水！蘊含豐富的植物萃取、草本與莓果複合物，有助於淨化疲憊的肌膚並舒緩因日常剃鬚引起的不適。",
    specs: "200ml",
    stars: 4.8,
    reviewsCount: 88
  },
  {
    id: "MK-10m08-2",
    name: "塗抹式微針精華300針中度型",
    category: "保養",
    price: 650,
    unit: "/罐",
    intro: "微針密度較高，加強對付細紋與毛孔。大約每3天才用一次，不可與100針同時混用或天天疊加。",
    vendor: "VT",
    image: "/images/VT300.jpeg",
    story: "VT微針精華100與300屬於不同濃度的居家塗抹式微針保養，應於夜間清潔後作為第一道程序塗抹，300針不用天天使用。深層喚醒肌膚本質能量 結合VT獨家積雪草修護力，同時實現高效滲透與舒緩效果，重現光滑的肌膚一次使用即強化肌膚屏障，兩週明顯收細毛孔、提亮膚色舒緩泛紅不適，重現肌膚的健康光澤使用後能舒緩痘痘、淡化色斑，改善泛紅暗沉，同時修護受刺激的脆弱肌膚",
    specs: "正品50ml/使用方式:1. 夜間清潔：晚上洗完臉後，直接將微針精華（100或依頻率用300）塗在臉上，以輕按方式幫助吸收（會有微刺感屬正常現象）。2。待精華完全吸收後，接著使用微晶全效修護面霜或其他溫和保濕產品鎖水。3. 日間防護：隔天早晚務必加強保濕與防曬",
    stars: 4.8,
    reviewsCount: 88
  },
  {
    id: "MK-10m08-1",
    name: "塗抹式微針精華100針日常型",
    category: "保養",
    price: 450,
    unit: "/罐",
    intro: "微針含量較低，質地溫和。適應後可每晚使用，適合新手建立耐受。",
    vendor: "VT",
    image: "/images/VT100.jpeg",
    story: "VT微針精華100與300屬於不同濃度的居家塗抹式微針保養，應於夜間清潔後作為第一道程序塗抹，300針不用天天使用。深層喚醒肌膚本質能量 結合VT獨家積雪草修護力，同時實現高效滲透與舒緩效果，重現光滑的肌膚一次使用即強化肌膚屏障，兩週明顯收細毛孔、提亮膚色舒緩泛紅不適，重現肌膚的健康光澤使用後能舒緩痘痘、淡化色斑，改善泛紅暗沉，同時修護受刺激的脆弱肌膚",
    specs: "正品50ml/使用方式:1. 夜間清潔：晚上洗完臉後，直接將微針精華（100或依頻率用300）塗在臉上，以輕按方式幫助吸收（會有微刺感屬正常現象）。2。待精華完全吸收後，接著使用微晶全效修護面霜或其他溫和保濕產品鎖水。3. 日間防護：隔天早晚務必加強保濕與防曬",
    stars: 4.8,
    reviewsCount: 88
  },
  {
    id: "MK-10m07-7",
    name: "Essential精華系列面膜玫瑰PDRN精華",
    category: "保養",
    price: 40,
    unit: "/片",
    intro: "滋養潤澤，讓肌膚散發自然透亮感。",
    vendor: "EDIHEAL",
    image: "/images/Essential精華系列面膜玫瑰PDRN精華.jpg",
    story: "MEDIHEAL 新版 Essential 系列面膜，針對日常不同膚況提供細緻呵護。輕薄柔軟的面膜紙，滿滿精華液滲透肌膚，幫助肌膚恢復水潤與健康感，適合日常保養使用。七款對應肌膚日常變化。一週七天。呵護每一天",
    specs: "滋養潤澤，讓肌膚散發自然透亮感。",
    stars: 4.8,
    reviewsCount: 88
  },
  {
    id: "MK-10m07-6",
    name: "Essential精華系列面膜積雪草精華",
    category: "保養",
    price: 40,
    unit: "/片",
    intro: "適合敏弱肌使用，給肌膚安撫與舒緩的溫柔呵護。",
    vendor: "EDIHEAL",
    image: "/images/Essential精華系列面膜積雪草精華.jpg",
    story: "MEDIHEAL 新版 Essential 系列面膜，針對日常不同膚況提供細緻呵護。輕薄柔軟的面膜紙，滿滿精華液滲透肌膚，幫助肌膚恢復水潤與健康感，適合日常保養使用。七款對應肌膚日常變化。一週七天。呵護每一天",
    specs: "適合敏弱肌使用，給肌膚安撫與舒緩的溫柔呵護。",
    stars: 4.8,
    reviewsCount: 88
  },
  {
    id: "MK-10m07-4",
    name: "Essential精華系列面膜維他命C精華",
    category: "保養",
    price: 40,
    unit: "/片",
    intro: "提亮膚色，改善暗沉，讓肌膚看起來更有精神。",
    vendor: "EDIHEAL",
    image: "/images/Essential精華系列面膜維他命C精華.jpg",
    story: "MEDIHEAL 新版 Essential 系列面膜，針對日常不同膚況提供細緻呵護。輕薄柔軟的面膜紙，滿滿精華液滲透肌膚，幫助肌膚恢復水潤與健康感，適合日常保養使用。七款對應肌膚日常變化。一週七天。呵護每一天",
    specs: "提亮膚色，改善暗沉，讓肌膚看起來更有精神。",
    stars: 4.8,
    reviewsCount: 88
  },
  {
    id: "MK-10m07-2",
    name: "Essential精華系列面膜玻尿酸精華",
    category: "保養",
    price: 40,
    unit: "/片",
    intro: "深層補水、保濕鎖水，乾燥肌膚的水嫩救星。",
    vendor: "EDIHEAL",
    image: "/images/Essential精華系列面膜玻尿酸精華.jpg",
    story: "MEDIHEAL 新版 Essential 系列面膜，針對日常不同膚況提供細緻呵護。輕薄柔軟的面膜紙，滿滿精華液滲透肌膚，幫助肌膚恢復水潤與健康感，適合日常保養使用。七款對應肌膚日常變化。一週七天。呵護每一天",
    specs: "深層補水、保濕鎖水，乾燥肌膚的水嫩救星。",
    stars: 4.8,
    reviewsCount: 88
  },
  {
    id: "MK-9M07",
    name: "香氛衣物除濕包",
    category: "其他",
    price: 50,
    unit: "/包 380/袋",
    intro: " 除濕＋香氛一次到位 高純度氯化鈣顆粒→ 吸濕力約一般除濕劑 2 倍 透濕薄膜設計→ 擴大接觸面 360° 快速吸濕 香氛緩釋技術→ 一邊除濕 一邊淨味留香",
    vendor: "HETRAS",
    image: "/images/除濕包.jpg",
    story: " 香味｜Jeju Saryeoni Forest 濟州森林 前調：綠葉、檸檬、橘子 中調：玫瑰、茉莉、桂花 後調：木質調、麝香、琥珀 乾淨木質調的森林空氣感不刺鼻、不甜膩 是舒服自然的清爽香",
    specs: " 規格：每片 150g 大容量 最高吸水量可達 2400mL  8片/袋",
    stars: 4.9,
    reviewsCount: 245,
  },
  {
    id: "MK-9M06",
    name: "珂萊歐極致超防水濃密睫毛膏",
    category: "彩妝",
    price: 360,
    unit: "/支",
    intro: "超持久防水配方，全新研發5mm濃密纖維EX",
    vendor: "CLIO",
    image: "/images/睫毛膏.jpg",
    story: " 超持久防水配方，全新研發5mm濃密纖維EX，配合東方女性眼型設計之弧型刷頭，根根分明速效快幹，瞬間增長濃密。 持久定型，不易脫色。富含6種美容液成分，上妝同時更可滋養睫毛。",
    specs: " 規格：7g",
    stars: 4.9,
    reviewsCount: 245,
  },
  {
    id: "MK-9M05",
    name: "蓮蓬頭過濾器檸檬",
    category: "其他",
    price: 250,
    unit: "/個",
    intro: "推薦給這樣的你，在找蓮蓬頭過濾器、沐浴過濾器 在意每天洗澡的水質與餘氯 想讓沐浴多一道過濾程序 喜歡洗澡時帶有淡淡香氣 想體驗韓國流行的香氛沐浴 租屋不方便安裝大型淨水設備 出國旅行也在意住宿環境的沐浴用水",
    vendor: "BYOUR",
    image: "/images/過濾器黃.jpg",
    story: " 【簡易安裝方式】蓮蓬頭使用將原本蓮蓬頭與水管旋轉分離將沐浴過濾器上端接上蓮蓬頭過濾器下端接回水管確認旋緊後即可使用",
    specs: " 規格：1入",
    stars: 4.9,
    reviewsCount: 245,
  },
  {
    id: "MK-9M03",
    name: "彩虹細毛牙刷",
    category: "盥洗",
    price: 260,
    unit: "/組",
    intro: "繽紛彩虹撞色的牙刷，刷毛跟刷柄是不同顏色豐富的顏色，從刷牙開始就充滿活力，用起來就是心情好",
    vendor: " ART Collection",
    image: "/images/牙刷.jpg",
    story: " 厚度減半，刷柄只有2.5mm 更能深入後排齒縫人體工學手柄，好握舒適，可以好好的刷牙極細0.01mm無刺激刷毛，柔軟高彈力深層清潔齒垢+深入牙間縫隙，溫和清潔齒面與牙齦無刺激纖細柔軟刷毛，有效保護敏感性牙齦",
    specs: " 規格：12入",
    stars: 4.9,
    reviewsCount: 245,
  },
  {
    id: "MK-B94",
    name: "有機橄欖檸檬飲",
    category: "保健",
    price: 90,
    unit: "/罐",
    intro: "每天早上空腹或餐前飲用1條，直接撕開倒入口中或加入溫水、沙拉食用，獨立包裝攜帶方便，輕鬆維持健康元氣！",
    vendor: "BB LAB",
    image: "/images/檸檬橄欖油.jpg",
    story: "健康與美麗的雙重保養新提案！「BB LAB 有機橄欖檸檬飲」將高抗氧化價值的有機橄欖精華與清新酸甜的檸檬完美調配，搭配輕巧獨立包裝設計，讓您隨時隨地輕鬆補給，由內而外散發自然透亮感。【早上空腹或餐前 輕鬆保養】 建議每天早上空腹時或餐前飲用 1 條。您可以選擇直接撕開倒入口中食用，享受最濃郁的酸甜好滋味；亦可加入溫水均勻攪拌飲用，或淋在新鮮沙拉上當作健康無負擔的點綴，美味與保養一次滿足！【獨立包裝 隨身攜帶超方便】 每條皆為獨立包裝設計，完美封存草本活性，不僅乾淨衛生，更極其方便隨身攜帶。無論是出差、旅行、還是日常上班，都能隨時撕開即飲，是現代人不可或缺的每日元氣美顏飲！",
    specs: "規格：罐 / 廠牌：BB LAB / 主要成分：有機橄欖提取物、檸檬濃縮精華、豐富維他命C / 適用對象：追求體態與健康、喜愛清爽口感、經常外食、欲提升每日元氣與透亮感之人士 / 使用方法：每日1次，每次1條。建議早上空腹或餐前飲用，可直接撕開倒入口中食用，或加入溫開水、拌入沙拉中一同享用。",
    stars: 4.8,
    reviewsCount: 76
  },
  {
    id: "MK-NEW33",
    name: "6倍光感護髮精油",
    category: "保養",
    price: 340,
    unit: "/罐",
    intro: "鑽光瓶-清爽型",
    vendor: "Masil",
    image: "/images/6倍.jpg",
    story: "採用輕盈油質設計塗抹於髮絲時能迅速延展使髮尾呈現柔滑觸感。使用後可使髮絲更易梳理吹整時呈現更平順的視覺效果增添自然光澤感。能在日常護髮程序中提升髮絲觸感使乾燥部位維持較為柔軟、順手的狀態。適合洗髮後半乾髮使用也可於乾髮造型前後補擦使髮絲更具潤澤度與整體感。油質不厚重不易造成黏膩堆積可依髮量自由調整用量。",
    specs: "洗髮後以毛巾吸至半乾取適量精油於手心搓開。均勻塗抹於髮中段至髮尾避免直接塗抹髮根。之後可自然風乾或以吹風機吹整使精油更貼合髮絲。乾髮造型前可再少量使用使髮絲更滑順。可於日間補擦少量於髮尾使髮絲呈現光澤感。",
    stars: 4.9,
    reviewsCount: 95
  },
  {
    id: "MK-NEW32-1",
    name: "彩色2D透氣隔離口罩 現貨:深藍、蜜桃粉",
    category: "其他",
    price: 80,
    unit: "/包 200元/3包",
    intro: "透氣且不碰嘴唇，減少二次感染(顏色請截圖圈選私訊)",
    vendor: "KF94",
    image: "/images/口罩1.jpeg",
    story: "耳朵拉神長時間配戴也不痛!棉質材質，美美的莫蘭迪色系",
    specs: " 規格：10入/ 顏色：請見圖片(截圖圈選)",
    stars: 4.9,
    reviewsCount: 245,
  },  
  {
    id: "MK-NEW30",
    name: "PDRN脂質體緊緻撫紋棉片",
    category: "保養",
    price: 370,
    unit: "/個",
    intro: "大容量 80片能夠全方位敷各個方位，每天都能安心使用",
    vendor: "RIRE",
    image: "/images/撫紋.jpg",
    story: "無論臉蛋部分，頸紋也幫您一片完成保養。濕敷、擦拭一次完成，給肌膚滿滿水潤彈力！PDRN × 脂質體包覆科技：將高濃度精華鎖進棉片中，幫助肌膚維持彈潤細緻感。角鯊烷 × 泛醇 × 玻尿酸：舒緩乾燥、補水潤澤，讓肌膚觸感更柔滑。脂質體滲透科技：輕盈質地好吸收，提升保養力。雙重功效用法：濕敷 ： 日常急救補水，舒緩乾燥與黯沉。溫和擦拭： 輕輕帶走老廢角質，讓肌膚看起來更透亮。蜂巢孔型棉片：高吸附力，不滴落、服貼好用。棉片緊貼肌膚，加強精華吸收。不只是普通化妝水棉片，更是日常保養的彈潤亮膚的日常保養，每天敷個幾分鐘，讓肌膚水潤透亮，隨附鑷子夾取棉片，敷在需要護理的部位約 15–20 分鐘後，將剩餘精華輕拍至吸收即可。",
    specs: " 規格：容量80片",
    stars: 4.9,
    reviewsCount: 245,
  }, 
  {
    id: "MK-E103",
    name: "素描高手造型眉筆 1號深咖啡",
    category: "彩妝",
    price: 100,
    unit: "/支",
    intro: "全網口碑爆棚、初學者必備！獨特三角形筆頭與免修免削旋轉設計，搭配柔軟螺旋刷，輕鬆勾勒自然立體眉型！",
    vendor: "ETUDE HOUSE",
    image: "/images/眉筆1.jpg",
    story: "「ETUDE HOUSE 素描高手造型眉筆 1號深咖啡」是全網口碑爆棚、初學者與彩妝達人必備的經典眉筆！獨特的三角形筆頭設計，能輕鬆勾勒出精細流暢的眉型輪廓，不論是精緻俐落的線條還是大面積的填色，都能一筆搞定！【三角形切面筆尖 輕鬆掌握線條】\n專為東方人眉型設計。使用寬面可以快速大面積填補眉毛空隙，而尖角處則能精準勾勒出根根分明的眉尾線條，讓新手也能零失誤畫出完美對稱雙眉。【質地軟硬適中 滑順持久不結塊】\n蘊含細緻的保濕成分與植物蠟，筆芯軟硬適中，滑順顯色且不易折斷。即使重複疊擦也不易結塊，具有優異的耐汗、耐油脂效果，全天候持妝不脫色。【一筆兩用 附贈細緻螺旋刷】\n雙頭設計，一頭是免削的旋轉眉筆，另一頭是柔軟的螺旋刷。上色後使用螺旋刷輕輕將顏色刷勻，能使眉毛顏色更加柔和自然，展現立體深邃、溫柔自然的眉型。",
    specs: "規格：支 / 顏色：1號深咖啡 / 廠牌：ETUDE HOUSE / 主要成分：植物性蠟、保濕因子、高飽和顯色因子 / 適用對象：所有膚質、欲打造自然立體眉型、彩妝新手與專業人士皆適用 / 使用方法：先用眉筆後方的螺旋刷將眉毛梳理整齊，隨後旋出1~2mm筆芯，用三角筆尖勾勒輪廓填補空隙，最後用螺旋刷輕輕刷勻即可。",
    stars: 4.8,
    reviewsCount: 125
  },
  {
    id: "MK-E104",
    name: "素描高手造型眉筆 2號灰咖色",
    category: "彩妝",
    price: 100,
    unit: "/支",
    intro: "全網口碑爆棚、初學者必備！獨特三角形筆頭與免修免削旋轉設計，搭配柔軟螺旋刷，輕鬆勾勒自然立體眉型！",
    vendor: "ETUDE HOUSE",
    image: "/images/眉筆2.jpg",
    story: "「ETUDE HOUSE 素描高手造型眉筆 2號灰咖色」是全網口碑爆棚、初學者與彩妝達人必備的經典眉筆！獨特的三角形筆頭設計，能輕鬆勾勒出精細流暢的眉型輪廓，不論是精緻俐落的線條還是大面積的填色，都能一筆搞定！【三角形切面筆尖 輕鬆掌握線條】\n專為東方人眉型設計。使用寬面可以快速大面積填補眉毛空隙，而尖角處則能精準勾勒出根根分明的眉尾線條，讓新手也能零失誤畫出完美對稱雙眉。【質地軟硬適中 滑順持久不結塊】\n蘊含細緻的保濕成分與植物蠟，筆芯軟硬適中，滑順顯色且不易折斷。即使重複疊擦也不易結塊，具有優異的耐汗、耐油脂效果，全天候持妝不脫色。【一筆兩用 附贈細緻螺旋刷】\n雙頭設計，一頭是免削的旋轉眉筆，另一頭是柔軟的螺旋刷。上色後使用螺旋刷輕輕將顏色刷勻，能使眉毛顏色更加柔和自然，展現立體深邃、溫柔自然的眉型。",
    specs: "規格：支 / 顏色：2號灰咖色 / 廠牌：ETUDE HOUSE / 主要成分：植物性蠟、保濕因子、高飽和顯色因子 / 適用對象：所有膚質、欲打造自然立體眉型、彩妝新手與專業人士皆適用 / 使用方法：先用眉筆後方的螺旋刷將眉毛梳理整齊，隨後旋出1~2mm筆芯，用三角筆尖勾勒輪廓填補空隙，最後用螺旋刷輕輕刷勻即可。",
    stars: 4.8,
    reviewsCount: 112
  },
  {
    id: "MK-E105",
    name: "素描高手造型眉筆 3號淺咖啡",
    category: "彩妝",
    price: 100,
    unit: "/支",
    intro: "全網口碑爆棚、初學者必備！獨特三角形筆頭與免修免削旋轉設計，搭配柔軟螺旋刷，輕鬆勾勒自然立體眉型！",
    vendor: "ETUDE HOUSE",
    image: "/images/眉筆3.jpg",
    story: "「ETUDE HOUSE 素描高手造型眉筆 3號淺咖啡」是全網口碑爆棚、初學者與彩妝達人必備的經典眉筆！獨特的三角形筆頭設計，能輕鬆勾勒出精細流暢的眉型輪廓，不論是精緻俐落的線條還是大面積的填色，都能一筆搞定！【三角形切面筆尖 輕鬆掌握線條】\n專為東方人眉型設計。使用寬面可以快速大面積填補眉毛空隙，而尖角處則能精準勾勒出根根分明的眉尾線條，讓新手也能零失誤畫出完美對稱雙眉。【質地軟硬適中 滑順持久不結塊】\n蘊含細緻的保濕成分與植物蠟，筆芯軟硬適中，滑順顯色且不易折斷。即使重複疊擦也不易結塊，具有優異的耐汗、耐油脂效果，全天候持妝不脫色。【一筆兩用 附贈細緻螺旋刷】\n雙頭設計，一頭是免削的旋轉眉筆，另一頭是柔軟的螺旋刷。上色後使用螺旋刷輕輕將顏色刷勻，能使眉毛顏色更加柔和自然，展現立體深邃、溫柔自然的眉型。",
    specs: "規格：支 / 顏色：3號淺咖啡 / 廠牌：ETUDE HOUSE / 主要成分：植物性蠟、保濕因子、高飽和顯色因子 / 適用對象：所有膚質、欲打造自然立體眉型、彩妝新手與專業人士皆適用 / 使用方法：先用眉筆後方的螺旋刷將眉毛梳理整齊，隨後旋出1~2mm筆芯，用三角筆尖勾勒輪廓填補空隙，最後用螺旋刷輕輕刷勻即可。",
    stars: 4.8,
    reviewsCount: 98
  },
  {
    id: "MK-E106",
    name: "素描高手造型眉筆 5號淺灰色",
    category: "彩妝",
    price: 100,
    unit: "/支",
    intro: "全網口碑爆棚、初學者必備！獨特三角形筆頭與免修免削旋轉設計，搭配柔軟螺旋刷，輕鬆勾勒自然立體眉型！",
    vendor: "ETUDE HOUSE",
    image: "/images/眉筆5.jpg",
    story: "「ETUDE HOUSE 素描高手造型眉筆 5號淺灰色」是全網口碑爆棚、初學者與彩妝達人必備的經典眉筆！獨特的三角形筆頭設計，能輕鬆勾勒出精細流暢的眉型輪廓，不論是精緻俐落的線條還是大面積的填色，都能一筆搞定！【三角形切面筆尖 輕鬆掌握線條】\n專為東方人眉型設計。使用寬面可以快速大面積填補眉毛空隙，而尖角處則能精準勾勒出根根分明的眉尾線條，讓新手也能零失誤畫出完美對稱雙眉。【質地軟硬適中 滑順持久不結塊】\n蘊含細緻的保濕成分與植物蠟，筆芯軟硬適中，滑順顯色且不易折斷。即使重複疊擦也不易結塊，具有優異的耐汗、耐油脂效果，全天候持妝不脫色。【一筆兩用 附贈細緻螺旋刷】\n雙頭設計，一頭是免削的旋轉眉筆，另一頭是柔軟的螺旋刷。上色後使用螺旋刷輕輕將顏色刷勻，能使眉毛顏色更加柔和自然，展現立體深邃、溫柔自然的眉型。",
    specs: "規格：支 / 顏色：5號淺灰色 / 廠牌：ETUDE HOUSE / 主要成分：植物性蠟、保濕因子、高飽和顯色因子 / 適用對象：所有膚質、欲打造自然立體眉型、彩妝新手與專業人士皆適用 / 使用方法：先用眉筆後方的螺旋刷將眉毛梳理整齊，隨後旋出1~2mm筆芯，用三角筆尖勾勒輪廓填補空隙，最後用螺旋刷輕輕刷勻即可。",
    stars: 4.8,
    reviewsCount: 105
  },
  {
    id: "MK-E107",
    name: "素描高手造型眉筆 7號亞麻色",
    category: "彩妝",
    price: 100,
    unit: "/支",
    intro: "全網口碑爆棚、初學者必備！獨特三角形筆頭與免修免削旋轉設計，搭配柔軟螺旋刷，輕鬆勾勒自然立體眉型！",
    vendor: "ETUDE HOUSE",
    image: "/images/眉筆7.jpg",
    story: "「ETUDE HOUSE 素描高手造型眉筆 7號亞麻色」是全網口碑爆棚、初學者與彩妝達人必備的經典眉筆！獨特的三角形筆頭設計，能輕鬆勾勒出精細流暢的眉型輪廓，不論是精緻俐落的線條還是大面積的填色，都能一筆搞定！【三角形切面筆尖 輕鬆掌握線條】\n專為東方人眉型設計。使用寬面可以快速大面積填補眉毛空隙，而尖角處則能精準勾勒出根根分明的眉尾線條，讓新手也能零失誤畫出完美對稱雙眉。【質地軟硬適中 滑順持久不結塊】\n蘊含細緻的保濕成分與植物蠟，筆芯軟硬適中，滑順顯色且不易折斷。即使重複疊擦也不易結塊，具有優異的耐汗、耐油脂效果，全天候持妝不脫色。【一筆兩用 附贈細緻螺旋刷】\n雙頭設計，一頭是免削的旋轉眉筆，另一頭是柔軟的螺旋刷。上色後使用螺旋刷輕輕將顏色刷勻，能使眉毛顏色更加柔和自然，展現立體深邃、溫柔自然的眉型。",
    specs: "規格：支 / 顏色：7號亞麻色 / 廠牌：ETUDE HOUSE / 主要成分：植物性蠟、保濕因子、高飽和顯色因子 / 適用對象：所有膚質、欲打造自然立體眉型、彩妝新手與專業人士皆適用 / 使用方法：先用眉筆後方的螺旋刷將眉毛梳理整齊，隨後旋出1~2mm筆芯，用三角筆尖勾勒輪廓填補空隙，最後用螺旋刷輕輕刷勻即可。",
    stars: 4.8,
    reviewsCount: 110
  },
  {
    id: "MK-N61",
    name: "摩洛哥堅果精華深層護理洗髮乳1000ml",
    category: "盥洗",
    price: 1180,
    unit: "/罐",
    intro: "1000ml大容量！高濃縮有機農摩洛哥堅果油的極度損傷護理洗髮精，含月見草油與玫瑰果油成分，深層提供受損髮水分營養，改善打結乾燥，重塑絲滑柔軟秀髮。",
    vendor: "Nature Republic 自然樂園",
    image: "/images/摩洛哥洗髮.jpg",
    story: "給極度受損秀髮最溫和奢華的有機修護！「Nature Republic 摩洛哥堅果精華深層護理洗髮乳1000ml」是專為受損嚴重、易斷、毛躁、難以梳理的髮質所開發的沙龍級護髮洗髮乳。【高濃縮有機農摩洛哥堅果油 深度滋養】蘊含高濃縮的有機農堅果油成分，能迅速滲透入髮芯，為嚴重受損的頭髮補充足夠的水分與多重營養，撫平毛糙毛鱗片，重新喚醒髮絲的生命力與彈韌度。【黃金植物油三重光澤複方】 摩洛哥堅果油：頂級黃金護髮油，深層滋養，修護毛鱗片，讓髮絲健康強韌。 玫瑰果油（甜荊棘籽油）：為髮絲提供天然光澤屏障，提升秀髮彈性與亮澤感。 月見草油：舒緩健康頭皮環境，強效鎖水，有助於大幅改善乾枯、打結與乾燥分叉現象。【沙龍級巨無霸容量】1000ml 巨無霸家庭號大容量，搭配貼心的壓頭設計，讓您每日洗髮都能享受如沙龍般的極致香氣與奢華護理，重現健康、絲滑、閃耀光澤的完美秀髮！",
    specs: "規格：罐 / 1000ml / 廠牌：Nature Republic 自然樂園 / 主要成分：高濃縮有機農摩洛哥堅果油、月見草油、甜荊棘籽油(玫瑰果油) / 適用對象：極度受損髮質、乾燥毛糙、易打結斷裂髮質 / 使用方法：先用溫水將頭髮與頭皮完全打濕。取適量洗髮乳於掌心揉搓出細緻泡沫，均勻塗抹於頭髮和頭皮上，以指腹輕輕按摩頭皮及髮絲。最後用溫水完全沖洗乾淨。建議搭配同系列護髮乳使用效果更佳。",
    stars: 4.9,
    reviewsCount: 185
  },
  {
    id: "MK-NEW02",
    name: "藥妝必買貼布冷熱敷涼感貼布大片裝",
    category: "保健",
    price: 90,
    unit: "/包",
    intro: "每片尺寸 10x7（cm）採用堅固柔韌的面料！",
    vendor: "韓國藥妝店",
    image: "/images/藥妝必買貼布冷熱敷涼感貼布大片裝.jpg",
    story: "每片尺寸 10x7（cm）採用堅固柔韌的面料！成不會影響肢體關節運動！關節疼痛、風濕病、背痛、肩周炎，都非常好用。",
    specs: "規格：罐 / (4g*60)",
    stars: 4.9,
    reviewsCount: 245
  },
  {
    id: "MK-NEW19",
    name: "PHYTO PDRN 再生亮白微針皂",
    category: "盥洗",
    price: 120,
    unit: "/個",
    intro: "韓國清潭洞高端醫美診所｜VIP 獨家限定款",
    vendor: "Frahealth",
    image: "/images/微針皂.jpg",
    story: "醫美級亮白修護課程，濃縮成一塊皂！Frahealth 幹細胞＋PDRN 再生亮白微針皂。清潭洞高端醫美診所專屬配方、 Olive Young & LOHB’s 貨架秒清空，到底終於等到貨了！非常棒的頂級成分: PDRN（鮭魚DNA）＋幹細胞精華 → 洗的同時深層修護，肌膚澎滿Q彈、微針導入科技 → 清潔同時將養分推進肌底、 亮白複合配方 → 徹底洗掉暗沉，透亮度直線飆升、清潔力爆表 → 綿密泡沫滲進毛孔，把粉底、髒污、油脂一次帶走，洗後 0 緊繃 → 保濕力滿分，像抹了精華液一樣水潤，越洗越嫩 → 暗沉、粗糙感天天退散",
    specs: " 規格： 100g",
    stars: 4.9,
    reviewsCount: 245,
  }, 
];

export default function App() {
  // States
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("sm");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("全部商品");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc" | "stars">("default");
  
  // Local storage lists
  const [favorites, setFavorites] = useState<string[]>([]);
  
  // Interactive UI flags
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  // Block body scroll when announcement modal is open
  useEffect(() => {
    if (showAnnouncement) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showAnnouncement]);

  // Hydrate favorites from local storage
  useEffect(() => {
    const savedFavorites = localStorage.getItem("mk_favs");
    if (savedFavorites) {
      try { setFavorites(JSON.parse(savedFavorites)); } catch (e) { console.error(e); }
    }
  }, []);

  // Save to local storage helpers
  const saveFavorites = (list: string[]) => {
    setFavorites(list);
    localStorage.setItem("mk_favs", JSON.stringify(list));
  };

  // Favorite toggle handler
  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const isFav = favorites.includes(id);
    const updated = isFav ? favorites.filter(favId => favId !== id) : [...favorites, id];
    saveFavorites(updated);
  };

  // Categories list extraction
  const categories = useMemo(() => {
    return ["全部商品", ...Array.from(new Set(PRODUCTS_DATA.map(p => p.category)))];
  }, []);

  // Filter and Sort calculation
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS_DATA.filter(product => {
      const matchCat = selectedCategory === "全部商品" || product.category === selectedCategory;
      const normQuery = searchQuery.toLowerCase();
      const matchSearch = product.name.toLowerCase().includes(normQuery) ||
                          product.id.toLowerCase().includes(normQuery) ||
                          product.intro.toLowerCase().includes(normQuery) ||
                          product.vendor.toLowerCase().includes(normQuery);
      return matchCat && matchSearch;
    });

    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "stars") {
      result.sort((a, b) => b.stars - a.stars);
    }
    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className={`min-h-screen flex flex-col font-sans text-[#333230] bg-[#FCFBF9] selection:bg-brand-pink-light selection:text-brand-pink relative overflow-x-hidden ${
      fontSize === "md" ? "app-font-md" : fontSize === "lg" ? "app-font-lg" : "app-font-sm"
    }`}>
      
      {/* Decorative ambient blurred layout matching Logo palette */}
      <div className="absolute top-0 left-0 w-full h-[700px] overflow-hidden pointer-events-none z-0 opacity-30">
        <div className="absolute top-[-150px] left-[10%] w-[500px] h-[500px] rounded-full bg-brand-pink-light filter blur-[150px]" />
        <div className="absolute top-[100px] right-[5%] w-[450px] h-[450px] rounded-full bg-brand-blue-light filter blur-[130px]" />
        <div className="absolute top-[400px] left-[30%] w-[400px] h-[400px] rounded-full bg-brand-peach-light filter blur-[140px]" />
      </div>

      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#FCFBF9]/90 backdrop-blur-md border-b border-[#EFE8DE] transition-all">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <a href="#" className="flex items-center group focus:outline-none" id="brand-logo-link">
            <div className="flex flex-col justify-center">
              <span className="font-display text-[26px] tracking-[0.18em] font-normal text-[#333230] lowercase transition-colors group-hover:text-brand-pink leading-none">
                miss kelly
              </span>
            </div>
          </a>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            
            {/* Font Size Selector (Segmented Control) */}
            <div className="flex items-center gap-0.5 bg-[#FAF8F5] border border-[#EFE8DE] p-0.5 rounded-xl shadow-xs" id="font-size-controls">
              <span className="text-[10px] text-[#8C8375] font-bold px-2 uppercase tracking-wider hidden md:inline">
                字體
              </span>
              <button
                onClick={() => setFontSize("sm")}
                className={`px-3 py-1.5 text-xs rounded-lg font-semibold transition-all cursor-pointer ${
                  fontSize === "sm"
                    ? "bg-brand-pink text-white shadow-xs"
                    : "text-[#5C554B] hover:bg-[#FAF6F2] hover:text-brand-pink"
                }`}
                title="一般字體 (小)"
                id="font-size-btn-sm"
              >
                小 (A-)
              </button>
              <button
                onClick={() => setFontSize("md")}
                className={`px-3 py-1.5 text-xs rounded-lg font-semibold transition-all cursor-pointer ${
                  fontSize === "md"
                    ? "bg-brand-pink text-white shadow-xs"
                    : "text-[#5C554B] hover:bg-[#FAF6F2] hover:text-brand-pink"
                }`}
                title="放大字體 (中)"
                id="font-size-btn-md"
              >
                中 (A)
              </button>
              <button
                onClick={() => setFontSize("lg")}
                className={`px-3 py-1.5 text-xs rounded-lg font-semibold transition-all cursor-pointer ${
                  fontSize === "lg"
                    ? "bg-brand-pink text-white shadow-xs"
                    : "text-[#5C554B] hover:bg-[#FAF6F2] hover:text-brand-pink"
                }`}
                title="特大字體 (大)"
                id="font-size-btn-lg"
              >
                大 (A+)
              </button>
            </div>
            
            {/* Favorites tag */}
            {favorites.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-1.5 text-[11px] text-[#7C756C] bg-brand-pink-light border border-brand-pink/15 py-1.5 px-3.5 rounded-full"
              >
                <Heart className="w-3 h-3 text-brand-pink fill-brand-pink" />
                <span className="font-medium">已收藏 {favorites.length} 品項</span>
              </motion.div>
            )}
          </div>

        </div>
      </header>

      {/* Decorative top spacing */}
      <div className="pt-8" />

      {/* STICKY SEARCH & FILTER CONTROL PANEL */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-6 sticky top-[85px] sm:top-[88px] z-30 bg-[#FCFBF9]/95 backdrop-blur-md transition-all">
        <div className="bg-[#FAF8F5] border border-[#EFE8DE] rounded-2xl p-4 md:p-6 shadow-sm flex flex-col gap-5">
          
          {/* Row 1: Search and Sorting controls */}
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between w-full">
            
            {/* Elegant minimalistic Search */}
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A29A90]" />
              <input
                type="text"
                placeholder="搜尋美妝商品、ID、功效、廠家..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-3 rounded-xl border border-[#DFD5C6] bg-white text-xs text-[#333230] placeholder-[#B5AD9F] tracking-wide focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
                id="search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-[#FAF6F2] text-gray-400 hover:text-gray-600 transition-colors"
                  title="清除關鍵字"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sorting */}
            <div className="flex items-center gap-3 w-full lg:w-auto justify-end shrink-0">
              <span className="text-[11px] text-[#8C8375] font-medium flex items-center gap-1.5">
                <ArrowUpDown className="w-3.5 h-3.5 text-[#A29A90]" />
                排序
              </span>
              <div className="relative w-full sm:w-44">
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="w-full appearance-none bg-white border border-[#DFD5C6] rounded-xl pl-4 pr-10 py-2.5 text-xs text-[#524B41] font-medium focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue cursor-pointer"
                  id="sort-select"
                >
                  <option value="default">預設美學排序</option>
                  <option value="price-asc">價格：由低到高</option>
                  <option value="price-desc">價格：由高到低</option>
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#A39B90] text-[8px]">
                  ▼
                </div>
              </div>
            </div>

          </div>

          {/* Row 2: Category tabs */}
          <div className="flex flex-wrap items-center gap-2 border-t border-[#EFE8DE] pt-4 overflow-x-auto no-scrollbar">
            <span className="text-[11px] text-[#8C8375] mr-2 shrink-0 font-medium">保養 / 彩妝 / 工具：</span>
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              
              // Map elegant brand matching colors for category tags
              let activeStyle = "bg-brand-pink text-white border-brand-pink";
              if (cat === "保養") activeStyle = "bg-brand-pink text-white border-brand-pink";
              if (cat === "彩妝") activeStyle = "bg-brand-blue text-white border-brand-blue";
              if (cat === "專業美妝工具") activeStyle = "bg-brand-peach text-white border-brand-peach";
              if (cat === "香氛") activeStyle = "bg-[#9B8ABF] text-white border-[#9B8ABF]";
              if (cat === "其他") activeStyle = "bg-[#7A7266] text-white border-[#7A7266]";

              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all duration-300 focus:outline-none cursor-pointer shrink-0 ${
                    isActive 
                      ? activeStyle 
                      : "bg-white text-[#5C554B] border-[#E9E1D6]/70 hover:border-[#D0C4B4] hover:bg-[#FAF8F5]"
                  }`}
                  id={`category-tab-${cat}`}
                >
                  {cat}
                  <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[9px] ${
                    isActive ? "bg-white/20 text-white" : "bg-[#FAF5EF] text-[#8C8375]"
                  }`}>
                    {cat === "全部商品" 
                      ? PRODUCTS_DATA.length 
                      : PRODUCTS_DATA.filter(p => p.category === cat).length
                    }
                  </span>
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* MAIN PRODUCTS DISPLAY GRID - 1:1 Square layout with plenty of whitespace */}
      <main className="flex-1 max-w-7xl mx-auto px-6 md:px-12 py-8 relative z-10 w-full">
        
        {/* Results Info banner */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-xs text-[#958D82] font-light">
            共尋得 <span className="font-semibold text-[#333230]">{filteredProducts.length}</span> 項澄淨美妝單品
            {searchQuery && `，符合「${searchQuery}」關鍵字`}
          </p>
          
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("全部商品");
              }}
              className="text-xs text-brand-pink hover:underline font-semibold"
            >
              清除所有篩選
            </button>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          /* Empty Search & Filter State */
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-24 text-center flex flex-col items-center justify-center bg-white/40 border border-dashed border-[#DFD5C6] rounded-3xl"
          >
            <div className="w-14 h-14 rounded-full bg-brand-peach-light flex items-center justify-center text-brand-peach mb-4">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-display text-base text-[#333230] font-semibold mb-2">無符合條件之商品</h3>
            <p className="text-xs text-[#8C8375] max-w-md mx-auto px-6 leading-relaxed font-light">
              抱歉，我們目前沒有找到符合條件的商品。建議您試著減少篩選條件、變更關鍵字，或查看其他美妝分類。
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("全部商品");
              }}
              className="mt-6 px-5 py-2.5 bg-white hover:bg-brand-pink-light border border-[#DFD5C6] hover:border-brand-pink/35 text-xs font-semibold rounded-xl text-[#524B41] hover:text-brand-pink transition-all cursor-pointer"
            >
              顯示全部美妝商品
            </button>
          </motion.div>
        ) : (
          /* Product grid: Responsive bento-like premium layout with perfect square aspect ratio image containers */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 md:gap-8">
            {filteredProducts.map((product) => {
              const isFav = favorites.includes(product.id);

              return (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="group bg-white rounded-2xl border border-[#EFE8DE] overflow-hidden hover:shadow-[0_15px_35px_rgba(215,200,185,0.2)] transition-all duration-500 flex flex-col h-full cursor-pointer"
                  onClick={() => setSelectedProduct(product)}
                  id={`product-card-${product.id}`}
                >
                  
                  {/* PERFECT SQUARE 1:1 IMAGE CONTAINER */}
                  <div className="relative aspect-square w-full overflow-hidden bg-[#FAF6F2] border-b border-[#FAF5EE]">
                    <img
                      id={`product-img-${product.id}`}
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    
                    {/* Dark gradient vignette overlay for upper buttons */}
                    <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/5 to-transparent pointer-events-none" />

                    {/* Category Label Overlay */}
                    <div className="absolute top-4 left-4">
                      <span className="text-[9px] tracking-widest uppercase font-bold px-2.5 py-1 rounded-lg bg-white/95 text-[#524B41] backdrop-blur-sm border border-black/5 shadow-sm">
                        {product.category}
                      </span>
                    </div>

                    {/* Heart/Favorite Button */}
                    <button
                      onClick={(e) => toggleFavorite(product.id, e)}
                      className="absolute top-3.5 right-3.5 p-2 rounded-full bg-white/90 hover:bg-white text-[#A29A90] hover:text-brand-pink border border-black/5 shadow-sm hover:scale-110 transition-all duration-300 focus:outline-none cursor-pointer"
                      title={isFav ? "取消收藏" : "加入我的最愛"}
                      id={`fav-btn-${product.id}`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? "text-brand-pink fill-brand-pink" : ""}`} />
                    </button>

                    {/* Smooth hover look details trigger */}
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="bg-white/95 text-[#333230] font-semibold text-xs px-4 py-2.5 rounded-full shadow-md backdrop-blur-sm flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                        <Eye className="w-3.5 h-3.5 text-[#8C8375]" />
                        品味細部與故事
                      </div>
                    </div>
                  </div>

                  {/* DETAILS CARD FOOTER */}
                  <div className="p-5 flex flex-col flex-1 bg-white">
                    


                    {/* Row 2: Beauty Item Name */}
                    <h3 className="font-sans text-sm sm:text-base text-[#333230] font-semibold line-clamp-1 mb-1.5 group-hover:text-brand-pink transition-colors">
                      {product.name}
                    </h3>

                    {/* Row 4: Elegant Short Description */}
                    <p className="text-xs text-[#7A7266] line-clamp-2 leading-relaxed mb-5 font-light">
                      {product.intro}
                    </p>

                    {/* Row 5: Pricing */}
                    <div className="mt-auto pt-4 border-t border-[#FAF5EE] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-xs sm:text-sm md:text-base font-semibold text-[#333230] tracking-tight mt-1 whitespace-nowrap">
                          NT$ {product.price.toLocaleString()} 元 {product.unit || ""}
                        </span>
                        {(product.id === "MK-B43" || product.id === "MK-B44" || product.id === "MK-F92" || product.id === "MK-F93" || product.id === "MK-B96" || product.id === "MK-B97" || product.id === "MK-M98" || product.id === "MK-M99" || product.id === "MK-N100" || product.id === "MK-N101" || product.id === "MK-N102" || product.id === "MK-E103" || product.id === "MK-E104" || product.id === "MK-E105" || product.id === "MK-E106" || product.id === "MK-E107") && (
                          <span className={`mt-1 text-[10px] md:text-xs px-1.5 py-0.5 font-bold rounded shrink-0 border ${
                            product.id === "MK-B96"
                              ? "bg-purple-50 text-purple-600 border-purple-200"
                              : product.id === "MK-N101"
                              ? "bg-blue-50 text-blue-600 border-blue-200"
                              : product.id === "MK-N102"
                              ? "bg-stone-100 text-stone-600 border-stone-200"
                              : product.id === "MK-M98" || product.id === "MK-N100" || product.id === "MK-F93"
                              ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                              : product.id === "MK-E103"
                              ? "bg-[#efebe9] text-[#5d4037] border-[#d7ccc8]"
                              : product.id === "MK-E104"
                              ? "bg-[#eceff1] text-[#37474f] border-[#cfd8dc]"
                              : product.id === "MK-E105"
                              ? "bg-[#fff8e1] text-[#ff8f00] border-[#ffe082]"
                              : product.id === "MK-E106"
                              ? "bg-slate-50 text-slate-500 border-slate-200"
                              : product.id === "MK-E107"
                              ? "bg-[#f9f5e8] text-[#8c7853] border-[#e8dfc7]"
                              : "bg-brand-pink-light text-brand-pink border-brand-pink/20"
                          }`}>
                            {product.id === "MK-B43" ? "180ml" : product.id === "MK-B44" ? "100ml" : product.id === "MK-F92" ? "蜜桃" : product.id === "MK-F93" ? "森林私語" : product.id === "MK-B96" ? "薰衣草" : product.id === "MK-B97" ? "玫瑰" : product.id === "MK-M98" ? "積雪草" : product.id === "MK-M99" ? "玫瑰" : product.id === "MK-N101" ? "水潤" : product.id === "MK-N102" ? "鑽石" : product.id === "MK-N100" ? "綠色" : product.id === "MK-E103" ? "1號深咖啡" : product.id === "MK-E104" ? "2號灰咖色" : product.id === "MK-E105" ? "3號淺咖啡" : product.id === "MK-E106" ? "5號淺灰色" : product.id === "MK-E107" ? "7號亞麻色" : "1000ml"}
                          </span>
                        )}
                      </div>
                      {product.name.includes("93%強效淨白去垢升級版牙膏") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("藍色") ? "bg-blue-50 text-blue-600 border-blue-200" :
                          product.name.includes("白色") ? "bg-stone-50 text-stone-700 border-stone-300" :
                          product.name.includes("紅色") ? "bg-red-50 text-red-600 border-red-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("藍色") ? "藍色款" :
                           product.name.includes("白色") ? "白色款" :
                           product.name.includes("紅色") ? "紅色款" : ""}
                        </span>
                      )}
                      {product.name.includes("pororo兒童牙膏") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("哈密瓜") ? "bg-lime-50 text-lime-700 border-lime-200" :
                          product.name.includes("蘋果") ? "bg-red-50 text-red-600 border-red-200" :
                          product.name.includes("綜合水果") ? "bg-pink-100 text-pink-700 border-pink-300" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("哈密瓜") ? "哈密瓜" :
                           product.name.includes("蘋果") ? "蘋果" :
                           product.name.includes("綜合水果") ? "綜合水果" : ""}
                        </span>
                      )}
                      {product.name.includes("秀膚生 Cell Fusion C") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("舒緩冰感保濕面膜") ? "bg-blue-50 text-blue-600 border-blue-200" :
                          product.name.includes("積雪草涼感舒緩面膜") ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("舒緩冰感保濕面膜") ? "舒緩冰感" :
                           product.name.includes("積雪草涼感舒緩面膜") ? "積雪草涼感" : ""}
                        </span>
                      )}
                      {product.name.includes("飯店療癒保濕香氛沐浴露") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("No.20 全新桑塔爾") ? "bg-blue-50 text-blue-600 border-blue-200" :
                          product.name.includes("No.21 London Musk") ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                          product.name.includes("NO.07 Hotel Wood") ? "bg-stone-50 text-stone-600 border-stone-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("No.20 全新桑塔爾") ? "No.20 全新桑塔爾" :
                           product.name.includes("No.21 London Musk") ? "No.21 London Musk" :
                           product.name.includes("NO.07 Hotel Wood") ? "NO.07 Hotel Wood" : ""}
                        </span>
                      )}
                      {product.name.includes("兒童潔面慕斯") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("玫瑰") ? "bg-rose-50 text-rose-600 border-rose-200" :
                          product.name.includes("薰衣草") ? "bg-violet-50 text-violet-600 border-violet-200" :
                          product.name.includes("蜂膠茶樹") ? "bg-amber-50 text-amber-700 border-amber-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("玫瑰") ? "玫瑰" :
                           product.name.includes("薰衣草") ? "薰衣草" :
                           product.name.includes("蜂膠茶樹") ? "蜂膠茶樹" : ""}
                        </span>
                      )}
                      {product.name.includes("塗抹式微針精華") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("100針日常型") ? "bg-slate-100 text-slate-700 border-slate-300" :
                          product.name.includes("300針中度型") ? "bg-slate-100 text-slate-700 border-slate-300" :
                          product.name.includes("微晶全效修護面霜") ? "bg-slate-100 text-slate-700 border-slate-300" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("100針日常型") ? "100針日常型" :
                           product.name.includes("300針中度型") ? "300針中度型" :
                           product.name.includes("微晶全效修護面霜") ? "微晶全效修護面霜" : ""}
                        </span>  
                      )}
                      {product.name.includes("飯店療癒保濕香氛身體乳") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("No.20 全新桑塔爾") ? "bg-blue-50 text-blue-600 border-blue-200" :
                          product.name.includes("NO.07 Hotel Wood") ? "bg-stone-50 text-stone-600 border-stone-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("No.20 全新桑塔爾") ? "No.20 全新桑塔爾" :
                           product.name.includes("NO.07 Hotel Wood") ? "NO.07 Hotel Wood" : ""}
                        </span>
                      )}
                      {product.name.includes("鑽石潤唇膏") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("粉色款") ? "bg-pink-50 text-pink-500 border-pink-200" :
                          product.name.includes("紅色款") ? "bg-red-50 text-red-600 border-red-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("粉色款") ? "粉色款" :
                           product.name.includes("紅色款") ? "紅色款" : ""}
                        </span>    
                       )}
                      {product.name.includes("植物5分鐘快速染髮(白髮專用)") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("淺棕") ? "bg-amber-50 text-amber-600 border-amber-200" :
                          product.name.includes("深棕") ? "bg-stone-100 text-stone-800 border-stone-300" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("淺棕") ? "淺棕色" :
                           product.name.includes("深棕") ? "深棕色" : ""}
                        </span>
                      )}
                      {product.name.includes("塔羅玫瑰系列口紅") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("03") ? "bg-rose-50 text-rose-600 border-rose-200" :
                          product.name.includes("05") ? "bg-rose-100 text-rose-800 border-rose-300" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("03") ? "裸玫瑰色" :
                           product.name.includes("05") ? "深玫瑰色" : ""}
                        </span>
                      )}
                      {product.name.includes("香水籽浪漫潤澤身體乳") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("茉莉") ? "bg-amber-50 text-amber-700 border-amber-200" :
                          product.name.includes("玫瑰") ? "bg-rose-50 text-rose-600 border-rose-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("茉莉") ? "茉莉" :
                           product.name.includes("玫瑰") ? "玫瑰" : ""}
                        </span>
                      )}
                      {product.name.includes("香水籽浪漫潤澤沐浴露") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("茉莉") ? "bg-amber-50 text-amber-700 border-amber-200" :
                          product.name.includes("玫瑰") ? "bg-rose-50 text-rose-600 border-rose-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("茉莉") ? "茉莉" :
                           product.name.includes("玫瑰") ? "玫瑰" : ""}
                        </span>  
                      )}
                      {product.name.includes("香氛籽玫瑰身體噴霧") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("玫瑰") ? "bg-rose-50 text-rose-600 border-rose-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("玫瑰") ? "玫瑰" : ""}
                        </span>
                      )}
                      {product.name.includes("提亮臥蠶陰影筆") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("藍") ? "bg-sky-50 text-sky-600 border-sky-200" :
                          product.name.includes("棕") ? "bg-amber-50 text-amber-600 border-amber-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("藍") ? "藍" :
                           product.name.includes("棕") ? "棕" : ""}
                        </span>  
                      )}
                      {product.name.includes("純素保養系列") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("藍繡球玻尿酸深層保濕精華") ? "bg-sky-50 text-sky-600 border-sky-200" :
                          product.name.includes("粉紅番石榴谷胱甘肽精華") ? "bg-pink-50 text-brand-pink border-brand-pink/20" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("藍繡球玻尿酸深層保濕精華") ? "玻尿酸" :
                           product.name.includes("粉紅番石榴谷胱甘肽精華") ? "谷胱甘肽" : ""}
                        </span>   
                      )}
                      {product.name.includes("完美遮瑕氣墊粉餅SPF50+. PA++++ ") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("21") ? "bg-pink-50 text-brand-pink border-brand-pink/20" :
                          product.name.includes("23") ? "bg-pink-50 text-brand-pink border-brand-pink/20" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("21") ? " 2-BP 奶油高光" :
                           product.name.includes("23") ? "3-BP亞麻高光" : ""}
                        </span>
                      )}
                      {product.name.includes("芒果籽保濕香氛護手霜") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("#17無花果") ? "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200" :
                          product.name.includes("#02花店") ? "bg-pink-50 text-pink-600 border-pink-200" :
                          product.name.includes("#05皂香") ? "bg-sky-50 text-sky-600 border-sky-200" :
                          product.name.includes("#07五星級木香/飯店") ? "bg-stone-50 text-stone-600 border-stone-200" :
                          product.name.includes("#13扁柏/檜木") ? "bg-teal-50 text-teal-700 border-teal-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("#17無花果") ? " #17無花果" :
                           product.name.includes("#02花店") ? "#02花店" :
                           product.name.includes("#05皂香") ? "#05皂香" :
                           product.name.includes("#07五星級木香/飯店") ? "#07五星級木香/飯店" :
                           product.name.includes("#13扁柏/檜木") ? "#13扁柏/檜木" :""}
                        </span>  
                      )}
                      {product.name.includes("最新款完美無瑕粉底液") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("自然色調") ? "bg-amber-50 text-amber-800 border-amber-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("自然色調") ? "自然色調" : ""}
                        </span>  
                       )}
                      {product.name.includes("專業持久柔霧氣墊粉餅") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("#19") ? "bg-amber-50 text-amber-700 border-amber-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("#19") ? "白皙象牙色" : ""}
                        </span>   
                      )}
                      {product.name.includes("Essential精華系列面膜") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("膠原蛋白精華") ? "bg-pink-50 text-pink-600 border-pink-200" :
                          product.name.includes("玻尿酸精華") ? "bg-sky-50 text-sky-600 border-sky-200" :
                          product.name.includes("茶樹精華") ? "bg-green-100 text-green-800 border-green-300" :
                          product.name.includes("維他命C精華") ? "bg-yellow-50 text-yellow-600 border-yellow-200" :
                          product.name.includes("神經醯胺精華") ? "bg-orange-50 text-orange-600 border-orange-200" :
                          product.name.includes("積雪草精華") ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                          product.name.includes("玫瑰PDRN精華") ? "bg-rose-100 text-rose-700 border-rose-300" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("膠原蛋白精華") ? " 膠原蛋白精華" :
                           product.name.includes("玻尿酸精華") ? "玻尿酸精華" : 
                           product.name.includes("茶樹精華") ? "茶樹精華" :
                           product.name.includes("維他命C精華") ? "維他命C精華" :
                           product.name.includes("神經醯胺精華") ? "神經醯胺精華" :
                           product.name.includes("積雪草精華") ? "積雪草精華" :
                           product.name.includes("玫瑰PDRN精華") ? "玫瑰PDRN精華" :""}
                        </span>
                      )}
                      {product.name.includes("實感深層全效面膜") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("紫色") ? "bg-purple-50 text-purple-600 border-purple-200" :
                          product.name.includes("黃色") ? "bg-yellow-50 text-yellow-700 border-yellow-200" :
                          product.name.includes("藍色") ? "bg-blue-50 text-blue-600 border-blue-200" :
                          product.name.includes("粉色") ? "bg-pink-50 text-pink-600 border-pink-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("紫色") ? "PDRN魚子" :
                           product.name.includes("黃色") ? "維他命菸鹼醯胺" :
                           product.name.includes("藍色") ? "多重保濕鎮靜" :
                           product.name.includes("粉色") ? "膠原蛋白" :""}
                        </span>    
                      )}
                      {product.name.includes("蓮蓬頭過濾器") && (
                        <span className={`text-[10px] md:text-xs px-2.5 py-1 rounded-full font-semibold border tracking-wider shadow-sm shrink-0 ${
                          product.name.includes("檸檬") ? "bg-yellow-50 text-yellow-600 border-yellow-200" :
                          product.name.includes("芬多精") ? "bg-green-50 text-green-600 border-green-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {product.name.includes("檸檬") ? "檸檬" :
                           product.name.includes("芬多精") ? "芬多精" : ""}
                        </span>
                      )}
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </div>
        )}
      </main>



      {/* FOOTER */}
      <footer className="bg-white border-t border-[#EFE8DE] py-12 md:py-16 relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="font-display text-[26px] tracking-[0.2em] font-normal text-[#333230] lowercase">
              miss kelly
            </span>
          </div>

          <div className="flex flex-col items-center md:items-end text-center md:text-right">
          </div>

        </div>
      </footer>


      {/* DETAIL MODAL FOR IMMERSIVE STORY VIEWING */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            {/* Dark glass backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 cursor-pointer"
              onClick={() => setSelectedProduct(null)}
            />

            {/* Modal Box */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: "spring", damping: 25, stiffness: 220 }}
                className="bg-[#FCFBF9] w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl pointer-events-auto flex flex-col md:flex-row border border-[#EFE8DE] max-h-[90vh] md:max-h-[80vh]"
              >
                
                {/* 1:1 Aspect ratio square image side */}
                <div className="relative w-full md:w-[38%] aspect-square md:aspect-auto bg-[#FAF6F2] overflow-hidden">
                  <img
                    id={`detail-img-${selectedProduct.id}`}
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Category Pill Tag Overlay */}
                  <span className="absolute top-4 left-4 text-[9px] tracking-widest uppercase font-bold px-2.5 py-1 rounded-lg bg-white/95 text-[#524B41] backdrop-blur-sm border border-black/5 shadow-sm">
                    {selectedProduct.category}
                  </span>

                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="md:hidden absolute top-3.5 right-3.5 p-1.5 rounded-full bg-black/40 text-white backdrop-blur-sm hover:bg-black/60 transition-colors focus:outline-none cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Info Text details side */}
                <div className="w-full md:w-[62%] p-6 sm:p-8 flex flex-col overflow-y-auto bg-white">
                  
                  {/* Desktop close button */}
                  <div className="hidden md:flex justify-end mb-2">
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 transition-colors cursor-pointer"
                      title="關閉視窗"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>



                  {/* Name and Rating */}
                  <h3 className="font-sans text-lg sm:text-xl text-black font-bold mb-2 leading-snug">
                    {selectedProduct.name}
                  </h3>

                  {/* Short Introduction */}
                  <p className="text-xs text-black font-semibold leading-relaxed mb-4">
                    {selectedProduct.intro}
                  </p>

                  {/* Immersive Story */}
                  <div className="space-y-2 mb-6">
                    <span className="text-[10px] uppercase tracking-widest text-black/70 font-bold">美學故事與配方</span>
                    <p className="text-xs text-black leading-relaxed font-normal whitespace-pre-line">
                      {selectedProduct.story}
                    </p>
                  </div>

                  {/* Specifications */}
                  <div className="bg-[#FAF8F5] border border-[#EFE8DE] rounded-xl p-3.5 space-y-1.5 mb-6">
                    <span className="text-[10px] uppercase tracking-widest text-black/70 font-bold block">產品規格詳情</span>
                    <p className="text-[11px] text-black leading-relaxed font-normal">
                      {selectedProduct.specs}
                    </p>
                  </div>

                  {/* Pricing and Bottom Action bar */}
                  <div className="mt-auto pt-4 border-t border-[#FAF5EE] flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-black tracking-tight">
                        NT$ {selectedProduct.price.toLocaleString()} 元 {selectedProduct.unit || ""}
                      </span>
                      {(selectedProduct.id === "MK-B43" || selectedProduct.id === "MK-B44" || selectedProduct.id === "MK-N61" || selectedProduct.id === "MK-N62" || selectedProduct.id === "MK-N63" || selectedProduct.id === "MK-A71" || selectedProduct.id === "MK-T91" || selectedProduct.id === "MK-F92" || selectedProduct.id === "MK-F93" || selectedProduct.id === "MK-B96" || selectedProduct.id === "MK-B97" || selectedProduct.id === "MK-M98" || selectedProduct.id === "MK-M99" || selectedProduct.id === "MK-N100" || selectedProduct.id === "MK-N101" || selectedProduct.id === "MK-N102" || selectedProduct.id === "MK-E103" || selectedProduct.id === "MK-E104" || selectedProduct.id === "MK-E105" || selectedProduct.id === "MK-E106" || selectedProduct.id === "MK-E107") && (
                        <span className={`text-[10px] md:text-xs px-2 py-0.5 font-bold rounded shrink-0 border ${
                          selectedProduct.id === "MK-B96"
                            ? "bg-purple-50 text-purple-600 border-purple-200"
                            : selectedProduct.id === "MK-N101"
                            ? "bg-blue-50 text-blue-600 border-blue-200"
                            : selectedProduct.id === "MK-N102"
                            ? "bg-stone-100 text-stone-600 border-stone-200"
                            : selectedProduct.id === "MK-M98" || selectedProduct.id === "MK-N100"
                            ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                            : selectedProduct.id === "MK-E103"
                            ? "bg-[#efebe9] text-[#5d4037] border-[#d7ccc8]"
                            : selectedProduct.id === "MK-E104"
                            ? "bg-[#eceff1] text-[#37474f] border-[#cfd8dc]"
                            : selectedProduct.id === "MK-E105"
                            ? "bg-[#fff8e1] text-[#ff8f00] border-[#ffe082]"
                            : selectedProduct.id === "MK-E106"
                            ? "bg-slate-50 text-slate-500 border-slate-200"
                            : selectedProduct.id === "MK-E107"
                            ? "bg-[#f9f5e8] text-[#8c7853] border-[#e8dfc7]"
                            : "bg-brand-pink-light text-brand-pink border-brand-pink/20"
                        }`}>
                          {selectedProduct.id === "MK-B43" ? "180ml" : selectedProduct.id === "MK-B44" ? "100ml" : selectedProduct.id === "MK-N62" ? "220ml" : selectedProduct.id === "MK-N63" ? "470ml" : selectedProduct.id === "MK-A71" ? "150ml" : selectedProduct.id === "MK-F92" ? "蜜桃" : selectedProduct.id === "MK-F93" ? "森林私語" : selectedProduct.id === "MK-B96" ? "薰衣草" : selectedProduct.id === "MK-B97" ? "玫瑰" : selectedProduct.id === "MK-M98" ? "積雪草" : selectedProduct.id === "MK-M99" ? "玫瑰" : selectedProduct.id === "MK-N101" ? "水潤" : selectedProduct.id === "MK-N102" ? "鑽石" : selectedProduct.id === "MK-N100" ? "綠色" : selectedProduct.id === "MK-E103" ? "1號深咖啡" : selectedProduct.id === "MK-E104" ? "2號灰咖色" : selectedProduct.id === "MK-E105" ? "3號淺咖啡" : selectedProduct.id === "MK-E106" ? "5號淺灰色" : selectedProduct.id === "MK-E107" ? "7號亞麻色" : "1000ml"}
                        </span>
                      )}
                    </div>

                    {selectedProduct.name.includes("93%強效淨白去垢升級版牙膏") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("藍色") ? "bg-blue-50 text-blue-600 border-blue-200" :
                        selectedProduct.name.includes("白色") ? "bg-stone-50 text-stone-700 border-stone-300" :
                        selectedProduct.name.includes("紅色") ? "bg-red-50 text-red-600 border-red-200" :
                        "bg-amber-50 text-amber-600 border-amber-200"
                      }`}>
                        {selectedProduct.name.includes("藍色") ? "藍色去黃防牙結石" :
                         selectedProduct.name.includes("白色") ? "白色美白牙齒" :
                         selectedProduct.name.includes("紅色") ? "紅色深層清潔去口臭" : ""}
                      </span>
                    )}
                      {selectedProduct.name.includes("秀膚生 Cell Fusion C") && (
                        <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                          selectedProduct.name.includes("舒緩冰感保濕面膜") ? "bg-blue-50 text-blue-600 border-blue-200" :
                          selectedProduct.name.includes("積雪草涼感舒緩面膜") ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {selectedProduct.name.includes("舒緩冰感保濕面膜") ? "藍色～冰感" :
                           selectedProduct.name.includes("積雪草涼感舒緩面膜") ? "綠色～積雪草" : ""}
                        </span>
                    )}
                      {selectedProduct.name.includes("鑽石潤唇膏") && (
                        <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                          selectedProduct.name.includes("粉色款") ? "bg-pink-50 text-pink-500 border-pink-200" :
                          selectedProduct.name.includes("紅色款") ? "bg-red-50 text-red-600 border-red-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {selectedProduct.name.includes("粉色款") ? "粉色款" :
                           selectedProduct.name.includes("紅色款") ? "紅色款" : ""}
                        </span>    
                    )}
                      {selectedProduct.name.includes("飯店療癒保濕香氛沐浴露") && (
                        <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                          selectedProduct.name.includes("No.20 全新桑塔爾") ? "bg-blue-50 text-blue-600 border-blue-200" :
                          selectedProduct.name.includes("No.21 London Musk") ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                          selectedProduct.name.includes("NO.07 Hotel Wood") ? "bg-stone-50 text-stone-600 border-stone-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {selectedProduct.name.includes("No.20 全新桑塔爾") ? "No.20 全新桑塔爾" :
                           selectedProduct.name.includes("No.21 London Musk") ? "No.21 London Musk" :
                           selectedProduct.name.includes("NO.07 Hotel Wood") ? "NO.07 Hotel Wood" : ""}
                        </span>
                    )}
                      {selectedProduct.name.includes("pororo兒童牙膏") && (
                        <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                          selectedProduct.name.includes("哈密瓜") ? "bg-lime-50 text-lime-700 border-lime-200" :
                          selectedProduct.name.includes("蘋果") ? "bg-red-50 text-red-600 border-red-200" :
                          selectedProduct.name.includes("綜合水果") ? "bg-pink-100 text-pink-700 border-pink-300" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {selectedProduct.name.includes("哈密瓜") ? "哈密瓜" :
                           selectedProduct.name.includes("蘋果") ? "蘋果" :
                           selectedProduct.name.includes("綜合水果") ? "綜合水果" : ""}
                        </span>
                    )}
                      {selectedProduct.name.includes("飯店療癒保濕香氛身體乳") && (
                        <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                          selectedProduct.name.includes("No.20 全新桑塔爾") ? "bg-blue-50 text-blue-600 border-blue-200" :
                          selectedProduct.name.includes("NO.07 Hotel Wood") ? "bg-stone-50 text-stone-600 border-stone-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {selectedProduct.name.includes("No.20 全新桑塔爾") ? "No.20 全新桑塔爾" :
                           selectedProduct.name.includes("NO.07 Hotel Wood") ? "NO.07 Hotel Wood" : ""}
                        </span>
                    )}
                      {selectedProduct.name.includes("兒童潔面慕斯") && (
                        <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                          selectedProduct.name.includes("玫瑰") ? "bg-rose-50 text-rose-600 border-rose-200" :
                          selectedProduct.name.includes("薰衣草") ? "bg-violet-50 text-violet-600 border-violet-200" :
                          selectedProduct.name.includes("蜂膠茶樹") ? "bg-amber-50 text-amber-700 border-amber-200" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {selectedProduct.name.includes("玫瑰") ? "玫瑰" :
                           selectedProduct.name.includes("薰衣草") ? "薰衣草" : 
                           selectedProduct.name.includes("蜂膠茶樹") ? "蜂膠茶樹" : ""}
                        </span>  
                    )}
                      {selectedProduct.name.includes("塗抹式微針精華") && (
                        <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                          selectedProduct.name.includes("100針日常型") ? "bg-slate-100 text-slate-700 border-slate-300" :
                          selectedProduct.name.includes("300針中度型") ? "bg-slate-100 text-slate-700 border-slate-300" :
                          selectedProduct.name.includes("微晶全效修護面霜") ? "bg-slate-100 text-slate-700 border-slate-300" :
                          "bg-amber-50 text-amber-600 border-amber-200"
                        }`}>
                          {selectedProduct.name.includes("100針日常型") ? "100針日常型" :
                           selectedProduct.name.includes("300針中度型") ? "300針中度型" : 
                           selectedProduct.name.includes("微晶全效修護面霜") ? "微晶全效修護面霜" : ""}
                        </span>       
                    )}
                    {selectedProduct.name.includes("植物5分鐘快速染髮(白髮專用)") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("淺棕") ? "bg-amber-50 text-amber-600 border-amber-200" :
                        selectedProduct.name.includes("深棕") ? "bg-stone-100 text-stone-800 border-stone-300" :
                        "bg-stone-50 text-stone-600 border-stone-200"
                      }`}>
                        {selectedProduct.name.includes("淺棕") ? "淺棕色" :
                         selectedProduct.name.includes("深棕") ? "深棕色" : ""}
                      </span>
                    )}
                    {selectedProduct.name.includes("提亮臥蠶陰影筆") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("藍") ? "bg-sky-50 text-sky-600 border-sky-200" :
                        selectedProduct.name.includes("棕") ? "bg-amber-50 text-amber-600 border-amber-200" :
                        "bg-stone-50 text-stone-600 border-stone-200"
                      }`}>
                        {selectedProduct.name.includes("藍") ? "藍" :
                         selectedProduct.name.includes("棕") ? "棕" : ""}
                      </span> 
                    )}
                    {selectedProduct.name.includes("塔羅玫瑰系列口紅") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("03") ? "bg-rose-50 text-rose-600 border-rose-200" :
                        selectedProduct.name.includes("05") ? "bg-rose-100 text-rose-800 border-rose-300" :
                        "bg-stone-50 text-stone-600 border-stone-200"
                      }`}>
                        {selectedProduct.name.includes("03") ? "裸玫瑰色" :
                         selectedProduct.name.includes("05") ? "深玫瑰色" : ""}
                      </span>
                    )}
                    {selectedProduct.name.includes("香水籽浪漫潤澤身體乳") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("茉莉") ? "bg-amber-50 text-amber-700 border-amber-200" :
                        selectedProduct.name.includes("玫瑰") ? "bg-rose-50 text-rose-600 border-rose-200" :
                        "bg-stone-50 text-stone-600 border-stone-200"
                      }`}>
                        {selectedProduct.name.includes("茉莉") ? "茉莉" :
                         selectedProduct.name.includes("玫瑰") ? "玫瑰" : ""}
                      </span>
                    )}
                    {selectedProduct.name.includes("香水籽浪漫潤澤沐浴露") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("茉莉") ? "bg-amber-50 text-amber-700 border-amber-200" :
                        selectedProduct.name.includes("玫瑰") ? "bg-rose-50 text-rose-600 border-rose-200" :
                        "bg-stone-50 text-stone-600 border-stone-200"
                      }`}>
                        {selectedProduct.name.includes("茉莉") ? "茉莉" :
                         selectedProduct.name.includes("玫瑰") ? "玫瑰" : ""}
                      </span>
                    )}
                    {selectedProduct.name.includes("香氛籽玫瑰身體噴霧") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("玫瑰") ? "bg-rose-50 text-rose-600 border-rose-200" :
                        "bg-stone-50 text-stone-600 border-stone-200"
                      }`}>
                        {selectedProduct.name.includes("玫瑰") ? "玫瑰" : ""}
                      </span>         
                    )}
                    {selectedProduct.name.includes("完美遮瑕氣墊粉餅SPF50+. PA++++") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("21") ? "bg-pink-50 text-brand-pink border-brand-pink/20" :
                        selectedProduct.name.includes("23") ? "bg-pink-50 text-brand-pink border-brand-pink/20" :
                        "bg-stone-50 text-stone-600 border-stone-200"
                      }`}>
                        {selectedProduct.name.includes("21") ? " 2-BP 奶油高光" :
                         selectedProduct.name.includes("23") ? "3-BP亞麻高光" : ""}
                      </span>
                    )}
                    {selectedProduct.name.includes("最新款完美無瑕粉底液") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("自然色調") ? "bg-amber-50 text-amber-800 border-amber-200" :
                        "bg-stone-50 text-stone-600 border-stone-200"
                      }`}>
                        {selectedProduct.name.includes("自然色調") ? "自然色調" : ""}
                      </span>
                    )}
                    {selectedProduct.name.includes("專業持久柔霧氣墊粉餅") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("#19") ? "bg-amber-50 text-amber-700 border-amber-200" :
                        "bg-stone-50 text-stone-600 border-stone-200"
                      }`}>
                        {selectedProduct.name.includes("#19") ? "白皙象牙色" : ""}
                      </span>  
                    )}
                    {selectedProduct.name.includes("Essential精華系列面膜") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("膠原蛋白精華") ? "bg-pink-50 text-pink-600 border-pink-200" :
                        selectedProduct.name.includes("玻尿酸精華") ? "bg-sky-50 text-sky-600 border-sky-200" :
                        selectedProduct.name.includes("茶樹精華") ? "bg-green-100 text-green-800 border-green-300" :
                        selectedProduct.name.includes("維他命C精華") ? "bg-yellow-50 text-yellow-600 border-yellow-200" :
                        selectedProduct.name.includes("神經醯胺精華") ? "bg-orange-50 text-orange-600 border-orange-200" :
                        selectedProduct.name.includes("積雪草精華") ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                        selectedProduct.name.includes("玫瑰PDRN精華") ? "bg-rose-100 text-rose-700 border-rose-300" :
                        "bg-stone-50 text-stone-600 border-stone-200"
                      }`}>
                        {selectedProduct.name.includes("膠原蛋白精華") ? "膠原蛋白精華" :
                         selectedProduct.name.includes("玻尿酸精華") ? "玻尿酸精華" : 
                         selectedProduct.name.includes("茶樹精華") ? "茶樹精華" : 
                         selectedProduct.name.includes("維他命C精華") ? "維他命C精華" : 
                         selectedProduct.name.includes("神經醯胺精華") ? "神經醯胺精華" : 
                         selectedProduct.name.includes("積雪草精華") ? "積雪草精華" : 
                         selectedProduct.name.includes("玫瑰PDRN精華") ? "玫瑰PDRN精華" : ""}
                      </span>
                    )}
                    {selectedProduct.name.includes("芒果籽保濕香氛護手霜") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("#17無花果") ? "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200" :
                        selectedProduct.name.includes("#02花店") ? "bg-pink-50 text-pink-600 border-pink-200" :
                        selectedProduct.name.includes("#05皂香") ? "bg-sky-50 text-sky-600 border-sky-200" :
                        selectedProduct.name.includes("#07五星級木香/飯店") ? "bg-stone-50 text-stone-600 border-stone-200" :
                        selectedProduct.name.includes("#13扁柏/檜木") ? "bg-teal-50 text-teal-700 border-teal-200" :
                        "bg-stone-50 text-stone-600 border-stone-200"
                      }`}>
                        {selectedProduct.name.includes("#17無花果") ? "#17無花果" :
                         selectedProduct.name.includes("#02花店") ? "#02花店" :
                         selectedProduct.name.includes("#05皂香") ? "#05皂香" :
                         selectedProduct.name.includes("#07五星級木香/飯店") ? "#07五星級木香/飯店" :
                         selectedProduct.name.includes("#13扁柏/檜木") ? "#13扁柏/檜木" :""}
                      </span>
                    )}
                    {selectedProduct.name.includes("實感深層全效面膜") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("紫色") ? "bg-purple-50 text-purple-600 border-purple-200" :
                        selectedProduct.name.includes("黃色") ? "bg-yellow-50 text-yellow-700 border-yellow-200" :
                        selectedProduct.name.includes("藍色") ? "bg-blue-50 text-blue-600 border-blue-200" :
                        selectedProduct.name.includes("粉色") ? "bg-pink-50 text-pink-600 border-pink-200" :
                        "bg-stone-50 text-stone-600 border-stone-200"
                      }`}>
                        {selectedProduct.name.includes("紫色") ? "PDRN魚子" :
                         selectedProduct.name.includes("黃色") ? "維他命菸鹼醯胺" :
                         selectedProduct.name.includes("藍色") ? "多重保濕鎮靜" :
                         selectedProduct.name.includes("粉色") ? "膠原蛋白" :""}
                      </span>        
                    )}
                    {selectedProduct.name.includes("蓮蓬頭過濾器") && (
                      <span className={`text-xs px-3 py-1.5 rounded-full font-bold border tracking-wider shadow-sm ${
                        selectedProduct.name.includes("檸檬") ? "bg-yellow-50 text-yellow-600 border-yellow-200" :
                        selectedProduct.name.includes("芬多精") ? "bg-green-50 text-green-600 border-green-200" :
                        "bg-stone-50 text-stone-600 border-stone-200"
                      }`}>
                        {selectedProduct.name.includes("檸檬") ? "檸檬" :
                         selectedProduct.name.includes("芬多精") ? "芬多精" : ""}
                      </span>
                    )}


                  </div>

                </div>

              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Announcement Modal */}
      <AnimatePresence>
        {showAnnouncement && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
              className="bg-white max-w-lg w-full rounded-2xl shadow-2xl border border-stone-100/80 overflow-hidden relative p-6 sm:p-8 flex flex-col z-10"
            >
              {/* Header */}
              <div className="flex items-center gap-2.5 border-b border-[#FAF5EE] pb-4 mb-5">
                <span className="text-xl md:text-2xl" role="img" aria-label="megaphone">📢</span>
                <h2 className="font-display text-xl md:text-2xl tracking-wide font-medium text-[#333230]">
                  網站公告
                </h2>
              </div>

              {/* Body Content */}
              <div className="space-y-4 text-sm sm:text-base text-[#524B41] font-light leading-relaxed mb-6">
                <div className="bg-[#FFF0F4] border border-brand-pink/10 text-brand-pink font-medium px-4 py-3.5 rounded-xl text-sm sm:text-base">
                  欲訂購商品，請將欲購買商品的商品卡片截圖，並註明購買數量，透過 <span className="font-bold">LINE</span> 或 <span className="font-bold">Messenger</span> 私訊傳送給我們。
                </div>
                <p className="font-normal text-black">
                  本網站僅提供商品瀏覽與預訂參考，無法直接於網站下單。
                </p>
                <p className="font-normal text-black">
                  收到您的訊息後，我們將盡快為您建立訂單，並與您確認訂購內容。
                </p>
                <p className="text-xs text-black pt-1 font-normal">
                  感謝您的支持與配合！
                </p>
              </div>

              {/* Live Font-Size Helper Block */}
              <div className="mb-6 bg-[#FAF8F5] border border-[#EFE8DE] p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
                <span className="text-xs text-[#524B41] font-bold flex items-center gap-1.5">
                  🔍 調整您的專屬閱讀字體：
                </span>
                <div className="flex items-center gap-0.5 bg-white border border-[#EFE8DE] p-0.5 rounded-lg">
                  <button
                    onClick={() => setFontSize("sm")}
                    className={`px-3 py-1.5 text-xs rounded font-semibold transition-all cursor-pointer ${
                      fontSize === "sm"
                        ? "bg-brand-pink text-white shadow-xs"
                        : "text-[#5C554B] hover:bg-[#FAF6F2] hover:text-brand-pink"
                    }`}
                  >
                    小 (A-)
                  </button>
                  <button
                    onClick={() => setFontSize("md")}
                    className={`px-3 py-1.5 text-xs rounded font-semibold transition-all cursor-pointer ${
                      fontSize === "md"
                        ? "bg-brand-pink text-white shadow-xs"
                        : "text-[#5C554B] hover:bg-[#FAF6F2] hover:text-brand-pink"
                    }`}
                  >
                    中 (A)
                  </button>
                  <button
                    onClick={() => setFontSize("lg")}
                    className={`px-3 py-1.5 text-xs rounded font-semibold transition-all cursor-pointer ${
                      fontSize === "lg"
                        ? "bg-brand-pink text-white shadow-xs"
                        : "text-[#5C554B] hover:bg-[#FAF6F2] hover:text-brand-pink"
                    }`}
                  >
                    大 (A+)
                  </button>
                </div>
              </div>

              {/* Action Footer */}
              <div className="flex justify-end pt-4 border-t border-[#FAF5EE]">
                <button
                  onClick={() => setShowAnnouncement(false)}
                  className="bg-brand-pink text-white font-medium px-5 py-3 rounded-xl text-xs sm:text-sm hover:bg-brand-pink/90 transition-all duration-300 active:scale-[0.97] cursor-pointer shadow-md shadow-brand-pink/15"
                >
                  已閱讀並了解訂購規則
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <Analytics />

    </div>
  );
}
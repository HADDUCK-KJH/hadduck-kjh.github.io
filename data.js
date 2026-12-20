// 사이트에 보이는 모든 내용이 이 파일에 있어요.
// 작품·이력·프로필을 바꾸려면 이 파일만 고치면 됩니다. 방법은 README.md를 보세요.
//
// 작은 규칙
// - 글자는 "큰따옴표" 안에 적어요. 여러 줄 글은 `백틱` 안에 그대로 줄을 바꿔 적어도 돼요.
// - 항목과 항목 사이에는 쉼표(,)를 넣어요.
// - 이미지 경로는 images 폴더 안의 파일 이름이에요. 예) "images/look1.jpg"

window.SITE = {
  profile: {
    nameKo: "김지혁",
    nameEn: "Kim Ji Hyeok",
    role: "Fashion Designer",
    school: "Dong-Eui University, Department of Fashion Design",
    statement: `유니폼을 해체합니다.
밀리터리 · 택티컬 의복을 분해해 올 풀림, 스트랩, 마모된 텍스처를 남긴 채 무채색으로 재구성합니다.
사투의 흔적을 품은 옷`,
    email: "hadduck9225@gmail.com",
    phone: "010-9022-2893",
    instagram: "@_hadduck",
    base: "Busan, KR",
  },

  // 작품 목록. 위에서부터 순서대로 보여요.
  works: [
    {
      id: "xnaas3or44p3iolatowv",
      name: "Deconstructed Uniform",
      project: "Graduation Fashion Collection",
      category: "Styling",
      color: "Black / Gray",
      year: 2026,
      desc: `단정한 테일러드 자켓의 형태를 부수고 거친 올 풀림, 얽힌 스트랩과 버클을 통해 반항적인 실루엣으로 재구성했다.
얼굴을 숨기는 메쉬 스카프와 챙이 낡은 블랙 캡은 익명성 속에서 폐쇄적인 무드를 연출한다.
하의에 무질서하게 늘어진 스트랩과 해체된 카고 포켓은 치열한 전장에서 거칠게 찢겨나간 전투복의 흔적을 보여준다.
극한의 사투 속에서 파괴되어 버린 특수부대원의 전술복을 올블랙과 해체주의적으로 완성했다.`,
      fabric: `JACKET - SHELL COTTON 100% COLORING 1 COTTON 100% COLORING 2 SUEDE COLORING 3 RAMIE 80% COTTON 20%
PANTS -  SHELL COTTON 100% COLORING 1 COTTON 100% COLORING 2 SUEDE COLORING 3 RAMIE 80% COTTON 20%
CAPS -  SHELL COTTON 100% COLORING 1 COTTON 100% COLORING 2 RAMIE 80% COTTON 20%
STRAP 1 - SHELL COTTON 100% COLORING 1 COTTON 100% COLORING 2 RAMIE 80% COTTON 20%
STRAP 2 - COTTON 100%
STRAP 3 - POLYESTER 100%`,
      photos: [
        "images/6acdc8b81894512410a3ba9476e8a245.jpg",
        "images/bcf2106d7cbc4d6b8707d98eaee7c610.jpg",
        "images/a8e6c442251228c678f5d89546f8ad90.jpg",
        "images/75a74bd3c55e2a945ca06b60f6432495.jpg",
        "images/6122433a660ba542fb0a74199575e888.jpg",
        "images/75896cc2c2b19930c1dfd87d52314054.jpg",
        "images/8593c4fe33e56f32274957a364bee504.jpg",
        "images/a12a23641bcbab162a76702c5c965566.jpg",
        "images/a928ac606aea40d628df33f05b10d3c6.jpg",
        "images/fa09372f1f2f5e2097626613b9b33135.jpg",
        "images/4ab649b896fee584ac3ba5ff464cff39.jpg",
        "images/8d8e03fdc2bf344a67669ee0c58e63a9.jpg",
        "images/ce667357fad36a5f373f3ffe29037732.jpg",
        "images/3f2f55cc73fc7b3d8ddd13b8d9feef2e.jpg",
        "images/a3f4661dfc7d5da67f42b9f6ef8f2ab7.jpg",
      ],
      illustration: {
        cover: "images/c8119fdd3d8e51b9b5820f4155428af3.jpg",
        set: [
          "images/2a5b16ca9e59fa35f32cc008fdf2252f.jpg",
          "images/95200aa90558d857c75c4f07ebe3872f.jpg",
        ],
        top: [
          "images/e9fb68b7af939f197d5d7072e600630e.jpg",
          "images/25426f1dd558e71ec52548e35ac93313.jpg",
        ],
        bottom: [
          "images/c1b7ae32d240025605909ae7c2c7817a.jpg",
          "images/72c67a1cc8f5efbb53ea347cabd9c544.jpg",
        ],
      },
      pattern: {
        cover: "images/50879291b6dab00d6c176302609f7dd4.jpg",
        top: [
          "images/fcf45beb2530b3707f67c6aa88344957.png",
          "images/a1d881227de6a5cd81b19fde74b19add.png",
        ],
        bottom: [
          "images/5928c2f90deae6a3ea47540617ce8dca.png",
          "images/f513df873cc0715d28f2bc4502999fe2.png",
        ],
        pattern: [
          "images/620e3fac06bcdcecff0d13fa92cf0c3b.png",
          "images/3da61bcc6f4f5dac0a816437b8e52734.png",
        ],
        labels: {
          bottom: ["Mixed Cargo Pants", "믹스 카고 팬츠"],
          top: ["Paneled Tailored Jacket", "패널드 테일러드 자켓"],
        },
      },
    },
    {
      id: "lgm3po6n3xf2o7rkkh3w",
      name: "Destroyed Tactical",
      project: "Graduation Fashion Collection",
      category: "Styling",
      color: "Black",
      year: 2026,
      desc: `블랙 캡과 스카프는 극한의 환경 속 철저한 익명성을 보장한다.
양팔을 따라 늘어진 스트랩과 찢겨나간 원단은 치열한 사투의 흔적을 보여준다.
뒷판은 서로 다른 질감의 원단들을 구조적으로 결합해, 파괴된 군복을 연출하였다.
실전에서 마모된 전투복의 텍스처를 올블랙의 묵직한 실루엣 안에 거칠고 파괴적인 무드로 재탄생시켰다.`,
      fabric: `JACKET - SHELL COTTON 100% COLORING 1 COTTON 100% COLORING 2 SUEDE COLORING 3 RAMIE 80% COTTON 20%
PANTS -  SHELL COTTON 100% COLORING 1 COTTON 100% COLORING 2 SUEDE COLORING 3 RAMIE 80% COTTON 20%
CAPS -  SHELL COTTON 100% COLORING 1 COTTON 100% COLORING 2 RAMIE 80% COTTON 20%
STRAP 1 - SHELL COTTON 100% COLORING 1 COTTON 100% COLORING 2 RAMIE 80% COTTON 20%
STRAP 2 - COTTON 100%
STRAP 3 - POLYESTER 100%`,
      photos: [
        "images/61bf3f04d5311128c971c293e72e8d41.jpg",
        "images/7b9561b608c8e60fdcf01e8fe3f000ce.jpg",
        "images/e1292ef2db5e1783c6dafa2b6a341388.jpg",
        "images/5700fd3d2d4ab76185911a99081a50ce.jpg",
        "images/4e146e0a175675b41e2d0222e79068b2.jpg",
        "images/2d15c9a8a6bff76ac75db3cb890397f3.jpg",
        "images/df93cd1134bbf41cf7184ffacacc13b8.jpg",
        "images/e419f3c1f869ea51b4872c52d250f78d.jpg",
        "images/d2f0dc67194619a72056465df0cb3671.jpg",
        "images/e822764e087ce08bcaeb2bcd52aa08bf.jpg",
        "images/269c2eeb85b6eb3547a3b854c28f78ca.jpg",
        "images/e7a83af57e85f95724dfb33d856a1f8c.jpg",
        "images/a92b75c6a0461d4ad38245a6b2d0ab5a.jpg",
        "images/596bbdc246c56d384eb69a54cbf944b2.jpg",
      ],
      illustration: {
        cover: "images/7536db1e595bcd75f5b9e3fd5e906ef8.jpg",
        set: [
          "images/043ffed4adb60539921539497774d2d7.jpg",
          "images/e9b837566e565f27634458eb255be1fa.jpg",
        ],
        top: [
          "images/487bf7e645d07606c115eb27a5912394.jpg",
          "images/0cdca51dc125c43571925aa6e39b5448.jpg",
        ],
        bottom: [
          "images/a276d952d11aba65682a2192fa64b891.jpg",
          "images/e640af9810c67d3184ea429a40ae039e.jpg",
        ],
      },
      pattern: {
        cover: "images/c23267cbe0c1bda9b3d0e36ce24fbad2.jpg",
        top: [
          "images/27a60f3ce33a6e54985f2d6afbdb1878.png",
          "images/8f91ecc7eeb9f2efbd36a966628e1ed8.png",
        ],
        bottom: [
          "images/0e9ff591d0985e498a89498cb037fd2e.png",
          "images/f9d3a13e8162e37b19d198d0194df694.png",
          "images/43a8fa4491adebfc64a123d7a412bd3d.png",
          "images/e834529345585e273b603f71f7efeb93.jpg",
        ],
        pattern: [
          "images/cde14362ee15c02842c10e70275761c9.png",
          "images/812ea883951421b2a406e56959aecefd.png",
        ],
        labels: {
          bottom: ["Line Cargo Pants", "라인 카고 팬츠"],
          top: ["Field Cargo Jacket", "필드 카고 자켓"],
        },
      },
    },
  ],

  // 이력. group은 Experience, Education, Awards, Exhibitions & Projects,
  // Certifications, Skills, Languages, Other 중 하나예요.
  career: [
    {
      group: "Education",
      period: "2021.03 – 2027.02",
      title: "Dong-Eui University, Department of Fashion Design",
      note: "B.A. in Fashion Design",
    },
    {
      group: "Awards",
      period: "2024.11",
      title: "The 25th Korea Traditional Costume Competition — Encouragement Award, Illustration Category",
      org: "Busan Textile & Fashion Industry Federation",
      cert: "images/d22b141a507c190343a62e0483eae5bb.jpg",
    },
    {
      group: "Certifications",
      period: "2024.05",
      title: "GTQ (Graphic Technology Qualification) Level 2",
      org: "Korea Productivity Center",
      cert: "images/d5be132b88edcd9dfe6819c840961ec0.jpg",
    },
    {
      group: "Skills",
      period: "",
      title: "CLO3D",
      note: "Basic pattern editing, size checks, virtual simulation",
    },
    {
      group: "Skills",
      period: "",
      title: "Viim Studio",
      note: "3D design work",
    },
    {
      group: "Awards",
      period: "2026.10",
      title: "Grand Prize, 2026 Graduation Exhibition — Department of Fashion Design",
      org: "Dong-Eui University",
      cert: "images/1b3c718f446e5bc41898e1f95696c2f3.jpg",
    },
  ],
};

# hadduck-kjh.github.io

김지혁 패션 포트폴리오 사이트예요. GitHub Pages로 https://hadduck-kjh.github.io 에 올라가요.

## 파일 구성

| 파일 | 하는 일 |
| --- | --- |
| `data.js` | 사이트에 보이는 **모든 내용** (프로필, 작품, 이력). 내용을 바꿀 땐 이 파일만 고치면 돼요. |
| `index.html` | 디자인과 화면 동작. 내용을 바꿀 때는 건드리지 않아도 돼요. |
| `images/` | 작품 사진, 일러스트, 패턴, 상장 이미지 |
| `fabric-frame.webp` | 디자인에 쓰는 배경 이미지 |

## 작품 추가하기

1. **사진 올리기**: GitHub에서 `images` 폴더로 들어가 **Add file → Upload files**로 사진을 올려요.
   파일 이름은 영어·숫자·하이픈으로 짓는 게 좋아요. 예) `look3-01.jpg`, `look3-illust-set.jpg`
2. **`data.js` 열기**: 파일을 열고 연필 아이콘(Edit)을 눌러요.
3. **`works: [` 목록에 작품 하나 추가**: 맨 아래 작품의 `},` 바로 다음에 아래 내용을 붙여 넣고 고쳐요.
   목록에 적은 순서대로 화면에 보여요.

```js
    {
      id: "look3",                       // 주소에 쓰이는 이름. 영어·숫자·하이픈, 다른 작품과 겹치지 않게
      name: "New Work Title",            // 작품명
      project: "Graduation Fashion Collection", // 프로젝트 이름 (2개 이상이면 위에 탭이 생겨요)
      category: "Styling",
      color: "Black",                    // 소재 · 컬러
      year: 2027,
      desc: `첫 번째 줄 설명.
두 번째 줄 설명.`,                         // 여러 줄은 `백틱` 안에 그대로 줄바꿈
      fabric: `JACKET - SHELL COTTON 100%
PANTS - SHELL COTTON 100%`,               // 옷 하나당 한 줄. "옷 - 원단" 형식
      photos: [                          // 첫 번째 사진이 목록의 표지가 돼요
        "images/look3-01.jpg",
        "images/look3-02.jpg",
      ],
      illustration: {                    // 없으면 illustration: {}, 로 두면 칸이 안 보여요
        cover: "images/look3-illust-cover.jpg", // 목록 옆 작은 썸네일
        set: ["images/look3-illust-set.jpg"],
        top: ["images/look3-illust-top.jpg"],
        bottom: ["images/look3-illust-bottom.jpg"],
      },
      pattern: {                         // CLO 3D 패턴. 없으면 pattern: {},
        cover: "images/look3-clo-cover.jpg",
        top: ["images/look3-clo-top.png"],
        bottom: ["images/look3-clo-bottom.png"],
        pattern: ["images/look3-clo-pattern.png"],
        labels: {                        // 선택. 상의/하의 제목을 바꾸고 싶을 때
          top: ["Field Jacket", "필드 자켓"],
          bottom: ["Cargo Pants", "카고 팬츠"],
        },
      },
    },
```

4. 아래 **Commit changes**를 눌러 저장해요. 1~2분 뒤 사이트에 반영돼요.
   (바로 안 보이면 새로고침을 한두 번 해 보세요.)

## 이력 추가하기

`data.js`의 `career: [` 목록에 한 줄씩 넣어요. 같은 분류 안에서는 기간이 최근인 것이 위로 가요.

```js
    {
      group: "Awards",          // Experience, Education, Awards, Exhibitions & Projects,
                                // Certifications, Skills, Languages, Other 중 하나
      period: "2027.03",
      title: "수상 내용",
      org: "주최 기관",          // 선택
      note: "세부 내용",         // 선택
      cert: "images/award.jpg", // 선택. 넣으면 'View certificate' 링크가 생겨요
    },
```

## 프로필 바꾸기

`data.js` 맨 위 `profile: {` 안의 이름, 소개, 이메일, 전화, 인스타그램 등을 고치면 돼요.
값을 `""`로 비워 두면 그 줄은 화면에 안 보여요.

## 고친 뒤 화면이 비어 보이면

대부분 쉼표(`,`)나 따옴표가 빠진 경우예요.

- 항목 끝마다 쉼표가 있는지 확인해요.
- 글 안에 큰따옴표(`"`)를 쓰고 싶으면 그 글은 `백틱`으로 감싸요.
- GitHub에서 파일의 **History**로 들어가면 이전 버전으로 되돌릴 수 있어요.

컴퓨터에서 미리 보려면 `index.html`을 브라우저로 그냥 열면 돼요.

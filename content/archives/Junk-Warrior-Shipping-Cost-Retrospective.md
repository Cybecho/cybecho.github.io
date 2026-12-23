---
title: "과거의 나 죽이기 : 나는 정말 배송비를 80% 줄였을까?"
date: 2026-12-23
description: "학생 시절 해외 유통 사업을 하며 매크로로 배송비를 80% 줄였다고 믿었다. 3년 뒤 장부를 다시 열어 그 숫자가 어디서 나왔고 실제 비즈니스 임팩트는 어느 정도였는지 데이터로 검증하고 정정한 기록이다."
tags: ["Retrospective", "Data Analysis", "Automation", "Python", "Selenium", "GCP", "Business"]
featured_image: "/images/archives/junkwarrior-littly.webp"
categories: ["Retrospective"]
draft: false
---

- 취업을 준비하던 시절 포트폴리오에 “80% 원가 절감”이라고 적었는데, 이직을 준비하며 다시 보니 가장 유리한 모수만 고른 숫자가 아닌지 의심이 들었다.
- 3년 전 장부를 다시 열어, 매크로로 아낀 2만 원을 배송비, 매입가, 판매가, 사업 전체와 차례로 비교했다.
- 80%는 배송 한 건에서 가능한 최대치였고, 판매가로 보면 6.7%, 사업 전체로는 아무리 좋게 잡아도 매출의 약 6%였다. 그래서 그 숫자를 여기서 바로잡는다.

## 1. 동묘에서 시작한 용돈벌이

![정크워리어 리틀리 페이지. 빈티지 의류 사진 위에 판매 플랫폼 링크가 놓여 있다](/images/archives/junkwarrior-littly-side.webp#right)

아는 사람도 있겠지만, 나는 고등학교 때에는 음악과 패션 문화에 관심이 많아서, 동묘나 광장시장을 돌아다니며 물건을 사입해 팔았었다. 대학교에 와서는 이걸 조금 더 제대로 해보고 싶어, 해외 판매자들에게 소매식 경매로 물건을 떼어와 한국에 파는 유통 사업을 학부 내내 했었다. 사업의 구조는 아주 간단한 시세차익 유통모델, 즉 아비트라지 모델이었다. 

예시로, 2019년에서 2020년 무렵, 아크테릭스는 한국에서 아직 삼성의 이재용이 입는 비싸지만 낯선 브랜드였으나, 고프코어라는 삶의 형태가 조금씩 공유되면서 웃돈을 주고 사람들이 아크테릭스를 구매하는 현상을 발견하였다. 허나 아크테릭스는 당시에 캐나다나 영국에서는 우리나라의 밀레처럼 아저씨들이 입는 등산복 느낌이 강했었고, 나는 이 옷을 해외에서 60달러에서 100달러 사이에 사입해 한국에서 28만 원에서 40만 원에 팔았다. 같은 물건이 어디에 있느냐에 따라 값이 달라지는, 일종의 아비트라지 모델이었다.

이후에는 이 모델을 다른 품목으로도 적극적으로 넓혔다. 장부가 남아 있는 2021년 이후를 보면, 의류품목은 평균 19만 원에 사서 30만 원에 팔았다. 2023년의 주력 상품은 품목을 공개하기 어렵지만, 평균 16만 원에 사서 28만 원에 팔았다. 물론 이 차이가 전부 내 돈은 아니다. 배송비와 그 밖의 비용을 빼야 남는 돈이 나온다. 그래서 배송비를 줄이는 일에 관심이 갔다.

물론 모든 거래가 평균처럼 흘러가지는 않았다. 상품 한 건씩 떼어 놓고 보면 차이가 훨씬 크다.

```echarts {label="상품 한 건의 순이익. 가장 많이 남긴 거래는 29만 4,500원, 평균은 약 6만 2천 원, 가장 적게 남긴 거래는 100원, 가장 크게 잃은 거래는 7만 1,240원 손해다." height=370 mobile=350}
{
 "baseOption": {
  "title": {
   "text": "최고의 거래와 최악의 거래는 같은 달에 나왔다",
   "left": "center",
   "top": 0,
   "textStyle": {"fontSize": 18, "color": "#1f2937"},
   "subtext": "상품 한 건의 순이익, 2021년 이후 장부 기준",
   "subtextStyle": {"fontSize": 13, "color": "#6b7280"}
  },
  "grid": {"left": 8, "right": 8, "top": 66, "bottom": 4},
  "xAxis": {"type": "value", "min": -80000, "max": 300000, "show": false},
  "yAxis": {"type": "category", "inverse": true, "show": false, "data": ["가장 많이 남긴 거래", "평균", "가장 적게 남긴 거래", "가장 크게 잃은 거래"]},
  "series": [
   {
    "id": "bar",
    "type": "bar",
    "silent": true,
    "barWidth": 26,
    "barMinHeight": 3,
    "label": {"show": true, "fontSize": 15, "fontWeight": "bold", "color": "#1f2937"},
    "data": [
     {
      "value": 294500,
      "itemStyle": {"color": "#1d4ed8", "borderRadius": 3},
      "label": {"formatter": "+29만 4,500원", "position": "insideRight", "color": "#ffffff"}
     },
     {"value": 62000, "itemStyle": {"color": "#9ca3af", "borderRadius": 3}, "label": {"formatter": "약 +6만 2천 원", "position": "right"}},
     {"value": 100, "itemStyle": {"color": "#60a5fa", "borderRadius": 3}, "label": {"formatter": "+100원", "position": "right"}},
     {
      "value": -71240,
      "itemStyle": {"color": "#4b5563", "borderRadius": 3},
      "label": {"formatter": "−7만 1,240원", "position": "right"}
     }
    ]
   },
   {
    "id": "txt",
    "type": "scatter",
    "silent": true,
    "symbolSize": 0,
    "itemStyle": {"opacity": 1},
    "label": {
     "show": true,
     "position": "right",
     "distance": 0,
     "offset": [0, -28],
     "rich": {"t": {"fontSize": 15, "fontWeight": "bold", "color": "#1f2937"}, "s": {"fontSize": 14, "color": "#6b7280"}}
    },
    "data": [
     {"value": [-80000, "가장 많이 남긴 거래"], "label": {"formatter": "{t|가장 많이 남긴 거래}  {s|11만 원 → 40만 4,500원}"}},
     {"value": [-80000, "평균"], "label": {"formatter": "{t|평균}  {s|판매 기록 전체}"}},
     {"value": [-80000, "가장 적게 남긴 거래"], "label": {"formatter": "{t|가장 적게 남긴 거래}  {s|8만 원 → 8만 3천 원}"}},
     {"value": [-80000, "가장 크게 잃은 거래"], "label": {"formatter": "{t|가장 크게 잃은 거래}  {s|26만 7천 원 → 22만 원}"}}
    ]
   }
  ]
 },
 "media": [
  {
   "query": {"maxWidth": 519},
   "option": {
    "title": {"textStyle": {"fontSize": 16}, "subtextStyle": {"fontSize": 12}},
    "series": [
     {"id": "bar", "label": {"fontSize": 14}},
     {
      "id": "txt",
      "label": {"rich": {"t": {"fontSize": 14, "fontWeight": "bold", "color": "#1f2937"}, "s": {"fontSize": 12.5, "color": "#6b7280"}}}
     }
    ]
   }
  },
  {
   "option": {
    "title": {"textStyle": {"fontSize": 18}, "subtextStyle": {"fontSize": 13}},
    "series": [
     {"id": "bar", "label": {"fontSize": 15}},
     {
      "id": "txt",
      "label": {"rich": {"t": {"fontSize": 15, "fontWeight": "bold", "color": "#1f2937"}, "s": {"fontSize": 14, "color": "#6b7280"}}}
     }
    ]
   }
  }
 ]
}
```

재밌는 건 가장 많이 남긴 거래와 가장 크게 잃은 거래가 둘 다 2023년 10월 장부에 있고, 같은 브랜드의 빈티지 자켓이었다는 점이다. 하나는 오프라인에서 11만 원에 사서 40만 4,500원에 팔았다. 다른 하나는 해외에서 26만 7천 원에 사고 배송비로 2만 4천 원을 더 냈는데, 22만 원에 팔았다. 가장 적게 남긴 거래는 8만 원에 산 스니커즈였다. 8만 3천 원에 팔고 택배비 2,900원을 내니 딱 100원이 남았다.

당시 이 매크로를 만들면서 작성한 “하루 20달러 파밍” 프로젝트 글들이다.

- [하루 20달러 파밍 1](/posts/%ED%95%98%EB%A3%A8-20%EB%8B%AC%EB%9F%AC-%ED%8C%8C%EB%B0%8D-1/) (2023.04.26): 무료 클라우드 서버에 자동화 환경 만들기
- [하루 20달러 파밍 2](/posts/%ED%95%98%EB%A3%A8-20%EB%8B%AC%EB%9F%AC-%ED%8C%8C%EB%B0%8D-2/) (2023.04.28): 댓글 자동 작성 매크로
- [하루 20달러 파밍 3](/posts/%ED%95%98%EB%A3%A8-20%EB%8B%AC%EB%9F%AC-%ED%8C%8C%EB%B0%8D-3/) (2023.05.01): 계정 자동 생성 매크로

허나, 나는 이 사업을 더 키우기보다는 취업해서 경험을 쌓고 싶다는 생각이 들어, 2024년 3월경 문을 닫았다. (그리고 무엇보다, 이때의 나는 나의 '취향' 을 팔았기에, 내 취향이 바뀜에 따라 자연스럽게 사업에도 관심이 떨어지는 지속성이 떨어지는 사업 모델을 영위하고 있어 접은 이유가 가장 큰 것 같다.)

## 2. 80%라는 숫자가 의심스러워졌다

나는 학생 창업이었기에, 장사를 하면서 컴퓨터공학도 자연스럽게 습득하게 되었으며, 배운 걸 비즈니스에 써먹고 싶어서 매크로를 만들어, 배송비를 아끼는 효과도 봤다.

그런데 내가 장사를 접고, 본격적으로 취업을 준비할 때는 마음이 간절했는지, 당시 경험을 가장 극적인 숫자를 골라 포트폴리오에 “80% 원가 절감”이라고 적었었다. 그리고 그 표현을 담은 이력서로 몇몇 회사에 합격도 하고, 지금 회사도 사실 그 숫자를 사용하여 합격한 회사 중 하나이다... (이 숫자 하나로 취업했다는건 절대 아니지만! 양심의 가책이 느껴진다.)

그런데, 이번에 이직을 준비하면서도 예전 기억과 기록만 믿고 이력서를 그대로 냈는데... 제출 후 다시 내 이력을 훑어보니 마음에 걸리는 부분이 바로 '수치' 부분이었다... 그때 분명히 절감해낸 성과가 있었던건 Fact인데, 80퍼센트 수준까지? 사업하면서 회전율 2주 기준 순수익 30퍼센트만 남겨도 어마무시한건데..? 이 숫자... **혹시 나한테 가장 유리한 모수만 골라서 부풀린 숫자가 아닐까?**

그래, 이 참에 과거의 오만했던 나를 죽이는 시간을 가져야겠다 판단했다. 데이터가 기억과 기록 모두 파편화 되어있던 과거와 달리, 이제는 에이전트가 워낙 발전하여 장부도 한곳에 모아 사일로를 개선하였고, 나 또한 데이터를 다루고 판단하는 역량도 그때보다 늘었다. 에이전트가 자기 결과를 다시 평가하며 고쳐 나가듯, 나도 내 비즈니스를 제대로 검증해 보기로 했다.

## 3. 3년 뒤, 장부를 다시 열다

### 무엇을 만들었나

당시 이용하던 배송 플랫폼은 출석을 하면 배송비로 쓸 수 있는 캐시를 조금씩 줬다. 한 번에 쓸 수 있는 캐시는 최대 2만 원이었다. 하루에 쌓이는 기본 커미션 포인트는 120원 남짓. 출석만으로 2만 원을 채우려면 약 167일이 걸렸다.

첫 번째로, 한 계정이 쌓는 속도를 올렸다. 출석에 몇 가지 추가 활동까지 봇에게 맡기니 하루에 약 300원이 쌓였고, 기간은 약 67일 수준까지 줄었다.

두 번째로, 컴퓨터구조 수업에서 배운 파이프라인을 떠올렸다. 명령어 하나를 처리하는 시간은 그대로여도, 여러 명령어를 겹쳐서 흘려보내면 매 순간 결과가 하나씩 나온다. 계정도 똑같이 하루씩 어긋나게 돌리면 됐다. 60개가 넘는 계정이 줄을 서니, 처음 두 달 남짓만 기다리면 그다음부터는 매일 하나씩 가득 찬 캐시가 나오는 구조가 됐다.

```echarts {label="출석만 하면 약 167일, 추가 활동까지 하면 약 67일이 걸린다. 계정을 하루씩 어긋나게 돌리면 67일째부터 매일 하나씩 완성된다." height=370 mobile=350}
{
 "baseOption": {
  "title": {
   "text": "67일째부터 매일 하나씩 완성된다",
   "left": "center",
   "top": 0,
   "textStyle": {"fontSize": 18, "color": "#1f2937"},
   "subtext": "막대 하나 = 계정 하나가 캐시 2만 원을 채우는 기간",
   "subtextStyle": {"fontSize": 13, "color": "#6b7280"}
  },
  "grid": {"left": 76, "right": 16, "top": 76, "bottom": 28},
  "xAxis": {"type": "value", "min": 0, "max": 170, "interval": 34, "show": false},
  "yAxis": {
   "type": "category",
   "inverse": true,
   "data": ["출석만", "추가 활동", "계정 1", "계정 15", "계정 30", "계정 45", "계정 60"],
   "axisLine": {"show": false},
   "axisTick": {"show": false},
   "axisLabel": {"color": "#1f2937", "fontSize": 14}
  },
  "series": [
   {
    "type": "bar",
    "stack": "a",
    "silent": true,
    "itemStyle": {"color": "transparent"},
    "data": [0, 0, 0, 14, 29, 44, 59]
   },
   {
    "type": "bar",
    "stack": "a",
    "barWidth": "66%",
    "label": {
     "show": true,
     "color": "#ffffff",
     "fontSize": 13,
     "fontWeight": "bold",
     "formatter": "{b}"
    },
    "data": [
     {
      "value": 167,
      "itemStyle": {"color": "#9ca3af", "borderRadius": 4},
      "label": {"formatter": "약 167일", "position": "insideRight", "color": "#1f2937"}
     },
     {
      "value": 67,
      "itemStyle": {"color": "#1d4ed8", "borderRadius": 4},
      "label": {"formatter": "약 67일", "position": "inside", "color": "#ffffff"}
     },
     {
      "value": 67,
      "itemStyle": {"color": "#60a5fa", "borderRadius": 4},
      "label": {"formatter": "67일", "position": "inside", "color": "#1f2937"}
     },
     {
      "value": 67,
      "itemStyle": {"color": "#60a5fa", "borderRadius": 4},
      "label": {"formatter": "67일", "position": "insideLeft", "color": "#1f2937"}
     },
     {
      "value": 67,
      "itemStyle": {"color": "#60a5fa", "borderRadius": 4},
      "label": {"formatter": "67일", "position": "insideLeft", "color": "#1f2937"}
     },
     {
      "value": 67,
      "itemStyle": {"color": "#60a5fa", "borderRadius": 4},
      "label": {"formatter": "67일", "position": "insideLeft", "color": "#1f2937"}
     },
     {
      "value": 67,
      "itemStyle": {"color": "#60a5fa", "borderRadius": 4},
      "label": {"formatter": "67일", "position": "insideRight", "color": "#1f2937"}
     }
    ],
    "markLine": {
     "silent": true,
     "symbol": "none",
     "lineStyle": {"color": "#1d4ed8", "type": "dashed"},
     "label": {"formatter": "67일째", "position": "start", "distance": 6, "color": "#1d4ed8", "fontSize": 13, "fontWeight": "bold"},
     "data": [
      {"xAxis": 67}
     ]
    }
   }
  ]
 },
 "media": [
  {
   "query": {"maxWidth": 519},
   "option": {
    "title": {
     "textStyle": {"fontSize": 16},
     "subtextStyle": {"fontSize": 12}
    },
    "yAxis": {
     "axisLabel": {"fontSize": 12}
    },
    "grid": {"left": 64, "right": 6}
   }
  },
  {
   "option": {
    "title": {
     "textStyle": {"fontSize": 18},
     "subtextStyle": {"fontSize": 13}
    },
    "yAxis": {
     "axisLabel": {"fontSize": 14}
    },
    "grid": {"left": 76, "right": 16}
   }
  }
 ]
}
```

계정은 일부만 골라 표시했다. 실제로는 하루에 하나씩 시작한다.

Python과 Selenium으로 만든 이 매크로 군단은 처음에 연구실 컴퓨터의 WSL2에서 살았다. 그런데 하루 120원을 벌자고 컴퓨터를 켜 두면 전기료가 더 나올 것 같았다. 그래서 무료로 쓸 수 있는 GCP 서버로 이사시키고, crontab으로 정해진 시간마다 깨웠다. 매일 알아서 출석하는 모습이 꽤 귀엽고 기특했다. 내 용돈벌이 머신이었다.

다만 자랑만 할 일은 아니다. 한 사람이 여러 계정을 쓰는 건 플랫폼 정책의 빈틈을 노린 방식이었고, 지금은 통하지도 않는다. 만약 어찌저찌 가계정을 다수 확보하고 VPN을 주기적으로 활용하여 이 모델을 다시한번 반복하더라도, 어차피 통관번호라는것은 완벽히 Super Key 이기 때문에... 특정성을 피하는건 불가능하다. (통관번호를 도용하면 그때부터는 명백히 범죄다)

이런 저런 이유로, 하기 방법에 대해서 이 글에서 방법을 자세히 적지 않는 이유다.

### 80%는 어디서 왔나

계산은 간단했다. 배송비가 약 25,000원 나온 상품에 가득 찬 캐시 20,000원을 쓰면 5,000원만 내면 된다. 80%가 줄어든다.

```echarts {label="배송비 25,000원에서 캐시 20,000원을 빼면 직접 낸 돈은 5,000원이다. 80%가 줄었다." height=310 mobile=250}
{
 "baseOption": {
  "title": {
   "text": "캐시가 배송비의 80%를 대신 냈다",
   "left": "center",
   "top": 0,
   "textStyle": {"fontSize": 18, "color": "#1f2937"},
   "subtext": "원의 넓이 = 금액",
   "subtextStyle": {"fontSize": 13, "color": "#6b7280"}
  },
  "grid": {"left": 0, "right": 0, "top": 50, "bottom": 0},
  "xAxis": {"type": "value", "min": 0, "max": 100, "show": false},
  "yAxis": {"type": "value", "min": 0, "max": 100, "show": false},
  "series": [
   {
    "id": "c",
    "type": "scatter",
    "silent": true,
    "itemStyle": {"opacity": 1},
    "label": {"show": true, "fontWeight": "bold"},
    "data": [
     {
      "value": [18, 50],
      "symbolSize": 176,
      "itemStyle": {"color": "#d1d5db"},
      "label": {"formatter": "25,000원", "color": "#1f2937", "fontSize": 21}
     },
     {
      "value": [56, 50],
      "symbolSize": 157.4,
      "itemStyle": {"color": "#1d4ed8"},
      "label": {"formatter": "20,000원", "color": "#ffffff", "fontSize": 21}
     },
     {
      "value": [88, 50],
      "symbolSize": 78.7,
      "itemStyle": {"color": "#9ca3af"},
      "label": {"formatter": "5,000원", "color": "#1f2937", "fontSize": 13}
     }
    ]
   },
   {
    "id": "o",
    "type": "scatter",
    "silent": true,
    "symbolSize": 0,
    "label": {"show": true, "position": "inside", "color": "#6b7280", "fontWeight": "bold", "fontSize": 24},
    "data": [
     {
      "value": [37.5, 50],
      "label": {"formatter": "−"}
     },
     {
      "value": [76.5, 50],
      "label": {"formatter": "="}
     }
    ]
   },
   {
    "id": "n",
    "type": "scatter",
    "silent": true,
    "symbolSize": 0,
    "label": {"show": true, "position": "inside", "color": "#1f2937", "fontSize": 15},
    "data": [
     {
      "value": [18, 6],
      "label": {"formatter": "원래 배송비"}
     },
     {
      "value": [56, 6],
      "label": {"formatter": "캐시 (80%)", "color": "#1d4ed8", "fontWeight": "bold"}
     },
     {
      "value": [88, 6],
      "label": {"formatter": "직접 낸 돈"}
     }
    ]
   }
  ]
 },
 "media": [
  {
   "query": {"maxWidth": 519},
   "option": {
    "title": {
     "textStyle": {"fontSize": 16},
     "subtextStyle": {"fontSize": 12}
    },
    "series": [
     {
      "id": "c",
      "data": [
       {
        "value": [18, 50],
        "symbolSize": 108,
        "itemStyle": {"color": "#d1d5db"},
        "label": {"formatter": "25,000원", "color": "#1f2937", "fontSize": 16}
       },
       {
        "value": [56, 50],
        "symbolSize": 96.6,
        "itemStyle": {"color": "#1d4ed8"},
        "label": {"formatter": "20,000원", "color": "#ffffff", "fontSize": 16}
       },
       {
        "value": [88, 50],
        "symbolSize": 48.3,
        "itemStyle": {"color": "#9ca3af"},
        "label": {"formatter": "5,000원", "color": "#1f2937", "fontSize": 11}
       }
      ]
     },
     {
      "id": "o",
      "label": {"fontSize": 18}
     },
     {
      "id": "n",
      "label": {"fontSize": 13}
     }
    ]
   }
  },
  {
   "option": {
    "title": {
     "textStyle": {"fontSize": 18},
     "subtextStyle": {"fontSize": 13}
    },
    "series": [
     {
      "id": "c",
      "data": [
       {
        "value": [18, 50],
        "symbolSize": 176,
        "itemStyle": {"color": "#d1d5db"},
        "label": {"formatter": "25,000원", "color": "#1f2937", "fontSize": 21}
       },
       {
        "value": [56, 50],
        "symbolSize": 157.4,
        "itemStyle": {"color": "#1d4ed8"},
        "label": {"formatter": "20,000원", "color": "#ffffff", "fontSize": 21}
       },
       {
        "value": [88, 50],
        "symbolSize": 78.7,
        "itemStyle": {"color": "#9ca3af"},
        "label": {"formatter": "5,000원", "color": "#1f2937", "fontSize": 13}
       }
      ]
     },
     {
      "id": "o",
      "label": {"fontSize": 24}
     },
     {
      "id": "n",
      "label": {"fontSize": 15}
     }
    ]
   }
  }
 ]
}
```

**계산은 맞다. 문제는 이것이 캐시를 가득 채워 쓴 배송 한 건의 최대치라는 점이다.** 나는 이 한 건의 숫자를 사업 전체의 성과처럼 적었다. 게다가 “원가”라고 썼다. 원가에는 매입가도 들어간다. 80% 줄어든 것은 원가가 아니라 배송비였다.

### 모수를 바꾸면

같은 2만 원을 다른 숫자로 나눠 봤다. 2023년 4월에 해외에서 들여온 상품의 평균을 기준으로 했다.

```echarts {label="같은 2만 원은 배송비의 80%, 매입가의 12.2%, 판매가의 6.7%다." height=250 mobile=235}
{
 "baseOption": {
  "title": {
   "text": "같은 2만 원, 무엇으로 나누느냐의 차이",
   "left": "center",
   "top": 0,
   "textStyle": {"fontSize": 18, "color": "#1f2937"},
   "subtext": "회색 바탕 전체 = 100%",
   "subtextStyle": {"fontSize": 13, "color": "#6b7280"}
  },
  "grid": {"left": 64, "right": 66, "top": 66, "bottom": 6},
  "xAxis": {"type": "value", "min": 0, "max": 100, "show": false},
  "yAxis": {
   "type": "category",
   "inverse": true,
   "data": ["배송비", "매입가", "판매가"],
   "axisLine": {"show": false},
   "axisTick": {"show": false},
   "axisLabel": {"color": "#1f2937", "fontSize": 15}
  },
  "series": [
   {
    "type": "bar",
    "barWidth": 30,
    "showBackground": true,
    "backgroundStyle": {"color": "#eef0f3", "borderRadius": 4},
    "label": {
     "show": true,
     "position": "right",
     "formatter": "{c}%",
     "fontSize": 17,
     "fontWeight": "bold",
     "color": "#1f2937"
    },
    "data": [
     {
      "value": 80,
      "itemStyle": {"color": "#9ca3af", "borderRadius": 4}
     },
     {
      "value": 12.2,
      "itemStyle": {"color": "#60a5fa", "borderRadius": 4}
     },
     {
      "value": 6.7,
      "itemStyle": {"color": "#1d4ed8", "borderRadius": 4}
     }
    ]
   }
  ]
 },
 "media": [
  {
   "query": {"maxWidth": 519},
   "option": {
    "title": {
     "textStyle": {"fontSize": 16},
     "subtextStyle": {"fontSize": 12}
    },
    "grid": {"left": 54, "right": 54}
   }
  },
  {
   "option": {
    "title": {
     "textStyle": {"fontSize": 18},
     "subtextStyle": {"fontSize": 13}
    },
    "grid": {"left": 64, "right": 66}
   }
  }
 ]
}
```

아낀 돈은 똑같이 2만 원인데, 배송비로 나누면 80%, 매입가로 나누면 12.2%, 판매가로 나누면 6.7%다. 셋 다 맞는 계산이다. 그때의 나는 이 중 가장 커 보이는 하나만 적었다.

### 사업 전체로는

이번에는 한 건이 아니라 2023년 3월 이후의 장부 전체를 봤다. 100원어치를 팔았을 때 그 돈이 어디로 갔는지 나눠 보면 이렇다.

```echarts {label="판매가 100원 중 매입가 60원, 해외 배송비 5원, 기타 비용 3원, 남은 돈 32원." height=360 mobile=350}
{
 "baseOption": {
  "title": [
   {
    "text": "100원어치를 팔면 32원이 남았다",
    "left": "center",
    "top": 0,
    "textStyle": {"fontSize": 18, "color": "#1f2937"}
   },
   {
    "text": "32원",
    "subtext": "남은 돈",
    "left": "center",
    "top": "46%",
    "itemGap": 4,
    "textStyle": {"fontSize": 30, "color": "#1d4ed8"},
    "subtextStyle": {"fontSize": 14, "color": "#6b7280"}
   }
  ],
  "series": [
   {
    "type": "pie",
    "silent": true,
    "radius": ["44%", "70%"],
    "center": ["50%", "56%"],
    "startAngle": 90,
    "itemStyle": {"borderColor": "#ffffff", "borderWidth": 2},
    "label": {
     "overflow": "none",
     "formatter": "{b}\n{c}원",
     "fontSize": 15,
     "lineHeight": 20,
     "color": "#1f2937"
    },
    "labelLine": {
     "lineStyle": {"color": "#9ca3af"}
    },
    "data": [
     {
      "name": "매입가",
      "value": 60,
      "itemStyle": {"color": "#9ca3af"}
     },
     {
      "name": "해외 배송비",
      "value": 5,
      "itemStyle": {"color": "#60a5fa"}
     },
     {
      "name": "기타 비용",
      "value": 3,
      "itemStyle": {"color": "#d1d5db"}
     },
     {
      "name": "남은 돈",
      "value": 32,
      "itemStyle": {"color": "#1d4ed8"}
     }
    ]
   }
  ]
 },
 "media": [
  {
   "query": {"maxWidth": 519},
   "option": {
    "title": [
     {
      "textStyle": {"fontSize": 16}
     },
     {
      "textStyle": {"fontSize": 24},
      "subtextStyle": {"fontSize": 12}
     }
    ],
    "series": [
     {
      "radius": ["36%", "58%"],
      "label": {"fontSize": 12, "lineHeight": 16},
      "labelLine": {"length": 8, "length2": 6}
     }
    ]
   }
  },
  {
   "option": {
    "title": [
     {
      "textStyle": {"fontSize": 18}
     },
     {
      "textStyle": {"fontSize": 30},
      "subtextStyle": {"fontSize": 14}
     }
    ],
    "series": [
     {
      "radius": ["44%", "70%"],
      "label": {"fontSize": 15, "lineHeight": 20},
      "labelLine": {"length": 15, "length2": 15}
     }
    ]
   }
  }
 ]
}
```

장부에 남은 해외 배송비는 100원 중 5원이었다. 캐시를 쓴 뒤의 금액이라 원래는 이보다 컸겠지만, 가장 큰 덩어리는 60원을 차지한 매입가였다. 이익을 좌우한 건 배송비보다 **무엇을 얼마에 사 오느냐**였다.

그렇다면 매크로가 사업 전체에 준 효과는 최대 얼마였을까. 언제부터 본격적으로 돌렸는지 기록이 없어서 두 경우로 나눴다.

- **일찍부터 돌렸다면:** 2023년 3월 이후 모든 해외 배송에서 2만 원씩 아꼈다고 가정한다. 이래도 매출의 약 6%다.
- **2023년 5월에 시작했다면:** 첫 캐시는 7월 초에야 가득 찬다. 그 뒤의 배송에서 모두 2만 원씩 아꼈다고 해도 매출의 약 0.9%다.

```echarts {label="매출 대비 비율로 순이익률은 약 32%, 절감 효과는 일찍 시작했다면 최대 약 6%, 5월에 시작했다면 최대 약 0.9%." height=340 mobile=310}
{
 "baseOption": {
  "title": {
   "text": "절감 효과는 매출의 6%를 넘기 어렵다",
   "left": "center",
   "top": 0,
   "textStyle": {"fontSize": 18, "color": "#1f2937"},
   "subtext": "매출 대비 비율",
   "subtextStyle": {"fontSize": 13, "color": "#6b7280"}
  },
  "grid": {"left": 10, "right": 10, "top": 82, "bottom": 48},
  "xAxis": {
   "type": "category",
   "data": ["순이익률", "일찍부터\n돌렸다면", "5월에\n시작했다면"],
   "axisTick": {"show": false},
   "axisLine": {
    "lineStyle": {"color": "#d1d5db"}
   },
   "axisLabel": {"color": "#1f2937", "fontSize": 14, "lineHeight": 18, "interval": 0}
  },
  "yAxis": {"type": "value", "min": 0, "max": 34, "show": false},
  "series": [
   {
    "type": "bar",
    "silent": true,
    "barWidth": "46%",
    "label": {"show": true, "position": "top", "fontSize": 16, "fontWeight": "bold", "color": "#1f2937"},
    "data": [
     {
      "value": 32.2,
      "itemStyle": {
       "color": "#9ca3af",
       "borderRadius": [4, 4, 0, 0]
      },
      "label": {"formatter": "약 32%"}
     },
     {
      "value": 6.3,
      "itemStyle": {
       "color": "#1d4ed8",
       "borderRadius": [4, 4, 0, 0]
      },
      "label": {"formatter": "최대 약 6%"}
     },
     {
      "value": 0.9,
      "itemStyle": {
       "color": "#60a5fa",
       "borderRadius": [4, 4, 0, 0]
      },
      "label": {"formatter": "최대 약 0.9%"}
     }
    ]
   }
  ]
 },
 "media": [
  {
   "query": {"maxWidth": 519},
   "option": {
    "title": {
     "textStyle": {"fontSize": 16},
     "subtextStyle": {"fontSize": 12}
    },
    "xAxis": {
     "axisLabel": {"fontSize": 13}
    },
    "series": [
     {
      "label": {"fontSize": 14}
     }
    ]
   }
  },
  {
   "option": {
    "title": {
     "textStyle": {"fontSize": 18},
     "subtextStyle": {"fontSize": 13}
    },
    "xAxis": {
     "axisLabel": {"fontSize": 14}
    },
    "series": [
     {
      "label": {"fontSize": 16}
     }
    ]
   }
  }
 ]
}
```

차이가 이렇게 큰 이유는 시기 때문이다. 먼저 장부에서 월별로 확인할 수 있는 2021년 12월부터 2023년 12월까지의 매출과 비용을 겹쳐 봤다. 둘 사이의 파란 띠가 순이익이다.

```echarts {label="2021년 12월부터 2023년 12월까지의 월별 매출과 비용. 2023년 5월 매출을 100으로 놓으면 그달 비용은 69이고, 2022년에는 2월 매출이 63으로 가장 높았다." height=380 mobile=340}
{
 "baseOption": {
  "title": {
   "text": "파란 띠가 남은 돈이다",
   "left": "center",
   "top": 0,
   "textStyle": {"fontSize": 18, "color": "#1f2937"},
   "subtext": "2021년 12월~2023년 12월, 2023년 5월 매출 = 100",
   "subtextStyle": {"fontSize": 13, "color": "#6b7280"}
  },
  "legend": {
   "top": 54,
   "left": "center",
   "selectedMode": false,
   "itemWidth": 18,
   "itemHeight": 10,
   "itemGap": 18,
   "textStyle": {"fontSize": 13, "color": "#1f2937"},
   "data": ["매출", "비용"]
  },
  "grid": {"left": 34, "right": 16, "top": 108, "bottom": 46},
  "xAxis": {
   "type": "category",
   "boundaryGap": false,
   "data": [
    " ",
    "1월\n2022년",
    "   ",
    "    ",
    "     ",
    "5월",
    "       ",
    "        ",
    "         ",
    "9월",
    "           ",
    "            ",
    "             ",
    "1월\n2023년",
    "               ",
    "                ",
    "                 ",
    "5월",
    "                   ",
    "                    ",
    "                     ",
    "9월",
    "                       ",
    "                        ",
    "                         "
   ],
   "axisTick": {"show": false},
   "axisLine": {"lineStyle": {"color": "#d1d5db"}},
   "axisLabel": {"color": "#1f2937", "fontSize": 13, "interval": 0, "lineHeight": 17}
  },
  "yAxis": {
   "type": "value",
   "min": 0,
   "max": 100,
   "interval": 50,
   "axisLabel": {"color": "#6b7280", "fontSize": 12},
   "splitLine": {"lineStyle": {"color": "#e5e7eb"}}
  },
  "series": [
   {
    "name": "매출",
    "type": "line",
    "silent": true,
    "z": 3,
    "symbol": "circle",
    "symbolSize": 5,
    "lineStyle": {"color": "#1d4ed8", "width": 2.5},
    "itemStyle": {"color": "#1d4ed8"},
    "areaStyle": {"color": "#93c5fd", "opacity": 1},
    "data": [
     {"value": 13},
     {"value": 40},
     {"value": 63},
     {"value": 59},
     {"value": 43},
     {"value": 36},
     {"value": 16},
     {"value": 27},
     {"value": 22},
     {"value": 37},
     {"value": 30},
     {"value": 5},
     {"value": 1},
     {"value": 5},
     {"value": 49},
     {"value": 55},
     {"value": 66},
     {
      "value": 100,
      "symbolSize": 12,
      "label": {"show": true, "position": "top", "formatter": "정점", "color": "#1d4ed8", "fontWeight": "bold", "fontSize": 14}
     },
     {"value": 38},
     {"value": 7},
     {"value": 0},
     {"value": 18},
     {"value": 10},
     {"value": 0},
     {"value": 17}
    ]
   },
   {
    "name": "비용",
    "type": "line",
    "silent": true,
    "z": 4,
    "symbol": "circle",
    "symbolSize": 5,
    "lineStyle": {"color": "#9ca3af", "width": 2.5},
    "itemStyle": {"color": "#9ca3af"},
    "areaStyle": {"color": "#e5e7eb", "opacity": 1},
    "data": [
     {"value": 10},
     {"value": 29},
     {"value": 46},
     {"value": 45},
     {"value": 31},
     {"value": 27},
     {"value": 13},
     {"value": 17},
     {"value": 15},
     {"value": 23},
     {"value": 20},
     {"value": 3},
     {"value": 1},
     {"value": 5},
     {"value": 30},
     {"value": 38},
     {"value": 43},
     {"value": 69},
     {"value": 25},
     {"value": 4},
     {"value": 0},
     {"value": 12},
     {"value": 7},
     {"value": 0},
     {"value": 12}
    ]
   }
  ]
 },
 "media": [
  {
   "query": {"maxWidth": 519},
   "option": {"title": {"textStyle": {"fontSize": 16}, "subtextStyle": {"fontSize": 12}}, "xAxis": {"axisLabel": {"fontSize": 11}}}
  },
  {
   "option": {"title": {"textStyle": {"fontSize": 18}, "subtextStyle": {"fontSize": 13}}, "xAxis": {"axisLabel": {"fontSize": 13}}}
  }
 ]
}
```

여기서 매크로를 5월에 시작했다고 가정한 2023년만 떼어 보면 이렇다. 판매는 5월이 정점이었고, 7월에는 이미 크게 줄어 있었다.

```echarts {label="2023년 월별 매출과 비용. 5월 매출을 100으로 놓으면 비용은 69다. 매출은 6월 38, 7월 7로 줄었고, 5월에 시작했다면 첫 캐시는 7월에 가득 찬다." height=370 mobile=330}
{
 "baseOption": {
  "title": {
   "text": "5월에 시작했다면, 첫 캐시는 7월에야 찬다",
   "left": "center",
   "top": 0,
   "textStyle": {"fontSize": 18, "color": "#1f2937"},
   "subtext": "2023년 월별 매출과 비용, 5월 매출 = 100",
   "subtextStyle": {"fontSize": 13, "color": "#6b7280"}
  },
  "legend": {
   "top": 54,
   "left": "center",
   "selectedMode": false,
   "itemWidth": 18,
   "itemHeight": 10,
   "itemGap": 18,
   "textStyle": {"fontSize": 13, "color": "#1f2937"},
   "data": ["매출", "비용"]
  },
  "grid": {"left": 34, "right": 16, "top": 108, "bottom": 28},
  "xAxis": {
   "type": "category",
   "boundaryGap": false,
   "data": ["2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"],
   "axisTick": {"show": false},
   "axisLine": {"lineStyle": {"color": "#d1d5db"}},
   "axisLabel": {"color": "#1f2937", "fontSize": 13, "interval": 0}
  },
  "yAxis": {
   "type": "value",
   "min": 0,
   "max": 100,
   "interval": 50,
   "axisLabel": {"color": "#6b7280", "fontSize": 12},
   "splitLine": {"lineStyle": {"color": "#e5e7eb"}}
  },
  "series": [
   {
    "name": "매출",
    "type": "line",
    "silent": true,
    "z": 3,
    "symbol": "circle",
    "symbolSize": 7,
    "lineStyle": {"color": "#1d4ed8", "width": 2.5},
    "itemStyle": {"color": "#1d4ed8"},
    "areaStyle": {"color": "#93c5fd", "opacity": 1},
    "data": [
     {"value": 49},
     {"value": 55},
     {"value": 66},
     {
      "value": 100,
      "symbolSize": 12,
      "label": {"show": true, "position": "top", "formatter": "정점", "color": "#1d4ed8", "fontWeight": "bold", "fontSize": 14}
     },
     {"value": 38},
     {"value": 7},
     {"value": 0},
     {"value": 18},
     {"value": 10},
     {"value": 0},
     {"value": 17}
    ],
    "markLine": {
     "silent": true,
     "symbol": "none",
     "lineStyle": {"color": "#1d4ed8", "type": "dashed", "width": 2},
     "label": {"show": false},
     "data": [{"xAxis": "7월"}]
    },
    "markArea": {
     "silent": true,
     "itemStyle": {"color": "#dbeafe", "opacity": 0.45},
     "label": {"position": "inside", "color": "#1d4ed8", "fontSize": 14, "fontWeight": "bold"},
     "data": [[{"name": "캐시를 쓸 수 있는 기간", "xAxis": "7월"}, {"xAxis": "12월"}]]
    }
   },
   {
    "name": "비용",
    "type": "line",
    "silent": true,
    "z": 4,
    "symbol": "circle",
    "symbolSize": 7,
    "lineStyle": {"color": "#9ca3af", "width": 2.5},
    "itemStyle": {"color": "#9ca3af"},
    "areaStyle": {"color": "#e5e7eb", "opacity": 1},
    "data": [
     {"value": 30},
     {"value": 38},
     {"value": 43},
     {"value": 69},
     {"value": 25},
     {"value": 4},
     {"value": 0},
     {"value": 12},
     {"value": 7},
     {"value": 0},
     {"value": 12}
    ]
   }
  ]
 },
 "media": [
  {
   "query": {"maxWidth": 519},
   "option": {"title": {"textStyle": {"fontSize": 16}, "subtextStyle": {"fontSize": 12}}, "xAxis": {"axisLabel": {"fontSize": 11}}}
  },
  {
   "option": {"title": {"textStyle": {"fontSize": 18}, "subtextStyle": {"fontSize": 13}}, "xAxis": {"axisLabel": {"fontSize": 13}}}
  }
 ]
}
```

기록이 없는 달은 0으로 두었다.

장부에 기록되어 확실히 배송비의 수치가 줄어든 데이터를 기준으로, 하기 프로젝트가 5월에 시작한 게 맞다면, 매크로 군단이 준비를 마쳤을 때 정작 보낼 물건은 얼마 없었던 셈이다. **자동화의 효과는 얼마나 아끼느냐만큼 언제 완성되느냐에도 달려 있었다.**

### 무엇을 알 수 없나

여기까지는 전부 상한이다. 실제로 정말로 얼마를 아꼈는지는 끝내 알아내지 못했다.

가장 중요한 데이터가 없었기 때문이다. 캐시를 여러 계정에 나눠 쌓다 보니, 어느 계정의 캐시를 언제 얼마나 썼는지 이제는 추적할 수 없다. 장부의 배송비도 캐시를 쓴 뒤의 금액이라 원래 배송비를 되살릴 수 없다. 자동화는 만들었지만, 그 효과를 재는 장치는 만들지 않았던 것이다. 이것이 이번 조사의 가장 큰 한계다.

## 4. 과거의 나 죽이기 : 그래서, 정정하려고 한다

배송비가 80% 줄어드는 배송 건은 분명 가능했다. 하지만 그 숫자를 사업의 성과처럼 내세운 건 가장 유리한 모수를 고른 말장난에 가까웠다. 반성하는 마음으로 바로잡는다.

> **이전:** 자동화로 원가를 80% 절감했다.
>
> **정정:** 포인트 적립을 자동화해 배송 한 건당 최대 2만 원을 아낄 수 있는 구조를 만들었다. 판매가로는 약 6.7%, 사업 전체로는 많아야 매출의 약 6%다. 실제 절감액은 기록이 없어 알 수 없다.

그때는 취업이 참 고파 간절했다. 그래서 나에게 유리한 모수를 골랐던 것 같다.

그렇다고 이 경험이 작아지는 건 아니라고 생각한다. 80%를 빼고 봐도, 2021년부터의 장부 전체로 순이익률은 약 30%였다. 역시 유통은 돈이 된다... 해당 프로젝트는 그냥 학생이었던 내가 니즈를 발견하여 나름 혼자 브랜드를 정의하여 물품을 찾고, 사고, 팔아서 만든 숫자로는 충분히 당당하게 말할 수 있다.

무엇보다 나에게 남은 건 숫자 그 자체라기보다, 어디에 가장 싼 물건이 있고 어느 나라에서 그걸 원하는지 알아내, 직접 소싱하고 팔아 본 경험. 학생 때부터 꾸준히 자라 온 그 경험 자체가 내가 했던 가장 큰 프로젝트이자 사업이었다.

지금도 새로운 부업이나 프로젝트를 벌일 때 이때의 경험이 토대가 된다. 달라진 게 있다면 순서다. 니즈를 먼저 확인하고, 처음부터 데이터를 남기고, 그 데이터로 냉정하게 판단하려 한다. 그리고 앞으로는 솔직하고 담백하게, 그래서 더 당당하게 말하고 싶다.

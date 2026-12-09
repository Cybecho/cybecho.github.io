---
title: "자작 NAS를 구축해봅시다 (하드웨어편)"
date: 2024-06-12T14:24:00.000Z
draft: false
tags: ["ubuntu", "RaspberryPI"]
series: ["Let's Homelab!"]
description: "자작 NAS 구축을 위한 하드웨어 추천, 보안 설정, OS 선택 및 케이스 정보가 포함되어 있으며, 저전력 CPU와 RAID 카드의 중요성, HDD 용량 및 성능에 대한 조언도 제공됩니다. 다양한 링크와 자료를 통해 추가적인 정보와 참고 자료를 확인할 수 있습니다."
notion_id: "f270ca5c-aee8-4ea1-a6bc-20f5303e5c96"
notion_url: "https://www.notion.so/NAS-f270ca5caee84ea1a6bc20f5303e5c96"
---

# 자작 NAS를 구축해봅시다 (하드웨어편)

> **Summary**
> 자작 NAS 구축을 위한 하드웨어 추천, 보안 설정, OS 선택 및 케이스 정보가 포함되어 있으며, 저전력 CPU와 RAID 카드의 중요성, HDD 용량 및 성능에 대한 조언도 제공됩니다. 다양한 링크와 자료를 통해 추가적인 정보와 참고 자료를 확인할 수 있습니다.

---

![Image](image_5661895acb99.webp)

# NAS로 할 수 있는것들

[도커로 개발환경 구축하기](https://www.notion.so/36137e082f6a4281b300e4020ed659f4) 

[https://youtu.be/Q5POuMHxW-0?si=Y4OWnkeI8bLL8Dww](https://youtu.be/Q5POuMHxW-0?si=Y4OWnkeI8bLL8Dww)

[http://www.studydev.com/my-story/it/hp-microserver-gen8-20개월-nas-사용-후기/](http://www.studydev.com/my-story/it/hp-microserver-gen8-20개월-nas-사용-후기/)

[https://anflddy.tistory.com/10](https://anflddy.tistory.com/10)

# 그냥 남는컴 NAS로..

[https://youtu.be/l_0uronfd9o?si=hkDNx1nC4ofvNR_R](https://youtu.be/l_0uronfd9o?si=hkDNx1nC4ofvNR_R)

[https://youtu.be/AH1S8KdpAsk?si=_OlNwOqUNAmN0aGL](https://youtu.be/AH1S8KdpAsk?si=_OlNwOqUNAmN0aGL)

[https://youtu.be/FU5n6JBZbd0?si=g9rJaNNa982r3Bfh](https://youtu.be/FU5n6JBZbd0?si=g9rJaNNa982r3Bfh)

[https://youtu.be/kWg4Xn6Qwf4?si=XAhAhjW0-QYf5FQn](https://youtu.be/kWg4Xn6Qwf4?si=XAhAhjW0-QYf5FQn)

# 그냥 남는컴 NAS로..

[https://ryostyle.tistory.com/411](https://ryostyle.tistory.com/411)

[https://ryostyle.tistory.com/463](https://ryostyle.tistory.com/463)

[https://ryostyle.tistory.com/466](https://ryostyle.tistory.com/466)

# 하드웨어 추천…

[https://svrforum.com/hardware/573786](https://svrforum.com/hardware/573786)

[https://blog.naver.com/dummy_98/222967207789](https://blog.naver.com/dummy_98/222967207789)

# 여기서 하드웨어 호환성 체크해보세요

[https://pcpartpicker.com/list/](https://pcpartpicker.com/list/)

# 보안 관련

- 헤놀 2년차입니다. ssh 닫고 해외 접속만 차단해도 일반 사용자들은 왠만한건 거의 다 막아요. 아무 문제없이 잘 사용중입니다.
# 마이크로 서버도 쿨한데?

<details>
<summary>근데 이거 시끄러운듯</summary>

- n40l
- n54l
- n36l
- [마이크로서버 gen8](https://blog.naver.com/dna2073/221405627061)
- 마이크로서버 gen10
- [마이크로서버 gen10plus](https://www.clien.net/service/board/use/15382787)
<details>
<summary>**차이점 설명**</summary>

- CPU:
  - N36L: AMD Athlon II Neo N36L (듀얼 코어, 1.3 GHz)
  - N40L: AMD Athlon II Neo N40L (듀얼 코어, 1.5 GHz)
  - N54L: AMD Turion II Neo N54L (듀얼 코어, 2.2 GHz)
- 메모리:
  - N36L, N40L: 최대 8GB DDR3 지원
  - N54L: 최대 16GB DDR3 지원
- 저장 장치:
  - N36L, N40L: SATA 하드 드라이브 4개 장착 가능 (최대 8TB)
  - N54L: SATA 하드 드라이브 4개 장착 가능 (최대 16TB)
- 전력 소모:
  - N36L: 최대 150W
  - N40L: 최대 150W
  - N54L: 최대 200W
</details>

[https://www.2cpu.co.kr/bbs/board.php?bo_table=QnA&wr_id=407303https://www.2cpu.co.kr/bbs/board.php?bo_table=QnA&wr_id=407303](https://www.2cpu.co.kr/bbs/board.php?bo_table=QnA&wr_id=407303https://www.2cpu.co.kr/bbs/board.php?bo_table=QnA&wr_id=407303)

[https://www.reddit.com/r/DataHoarder/comments/142odpm/mac_mini_as_a_nas_solution/https://www.reddit.com/r/DataHoarder/comments/142odpm/mac_mini_as_a_nas_solution/](https://www.reddit.com/r/DataHoarder/comments/142odpm/mac_mini_as_a_nas_solution/https://www.reddit.com/r/DataHoarder/comments/142odpm/mac_mini_as_a_nas_solution/)

</details>


---


# 참고 자작 스펙

> 💡 **N4 빌드**
> ---
>
> [https://www.reddit.com/r/homelab/comments/1couc8u/jonsbo_n4_build/](https://www.reddit.com/r/homelab/comments/1couc8u/jonsbo_n4_build/)
>
> [https://www.reddit.com/r/homelab/comments/1d6ri0s/my_first_home_server_build_jonsbo_n4/](https://www.reddit.com/r/homelab/comments/1d6ri0s/my_first_home_server_build_jonsbo_n4/)
>
> [https://svrforum.com/hardware/1497003](https://svrforum.com/hardware/1497003)
>
> ---
>
> [https://quasarzone.com/bbs/qf_net/views/9181](https://quasarzone.com/bbs/qf_net/views/9181)
>
> [20만원대](https://quasarzone.com/bbs/qf_hwjoin/views/432355?_method=post&_token=8Wcc50FRJUFEkU4N8FLuaWG7xhZGVaURKVCZieVf&category=&direction=DESC&keyword=nas&kind=subject&page=1&popularity=&sort=num%2C%20reply&type=)
>
> [26만원대 셀러론 CPU](https://quasarzone.com/bbs/qf_hwjoin/views/406569?_method=post&_token=8Wcc50FRJUFEkU4N8FLuaWG7xhZGVaURKVCZieVf&category=&direction=DESC&keyword=nas&kind=subject&page=1&popularity=&sort=num%2C%20reply&type=)
>
> [24만원대 AMD3000G CPU](https://quasarzone.com/bbs/qf_hwjoin/views/337688?_method=post&_token=8Wcc50FRJUFEkU4N8FLuaWG7xhZGVaURKVCZieVf&category=&direction=DESC&keyword=nas&kind=subject&page=1&popularity=&sort=num%2C%20reply&type=)
>
> [G4650 , G4600 , AMD 2400G 급 CPU기만 하면 됨](https://quasarzone.com/bbs/qf_hwjoin/views/96334?_method=post&_token=8Wcc50FRJUFEkU4N8FLuaWG7xhZGVaURKVCZieVf&direction=DESC&keyword=nas&kind=subject&page=2&sort=num%2C%20reply)
>
> [SATA 백플레인?](https://quasarzone.com/bbs/qf_hwjoin/views/1393800?_method=post&_token=8Wcc50FRJUFEkU4N8FLuaWG7xhZGVaURKVCZieVf&category=&direction=DESC&keyword=nas&kind=subject&page=1&popularity=&sort=num%2C%20reply&type=) 
>
> [일반 cpu 논 k제품을 알아보시오 PWM 아틱 팬 찾아보시오](https://quasarzone.com/bbs/qf_hwjoin/views/565092?_method=post&_token=8Wcc50FRJUFEkU4N8FLuaWG7xhZGVaURKVCZieVf&category=&direction=DESC&keyword=nas&kind=subject&page=1&popularity=&sort=num%2C%20reply&type=)
>
>

> 💡 **Think Server**
> ---
>
> [https://www.clien.net/service/board/cm_nas/18628601](https://www.clien.net/service/board/cm_nas/18628601)
>
>




# 신경써야할것들

- 저전력 CPU
- 레이드 카드
- HDD 케이스

# OS

- 헤놀로지
- OpenMediaVault 
- TurueNAS 
- proxmox 에 헤놀로지 올리기
# 케이스

> 💡 **케이스 검색 엔진**
> [https://caseend.com/](https://caseend.com/)
>
> [https://svrforum.com/nascase](https://svrforum.com/nascase)
>
> ---
>
> [https://svrforum.com/nas/630412](https://svrforum.com/nas/630412)
>
>

> 💡 **코인 채굴용 (이정도까진 필요 없을듯)**
> [https://smartstore.naver.com/gstargear/products/5678917187](https://smartstore.naver.com/gstargear/products/5678917187)
>
>

> 💡 **일반 케이스**
> [https://prod.danawa.com/info/?pcode=3471240](https://prod.danawa.com/info/?pcode=3471240) (하드베이 많음)
>
> [https://prod.danawa.com/info/?pcode=14609939](https://prod.danawa.com/info/?pcode=14609939)
>
> [https://prod.danawa.com/info/?pcode=4049794](https://prod.danawa.com/info/?pcode=4049794) (현재 내 케이스)
>
> [https://prod.danawa.com/info/?pcode=21496067&cate=112775](https://prod.danawa.com/info/?pcode=21496067&cate=112775)
>
> [https://prod.danawa.com/info/?pcode=15894449&cate=112775](https://prod.danawa.com/info/?pcode=15894449&cate=112775) (하드베이 많음)
>
> [https://danawa.page.link/W29EeRHM5Yt4E2T69](https://danawa.page.link/W29EeRHM5Yt4E2T69)
>
> https://danawa.page.link/j5neji5j6SVdQS8R7
>
>

> 💡 **NAS전용 ITX 케이스**
> [https://ko.aliexpress.com/item/33038670915.html?src=google&src=google&albch=rmkt&acnt=576-373-4425&albcp=20756435260&albag=&slnk=&trgt=&plac=&crea=&netw=x&device=c&mtctp=&albbt=Google_7_rmkt&gad_source=1&gclid=CjwKCAjw65-zBhBkEiwAjrqRMHGqsOv-6rz1hq4k0eD8kHyTMejn02IaFisY6gl2z35JxhldXBH5ihoC6U8QAvD_BwE&aff_fcid=5f51f0c849044a33971350db718bbbba-1718157009040-05078-UneMJZVf&aff_fsk=UneMJZVf&aff_platform=aaf&sk=UneMJZVf&aff_trace_key=5f51f0c849044a33971350db718bbbba-1718157009040-05078-UneMJZVf&terminal_id=f5c6bcebe5314e6d920aa20c72cdd164&afSmartRedirect=y](https://ko.aliexpress.com/item/33038670915.html?src=google&src=google&albch=rmkt&acnt=576-373-4425&albcp=20756435260&albag=&slnk=&trgt=&plac=&crea=&netw=x&device=c&mtctp=&albbt=Google_7_rmkt&gad_source=1&gclid=CjwKCAjw65-zBhBkEiwAjrqRMHGqsOv-6rz1hq4k0eD8kHyTMejn02IaFisY6gl2z35JxhldXBH5ihoC6U8QAvD_BwE&aff_fcid=5f51f0c849044a33971350db718bbbba-1718157009040-05078-UneMJZVf&aff_fsk=UneMJZVf&aff_platform=aaf&sk=UneMJZVf&aff_trace_key=5f51f0c849044a33971350db718bbbba-1718157009040-05078-UneMJZVf&terminal_id=f5c6bcebe5314e6d920aa20c72cdd164&afSmartRedirect=y)
>
> [**8베이 28*30*23**](https://ko.aliexpress.com/item/1005006655291663.html?spm=a2g0o.productlist.main.5.44625444pbIpZT&algo_pvid=4e871d45-23c9-4c68-883a-5fd0b2f91626&algo_exp_id=4e871d45-23c9-4c68-883a-5fd0b2f91626-2&pdp_npi=4%40dis!KRW!187003!130902!!!958.80!671.16!%4021010c9c17181571449856238ee0b0!12000037936166410!sea!KR!4285360891!&curPageLogUid=roazOeGSl85P&utparam-url=scene%3Asearch%7Cquery_from%3A)** ITX or M-ATX 마더보드 **`**SFX 파워**`** + **`**ATX 파워**`** **[**video1**](https://www.youtube.com/watch?v=fjqKEmNot_M)
>
> [8베이  23*26*29](https://ko.aliexpress.com/item/1005006533645170.html?spm=a2g0o.productlist.main.3.44625444p6z7m1&algo_pvid=2d534e69-5189-49c7-97ca-ac7cc6aa36ca&algo_exp_id=2d534e69-5189-49c7-97ca-ac7cc6aa36ca-1&pdp_npi=4%40dis!KRW!263666!151045!!!1352.75!774.94!%402141069c17181899893821092e1cdc!12000037556191901!sea!KR!4285360891!&curPageLogUid=bljyN0BAdoiR&utparam-url=scene%3Asearch%7Cquery_from%3A) ITX 마더보드
>
> [5베이  22*22*22](https://ko.aliexpress.com/item/1005005029501612.html?spm=a2g0o.productlist.main.1.44625444p6z7m1&algo_pvid=2d534e69-5189-49c7-97ca-ac7cc6aa36ca&algo_exp_id=2d534e69-5189-49c7-97ca-ac7cc6aa36ca-0&pdp_npi=4%40dis!KRW!199405!119802!!!1023.06!614.65!%402141069c17181899893821092e1cdc!12000031389129624!sea!KR!4285360891!&curPageLogUid=GtB2he6tt6Gy&utparam-url=scene%3Asearch%7Cquery_from%3A) ITX M 마더보드
>
> [4베이 18*19*26](https://ko.aliexpress.com/item/1005003635119107.html?spm=a2g0o.productlist.main.13.44625444p6z7m1&algo_pvid=2d534e69-5189-49c7-97ca-ac7cc6aa36ca&algo_exp_id=2d534e69-5189-49c7-97ca-ac7cc6aa36ca-6&pdp_npi=4%40dis!KRW!70810!70810!!!49.98!49.98!%402141069c17181899893821092e1cdc!12000026587023909!sea!KR!4285360891!&curPageLogUid=T1naRecIlk3z&utparam-url=scene%3Asearch%7Cquery_from%3A)  ITX M 마더보드
>
> [4베이 20*26*19](https://ko.aliexpress.com/item/1005001370106988.html?spm=a2g0o.detail.pcDetailBottomMoreOtherSeller.17.6c66En6IEn6Ifx&gps-id=pcDetailBottomMoreOtherSeller&scm=1007.40000.326746.0&scm_id=1007.40000.326746.0&scm-url=1007.40000.326746.0&pvid=831f0a0f-e0b3-49fb-a789-f1369c4bb11c&_t=gps-id%3ApcDetailBottomMoreOtherSeller%2Cscm-url%3A1007.40000.326746.0%2Cpvid%3A831f0a0f-e0b3-49fb-a789-f1369c4bb11c%2Ctpp_buckets%3A668%232846%238116%23951&pdp_npi=4%40dis!KRW!83674!83674!!!59.06!59.06!%402141112417181905646566098eb0e2!12000029396902645!rec!KR!4285360891!&utparam-url=scene%3ApcDetailBottomMoreOtherSeller%7Cquery_from%3A) ITX M 마더보드
>
>

# 메인보드

<details>
<summary>[**H110M DGS (지금 컴)**](https://www.asrock.com/mb/Intel/H110M-DGS/index.kr.asp)** M ATX 최대 램 32GB (6,7세대 지원함)**</summary>

![Image](image_40a78a11d257.jpeg)

</details>

# CPU

> 💡 **메인보드에 맞는 CPU는 해당 차트 참고**
> [https://blog.naver.com/PostView.naver?blogId=dykang99&logNo=222606753120](https://blog.naver.com/PostView.naver?blogId=dykang99&logNo=222606753120)
>
>

### INTEL Pentium 시리즈

<details>
<summary>**Intel Pentium **[**G4560 **](https://ko.aliexpress.com/item/1005006700319257.html?spm=a2g0o.productlist.main.11.2ddehrOkhrOkjJ&algo_pvid=4eecfc06-7e14-4c67-96e0-b78760445f8f&algo_exp_id=4eecfc06-7e14-4c67-96e0-b78760445f8f-5&pdp_npi=4%40dis!KRW!9355!9355!!!48.14!48.14!%402140c5a717182930386523085e253c!12000038043422859!sea!KR!4285360891!&curPageLogUid=oDgvELHX1eeR&utparam-url=scene%3Asearch%7Cquery_from%3A)**(b250m 호환) (이거 고트인듯)**</summary>

[https://cafe.naver.com/joonggonara?iframe_url=/ArticleRead.nhn?clubid=10050146&articleid=1060998210&art=aW50ZXJuYWwtY2FmZS13ZWItc2VjdGlvbi1zZWFyY2gtbGlzdA.eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJjYWZlVHlwZSI6IkNBRkVfSUQiLCJhcnRpY2xlSWQiOjEwNjA5OTgyMTAsImlzc3VlZEF0IjoxNzE4MjAxNjY1ODM2LCJjYWZlSWQiOjEwMDUwMTQ2fQ.JW3wY0_V3PqCOodnD0P32HGl2jYToYlKRYEuhaj3Ibg&query=G4560](https://cafe.naver.com/joonggonara?iframe_url=/ArticleRead.nhn?clubid=10050146&articleid=1060998210&art=aW50ZXJuYWwtY2FmZS13ZWItc2VjdGlvbi1zZWFyY2gtbGlzdA.eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJjYWZlVHlwZSI6IkNBRkVfSUQiLCJhcnRpY2xlSWQiOjEwNjA5OTgyMTAsImlzc3VlZEF0IjoxNzE4MjAxNjY1ODM2LCJjYWZlSWQiOjEwMDUwMTQ2fQ.JW3wY0_V3PqCOodnD0P32HGl2jYToYlKRYEuhaj3Ibg&query=G4560) 2만

[https://cafe.naver.com/joonggonara?iframe_url=/ArticleRead.nhn?clubid=10050146&articleid=1058788408&art=aW50ZXJuYWwtY2FmZS13ZWItc2VjdGlvbi1zZWFyY2gtbGlzdA.eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJjYWZlVHlwZSI6IkNBRkVfSUQiLCJhcnRpY2xlSWQiOjEwNTg3ODg0MDgsImlzc3VlZEF0IjoxNzE4MjAxNjY1ODM2LCJjYWZlSWQiOjEwMDUwMTQ2fQ.brku9mjoC8k3RpHBVy1NzH-xf-YZ6rPFAO2226EbGKc&query=G4560](https://cafe.naver.com/joonggonara?iframe_url=/ArticleRead.nhn?clubid=10050146&articleid=1058788408&art=aW50ZXJuYWwtY2FmZS13ZWItc2VjdGlvbi1zZWFyY2gtbGlzdA.eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJjYWZlVHlwZSI6IkNBRkVfSUQiLCJhcnRpY2xlSWQiOjEwNTg3ODg0MDgsImlzc3VlZEF0IjoxNzE4MjAxNjY1ODM2LCJjYWZlSWQiOjEwMDUwMTQ2fQ.brku9mjoC8k3RpHBVy1NzH-xf-YZ6rPFAO2226EbGKc&query=G4560) 2만


</details>

# CPU Cooler 

> [공랭 , 높이 70이하 , 120mm](https://prod.danawa.com/list/?cate=112798)

[https://quasarzone.com/bbs/qf_cool/views/296054](https://quasarzone.com/bbs/qf_cool/views/296054) NAS용 쿨러 추천

> 가성비 공랭쿨러 최대 높이 150mm

- [https://prod.danawa.com/info/?pcode=17221538](https://prod.danawa.com/info/?pcode=17221538) **(이거로 가자) 150mm**
- [https://prod.danawa.com/info/?pcode=16209023&cate=11336857](https://prod.danawa.com/info/?pcode=16209023&cate=11336857) 148 mm
# Power

<details>
<summary>[**Antec VP500P V2 A-PFC**](https://prod.danawa.com/info/?pcode=2529647)** **(지금 내 파워) ATX 규격임…</summary>

![Image](image_de261e383d7c.webp)

![Image](image_ba9b7929bf5b.jpeg)

</details>

# HDD

```latex
어느정도 데이터를 축적 하시느냐가 중요 합니다.

영상 계열이나 게임 데이터 보존 같이 용량이 큰걸 보존하시고

그에 따른 다운로드 및 업로드 속도도 필요하신 경우라면 용량 크고 안정적인 CMR 작동 방식의

제품으로 레이드 하시는걸 추천드립니다.
```

```latex
WD외장 하드를 직구한 다음. 적출해서 끼우시면 17만원에 8TB로 가능 합니다.
```

# HDD 확장 브라켓

- [좋은듯1](https://ko.aliexpress.com/item/1005006907353405.html?spm=a2g0o.detail.pcDetailTopMoreOtherSeller.6.4ebbtoChtoChlx&gps-id=pcDetailTopMoreOtherSeller&scm=1007.40050.354490.0&scm_id=1007.40050.354490.0&scm-url=1007.40050.354490.0&pvid=b8130075-3b3f-4f85-85fd-3c2a282fc20c&_t=gps-id%3ApcDetailTopMoreOtherSeller%2Cscm-url%3A1007.40050.354490.0%2Cpvid%3Ab8130075-3b3f-4f85-85fd-3c2a282fc20c%2Ctpp_buckets%3A668%232846%238116%232002&isseo=y&pdp_npi=4%40dis!KRW!29347!10574!!!150.43!54.20!%4021410cde17183705304297445ec948!12000038687660619!rec!KR!4285360891!&utparam-url=scene%3ApcDetailTopMoreOtherSeller%7Cquery_from%3A) 146mm (L) x 105mm (W) x ???mm (H) 
- [좋은듯3](https://ko.aliexpress.com/item/1005006241366047.html?spm=a2g0o.detail.pcDetailBottomMoreOtherSeller.35.8987FOMKFOMKbQ&gps-id=pcDetailBottomMoreOtherSeller&scm=1007.40050.354490.0&scm_id=1007.40050.354490.0&scm-url=1007.40050.354490.0&pvid=7e7160f1-5506-47b6-b6c3-fdaa0b08def2&_t=gps-id%3ApcDetailBottomMoreOtherSeller%2Cscm-url%3A1007.40050.354490.0%2Cpvid%3A7e7160f1-5506-47b6-b6c3-fdaa0b08def2%2Ctpp_buckets%3A668%232846%238116%232002&isseo=y&pdp_npi=4%40dis!KRW!3730!2837!!!2.63!2.00!%402141112117183716403845196ecd96!12000036430884485!rec!KR!4285360891!&utparam-url=scene%3ApcDetailBottomMoreOtherSeller%7Cquery_from%3A) (뒷면부 브라켓)
# Sata Extender Card

- Fujitsu 9211-8i 6Gbps HBA LSI FW:P20 IT Mode ZFS FreeNAS unRAID+2* SFF-8087 SATA From Ebay

고민이 많다

# 도커쓰면 좋음

[https://quasarzone.com/bbs/qb_free/views/8054613](https://quasarzone.com/bbs/qb_free/views/8054613)

[https://m.clien.net/service/board/cm_nas/15196008](https://m.clien.net/service/board/cm_nas/15196008)

[https://www.lainyzine.com/ko/article/how-to-install-and-use-docker-on-your-synology-nas/](https://www.lainyzine.com/ko/article/how-to-install-and-use-docker-on-your-synology-nas/)

# 팩트 추

[https://quasarzone.com/bbs/qf_cmr/views/155708](https://quasarzone.com/bbs/qf_cmr/views/155708) 2200G 면 충분

[https://quasarzone.com/bbs/qf_cmr/views/2370848](https://quasarzone.com/bbs/qf_cmr/views/2370848) 12100T 도 좋음

→ 하드 하나당 5w 추가라 생각해야함

```latex
전력은 씨퓨가 문제가 아니고 나스에 하드를 얼마나 다실건가 그게 더 문제입니다

씨퓨는 전력제한이니 언더볼팅이니 cstate니 그런 전력절감옵션만 해둬도 충분합니다
애초에 나스가 엄청나게 씨퓨자원을 먹지도 않아서 아이들상태 와트에 가까워요
8세대 벤치 보니까 아이들에서 피씨 전체 50와트 먹는 수준같은데
구루3d닷컴/review/intel-core-i7-8700k-processor-review/page-5/
저전력 씨퓨라 해봐야 10와트입니다

절약할 공간이 마땅치 않다는거죠


반면 하드 하나 달면 아이들 5와트 사용시 20와트입니다
그리고 나스 할거면 하드 적어도 2개 달겠죠 (가용성을 위해 레이드 설정하니까요)

일반적으로는 최소 3개는 달아야 할거고요 용량 가성비까지 생각하면 레이드5 해야할테니까요

그럼 벌써 하드에서 15에서 60와트입니다

3개만 달았는데 씨퓨전력이랑 맞먹죠



본체는 일단 본인이 원하는 최대크기를 생각해보시고

그 다음에 거기에서 3.5 하드베이가 제일 많은걸 고르세요

ssd로 채우실거면 2.5도 되겠지만 가격은 확 오를것이고 실익도 별로 없겠지요

(1기가 내부망이면 대략 125mb/s 정도니까 하드디스크 속도 못 따라가죠

물론 저소음 저전력이란 장점은 있습니다만 용량가성비가 망해서요)



누진최대인 전기 300원 적용시켜도 50와트면 일년 13만원입니다

우리나라 중위소득이 1인가구 월 207만원이에요 연환산하면 2400만원쯤 되겠죠

소득 0.5퍼센트... 누진 안걸리는 구간이면 그거의 40%니까 0.2퍼센트



씨퓨 바꿔서 절약되는 와트는 30 정도로 보시면 됩니다

그러면 비누진구간일 경우 0.2에 3/5 곱하면 0.12퍼센트

돈으로는 연간 약 3만원



자작공유기라면 씨퓨 바꾸는게 유의미하겠지만 (거기선 그게 보통 전력 제일 많이 먹는거니까요)

자작나스는 하드를 얼마나 달 것인지 위주로 생각해보시는게 좋아요
```


# 결과물

![Image](image_4895d55a4ad8.jpeg)

![Image](image_45eb0a07249e.jpeg)

![Image](image_54891fbda62d.jpeg)

![Image](image_886153590e8c.jpeg)

![Image](image_d11fdb91641c.jpeg)

![Image](image_c766b3d4cef9.jpeg)


---
title: "유니티 3D게임 쿼드뷰 01"
date: 2023-02-05T00:00:00.000Z
draft: false
tags: ["C#","UNITY"]
series: ["Unity Game Clones"]
description: "리지드바디와 콜라이더를 활용한 플레이어 설정, 연속 충돌 감지, 입력값 정규화와 이동·회전 처리, 카메라 추적 및 bool·애니메이션 트리거 사용법을 정리했다."
featured_image: "image_284d314918b3bcca90e3380d.webp"
notion_id: "2e99bfee-f2da-4c76-ac8e-ecca4dc23fe6"
---

# 유니티 3D게임 쿼드뷰 01

> **Summary**
> 리지드바디와 콜라이더를 활용한 플레이어 설정, 연속 충돌 감지, 입력값 정규화와 이동·회전 처리, 카메라 추적 및 bool·애니메이션 트리거 사용법을 정리했다.

---

🎥 [동영상 보기](https://www.youtube.com/watch?v=WkMM7Uu2AoA&list=PLO-mt5Iu5TeYkrBzWKuTCl6IUm_bA6BKy&index=1)

🎥 [동영상 보기](https://www.youtube.com/watch?v=eZ8Dm809j4c&list=PLO-mt5Iu5TeYkrBzWKuTCl6IUm_bA6BKy&index=3)

플레이어를 생성하고 기본적으로 필요한 컴포넌트들은

`Rigidbody`

`Collider`

![Image](image_284d314918b3bcca90e3380d.webp)

![Image](image_3153ffe7666f53c36d4fd4a3.webp)

![Image](image_520f7a907cc8d8039ebd0253.webp)


> 🔥 ****캐릭터 움직이는 코드****
> ## `Input.GetAxisRaw()`
>
> - Axis 값을 정수로 반환하는 함수
> - 0 / 1 반환
>
> ## `moveVec = new Vector3(hAxis,0,vAxis).normalized;`
>
> - normalized는 방향값을 1로 고정함
>


## 입력 키 추가

> 🔥 **Edit - Project Settings - Input Manager**

![Image](image_f112ad0cb58ede1477f85945.webp)


> 🔥 **버그 뒤지게나서 뭔가했더니 역시나 대소문자 이슈였음**
> ![Image](image_290df2cf7342f3d83a99a9ad.webp)
>
> ![Image](image_51aa19ce958fdfbdf4e38ad3.webp)
>
>
>

> 🔥 **걸을땐 속도 느려지게**
> ```c#
> //걸을땐 느리게
>         transform.position += moveVec * speed * (wDown ? 0.3f : 1f) * Time.deltaTime;
> ```
>
> 삼항연산자 이용해서 wDown이 트루일때는 0.3을 곱해서 느리게
>
>

> 🔥 **`LookAt()` 이용해서 캐릭터 로테이션**
> 일단 LookAt()은 지정된 벡터를 향해서 회전시켜주는 함수
>
> ```c#
> transform.LookAt(transform.position + moveVec);
> ```
>
> 나아가는 방향으로 바라볼거라는 뜻
>
>

> 🔥 **카메라 따라오게만들기**
> 카메라에 스크립트 만든다음에 해당코드 작성
>
> ```c#
> public class Follow : MonoBehaviour
> {
>     public Transform target;
>     public Vector3 offset;
>     void Update()
>     {
>         //해당 스크립트는 타겟의 포지션에 오프셋을 더한 값이다
>         transform.position = target.position + offset;
>     }
> }
> ```
>
>

> 🔥 **bool 연산자 사용시에 할 수 있는 문법**
> ## `!bool`
>
> 변수내부에 연산자의 반대값일때 라는 뜻
>
> 굳이 if (bool == true)
>
> 이런식으로 true 혹은 falus를 입력해주지 않아도 된다
>
>

> 🔥 **실수다… 왜 애니메이션이 안뜨나 했더니 Trigger로 생성해야할걸 bool로 생성했다**
> ![Image](image_ae64e8764c6ebd8bacd73f05.webp)
>
>


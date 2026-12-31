# CSS 학습 정리

## 1. CSS란?
CSS(Cascading Style Sheets)는 HTML 요소의 색상, 글꼴, 크기, 배치 등 화면 표현을 정하는 언어다. HTML이 문서의 구조와 내용을 나타낸다면 CSS는 그 내용을 어떻게 보여줄지 지정한다.

## 2. CSS 적용 방식

| 방식 | 작성 위치 | 특징 |
| --- | --- | --- |
| 인라인 | 요소의 `style` 속성 | 해당 요소에 직접 지정 |
| 내부 스타일 | HTML의 `<style>` 안 | 한 문서에 스타일 작성 |
| 외부 스타일 | 별도의 `.css` 파일 | 여러 페이지에서 파일을 공유할 수 있음 |

```html
<p style="color: blue;">인라인 예시</p>
<style>p { color: green; }</style>
<link rel="stylesheet" href="resume_style.css">
```

외부 CSS는 `link`로 연결한다. 같은 속성에 여러 규칙이 적용될 때는 중요도, 선택자 우선순위, 선언 순서 등 캐스케이드 규칙에 따라 결과가 정해진다.

## 3. 선택자

```css
p { color: #333; }          /* 태그 선택자 */
.note { color: green; }      /* 클래스 선택자 */
#title { font-size: 24px; } /* id 선택자 */
```

선택자는 스타일을 적용할 요소를 고르는 규칙이다. 태그는 같은 종류의 요소를, 클래스는 같은 class를 가진 요소들을, id는 해당 id를 가진 요소를 선택한다.

## 4. 글자 관련 속성

- `font-size`: 글자 크기를 지정한다.
- `font-weight`: 글자 굵기를 지정한다.
- `text-align`: 텍스트 등 인라인 콘텐츠를 정렬한다.
- `color`: 글자 색상을 지정한다.

```css
h1 { font-size: 2rem; font-weight: 700; text-align: center; }
```

## 5. 박스 모델

요소는 콘텐츠를 중심으로 안쪽 여백(`padding`), 테두리(`border`), 바깥 여백(`margin`)이 둘러싼 박스로 이해할 수 있다.

- `width`, `height`: 요소의 너비와 높이를 지정한다.
- `padding`: 콘텐츠와 테두리 사이의 공간이다.
- `border`: 요소의 테두리다.
- `margin`: 테두리 바깥쪽의 여백이다.
- `box-sizing: border-box`: 지정한 너비와 높이에 padding과 border를 포함해 계산한다.

```css
.card { box-sizing: border-box; width: 300px; padding: 20px; border: 1px solid #ccc; margin: 12px; }
```

## 6. 정렬과 반응형 디자인

Flexbox는 컨테이너 안의 항목을 정렬하고 배치하는 데 사용한다. 미디어 쿼리는 화면 크기 같은 조건에 따라 다른 스타일을 적용할 수 있게 한다.

```css
.container { display: flex; gap: 10px; }
@media (max-width: 600px) {
  .container { flex-direction: column; }
}
```

화면이 좁아지면 항목을 세로로 배치하는 예시다. 이력서에서는 폼 항목과 여백을 화면 크기에 맞게 조정했다.

## 7. 선택자의 명시도와 스타일 우선순위

같은 요소에 같은 속성을 지정한 규칙이 충돌하면 캐스케이드가 적용된다. 선언의 출처·중요도와 계층 등을 먼저 고려하고, 그 조건이 같은 선언끼리는 선택자의 명시도를 비교한다. 일반적인 선택자에서는 id 선택자, 클래스·속성·가상 클래스, 태그·가상 요소의 개수를 순서대로 비교한다. 명시도까지 같으면 일반적으로 뒤에 선언된 규칙이 적용된다.

```css
p { color: black; }          /* 태그 선택자 */
.note { color: green; }      /* 클래스 선택자 */
#notice { color: navy; }     /* id 선택자 */
```

같은 요소에 위 세 선택자가 모두 적용되고 다른 조건이 같다면 `#notice` 규칙이 우선한다. `!important`, 인라인 스타일, 캐스케이드 계층 등은 결과에 영향을 줄 수 있으므로 선택자 개수만으로 모든 상황을 판단하지 않는다.

## 참고 자료

- [코딩에브리바디 CSS 학습 자료](https://codingeverybody.kr/category/css/)
- [HTML에 CSS 적용과 연결하는 방법](https://codingeverybody.kr/html%EC%97%90-css-%EC%A0%81%EC%9A%A9%ED%95%98%EA%B8%B0/)
- [CSS 선택자의 구체성과 우선순위](https://codingeverybody.kr/css-%EC%84%A0%ED%83%9D%EC%9E%90%EC%9D%98-%EA%B5%AC%EC%B2%B4%EC%84%B1-%EA%B0%92/)

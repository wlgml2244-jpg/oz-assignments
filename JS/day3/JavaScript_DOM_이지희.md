# JavaScript 3일차 DOM 조작 정리

## 1. DOM이란?

DOM(Document Object Model)은 브라우저가 HTML 문서를 객체의 트리로 표현한 것이다. JavaScript는 DOM을 통해 요소의 내용이나 속성을 읽고 바꿀 수 있다.

```javascript
const display = document.querySelector('#display');
display.value = '0';
```

## 2. 선택자로 요소 가져오기

- `document.querySelector('#display')`는 조건에 맞는 첫 요소를 반환한다. 없으면 `null`이다.
- `document.querySelectorAll('.number')`은 조건에 맞는 요소들을 NodeList로 반환한다.
- `#`는 ID, `.`은 클래스를 선택할 때 쓴다.

## 3. 이벤트란?

이벤트는 클릭, 키 입력, 마우스 이동처럼 브라우저에서 일어나는 일이다.

## 4. EventListener

이벤트 리스너는 특정 이벤트가 발생했을 때 실행할 함수를 등록하는 방식이다. 요소와 이벤트 종류를 지정해 동작을 연결하고, 필요하면 `removeEventListener`로 같은 함수를 제거할 수 있다.

```javascript
const button = document.querySelector('.clear');
const clear = () => console.log('초기화 버튼 클릭');
button.addEventListener('click', clear);
```

계산기에서는 버튼 영역에 클릭 리스너를 등록하고 클릭한 버튼의 `data-action`을 확인해 숫자 입력, 연산, 초기화를 처리한다.

## 5. 마우스 감지

마우스 이벤트로 포인터가 요소에 들어오거나 나가는 것을 감지할 수 있다. `mouseenter`와 `mouseleave`를 사용한 예시다.

```javascript
const button = document.querySelector('.number');
button.addEventListener('mouseenter', () => console.log('버튼에 진입'));
button.addEventListener('mouseleave', () => console.log('버튼에서 벗어남'));
```

## 6. 화살표 함수

화살표 함수는 `=>`를 사용해 함수를 작성하는 문법이다. 콜백을 간단히 표현할 때 쓸 수 있다. 화살표 함수의 `this`는 자신만의 값이 없어 바깥 범위의 값을 사용한다.

```javascript
const add = (a, b) => a + b;
console.log(add(2, 3)); // 5

const buttons = document.querySelectorAll('.number');
buttons.forEach((button) => {
    button.addEventListener('click', () => console.log(button.textContent));
});
```

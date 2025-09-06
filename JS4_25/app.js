// HTML 문서에서 id가 'btn1', 'btn3', 'btn5'인 버튼 요소를 각각 찾아 상수에 할당합니다.
const btn1 = document.getElementById("btn1");
const btn3 = document.getElementById("btn3");
const btn5 = document.getElementById("btn5");

// 지정된 시간(초) 후에 메시지를 표시하는 화살표 함수입니다.
// 'seconds'라는 매개변수로 몇 초 후에 실행할지를 받습니다.
const showMsgAfterSec = (seconds) => {
  // setTimeout 함수는 비동기적으로 코드를 실행합니다.
  // 첫 번째 인자: 실행할 콜백 함수
  // 두 번째 인자: 지연 시간 (밀리초 단위, 1초 = 1000ms)
  setTimeout(() => {
    // 템플릿 리터럴을 사용하여 동적으로 메시지를 표시할 요소의 id를 만듭니다.
    // 예: seconds가 1이면 'message1', 3이면 'message3'
    const msgElem = document.getElementById(`message${seconds}`);
    // 해당 요소의 내부 텍스트(innerText)를 변경하여 메시지를 표시합니다.
    msgElem.innerText = `${seconds}초가 지났어요!`;
  }, seconds * 1000); // 입력받은 초(seconds)를 밀리초로 변환하여 지연 시간으로 설정합니다.
};

// btn1 버튼에 'click' 이벤트 리스너를 추가합니다.
// 버튼을 클릭하면 showMsgAfterSec 함수가 1을 인자로 받아 호출됩니다.
btn1.addEventListener("click", () => {
  showMsgAfterSec(1);
});

// btn3 버튼에 'click' 이벤트 리스너를 추가합니다.
// 버튼을 클릭하면 showMsgAfterSec 함수가 3을 인자로 받아 호출됩니다.
btn3.addEventListener("click", () => {
  showMsgAfterSec(3);
});

// btn5 버튼에 'click' 이벤트 리스너를 추가합니다.
// 버튼을 클릭하면 showMsgAfterSec 함수가 5을 인자로 받아 호출됩니다.
btn5.addEventListener("click", () => {
  showMsgAfterSec(5);
});

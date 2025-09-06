// 'DOMContentLoaded' 이벤트는 HTML 문서가 완전히 로드되고 파싱되었을 때 발생합니다.
// 이 이벤트 리스너를 사용하면, 스크립트가 HTML 요소보다 먼저 실행되어 요소를 찾지 못하는 문제를 방지할 수 있습니다.
document.addEventListener("DOMContentLoaded", () => {
  // HTML에서 필요한 요소들을 ID를 통해 가져와 상수에 할당합니다.
  const memberCountEl = document.getElementById("member-count");
  const ticketCountEl = document.getElementById("ticket-count");
  const currentDateEl = document.getElementById("current-date");
  const addMemberButton = document.getElementById("add-member");
  const addTicketButton = document.getElementById("add-ticket");

  // 현재 날짜를 'YYYY-MM-DD' 형식의 문자열로 반환하는 함수입니다.
  function getCurrentDate() {
    // 오늘 날짜에 대한 Date 객체를 생성합니다.
    const today = new Date();
    // 연도를 가져옵니다.
    const year = today.getFullYear();
    // 월을 가져옵니다. getMonth()는 0부터 시작하므로 1을 더해줍니다.
    // String()으로 문자열로 변환 후, padStart(2, '0')를 사용해 항상 두 자리(예: '08')를 유지하도록 합니다.
    const month = String(today.getMonth() + 1).padStart(2, "0");
    // 일을 가져옵니다. padStart를 사용해 항상 두 자리(예: '05')를 유지합니다.
    const day = String(today.getDate()).padStart(2, "0");
    // 템플릿 리터럴을 사용해 최종 날짜 문자열을 조합하여 반환합니다.
    return `${year}-${month}-${day}`;
  }

  // 클로저(Closure)를 활용한 카운터 생성 함수(Factory Function)입니다.
  function createCounter() {
    // 이 'count' 변수는 createCounter 함수 스코프 내에 존재합니다.
    // 이 함수가 반환하는 내부 함수에 의해 '기억'됩니다.
    let count = 0;

    // createCounter 함수는 아래의 익명 함수를 반환합니다.
    // 이 내부 함수는 자신이 생성될 때의 환경(count 변수)을 기억하고 접근할 수 있습니다. 이것이 클로저의 핵심입니다.
    return function () {
      // 이 함수가 호출될 때마다 외부의 count 변수를 1 증가시킵니다.
      count++;
      // 증가된 count 값을 반환합니다.
      return count;
    };
  }

  // createCounter 함수를 호출하여 '회원' 수를 세는 독립적인 카운터 함수를 생성합니다.
  // increaseMember는 자신만의 'count' 변수를 가진 클로저가 됩니다.
  const increaseMember = createCounter();
  // createCounter 함수를 다시 호출하여 '티켓' 수를 세는 또 다른 독립적인 카운터 함수를 생성합니다.
  // increaseTicket도 자신만의 'count' 변수를 가지며, 이는 increaseMember의 count와는 완전히 분리되어 있습니다.
  const increaseTicket = createCounter();

  // '회원 추가' 버튼에 클릭 이벤트 리스너를 추가합니다.
  addMemberButton.addEventListener("click", function () {
    // increaseMember 함수를 호출하여 회원 수를 1 증가시키고 그 값을 받아옵니다.
    const members = increaseMember();
    // 화면의 회원 수 표시를 업데이트합니다.
    memberCountEl.textContent = `회원 방문자 수 : ${members}`;
  });

  // '티켓 추가' 버튼에 클릭 이벤트 리스너를 추가합니다.
  addTicketButton.addEventListener("click", function () {
    // increaseTicket 함수를 호출하여 티켓 수를 1 증가시키고 그 값을 받아옵니다.
    const tickets = increaseTicket();
    // 화면의 티켓 수 표시를 업데이트합니다.
    ticketCountEl.textContent = `티켓 방문자 수 : ${tickets}`;
  });

  // 페이지가 로드될 때, 오늘의 날짜를 화면에 표시합니다.
  currentDateEl.textContent = `오늘의 방문자수 : ${getCurrentDate()}`;
});

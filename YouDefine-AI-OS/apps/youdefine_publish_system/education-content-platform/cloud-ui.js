'use strict';
(() => {
  const badge = document.getElementById('bookstudio-cloud-status');
  if (!badge) return;
  badge.title = '브라우저 저장, 텐센트 작업용 사본, Google Drive 저장은 별개입니다. 서버 파일은 자동 동기화하며 충돌 시 양쪽 원본을 보존합니다.';
  async function refresh() {
    try {
      const response = await fetch('/api/storage-status', {cache: 'no-store'});
      if (!response.ok) throw Error('status unavailable');
      const status = await response.json();
      const last = status.lastSuccessAt ? new Date(status.lastSuccessAt).toLocaleString('ko-KR') : '아직 없음';
      const labels = {synced: '최근 동기화', syncing: '동기화 중', conflict: '충돌 확인 필요', error: '동기화 재시도 중'};
      badge.textContent = `서버 저장 · Drive ${labels[status.state] || '연결 대기'} · ${last} · AI 연결 보류`;
      badge.style.color = ['error', 'conflict'].includes(status.state) ? '#a33' : '#152845';
    } catch {
      badge.textContent = '서버 저장 · Drive 상태 확인 필요 · AI 연결 보류';
    }
  }
  refresh();
  setInterval(refresh, 20000);
})();
